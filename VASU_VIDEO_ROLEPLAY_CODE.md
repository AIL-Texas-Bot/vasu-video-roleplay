# Vasu Video Roleplay Codebase

Here is the complete codebase for the AI Video Roleplay and Training app.

## index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VASU AI Training Platform — Sales Training System</title>
    <meta name="description" content="AI-powered sales training platform for American Income Life insurance agents. Video roleplay, quizzes, drills, and scenario-based coaching.">
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet">
    <!-- CSS -->
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header class="app-header">
        <div class="logo">
            <h1>VASU <span>Training Platform</span></h1>
        </div>
        <div class="header-stats">
            <span class="agent-name-badge" id="header-agent-name"></span>
            <span class="agent-phase-badge" id="header-phase-badge">Phase 1</span>
        </div>
    </header>

    <main id="app-container">

        <!-- ============================================================ -->
        <!-- VIEW: WELCOME / AGENT ONBOARDING                            -->
        <!-- ============================================================ -->
        <section id="view-welcome" class="app-view active">
            <div class="welcome-hero">
                <h2>Welcome to the<br><span class="gradient-text">VASU Training Platform</span></h2>
                <p class="subtitle">AI-powered sales training for American Income Life agents</p>
            </div>

            <div class="welcome-card">
                <h3>Your Training Journey</h3>
                <div class="journey-steps">
                    <div class="journey-step">
                        <div class="step-number">1</div>
                        <div class="step-info">
                            <strong>Learn It</strong>
                            <p>Watch training videos, then pass the knowledge quiz (80%+)</p>
                        </div>
                    </div>
                    <div class="journey-step">
                        <div class="step-number">2</div>
                        <div class="step-info">
                            <strong>Drill It</strong>
                            <p>Roleplay each module quarter with AI prospects (score 7.0+)</p>
                        </div>
                    </div>
                    <div class="journey-step">
                        <div class="step-number">3</div>
                        <div class="step-info">
                            <strong>Live It</strong>
                            <p>Full presentation scenarios with video recording + AI coaching</p>
                        </div>
                    </div>
                </div>
                <div class="welcome-form">
                    <label for="agent-name-input">Enter your name to begin</label>
                    <input type="text" id="agent-name-input" placeholder="Your name" autocomplete="name" maxlength="40">
                    <button id="start-training-btn" class="btn primary-btn" disabled>Start Training</button>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: MODULE DASHBOARD (Learn + Drill progress)             -->
        <!-- ============================================================ -->
        <section id="view-module-dashboard" class="app-view hidden">
            <div class="dashboard-hero">
                <h2>Training Modules</h2>
                <p>Complete each module in order. Videos → Quiz → Drill.</p>
                <div id="session-stats" class="session-stats hidden"></div>
                <button id="reset-progress-btn" class="btn ghost-btn" style="margin-top: 0.5rem; font-size: 0.8rem; opacity: 0.6;">🔄 Reset Progress</button>
            </div>

            <div class="modules-grid" id="modules-grid">
                <!-- Module 0: Psychology of Buying (no drill) -->
                <div class="module-card" id="module-0" data-module="0">
                    <div class="module-header">
                        <span class="module-number">0</span>
                        <span class="module-phase-tag">Learn</span>
                    </div>
                    <h3>Psychology of Buying</h3>
                    <p class="module-desc">Foundational theory: the 20-60-20 rule, the Openness Multiplier, and hard rules.</p>
                    <div class="module-progress">
                        <div class="progress-item" id="mod0-video-status">
                            <span class="progress-dot"></span> Watch Video
                        </div>
                        <div class="progress-item" id="mod0-quiz-status">
                            <span class="progress-dot"></span> Pass Quiz (80%+)
                        </div>
                    </div>
                    <button class="btn primary-btn module-action-btn" data-module="0" data-action="start">Begin Module</button>
                </div>

                <!-- Module 1: The First 25% -->
                <div class="module-card locked" id="module-1" data-module="1">
                    <div class="module-header">
                        <span class="module-number">1</span>
                        <span class="module-phase-tag">Learn + Drill</span>
                    </div>
                    <h3>The First 25%</h3>
                    <p class="module-desc">Intro, FORM, Why I'm Here, ChildSafe, Will Kit, AIL Plus</p>
                    <div class="module-progress">
                        <div class="progress-item" id="mod1-video-status">
                            <span class="progress-dot"></span> Watch Video
                        </div>
                        <div class="progress-item" id="mod1-quiz-status">
                            <span class="progress-dot"></span> Pass Quiz (80%+)
                        </div>
                        <div class="progress-item" id="mod1-drill-status">
                            <span class="progress-dot"></span> Pass Drill (7.0+)
                        </div>
                    </div>
                    <button class="btn primary-btn module-action-btn" data-module="1" data-action="start" disabled>🔒 Locked</button>
                </div>

                <!-- Module 2: The Trust Arc -->
                <div class="module-card locked" id="module-2" data-module="2">
                    <div class="module-header">
                        <span class="module-number">2</span>
                        <span class="module-phase-tag">Learn + Drill</span>
                    </div>
                    <h3>The Trust Arc</h3>
                    <p class="module-desc">AD&D, Emergency Contacts, Referrals, Transition</p>
                    <div class="module-progress">
                        <div class="progress-item" id="mod2-video-status">
                            <span class="progress-dot"></span> Watch Video
                        </div>
                        <div class="progress-item" id="mod2-quiz-status">
                            <span class="progress-dot"></span> Pass Quiz (80%+)
                        </div>
                        <div class="progress-item" id="mod2-drill-status">
                            <span class="progress-dot"></span> Pass Drill (7.0+)
                        </div>
                    </div>
                    <button class="btn primary-btn module-action-btn" data-module="2" data-action="start" disabled>🔒 Locked</button>
                </div>

                <!-- Module 3: The Middle of the Room -->
                <div class="module-card locked" id="module-3" data-module="3">
                    <div class="module-header">
                        <span class="module-number">3</span>
                        <span class="module-phase-tag">Learn + Drill</span>
                    </div>
                    <h3>The Middle of the Room</h3>
                    <p class="module-desc">Survey, Mandatory Letter, List of Concerns, Affordability</p>
                    <div class="module-progress">
                        <div class="progress-item" id="mod3-video-status">
                            <span class="progress-dot"></span> Watch Video
                        </div>
                        <div class="progress-item" id="mod3-quiz-status">
                            <span class="progress-dot"></span> Pass Quiz (80%+)
                        </div>
                        <div class="progress-item" id="mod3-drill-status">
                            <span class="progress-dot"></span> Pass Drill (7.0+)
                        </div>
                    </div>
                    <button class="btn primary-btn module-action-btn" data-module="3" data-action="start" disabled>🔒 Locked</button>
                </div>

                <!-- Module 4: The Final 25% -->
                <div class="module-card locked" id="module-4" data-module="4">
                    <div class="module-header">
                        <span class="module-number">4</span>
                        <span class="module-phase-tag">Learn + Drill</span>
                    </div>
                    <h3>The Final 25%</h3>
                    <p class="module-desc">Benefits, Two-Job Close, Health Qs, Solidification</p>
                    <div class="module-progress">
                        <div class="progress-item" id="mod4-video-status">
                            <span class="progress-dot"></span> Watch Video
                        </div>
                        <div class="progress-item" id="mod4-quiz-status">
                            <span class="progress-dot"></span> Pass Quiz (80%+)
                        </div>
                        <div class="progress-item" id="mod4-drill-status">
                            <span class="progress-dot"></span> Pass Drill (7.0+)
                        </div>
                    </div>
                    <button class="btn primary-btn module-action-btn" data-module="4" data-action="start" disabled>🔒 Locked</button>
                </div>

                <!-- Phase 3: Scenarios (locked until all drills pass) -->
                <div class="module-card scenario-card locked" id="module-scenarios">
                    <div class="module-header">
                        <span class="module-number">★</span>
                        <span class="module-phase-tag phase-3">Live It</span>
                    </div>
                    <h3>Full Scenario Mode</h3>
                    <p class="module-desc">10 progressively harder full-presentation scenarios with video recording + AI evaluation.</p>
                    <div class="module-progress">
                        <div class="progress-item" id="scenario-unlock-status">
                            <span class="progress-dot"></span> Clear all 4 module drills to unlock
                        </div>
                    </div>
                    <button class="btn primary-btn module-action-btn" id="enter-scenarios-btn" disabled>🔒 Complete All Drills First</button>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: VIDEO MODULE (Phase 1: Learn)                          -->
        <!-- ============================================================ -->
        <section id="view-video" class="app-view hidden">
            <div class="video-module-container">
                <div class="video-module-header">
                    <button class="btn ghost-btn back-to-modules-btn">← Back</button>
                    <h2 id="video-module-title">Module 0: Psychology of Buying</h2>
                </div>
                <div class="video-player-wrapper" id="video-player-wrapper">
                    <!-- YouTube embed (shown when video exists) -->
                    <iframe id="video-youtube-embed"
                            class="youtube-embed hidden"
                            width="100%" height="100%"
                            frameborder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen>
                    </iframe>

                    <!-- Placeholder (shown when no video yet) -->
                    <div class="video-placeholder" id="video-placeholder">
                        <div class="video-placeholder-icon">🎬</div>
                        <h3 id="video-placeholder-title">Module Video</h3>
                        <p>Video content is being developed. For now, review the module material and proceed to the quiz when ready.</p>
                    </div>

                    <!-- Continue button (always shown at bottom) -->
                    <div class="video-continue-bar">
                        <button class="btn primary-btn" id="mark-video-watched-btn">I've Watched the Video — Continue to Quiz</button>
                    </div>
                </div>

            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: QUIZ (Phase 1: Test knowledge)                          -->
        <!-- ============================================================ -->
        <section id="view-quiz" class="app-view hidden">
            <div class="quiz-container">
                <div class="quiz-header">
                    <button class="btn ghost-btn back-to-modules-btn">← Back</button>
                    <h2 id="quiz-module-title">Module Quiz</h2>
                </div>
                <div id="quiz-content">
                    <!-- Dynamically rendered by quizView.js -->
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: DRILL (Phase 2: Voice roleplay via ElevenLabs WebRTC)   -->
        <!-- ============================================================ -->
        <section id="view-drill" class="app-view hidden">
            <div class="drill-container voice-drill">
                <div class="drill-header">
                    <div>
                        <h2 id="drill-title">Module 1 Drill</h2>
                        <p id="drill-subtitle">Voice Roleplay: The First 25% with Mike &amp; Daisy Vasu</p>
                    </div>
                    <div class="drill-timer" id="drill-timer">00:00</div>
                </div>

                <!-- Voice Drill Main Area -->
                <div class="voice-drill-area">
                    <!-- Connecting Overlay -->
                    <div id="drill-connecting-overlay" class="drill-overlay">
                        <div class="drill-overlay-content">
                            <div class="connecting-ring-drill"></div>
                            <h3>Connecting to Mike Vasu...</h3>
                            <p>Setting up voice roleplay session</p>
                        </div>
                    </div>

                    <!-- Voice Active State -->
                    <div id="drill-voice-active" class="drill-voice-active hidden">
                        <!-- AI Avatar / Status -->
                        <div class="voice-avatar-section">
                            <div class="voice-avatar" id="drill-voice-avatar">
                                <div class="avatar-ring" id="drill-avatar-ring"></div>
                                <div class="avatar-icon">🎙️</div>
                            </div>
                            <div class="voice-persona-name">Mike &amp; Daisy Vasu</div>
                            <div class="voice-status" id="drill-voice-status">Connecting...</div>
                        </div>

                        <!-- Voice Visualizer -->
                        <div class="voice-visualizer" id="drill-visualizer">
                            <div class="viz-bar"></div>
                            <div class="viz-bar"></div>
                            <div class="viz-bar"></div>
                            <div class="viz-bar"></div>
                            <div class="viz-bar"></div>
                            <div class="viz-bar"></div>
                            <div class="viz-bar"></div>
                        </div>

                        <!-- Mic Status -->
                        <div class="mic-status-bar" id="drill-mic-status">
                            <span class="mic-dot"></span>
                            <span class="mic-text">AI is listening... speak now</span>
                        </div>
                    </div>
                </div>

                <!-- Controls -->
                <div class="drill-voice-controls">
                    <button id="drill-end-btn" class="btn danger-btn">End Drill</button>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: DRILL RESULTS                                          -->
        <!-- ============================================================ -->
        <section id="view-drill-results" class="app-view hidden">
            <div class="drill-results-container">
                <div class="drill-results-header">
                    <h2>Drill Results</h2>
                    <div class="drill-composite-score" id="drill-composite-score">--/10</div>
                    <div class="drill-verdict" id="drill-verdict">Evaluating...</div>
                </div>
                <div id="drill-loading-state" class="ai-loading-state">
                    <div class="spinner"></div>
                    <p>AI is evaluating your drill performance...</p>
                </div>
                <div id="drill-results-content" class="hidden">
                    <div class="drill-score-breakdown">
                        <div class="score-bar-item">
                            <span class="score-bar-label">Script Mastery (40%)</span>
                            <div class="score-bar-track"><div class="score-bar-fill" id="script-bar"></div></div>
                            <span class="score-bar-value" id="script-value">0</span>
                        </div>
                        <div class="score-bar-item">
                            <span class="score-bar-label">Tone (30%)</span>
                            <div class="score-bar-track"><div class="score-bar-fill" id="tone-bar"></div></div>
                            <span class="score-bar-value" id="tone-value">0</span>
                        </div>
                        <div class="score-bar-item">
                            <span class="score-bar-label">Flow (30%)</span>
                            <div class="score-bar-track"><div class="score-bar-fill" id="flow-bar"></div></div>
                            <span class="score-bar-value" id="flow-value">0</span>
                        </div>
                    </div>
                    <div class="coaching-summary" id="drill-coaching"></div>
                    <div class="drill-result-actions">
                        <button id="drill-retry-btn" class="btn secondary-btn">Retry Drill</button>
                        <button id="drill-continue-btn" class="btn primary-btn hidden">Continue →</button>
                        <button id="drill-back-btn" class="btn ghost-btn">Back to Modules</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: SCENARIO DASHBOARD (Phase 3: Level select)             -->
        <!-- ============================================================ -->
        <section id="view-dashboard" class="app-view hidden">
            <div class="dashboard-hero">
                <h2>Select Your Training Scenario</h2>
                <p>Complete each level with a score of 70+ to unlock the next difficulty.</p>
                <div id="scenario-session-stats" class="session-stats hidden"></div>
            </div>

            <div class="levels-grid">
                <!-- Level 1 -->
                <div class="level-card unlocked" id="level-1" data-level="1">
                    <div class="level-header">
                        <span class="level-badge">Level 1</span>
                        <span class="level-status" id="level-1-status">Unlocked</span>
                    </div>
                    <h3>Foundation</h3>
                    <p>Build confidence with cooperative prospects. Focus on script accuracy and natural delivery.</p>
                    <button class="btn primary-btn start-roleplay-btn" data-level="1">Start Level 1 Roleplay</button>
                </div>

                <!-- Level 2 -->
                <div class="level-card locked" id="level-2" data-level="2">
                    <div class="level-header">
                        <span class="level-badge">Level 2</span>
                        <span class="level-status" id="level-2-status">🔒 Score 70%+ on Level 1</span>
                    </div>
                    <h3>Adaptation</h3>
                    <p>Handle common objections and distractions while maintaining your presentation flow.</p>
                    <button class="btn primary-btn start-roleplay-btn" data-level="2" disabled>Start Level 2 Roleplay</button>
                </div>

                <!-- Level 3 -->
                <div class="level-card locked" id="level-3" data-level="3">
                    <div class="level-header">
                        <span class="level-badge">Level 3</span>
                        <span class="level-status" id="level-3-status">🔒 Score 70%+ on Level 2</span>
                    </div>
                    <h3>Mastery</h3>
                    <p>Full-difficulty scenarios with resistant prospects, hard objections, and complex situations.</p>
                    <button class="btn primary-btn start-roleplay-btn" data-level="3" disabled>Start Level 3 Roleplay</button>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: LIVE ROLEPLAY (Phase 3: Video recording)               -->
        <!-- ============================================================ -->
        <section id="view-roleplay" class="app-view hidden">
            <div class="roleplay-layout">
                <!-- Lead Card Sidebar -->
                <aside class="lead-card" id="lead-card">
                    <div class="lead-card-header">
                        <span class="lead-type-badge" id="lead-type-badge">Child Safe Kit</span>
                    </div>
                    <h3 id="lead-name">—</h3>
                    <div class="lead-details">
                        <div class="lead-detail"><span class="lead-label">Location</span><span id="lead-city">—</span></div>
                        <div class="lead-detail"><span class="lead-label">Kids</span><span id="lead-kids">—</span></div>
                    </div>
                    <div class="lead-note">
                        <p>All other details must be discovered through rapport building during the call.</p>
                    </div>
                </aside>

                <!-- Main Roleplay Area -->
                <div class="roleplay-container">
                    <div class="roleplay-header">
                        <div class="roleplay-info">
                            <h2>Live Roleplay</h2>
                            <p id="prospect-info">Loading prospect...</p>
                        </div>
                        <div class="timer" id="recording-timer">00:00</div>
                    </div>

                    <div class="video-container">
                        <video id="webcam-preview" autoplay muted playsinline></video>
                        <div class="ai-status-indicator">
                            <div class="pulse-ring"></div>
                            <span class="ai-status-text">AI Listening...</span>
                        </div>
                    </div>

                    <div class="roleplay-controls">
                        <button id="end-roleplay-btn" class="btn danger-btn">End Roleplay</button>
                    </div>

                    <!-- Permissions/Initialization Overlay -->
                    <div id="camera-overlay" class="overlay">
                        <div class="overlay-content">
                            <h3>Initializing Camera &amp; Agent...</h3>
                            <p>Please allow camera and microphone access to begin the video roleplay.</p>
                            <p id="camera-error" class="camera-error hidden"></p>
                            <button id="init-camera-btn" class="btn primary-btn">Enable Camera</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: SELF-SCORE (Phase 3: Rubric + video playback)          -->
        <!-- ============================================================ -->
        <section id="view-self-score" class="app-view hidden">
            <div class="score-split-layout">
                <div class="video-playback-side">
                    <h3>Review Your Performance</h3>
                    <video id="recorded-video" controls playsinline></video>
                    <div class="instructions-panel">
                        <h4>Instructions:</h4>
                        <p>Watch your recorded video. Score yourself honestly using the 100-point rubric on the right. <strong>You must complete this before seeing the AI's evaluation.</strong></p>
                    </div>
                </div>

                <div class="scorecard-side">
                    <div class="scorecard-header">
                        <h3>Self-Score Rubric</h3>
                        <div class="points-tally">Total: <span id="self-score-total">0</span>/100</div>
                    </div>
                    <form id="self-score-form">
                        <div class="rubric-section">
                            <h4>Verbatim Accuracy (70 pts)</h4>
                            <div class="rubric-item">
                                <label for="block1">Block 1: Intro & Rapport (10 pts)</label>
                                <select name="block1" id="block1"><option value="0">0</option><option value="2">2</option><option value="5">5</option><option value="8">8</option><option value="10">10</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="block2">Block 2: "Why I'm Here" (10 pts)</label>
                                <select name="block2" id="block2"><option value="0">0</option><option value="2">2</option><option value="5">5</option><option value="8">8</option><option value="10">10</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="block3">Block 3: No-Cost Benefits (10 pts)</label>
                                <select name="block3" id="block3"><option value="0">0</option><option value="2">2</option><option value="5">5</option><option value="8">8</option><option value="10">10</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="block4">Block 4: ADD Certificate (10 pts)</label>
                                <select name="block4" id="block4"><option value="0">0</option><option value="2">2</option><option value="5">5</option><option value="8">8</option><option value="10">10</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="block5">Block 5: Emergency Contacts (10 pts)</label>
                                <select name="block5" id="block5"><option value="0">0</option><option value="2">2</option><option value="5">5</option><option value="8">8</option><option value="10">10</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="block6">Block 6: Referral Collection (15 pts)</label>
                                <select name="block6" id="block6"><option value="0">0</option><option value="4">4</option><option value="8">8</option><option value="12">12</option><option value="15">15</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="block7">Block 7: Rapport Quality & Control (5 pts)</label>
                                <select name="block7" id="block7"><option value="0">0</option><option value="1">1</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                        </div>

                        <div class="rubric-section">
                            <h4>Visual Presence (30 pts)</h4>
                            <div class="rubric-item">
                                <label for="vis1">Framing & Lighting (5 pts)</label>
                                <select name="vis1" id="vis1"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="vis2">Eye Contact & Expressions (5 pts)</label>
                                <select name="vis2" id="vis2"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="vis3">Hand Gestures & Body Language (5 pts)</label>
                                <select name="vis3" id="vis3"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="vis4">Pacing & Tone (5 pts)</label>
                                <select name="vis4" id="vis4"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="vis5">First Names & Tie-Downs (5 pts)</label>
                                <select name="vis5" id="vis5"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                            <div class="rubric-item">
                                <label for="vis6">Trust & Professionalism (5 pts)</label>
                                <select name="vis6" id="vis6"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>
                            </div>
                        </div>

                        <button type="submit" class="btn primary-btn submit-score-btn">Submit Self-Score & Get AI Evaluation</button>
                    </form>
                </div>
            </div>
        </section>

        <!-- ============================================================ -->
        <!-- VIEW: AI EVALUATION (Phase 3: Results + coaching)            -->
        <!-- ============================================================ -->
        <section id="view-evaluation" class="app-view hidden">
            <div class="eval-header">
                <h2>Evaluation Results</h2>
                <div class="final-score-stamp" id="final-score-stamp">--/100</div>
                <div class="eval-verdict" id="eval-verdict">Evaluating...</div>
            </div>

            <!-- Loader -->
            <div id="ai-loading-state" class="ai-loading-state">
                <div class="spinner"></div>
                <p>Gemini is watching your video, analyzing delivery, and scoring against the rubric...</p>
            </div>

            <!-- Results container -->
            <div id="ai-results-container" class="hidden">
                <!-- Mock AI notice — hidden once real Gemini evaluation is live -->
                <div id="mock-ai-notice" class="mock-notice hidden">
                    ⚠️ <strong>Dev Mode:</strong> This evaluation used simulated AI scoring. Real Gemini video analysis will replace this.
                </div>
                <div class="coaching-summary" id="coaching-summary">
                    <!-- Dynamic coaching text injected here -->
                </div>

                <div class="comparison-table-wrapper">
                    <table class="comparison-table">
                        <thead>
                            <tr>
                                <th>Criteria</th>
                                <th>Your Score</th>
                                <th>AI Score</th>
                                <th>Difference</th>
                                <th>AI Feedback</th>
                            </tr>
                        </thead>
                        <tbody id="comparison-tbody">
                            <!-- Rows injected via JS -->
                        </tbody>
                    </table>
                </div>

                <div class="eval-actions">
                    <button id="retry-btn" class="btn secondary-btn">Retry Level</button>
                    <button id="next-level-btn" class="btn primary-btn hidden">Proceed to Next Level</button>
                    <button id="return-dashboard-btn" class="btn ghost-btn">Return to Dashboard</button>
                </div>
            </div>
        </section>
    </main>

    <script type="module" src="js/app.js"></script>
