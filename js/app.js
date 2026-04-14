// js/app.js
// =============================================================================
// APP ORCHESTRATOR — Routes between all views and manages the training flow
// =============================================================================

import { initCamera, startRecording, stopRecording } from './mediaRecorder.js';
import { updateSelfScoreTotal, getSelfScoreData } from './scoring.js';
import { getNextScenario } from './scenarios.js';
import { connect as connectAI, disconnect as disconnectAI, onStatusChange } from './aiRoleplay.js';
import { evaluateSession } from './aiEvaluation.js';
import { saveSession, getStats } from './sessionHistory.js';
import { getState, setAgentName, getGates, getNextAction, markVideoWatched, recordQuizAttempt, resetAll } from './engine/stateManager.js';
import { startQuiz } from './views/quizView.js';
import { startDrill, endDrill, isDrillActive } from './engine/drillEngine.js';
import { MODULE_MAP } from './data/personas.js';
import { MODULE_VIDEOS } from './data/videoContent.js';
import { recordScenarioScore } from './engine/stateManager.js';
import { recordDrillAttempt } from './engine/stateManager.js';
import { scoreDrillSession } from './engine/drillScoring.js';
import { initTracker, markRevealed, getProgress, resetTracker } from './conversationTracker.js';

// ---------------------------------------------------------------------------
// Application State (session-level, not persisted)
// ---------------------------------------------------------------------------
const SESSION = {
    activeLevel:     null,
    activeScenario:  null,
    activeModuleId:  null,
    recordedBlob:    null,
    previousBlobUrl: null,
    selfScoreData:   null,
};

let views;

// ---------------------------------------------------------------------------
// Initialization
// ---------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    views = {
        welcome:         document.getElementById('view-welcome'),
        moduleDashboard: document.getElementById('view-module-dashboard'),
        video:           document.getElementById('view-video'),
        quiz:            document.getElementById('view-quiz'),
        drill:           document.getElementById('view-drill'),
        drillResults:    document.getElementById('view-drill-results'),
        dashboard:       document.getElementById('view-dashboard'),
        roleplay:        document.getElementById('view-roleplay'),
        selfScore:       document.getElementById('view-self-score'),
        evaluation:      document.getElementById('view-evaluation'),
    };

    const state = getState();
    if (state.agentName) {
        document.getElementById('header-agent-name').textContent = state.agentName;
        switchView('moduleDashboard');
        updateModuleDashboard();
    } else {
        switchView('welcome');
    }

    attachEventListeners();

    // DEBUG: Type "drill" anywhere to jump straight to voice drill (bypasses gating)
    let debugBuffer = '';
    document.addEventListener('keydown', (e) => {
        debugBuffer += e.key.toLowerCase();
        if (debugBuffer.length > 10) debugBuffer = debugBuffer.slice(-10);
        if (debugBuffer.includes('drill')) {
            debugBuffer = '';
            console.log('[DEBUG] Jumping straight to Module 1 voice drill');
            setAgentName('Debug Agent');
            document.getElementById('header-agent-name').textContent = 'Debug Agent';
            SESSION.activeModuleId = 1;
            startDrillView(1);
        }
    });
});

// ---------------------------------------------------------------------------
// View Switching
// ---------------------------------------------------------------------------
function switchView(viewName) {
    Object.values(views).forEach(v => {
        v.classList.remove('active');
        v.classList.add('hidden');
    });
    views[viewName].classList.remove('hidden');
    views[viewName].classList.add('active');
    window.scrollTo(0, 0);
}

