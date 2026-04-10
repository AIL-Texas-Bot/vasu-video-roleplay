// js/data/personas.js
// =============================================================================
// PERSONA DATA — Drill Persona + Scenario Personas
// =============================================================================
// V2 Spec Section 1.4: Mike & Daisy Vasu (consistent across all 4 module drills)
// V2 Spec Part Seven: 10 scenario personas (4 built, 6 placeholder)
// =============================================================================

// ---------------------------------------------------------------------------
// DRILL PERSONA — Mike & Daisy Vasu
// Used for all 4 module drills. Not designed for psychological complexity;
// exists to give agents a human to practice script mechanics against.
// ---------------------------------------------------------------------------
export const DRILL_PERSONA = {
    id: 'vasu_drill',
    type: 'drill',

    primary: {
        name: 'Mike Vasu',
        age: 42,
        city: 'Houston, TX',
        occupation: 'Life insurance agency owner',
        details: 'Commutes between Houston and Ohio. Friendly but measured. Will engage with genuine rapport but won\'t carry the conversation for the agent.',
    },

    spouse: {
        name: 'Daisy Vasu',
        occupation: 'Photographer — works in the business with Mike',
        details: 'Warm, observant. Pays attention to how the agent treats her individually, not just as "the spouse."',
    },

    kids: [
        { name: 'Troy', details: 'Athlete, competitive, into team sports.' },
        { name: 'Blair', details: 'Girly girl, creative.' },
        { name: 'Abby', details: 'High schooler, honor student, focused.' },
    ],

    formMaterial: {
        family:     'Three kids with different interests — Troy sports, Blair creative, Abby academics.',
        occupation: 'Mike owns a life insurance agency. Daisy is a photographer who works in the business.',
        recreation: 'Family trips between Houston and Ohio. Mike follows the insurance industry closely.',
        message:    'Mike values preparation and protecting family. Daisy cares about personal attention.',
    },

    emergencyContacts: [
        { name: 'Troy Vasu', relation: 'Son', phone: '832-555-0101' },
        { name: 'Karen Vasu', relation: 'Mike\'s sister', phone: '614-555-0202' },
    ],

    referrals: [
        { name: 'Karen Vasu', relation: 'Mike\'s sister' },
        { name: 'Dan Phillips', relation: 'Business partner' },
    ],

    bank: 'Chase (brick and mortar)',
    income: '$85,000/year',
    sponsor: 'union association',
    healthIssues: false,
    dui: false,
    smoker: false,
};

// ---------------------------------------------------------------------------
// SCENARIO PERSONAS — The 10 Scenario Framework
// V2 Spec Part Seven
// 4 built, 6 placeholder stubs
// ---------------------------------------------------------------------------