</body>
</html>

```

## css/style.css
```css
:root {
    --bg-base: #05050a;
    --bg-card: rgba(18, 20, 32, 0.5);
    --bg-card-hover: rgba(28, 30, 48, 0.7);
    
    --text-main: #f8fafc;
    --text-muted: #94a3b8;
    
    --primary: #818cf8;
    --primary-hover: #6366f1;
    --secondary: #e879f9;
    
    --success: #10b981;
    --danger: #f43f5e;
    --warning: #fbbf24;
    
    --border: rgba(255, 255, 255, 0.08);
    --border-highlight: rgba(129, 140, 248, 0.4);
    
    --gradient-brand: linear-gradient(135deg, var(--primary), var(--secondary));
    --gradient-bg: radial-gradient(circle at 15% 10%, rgba(99, 102, 241, 0.15) 0%, transparent 40%),
                   radial-gradient(circle at 85% 90%, rgba(232, 121, 249, 0.12) 0%, transparent 40%);
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-base);
    background-image: var(--gradient-bg);
    background-attachment: fixed;
    color: var(--text-main);
    line-height: 1.6;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

h1, h2, h3, h4 {
    font-family: 'Outfit', sans-serif;
    color: #fff;
    letter-spacing: -0.02em;
}

.text-sm { font-size: 0.875rem; }
.txt-muted { color: var(--text-muted); }
.mt-4 { margin-top: 1.5rem; }
.mb-2 { margin-bottom: 0.5rem; }
.hidden { display: none !important; }

