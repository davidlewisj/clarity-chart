// Accountability chart data (role-first). Effective after the 12/3/2026 manager meeting.
// Chart boxes print the role title only. `person` is the default name for each seat:
// the roster drawer's "Fill from roster" places these names on the chart. The seat
// roster page prints whatever names are placed on the chart in that browser.
// Use person: '' for a vacant seat.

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
    { id: 'fo-bv-lead', team: 'Front Office / Admin', title: 'Bellevue Lead', person: '' },
    { id: 'fo-bv-rec1', team: 'Front Office / Admin', title: 'Bellevue Reception 1', person: 'Jordan Staley' },
    { id: 'fo-bv-rec2', team: 'Front Office / Admin', title: 'Bellevue Reception 2', person: '' },
    { id: 'fo-fw-lead', team: 'Front Office / Admin', title: 'Federal Way Lead', person: 'Kristen', note: 'Last name not on file.' },
    { id: 'fo-fw-rec1', team: 'Front Office / Admin', title: 'Federal Way Reception 1', person: 'Daisy Martinez', note: 'Carried over from current chart; not in 12/3 notes. Confirm.' },
    { id: 'fo-sd-lead', team: 'Front Office / Admin', title: 'Silverdale Lead', person: 'Simon Tavoi' },
    { id: 'fo-sd-rec1', team: 'Front Office / Admin', title: 'Silverdale Reception 1', person: 'Skylar Sbragia' },
    { id: 'fo-nps-lead', team: 'Front Office / Admin', title: 'New Patient Scheduling Lead', person: 'Zuleica Ramirez' },
    { id: 'fo-nps-1', team: 'Front Office / Admin', title: 'New Patient Scheduler 1', person: 'Jocelyn Hawk' },
    { id: 'fo-sched', team: 'Front Office / Admin', title: 'Schedule Coordinator', person: 'Claire King' },
    { id: 'fo-va1', team: 'Front Office / Admin', title: 'Front Desk VA 1: Insurance Card Collection', person: 'Demi Platino' },
    { id: 'fo-va2', team: 'Front Office / Admin', title: 'Front Desk VA 2', person: 'Barbie Loyola' },

    // Treatment coordination team
    { id: 'tc-sup', team: 'Treatment Coordination', title: 'Treatment Coordinator Supervisor', person: 'Sue Beck' },
    { id: 'tc-bv', team: 'Treatment Coordination', title: 'Treatment Coordinator, Bellevue', person: 'Ashley Olsen' },
    { id: 'tc-fw', team: 'Treatment Coordination', title: 'Treatment Coordinator, Federal Way', person: 'Serina Sok' },

    // Insurance
    { id: 'ins-lead', team: 'Insurance', title: 'Insurance Lead', person: 'Stefanie Allen' },
    { id: 'ins-1', team: 'Insurance', title: 'Insurance Coordinator 1', person: 'Fatima Gerasmio' },

    // Clinical team
    { id: 'cl-sup', team: 'Clinical', title: 'Clinical Supervisor', person: 'Victoria Jones' },
    { id: 'cl-bv-lead', team: 'Clinical', title: 'Bellevue Clinical Lead', person: 'Sumiko Haugen' },
    { id: 'cl-lead', team: 'Clinical', title: 'Clinical Lead', person: 'Breanna Hethcock', note: 'Lead scope not specified in 12/3 notes.' },
    { id: 'cl-sd-a1', team: 'Clinical', title: 'Silverdale Assistant 1', person: 'Gabby Pearson' },
    { id: 'cl-sd-a2', team: 'Clinical', title: 'Silverdale Assistant 2', person: 'Nancy Smith' },
    { id: 'cl-sd-a3', team: 'Clinical', title: 'Silverdale Assistant 3', person: 'Heidi Hartsock' },

    // Billing team
    { id: 'bl-sup', team: 'Billing', title: 'Billing Supervisor', person: 'Emma McCutchen' },
    { id: 'bl-lead', team: 'Billing', title: 'Billing Lead', person: 'Brianna Harding' },
    { id: 'bl-1', team: 'Billing', title: 'Biller 1', person: 'Courtney Madlung' },
    { id: 'bl-2', team: 'Billing', title: 'Biller 2', person: 'Caitlin Carter' },
    { id: 'bl-3', team: 'Billing', title: 'Biller 3', person: 'Yekaterina Kuznyuk' },
    { id: 'bl-dme', team: 'Billing', title: 'DME Tech', mark: '*', person: 'Tyanna Trail' },

    // Dental providers (unchanged from current chart)
    { id: 'dd', team: 'Dental Providers', title: 'Dental Director', person: 'Tanya Kushner, DDS' },
    { id: 'dp-sd1', team: 'Dental Providers', title: 'Dental Provider, Silverdale 1', person: 'Gemma Kwolek, DDS' },
    { id: 'dp-sd2', team: 'Dental Providers', title: 'Dental Provider, Silverdale 2', person: 'Elizabeth Smith, DMD' },
    { id: 'dp-sd3', team: 'Dental Providers', title: 'Dental Provider, Silverdale 3', person: 'Daniel Stuardo, DMD' },
    { id: 'dp-bf1', team: 'Dental Providers', title: 'Dental Provider, Bellevue / Federal Way 1', person: 'Bita Maraghehpour, DDS, MPH, DABOP' },
    { id: 'dp-bf2', team: 'Dental Providers', title: 'Dental Provider, Bellevue / Federal Way 2', person: 'Rattan Bains, DMD' },

    // Standalone roles reporting to Upper Management
    { id: 'sa-liaison', team: 'Reports to Upper Management', title: 'Practice Liaison', person: 'Lindsay Theriault' },
    { id: 'sa-ap', team: 'Reports to Upper Management', title: 'Accounts Payable Specialist / Administrative Assistant', person: 'Josy Haggard' },
    { id: 'sa-lab', team: 'Reports to Upper Management', title: 'Lab Tech', person: 'Chris Dryer' }
];

