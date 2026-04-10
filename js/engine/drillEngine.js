// js/engine/drillEngine.js
// =============================================================================
// DRILL ENGINE — ElevenLabs WebRTC Voice Roleplay for Module Drills
// =============================================================================
// Uses the proven WebRTC pattern from vasu-trainer.
// Each drill connects to the Mike Vasu drill agent on ElevenLabs.
// Dynamic variables scope the AI's behavior to the current module.
// =============================================================================

import { Conversation } from 'https://esm.sh/@elevenlabs/client@0.14.0';
import { DRILL_PERSONA, MODULE_MAP } from '../data/personas.js';

// --- Agent Configuration ---
const AGENT_IDS = {
    mikeDrill: 'agent_8901knqjkwhaf5nremnpr37jvhsv', // Mike Vasu - Drill Persona
};

// --- State ---
let _conversation = null;
let _moduleId = null;
let _isEnding = false;
let _onModeChange = null;
let _onConnect = null;
let _onDisconnect = null;
let _onError = null;

/**
 * Start a voice drill session for a specific module.
 * Connects to ElevenLabs WebRTC and returns when connected.
 * 
 * @param {number} moduleId - 1–4
 * @param {Object} callbacks
 * @param {Function} callbacks.onModeChange - Called with 'speaking' or 'listening'
 * @param {Function} callbacks.onConnect - Called when WebRTC connects
 * @param {Function} callbacks.onDisconnect - Called when session ends
 * @param {Function} callbacks.onError - Called on error
 * @returns {Promise<void>}
 */
export async function startDrill(moduleId, callbacks = {}) {
    _moduleId = moduleId;
    _isEnding = false;
    _onModeChange = callbacks.onModeChange || null;
    _onConnect = callbacks.onConnect || null;
    _onDisconnect = callbacks.onDisconnect || null;
    _onError = callbacks.onError || null;

    const mod = MODULE_MAP[moduleId];
    console.log(`[drillEngine] Starting voice drill for Module ${moduleId}: ${mod.name}`);
    console.log(`[drillEngine] Sections: ${mod.sections.join(', ')}`);

    // Build the dynamic variables for this drill
    const drillPersona = DRILL_PERSONA;
    const leadContextString = buildLeadContext(drillPersona);
    const moduleSection = mod.name;
    const persona = `cooperative and realistic. You engage genuinely but don't carry the conversation. You are practicing the ${mod.name} section.`;

    try {
        // 1. Fetch Signed URL from Netlify backend
        const agentId = AGENT_IDS.mikeDrill;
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
                moduleSection,
                persona
            },
            onConnect: () => {
                console.log("[drillEngine] WebRTC connected");
                if (_onConnect) _onConnect();
            },
            onDisconnect: () => {
                console.log("[drillEngine] WebRTC disconnected");
                if (!_isEnding && _onDisconnect) _onDisconnect();
            },
            onError: (error) => {
                console.error("[drillEngine] WebRTC error:", error);
                if (_onError) _onError(error);
            },
            onModeChange: (mode) => {
                if (_onModeChange) _onModeChange(mode);
            }
        });

    } catch (err) {
        console.error("[drillEngine] Failed to start drill:", err);
        if (_onError) _onError(err);
        throw err;
    }
}

/**
 * End the voice drill session.
 * @returns {Promise<{ moduleId: number }>}
 */
export async function endDrill() {
    _isEnding = true;
    console.log(`[drillEngine] Ending voice drill for Module ${_moduleId}`);

    if (_conversation) {
        const conv = _conversation;
        _conversation = null;
        try {
            await conv.endSession();
        } catch (e) {
            console.log("[drillEngine] End session error (non-fatal):", e);
        }
    }

    return { moduleId: _moduleId };
}

/**
 * Check if a drill session is active.
 * @returns {boolean}
 */
export function isDrillActive() {
    return _conversation !== null && !_isEnding;
}

/**
 * Get the current module ID.
 * @returns {number|null}
 */
export function getCurrentModuleId() {
    return _moduleId;
}


// ---------------------------------------------------------------------------
// Helper: Build Lead Context String
// ---------------------------------------------------------------------------
function buildLeadContext(persona) {
    return `Your name is ${persona.name}. You are ${persona.age} years old. ${persona.occupation}. ` +
        `Your wife is ${persona.spouseName}. She is a ${persona.spouseOccupation}. ` +
        `Your kids are: ${persona.kids.map(k => `${k.name} (${k.age}, ${k.traits})`).join(', ')}. ` +
        `You live in ${persona.location}. ${persona.recreation}. ` +
        `Your monthly income is ${persona.income}. Your mortgage is ${persona.mortgage}.`;
}