/* === HEADER === */
.app-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 3rem;
    background: rgba(5, 5, 10, 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 50;
}

.logo h1 {
    font-size: 1.75rem;
    font-weight: 700;
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.logo h1 span {
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 800;
}

.agent-level {
    font-weight: 700;
    font-size: 0.95rem;
    background: rgba(129, 140, 248, 0.1);
    color: var(--primary);
    padding: 0.5rem 1.25rem;
    border-radius: 9999px;
    border: 1px solid rgba(129, 140, 248, 0.2);
    box-shadow: 0 0 20px rgba(129, 140, 248, 0.1);
}

/* === MAIN LAYOUT === */
#app-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 3rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
}

.app-view {
    display: none;
    flex: 1;
    animation: fadeInSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.app-view.active {
    display: flex;
    flex-direction: column;
}

@keyframes fadeInSlideUp {
    from { opacity: 0; transform: translateY(20px); filter: blur(5px); }
    to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

/* === BUTTONS === */
.btn {
    padding: 0.875rem 1.75rem;
    border-radius: 0.75rem;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    border: 1px solid transparent;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    outline: none;
}

.btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
}

.primary-btn {
    background: var(--gradient-brand);
    color: white;
    border: 1px solid rgba(255,255,255,0.1);
    box-shadow: 0 4px 15px rgba(129, 140, 248, 0.2);
}

.primary-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(129, 140, 248, 0.4);
    border-color: rgba(255,255,255,0.3);
}

.primary-btn:active:not(:disabled) {
    transform: translateY(0);
}

.danger-btn {
    background-color: rgba(244, 63, 94, 0.1);
    color: var(--danger);
    border: 1px solid rgba(244, 63, 94, 0.3);
}

.danger-btn:hover:not(:disabled) { 
    background-color: var(--danger); 
    color: white;
    box-shadow: 0 4px 20px rgba(244, 63, 94, 0.4);
}

.secondary-btn {
    background-color: rgba(255,255,255,0.05);
    color: white;
    border: 1px solid var(--border);
}

.secondary-btn:hover:not(:disabled) { 
    background-color: rgba(255,255,255,0.1); 
    border-color: rgba(255,255,255,0.2);
}

.ghost-btn {
    background: transparent;
    color: var(--text-muted);
}

.ghost-btn:hover { 
    color: white; 
    text-decoration: underline;
}

.full-width { width: 100%; }

/* === VIEW: WELCOME === */
.welcome-hero {
    text-align: center;
    margin-bottom: 3rem;
}

.welcome-hero h2 {
    font-size: 2.75rem;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 1rem;
}

.gradient-text {
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.subtitle {
    color: var(--text-muted);
    font-size: 1.15rem;
}

.welcome-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 1.5rem;
    padding: 2.5rem;
    max-width: 620px;
    margin: 0 auto;
    backdrop-filter: blur(20px);
}

.welcome-card h3 {
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
    text-align: center;
}

.journey-steps {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-bottom: 2rem;
}

.journey-step {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
}

.step-number {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    background: var(--gradient-brand);
    color: #fff;
    font-weight: 700;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.step-info strong {
    display: block;
    font-size: 1rem;
    margin-bottom: 0.2rem;
}

.step-info p {
    color: var(--text-muted);
    font-size: 0.9rem;
    line-height: 1.4;
}

.welcome-form {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border-top: 1px solid var(--border);
    padding-top: 1.5rem;
}

.welcome-form label {
    font-weight: 600;
    font-size: 0.95rem;
}

.welcome-form input {
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    padding: 0.85rem 1rem;
    color: var(--text-main);
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s;
}

.welcome-form input:focus {
    border-color: var(--primary);
}

/* === VIEW: MODULE DASHBOARD === */
.modules-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
}

.module-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 1.25rem;
    padding: 1.75rem;
    transition: transform 0.2s, border-color 0.2s;
    backdrop-filter: blur(20px);
}

.module-card:not(.locked):hover {
    transform: translateY(-4px);
    border-color: var(--border-highlight);
}

.module-card.locked {
    opacity: 0.5;
}

.module-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
}

.module-number {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: var(--gradient-brand);
    color: #fff;
    font-weight: 700;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.module-phase-tag {
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--primary);
    background: rgba(129, 140, 248, 0.1);
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
}

.module-phase-tag.phase-3 {
    color: var(--secondary);
    background: rgba(232, 121, 249, 0.1);
}

.module-card h3 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
}

.module-desc {
    color: var(--text-muted);
    font-size: 0.85rem;
    line-height: 1.4;
    margin-bottom: 1rem;
}

.module-progress {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1.25rem;
}

.progress-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: var(--text-muted);
}

.progress-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.15);
    flex-shrink: 0;
}

.progress-item.completed .progress-dot {
    background: var(--success);
}

.progress-item.active .progress-dot {
    background: var(--primary);
    box-shadow: 0 0 6px var(--primary);
}

.module-action-btn {
    width: 100%;
}

.scenario-card {
    border: 1px dashed var(--border-highlight);
}

/* === VIEW: VIDEO MODULE === */
.video-module-container {
    max-width: 900px;
    margin: 0 auto;
}

.video-module-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
}

.video-player-wrapper {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 1.25rem;
    overflow: hidden;
    min-height: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.youtube-embed {
    width: 100%;
    aspect-ratio: 16 / 9;
    border: none;
    display: block;
}

.video-continue-bar {
    width: 100%;
    padding: 1.25rem 2rem;
    background: rgba(0, 0, 0, 0.25);
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: center;
}

.video-placeholder {
    text-align: center;
    padding: 3rem;
}

.video-placeholder-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.video-placeholder h3 {
    margin-bottom: 0.75rem;
}

.video-placeholder p {
    color: var(--text-muted);
    max-width: 400px;
    margin: 0 auto 1.5rem;
    line-height: 1.5;
}




/* === VIEW: QUIZ === */
.quiz-container {
    max-width: 750px;
    margin: 0 auto;
}

.quiz-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
}

.quiz-progress {
    height: 4px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 2px;
    margin-bottom: 1.5rem;
    overflow: hidden;
}

.quiz-progress-bar {
    height: 100%;
    background: var(--gradient-brand);
    border-radius: 2px;
    transition: width 0.3s ease;
}

.quiz-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.quiz-module-name {
    font-weight: 600;
    color: var(--primary);
}

.quiz-counter {
    font-size: 0.85rem;
    color: var(--text-muted);
}

.quiz-question h3 {
    font-size: 1.15rem;
    margin-bottom: 1.25rem;
    line-height: 1.5;
}

.quiz-options {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 2rem;
}

.quiz-option-btn {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    padding: 1rem;
    color: var(--text-main);
    font-size: 0.95rem;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s;
}

.quiz-option-btn:hover {
    border-color: var(--border-highlight);
    background: var(--bg-card-hover);
}

.quiz-option-btn.selected {
    border-color: var(--primary);
    background: rgba(129, 140, 248, 0.1);
}

.option-letter {
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.85rem;
    flex-shrink: 0;
}

.quiz-nav {
    display: flex;
    justify-content: space-between;
}

/* Quiz Results */
.quiz-result {
    text-align: center;
    padding: 2rem;
    margin-bottom: 2rem;
    border-radius: 1.25rem;
    background: var(--bg-card);
    border: 1px solid var(--border);
}

.quiz-result-score {
    font-family: 'Outfit', sans-serif;
    font-size: 4rem;
    font-weight: 800;
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.quiz-result-label {
    color: var(--text-muted);
    margin-bottom: 0.5rem;
}

.quiz-review { margin-bottom: 2rem; }
.quiz-review h3 { margin-bottom: 1rem; }

.quiz-review-item {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    padding: 1rem;
    margin-bottom: 0.75rem;
}

.quiz-review-item.correct { border-left: 3px solid var(--success); }
.quiz-review-item.incorrect { border-left: 3px solid var(--danger); }

.review-header {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
}

.review-answer {
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
}

.review-explanation {
    font-size: 0.85rem;
    color: var(--text-muted);
    line-height: 1.5;
}

.quiz-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

/* === VIEW: DRILL === */
.drill-container {
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    height: calc(100vh - 160px);
}

.drill-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    flex-shrink: 0;
}

.drill-header h2 { font-size: 1.4rem; }

.drill-subtitle {
    color: var(--text-muted);
    font-size: 0.9rem;
}

