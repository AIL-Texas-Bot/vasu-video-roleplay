// js/engine/stateManager.js

const STORAGE_KEY = "vasuTrainerState_v2";

const DEFAULT_STATE = {
  agentName: null,
  modules: {
    0: { videoWatched: false, quizPassed: false, quizBestScore: 0, drillPassed: false, drillBestScore: 0 },
    1: { videoWatched: false, quizPassed: false, quizBestScore: 0, drillPassed: false, drillBestScore: 0 },
    2: { videoWatched: false, quizPassed: false, quizBestScore: 0, drillPassed: false, drillBestScore: 0 },
    3: { videoWatched: false, quizPassed: false, quizBestScore: 0, drillPassed: false, drillBestScore: 0 },
    4: { videoWatched: false, quizPassed: false, quizBestScore: 0, drillPassed: false, drillBestScore: 0 },
  },
  scenariosUnlocked: false,
  levelsBestScore: { 1: 0, 2: 0, 3: 0 },
  levelsUnlocked: { 1: true, 2: false, 3: false },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const saved = JSON.parse(raw);
    // Deep merge to handle new keys added in updates
    const state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    if (saved.agentName) state.agentName = saved.agentName;
    if (saved.modules) {
      for (let id = 0; id <= 4; id++) {
        if (saved.modules[id]) {
          state.modules[id] = { ...state.modules[id], ...saved.modules[id] };
        }
      }
    }
    if (saved.scenariosUnlocked) state.scenariosUnlocked = saved.scenariosUnlocked;
    if (saved.levelsBestScore) state.levelsBestScore = { ...state.levelsBestScore, ...saved.levelsBestScore };
    if (saved.levelsUnlocked) state.levelsUnlocked = { ...state.levelsUnlocked, ...saved.levelsUnlocked };
    return state;
  } catch (e) {
    console.error("[stateManager] Load error:", e);
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error("[stateManager] Save error:", e);
  }
}

export function getState() {
  return load();
}

export function setAgentName(name) {
  const state = load();
  state.agentName = name.trim();
  save(state);
}

export function markVideoWatched(moduleId) {
  const state = load();
  state.modules[moduleId].videoWatched = true;
  save(state);
  console.log(`[stateManager] Module ${moduleId} video marked watched`);
}

export function recordQuizAttempt(moduleId, scorePercent) {
  const state = load();
  const mod = state.modules[moduleId];
  if (scorePercent > mod.quizBestScore) mod.quizBestScore = scorePercent;
  if (scorePercent >= 80) {
    mod.quizPassed = true;
    console.log(`[stateManager] Module ${moduleId} quiz PASSED (${scorePercent}%)`);
  } else {
    console.log(`[stateManager] Module ${moduleId} quiz attempt: ${scorePercent}% (need 80%)`);
  }
  save(state);
  return mod.quizPassed;
}

export function recordDrillAttempt(moduleId, compositeScore) {
  const state = load();
  const mod = state.modules[moduleId];
  if (compositeScore > mod.drillBestScore) mod.drillBestScore = compositeScore;
  if (compositeScore >= 7.0) {
    mod.drillPassed = true;
    console.log(`[stateManager] Module ${moduleId} drill PASSED (${compositeScore}/10)`);
  } else {
    console.log(`[stateManager] Module ${moduleId} drill attempt: ${compositeScore}/10 (need 7.0)`);
  }
  // Check if all drills passed to unlock scenarios
  const allDrillsPassed = [1, 2, 3, 4].every(id => state.modules[id]?.drillPassed);
  if (allDrillsPassed) {
    state.scenariosUnlocked = true;
    console.log("[stateManager] All drills passed — SCENARIOS UNLOCKED");
  }
  save(state);
  return mod.drillPassed;
}

export function recordScenarioScore(level, aiScore) {
  const state = load();
  if (aiScore > (state.levelsBestScore[level] || 0)) {
    state.levelsBestScore[level] = aiScore;
  }
  if (aiScore >= 70 && level < 3) {
    state.levelsUnlocked[level + 1] = true;
    console.log(`[stateManager] Level ${level + 1} UNLOCKED (scored ${aiScore} on Level ${level})`);
  }
  save(state);
}

export function getGates() {
  const state = load();
  const m = state.modules;
  return {
    canWatchVideo0: true,
    canWatchVideo1: m[0].quizPassed,
    canWatchVideo2: m[1].drillPassed,
    canWatchVideo3: m[2].drillPassed,
    canWatchVideo4: m[3].drillPassed,
    scenariosUnlocked: state.scenariosUnlocked,
  };
}

export function getNextAction(moduleId) {
  const state = load();
  const mod = state.modules[moduleId];
  if (!mod.videoWatched) return "video";
  if (!mod.quizPassed) return "quiz";
  if (moduleId >= 1 && !mod.drillPassed) return "drill";
  return "complete";
}

export function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  console.log("[stateManager] All progress reset.");
}
