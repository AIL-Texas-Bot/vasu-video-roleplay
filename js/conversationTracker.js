// js/conversationTracker.js
// =============================================================================
// CONVERSATION TRACKER — Backstory Discovery & Gated Progression
// =============================================================================
// PURPOSE:
//   Tracks which prospect backstory fields the agent has discovered through
//   natural rapport-building conversation. The AI roleplay agent (ElevenLabs)
//   will call back into this module to mark fields as "revealed" as the
//   conversation progresses.
//
// GATED PROGRESSION LOGIC:
//   Each scenario type has required discovery milestones. The session cannot
//   be considered complete (and the "End Roleplay" button should remain
//   locked/discouraged) until minimum milestones are met.
//
//   Child Safe Kit minimum milestones:
//     - prospect's occupation discovered
//     - spouse or single status confirmed
//     - emergency contact 1 name collected
//     - referral 1 name collected
//
//   Referral Lead minimum milestones:
//     - referredBy acknowledged ("yes I know [name]")
//     - occupation discovered
//     - emergency contact 1 name collected
//     - referral 1 name collected
//
// HOW THIS CONNECTS TO ELEVENLABS:
//   ElevenLabs supports a "client_tools" or webhook callback mechanism.
//   When the prospect AI decides to reveal a piece of information, it
//   triggers a client tool call (e.g., "reveal_field") which fires a
//   JavaScript function in the browser. That function calls markRevealed().
//
//   Example ElevenLabs client tool config:
//   {
//     "name": "reveal_field",
//     "description": "Called when the prospect naturally reveals a piece of information",
//     "parameters": {
//       "field": { "type": "string", "description": "e.g. 'occupation', 'spouse', 'emergency_contact_1'" }
//     }
//   }
//
// TODO: AI INTEGRATION
//   1. Register "reveal_field" as a client tool in ElevenLabs agent config
//   2. In the ElevenLabs onToolCall handler, call conversationTracker.markRevealed(field)
//   3. Subscribe to onProgressUpdate to update the UI milestone checklist
// =============================================================================

// Required fields per lead type for minimum passing progression
const MILESTONES = {
    'Child Safe Kit': [
        { field: 'occupation',          label: 'Discovered their job' },
        { field: 'spouse',              label: 'Confirmed marital status' },
        { field: 'emergency_contact_1', label: 'Got emergency contact name' },
        { field: 'referral_1',          label: 'Collected first referral' },
    ],
    'Referral Lead': [
        { field: 'referred_by',         label: 'Acknowledged the referral source' },
        { field: 'occupation',          label: 'Discovered their job' },
        { field: 'emergency_contact_1', label: 'Got emergency contact name' },
        { field: 'referral_1',          label: 'Collected first referral' },
    ]
};

// Internal state
let _revealed       = new Set();
let _scenario       = null;
let _progressCb     = null;

/**
 * Initialize the tracker for a new session.
 * Call this at the start of each roleplay.
 *
 * @param {Object} scenario - The active scenario object
 */
export function initTracker(scenario) {
    _revealed   = new Set();
    _scenario   = scenario;
    console.log(`[conversationTracker] Initialized for scenario: ${scenario.id} (${scenario.leadType})`);
}

/**
 * Mark a backstory field as discovered by the agent through conversation.
 * Called by the ElevenLabs client tool handler.
 *
 * @param {string} field - e.g. 'occupation', 'spouse', 'emergency_contact_1', 'referral_1'
 */
export function markRevealed(field) {
    _revealed.add(field);
    console.log(`[conversationTracker] Revealed: ${field} | Total: ${_revealed.size}`);
    _progressCb?.(getProgress());
}

/**
 * Get the current progression state.
 * @returns {{ milestones: Array, completedCount: number, totalCount: number, canEnd: boolean }}
 */
export function getProgress() {
    const milestones  = getMilestones();
    const completed   = milestones.filter(m => _revealed.has(m.field));
    const canEnd      = completed.length >= milestones.length;

    return {
        milestones:     milestones.map(m => ({ ...m, completed: _revealed.has(m.field) })),
        completedCount: completed.length,
        totalCount:     milestones.length,
        canEnd,
        revealedFields: [..._revealed]
    };
}

/**
 * Get the milestone list for the current scenario's lead type.
 * @returns {Array}
 */
export function getMilestones() {
    if (!_scenario) return [];
    return MILESTONES[_scenario.leadType] || [];
}

/**
 * Register a callback to receive progress updates whenever a field is revealed.
 * Use this to update the UI milestone checklist in real time.
 *
 * @param {Function} fn - Receives the result of getProgress()
 */
export function onProgressUpdate(fn) {
    _progressCb = fn;
}

/**
 * Reset the tracker (e.g. on retry or new session).
 */
export function resetTracker() {
    _revealed   = new Set();
    _scenario   = null;
    _progressCb = null;
    console.log('[conversationTracker] Reset.');
}