.drill-timer {
    font-family: 'Outfit', sans-serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--primary);
}

.drill-chat {
    flex: 1;
    overflow-y: auto;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 1.25rem;
    padding: 1.5rem;
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.chat-message {
    max-width: 80%;
    padding: 0.85rem 1.1rem;
    border-radius: 1rem;
    font-size: 0.95rem;
    line-height: 1.5;
    animation: fadeIn 0.3s ease;
}

.chat-message.prospect {
    background: rgba(129, 140, 248, 0.12);
    border: 1px solid rgba(129, 140, 248, 0.2);
    align-self: flex-start;
    border-bottom-left-radius: 0.25rem;
}

.chat-message.agent {
    background: rgba(232, 121, 249, 0.1);
    border: 1px solid rgba(232, 121, 249, 0.15);
    align-self: flex-end;
    border-bottom-right-radius: 0.25rem;
}

.chat-sender {
    font-weight: 600;
    font-size: 0.8rem;
    margin-bottom: 0.25rem;
    color: var(--text-muted);
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
}

.drill-input-area {
    flex-shrink: 0;
}

.drill-input-area textarea {
    width: 100%;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 0.75rem;
    padding: 0.85rem 1rem;
    color: var(--text-main);
    font-size: 0.95rem;
    font-family: 'Inter', sans-serif;
    resize: none;
    outline: none;
    margin-bottom: 0.5rem;
    transition: border-color 0.2s;
}

.drill-input-area textarea:focus {
    border-color: var(--primary);
}

.drill-input-actions {
    display: flex;
    gap: 0.75rem;
    justify-content: flex-end;
}

/* === VOICE DRILL (ElevenLabs WebRTC) === */
.voice-drill {
    align-items: center;
}

.voice-drill-area {
    flex: 1;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    min-height: 400px;
}

/* Connecting Overlay */
.drill-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5;
}

.drill-overlay-content {
    text-align: center;
}

.drill-overlay-content h3 {
    margin-top: 1.5rem;
    font-size: 1.3rem;
}

.drill-overlay-content p {
    color: var(--text-muted);
    margin-top: 0.5rem;
}

.connecting-ring-drill {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    border: 3px solid transparent;
    border-top-color: var(--primary);
    border-right-color: var(--secondary);
    animation: spin-ring 1.2s linear infinite;
    margin: 0 auto;
}

@keyframes spin-ring {
    to { transform: rotate(360deg); }
}

/* Voice Active State */
.drill-voice-active {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    width: 100%;
    padding: 2rem;
}

/* Avatar */
.voice-avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
}

.voice-avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg-card);
    border: 2px solid var(--border);
    transition: all 0.4s ease;
}

.voice-avatar.speaking {
    border-color: var(--primary);
    box-shadow: 0 0 30px rgba(129, 140, 248, 0.3), 0 0 60px rgba(129, 140, 248, 0.1);
}

.voice-avatar.listening {
    border-color: var(--success);
    box-shadow: 0 0 30px rgba(16, 185, 129, 0.3), 0 0 60px rgba(16, 185, 129, 0.1);
}

.avatar-ring {
    position: absolute;
    inset: -8px;
    border-radius: 50%;
    border: 2px solid transparent;
    transition: all 0.4s ease;
}

.voice-avatar.speaking .avatar-ring {
    border-color: rgba(129, 140, 248, 0.3);
    animation: pulse-avatar 1.5s ease infinite;
}

.voice-avatar.listening .avatar-ring {
    border-color: rgba(16, 185, 129, 0.3);
    animation: pulse-avatar-green 2s ease infinite;
}

@keyframes pulse-avatar {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.08); opacity: 0.6; }
}

@keyframes pulse-avatar-green {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.7; }
}

.avatar-icon {
    font-size: 3rem;
}

.voice-persona-name {
    font-family: 'Outfit', sans-serif;
    font-size: 1.3rem;
    font-weight: 700;
}

.voice-status {
    font-size: 0.95rem;
    color: var(--text-muted);
    transition: color 0.3s ease;
}

.voice-status.speaking {
    color: var(--primary);
}

.voice-status.listening {
    color: var(--success);
}

.voice-status.error {
    color: var(--danger);
}

/* Voice Visualizer */
.voice-visualizer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 60px;
    padding: 1rem 0;
}

.viz-bar {
    width: 5px;
    height: 8px;
    background: var(--border);
    border-radius: 3px;
    transition: all 0.15s ease;
}

.voice-visualizer.active-speaking .viz-bar {
    background: var(--primary);
    animation: viz-wave 0.6s ease infinite;
}

.voice-visualizer.active-speaking .viz-bar:nth-child(1) { animation-delay: 0s; }
.voice-visualizer.active-speaking .viz-bar:nth-child(2) { animation-delay: 0.1s; }
.voice-visualizer.active-speaking .viz-bar:nth-child(3) { animation-delay: 0.2s; }
.voice-visualizer.active-speaking .viz-bar:nth-child(4) { animation-delay: 0.3s; }
.voice-visualizer.active-speaking .viz-bar:nth-child(5) { animation-delay: 0.2s; }
.voice-visualizer.active-speaking .viz-bar:nth-child(6) { animation-delay: 0.1s; }
.voice-visualizer.active-speaking .viz-bar:nth-child(7) { animation-delay: 0s; }

.voice-visualizer.active-listening .viz-bar {
    background: var(--success);
    animation: viz-pulse 1.2s ease infinite;
}

.voice-visualizer.active-listening .viz-bar:nth-child(1) { animation-delay: 0s; }
.voice-visualizer.active-listening .viz-bar:nth-child(2) { animation-delay: 0.15s; }
.voice-visualizer.active-listening .viz-bar:nth-child(3) { animation-delay: 0.3s; }
.voice-visualizer.active-listening .viz-bar:nth-child(4) { animation-delay: 0.45s; }
.voice-visualizer.active-listening .viz-bar:nth-child(5) { animation-delay: 0.3s; }
.voice-visualizer.active-listening .viz-bar:nth-child(6) { animation-delay: 0.15s; }
.voice-visualizer.active-listening .viz-bar:nth-child(7) { animation-delay: 0s; }

@keyframes viz-wave {
    0%, 100% { height: 8px; }
    50% { height: 40px; }
}

@keyframes viz-pulse {
    0%, 100% { height: 8px; opacity: 0.5; }
    50% { height: 20px; opacity: 1; }
}

/* Mic Status Bar */
.mic-status-bar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 9999px;
    font-size: 0.9rem;
    color: var(--text-muted);
}

.mic-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--text-muted);
    transition: all 0.3s ease;
}

.mic-dot.speaking {
    background: var(--primary);
    box-shadow: 0 0 8px var(--primary);
    animation: blink 1s ease infinite;
}

.mic-dot.listening {
    background: var(--success);
    box-shadow: 0 0 8px var(--success);
    animation: blink 1.5s ease infinite;
}

.mic-dot.error {
    background: var(--danger);
    box-shadow: 0 0 8px var(--danger);
}

@keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
}

/* Voice Drill Controls */
.drill-voice-controls {
    flex-shrink: 0;
    padding-top: 1.5rem;
    display: flex;
    justify-content: center;
    width: 100%;
}

.drill-voice-controls .danger-btn {
    min-width: 200px;
    font-size: 1.05rem;
}

/* === VIEW: DRILL RESULTS === */
.drill-results-container {
    max-width: 700px;
    margin: 0 auto;
}

.drill-results-header {
    text-align: center;
    margin-bottom: 2.5rem;
}

.drill-composite-score {
    font-family: 'Outfit', sans-serif;
    font-size: 4rem;
    font-weight: 800;
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0.5rem 0;
}

.drill-verdict { font-size: 1.1rem; }

.drill-score-breakdown {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-bottom: 2rem;
}

.score-bar-item {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.score-bar-label {
    width: 160px;
    font-size: 0.85rem;
    font-weight: 500;
    flex-shrink: 0;
}

.score-bar-track {
    flex: 1;
    height: 10px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 5px;
    overflow: hidden;
}

.score-bar-fill {
    height: 100%;
    background: var(--gradient-brand);
    border-radius: 5px;
    transition: width 0.8s ease;
    width: 0%;
}

.score-bar-value {
    width: 30px;
    text-align: right;
    font-weight: 700;
    font-family: 'Outfit', sans-serif;
}

.drill-result-actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 2rem;
}

/* === VIEW: SCENARIO DASHBOARD === */
.dashboard-hero {
    text-align: center;
    margin-bottom: 4rem;
}

.session-stats {
    display: inline-block;
    margin-top: 1.25rem;
    padding: 0.5rem 1.25rem;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 9999px;
    font-size: 0.85rem;
    color: var(--text-muted);
    letter-spacing: 0.03em;
}

.dashboard-hero h2 {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 1rem;
    background: linear-gradient(to right, #fff, #a5b4fc);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.dashboard-hero p {
    color: var(--text-muted);
    font-size: 1.25rem;
    max-width: 600px;
    margin: 0 auto;
}

.levels-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2.5rem;
}

.level-card {
    background: var(--bg-card);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-radius: 1.5rem;
    padding: 2.5rem 2rem;
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.level-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
}

.level-card.unlocked:hover {
    transform: translateY(-8px);
    border-color: var(--border-highlight);
    box-shadow: 0 20px 40px rgba(99, 102, 241, 0.15);
    background: var(--bg-card-hover);
}

.level-card.locked {
    opacity: 0.5;
    filter: saturate(0);
}

.level-card h3 {
    margin: 1.5rem 0 0.5rem 0;
    font-size: 1.75rem;
}

.level-card .persona-desc, .level-card .goal-desc {
    font-size: 0.95rem;
    margin-bottom: 1rem;
    color: var(--text-muted);
    line-height: 1.5;
}
.level-card .goal-desc { flex: 1; }

.level-card strong { color: #e2e8f0; }

.level-status {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(255,255,255,0.03);
    padding: 0.75rem;
    text-align: center;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    border-bottom: 1px solid var(--border);
}

.level-card.unlocked .level-status {
    background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.1), transparent);
    color: var(--success);
    border-bottom: 1px solid rgba(16, 185, 129, 0.2);
}

.score-badge {
    margin-top: 1.5rem;
    text-align: center;
    font-weight: 700;
    color: var(--success);
    padding: 0.75rem;
    background: rgba(16, 185, 129, 0.1);
    border-radius: 0.75rem;
    border: 1px solid rgba(16, 185, 129, 0.2);
}

/* === VIEW 2: ROLEPLAY === */
.roleplay-layout {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 2rem;
    width: 100%;
    height: calc(100vh - 140px);
}

/* Lead Card Sidebar */
.lead-card {
    background: var(--bg-card);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--border);
    border-radius: 1.5rem;
    padding: 1.5rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.lead-card::-webkit-scrollbar { width: 6px; }
.lead-card::-webkit-scrollbar-track { background: transparent; }
.lead-card::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }

