// js/sessionHistory.js
// =============================================================================
// SESSION HISTORY — localStorage Persistence
// =============================================================================
// Tracks every completed evaluation so agents can review their progress.
//
// Each session record contains:
//   - scenarioId, leadType, level
//   - selfScore total, AI score total
//   - Whether they passed
//   - Timestamp
//
// FUTURE: Send this data to a server-side analytics endpoint.
// =============================================================================

const STORAGE_KEY = 'vasuSessionHistory';
const MAX_HISTORY = 50; // Cap to avoid unbounded localStorage growth

/**
 * @typedef {Object} SessionRecord
 * @property {string}  id          - Unique session ID (timestamp-based)
 * @property {string}  scenarioId  - Scenario that was played
 * @property {string}  leadType    - 'Child Safe Kit' | 'Referral Lead'
 * @property {number}  level       - Difficulty level (1, 2, or 3)
 * @property {number}  selfTotal   - Agent's self-score total
 * @property {number}  aiTotal     - AI evaluation total
 * @property {boolean} passed      - Whether they hit 70+
 * @property {string}  timestamp   - ISO timestamp string
 */

/**
 * Save a completed session to history.
 *
 * @param {Object} params
 * @param {Object} params.scenario   - Full scenario object
 * @param {number} params.level      - Active level at time of session
 * @param {Object} params.selfScore  - Self-score data from getSelfScoreData()
 * @param {Object} params.aiResult   - Result from evaluateSession()
 */
export function saveSession({ scenario, level, selfScore, aiResult }) {
    const history = getHistory();

    /** @type {SessionRecord} */
    const record = {
        id:         `session_${Date.now()}`,
        scenarioId: scenario.id,
        leadType:   scenario.leadType,
        level,
        selfTotal:  selfScore.total,
        aiTotal:    aiResult.total,
        passed:     aiResult.total >= 70,
        timestamp:  new Date().toISOString()
    };

    history.unshift(record); // Most recent first

    // Trim to max
    if (history.length > MAX_HISTORY) history.splice(MAX_HISTORY);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    console.log(`[sessionHistory] Saved session: ${record.id} | AI Score: ${record.aiTotal} | Passed: ${record.passed}`);
    return record;
}

/**
 * Retrieve all saved session records.
 * @returns {SessionRecord[]}
 */
export function getHistory() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

/**
 * Get a summary of performance stats across all sessions.
 * @returns {{ totalSessions: number, passRate: number, avgAiScore: number, bestScore: number }}
 */
export function getStats() {
    const history = getHistory();
    if (!history.length) return { totalSessions: 0, passRate: 0, avgAiScore: 0, bestScore: 0 };

    const passed     = history.filter(s => s.passed).length;
    const avgAiScore = Math.round(history.reduce((sum, s) => sum + s.aiTotal, 0) / history.length);
    const bestScore  = Math.max(...history.map(s => s.aiTotal));

    return {
        totalSessions: history.length,
        passRate:      Math.round((passed / history.length) * 100),
        avgAiScore,
        bestScore
    };
}

/**
 * Clear all session history (for reset/debug purposes).
 */
export function clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
    console.log('[sessionHistory] History cleared.');
}
