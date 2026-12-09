// Accountability chart data (role-first). Effective after the 12/3/2026 manager meeting.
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
    // Upper Management (one box, three seats)
    { id: 'um-hr', team: 'Upper Management', title: 'HR Manager', person: 'Laura Holt' },
    { id: 'um-clinical', team: 'Upper Management', title: 'Clinical Manager', person: 'Tanya Kushner, DDS' },
    { id: 'um-ops', team: 'Upper Management', title: 'Operations Manager', person: 'David Lewis' },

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
    { id: 'fo-nps-1', team: 'Front Office / Admin', title: 'New Patient Scheduler 1', person: 'Jocelyn Hawk' },
    { id: 'fo-sched', team: 'Front Office / Admin', title: 'Schedule Coordinator', person: 'Claire King' },
    { id: 'fo-va1', team: 'Front Office / Admin', title: 'Virtual Patient Care Coordinator 1', person: 'Demi Platino' },
    { id: 'fo-va2', team: 'Front Office / Admin', title: 'Virtual Patient Care Coordinator 2', person: 'Barbie Loyola' },

    // Treatment coordination team
    { id: 'tc-sup', team: 'Treatment Coordination', title: 'Treatment Coordinator Supervisor', person: 'Sue Beck' },
    { id: 'tc-bv', team: 'Treatment Coordination', title: 'Treatment Coordinator', location: 'Bellevue', person: 'Ashley Olsen' },
    { id: 'tc-fw', team: 'Treatment Coordination', title: 'Treatment Coordinator', location: 'Federal Way', person: 'Serina Sok' },

    // Insurance
    { id: 'ins-lead', team: 'Insurance', title: 'Insurance Coordinator Lead', person: 'Stefanie Allen' },
    { id: 'ins-1', team: 'Insurance', title: 'Insurance Coordinator 1', person: 'Fatima Gerasmio' },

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
    { id: 'bl-1', team: 'Billing', title: 'Biller 1', person: 'Courtney Madlung' },
    { id: 'bl-2', team: 'Billing', title: 'Biller 2', person: 'Caitlin Carter' },
    { id: 'bl-3', team: 'Billing', title: 'Biller 3', person: 'Yekaterina Kuznyuk' },

    // Dental providers (unchanged from current chart)
    { id: 'dd', team: 'Dental Providers', title: 'Dental Director', person: 'Tanya Kushner, DDS' },
    { id: 'dp-sd1', team: 'Dental Providers', title: 'Dental Provider', location: 'Silverdale', person: 'Gemma Kwolek, DDS' },
    { id: 'dp-sd2', team: 'Dental Providers', title: 'Dental Provider', location: 'Silverdale', person: 'Elizabeth Smith, DMD' },
    { id: 'dp-sd3', team: 'Dental Providers', title: 'Dental Provider', location: 'Silverdale', person: 'Daniel Stuardo, DMD' },
    { id: 'dp-bf1', team: 'Dental Providers', title: 'Dental Provider', location: ['Bellevue', 'Federal Way'], person: 'Bita Maraghehpour, DDS, MPH, DABOP' },
    { id: 'dp-bf2', team: 'Dental Providers', title: 'Dental Provider', location: ['Bellevue', 'Federal Way'], person: 'Rattan Bains, DMD' },

    // Standalone roles reporting to Upper Management
    { id: 'sa-liaison', team: 'Reports to Upper Management', title: 'Practice Liaison', person: 'Lindsay Theriault' },
    { id: 'sa-ap', team: 'Reports to Upper Management', title: 'Accounts Payable Specialist / Administrative Assistant', person: 'Josy Haggard' },
    { id: 'sa-lab', team: 'Reports to Upper Management', title: 'Lab Tech', person: 'Chris Dryer' },
    { id: 'bl-dme', team: 'Reports to Upper Management', title: 'DME Tech', mark: '*', person: 'Tyanna Trail' }
];

// Open items: dashed TBD placeholders on the chart, listed at the bottom.
window.OPEN_ITEMS = [
    { id: 'tbd-haley', label: 'Records', text: 'Haley: placement and title not final.', people: 'Hailey Dolmseth' },
    { id: 'tbd-patrick', label: 'DME-adjacent role', text: 'Patrick: DME-adjacent mixed role; the DME team will be mapped separately.', people: 'Patrick Mercurio' },
    { id: 'tbd-vas', label: 'Virtual assistants', text: 'Remaining virtual assistants (Danica, Richie, and others): placement pending a task summary from each VA.', people: 'Danica Siquioco, Ritchie Latasa, others' },
    { id: 'tbd-clinical', label: 'Clinical assistants', text: 'Clinical assistants: confirm which assistant seats Evelyn and new hire Jaylen Smith take.', people: 'Evelyn Simington; Jaylen Smith (new hire)' }
];

// People named in the open items: listed in the roster drawer so they can be placed once decided.
window.PENDING_PEOPLE = [
    'Hailey Dolmseth', 'Patrick Mercurio', 'Danica Siquioco', 'Ritchie Latasa',
    'Evelyn Simington', 'Jaylen Smith', 'Dayton'
];

window.FOOTNOTES = [
    { mark: '*', text: 'DME Tech: moves fully to billing once the DME wind-down is complete.' }
];

window.LEGEND_LEAD = 'Lead = hierarchy of knowledge. Leads are the go-to for process questions and training at their location or team. They do not manage people, approve PTO, or handle HR. People issues go to the supervisor/manager or upper management; any team member can go to anyone above them.';