.lead-card-header {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.lead-type-badge {
    background: rgba(129, 140, 248, 0.15);
    color: var(--primary);
    padding: 0.35rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    font-weight: 700;
    border: 1px solid rgba(129, 140, 248, 0.25);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.lead-demeanor-badge {
    background: rgba(251, 191, 36, 0.12);
    color: var(--warning);
    padding: 0.35rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    font-weight: 700;
    border: 1px solid rgba(251, 191, 36, 0.2);
}

.lead-card h3 {
    font-size: 1.5rem;
    margin: 0;
}

.lead-details {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.lead-detail {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.4rem 0;
    border-bottom: 1px solid rgba(255,255,255,0.04);
    font-size: 0.9rem;
}

.lead-label {
    color: var(--text-muted);
    font-weight: 500;
    font-size: 0.85rem;
}

.lead-section h4 {
    color: var(--secondary);
    font-size: 0.95rem;
    margin-bottom: 0.5rem;
}

.lead-section ul {
    list-style: none;
    padding: 0;
}

.lead-section li {
    padding: 0.4rem 0;
    border-bottom: 1px solid rgba(255,255,255,0.04);
    font-size: 0.9rem;
    line-height: 1.4;
}

.lead-section li:last-child { border-bottom: none; }

.lead-quirk {
    background: rgba(232, 121, 249, 0.08);
    border: 1px solid rgba(232, 121, 249, 0.15);
    border-radius: 0.75rem;
    padding: 0.75rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    line-height: 1.4;
}

.lead-note {
    background: rgba(255, 255, 255, 0.03);
    border: 1px dashed rgba(255, 255, 255, 0.1);
    border-radius: 0.75rem;
    padding: 1rem;
    margin-top: 0.5rem;
}

.lead-note p {
    font-size: 0.85rem;
    color: var(--text-muted);
    font-style: italic;
    line-height: 1.4;
    margin: 0;
}

/* Main Roleplay Container */
.roleplay-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    position: relative;
    padding: 2rem;
    background: var(--bg-card);
    backdrop-filter: blur(12px);
    border-radius: 2rem;
    border: 1px solid var(--border);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.roleplay-controls {
    display: flex;
    justify-content: center;
    padding-top: 0.5rem;
}

.camera-error {
    color: var(--danger);
    background: rgba(244, 63, 94, 0.1);
    border: 1px solid rgba(244, 63, 94, 0.25);
    border-radius: 0.75rem;
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
    margin-bottom: 1rem;
    line-height: 1.4;
}

.roleplay-header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
}

.roleplay-header h2 { 
    color: var(--danger); 
    display: flex; align-items: center; gap: 0.75rem;
    font-size: 2rem;
}
.roleplay-header h2::before {
    content: '';
    display: block;
    width: 12px;
    height: 12px;
    background-color: var(--danger);
    border-radius: 50%;
    animation: pulse-danger 2s infinite;
}

#prospect-info { color: var(--text-muted); font-size: 1.1rem; }

.timer {
    font-family: 'Outfit', monospace;
    font-size: 2rem;
    font-weight: 700;
    background: rgba(0,0,0,0.5);
    padding: 0.5rem 1.5rem;
    border-radius: 1rem;
    border: 1px solid var(--border);
    color: #fff;
    box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);
}

.video-container {
    width: 100%;
    aspect-ratio: 16/9;
    background: #000;
    border-radius: 1.5rem;
    overflow: hidden;
    position: relative;
    border: 1px solid rgba(255,255,255,0.1);
    margin-bottom: 2.5rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

video {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.ai-status-indicator {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(20, 20, 30, 0.85);
    backdrop-filter: blur(8px);
    padding: 0.75rem 2rem;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    gap: 1rem;
    border: 1px solid rgba(255,255,255,0.15);
    box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}

.ai-status-indicator .ai-status-text {
    font-weight: 600;
    letter-spacing: 0.5px;
    color: #e2e8f0;
}

.pulse-ring {
    width: 14px;
    height: 14px;
    background-color: var(--primary);
    border-radius: 50%;
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(129, 140, 248, 0.6); }
    70% { box-shadow: 0 0 0 15px rgba(129, 140, 248, 0); }
    100% { box-shadow: 0 0 0 0 rgba(129, 140, 248, 0); }
}

@keyframes pulse-danger {
    0% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.6); }
    70% { box-shadow: 0 0 0 10px rgba(244, 63, 94, 0); }
    100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); }
}

.overlay {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(5, 5, 10, 0.8);
    backdrop-filter: blur(10px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10;
    border-radius: 2rem;
}

.overlay-content {
    background: var(--bg-card);
    padding: 3rem;
    border-radius: 1.5rem;
    text-align: center;
    border: 1px solid var(--border);
    max-width: 450px;
    box-shadow: 0 25px 50px rgba(0,0,0,0.5);
}
.overlay-content h3 { font-size: 1.75rem; margin-bottom: 1rem; }
.overlay-content p { margin-bottom: 2rem; color: var(--text-muted); font-size: 1.1rem;}


/* === VIEW 3: SELF SCORE === */
.score-split-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    height: calc(100vh - 140px);
}

.video-playback-side {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.video-playback-side h3 {
    font-size: 2rem;
}

.video-playback-side video {
    border-radius: 1.5rem;
    border: 1px solid var(--border);
    max-height: 50vh;
    object-fit: contain;
    background: rgba(0,0,0,0.5);
    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
}

.instructions-panel {
    background: linear-gradient(145deg, rgba(129, 140, 248, 0.1), rgba(129, 140, 248, 0.02));
    border: 1px solid rgba(129, 140, 248, 0.2);
    padding: 2rem;
    border-radius: 1.5rem;
    box-shadow: inset 0 2px 20px rgba(129, 140, 248, 0.05);
}

.instructions-panel h4 {
    color: var(--primary);
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
}
.instructions-panel p {
    color: var(--text-main);
    font-size: 1.05rem;
}

.scorecard-side {
    background: var(--bg-card);
    backdrop-filter: blur(12px);
    border: 1px solid var(--border);
    border-radius: 1.5rem;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

.scorecard-header {
    padding: 2rem;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(0,0,0,0.2);
}

.scorecard-header h3 { font-size: 1.5rem; margin:0;}

.points-tally {
    font-size: 1.75rem;
    font-family: 'Outfit', sans-serif;
    font-weight: 800;
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

#self-score-form {
    padding: 2rem;
    overflow-y: auto;
    flex: 1;
}

#self-score-form::-webkit-scrollbar {
    width: 8px;
}
#self-score-form::-webkit-scrollbar-track {
    background: rgba(0,0,0,0.1); 
}
#self-score-form::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,0.1); 
    border-radius: 4px;
}
#self-score-form::-webkit-scrollbar-thumb:hover {
    background: rgba(255,255,255,0.2); 
}


.rubric-section {
    margin-bottom: 3rem;
}

.rubric-section h4 {
    color: var(--secondary);
    border-bottom: 1px solid rgba(255,255,255,0.1);
    padding-bottom: 1rem;
    margin-bottom: 1.5rem;
    font-size: 1.25rem;
}

.rubric-item {
    margin-bottom: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.rubric-item label {
    font-weight: 500;
    color: #e2e8f0;
}

.rubric-item select {
    background: rgba(0,0,0,0.3);
    color: var(--text-main);
    border: 1px solid var(--border);
    padding: 1rem;
    border-radius: 0.75rem;
    font-size: 1rem;
    outline: none;
    cursor: pointer;
    transition: all 0.2s;
    appearance: none; /* remove default arrow */
    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
    background-repeat: no-repeat;
    background-position: right 1rem top 50%;
    background-size: 0.65rem auto;
}

.rubric-item select:focus, .rubric-item select:hover {
    border-color: var(--primary);
    background-color: rgba(0,0,0,0.5);
    box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.1);
}

.rubric-item select option {
    background: #1e293b;
    color: #fff;
    padding: 1rem;
}

/* Star Ratings */
.star-rating-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-radius: 0.75rem;
    background: rgba(255,255,255,0.02);
    border: 1px solid transparent;
    margin-bottom: 0.5rem;
    transition: all 0.2s;
}
.star-rating-item:hover {
    background: rgba(255,255,255,0.04);
    border-color: rgba(255,255,255,0.05);
}

.stars {
    display: flex;
    flex-direction: row-reverse;
    justify-content: flex-end;
}

.stars input { display: none; }
.stars label {
    font-size: 1.75rem;
    color: rgba(255,255,255,0.1);
    cursor: pointer;
    transition: color 0.2s, transform 0.2s;
    padding: 0 0.2rem;
}

.stars label:hover,
.stars label:hover ~ label,
.stars input:checked ~ label {
    color: var(--warning);
    text-shadow: 0 0 10px rgba(251, 191, 36, 0.5);
}

.stars label:hover {
    transform: scale(1.2);
}

.mock-notice {
    background: rgba(251, 191, 36, 0.08);
    border: 1px solid rgba(251, 191, 36, 0.25);
    border-radius: 0.75rem;
    padding: 0.75rem 1.25rem;
    font-size: 0.85rem;
    color: var(--warning);
    margin-bottom: 1.5rem;
}

/* === VIEW 4: EVALUATION === */
.eval-header {
    text-align: center;
    margin-bottom: 3rem;
}

.eval-header h2 { font-size: 2.5rem; }

.final-score-stamp {
    font-size: 6rem;
    font-family: 'Outfit', sans-serif;
    font-weight: 800;
    line-height: 1;
    margin: 1.5rem 0;
    transition: color 0.5s ease;
}

.eval-verdict {
    font-size: 1.5rem;
    font-weight: 600;
}
.verdict-pass { color: var(--success); }
.verdict-fail { color: var(--danger); }

.ai-loading-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 6rem 2rem;
    gap: 2.5rem;
}