// Open items: dashed TBD placeholders on the chart, listed at the bottom.
window.OPEN_ITEMS = [
    { id: 'tbd-haley', label: 'Records', text: 'Haley: placement and title not final.', people: 'Hailey Dolmseth' },
    { id: 'tbd-patrick', label: 'DME-adjacent role', text: 'Patrick: DME-adjacent mixed role; the DME team will be mapped separately.', people: 'Patrick Mercurio' },
    { id: 'tbd-vas', label: 'Virtual assistants', text: 'Remaining virtual assistants (Danica, Richie, and others): placement pending a task summary from each VA.', people: 'Danica Siquioco, Ritchie Latasa, others' },
    { id: 'tbd-sleep', label: 'Sleep Medicine', text: 'Sleep medicine: confirm where it appears on the chart.', people: 'Joseph G Smith, DNP (Medical Director); Laetixia Dujon, MA; Mary Abastillas, MA' },
    { id: 'tbd-clinical', label: 'Clinical assistant seats', text: 'Clinical assistant seats: confirm the count per location, where Evelyn and new hire Jaylen Smith sit, and the open seat left by Anna.', people: 'Evelyn Simington; Jaylen Smith (new hire); open seat left by Anna' },
    { id: 'tbd-dayton', label: 'Front desk seat', text: 'Dayton: confirm which location’s front desk seat.', people: 'Dayton' }
];

// People named in the open items: listed in the roster drawer so they can be placed once decided.
window.PENDING_PEOPLE = [
    'Hailey Dolmseth', 'Patrick Mercurio', 'Danica Siquioco', 'Ritchie Latasa',
    'Joseph G Smith, DNP', 'Laetixia Dujon', 'Mary Abastillas',
    'Evelyn Simington', 'Jaylen Smith', 'Dayton'
];

window.FOOTNOTES = [
    { mark: '*', text: 'DME Tech: moves fully to billing once the DME wind-down is complete.' }
];

window.LEGEND_LEAD = 'Lead = hierarchy of knowledge. Leads are the go-to for process questions and training at their location or team. They do not manage people, approve PTO, or handle HR. People issues go to the supervisor/manager or upper management; any team member can go to anyone above them.';