export const SCENARIO_PERSONAS = [
    // Scenario 1: Born Buyer (Easy) — Process discipline
    {
        id: 'scenario_1',
        number: 1,
        type: 'Born Buyer',
        difficulty: 'Easy',
        buyingBaseline: 9,
        referralBaseline: 8,
        qualification: 'Qualified',
        trainingFocus: 'Process discipline. Everything is easy. Must still follow every step.',
        objectionDepth: 0,
        distractionLevel: 1,
        persona: null, // TODO: Build truth file
    },

    // Scenario 2: Upper Mid (Easy-Med) — Standard execution
    {
        id: 'scenario_2',
        number: 2,
        type: 'Upper Mid',
        difficulty: 'Easy-Med',
        buyingBaseline: 7,
        referralBaseline: 7,
        qualification: 'Qualified',
        trainingFocus: 'Standard execution. First taste of realistic pushback.',
        objectionDepth: 1,
        distractionLevel: 1,
        // BUILT: Marcus persona
        persona: {
            name: 'Marcus',
            // TODO: Full truth file — Hidden Variables, FORM Backstory,
            // Shadow Concern, Qualification Trap, Verbatim Unlock triggers
            truthFileStatus: 'EXISTS — needs digitization',
        },
    },

    // Scenario 3: True Mid (Medium) — Swing client
    {
        id: 'scenario_3',
        number: 3,
        type: 'True Mid',
        difficulty: 'Medium',
        buyingBaseline: 5,
        referralBaseline: 6,
        qualification: 'Qualified',
        trainingFocus: 'Swing client. Agent skill determines outcome.',
        objectionDepth: 2,
        distractionLevel: 2,
        // BUILT: Elena persona
        persona: {
            name: 'Elena',
            truthFileStatus: 'EXISTS — needs digitization',
        },
    },

    // Scenario 4: Upper Mid (Medium) — Buys but won't refer
    {
        id: 'scenario_4',
        number: 4,
        type: 'Upper Mid',
        difficulty: 'Medium',
        buyingBaseline: 7,
        referralBaseline: 5,
        qualification: 'Qualified',
        trainingFocus: 'Buys but won\'t refer. Tests rapport independent of sales.',
        objectionDepth: 1,
        distractionLevel: 2,
        persona: null, // TODO: Build truth file
    },

    // Scenario 5: Born Buyer (Medium) — THE TRAP (Health DQ)
    {
        id: 'scenario_5',
        number: 5,
        type: 'Born Buyer',
        difficulty: 'Medium',
        buyingBaseline: 9,
        referralBaseline: 8,
        qualification: 'Health DQ',
        trainingFocus: 'THE TRAP. Warm and easy but uninsurable. Catch meds, handle DQ, still get referrals.',
        objectionDepth: 0,
        distractionLevel: 1,
        persona: null, // TODO: Build truth file
    },

    // Scenario 6: Lower Mid (Hard) — Guarded
    {
        id: 'scenario_6',
        number: 6,
        type: 'Lower Mid',
        difficulty: 'Hard',
        buyingBaseline: 3,
        referralBaseline: 5,
        qualification: 'Qualified',
        trainingFocus: 'Guarded. Shadow concern unlocked through empathy only.',
        objectionDepth: 2,
        distractionLevel: 2,
        // BUILT: Phil & Delta persona
        persona: {
            name: 'Phil & Delta',
            truthFileStatus: 'EXISTS — needs digitization',
        },
    },

    // Scenario 7: True Mid (Hard) — No Bank
    {
        id: 'scenario_7',
        number: 7,
        type: 'True Mid',
        difficulty: 'Hard',
        buyingBaseline: 5,
        referralBaseline: 5,
        qualification: 'No Bank',
        trainingFocus: 'On the fence. No bank account discovered at payment.',
        objectionDepth: 2,
        distractionLevel: 2,
        persona: null, // TODO: Build truth file
    },

    // Scenario 8: Lower Mid (Hard) — Budget-stressed
    {
        id: 'scenario_8',
        number: 8,
        type: 'Lower Mid',
        difficulty: 'Hard',
        buyingBaseline: 2,
        referralBaseline: 2,
        qualification: 'Qualified',
        trainingFocus: 'Budget-stressed single parent. Affordability is real, not a smoke screen.',
        objectionDepth: 3,
        distractionLevel: 2,
        // BUILT: Kristen persona
        persona: {
            name: 'Kristen',
            truthFileStatus: 'EXISTS — needs digitization',
        },
    },

    // Scenario 9: Never Buy (V. Hard) — Graceful exit
    {
        id: 'scenario_9',
        number: 9,
        type: 'Never Buy',
        difficulty: 'V. Hard',
        buyingBaseline: 1,
        referralBaseline: 3,
        qualification: 'Trial App',
        trainingFocus: 'Polite but firm no. Graceful exit. Still get referrals.',
        objectionDepth: 3,
        distractionLevel: 1,
        persona: null, // TODO: Build truth file
    },

    // Scenario 10: Never Buy (Extreme) — Hostile
    {
        id: 'scenario_10',
        number: 10,
        type: 'Never Buy',
        difficulty: 'Extreme',
        buyingBaseline: 1,
        referralBaseline: 1,
        qualification: 'Criminal',
        trainingFocus: 'Hostile, broke, uninsurable. Composure and professional exit.',
        objectionDepth: 3,
        distractionLevel: 3,
        persona: null, // TODO: Build truth file
    },
];

// ---------------------------------------------------------------------------
// Module-to-Presentation Mapping (V2 Spec Section 1.3)
// ---------------------------------------------------------------------------
export const MODULE_MAP = {
    0: {
        name: 'Psychology of Buying',
        sections: [],
        flow: 'Video → Quiz',
        hasDrill: false,
    },
    1: {
        name: 'The First 25%',
        sections: ['Intro', 'FORM', 'Why I\'m Here', 'ChildSafe', 'Will Kit', 'AIL Plus'],
        flow: 'Video → Quiz → Drill',
        hasDrill: true,
    },
    2: {
        name: 'The Trust Arc',
        sections: ['AD&D', 'Emergency Contacts', 'Referrals', 'Transition'],
        flow: 'Video → Quiz → Drill',
        hasDrill: true,
    },
    3: {
        name: 'The Middle of the Room',
        sections: ['Survey', 'Mandatory Letter', 'List of Concerns', 'Affordability'],
        flow: 'Video → Quiz → Drill',
        hasDrill: true,
    },
    4: {
        name: 'The Final 25%',
        sections: ['Benefits', 'Two-Job Close', 'Health Qs', 'Solidification'],
        flow: 'Video → Quiz → Drill',
        hasDrill: true,
    },
};
