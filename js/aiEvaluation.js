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
