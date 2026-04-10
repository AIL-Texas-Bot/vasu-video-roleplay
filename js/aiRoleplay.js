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
