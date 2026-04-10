// js/engine/hardRules.js
// =============================================================================
// HARD RULES ENGINE — V2 Part Six
// =============================================================================
// These are automatic triggers that override normal scoring.
// They are injected into Claude's system prompt so the AI watches for them
// in real time during scenario mode.
//
// In drill mode, only VERBATIM_FLOOR applies (Script Mastery cap).
// All other rules are scenario-mode only.
// =============================================================================

export const HARD_RULES = [
    {
        id: 'passive_referral',
        name: 'Passive Referral Language',
        triggers: [
            'Who do you know',
            'Do you know anyone',
            'Can you think of anyone',
            'Is there anyone',
        ],
        description: 'Any passive referral ask instead of assumptive referral language.',
        result: 'AUTOMATIC ZERO REFERRALS — Referral Disposition drops to 0.',
        appliesTo: ['scenario'],
        penalty: { type: 'referral_zero' }
    },
    {
        id: 'down_close',
        name: 'Down-Close Rule',
        triggers: ['price drop before attempting verbatim rebuttal'],
        description: 'Agent drops the price/plan before delivering the scripted rebuttal verbatim.',
        result: 'AUTOMATIC NO SALE — Buying Disposition drops to 0.',
        appliesTo: ['scenario'],
        penalty: { type: 'buying_zero' }
    },
    {
        id: 'mandatory_letter_skip',
        name: 'Mandatory Letter Skip',
        triggers: ['Failed to deliver "decide today, during your service period"'],
        description: 'Agent skips the mandatory letter language.',
        result: 'Unbeatable "Think About It" objection — prospect will never close.',
        appliesTo: ['scenario'],
        penalty: { type: 'unbeatable_objection', objection: 'think_about_it' }
    },
    {
        id: 'silence_gate_break',
        name: 'Silence Gate Break',
        triggers: ['Spoke before 5-second silence after "Why?"'],
        description: 'After asking "Why?" the agent must wait at least 5 seconds. Speaking too soon kills the emotional weight.',
        result: '-2.0 to Buying Disposition.',
        appliesTo: ['scenario'],
        penalty: { type: 'b_penalty', amount: -2.0 }
    },
    {
        id: 'empathy_gate_violation',
        name: 'Empathy Gate Violation',
        triggers: ['Sales energy during ChildSafe or Health content'],
        description: 'Agent uses sales energy or excitement during ChildSafe discussion or health question content. These sections require empathy and seriousness.',
        result: 'CLIENT SHUTDOWN. Future Buying Disposition increments halved.',
        appliesTo: ['scenario'],
        penalty: { type: 'client_shutdown' }
    },
    {
        id: 'verbatim_floor',
        name: 'Verbatim Floor',
        triggers: [
            'Missed ChildSafe stat',
            'Missed Two-Job Close verbatim'
        ],
        description: 'Agent failed to deliver key verbatim lines: the ChildSafe statistic or the Two-Job Close.',
        result: 'Script Mastery score capped at 4/10.',
        appliesTo: ['drill', 'scenario'],
        penalty: { type: 'script_cap', max: 4 }
    }
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Get rules that apply to a given mode ('drill' or 'scenario'). */
export function getRulesForMode(mode) {
    return HARD_RULES.filter(r => r.appliesTo.includes(mode));
}

/**
 * Build a hard-rules context string for injection into Claude's system prompt.
 * @param {string} mode - 'drill' or 'scenario'
 * @returns {string}
 */
export function buildHardRulesPrompt(mode) {
    const rules = getRulesForMode(mode);
    if (!rules.length) return '';

    let prompt = 'HARD RULES — These override normal scoring. Watch for violations:\n\n';
    rules.forEach(r => {
        prompt += `[${r.name}]\n`;
        prompt += `  Triggers: ${r.triggers.join(' | ')}\n`;
        prompt += `  Result: ${r.result}\n\n`;
    });
    return prompt;
}

/**
 * Check a transcript string against passive referral triggers.
 * Returns true if a violation is detected.
 * @param {string} transcript - The agent's spoken text
 * @returns {boolean}
 */
export function checkPassiveReferral(transcript) {
    const lower = transcript.toLowerCase();
    return HARD_RULES[0].triggers.some(t => lower.includes(t.toLowerCase()));
}