// ---------------------------------------------------------------------------
// Event Listeners
// ---------------------------------------------------------------------------
function attachEventListeners() {
    // WELCOME — Name entry
    const nameInput = document.getElementById('agent-name-input');
    const startBtn  = document.getElementById('start-training-btn');

    nameInput.addEventListener('input', () => {
        startBtn.disabled = nameInput.value.trim().length < 2;
    });

    startBtn.addEventListener('click', () => {
        setAgentName(nameInput.value);
        document.getElementById('header-agent-name').textContent = nameInput.value.trim();
        switchView('moduleDashboard');
        updateModuleDashboard();
    });

    // MODULE DASHBOARD — action buttons
    document.querySelectorAll('.module-action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const moduleId = parseInt(e.currentTarget.dataset.module);
            handleModuleAction(moduleId);
        });
    });

    // "Enter Scenarios" button
    document.getElementById('enter-scenarios-btn')?.addEventListener('click', () => {
        updateScenarioDashboard();
        switchView('dashboard');
    });

    // Reset progress (double-click to confirm)
    const resetBtn = document.getElementById('reset-progress-btn');
    let resetPending = false;
    let resetTimer = null;
    resetBtn?.addEventListener('click', () => {
        if (resetPending) {
            clearTimeout(resetTimer);
            resetAll();
            location.reload();
        } else {
            resetPending = true;
            resetBtn.textContent = '⚠️ Click again to confirm reset';
            resetBtn.style.opacity = '1';
            resetBtn.style.color = '#f43f5e';
            resetTimer = setTimeout(() => {
                resetPending = false;
                resetBtn.textContent = '🔄 Reset Progress';
                resetBtn.style.opacity = '0.6';
                resetBtn.style.color = '';
            }, 3000);
        }
    });

    // Back buttons
    document.querySelectorAll('.back-to-modules-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            updateModuleDashboard();
            switchView('moduleDashboard');
        });
    });

    // VIDEO — Mark watched
    document.getElementById('mark-video-watched-btn').addEventListener('click', () => {
        markVideoWatched(SESSION.activeModuleId);
        // Go straight to quiz
        startQuizView(SESSION.activeModuleId);
    });

    // DRILL — End (voice)
    document.getElementById('drill-end-btn').addEventListener('click', handleDrillEnd);

    // DRILL RESULTS — Actions
    document.getElementById('drill-retry-btn').addEventListener('click', () => {
        startDrillView(SESSION.activeModuleId);
    });
    document.getElementById('drill-continue-btn').addEventListener('click', () => {
        updateModuleDashboard();
        switchView('moduleDashboard');
    });
    document.getElementById('drill-back-btn').addEventListener('click', () => {
        updateModuleDashboard();
        switchView('moduleDashboard');
    });

    // SCENARIO DASHBOARD — Start roleplay buttons
    document.querySelectorAll('.start-roleplay-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            SESSION.activeLevel = parseInt(e.currentTarget.dataset.level, 10);
            startViewRoleplay();
        });
    });

    // ROLEPLAY — Camera init
    document.getElementById('init-camera-btn').addEventListener('click', async () => {
        const videoEl  = document.getElementById('webcam-preview');
        const errorEl  = document.getElementById('camera-error');
        const initBtn  = document.getElementById('init-camera-btn');

        errorEl.textContent = '';
        errorEl.classList.add('hidden');
        initBtn.disabled    = true;
        initBtn.textContent = 'Connecting...';

        const result = await initCamera(videoEl);

        if (result.success) {
            document.getElementById('camera-overlay').classList.add('hidden');
            await connectAI(SESSION.activeScenario);
            onStatusChange(updateAIStatusIndicator);
            startRecording();
            startTimer();
        } else {
            errorEl.textContent = result.error;
            errorEl.classList.remove('hidden');
            initBtn.disabled    = false;
            initBtn.textContent = 'Try Again';
        }
    });

    // ROLEPLAY — End
    document.getElementById('end-roleplay-btn').addEventListener('click', async () => {
        stopTimer();
        const btn = document.getElementById('end-roleplay-btn');
        btn.disabled = true;
        btn.textContent = 'Saving...';
        await disconnectAI();
        const blob = await stopRecording();
        SESSION.recordedBlob = blob;
        btn.disabled = false;
        btn.textContent = 'End Roleplay';
        startViewSelfScore();
    });

    // SELF-SCORE
    const form = document.getElementById('self-score-form');
    form.addEventListener('change', () => updateSelfScoreTotal());
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        SESSION.selfScoreData = getSelfScoreData();
        startViewEvaluation();
    });

    // EVALUATION actions
    document.getElementById('retry-btn').addEventListener('click', () => startViewRoleplay());
    document.getElementById('next-level-btn').addEventListener('click', () => {
        SESSION.activeLevel += 1;
        startViewRoleplay();
    });
    document.getElementById('return-dashboard-btn').addEventListener('click', () => {
        updateScenarioDashboard();
        switchView('dashboard');
    });
}

