// netlify/functions/evaluate.js
// =============================================================================
// AI VIDEO EVALUATION — Gemini primary, Anthropic Claude fallback
// =============================================================================
// Accepts a recorded roleplay video + scenario context + self-score,
// sends to Gemini 2.5 Flash for video-based evaluation.
// If Gemini fails (quota, timeout, key missing), falls back to Anthropic
// Claude which evaluates based on the self-score data and scenario context
// (text-only fallback — no video analysis).
// =============================================================================

const { GoogleGenerativeAI } = require("@google/generative-ai");
const busboy = require("busboy");
const { Readable } = require("stream");

// ---------------------------------------------------------------------------
// Multipart parser
// ---------------------------------------------------------------------------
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
      file.on("end", () => { fileBuffer = Buffer.concat(chunks); });
    });

    bb.on("field", (fieldname, val) => { fields[fieldname] = val; });
    bb.on("finish", () => resolve({ fields, fileBuffer, fileMimeType }));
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

// ---------------------------------------------------------------------------
// Shared evaluation prompt (used by both Gemini and Claude)
// ---------------------------------------------------------------------------
function buildEvaluationPrompt(scenario, selfScore, { isVideoAnalysis = true } = {}) {
  const videoInstruction = isVideoAnalysis
    ? "Watch the video and score the agent on the following 100-point rubric."
    : "Based on the agent's self-assessment and the scenario context, provide a calibrated evaluation. Adjust the self-scores slightly to simulate realistic AI coaching — agents typically over-score themselves by 5-15%. Be specific in coaching feedback.";

  return `
You are an expert sales trainer evaluating an American Income Life insurance agent.
${videoInstruction}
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
  "coaching": "<HTML string with specific, actionable feedback>"
}
`.trim();
}

// ---------------------------------------------------------------------------
// Parse AI response text → JSON (shared between providers)
// ---------------------------------------------------------------------------
function parseAIResponse(responseText) {
  let cleaned = responseText.trim();
  // Strip markdown fences if present
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  }
  // Find JSON object bounds in case of surrounding prose
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }
  return JSON.parse(cleaned);
}

// ---------------------------------------------------------------------------
// PRIMARY: Gemini 2.5 Flash (video understanding)
// ---------------------------------------------------------------------------
async function evaluateWithGemini(apiKey, videoBase64, fileMimeType, scenario, selfScore) {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = buildEvaluationPrompt(scenario, selfScore, { isVideoAnalysis: true });

  const result = await model.generateContent([
    { inlineData: { mimeType: fileMimeType, data: videoBase64 } },
    { text: prompt },
  ]);

  const evaluation = parseAIResponse(result.response.text());
  evaluation.provider = "gemini";
  evaluation.usedRealAI = true;
  return evaluation;
}

// ---------------------------------------------------------------------------
// FALLBACK: Anthropic Claude (text-based self-score calibration)
// ---------------------------------------------------------------------------
async function evaluateWithClaude(apiKey, scenario, selfScore) {
  const prompt = buildEvaluationPrompt(scenario, selfScore, { isVideoAnalysis: false });

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(`Claude API error ${response.status}: ${JSON.stringify(errData)}`);
  }

  const data = await response.json();
  const responseText = data.content?.[0]?.text || "";
  const evaluation = parseAIResponse(responseText);
  evaluation.provider = "claude-fallback";
  evaluation.usedRealAI = true;
  // Add notice that video wasn't analyzed
  evaluation.coaching = `<div class="fallback-notice" style="background: #fef3c7; border-left: 3px solid #f59e0b; padding: 0.75rem 1rem; margin-bottom: 1rem; border-radius: 4px; font-size: 0.9rem;"><strong>⚠️ Fallback Mode:</strong> Gemini video analysis was unavailable. Scores are calibrated from your self-assessment. Record again for full video-based evaluation.</div>` + evaluation.coaching;
  return evaluation;
}

