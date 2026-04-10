// js/engine/stateManager.js
// =============================================================================
// STATE MANAGER — Agent Progression Across All Phases
// =============================================================================
// Tracks where an agent is in the 3-phase training journey:
//   Phase 1 (Learn It): Video → Quiz per module
//   Phase 2 (Drill It): Roleplay drill per module (7.0+ to pass)
//   Phase 3 (Live It):  10 full-presentation scenarios
//
// All state persisted to localStorage under key 'vasuTrainingState'.
// =============================================================================

const STORAGE_KEY = 'vasuTrainingState';

const DEFAULT_STATE = {
    agentName: '',
    modules: {
        0: { videoWatched: false, quizPassed: false, quizScore: null, quizAttempts: 0 },
        1: { videoWatched: false, quizPassed: false, quizScore: null, quizAttempts: 0, drillPassed: false, drillScore: null, drillAttempts: 0 },
        2: { videoWatched: false, quizPassed: false, quizScore: null, quizAttempts: 0, drillPassed: false, drillScore: null, drillAttempts: 0 },
        3: { videoWatched: false, quizPassed: false, quizScore: null, quizAttempts: 0, drillPassed: false, drillScore: null, drillAttempts: 0 },
        4: { videoWatched: false, quizPassed: false, quizScore: null, quizAttempts: 0, drillPassed: false, drillScore: null, drillAttempts: 0 },
    },
    scenariosUnlocked: false,
    scenarioHistory: [],
    currentPhase: 1 // 1=Learn, 2=Drill, 3=Live
};

let _state = null;
let _listeners = [];

// ---------------------------------------------------------------------------
// Load / Save
// ---------------------------------------------------------------------------
function load() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        _state = raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
    } catch {
        _state = { ...DEFAULT_STATE };
    }
}

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
    _listeners.forEach(fn => fn(_state));
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** Get the full state object (read-only copy). */
export function getState() {
    if (!_state) load();
    return { ..._state };
}

/** Set the agent's display name. */
export function setAgentName(name) {
    if (!_state) load();
    _state.agentName = name.trim();
    save();
}

/** Subscribe to state changes. Returns unsubscribe function. */
export function subscribe(fn) {
    _listeners.push(fn);
    return () => { _listeners = _listeners.filter(f => f !== fn); };
}

// ---------------------------------------------------------------------------
// Module Progression
// ---------------------------------------------------------------------------

/** Mark a module's video as watched. */
export function markVideoWatched(moduleId) {
    if (!_state) load();
    _state.modules[moduleId].videoWatched = true;
    save();
}

/**
 * Record a quiz attempt.
 * @param {number} moduleId - 0–4
 * @param {number} score - 0–100 (percentage)
 */
export function recordQuizAttempt(moduleId, score) {
    if (!_state) load();
    const mod = _state.modules[moduleId];
    mod.quizAttempts++;
    mod.quizScore = score;
    if (score >= 80) mod.quizPassed = true;
    save();
}

/**
 * Record a drill attempt (modules 1–4 only).
 * @param {number} moduleId - 1–4
 * @param {number} composite - 0.0–10.0
 */
export function recordDrillAttempt(moduleId, composite) {
    if (!_state) load();
    const mod = _state.modules[moduleId];
    mod.drillAttempts++;
    mod.drillScore = composite;
    if (composite >= 7.0) mod.drillPassed = true;
    checkScenariosUnlock();
    save();
}

/** Check if all 4 drills are passed → unlock scenarios. */
function checkScenariosUnlock() {
    const allPassed = [1, 2, 3, 4].every(id => _state.modules[id].drillPassed);
    if (allPassed) {
        _state.scenariosUnlocked = true;
        _state.currentPhase = 3;
    }
}

/**
 * Record a completed scenario session.
 * @param {Object} record - { scenarioId, level, selfTotal, aiTotal, passed, timestamp }
 */
export function recordScenario(record) {
    if (!_state) load();
    _state.scenarioHistory.unshift(record);
    if (_state.scenarioHistory.length > 50) _state.scenarioHistory.splice(50);
    save();
}

// ---------------------------------------------------------------------------
// Gate Logic — What's Unlocked?
// ---------------------------------------------------------------------------

/**
 * Determine what's currently accessible for the agent.
 * Returns an object with boolean flags for every possible action.
 */
export function getGates() {
    if (!_state) load();
    const m = _state.modules;

    return {
        // Module 0: Always available
        canWatchVideo0: true,
        canTakeQuiz0:   m[0].videoWatched,
        quiz0Passed:    m[0].quizPassed,

        // Module 1: Unlocks after Module 0 quiz passes
        canWatchVideo1: m[0].quizPassed,
        canTakeQuiz1:   m[0].quizPassed && m[1].videoWatched,
        quiz1Passed:    m[1].quizPassed,
        canDrill1:      m[1].quizPassed,
        drill1Passed:   m[1].drillPassed,

        // Module 2: Unlocks after Module 1 drill passes
        canWatchVideo2: m[1].drillPassed,
        canTakeQuiz2:   m[1].drillPassed && m[2].videoWatched,
        quiz2Passed:    m[2].quizPassed,
        canDrill2:      m[2].quizPassed,
        drill2Passed:   m[2].drillPassed,

        // Module 3: Unlocks after Module 2 drill passes
        canWatchVideo3: m[2].drillPassed,
        canTakeQuiz3:   m[2].drillPassed && m[3].videoWatched,
        quiz3Passed:    m[3].quizPassed,
        canDrill3:      m[3].quizPassed,
        drill3Passed:   m[3].drillPassed,

        // Module 4: Unlocks after Module 3 drill passes
        canWatchVideo4: m[3].drillPassed,
        canTakeQuiz4:   m[3].drillPassed && m[4].videoWatched,
        quiz4Passed:    m[4].quizPassed,
        canDrill4:      m[4].quizPassed,
        drill4Passed:   m[4].drillPassed,

        // Scenarios: Unlocks after all 4 drills pass
        scenariosUnlocked: _state.scenariosUnlocked,
    };
}

/**
 * Get the next recommended action for the agent.
 * Returns { phase, moduleId, action, label }
 */
export function getNextAction() {
    if (!_state) load();
    const g = getGates();

    // Phase 1 / 2: Walk through modules in order
    for (let id = 0; id <= 4; id++) {
        const mod = _state.modules[id];

        if (!mod.videoWatched && g[`canWatchVideo${id}`]) {
            return { phase: 1, moduleId: id, action: 'video', label: `Watch Module ${id} Video` };
        }
        if (!mod.quizPassed && g[`canTakeQuiz${id}`]) {
            return { phase: 1, moduleId: id, action: 'quiz', label: `Take Module ${id} Quiz` };
        }
        if (id >= 1 && !mod.drillPassed && g[`canDrill${id}`]) {
            return { phase: 2, moduleId: id, action: 'drill', label: `Module ${id} Drill` };
        }
    }

    // Phase 3
    if (_state.scenariosUnlocked) {
        return { phase: 3, moduleId: null, action: 'scenarios', label: 'Enter Scenario Mode' };
    }

    return { phase: 1, moduleId: 0, action: 'video', label: 'Watch Module 0 Video' };
}

/** Reset all progress (debug). */
export function resetAll() {
    _state = { ...DEFAULT_STATE };
    save();
    console.log('[stateManager] All progress reset.');
}
