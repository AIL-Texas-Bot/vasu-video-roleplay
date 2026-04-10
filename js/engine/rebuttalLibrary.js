// js/engine/rebuttalLibrary.js
// =============================================================================
// REBUTTAL LIBRARY — Structured State Machine from V2 Part Three
// =============================================================================
// Every rebuttal is verified verbatim against the VASU Organization Playbook.
// The Claude engine receives this tree as context so it knows which layer
// the agent should be delivering at any point in the conversation.
//
// IMPORTANT: These are AGENT rebuttals (what the agent should say to overcome
// objections), not prospect lines. Claude plays the prospect and evaluates
// whether the agent delivered the correct rebuttal for the situation.
// =============================================================================

export const REBUTTAL_LIBRARY = {

    // -----------------------------------------------------------------------
    // "THINK ABOUT IT" — 6-Layer Multi-Response
    // -----------------------------------------------------------------------
    think_about_it: {
        name: '"Think About It"',
        layers: [
            {
                id: 'main',
                trigger: 'First "think about it" or "let me sleep on it"',
                verbatim: `No problem...I understand where you're at. The only thing is though, like I said before; they wanted us to do this on an enrollment basis…like the letter said. They figured they could do it this way because they already checked everything out and approved it for the members. You know, the Company is rated at the top of the entire industry...and over 20,000 other unions, credit unions, and associations have approved this as well. The insurance benefits have been checked and rechecked and these are the ones you're entitled to and eligible for. I mean you do what you want, but the main thing is getting in on the benefits...BUT KEEPING IT COMFORTABLE! Remember it's member owned--so, if it ever becomes uncomfortable for you down the road, you could always change it later...does that make sense? Your program is setup right around one hour's wage per week...it's $__/week or $__/month and has inflation protection built in; is that comfortable for you, or did want to adjust it a little bit?`,
                evaluatorNote: 'Full enrollment-basis rebuttal with comfort close.'
            },
            {
                id: 'alternate',
                trigger: 'Still hesitant after main response',
                verbatim: `I can understand that…a lot of members feel that way. But we try to explain, as I mentioned before, that we are only supposed to see each member once each enrollment; and our enrollments run about three or four years. Now, I know how much you like this program and how much your family needs it so I wouldn't want to take anything away from you. I'm sure you didn't mind the fact that if anything happens to you, Mary and the kids will get an extra $370,000. If this was offered to you free, I'm sure you would jump at it. So really, it's a matter of whether $__/week is actually comfortable for you...`,
                evaluatorNote: 'Enrollment cycle scarcity + family need pivot.'
            },
            {
                id: 'persistent',
                trigger: 'Third "think about it" attempt',
                verbatim: `Just for the record, do you feel that if something did happen that this program would be helpful for the family? Well, you know they have me running like crazy…and people are already calling from all over wanting to get involved and we can't seem to get out to them. And you know, as I said, the program is member owned, so once you're enrolled this is yours…you can do what you want with it. So if $__/week is comfortable for you right now…go with it…it's yours, you could always change it later. Make sense?`,
                evaluatorNote: 'Ownership + flexibility close.'
            },
            {
                id: 'spouse_question',
                trigger: 'Spouse asks "What do you think?"',
                verbatim: `Well, you must be the one who handles the budget…remember the main thing is getting in on the insurance benefits but keep it comfortable. Most members are enrolling at $__/week, is that comfortable or would you rather start with less?`,
                evaluatorNote: 'Redirect to budget holder with social proof.'
            },
            {
                id: 'hesitation',
                trigger: 'Long hesitation / silence',
                verbatim: `Just because you are hesitating so long, I don't think it's a good idea you do it at this level. Again, the important thing is getting in on the benefits but keeping it comfortable. So let's do this…we will keep most of the benefits intact since you really need them, we'll just adjust the amounts a bit and that will bring it down to $__/week…does that make better sense right now?`,
                evaluatorNote: 'Proactive down-adjust (NOT a down-close — benefits preserved).'
            },
            {
                id: 'walkout',
                trigger: 'Final attempt — no movement',
                verbatim: `Folks, I need to make a couple of calls before I jump off this Zoom call with you. Why don't you take a minute and talk about what you want to do privately and I'll be back in a minute. Go ahead and mute your microphone and turn off your camera, and once you've discussed what makes the most sense, go ahead and turn it back on and I'll wrap up what I'm doing and take care of you guys.`,
                evaluatorNote: 'Walk-out close — give them private space to decide.'
            }
        ]
    },

    // -----------------------------------------------------------------------
    // AFFORDABILITY — Full Narrative Arc (4-Part Structure)
    // -----------------------------------------------------------------------
    affordability: {
        name: 'Affordability Concern',
        layers: [
            {
                id: 'main',
                trigger: '"We can\'t afford it" / "It\'s too expensive"',
                verbatim: `I can understand that. It's difficult nowadays to make ends meet. Every time it seems we're just about to get caught up, another bill comes up to put us back in the hole. But when you think about it, over the years, when anything ever did come up, you've been able to make whatever adjustments were necessary to keep food on the table and heat in the winter time for your family. A lot of times our families can take us for granted. But you get up everyday, go to work, and bring the money home to take care of things and make ends meet. The only thing that could ever prevent this from happening is if all of a sudden you aren't here anymore. All of a sudden that income that everyone took for granted is cut off forever. And that's an adjustment that you won't be here to make, and your family couldn't possibly make without you. Sure this is another adjustment to make, but just treat it as if your taxes went up a bit. You're here and you can make it as you always have to prevent your family from being faced with an adjustment they couldn't possibly make without you. Your program is setup right around one hour's wage per week...it's $__/week or $__/month and has inflation protection built in; is that comfortable for you, or did you want to adjust it a little bit?`,
                evaluatorNote: 'Four-part structure: (1) Validate the struggle, (2) Honor track record, (3) Pivot to mortality truth, (4) Comfort/adjustment close. Score all four parts.'
            }
        ]
    },

    // -----------------------------------------------------------------------
    // "I HAVE ENOUGH INSURANCE" — Income Math Socratic Method
    // -----------------------------------------------------------------------
    i_have_enough: {
        name: '"I Have Enough Insurance"',
        layers: [
            {
                id: 'main',
                trigger: '"I already have enough insurance"',
                verbatim: `I can understand that; if you had $75,000 or $100,000 of insurance that would seem like a lot of money. In fact, if we were to stack that much money on this table I don't know how high that would be. But when you talk about your income, something we just take for granted, being gone forever, all of a sudden it doesn't seem like that much. For example, your income right now is about $40,000 a year and you've been earning that for about the last 5 years. Now that's about $200,000. How much of that do you have left? You see if something happened to you 5 years ago, your family right now would be faced with — what do we sell first or what government line do we stand in? You see it's very difficult to have enough insurance. Your family always needs more but you can only do what you can do. So it's a matter of comfortability. Your program is setup right around one hour's wage per week...it's $__/week or $__/month and has inflation protection built in; is that comfortable for you, or did want to adjust it a little bit?`,
                evaluatorNote: 'Requires personalized income data from Member Survey. Agent who rushed the survey cannot deliver this. The "how much of that do you have left?" is Socratic — prospect\'s own answer is the closing argument.'
            }
        ]
    },

    // -----------------------------------------------------------------------
    // REFERRAL RESISTANCE — 2-Layer Sponsorship Reframe
    // -----------------------------------------------------------------------
    referral_resistance: {
        name: 'Referral Resistance',
        layers: [
            {
                id: 'layer1',
                trigger: '"I\'m not comfortable giving out information"',
                verbatim: `I can understand how you feel…as a matter of fact a lot of members have felt that way. It's difficult to know which companies you can trust and which you can't. But, let me ask you, do you think 20,000 groups would choose one insurance company over all of the others to advise their members if they didn't trust that company? Of course not! You received a letter and when you received that letter you returned a card. The people you sponsor into the program will receive a phone call instead of a letter, and they can choose if this is right for them. Let's give them the option to decide if it's something they want for their family…if they're not interested that's OK! But what I have found is that the members that are sponsored into the program love the program even more because they normally wouldn't be able to get it. Now…you said you had a brother? Let's start with him…`,
                evaluatorNote: 'Trust-based sponsorship reframe. NOT guilt-based. The Gemini V1 version was guilt-based and was REPLACED with this.'
            },
            {
                id: 'layer2',
                trigger: 'Still not comfortable after layer 1',
                verbatim: `OK Joe…I get that you're unsure about sponsoring these people into the program. Let's do this…let's at least get them sponsored in…the sponsorship is tied to my visit with you…and I'll call you first before I call them. You'll just give them a heads up that I'll be calling, and if any of them don't want to be bothered--I won't contact them…no questions asked. Let's at least give them the chance to decide for themselves...starting with your brother…you said his name was?…`,
                evaluatorNote: 'Two-step safety net: (1) I\'ll call you first, (2) anyone who says no gets dropped. Closes by returning to assumptive referral ask.'
            }
        ]
    }
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Get all rebuttal names for display. */
export function getRebuttalNames() {
    return Object.entries(REBUTTAL_LIBRARY).map(([key, val]) => ({
        key,
        name: val.name,
        layerCount: val.layers.length
    }));
}

/** Get a specific rebuttal's layer by ID. */
export function getRebuttalLayer(rebuttalKey, layerId) {
    const rebuttal = REBUTTAL_LIBRARY[rebuttalKey];
    if (!rebuttal) return null;
    return rebuttal.layers.find(l => l.id === layerId) || null;
}

/**
 * Build a rebuttal context string for the Claude engine.
 * Injected into the system prompt so Claude knows what the agent should be saying.
 */
export function buildRebuttalContext() {
    let ctx = 'REBUTTAL REFERENCE (what the agent should say for each objection):\n\n';
    for (const [key, rebuttal] of Object.entries(REBUTTAL_LIBRARY)) {
        ctx += `=== ${rebuttal.name} ===\n`;
        rebuttal.layers.forEach((layer, i) => {
            ctx += `  Layer ${i + 1} (${layer.id}): Trigger: ${layer.trigger}\n`;
            ctx += `  Verbatim: "${layer.verbatim.substring(0, 120)}..."\n`;
            ctx += `  Note: ${layer.evaluatorNote}\n\n`;
        });
    }
    return ctx;
}