// ---------------------------------------------------------------------------
// MODULE DASHBOARD
// ---------------------------------------------------------------------------
function updateModuleDashboard() {
    const gates = getGates();
    const state = getState();

    document.getElementById('header-phase-badge').textContent =
        state.scenariosUnlocked ? 'Phase 3 — Live It' :
        state.modules[1]?.drillPassed ? 'Phase 2 — Drill It' : 'Phase 1 — Learn It';

    for (let id = 0; id <= 4; id++) {
        const card = document.getElementById(`module-${id}`);
        const mod  = state.modules[id];
        const btn  = card.querySelector('.module-action-btn');

        // Determine if this module is accessible
        const canAccess = gates[`canWatchVideo${id}`];
        card.classList.toggle('locked', !canAccess);
        btn.disabled = !canAccess;

        if (canAccess) {
            // Determine what action to show
            if (!mod.videoWatched) {
                btn.textContent = 'Watch Video';
            } else if (!mod.quizPassed) {
                btn.textContent = 'Take Quiz';
            } else if (id >= 1 && !mod.drillPassed) {
                btn.textContent = 'Start Drill';
            } else {
                btn.textContent = '✅ Completed';
                btn.disabled = true;
            }
        } else {
            btn.textContent = '🔒 Locked';
        }

        // Update progress dots
        const videoStatus = document.getElementById(`mod${id}-video-status`);
        const quizStatus  = document.getElementById(`mod${id}-quiz-status`);
        if (videoStatus) videoStatus.classList.toggle('completed', mod.videoWatched);
        if (quizStatus) quizStatus.classList.toggle('completed', mod.quizPassed);

        const drillStatus = document.getElementById(`mod${id}-drill-status`);
        if (drillStatus) drillStatus.classList.toggle('completed', mod.drillPassed);
    }

    // Scenario card
    const scenarioBtn = document.getElementById('enter-scenarios-btn');
    const scenarioCard = document.getElementById('module-scenarios');
    const scenarioStatus = document.getElementById('scenario-unlock-status');

    if (gates.scenariosUnlocked) {
        scenarioCard.classList.remove('locked');
        scenarioBtn.disabled = false;
        scenarioBtn.textContent = 'Enter Scenario Mode';
        scenarioStatus.classList.add('completed');
    }
}

function handleModuleAction(moduleId) {
    const state = getState();
    const mod = state.modules[moduleId];
    SESSION.activeModuleId = moduleId;

    if (!mod.videoWatched) {
        startVideoView(moduleId);
    } else if (!mod.quizPassed) {
        startQuizView(moduleId);
    } else if (moduleId >= 1 && !mod.drillPassed) {
        startDrillView(moduleId);
    }
}

// ---------------------------------------------------------------------------
// VIDEO VIEW
// ---------------------------------------------------------------------------
function startVideoView(moduleId) {
    SESSION.activeModuleId = moduleId;
    const modInfo = MODULE_MAP[moduleId];
    const videoId = MODULE_VIDEOS[moduleId];

    document.getElementById('video-module-title').textContent = `Module ${moduleId}: ${modInfo.name}`;

    const embed = document.getElementById('video-youtube-embed');
    const placeholder = document.getElementById('video-placeholder');

    if (videoId) {
        embed.src = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
        embed.classList.remove('hidden');
        placeholder.classList.add('hidden');
    } else {
        embed.src = '';
        embed.classList.add('hidden');
        placeholder.classList.remove('hidden');
        document.getElementById('video-placeholder-title').textContent = `Module ${moduleId} Video`;
    }




    switchView('video');
}

// ---------------------------------------------------------------------------
// QUIZ VIEW
// ---------------------------------------------------------------------------
function startQuizView(moduleId) {
    SESSION.activeModuleId = moduleId;
    const modInfo = MODULE_MAP[moduleId];

    document.getElementById('quiz-module-title').textContent = `Module ${moduleId}: ${modInfo.name} — Quiz`;

    switchView('quiz');

    startQuiz(moduleId, (result) => {
        if (result.action === 'continue') {
            // Check if next step is a drill or next module's video
            updateModuleDashboard();
            switchView('moduleDashboard');
        } else if (result.action === 'retry') {
            startQuizView(moduleId);
        } else {
            updateModuleDashboard();
            switchView('moduleDashboard');
        }
    });
}

