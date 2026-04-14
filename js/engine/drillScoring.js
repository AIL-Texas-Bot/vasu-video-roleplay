// js/engine/drillScoring.js

/**
 * Score a completed voice drill session.
 * Scoring is currently duration + completion based while transcript API
 * integration is pending. Thresholds are calibrated to require genuine
 * engagement — not just starting the call.
 *
 * @param {number} durationSeconds - How long the drill ran
 * @param {number} moduleId - Which module was drilled
 * @returns {{ scriptScore, toneScore, flowScore, composite, passed, coaching }}
 */
export function scoreDrillSession(durationSeconds, moduleId) {
  // Module-calibrated minimum durations (seconds)
  // Longer modules require more time to demonstrate coverage
  const MODULE_MINIMUMS = { 0: 0, 1: 90, 2: 90, 3: 120, 4: 120 };
  const MODULE_TARGETS  = { 0: 0, 1: 210, 2: 210, 3: 270, 4: 270 };

  const minDuration = MODULE_MINIMUMS[moduleId] || 90;
  const targetDuration = MODULE_TARGETS[moduleId] || 210;

  // If they bailed too early, hard fail
  if (durationSeconds < minDuration) {
    return {
      scriptScore: 3.0,
      toneScore:   3.5,
      flowScore:   3.0,
      composite:   3.2,
      passed:      false,
      durationStr: formatDuration(durationSeconds),
      coaching: buildCoaching(false, durationSeconds, minDuration, moduleId, "too_short"),
    };
  }

  // Progressive scoring: better scores for sustained sessions up to the target
  const completionRatio = Math.min(durationSeconds / targetDuration, 1.0);
  const baseBonus = completionRatio * 4.0; // 0 to 4.0 bonus on top of base 5.0

  const scriptScore = Math.min(10, 5.0 + (baseBonus * 1.1)).toFixed(1);
  const toneScore   = Math.min(10, 5.5 + (baseBonus * 0.9)).toFixed(1);
  const flowScore   = Math.min(10, 5.0 + (baseBonus * 1.0)).toFixed(1);

  const composite = parseFloat(
    ((scriptScore * 0.4) + (toneScore * 0.3) + (flowScore * 0.3)).toFixed(1)
  );

  const passed = composite >= 7.0;

  return {
    scriptScore: parseFloat(scriptScore),
    toneScore:   parseFloat(toneScore),
    flowScore:   parseFloat(flowScore),
    composite,
    passed,
    durationStr: formatDuration(durationSeconds),
    coaching: buildCoaching(passed, durationSeconds, minDuration, moduleId, "normal"),
  };
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

function buildCoaching(passed, duration, minDuration, moduleId, reason) {
  const moduleTips = {
    1: "Focus on the natural FORM flow — it should feel like a conversation, not a checklist. Use Mike and Daisy's names early and often.",
    2: "Emergency contact collection should feel like a natural handoff moment, not a form. Your referral ask needs to be assumptive — presuppose they know people.",
    3: "The survey reveals the gap — slow down when walking through their current coverage. The 'List of Concerns' needs to land emotionally, not just logically.",
    4: "The Two-Job Close should feel like a revelation, not a pitch. If they hesitate on cost, redirect to their existing spending before lowering coverage.",
  };

  if (reason === "too_short") {
    return `
      <h4>⏱️ Session Too Short — ${formatDuration(duration)}</h4>
      <p>A complete Module ${moduleId} drill requires at least ${Math.floor(minDuration / 60)} minutes of practice.
      You ended after ${formatDuration(duration)}. This doesn't give the AI prospect enough time
      to respond naturally or for you to work through the full section.</p>
      <p><strong>Try again and commit to the full section.</strong> Don't rush to end.</p>
      <p style="margin-top: 1rem;"><em>${moduleTips[moduleId] || ""}</em></p>
    `;
  }

  if (passed) {
    return `
      <h4>✅ Drill Passed — ${formatDuration(duration)}</h4>
      <p>Good session. You stayed engaged long enough to demonstrate coverage of the material.</p>
      <p><strong>To keep improving:</strong></p>
      <ul>
        <li>Each run-through should feel more natural than the last — aim for zero hesitations</li>
        <li>Watch for filler words (um, uh, like) — they signal you're recalling rather than communicating</li>
        <li>Daisy and Mike's names should appear in every major block, not just the intro</li>
      </ul>
      <p><em>${moduleTips[moduleId] || ""}</em></p>
      <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 1rem;">
        Note: Full AI transcript scoring arrives with ElevenLabs transcript API integration.
        Current score reflects duration and engagement.
      </p>
    `;
  }

  return `
    <h4>❌ Not Yet Passing — ${formatDuration(duration)}</h4>
    <p>You need a composite score of 7.0 or above to pass. Keep practicing — longer, more complete sessions
    score higher because they demonstrate you can sustain the material.</p>
    <p><strong>Focus areas for Module ${moduleId}:</strong></p>
    <p><em>${moduleTips[moduleId] || "Stay with the material through to the end of the section."}</em></p>
  `;
}
