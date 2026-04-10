// js/engine/drillScoring.js
// =============================================================================
// DRILL SCORING — Composite Score for Module Drills
// =============================================================================
// Drill mode scoring (V2 Spec Section 8.1):
//   Script Mastery: 40% weight (0–10 scale)
//   Tone:           30% weight (0–10 scale)
//   Flow:           30% weight (0–10 scale)
//   Composite:      Weighted average (7.0+ to pass)
//
// In drill mode, only the VERBATIM_FLOOR hard rule applies.
// No B/R/O variable trace is shown.
//
// INTEGRATION POINT: In production, Claude evaluates the transcript and
// returns these three scores. This module accepts those scores, applies
// hard rules, computes composite, and generates coaching text.
// =============================================================================

import { getRulesForMode } from './hardRules.js';
import { MODULE_MAP } from '../data/personas.js';

/**
 * @typedef {Object} DrillResult
 * @property {number}  scriptMastery - 0–10
 * @property {number}  tone          - 0–10
 * @property {number}  flow          - 0–10
 * @property {number}  composite     - Weighted average (0–10)
 * @property {boolean} passed        - composite >= 7.0
 * @property {string}  coaching      - Text-based feedback
 * @property {Array}   violations    - Hard rule violations detected
 */

/**
 * Score a completed drill.
 *
 * @param {Object} params
 * @param {number} params.moduleId       - 1–4
 * @param {Array}  params.transcript     - Conversation messages array
 * @param {Object} [params.aiScores]     - Scores from Claude evaluation (when live)
 * @returns {Promise<DrillResult>}
 */
export async function scoreDrill({ moduleId, transcript, aiScores }) {
    const mod = MODULE_MAP[moduleId];

    // TODO: AI INTEGRATION — when Claude is live, aiScores will contain
    // real evaluations. For now, generate mock scores.
    let scores = aiScores || await _mockEvaluate(moduleId, transcript);

    // Apply hard rules
    const violations = [];
    const drillRules = getRulesForMode('drill');

    // Check VERBATIM_FLOOR rule
    const verbatimFloor = drillRules.find(r => r.id === 'verbatim_floor');
    if (verbatimFloor && scores.scriptMastery > 4) {
        // In production, Claude tells us if key verbatim was missed.
        // For the stub, we skip enforcement.
        // violations.push({ rule: verbatimFloor, applied: true });
        // scores.scriptMastery = Math.min(scores.scriptMastery, 4);
    }

    // Compute weighted composite
    const composite = parseFloat(
        (scores.scriptMastery * 0.4 + scores.tone * 0.3 + scores.flow * 0.3).toFixed(1)
    );

    const passed = composite >= 7.0;

    // Generate coaching
    const coaching = buildCoaching(scores, composite, passed, mod, violations);

    console.log(`[drillScoring] Module ${moduleId} | Script: ${scores.scriptMastery} | Tone: ${scores.tone} | Flow: ${scores.flow} | Composite: ${composite} | Passed: ${passed}`);

    return {
        scriptMastery: scores.scriptMastery,
        tone: scores.tone,
        flow: scores.flow,
        composite,
        passed,
        coaching,
        violations
    };
}

// ---------------------------------------------------------------------------
// Coaching Feedback
// ---------------------------------------------------------------------------

function buildCoaching(scores, composite, passed, mod, violations) {
    let text = '';

    if (passed) {
        text += `<strong>Module ${mod ? 'drill' : ''} passed!</strong> Composite score: <strong>${composite}/10</strong><br><br>`;
    } else {
        text += `<strong>Not yet passing.</strong> Composite score: <strong>${composite}/10</strong> (need 7.0+)<br><br>`;
    }

    // Script feedback
    if (scores.scriptMastery >= 8) {
        text += `<strong>Script Mastery (${scores.scriptMastery}/10):</strong> Excellent verbatim delivery. You know the words.<br>`;
    } else if (scores.scriptMastery >= 6) {
        text += `<strong>Script Mastery (${scores.scriptMastery}/10):</strong> Good overall, but you're paraphrasing in spots. The exact wording matters — especially the ChildSafe stat and the closing language.<br>`;
    } else {
        text += `<strong>Script Mastery (${scores.scriptMastery}/10):</strong> Significant verbatim gaps. Review the script for this module section and practice the exact phrasing before your next attempt.<br>`;
    }

    // Tone feedback
    if (scores.tone >= 8) {
        text += `<strong>Tone (${scores.tone}/10):</strong> Warm, empathetic, professional. Keep this up.<br>`;
    } else if (scores.tone >= 6) {
        text += `<strong>Tone (${scores.tone}/10):</strong> Decent but could be more natural. You sounded scripted in some parts — own the words so they come out like conversation, not recitation.<br>`;
    } else {
        text += `<strong>Tone (${scores.tone}/10):</strong> Needs work. Focus on sounding like a trusted advisor, not a salesperson. Slow down, breathe, make eye contact.<br>`;
    }

    // Flow feedback
    if (scores.flow >= 8) {
        text += `<strong>Flow (${scores.flow}/10):</strong> Smooth transitions, natural pacing. You bridged between sections well.<br>`;
    } else if (scores.flow >= 6) {
        text += `<strong>Flow (${scores.flow}/10):</strong> Some awkward transitions. Practice bridging from ${mod?.sections?.[0] || 'one section'} to ${mod?.sections?.[1] || 'the next'} more naturally.<br>`;
    } else {
        text += `<strong>Flow (${scores.flow}/10):</strong> Too much dead air or abrupt jumps. The presentation should feel like one continuous conversation, not separate blocks.<br>`;
    }

    // Violations
    if (violations.length > 0) {
        text += `<br><strong>⚠️ Hard Rule Violations:</strong><br>`;
        violations.forEach(v => {
            text += `- ${v.rule.name}: ${v.rule.result}<br>`;
        });
    }

    return text;
}

// ---------------------------------------------------------------------------
// STUB — Mock Evaluation (delete when Claude is live)
// ---------------------------------------------------------------------------

async function _mockEvaluate(moduleId, transcript) {
    await new Promise(r => setTimeout(r, 2000));

    // Base scores slightly randomized
    const base = 6.5 + Math.random() * 2.5; // 6.5 – 9.0
    return {
        scriptMastery: parseFloat(Math.min(10, base + (Math.random() - 0.5)).toFixed(1)),
        tone:          parseFloat(Math.min(10, base + (Math.random() - 0.3)).toFixed(1)),
        flow:          parseFloat(Math.min(10, base + (Math.random() - 0.4)).toFixed(1)),
    };
}