// ---------------------------------------------------------------------------
// DRILL VIEW (Voice-based via ElevenLabs WebRTC)
// ---------------------------------------------------------------------------
let drillTimerInterval;
let drillTimerSeconds = 0;

async function startDrillView(moduleId) {
    SESSION.activeModuleId = moduleId;
    const modInfo = MODULE_MAP[moduleId];

    document.getElementById('drill-title').textContent = `Module ${moduleId} Drill`;
    document.getElementById('drill-subtitle').textContent = `Voice Roleplay: ${modInfo.name} with Mike & Daisy Vasu`;
    document.getElementById('drill-timer').textContent = '00:00';

    // Reset voice drill UI
    const connectingOverlay = document.getElementById('drill-connecting-overlay');
    const voiceActive = document.getElementById('drill-voice-active');
    connectingOverlay.classList.remove('hidden');
    voiceActive.classList.add('hidden');

    switchView('drill');

    // Start the voice drill
    try {
        await startDrill(moduleId, {
            onConnect: () => {
                console.log('[app] Voice drill connected');
                // Hide connecting, show voice active
                connectingOverlay.classList.add('hidden');
                voiceActive.classList.remove('hidden');
                updateDrillVoiceStatus('listening');

                // Start drill timer
                drillTimerSeconds = 0;
                drillTimerInterval = setInterval(() => {
                    drillTimerSeconds++;
                    const m = Math.floor(drillTimerSeconds / 60).toString().padStart(2, '0');
                    const s = (drillTimerSeconds % 60).toString().padStart(2, '0');
                    document.getElementById('drill-timer').textContent = `${m}:${s}`;
                }, 1000);
            },
            onDisconnect: () => {
                console.log('[app] Voice drill disconnected by AI');
                finishDrill();
            },
            onError: (error) => {
                console.error('[app] Voice drill error:', error);
                connectingOverlay.classList.add('hidden');
                voiceActive.classList.remove('hidden');
                updateDrillVoiceStatus('error');
                alert('Voice connection failed: ' + (typeof error === 'string' ? error : error.message));
            },
            onModeChange: (mode) => {
                updateDrillVoiceStatus(mode);
            }
        });
    } catch (err) {
        console.error('[app] Failed to start voice drill:', err);
        alert('Failed to start voice drill: ' + err.message + '\n\nMake sure you are running via Netlify Dev (netlify dev) to access the backend function.');
        updateModuleDashboard();
        switchView('moduleDashboard');
    }
}

function updateDrillVoiceStatus(mode) {
    const statusEl = document.getElementById('drill-voice-status');
    const micBar = document.getElementById('drill-mic-status');
    const avatar = document.getElementById('drill-voice-avatar');
    const visualizer = document.getElementById('drill-visualizer');

    if (!statusEl) return;

    if (mode === 'speaking') {
        statusEl.textContent = '🔊 Mike is speaking...';
        statusEl.className = 'voice-status speaking';
        micBar.querySelector('.mic-text').textContent = 'AI is talking... you can interrupt';
        micBar.querySelector('.mic-dot').className = 'mic-dot speaking';
        avatar.className = 'voice-avatar speaking';
        visualizer.className = 'voice-visualizer active-speaking';
    } else if (mode === 'listening') {
        statusEl.textContent = '🎤 Listening to you...';
        statusEl.className = 'voice-status listening';
        micBar.querySelector('.mic-text').textContent = 'AI is listening... speak now';
        micBar.querySelector('.mic-dot').className = 'mic-dot listening';
        avatar.className = 'voice-avatar listening';
        visualizer.className = 'voice-visualizer active-listening';
    } else if (mode === 'error') {
        statusEl.textContent = '⚠️ Connection error';
        statusEl.className = 'voice-status error';
        micBar.querySelector('.mic-text').textContent = 'Connection lost';
        micBar.querySelector('.mic-dot').className = 'mic-dot error';
    } else {
        statusEl.textContent = 'Connecting...';
        statusEl.className = 'voice-status';
    }
}

async function handleDrillEnd() {
    clearInterval(drillTimerInterval);
    await endDrill();
    finishDrill();
}