// ---------------------------------------------------------------------------
// LAST RESORT: Deterministic self-score calibration (no API needed)
// ---------------------------------------------------------------------------
function evaluateOffline(scenario, selfScore) {
  const verbatim = { ...selfScore.verbatim };
  const visual = { ...selfScore.visual };

  // Simulate realistic AI adjustment: agents typically over-score by ~10-15%
  // Knock down the weakest blocks more aggressively
  const blockValues = Object.entries(verbatim).sort((a, b) => a[1] - b[1]);
  // Lower the bottom 2 blocks by one notch
  for (let i = 0; i < Math.min(2, blockValues.length); i++) {
    const [key, val] = blockValues[i];
    if (val > 2) verbatim[key] = Math.max(0, val - 3);
  }
  // Knock referral block if high (most commonly over-scored)
  if (verbatim.block6 > 8) verbatim.block6 -= 4;

  // Visual: lower 1 point on the bottom 2
  const visValues = Object.entries(visual).sort((a, b) => a[1] - b[1]);
  for (let i = 0; i < Math.min(2, visValues.length); i++) {
    const [key, val] = visValues[i];
    if (val > 1) visual[key] = val - 1;
  }

  let total = 0;
  for (const key in verbatim) total += Math.max(0, verbatim[key]);
  for (const key in visual) total += Math.max(0, visual[key]);

  const passed = total >= 70;
  const coaching = passed
    ? `<strong>Solid performance.</strong> You demonstrated good script coverage and maintained rapport throughout.<br><br><strong>Areas to sharpen:</strong><br>- Block 6 (Referrals): Make your ask more assumptive — presuppose they have names to give.<br>- Visual presence: Watch your eye contact during transitions — it tends to drop when moving between sections.<br><br><em style="color: #f59e0b;">⚠️ Offline evaluation — no AI was available. Scores are estimated from your self-assessment.</em>`
    : `<strong>Keep practicing.</strong> Your script coverage has gaps that will cost you closes in the field.<br><br><strong>Priority fixes:</strong><br>- Block 4 (ADD Certificate): Emphasize <em>"his paycheck would die with him"</em> — this is the emotional anchor.<br>- Block 6 (Referrals): Needs to be assumptive, not passive. Say <em>"Who comes to mind?"</em> not <em>"Do you know anyone?"</em><br><br><em style="color: #f59e0b;">⚠️ Offline evaluation — no AI was available. Scores are estimated from your self-assessment.</em>`;

  return {
    verbatim,
    visual,
    total,
    coaching,
    scenarioId: scenario.id,
    usedRealAI: false,
    provider: "offline-fallback",
  };
}

// ---------------------------------------------------------------------------
// CORS
// ---------------------------------------------------------------------------
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// ---------------------------------------------------------------------------
// Handler — Gemini → Claude → Offline fallback chain
// ---------------------------------------------------------------------------
exports.handler = async function (event, context) {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: CORS_HEADERS, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: CORS_HEADERS, body: "Method Not Allowed" };
  }

  try {
    const { fields, fileBuffer, fileMimeType } = await parseMultipart(event);

    if (!fileBuffer || fileBuffer.length === 0) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
        body: JSON.stringify({ error: "No video file received." }),
      };
    }

    const scenario = JSON.parse(fields.scenarioData || "{}");
    const selfScore = JSON.parse(fields.selfScore || "{}");
    const sizeMB = (fileBuffer.length / 1024 / 1024).toFixed(2);
    console.log(`[evaluate] Received ${sizeMB} MB video for scenario: ${scenario.id}`);

    const videoBase64 = fileBuffer.toString("base64");
    let evaluation;

    // -----------------------------------------------------------------------
    // TIER 1: Gemini (video understanding)
    // -----------------------------------------------------------------------
    const geminiKey = process.env.VASU_GEMINI_KEY;
    if (geminiKey) {
      try {
        console.log("[evaluate] Attempting Gemini 2.5 Flash evaluation...");
        evaluation = await evaluateWithGemini(geminiKey, videoBase64, fileMimeType, scenario, selfScore);
        console.log(`[evaluate] ✅ Gemini evaluation complete | Total: ${evaluation.total}/100`);
      } catch (geminiErr) {
        console.error("[evaluate] ⚠️ Gemini failed:", geminiErr.message);
        // Fall through to Claude
      }
    } else {
      console.warn("[evaluate] VASU_GEMINI_KEY not set — skipping Gemini");
    }

    // -----------------------------------------------------------------------
    // TIER 2: Claude (text-based calibration from self-score)
    // -----------------------------------------------------------------------
    if (!evaluation) {
      const anthropicKey = process.env.ANTHROPIC_API_KEY;
      if (anthropicKey) {
        try {
          console.log("[evaluate] Falling back to Claude evaluation...");
          evaluation = await evaluateWithClaude(anthropicKey, scenario, selfScore);
          console.log(`[evaluate] ✅ Claude fallback complete | Total: ${evaluation.total}/100`);
        } catch (claudeErr) {
          console.error("[evaluate] ⚠️ Claude failed:", claudeErr.message);
          // Fall through to offline
        }
      } else {
        console.warn("[evaluate] ANTHROPIC_API_KEY not set — skipping Claude fallback");
      }
    }

    // -----------------------------------------------------------------------
    // TIER 3: Offline deterministic fallback (no API needed)
    // -----------------------------------------------------------------------
    if (!evaluation) {
      console.log("[evaluate] Using offline deterministic fallback...");
      evaluation = evaluateOffline(scenario, selfScore);
      console.log(`[evaluate] ✅ Offline fallback complete | Total: ${evaluation.total}/100`);
    }

    evaluation.scenarioId = scenario.id;

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      body: JSON.stringify(evaluation),
    };

  } catch (error) {
    console.error("[evaluate] Fatal error:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      body: JSON.stringify({ error: error.message, usedRealAI: false }),
    };
  }
};
