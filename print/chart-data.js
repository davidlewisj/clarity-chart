// Accountability chart data (role-first). Effective after the 12/3/2026 manager meeting.
// This file is the source of truth for both pages: the accountability chart, the seat roster
// and the main Clarity Chart are all built from these seats and the names placed on them.
// Chart boxes print the role title only. `person` is the default name for each seat:
// the roster drawer's "Fill from roster" places these names on the chart. The seat
// roster page prints whatever names are placed on the chart in that browser.
// Use person: '' for a vacant seat. `location` prints as a small tag above the card.

window.CHART_META = {
    title: 'Accountability Chart',
    effective: 'December 3, 2026',
    org: 'Center for TMJ & Sleep Solutions NW'
};

window.SEATS = [
    // Visionary (above Management)
    { id: 'vis', team: 'Visionary', title: 'Visionary', person: 'Tanya Kushner, DDS' },

    // Management (one box, three seats)
    { id: 'um-hr', team: 'Management', title: 'HR Manager', person: 'Laura Holt' },
    { id: 'um-clinical', team: 'Management', title: 'Clinical Manager', person: 'Tanya Kushner, DDS' },
    { id: 'um-ops', team: 'Management', title: 'Operations Manager', person: 'David Lewis' },

    // Front office / admin team
    { id: 'fo-mgr', team: 'Front Office / Admin', title: 'Front Office Manager', person: 'Katie Fanua' },
    { id: 'fo-bv-lead', team: 'Front Office / Admin', title: 'Patient Care Coordinator Lead', location: 'Bellevue', person: '' },
    { id: 'fo-bv-rec1', team: 'Front Office / Admin', title: 'Patient Care Coordinator', location: 'Bellevue', person: 'Jordan Staley' },
    { id: 'fo-bv-rec2', team: 'Front Office / Admin', title: 'Patient Care Coordinator', location: 'Bellevue', person: '' },
    { id: 'fo-fw-lead', team: 'Front Office / Admin', title: 'Patient Care Coordinator Lead', location: 'Federal Way', person: 'Kristen', note: 'Last name not on file.' },
    { id: 'fo-fw-rec1', team: 'Front Office / Admin', title: 'Patient Care Coordinator', location: 'Federal Way', person: 'Daisy Martinez', note: 'Carried over from current chart; not in 12/3 notes. Confirm.' },
    { id: 'fo-fw-rec2', team: 'Front Office / Admin', title: 'Patient Care Coordinator', location: 'Federal Way', person: '' },
    { id: 'fo-sd-lead', team: 'Front Office / Admin', title: 'Patient Care Coordinator Lead', location: 'Silverdale', person: 'Simon Tavoi' },
    { id: 'fo-sd-rec1', team: 'Front Office / Admin', title: 'Patient Care Coordinator', location: 'Silverdale', person: 'Skylar Sbragia' },
    { id: 'fo-sd-rec2', team: 'Front Office / Admin', title: 'Patient Care Coordinator', location: 'Silverdale', person: '' },
    { id: 'fo-nps-lead', team: 'Front Office / Admin', title: 'New Patient Scheduling Lead', person: 'Zuleica Ramirez' },
    { id: 'fo-nps-1', team: 'Front Office / Admin', title: 'New Patient Scheduler', person: 'Jocelyn Hawk' },
    { id: 'fo-sched', team: 'Front Office / Admin', title: 'Schedule Coordinator', person: 'Claire King' },
    { id: 'fo-va1', team: 'Front Office / Admin', title: 'Virtual Patient Care Coordinator', person: 'Demi Platino' },
    { id: 'fo-va2', team: 'Front Office / Admin', title: 'Virtual Patient Care Coordinator', person: 'Barbie Loyola' },

    // Treatment coordination team
    { id: 'tc-sup', team: 'Treatment Coordination', title: 'Treatment Coordinator Supervisor', person: 'Sue Beck' },
    { id: 'tc-bv', team: 'Treatment Coordination', title: 'Treatment Coordinator', location: 'Bellevue', person: 'Ashley Olsen' },
    { id: 'tc-fw', team: 'Treatment Coordination', title: 'Treatment Coordinator', location: 'Federal Way', person: 'Serina Sok' },

    // Insurance
    { id: 'ins-lead', team: 'Insurance', title: 'Insurance Coordinator Lead', person: 'Stefanie Allen' },
    { id: 'ins-1', team: 'Insurance', title: 'Insurance Coordinator', person: 'Fatima Gerasmio' },

    // Clinical team
    { id: 'cl-sup', team: 'Clinical', title: 'Clinical Supervisor', person: 'Victoria Jones' },
    { id: 'cl-bv-lead', team: 'Clinical', title: 'Clinical Lead', location: 'Bellevue', person: 'Sumiko Haugen' },
    { id: 'cl-bv-a1', team: 'Clinical', title: 'Dental Assistant', location: 'Bellevue', person: '' },
    { id: 'cl-bv-a2', team: 'Clinical', title: 'Dental Assistant', location: 'Bellevue', person: '' },
    { id: 'cl-lead', team: 'Clinical', title: 'Clinical Lead', location: 'Silverdale', person: 'Breanna Hethcock' },
    { id: 'cl-sd-a1', team: 'Clinical', title: 'Dental Assistant', location: 'Silverdale', person: 'Gabby Pearson' },
    { id: 'cl-sd-a2', team: 'Clinical', title: 'Dental Assistant', location: 'Silverdale', person: 'Nancy Smith' },
    { id: 'cl-sd-a3', team: 'Clinical', title: 'Dental Assistant', location: 'Silverdale', person: 'Heidi Hartsock' },
    { id: 'cl-fw-lead', team: 'Clinical', title: 'Clinical Lead', location: 'Federal Way', person: '' },
    { id: 'cl-fw-a1', team: 'Clinical', title: 'Dental Assistant', location: 'Federal Way', person: '' },
    { id: 'cl-fw-a2', team: 'Clinical', title: 'Dental Assistant', location: 'Federal Way', person: '' },

    // Billing team
    { id: 'bl-sup', team: 'Billing', title: 'Billing Supervisor', person: 'Emma McCutchen' },
    { id: 'bl-lead', team: 'Billing', title: 'Billing Lead', person: 'Brianna Harding' },
    { id: 'bl-1', team: 'Billing', title: 'Biller', person: 'Courtney Madlung' },
    { id: 'bl-2', team: 'Billing', title: 'Biller', person: 'Caitlin Carter' },
    { id: 'bl-3', team: 'Billing', title: 'Biller', person: 'Yekaterina Kuznyuk' },

    // Dental providers (unchanged from current chart)
    { id: 'dd', team: 'Dental Providers', title: 'Dental Director', person: 'Tanya Kushner, DDS' },
    { id: 'dp-sd1', team: 'Dental Providers', title: 'Dental Provider', location: 'Silverdale', person: 'Gemma Kwolek, DDS' },
    { id: 'dp-sd2', team: 'Dental Providers', title: 'Dental Provider', location: 'Silverdale', person: 'Elizabeth Smith, DMD' },
    { id: 'dp-sd3', team: 'Dental Providers', title: 'Dental Provider', location: 'Silverdale', person: 'Daniel Stuardo, DMD' },
    { id: 'dp-bf1', team: 'Dental Providers', title: 'Dental Provider', location: ['Bellevue', 'Federal Way'], person: 'Bita Maraghehpour, DDS, MPH, DABOP' },
    { id: 'dp-bf2', team: 'Dental Providers', title: 'Dental Provider', location: ['Bellevue', 'Federal Way'], person: 'Rattan Bains, DMD' },

    // Standalone roles reporting to Management
    { id: 'sa-liaison', team: 'Reports to Management', title: 'Practice Liaison', person: 'Lindsay Theriault' },
    { id: 'sa-ap', team: 'Reports to Management', title: 'Accounts Payable Specialist / Administrative Assistant', person: 'Josy Haggard' },
    { id: 'sa-lab', team: 'Reports to Management', title: 'Lab Tech', person: 'Chris Dryer' },
    { id: 'bl-dme', team: 'Reports to Management', title: 'DME Tech', mark: '*', person: 'Tyanna Trail' },

    // Pending placement: people from the open items, reporting to Management until their seat is final.
    // `openItem` is the open item's number in OPEN_ITEMS.
    { id: 'pend-records', team: 'Pending placement', title: 'Records', openItem: 1, person: 'Hailey Dolmseth' },
    { id: 'pend-dme', team: 'Pending placement', title: 'DME-adjacent role', openItem: 2, person: 'Patrick Mercurio' },
    { id: 'pend-va1', team: 'Pending placement', title: 'Virtual Assistant', openItem: 3, person: 'Danica Siquioco' },
    { id: 'pend-va2', team: 'Pending placement', title: 'Virtual Assistant', openItem: 3, person: 'Ritchie Latasa' },
    { id: 'pend-clin', team: 'Pending placement', title: 'Clinical Assistant', openItem: 4, person: 'Evelyn Simington' },

    // Medical: its own team, shown beside the main chart.
    { id: 'md', team: 'Medical', title: 'Medical Director', location: 'Silverdale', person: 'Joseph G Smith, DNP' },
    { id: 'med-ma1', team: 'Medical', title: 'Medical Assistant', location: 'Silverdale', person: 'Laetixia Dujon' },
    { id: 'med-ma2', team: 'Medical', title: 'Medical Assistant', location: 'Silverdale', person: 'Mary Abastillas' }
];

