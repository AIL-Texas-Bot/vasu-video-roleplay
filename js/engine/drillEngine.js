// js/engine/drillEngine.js
import { Conversation } from "https://esm.sh/@elevenlabs/client@0.14.0";
import { MODULE_MAP } from "../data/personas.js";

let _conversation = null;
let _isActive = false;
let _isEnding = false;
let _callbacks = null;

export async function startDrill(moduleId, callbacks) {
  _callbacks = callbacks;
  _isEnding = false;
  _isActive = false;

  const modInfo = MODULE_MAP[moduleId];
  if (!modInfo || !modInfo.agentId) {
    throw new Error(`No agent configured for module ${moduleId}`);
  }

  console.log(`[drillEngine] Starting drill for Module ${moduleId}: ${modInfo.name}`);

  // Fetch signed URL from Netlify proxy
  const response = await fetch(`/.netlify/functions/agent?agentId=${modInfo.agentId}`);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error("Backend auth failed: " + errorText);
  }

  const data = await response.json();
  if (!data.signedUrl) throw new Error("No signed URL received.");

  const leadContext = `You are Mike Vasu. You are a ${moduleId <= 2 ? "warm and cooperative" : "engaged but thinking about cost"} prospect. Your wife Daisy is present. You have two kids. You work as a warehouse supervisor. This is a roleplay training session. The agent is practicing Module ${moduleId}: ${modInfo.name}. Stay in character as a genuine prospect. ${modInfo.drillPersona || ""}`;

  _conversation = await Conversation.startSession({
    signedUrl: data.signedUrl,
    dynamicVariables: {
      leadContextString: leadContext,
      persona: modInfo.drillPersona || "Cooperative",
      leadType: "Drill Session",
    },
    onConnect: () => {
      console.log("[drillEngine] Connected");
      _isActive = true;
      callbacks.onConnect?.();
    },
    onDisconnect: () => {
      console.log("[drillEngine] Disconnected");
      _isActive = false;
      if (!_isEnding) callbacks.onDisconnect?.();
    },
    onError: (error) => {
      console.error("[drillEngine] Error:", error);
      _isActive = false;
      callbacks.onError?.(error);
    },
    onModeChange: (mode) => {
      callbacks.onModeChange?.(mode);
    },
  });
}

export async function endDrill() {
  if (!_conversation || _isEnding) return;
  _isEnding = true;
  _isActive = false;
  const conv = _conversation;
  _conversation = null;
  try {
    await conv.endSession();
  } catch (e) {
    console.log("[drillEngine] End session (non-fatal):", e);
  }
}

export function isDrillActive() {
  return _isActive;
}