.spinner {
    width: 64px;
    height: 64px;
    border: 4px solid rgba(255,255,255,0.05);
    border-top-color: var(--primary);
    border-left-color: var(--secondary);
    border-radius: 50%;
    animation: spin 1s cubic-bezier(0.5, 0, 0.5, 1) infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.ai-loading-state p {
    font-size: 1.25rem;
    color: var(--text-muted);
    font-weight: 500;
}

.coaching-summary {
    background: linear-gradient(145deg, rgba(129, 140, 248, 0.1), rgba(232, 121, 249, 0.05));
    border: 1px solid rgba(129, 140, 248, 0.3);
    border-radius: 1.5rem;
    padding: 2.5rem;
    margin-bottom: 3rem;
    box-shadow: inset 0 2px 20px rgba(129, 140, 248, 0.05);
    font-size: 1.1rem;
}

.coaching-summary h4 { margin-bottom: 1rem; color: var(--primary); font-size:1.5rem;}
.coaching-summary ul { padding-left: 1.5rem; margin-bottom: 1.5rem; margin-top: 1rem;}
.coaching-summary li { margin-bottom: 0.75rem; }

.comparison-table-wrapper {
    background: var(--bg-card);
    backdrop-filter: blur(12px);
    border: 1px solid var(--border);
    border-radius: 1.5rem;
    overflow: hidden;
    margin-bottom: 3rem;
    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
}

.comparison-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.comparison-table th, .comparison-table td {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
}

.comparison-table th {
    background: rgba(0,0,0,0.3);
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    font-size: 0.85rem;
    letter-spacing: 0.05em;
}

.comparison-table tr:hover td {
    background: rgba(255,255,255,0.02);
}

.comparison-table tr:last-child td { border-bottom: none; }

.diff-highlight {
    background: rgba(244, 63, 94, 0.15);
    color: #fda4af;
    padding: 0.25rem 0.5rem;
    border-radius: 0.5rem;
    font-weight: 700;
}

.diff-good {
    color: var(--success);
    font-weight: 700;
}

.eval-actions {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    margin-bottom: 4rem;
}

/* Responsive */
@media (max-width: 900px) {
    .roleplay-layout {
        grid-template-columns: 1fr;
        height: auto;
    }

    .lead-card {
        max-height: 300px;
    }

    .score-split-layout {
        grid-template-columns: 1fr;
        height: auto;
    }
    
    .video-playback-side video {
        max-height: 40vh;
    }
    
    .scorecard-side {
        max-height: 80vh;
    }
    
    .eval-actions {
        flex-direction: column;
    }

    .comparison-table-wrapper {
        overflow-x: auto;
    }
}

```

## netlify/functions/evaluate.js
```javascript
// netlify/functions/evaluate.js
// =============================================================================
// Gemini Video Evaluation Proxy — Netlify Serverless Function
// =============================================================================
// Receives a recorded roleplay video + scenario context from the browser,
// sends it inline (base64) to Gemini generateContent, and returns
// structured scoring JSON.
//
// Uses inline data instead of the File API for simplicity and speed.
// Gemini supports inline video up to 20MB which covers roleplay recordings.
// =============================================================================

const { GoogleGenerativeAI } = require("@google/generative-ai");
const busboy = require("busboy");
const { Readable } = require("stream");

// Hardcoded fallback — .env vars may not inject in all Netlify dev configs
const GEMINI_KEY_FALLBACK = "AIzaSyBLgiw-UcBjgKlLnOv47wGyXXMlIaZs8uU";

// --- Parse multipart form data from the request ---
function parseMultipart(event) {
  return new Promise((resolve, reject) => {
    const fields = {};
    let fileBuffer = null;
    let fileMimeType = "video/webm";

    const headers = {};
    for (const [key, value] of Object.entries(event.headers || {})) {
      headers[key.toLowerCase()] = value;
    }

    const bb = busboy({ headers });

    bb.on("file", (fieldname, file, info) => {
      const chunks = [];
      fileMimeType = info.mimeType || "video/webm";
      file.on("data", (data) => chunks.push(data));
      file.on("end", () => {
        fileBuffer = Buffer.concat(chunks);
      });
    });

    bb.on("field", (fieldname, val) => {
      fields[fieldname] = val;
    });

    bb.on("finish", () => {
      resolve({ fields, fileBuffer, fileMimeType });
    });

    bb.on("error", reject);

    const bodyBuffer = event.isBase64Encoded
      ? Buffer.from(event.body, "base64")
      : Buffer.from(event.body);

    const readable = new Readable();
    readable.push(bodyBuffer);
    readable.push(null);
    readable.pipe(bb);
  });
}

// --- Build the evaluation prompt ---
function buildEvaluationPrompt(scenario, selfScore) {
  return `
You are an expert sales trainer evaluating an American Income Life insurance agent.
Watch the video and score the agent on the following 100-point rubric.
Respond ONLY with valid JSON matching the schema below — no prose, no markdown fences.

PROSPECT CONTEXT:
  Name: ${scenario.name || "Unknown"}
  Lead Type: ${scenario.leadType || "Unknown"}
  Emergency Contacts: ${(scenario.emergencyContacts || []).map((c) => c.name).join(", ") || "N/A"}
  Referrals to collect: ${(scenario.referrals || []).map((r) => r.name).join(", ") || "N/A"}

RUBRIC (score only the values shown, no partial points):
  Verbatim Blocks (70 pts total):
    block1 - Intro & Rapport          : 0, 2, 5, 8, or 10
    block2 - Why I'm Here             : 0, 2, 5, 8, or 10
    block3 - No-Cost Benefits         : 0, 2, 5, 8, or 10
    block4 - ADD Certificate          : 0, 2, 5, 8, or 10
    block5 - Emergency Contacts       : 0, 2, 5, 8, or 10
    block6 - Referral Collection      : 0, 4, 8, 12, or 15
    block7 - Rapport Quality & Control: 0, 1, 3, 4, or 5

  Visual Presence (30 pts — each scored 1–5):
    vis1 - Framing & Lighting
    vis2 - Eye Contact & Facial Expressions
    vis3 - Hand Gestures & Body Language
    vis4 - Pacing & Tone
    vis5 - First Names & Tie-Downs
    vis6 - Overall Trust & Professionalism

AGENT'S SELF-SCORE FOR REFERENCE:
${JSON.stringify(selfScore, null, 2)}

REQUIRED JSON RESPONSE SCHEMA:
{
  "verbatim": {
    "block1": <number>, "block2": <number>, "block3": <number>,
    "block4": <number>, "block5": <number>, "block6": <number>, "block7": <number>
  },
  "visual": {
    "vis1": <number>, "vis2": <number>, "vis3": <number>,
    "vis4": <number>, "vis5": <number>, "vis6": <number>
  },
  "total": <number>,
  "coaching": "<HTML string with specific, actionable feedback referencing exact moments you observed in the video>"
}
`.trim();
}

// =============================================================================
// HANDLER
// =============================================================================
exports.handler = async function (event, context) {
  // --- CORS preflight ---
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const apiKey = process.env.VASU_GEMINI_KEY || GEMINI_KEY_FALLBACK;
  console.log(`[evaluate] Using API key: ${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
  console.log(`[evaluate] Key source: ${process.env.VASU_GEMINI_KEY ? 'env' : 'fallback'}`);

  try {
    // 1. Parse the multipart upload from the browser
    const { fields, fileBuffer, fileMimeType } = await parseMultipart(event);

    if (!fileBuffer || fileBuffer.length === 0) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "No video file received." }),
      };
    }

    const scenario = JSON.parse(fields.scenarioData || "{}");
    const selfScore = JSON.parse(fields.selfScore || "{}");

    const sizeMB = (fileBuffer.length / 1024 / 1024).toFixed(2);
    console.log(`[evaluate] Received ${sizeMB} MB video for scenario: ${scenario.id}`);

    // 2. Convert video to base64 for inline data
    const videoBase64 = fileBuffer.toString("base64");
    console.log(`[evaluate] Encoded video to base64 (${(videoBase64.length / 1024 / 1024).toFixed(2)} MB)`);

    // 3. Call Gemini generateContent with inline video data
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = buildEvaluationPrompt(scenario, selfScore);

    console.log("[evaluate] Sending video to Gemini for evaluation...");

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: fileMimeType,
          data: videoBase64,
        },
      },
      { text: prompt },
    ]);

    const responseText = result.response.text();
    console.log("[evaluate] Gemini raw response:", responseText.substring(0, 300));

    // 4. Parse the JSON response — strip markdown fences if present
    let cleaned = responseText.trim();
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const evaluation = JSON.parse(cleaned);

    // Add metadata
    evaluation.scenarioId = scenario.id;
    evaluation.usedRealAI = true;

    console.log(`[evaluate] ✅ Evaluation complete | Total: ${evaluation.total}/100`);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify(evaluation),
    };

  } catch (error) {
    console.error("[evaluate] Error:", error);

    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({
        error: error.message,
        usedRealAI: false,
      }),
    };
  }
};

```

## netlify/functions/agent.js
```javascript
// netlify/functions/agent.js
// =============================================================================
// ElevenLabs Signed URL Proxy — Supports Multiple Agents
// =============================================================================
// Accepts an optional `agentId` query parameter to route to specific agents.
// Falls back to the Mike Vasu drill agent if no ID is provided.
// =============================================================================

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  // Allow the client to specify which agent to connect to
  const params = event.queryStringParameters || {};
  const agentId = params.agentId 
    || process.env.ELEVENLABS_AGENT_ID 
    || "agent_8901knqjkwhaf5nremnpr37jvhsv"; // Mike Vasu drill agent (default)
  
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: "Missing ELEVENLABS_API_KEY in environment." })
    };
  }

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get_signed_url?agent_id=${agentId}`,
      {
        method: 'GET',
        headers: { 'xi-api-key': apiKey }
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ElevenLabs Error:", errorText);
      throw new Error(`Failed to fetch signed URL. Status: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({ 
        signedUrl: data.signed_url,
        agentId: agentId 
      })
    };

  } catch (error) {
    console.error("ConvAI signed URL error:", error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: error.message })
    };
  }
};

```

## js/app.js
```javascript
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
import { scoreDrill } from './engine/drillScoring.js';
import { MODULE_MAP } from './data/personas.js';
import { MODULE_VIDEOS } from './data/videoContent.js';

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
    // For voice drills, initial scoring is time-based + auto-pass for practice.
    // Full transcript-based scoring will be added once ElevenLabs transcript API is integrated.
    await new Promise(r => setTimeout(r, 1500)); // Simulate evaluation time

    const minDuration = 60; // At least 1 minute of practice
    const timeFactor = Math.min(durationSeconds / 180, 1); // Max at 3 minutes
    
    // Generate practice scores based on duration
    const scriptScore = Math.max(5.0 + (timeFactor * 4.5), 5.0);
    const toneScore = Math.max(5.5 + (timeFactor * 4.0), 5.5);
    const flowScore = Math.max(5.0 + (timeFactor * 4.5), 5.0);
    const composite = parseFloat(((scriptScore * 0.4) + (toneScore * 0.3) + (flowScore * 0.3)).toFixed(1));
    const passed = composite >= 7.0 && durationSeconds >= minDuration;

    // Render results
    document.getElementById('drill-loading-state').classList.add('hidden');
    document.getElementById('drill-results-content').classList.remove('hidden');

    document.getElementById('drill-composite-score').textContent = `${composite}/10`;

    const durationStr = `${Math.floor(durationSeconds / 60)}m ${durationSeconds % 60}s`;

    if (passed) {
        document.getElementById('drill-verdict').innerHTML = '<span class="verdict-pass">✅ Passed! (7.0+ required)</span>';
        document.getElementById('drill-continue-btn').classList.remove('hidden');
    } else if (durationSeconds < minDuration) {
        document.getElementById('drill-verdict').innerHTML = `<span class="verdict-fail">❌ Too short (${durationStr}). Practice for at least 1 minute.</span>`;
        document.getElementById('drill-continue-btn').classList.add('hidden');
    } else {
        document.getElementById('drill-verdict').innerHTML = '<span class="verdict-fail">❌ Not yet passing (7.0+ required)</span>';
        document.getElementById('drill-continue-btn').classList.add('hidden');
    }

    // Animate score bars
    setTimeout(() => {
        document.getElementById('script-bar').style.width = `${scriptScore * 10}%`;
        document.getElementById('script-value').textContent = scriptScore.toFixed(1);
        document.getElementById('tone-bar').style.width = `${toneScore * 10}%`;
        document.getElementById('tone-value').textContent = toneScore.toFixed(1);
        document.getElementById('flow-bar').style.width = `${flowScore * 10}%`;
        document.getElementById('flow-value').textContent = flowScore.toFixed(1);
    }, 100);

    document.getElementById('drill-coaching').innerHTML = `
        <h4>🎙️ Voice Drill Complete — ${durationStr}</h4>
        <p><strong>Session Summary:</strong> You practiced Module ${moduleId} with Mike & Daisy Vasu via live voice roleplay.</p>
        <p><strong>Note:</strong> Full AI transcript analysis scoring will be available soon. Current scoring is based on practice duration and completion.</p>
        <p><strong>Tips for next time:</strong></p>
        <ul>
            <li>Practice the full section without pausing — aim for natural flow</li>
            <li>Use Mike and Daisy's names throughout the presentation</li>
            <li>Watch for Mike's energy cues — if he pulls back, adjust your tone</li>
            <li>Deliver key statistics (abduction stats, $1,000 will value) with appropriate gravity</li>
        </ul>
    `;

    // Record to state manager
    const { recordDrillAttempt } = await import('./engine/stateManager.js');
    recordDrillAttempt(moduleId, composite);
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
    const stats = getStats();
    const statEl = document.getElementById('scenario-session-stats');
    if (stats.totalSessions > 0 && statEl) {
        statEl.textContent = `${stats.totalSessions} sessions • Avg: ${stats.avgAiScore}/100 • Best: ${stats.bestScore}/100 • Pass rate: ${stats.passRate}%`;
        statEl.classList.remove('hidden');
    }
}

// ---------------------------------------------------------------------------
// VIEW: ROLEPLAY (Phase 3)
// ---------------------------------------------------------------------------
function startViewRoleplay() {
    const scenario = getNextScenario(SESSION.activeLevel);
    SESSION.activeScenario = scenario;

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

    if (!aiData.usedRealAI) {
        document.getElementById('mock-ai-notice')?.classList.remove('hidden');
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

```

## js/aiRoleplay.js
```javascript
// js/aiRoleplay.js
// =============================================================================
// AI ROLEPLAY ENGINE — ElevenLabs WebRTC (Phase 3: Full Scenario Mode)
// =============================================================================
// Uses the same proven WebRTC pattern as drillEngine.js.
// Each scenario connects to ElevenLabs with dynamic variables that scope
// the AI's identity and behavior to the specific prospect persona.
// =============================================================================

import { Conversation } from 'https://esm.sh/@elevenlabs/client@0.14.0';

// All scenarios route through the same agent — behavior is controlled
// by dynamic variables, not separate agent instances
const DEFAULT_AGENT_ID = 'agent_8901knqjkwhaf5nremnpr37jvhsv';

let _conversation = null;
let _statusCallback = null;
let _isEnding = false;

/**
 * Begin an AI prospect session for the given scenario.
 * Connects to ElevenLabs WebRTC with the prospect's identity as dynamic variables.
 *
 * @param {Object} scenario - The full scenario object from scenarios.js
 * @returns {Promise<boolean>} - true if connection succeeded
 */
export async function connect(scenario) {
    _isEnding = false;
    console.log(`[aiRoleplay] Connecting | prospect: ${scenario.name} | lead: ${scenario.leadType} | demeanor: ${scenario.demeanor}`);

    const leadContextString = buildLeadContextString(scenario);
    const persona = scenario.demeanor || 'Friendly';
    const leadType = scenario.leadType;

    try {
        // 1. Fetch Signed URL from Netlify backend
        const agentId = scenario.agentId || DEFAULT_AGENT_ID;

        const response = await fetch(`/.netlify/functions/agent?agentId=${agentId}`);

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error("Backend auth failed: " + errorText);
        }

        const data = await response.json();
        if (!data.signedUrl) throw new Error("No signed URL received.");

        // 2. Start WebRTC Session with dynamic variables
        _conversation = await Conversation.startSession({
            signedUrl: data.signedUrl,
            dynamicVariables: {
                leadContextString,
                persona,
                leadType
            },
            onConnect: () => {
                console.log("[aiRoleplay] WebRTC connected");
                _setStatus('listening');
            },
            onDisconnect: () => {
                console.log("[aiRoleplay] WebRTC disconnected");
                if (!_isEnding) _setStatus('idle');
            },
            onError: (error) => {
                console.error("[aiRoleplay] WebRTC error:", error);
                _setStatus('idle');
            },
            onModeChange: (mode) => {
                // mode is 'speaking' or 'listening'
                _setStatus(mode === 'speaking' ? 'speaking' : 'listening');
            }
        });

        return true;

    } catch (err) {
        console.error("[aiRoleplay] Failed to connect:", err);
        _setStatus('idle');
        throw err;
    }
}

/**
 * End the AI prospect session gracefully.
 */
export async function disconnect() {
    _isEnding = true;
    console.log('[aiRoleplay] Disconnecting session...');

    if (_conversation) {
        const conv = _conversation;
        _conversation = null;
        try {
            await conv.endSession();
        } catch (e) {
            console.log("[aiRoleplay] End session error (non-fatal):", e);
        }
    }

    _setStatus('idle');
}

/**
 * Register a callback to receive AI status updates.
 * Status values: 'idle' | 'connecting' | 'listening' | 'speaking'
 *
 * @param {Function} fn - Callback receiving the status string
 */
export function onStatusChange(fn) {
    _statusCallback = fn;
}

// Internal helper
function _setStatus(status) {
    _statusCallback?.(status);
}

/**
 * Build the lead context string from a scenario object.
 * This gets sent as a dynamic variable to scope the AI's identity.
 *
 * @param {Object} scenario
 * @returns {string}
 */
function buildLeadContextString(scenario) {
    let ctx = `My name is ${scenario.name}.`;

    if (scenario.spouse) {
        ctx += ` My spouse is ${scenario.spouse}.`;
    } else {
        ctx += ` I am single.`;
    }

    if (scenario.kids && scenario.kids.length > 0) {
        ctx += ` I have ${scenario.kids.length} kid(s): ${scenario.kids.join(", ")}.`;
    }

    ctx += ` I work as a ${scenario.occupation} making ${scenario.hourly}.`;
    ctx += ` I bank with ${scenario.bank}.`;

    if (scenario.siblings) {
        ctx += ` My sibling is ${scenario.siblings}.`;
    }

    if (scenario.referredBy) {
        ctx += ` ${scenario.referredBy} told me you'd be calling.`;
    } else if (scenario.sponsor) {
        ctx += ` ${scenario.sponsor} set this up for me.`;
    }

    if (scenario.quirk) {
        ctx += ` Fun fact: ${scenario.quirk}`;
    }

    // Emergency contacts
    if (scenario.emergencyContacts?.length > 0) {
        ctx += ` My emergency contacts are: ${scenario.emergencyContacts.map(c => `${c.name} (${c.relation})`).join(', ')}.`;
    }

    return ctx;
}

/**
 * Build dynamic variable payload for the AI agent.
 * Exported for use by other modules if needed.
 *
 * @param {Object} scenario
 * @returns {Object} - Key/value map of dynamic variables
 */
export function buildDynamicVars(scenario) {
    return {
        prospect_name:      scenario.name,
        prospect_city:      scenario.city,
        prospect_age:       String(scenario.age),
        prospect_job:       scenario.occupation,
        prospect_income:    scenario.hourly,
        prospect_spouse:    scenario.spouse || 'none',
        prospect_kids:      scenario.kids?.join(', ') || 'none',
        prospect_bank:      scenario.bank,
        prospect_sibling:   scenario.siblings,
        emergency_contact1: scenario.emergencyContacts?.[0]?.name || '',
        emergency_phone1:   scenario.emergencyContacts?.[0]?.phone || '',
        emergency_contact2: scenario.emergencyContacts?.[1]?.name || '',
        emergency_phone2:   scenario.emergencyContacts?.[1]?.phone || '',
        referral_1_name:    scenario.referrals?.[0]?.name || '',
        referral_1_rel:     scenario.referrals?.[0]?.relation || '',
        referral_2_name:    scenario.referrals?.[1]?.name || '',
        referral_2_rel:     scenario.referrals?.[1]?.relation || '',
        referred_by:        scenario.referredBy || 'none',
        sponsor:            scenario.sponsor || 'none',
        prospect_quirk:     scenario.quirk,
        prospect_demeanor:  scenario.demeanor,
        lead_type:          scenario.leadType,
    };
}

```

## js/aiEvaluation.js
```javascript
// js/aiEvaluation.js
// =============================================================================
// AI EVALUATION ENGINE — Live Gemini Integration
// =============================================================================
// Sends the recorded roleplay video to the backend Netlify function,
// which uploads it to the Gemini File API and runs video-based evaluation.
//
// FLOW:
//   1. Browser records video via MediaRecorder → Blob (webm)
//   2. POST blob + scenario + selfScore to /.netlify/functions/evaluate
//   3. Backend uploads to Gemini, evaluates, returns structured JSON
//   4. Frontend displays AI scores alongside self-scores
// =============================================================================

/**
 * @typedef {Object} EvaluationResult
 * @property {Object}  verbatim    - Scores keyed block1–block7
 * @property {Object}  visual      - Scores keyed vis1–vis6
 * @property {number}  total       - Aggregate score out of 100
 * @property {string}  coaching    - HTML coaching summary
 * @property {string}  scenarioId  - Scenario ID evaluated against
 * @property {boolean} usedRealAI  - Whether result came from Gemini or mock
 */

/**
 * Evaluate a completed roleplay session via Gemini video analysis.
 *
 * @param {Blob}   videoBlob  - The recorded video blob from mediaRecorder.js
 * @param {Object} scenario   - The full scenario object (for rubric context)
 * @param {Object} selfScore  - Agent's self-score data from getSelfScoreData()
 * @returns {Promise<EvaluationResult>}
 */
export async function evaluateSession(videoBlob, scenario, selfScore) {
    const sizeMB = videoBlob?.size
        ? (videoBlob.size / 1024 / 1024).toFixed(2)
        : '0';

    console.log(`[aiEvaluation] Starting evaluation`);
    console.log(`  Scenario : ${scenario.id} (${scenario.leadType})`);
    console.log(`  Video    : ${sizeMB} MB`);
    console.log(`  AI Model : Gemini 2.5 Flash (video understanding)`);

    // If no video was recorded, fall back to mock
    if (!videoBlob || videoBlob.size === 0) {
        console.warn('[aiEvaluation] No video blob available — using mock evaluation');
        await new Promise(r => setTimeout(r, 2000));
        return { ..._buildMockResult(selfScore, scenario), usedRealAI: false };
    }

    try {
        // Build the multipart form data
        const formData = new FormData();
        formData.append('video', videoBlob, 'roleplay.webm');
        formData.append('scenarioData', JSON.stringify(scenario));
        formData.append('selfScore', JSON.stringify(selfScore));

        console.log('[aiEvaluation] Uploading video to evaluation backend...');

        const response = await fetch('/.netlify/functions/evaluate', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('[aiEvaluation] Backend error:', errorData);
            throw new Error(errorData.error || `Evaluation failed: ${response.status}`);
        }

        const result = await response.json();
        console.log(`[aiEvaluation] ✅ AI evaluation complete | Total: ${result.total}/100 | Real AI: ${result.usedRealAI}`);
        return result;

    } catch (error) {
        console.error('[aiEvaluation] Gemini evaluation failed, falling back to mock:', error);
        // Graceful degradation — if Gemini fails, use mock so the training flow isn't broken
        await new Promise(r => setTimeout(r, 1500));
        return { ..._buildMockResult(selfScore, scenario), usedRealAI: false, aiError: error.message };
    }
}

/**
 * Build the evaluation prompt to send to Gemini.
 * This is kept here for reference — the actual prompt is built server-side
 * in netlify/functions/evaluate.js to keep them in sync.
 *
 * @param {Object} scenario
 * @param {Object} selfScore
 * @returns {string} - The evaluation prompt string
 */
export function buildEvaluationPrompt(scenario, selfScore) {
    return `
You are an expert sales trainer evaluating an American Income Life insurance agent.
Watch the video and score the agent on the following 100-point rubric.
Respond ONLY with valid JSON matching the schema below — no prose.

PROSPECT CONTEXT:
  Name: ${scenario.name}
  Lead Type: ${scenario.leadType}
  Emergency Contacts: ${scenario.emergencyContacts.map(c => c.name).join(', ')}
  Referrals to collect: ${scenario.referrals.map(r => r.name).join(', ')}

RUBRIC (score only the values shown, no partial points):
  Verbatim Blocks (70 pts total):
    block1 - Intro & Rapport          : 0, 2, 5, 8, or 10
    block2 - Why I'm Here             : 0, 2, 5, 8, or 10
    block3 - No-Cost Benefits         : 0, 2, 5, 8, or 10
    block4 - ADD Certificate          : 0, 2, 5, 8, or 10
    block5 - Emergency Contacts       : 0, 2, 5, 8, or 10
    block6 - Referral Collection      : 0, 4, 8, 12, or 15
    block7 - Rapport Quality & Control: 0, 1, 3, 4, or 5

  Visual Presence (30 pts — each scored 1–5):
    vis1 - Framing & Lighting
    vis2 - Eye Contact & Facial Expressions
    vis3 - Hand Gestures & Body Language
    vis4 - Pacing & Tone
    vis5 - First Names & Tie-Downs
    vis6 - Overall Trust & Professionalism

AGENT'S SELF-SCORE FOR REFERENCE:
${JSON.stringify(selfScore, null, 2)}

REQUIRED JSON RESPONSE SCHEMA:
{
  "verbatim": {
    "block1": <number>, "block2": <number>, "block3": <number>,
    "block4": <number>, "block5": <number>, "block6": <number>, "block7": <number>
  },
  "visual": {
    "vis1": <number>, "vis2": <number>, "vis3": <number>,
    "vis4": <number>, "vis5": <number>, "vis6": <number>
  },
  "total": <number>,
  "coaching": "<HTML string with specific actionable feedback>"
}
`.trim();
}

// ---------------------------------------------------------------------------
// FALLBACK MOCK — used when Gemini is unavailable or no video was recorded
// ---------------------------------------------------------------------------
function _buildMockResult(selfScore, scenario) {
    const verbatim = { ...selfScore.verbatim };
    const visual   = { ...selfScore.visual };

    if (verbatim.block4 > 5) verbatim.block4 -= 3;
    if (verbatim.block6 > 8) verbatim.block6 -= 4;
    if (visual.vis6 > 2)     visual.vis6     -= 1;

    let total = 0;
    for (const key in verbatim) total += Math.max(0, verbatim[key]);
    for (const key in visual)   total += Math.max(0, visual[key]);

    const passed = total >= 70;
    const coaching = passed
        ? `<strong>Great work!</strong> Your tone was excellent and you stuck to the structure.<br><br><strong>Add next time:</strong> In Block 6, use: <em>"Make sure you give them a heads up that I'll be calling."</em><br><br><em style="color: #f59e0b;">⚠️ Note: This was a mock evaluation. Real AI video analysis was unavailable.</em>`
        : `<strong>Keep it up!</strong> You're missing key verbatim phrases.<br><br><strong>Focus on:</strong><br>- Block 4: Emphasize <em>"his paycheck would die with him"</em><br>- Block 6: Make your referral ask more assumptive.<br><br><em style="color: #f59e0b;">⚠️ Note: This was a mock evaluation. Real AI video analysis was unavailable.</em>`;

    return { verbatim, visual, total, coaching, scenarioId: scenario.id };
}

```

## js/conversationTracker.js
```javascript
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

```

## js/mediaRecorder.js
```javascript
// js/mediaRecorder.js

let mediaRecorder;
let recordedChunks = [];
let stream;

// Target ~1.5 Mbps video — keeps a 10-min session under ~110MB
// Gemini File API accepts up to 2GB but smaller = faster upload + cheaper tokens
const VIDEO_BITS_PER_SECOND = 1_500_000;

/**
 * Request camera + microphone access and attach to a video element.
 * Returns { success: boolean, error?: string }
 */
export async function initCamera(videoElement) {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        videoElement.srcObject = stream;
        return { success: true };
    } catch (err) {
        console.error('[mediaRecorder] Camera access denied:', err);

        // Return structured error so the UI can display it inline (no alert)
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            return { success: false, error: 'Camera and microphone access was denied. Please enable permissions in your browser settings and try again.' };
        }
        if (err.name === 'NotFoundError') {
            return { success: false, error: 'No camera or microphone found. Please connect a device and try again.' };
        }
        return { success: false, error: 'Could not access your camera. Please check your device and browser settings.' };
    }
}

/**
 * Begin recording the active stream.
 * Uses a 1-second timeslice so data is saved incrementally,
 * protecting against browser crashes mid-session.
 */
export function startRecording() {
    if (!stream) return false;

    recordedChunks = [];

    const options = { mimeType: 'video/webm; codecs=vp8,opus', videoBitsPerSecond: VIDEO_BITS_PER_SECOND };

    try {
        mediaRecorder = new MediaRecorder(stream, options);
    } catch (e) {
        console.warn('[mediaRecorder] VP8/Opus not supported, falling back to default webm');
        try {
            mediaRecorder = new MediaRecorder(stream, { videoBitsPerSecond: VIDEO_BITS_PER_SECOND });
        } catch (e2) {
            mediaRecorder = new MediaRecorder(stream);
        }
    }

    mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };

    // 1000ms timeslice — ondataavailable fires every second
    // Protects against data loss if the session is interrupted
    mediaRecorder.start(1000);
    console.log(`[mediaRecorder] Recording started | bitrate: ${VIDEO_BITS_PER_SECOND / 1000} Kbps`);
    return true;
}

