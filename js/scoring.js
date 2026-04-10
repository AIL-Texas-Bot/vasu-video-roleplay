// js/scoring.js

export function updateSelfScoreTotal() {
    const form = document.getElementById('self-score-form');
    const totalEl = document.getElementById('self-score-total');
    let total = 0;
    let allFilled = true;

    // Verbatim Blocks (7)
    for (let i = 1; i <= 7; i++) {
        const val = form.elements[`block${i}`].value;
        if (val) {
            total += parseInt(val, 10);
        } else {
            allFilled = false;
        }
    }

    // Visual Stars (6)
    for (let i = 1; i <= 6; i++) {
        const selected = form.querySelector(`input[name="vis${i}"]:checked`);
        if (selected) {
            total += parseInt(selected.value, 10);
        } else {
            allFilled = false;
        }
    }

    totalEl.textContent = total;
    
    // Enable submit if all elements have values
    document.getElementById('submit-self-score').disabled = !allFilled;
    
    return total;
}

export function getSelfScoreData() {
    const form = document.getElementById('self-score-form');
    const data = {
        verbatim: {},
        visual: {},
        total: 0
    };

    for (let i = 1; i <= 7; i++) {
        data.verbatim[`block${i}`] = parseInt(form.elements[`block${i}`].value, 10);
        data.total += data.verbatim[`block${i}`];
    }

    for (let i = 1; i <= 6; i++) {
        const selected = form.querySelector(`input[name="vis${i}"]:checked`);
        data.visual[`vis${i}`] = parseInt(selected.value, 10);
        data.total += data.visual[`vis${i}`];
    }

    return data;
}

// Mock AI Evaluation function
export async function simulateAIEvaluation(selfScoreData, level) {
    // Simulate network delay (e.g. Gemini processing the video)
    await new Promise(r => setTimeout(r, 4000));
    
    // Create a realistic AI score based on self score but adding some variance
    // To show "coaching", we'll lower their visual score slightly, and randomly drop a block
    
    const aiData = {
        verbatim: { ...selfScoreData.verbatim },
        visual: { ...selfScoreData.visual },
        total: 0,
        coaching: "You're making progress, but there are a few areas we need to tighten up."
    };
    
    // Inject some flaws for the AI to "catch"
    // E.g. knock some points off Block 4 (ADD Certificate) or Referral
    if (aiData.verbatim.block4 > 5) {
        aiData.verbatim.block4 = aiData.verbatim.block4 - 3; // "Missed the word 'if'"
    }
    if (aiData.verbatim.block6 > 8) {
        aiData.verbatim.block6 = aiData.verbatim.block6 - 4; // "Forgot to make it assumptive"
    }

    // Lower visual trust by 1 star
    if (aiData.visual.vis6 > 2) {
        aiData.visual.vis6 -= 1;
    }

    // Recalculate AI Total
    for (let key in aiData.verbatim) aiData.total += Math.max(0, aiData.verbatim[key]);
    for (let key in aiData.visual) aiData.total += Math.max(0, aiData.visual[key]);

    const passed = aiData.total >= 70;
    
    if (passed) {
        aiData.coaching = `<strong>Great work!</strong> Level ${Math.min(3, level+1)} is now unlocked! Your tone was excellent and you stuck to the structure. <br><br><strong>Here's What to Add Next Time:</strong> In Block 6, make sure you memorize the exact phrase: <em>"Make sure you give them a heads up that I'll be calling."</em>`;
    } else {
        aiData.coaching = `<strong>Keep it up!</strong> You're missing a few key verbatim phrases that will cost you the closing.<br><br><strong>Focus on these blocks:</strong><br>- Block 4 (ADD Certificate): Emphasize "his paycheck would die with him".<br>- Block 6 (Referrals): It needs to be more assumptive.`;
    }

    return aiData;
}
