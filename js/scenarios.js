// js/scenarios.js
// 8 Scenarios: 4 Child Safe Kit + 4 Referral Lead
// Each scenario is a separate AI agent with its own context
// Voices alternate male/female

const SCENARIOS = [
    // ===== CHILD SAFE KIT (4) =====
    {
        id: "cs-1",
        agentId: "agent_2401knvkg47vf7994q0gjpaf3r5g", // Female voice agent
        voice: "female",
        leadType: "Child Safe Kit",
        name: "Jordan Riley",
        age: 29,
        city: "Houston, TX",
        occupation: "Warehouse supervisor",
        hourly: "$21/hour",
        spouse: "Pat Riley",
        kids: ["Mia (6)", "Jaylen (3)"],
        siblings: "Casey Riley",
        emergencyContacts: [
            { name: "Casey Riley", relation: "Sibling", phone: "832-445-9102" },
            { name: "Dana Brooks", relation: "Best friend", phone: "281-330-7741" }
        ],
        referrals: [
            { name: "Dana Brooks", relation: "Best friend" },
            { name: "Taylor Simms", relation: "Coworker" }
        ],
        bank: "Wells Fargo (brick and mortar)",
        sponsor: "union rep Marcus",
        quirk: "Kids are in peewee football — talks about practice schedule nonstop",
        healthIssues: false, dui: false, smoker: false
    },
    {
        id: "cs-2",
        agentId: "agent_8901knqjkwhaf5nremnpr37jvhsv", // Male voice agent
        voice: "male",
        leadType: "Child Safe Kit",
        name: "Alex Thompson",
        age: 32,
        city: "Katy, TX",
        occupation: "CNA at Methodist Hospital",
        hourly: "$19/hour",
        spouse: "Morgan Thompson",
        kids: ["Skylar (8)", "Noah (5)", "Luca (1)"],
        siblings: "Reese Thompson",
        emergencyContacts: [
            { name: "Reese Thompson", relation: "Sibling", phone: "713-882-4510" },
            { name: "Jamie Okafor", relation: "Neighbor", phone: "832-219-6633" }
        ],
        referrals: [
            { name: "Jamie Okafor", relation: "Neighbor" },
            { name: "Quinn Davis", relation: "Church friend" }
        ],
        bank: "Chase (brick and mortar)",
        sponsor: "coworker Brenda",
        quirk: "Just started a side business selling candles — brings it up constantly",
        healthIssues: false, dui: false, smoker: false
    },
    {
        id: "cs-3",
        agentId: "agent_2401knvkg47vf7994q0gjpaf3r5g", // Female voice agent
        voice: "female",
        leadType: "Child Safe Kit",
        name: "Dakota Perez",
        age: 34,
        city: "Sugar Land, TX",
        occupation: "Electrician apprentice",
        hourly: "$22/hour",
        spouse: "Kendall Perez",
        kids: ["Amara (7)", "Elias (2)"],
        siblings: "Frankie Perez",
        emergencyContacts: [
            { name: "Frankie Perez", relation: "Sibling", phone: "832-710-3344" },
            { name: "Sage Williams", relation: "Best friend", phone: "281-997-5501" }
        ],
        referrals: [
            { name: "Sage Williams", relation: "Best friend" },
            { name: "Rowan Mitchell", relation: "Coworker" }
        ],
        bank: "Navy Federal Credit Union",
        sponsor: "union hall",
        quirk: "Just adopted a rescue pitbull named Tank — very proud of it",
        healthIssues: false, dui: false, smoker: false
    },
    {
        id: "cs-4",
        agentId: "agent_8901knqjkwhaf5nremnpr37jvhsv", // Male voice agent
        voice: "male",
        leadType: "Child Safe Kit",
        name: "Casey Nguyen",
        age: 30,
        city: "Spring, TX",
        occupation: "Daycare teacher",
        hourly: "$16/hour",
        spouse: "Robin Nguyen",
        kids: ["Kai (9)", "Nyla (6)"],
        siblings: "Emery Nguyen",
        emergencyContacts: [
            { name: "Emery Nguyen", relation: "Sibling", phone: "346-221-8890" },
            { name: "Hayden Cole", relation: "Best friend", phone: "832-615-4423" }
        ],
        referrals: [
            { name: "Hayden Cole", relation: "Best friend" },
            { name: "Finley Grant", relation: "Neighbor" }
        ],
        bank: "Chase (brick and mortar)",
        sponsor: "mother-in-law",
        quirk: "Training for a half marathon — always talking about mile times",
        healthIssues: false, dui: false, smoker: false
    },

    // ===== REFERRAL LEAD (4) =====
    {
        id: "ref-1",
        agentId: "agent_2401knvkg47vf7994q0gjpaf3r5g", // Female voice agent
        voice: "female",
        leadType: "Referral Lead",
        name: "Pat Monroe",
        age: 31,
        city: "Cypress, TX",
        occupation: "Auto mechanic",
        hourly: "$20/hour",
        spouse: "Jesse Monroe",
        kids: ["Aria (5)"],
        siblings: "Blake Monroe",
        emergencyContacts: [
            { name: "Blake Monroe", relation: "Sibling", phone: "281-330-9182" },
            { name: "Skyler Grant", relation: "Best friend", phone: "832-770-4455" }
        ],
        referrals: [
            { name: "Skyler Grant", relation: "Best friend" },
            { name: "Harper Vega", relation: "Coworker" }
        ],
        bank: "Wells Fargo (brick and mortar)",
        referredBy: "Dana Brooks",
        quirk: "Really into fishing — talks about weekend bass trips at Lake Conroe",
        healthIssues: false, dui: false, smoker: false
    },
    {
        id: "ref-2",
        agentId: "agent_8901knqjkwhaf5nremnpr37jvhsv", // Male voice agent
        voice: "male",
        leadType: "Referral Lead",
        name: "Jamie Cortez",
        age: 25,
        city: "Humble, TX",
        occupation: "Retail manager at Target",
        hourly: "$18/hour",
        spouse: null,
        kids: [],
        siblings: "Phoenix Cortez",
        emergencyContacts: [
            { name: "Phoenix Cortez", relation: "Sibling", phone: "346-112-7730" },
            { name: "Lennox Ray", relation: "Best friend", phone: "713-885-2210" }
        ],
        referrals: [
            { name: "Lennox Ray", relation: "Best friend" },
            { name: "Emerson Clark", relation: "Roommate" }
        ],
        bank: "Cash App / Chime (online only)",
        referredBy: "Taylor Simms",
        quirk: "Huge anime fan — has posters visible in the background",
        healthIssues: false, dui: false, smoker: false
    },
    {
        id: "ref-3",
        agentId: "agent_2401knvkg47vf7994q0gjpaf3r5g", // Female voice agent
        voice: "female",
        leadType: "Referral Lead",
        name: "Riley Chen",
        age: 28,
        city: "Pasadena, TX",
        occupation: "Phlebotomist",
        hourly: "$17/hour",
        spouse: "Ash Chen",
        kids: ["Luna (3)"],
        siblings: "Drew Chen",
        emergencyContacts: [
            { name: "Drew Chen", relation: "Sibling", phone: "832-449-3310" },
            { name: "Marley James", relation: "Best friend", phone: "281-220-8854" }
        ],
        referrals: [
            { name: "Marley James", relation: "Best friend" },
            { name: "Oakley Flores", relation: "Cousin" }
        ],
        bank: "Chase (brick and mortar)",
        referredBy: "Quinn Davis",
        quirk: "Just got really into meal prepping — talks about macros and containers",
        healthIssues: false, dui: false, smoker: false
    },
    {
        id: "ref-4",
        agentId: "agent_8901knqjkwhaf5nremnpr37jvhsv", // Male voice agent
        voice: "male",
        leadType: "Referral Lead",
        name: "Avery Marshall",
        age: 35,
        city: "Baytown, TX",
        occupation: "Forklift operator",
        hourly: "$23/hour",
        spouse: "Rory Marshall",
        kids: ["Jace (10)", "Vera (7)"],
        siblings: "Shiloh Marshall",
        emergencyContacts: [
            { name: "Shiloh Marshall", relation: "Sibling", phone: "713-550-1199" },
            { name: "Sutton Price", relation: "Best friend", phone: "832-884-6677" }
        ],
        referrals: [
            { name: "Sutton Price", relation: "Best friend" },
            { name: "Milan Torres", relation: "Neighbor" }
        ],
        bank: "Regions Bank (brick and mortar)",
        referredBy: "Cameron Ford",
        quirk: "Coaches little league — brings up the team's record constantly",
        healthIssues: false, dui: false, smoker: false
    }
];

