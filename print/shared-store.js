// Shared placements for the accountability chart and seat roster.
// Everyone reads shared/accountability-placements.json from the repo; saving it needs a
// GitHub token with write access (the same token the main Clarity Chart uses).
// A local copy keeps the page usable offline and holds changes that are not saved yet.
(() => {
    const REPO = { owner: 'davidlewisj', repo: 'clarity-chart', branch: 'main', path: 'shared/accountability-placements.json' };
    // The published copy sits at the site root; resolve it from this script so any page can load the store.
    const PAGES_COPY = new URL('../' + REPO.path, (document.currentScript && document.currentScript.src) || location.href).href;
    const TOKEN_KEY = 'clarity-chart-github-token-v1';
    const CACHE_KEY = 'accountability-chart-shared-cache-v1';
    // Per-browser keys from before sharing; read once to carry unsaved work over.
    const LEGACY_PLACEMENTS_KEY = 'accountability-chart-placements-v1';
    const LEGACY_PEOPLE_KEY = 'accountability-chart-people-v1';

    const apiUrl = () =>
        `https://api.github.com/repos/${REPO.owner}/${REPO.repo}/contents/${REPO.path}?ref=${encodeURIComponent(REPO.branch)}`;

    const readJson = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; } };
    const writeJson = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } };

    const encodeBase64Utf8 = (text) => {
        const bytes = new TextEncoder().encode(text);
        let binary = '';
        bytes.forEach(b => { binary += String.fromCharCode(b); });
        return btoa(binary);
    };
    const decodeBase64Utf8 = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, '')), c => c.charCodeAt(0)));

    const normalize = (data) => {
        const placements = data && typeof data.placements === 'object' && data.placements ? { ...data.placements } : {};
        Object.keys(placements).forEach(id => { if (typeof placements[id] !== 'string' || !placements[id].trim()) delete placements[id]; });
        const people = data && data.people && typeof data.people === 'object' ? data.people : {};
        return {
            placements,
            people: {
                added: Array.isArray(people.added) ? people.added.filter(a => a && typeof a.name === 'string' && a.name.trim()).map(a => ({ name: a.name.trim() })) : [],
                removed: Array.isArray(people.removed) ? people.removed.filter(r => typeof r === 'string' && r.trim()) : []
            },
            updatedAt: data && typeof data.updatedAt === 'string' ? data.updatedAt : null
        };
    };

    const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } };
    const setToken = (token) => { try { if (token) localStorage.setItem(TOKEN_KEY, token); } catch { /* storage unavailable */ } };
    const clearToken = () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* storage unavailable */ } };

    // The local copy: last shared state seen plus any unsaved edits.
    const getCache = () => {
        const cached = readJson(CACHE_KEY);
        if (cached) return { ...normalize(cached), sha: cached.sha || null, dirty: !!cached.dirty };
        // First visit since sharing: carry over this browser's unsaved per-browser work, if any.
        const legacyPlacements = readJson(LEGACY_PLACEMENTS_KEY);
        const legacyPeople = readJson(LEGACY_PEOPLE_KEY);
        const migrated = normalize({ placements: legacyPlacements || {}, people: legacyPeople || {} });
        const hasLegacy = Object.keys(migrated.placements).length || migrated.people.added.length || migrated.people.removed.length;
        return { ...migrated, sha: null, dirty: !!hasLegacy, legacy: !!hasLegacy };
    };
    const setCache = (state) => writeJson(CACHE_KEY, {
        placements: state.placements, people: state.people, updatedAt: state.updatedAt || null,
        sha: state.sha || null, dirty: !!state.dirty
    });

    // Read the shared file. Uses the API (fresh) and falls back to the published copy.
    const fetchShared = async () => {
        const headers = { Accept: 'application/vnd.github+json' };
        const token = getToken();
        if (token) headers.Authorization = `Bearer ${token}`;
        try {
            const res = await fetch(apiUrl() + `&_=${Date.now()}`, { headers, cache: 'no-store' });
            if (res.status === 404) return { exists: false, sha: null };
            if (res.ok) {
                const payload = await res.json();
                return { exists: true, sha: payload.sha, ...normalize(JSON.parse(decodeBase64Utf8(payload.content))) };
            }
            if (res.status === 401 && token) clearToken();
        } catch { /* network or rate limit: try the published copy */ }
        const res = await fetch(PAGES_COPY + `?_=${Date.now()}`, { cache: 'no-store' });
        if (res.status === 404) return { exists: false, sha: null, viaPages: true };
        if (!res.ok) throw new Error(`Could not load the shared roster (${res.status}).`);
        return { exists: true, sha: null, viaPages: true, ...normalize(await res.json()) };
    };

    // Load what this browser should show: unsaved local edits win, otherwise the shared file.
    const load = async () => {
        const cache = getCache();
        let remote;
        try { remote = await fetchShared(); } catch (err) { return { ...cache, offline: true, error: err.message }; }
        // Leftover per-browser names from before sharing only seed an empty shared roster.
        if (cache.dirty && !(cache.legacy && remote.exists)) {
            const merged = { ...cache, sha: remote.sha || cache.sha, remoteUpdatedAt: remote.updatedAt || null, remoteExists: remote.exists };
            setCache(merged);
            return merged;
        }
        const state = remote.exists
            ? { placements: remote.placements, people: remote.people, updatedAt: remote.updatedAt, sha: remote.sha, dirty: false }
            : { placements: {}, people: { added: [], removed: [] }, updatedAt: null, sha: null, dirty: false };
        state.remoteExists = remote.exists;
        setCache(state);
        return state;
    };

    class ConflictError extends Error {}
    class AuthError extends Error {}

    // Write the shared file. Needs a token with contents write access to the repo.
    const save = async (state, token) => {
        let sha = state.sha;
        if (!sha) {
            const current = await fetch(apiUrl() + `&_=${Date.now()}`, { headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` }, cache: 'no-store' });
            if (current.ok) sha = (await current.json()).sha;
            else if (current.status === 401 || current.status === 403) throw new AuthError(`GitHub refused the token (${current.status}).`);
        }
        const updatedAt = new Date().toISOString();
        const body = { updatedAt, placements: state.placements, people: state.people };
        const payload = {
            message: `Update accountability chart placements (${updatedAt})`,
            content: encodeBase64Utf8(JSON.stringify(body, null, 2) + '\n'),
            branch: REPO.branch
        };
        if (sha) payload.sha = sha;
        const res = await fetch(apiUrl().split('?')[0], {
            method: 'PUT',
            headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (res.status === 409 || res.status === 422) throw new ConflictError('Someone else saved changes first.');
        if (res.status === 401 || res.status === 403 || res.status === 404) throw new AuthError(`GitHub refused the save (${res.status}). The token needs write access to ${REPO.owner}/${REPO.repo}.`);
        if (!res.ok) throw new Error(`GitHub save failed (${res.status}).`);
        const out = await res.json();
        const saved = { ...state, updatedAt, sha: out.content && out.content.sha, dirty: false, legacy: false };
        setCache(saved);
        return saved;
    };

    window.SharedStore = { CACHE_KEY, getToken, setToken, clearToken, getCache, setCache, load, save, fetchShared, ConflictError, AuthError, normalize };
})();