/**
 * Stop recording and return the complete Blob.
 * Also stops all camera/mic tracks to release the device.
 * @returns {Promise<Blob|null>}
 */
export function stopRecording() {
    return new Promise((resolve) => {
        if (!mediaRecorder || mediaRecorder.state === 'inactive') {
            resolve(null);
            return;
        }

        mediaRecorder.onstop = () => {
            const blob = new Blob(recordedChunks, { type: 'video/webm' });
            const sizeMB = (blob.size / 1024 / 1024).toFixed(2);
            console.log(`[mediaRecorder] Recording stopped | size: ${sizeMB} MB`);
            resolve(blob);

            // Release camera and mic tracks
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                stream = null;
            }
        };

        mediaRecorder.stop();
    });
}

```

## js/scenarios.js
```javascript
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

```

## js/scoring.js
```javascript
// js/scoring.js

export function updateSelfScoreTotal() {
    const form = document.getElementById('self-score-form');
    const totalEl = document.getElementById('self-score-total');
    let total = 0;
    let allFilled = true;

    // Verbatim Blocks (7)
    for (let i = 1; i <= 7; i++) {
        const val = form.elements[`block${i}`].value;
        if (val) {
            total += parseInt(val, 10);
        } else {
            allFilled = false;
        }
    }

    // Visual Stars (6)
    for (let i = 1; i <= 6; i++) {
        const selected = form.querySelector(`input[name="vis${i}"]:checked`);
        if (selected) {
            total += parseInt(selected.value, 10);
        } else {
            allFilled = false;
        }
    }

    totalEl.textContent = total;
    
    // Enable submit if all elements have values
    document.getElementById('submit-self-score').disabled = !allFilled;
    
    return total;
}