// Reporting lines: [from, to, style]. 'um' is the Management box.
// 'report' = solid reporting line, 'lead' = dotted lead line,
// 'pending' = reports to Management while placement is pending (no line on the printed chart).
window.SEAT_LINKS = [
    ['vis', 'um', 'report'],

    ['um', 'fo-mgr', 'report'], ['um', 'tc-sup', 'report'], ['um', 'ins-lead', 'report'],
    ['um', 'cl-sup', 'report'], ['um', 'bl-sup', 'report'], ['um', 'dd', 'report'],
    ['um', 'sa-liaison', 'report'], ['um', 'sa-ap', 'report'], ['um', 'sa-lab', 'report'], ['um', 'bl-dme', 'report'],
    ['um', 'pend-records', 'pending'], ['um', 'pend-dme', 'pending'], ['um', 'pend-va1', 'pending'],
    ['um', 'pend-va2', 'pending'], ['um', 'pend-clin', 'pending'],

    ['fo-mgr', 'fo-bv-lead', 'report'], ['fo-mgr', 'fo-fw-lead', 'report'], ['fo-mgr', 'fo-sd-lead', 'report'],
    ['fo-mgr', 'fo-nps-lead', 'report'], ['fo-mgr', 'fo-sched', 'report'],
    ['fo-mgr', 'fo-va1', 'report'], ['fo-mgr', 'fo-va2', 'report'],
    ['fo-bv-lead', 'fo-bv-rec1', 'lead'], ['fo-bv-lead', 'fo-bv-rec2', 'lead'],
    ['fo-fw-lead', 'fo-fw-rec1', 'lead'], ['fo-fw-lead', 'fo-fw-rec2', 'lead'],
    ['fo-sd-lead', 'fo-sd-rec1', 'lead'], ['fo-sd-lead', 'fo-sd-rec2', 'lead'],
    ['fo-nps-lead', 'fo-nps-1', 'lead'],

    ['tc-sup', 'tc-bv', 'report'], ['tc-sup', 'tc-fw', 'report'],
    ['ins-lead', 'ins-1', 'lead'],

    ['cl-sup', 'cl-bv-lead', 'report'], ['cl-sup', 'cl-lead', 'report'], ['cl-sup', 'cl-fw-lead', 'report'],
    ['cl-bv-lead', 'cl-bv-a1', 'lead'], ['cl-bv-lead', 'cl-bv-a2', 'lead'],
    ['cl-lead', 'cl-sd-a1', 'lead'], ['cl-lead', 'cl-sd-a2', 'lead'], ['cl-lead', 'cl-sd-a3', 'lead'],
    ['cl-fw-lead', 'cl-fw-a1', 'lead'], ['cl-fw-lead', 'cl-fw-a2', 'lead'],

    ['bl-sup', 'bl-lead', 'report'],
    ['bl-lead', 'bl-1', 'lead'], ['bl-lead', 'bl-2', 'lead'], ['bl-lead', 'bl-3', 'lead'],

    ['dd', 'dp-sd1', 'report'], ['dd', 'dp-sd2', 'report'], ['dd', 'dp-sd3', 'report'],
    ['dd', 'dp-bf1', 'report'], ['dd', 'dp-bf2', 'report'],

    ['md', 'med-ma1', 'report'], ['md', 'med-ma2', 'report']
];