// Demeanor pools per difficulty level
const DEMEANORS = {
    1: ["Friendly", "Agreeable", "Curious", "Easygoing"],
    2: ["Distracted", "Talkative", "Hesitant", "Confused"],
    3: ["Skeptical", "Impatient", "Resistant", "Hostile"]
};

// Fisher-Yates shuffle
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

let shuffledBank = [];

export function getNextScenario(level) {
    // Refill & reshuffle when exhausted
    if (shuffledBank.length === 0) {
        shuffledBank = shuffle(SCENARIOS);
    }

    const prospect = shuffledBank.pop();

    // Pick a random demeanor for the current level
    const pool = DEMEANORS[level] || DEMEANORS[1];
    const demeanor = pool[Math.floor(Math.random() * pool.length)];

    return { ...prospect, demeanor };
}

// Build the context string that gets sent to the AI agent
// Each agent only receives its OWN scenario context — no cross-contamination
export function buildLeadContextString(prospect) {
    let ctx = `My name is ${prospect.name}.`;

    if (prospect.spouse) {
        ctx += ` My spouse is ${prospect.spouse}.`;
    } else {
        ctx += ` I am single.`;
    }

    if (prospect.kids.length > 0) {
        ctx += ` I have ${prospect.kids.length} kid(s): ${prospect.kids.join(", ")}.`;
    }

    ctx += ` I work as a ${prospect.occupation} making ${prospect.hourly}.`;
    ctx += ` I bank with ${prospect.bank}.`;
    ctx += ` My sibling is ${prospect.siblings}.`;

    if (prospect.referredBy) {
        ctx += ` ${prospect.referredBy} told me you'd be calling.`;
    } else if (prospect.sponsor) {
        ctx += ` ${prospect.sponsor} set this up for me.`;
    }

    ctx += ` Fun fact: ${prospect.quirk}`;

    return ctx;
}

// Get the full list for reference (e.g. admin/config views)
export function getAllScenarios() {
    return SCENARIOS;
}