function finishDrill() {
    clearInterval(drillTimerInterval);
    const moduleId = SESSION.activeModuleId;

    // Switch to drill results and show loading
    switchView('drillResults');
    document.getElementById('drill-loading-state').classList.remove('hidden');
    document.getElementById('drill-results-content').classList.add('hidden');
    document.getElementById('drill-composite-score').textContent = '--/10';
    document.getElementById('drill-verdict').textContent = 'Evaluating...';

    // Score the drill (voice drills don't have a text transcript for now,
    // so use a time-based placeholder scoring until transcript API is available)
    const drillDuration = drillTimerSeconds;
    scoreDrillFromVoice(moduleId, drillDuration);
}

async function scoreDrillFromVoice(moduleId, durationSeconds) {
  await new Promise(r => setTimeout(r, 1200)); // Brief eval delay

  const result = scoreDrillSession(durationSeconds, moduleId);

  // Render results
  document.getElementById('drill-loading-state').classList.add('hidden');
  document.getElementById('drill-results-content').classList.remove('hidden');

  document.getElementById('drill-composite-score').textContent = `${result.composite}/10`;

  if (result.passed) {
    document.getElementById('drill-verdict').innerHTML = '<span class="verdict-pass">✅ Passed! (7.0+ required)</span>';
    document.getElementById('drill-continue-btn').classList.remove('hidden');
  } else if (result.composite < 3.5) {
    document.getElementById('drill-verdict').innerHTML = `<span class="verdict-fail">❌ Session too short (${result.durationStr})</span>`;
    document.getElementById('drill-continue-btn').classList.add('hidden');
  } else {
    document.getElementById('drill-verdict').innerHTML = '<span class="verdict-fail">❌ Not yet passing (7.0+ required)</span>';
    document.getElementById('drill-continue-btn').classList.add('hidden');
  }

  // Animate score bars
  setTimeout(() => {
    document.getElementById('script-bar').style.width = `${result.scriptScore * 10}%`;
    document.getElementById('script-value').textContent = result.scriptScore.toFixed(1);
    document.getElementById('tone-bar').style.width = `${result.toneScore * 10}%`;
    document.getElementById('tone-value').textContent = result.toneScore.toFixed(1);
    document.getElementById('flow-bar').style.width = `${result.flowScore * 10}%`;
    document.getElementById('flow-value').textContent = result.flowScore.toFixed(1);
  }, 100);

  document.getElementById('drill-coaching').innerHTML = result.coaching;

  // Record to state manager
  recordDrillAttempt(moduleId, result.composite);
}

// ---------------------------------------------------------------------------
// AI Status Indicator
// ---------------------------------------------------------------------------
function updateAIStatusIndicator(status) {
    const textEl = document.querySelector('.ai-status-text');
    const dotEl  = document.querySelector('.pulse-ring');
    if (!textEl || !dotEl) return;

    const labels = { idle: 'AI Idle', connecting: 'AI Connecting...', listening: 'AI Listening...', speaking: 'AI Speaking...' };
    textEl.textContent   = labels[status] || 'AI Listening...';
    dotEl.dataset.status = status;
}

// ---------------------------------------------------------------------------
// SCENARIO DASHBOARD
// ---------------------------------------------------------------------------
function updateScenarioDashboard() {
    // Session stats
    const stats = getStats();
    const statEl = document.getElementById('scenario-session-stats');
    if (stats.totalSessions > 0 && statEl) {
        statEl.textContent = `${stats.totalSessions} sessions • Avg: ${stats.avgAiScore}/100 • Best: ${stats.bestScore}/100 • Pass rate: ${stats.passRate}%`;
        statEl.classList.remove('hidden');
    }

    // Re-render level unlock state from persistent state
    const state = getState();
    for (let level = 1; level <= 3; level++) {
        const card = document.getElementById(`level-${level}`);
        const btn = card?.querySelector('.start-roleplay-btn');
        const statusEl = document.getElementById(`level-${level}-status`);
        if (!card || !btn) continue;

        const isUnlocked = state.levelsUnlocked[level];
        const bestScore = state.levelsBestScore[level] || 0;

        if (isUnlocked) {
            card.classList.remove('locked');
            card.classList.add('unlocked');
            btn.disabled = false;

            if (bestScore > 0) {
                statusEl.textContent = `Best: ${bestScore}/100`;
                if (bestScore >= 70) {
                    statusEl.textContent += ' ✅';
                }
            } else {
                statusEl.textContent = 'Unlocked';
            }
        } else {
            card.classList.add('locked');
            card.classList.remove('unlocked');
            btn.disabled = true;
            statusEl.textContent = `🔒 Score 70%+ on Level ${level - 1}`;
        }
    }

    // Show/hide "Next Level" button on eval results if applicable
    const nextLevelBtn = document.getElementById('next-level-btn');
    if (nextLevelBtn && SESSION.activeLevel && SESSION.activeLevel < 3) {
        const nextUnlocked = state.levelsUnlocked[SESSION.activeLevel + 1];
        if (nextUnlocked) {
            nextLevelBtn.classList.remove('hidden');
        }
    }
}

