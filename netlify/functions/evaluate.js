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