// Open items: dashed TBD placeholders on the chart, listed at the bottom.
window.OPEN_ITEMS = [
    { id: 'tbd-haley', label: 'Records', text: 'Haley: placement and title not final.', people: 'Hailey Dolmseth' },
    { id: 'tbd-patrick', label: 'DME-adjacent role', text: 'Patrick: DME-adjacent mixed role; the DME team will be mapped separately.', people: 'Patrick Mercurio' },
    { id: 'tbd-vas', label: 'Virtual assistants', text: 'Remaining virtual assistants (Danica, Richie, and others): placement pending a task summary from each VA.', people: 'Danica Siquioco, Ritchie Latasa, others' },
    { id: 'tbd-clinical', label: 'Clinical assistants', text: 'Clinical assistants: confirm which assistant seats Evelyn and new hire Jaylen Smith take.', people: 'Evelyn Simington; Jaylen Smith (new hire)' }
];

// People named in the open items who have no seat yet: listed in the roster drawer so they can be placed once decided.
window.PENDING_PEOPLE = ['Jaylen Smith', 'Dayton'];

window.FOOTNOTES = [
    { mark: '*', text: 'DME Tech: moves fully to billing once the DME wind-down is complete.' }
];

window.LEGEND_LEAD = 'Lead = hierarchy of knowledge. Leads are the go-to for process questions and training at their location or team. They do not manage people, approve PTO, or handle HR. People issues go to the supervisor/manager or management; any team member can go to anyone above them.';