// ---------------------------------------------------------------------------
// VIEW: ROLEPLAY (Phase 3)
// ---------------------------------------------------------------------------
function startViewRoleplay() {
    const scenario = getNextScenario(SESSION.activeLevel);
    SESSION.activeScenario = scenario;

    // Initialize conversation tracker for this scenario
    initTracker(scenario);

    console.log(`[app] Roleplay | scenario: ${scenario.id} | agent: ${scenario.agentId} | voice: ${scenario.voice}`);

    switchView('roleplay');

    document.getElementById('lead-type-badge').textContent = scenario.leadType;
    document.getElementById('lead-name').textContent       = scenario.name;
    document.getElementById('lead-city').textContent       = scenario.city;
    document.getElementById('lead-kids').textContent       = scenario.kids.length > 0
        ? `${scenario.kids.length} kid(s)` : 'None';
    document.getElementById('prospect-info').textContent   =
        `${scenario.name} • ${scenario.leadType} • Level ${SESSION.activeLevel}`;

    document.getElementById('camera-overlay').classList.remove('hidden');
    document.getElementById('camera-error').textContent = '';
    document.getElementById('camera-error').classList.add('hidden');
    document.getElementById('init-camera-btn').disabled    = false;
    document.getElementById('init-camera-btn').textContent = 'Enable Camera';

    resetTimer();
}

// ---------------------------------------------------------------------------
// VIEW: SELF-SCORE (Phase 3)
// ---------------------------------------------------------------------------
function startViewSelfScore() {
    switchView('selfScore');

    if (SESSION.previousBlobUrl) {
        URL.revokeObjectURL(SESSION.previousBlobUrl);
        SESSION.previousBlobUrl = null;
    }
    if (SESSION.recordedBlob) {
        SESSION.previousBlobUrl = URL.createObjectURL(SESSION.recordedBlob);
        document.getElementById('recorded-video').src = SESSION.previousBlobUrl;
    }

    document.getElementById('self-score-form').reset();
    updateSelfScoreTotal();
}

// ---------------------------------------------------------------------------
// VIEW: AI EVALUATION (Phase 3)
// ---------------------------------------------------------------------------
async function startViewEvaluation() {
    switchView('evaluation');

    const selfData = SESSION.selfScoreData || getSelfScoreData();

    document.getElementById('ai-results-container').classList.add('hidden');
    document.getElementById('ai-loading-state').classList.remove('hidden');
    document.getElementById('eval-verdict').textContent = 'Evaluating...';

    const stamp = document.getElementById('final-score-stamp');
    stamp.textContent = '--/100';
    stamp.style.removeProperty('color');
    stamp.style.removeProperty('-webkit-text-fill-color');

    let aiData;
    try {
        aiData = await evaluateSession(SESSION.recordedBlob, SESSION.activeScenario, selfData);
    } catch (err) {
        console.error('[app] Evaluation failed:', err);
        document.getElementById('ai-loading-state').innerHTML =
            `<p class="error-text">⚠️ Evaluation failed. Please retry.</p>
             <button class="btn secondary-btn" onclick="location.reload()">Reload</button>`;
        return;
    }

    saveSession({ scenario: SESSION.activeScenario, level: SESSION.activeLevel, selfScore: selfData, aiResult: aiData });
    recordScenarioScore(SESSION.activeLevel, aiData.total);
    updateScenarioDashboard(); // Refresh level unlock state

    document.getElementById('ai-loading-state').classList.add('hidden');
    document.getElementById('ai-results-container').classList.remove('hidden');

    stamp.textContent = `${aiData.total}/100`;

    if (aiData.total >= 70) {
        document.getElementById('eval-verdict').innerHTML = '<span class="verdict-pass">Pass! Requirement Met.</span>';
        stamp.style.setProperty('-webkit-text-fill-color', 'var(--success)');
        stamp.style.color = 'var(--success)';
    } else {
        document.getElementById('eval-verdict').innerHTML = '<span class="verdict-fail">Did not pass (70+ required).</span>';
        stamp.style.setProperty('-webkit-text-fill-color', 'var(--danger)');
        stamp.style.color = 'var(--danger)';
    }

    // Show appropriate notice based on evaluation provider
    const mockNotice = document.getElementById('mock-ai-notice');
    if (mockNotice) {
        if (!aiData.usedRealAI) {
            mockNotice.innerHTML = '⚠️ <strong>Offline Mode:</strong> No AI evaluation was available. Scores are estimated from your self-assessment.';
            mockNotice.classList.remove('hidden');
        } else if (aiData.provider === 'claude-fallback') {
            mockNotice.innerHTML = '⚠️ <strong>Fallback Mode:</strong> Gemini video analysis was unavailable. Claude provided text-based scoring calibration.';
            mockNotice.classList.remove('hidden');
        } else {
            mockNotice.classList.add('hidden');
        }
    }

    document.getElementById('coaching-summary').innerHTML = aiData.coaching;
    renderComparisonTable(selfData, aiData);
}

