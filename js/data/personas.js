// js/data/personas.js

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
    agentId: process?.env?.VASU_DRILL_AGENT_M1 || "agent_8901knqjkwhaf5nremnpr37jvhsv",
  },
  2: {
    name: "The Trust Arc",
    description: "AD&D, Emergency Contacts, Referrals, Transition",
    drillPersona: "Mike & Daisy Vasu — slightly more settled, trust is building",
    agentId: process?.env?.VASU_DRILL_AGENT_M2 || "agent_8901knqjkwhaf5nremnpr37jvhsv",
  },
  3: {
    name: "The Middle of the Room",
    description: "Survey, Mandatory Letter, List of Concerns, Affordability",
    drillPersona: "Mike & Daisy Vasu — engaged but starting to think about cost",
    agentId: process?.env?.VASU_DRILL_AGENT_M3 || "agent_8901knqjkwhaf5nremnpr37jvhsv",
  },
  4: {
    name: "The Final 25%",
    description: "Benefits, Two-Job Close, Health Qs, Solidification",
    drillPersona: "Mike & Daisy Vasu — decision mode, final objections possible",
    agentId: process?.env?.VASU_DRILL_AGENT_M4 || "agent_8901knqjkwhaf5nremnpr37jvhsv",
  },
};
