// js/data/personas.js
// All drill modules currently share a single ElevenLabs agent.
// Behavior is differentiated via dynamic variables at session start.
// To use separate agents per module, replace the agentId values below.

const DEFAULT_DRILL_AGENT = "agent_8901knqjkwhaf5nremnpr37jvhsv";

export const MODULE_MAP = {
  0: {
    name: "Psychology of Buying",
    description: "Foundational theory: the 20-60-20 rule, the Openness Multiplier, and hard rules.",
    drillPersona: null, // Module 0 has no drill
    agentId: null,
  },
  1: {
    name: "The First 25%",
    description: "Intro, FORM, Why I'm Here, ChildSafe, Will Kit, AIL Plus",
    drillPersona: "Mike & Daisy Vasu — cooperative, first visit energy",
    agentId: DEFAULT_DRILL_AGENT,
  },
  2: {
    name: "The Trust Arc",
    description: "AD&D, Emergency Contacts, Referrals, Transition",
    drillPersona: "Mike & Daisy Vasu — slightly more settled, trust is building",
    agentId: DEFAULT_DRILL_AGENT,
  },
  3: {
    name: "The Middle of the Room",
    description: "Survey, Mandatory Letter, List of Concerns, Affordability",
    drillPersona: "Mike & Daisy Vasu — engaged but starting to think about cost",
    agentId: DEFAULT_DRILL_AGENT,
  },
  4: {
    name: "The Final 25%",
    description: "Benefits, Two-Job Close, Health Qs, Solidification",
    drillPersona: "Mike & Daisy Vasu — decision mode, final objections possible",
    agentId: DEFAULT_DRILL_AGENT,
  },
};