// ---------------------------------------------------------------------------
// Comparison Table
// ---------------------------------------------------------------------------
function renderComparisonTable(selfData, aiData) {
    const tbody = document.getElementById('comparison-tbody');
    tbody.innerHTML = '';
    const rows = [
        { key: 'block1', label: 'Block 1: Intro & Rapport',    type: 'verbatim', max: 10 },
        { key: 'block2', label: 'Block 2: Why I\'m Here',      type: 'verbatim', max: 10 },
        { key: 'block3', label: 'Block 3: No-Cost Benefits',   type: 'verbatim', max: 10 },
        { key: 'block4', label: 'Block 4: ADD Certificate',    type: 'verbatim', max: 10 },
        { key: 'block5', label: 'Block 5: Emergency Contacts', type: 'verbatim', max: 10 },
        { key: 'block6', label: 'Block 6: Referral Collection',type: 'verbatim', max: 15 },
        { key: 'block7', label: 'Block 7: Rapport & Control',  type: 'verbatim', max: 5  },
        { key: 'vis1',   label: 'Framing & Lighting',          type: 'visual',   max: 5  },
        { key: 'vis2',   label: 'Eye Contact & Expressions',   type: 'visual',   max: 5  },
        { key: 'vis3',   label: 'Body Language',                type: 'visual',   max: 5  },
        { key: 'vis4',   label: 'Pacing & Tone',               type: 'visual',   max: 5  },
        { key: 'vis5',   label: 'First Names & Tie-Downs',     type: 'visual',   max: 5  },
        { key: 'vis6',   label: 'Trust & Professionalism',     type: 'visual',   max: 5  },
    ];
    rows.forEach(r => {
        const s = r.type === 'verbatim' ? selfData.verbatim[r.key] : selfData.visual[r.key];
        const a = r.type === 'verbatim' ? aiData.verbatim[r.key]   : aiData.visual[r.key];
        const d = s - a;
        let dH = `${d}`;
        if (d > 0) dH = `<span class="diff-highlight">+${d}</span>`;
        if (d < 0) dH = `<span class="diff-good">${d}</span>`;
        let n = 'Accurate.';
        if (d > 2)       n = 'A bit generous.';
        else if (d < -1) n = "Don't be hard on yourself!";
        if (a < r.max / 2) n = 'Major gap — needs practice.';
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${r.label}</td><td>${s}</td><td><strong>${a}</strong></td><td>${dH}</td><td class="text-sm txt-muted">${n}</td>`;
        tbody.appendChild(tr);
    });
}

// ---------------------------------------------------------------------------
// Timer
// ---------------------------------------------------------------------------
let timerInterval;
function startTimer() {
    let s = 0;
    const el = document.getElementById('recording-timer');
    timerInterval = setInterval(() => {
        s++;
        el.textContent = `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
    }, 1000);
}
function stopTimer()  { clearInterval(timerInterval); }
function resetTimer() { stopTimer(); document.getElementById('recording-timer').textContent = '00:00'; }