export function getSelfScoreData() {
    const form = document.getElementById('self-score-form');
    const data = {
        verbatim: {},
        visual: {},
        total: 0
    };

    for (let i = 1; i <= 7; i++) {
        data.verbatim[`block${i}`] = parseInt(form.elements[`block${i}`].value, 10);
        data.total += data.verbatim[`block${i}`];
    }

    for (let i = 1; i <= 6; i++) {
        const selected = form.querySelector(`input[name="vis${i}"]:checked`);
        data.visual[`vis${i}`] = parseInt(selected.value, 10);
        data.total += data.visual[`vis${i}`];
    }

    return data;
}

// Mock AI Evaluation function
export async function simulateAIEvaluation(selfScoreData, level) {
    // Simulate network delay (e.g. Gemini processing the video)
    await new Promise(r => setTimeout(r, 4000));
    
    // Create a realistic AI score based on self score but adding some variance
    // To show "coaching", we'll lower their visual score slightly, and randomly drop a block
    
    const aiData = {
        verbatim: { ...selfScoreData.verbatim },
        visual: { ...selfScoreData.visual },
        total: 0,
        coaching: "You're making progress, but there are a few areas we need to tighten up."
    };
    
    // Inject some flaws for the AI to "catch"
    // E.g. knock some points off Block 4 (ADD Certificate) or Referral
    if (aiData.verbatim.block4 > 5) {
        aiData.verbatim.block4 = aiData.verbatim.block4 - 3; // "Missed the word 'if'"
    }
    if (aiData.verbatim.block6 > 8) {
        aiData.verbatim.block6 = aiData.verbatim.block6 - 4; // "Forgot to make it assumptive"
    }

    // Lower visual trust by 1 star
    if (aiData.visual.vis6 > 2) {
        aiData.visual.vis6 -= 1;
    }

    // Recalculate AI Total
    for (let key in aiData.verbatim) aiData.total += Math.max(0, aiData.verbatim[key]);
    for (let key in aiData.visual) aiData.total += Math.max(0, aiData.visual[key]);

    const passed = aiData.total >= 70;
    
    if (passed) {
        aiData.coaching = `<strong>Great work!</strong> Level ${Math.min(3, level+1)} is now unlocked! Your tone was excellent and you stuck to the structure. <br><br><strong>Here's What to Add Next Time:</strong> In Block 6, make sure you memorize the exact phrase: <em>"Make sure you give them a heads up that I'll be calling."</em>`;
    } else {
        aiData.coaching = `<strong>Keep it up!</strong> You're missing a few key verbatim phrases that will cost you the closing.<br><br><strong>Focus on these blocks:</strong><br>- Block 4 (ADD Certificate): Emphasize "his paycheck would die with him".<br>- Block 6 (Referrals): It needs to be more assumptive.`;
    }

    return aiData;
}

```

## js/sessionHistory.js
```javascript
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

```

