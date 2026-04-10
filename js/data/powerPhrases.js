// js/data/powerPhrases.js
// =============================================================================
// POWER PHRASES — Categorized for AI Evaluator
// =============================================================================
// Source: VASU_Verified_Rebuttal_Library_and_Corrections.docx, Section 4
// In Scenario Mode: deployment = BONUS (8+ level). In Drill Mode: not evaluated.
// =============================================================================

export const POWER_PHRASES = {
    rapportTrust: {
        category: 'Rapport & Trust Builders',
        bestDeployed: 'Gates 1-2 (Introduction, FORM Rapport)',
        phrases: [
            {
                text: "Joe and Mary, I've walked into your home as a stranger. Whether you participate in additional plans or not, I'm walking out a friend.",
                mechanism: 'Threat neutralizer. Tells System 1 this person is safe regardless of outcome.',
            },
            {
                text: "If you give me 1% of your confidence, I'll earn the other 99%.",
                mechanism: 'Humility play. Lowers guard by asking for almost nothing.',
            },
            {
                text: "As I said before, if I can't help you, I'm sure not going to hurt you.",
                mechanism: 'Safety reassurance. Reduces perceived risk of engagement.',
            },
        ],
    },

    mortalitySalience: {
        category: 'Mortality Salience & Urgency Triggers',
        bestDeployed: 'Gates 7 (AD&D), 15-17 (Benefits, Two-Job Close), Objection Handling',
        phrases: [
            {
                text: "Only two really bad things happen to us in life that we can't control. Either we die too soon or we live too long.",
                mechanism: 'Mortality salience activation. Sets the protection frame.',
            },
            {
                text: "Now, Bill, if you were taken out prematurely, I know you would not object to having some extra money for Mary and the children, would you?",
                mechanism: 'Tie-down using family names from FORM. Requires rapport data.',
            },
            {
                text: "Every seventeen minutes someone buys life insurance who will not live to pay the second premium.",
                mechanism: 'Urgency through specificity. Statistical anchor.',
            },
            {
                text: "There's a 1 in 1,685 chance you'll file a claim on car insurance and 1 in 2,766 on homeowners. There's a 100% chance you'll use this program.",
                mechanism: 'Comparison reframe. Makes existing insurance spending look irrational.',
            },
        ],
    },

    reframeClose: {
        category: 'Reframe & Close Weapons',
        bestDeployed: 'Objection handling, Two-Job Close, Solidification',
        phrases: [
            {
                text: "You don't buy this program because you're going to die. You buy this program because someone else has to go on living.",
                mechanism: 'Complete redirection of who the decision is about. Kin care activation.',
            },
            {
                text: "If every wife knew what every widow knows, every husband would have more life insurance.",
                mechanism: 'Loss aversion through social proof. Specific and visual.',
            },
            {
                text: "You say 'I don't need it.' With all respect, I ask you, could you change the 'I' to 'we' and still make that statement?",
                mechanism: 'Socratic reframe. Forces the prospect to redefine the decision as collective.',
            },
            {
                text: "There is a cost of doing something and a cost of doing nothing...but the cost of doing nothing is always greater than the cost of doing something.",
                mechanism: 'Universal objection neutralizer. Works on all three major objections.',
            },
            {
                text: "It's better to have it and not need it, than need it and not have it.",
                mechanism: 'Classic loss aversion reframe. Simple, memorable, effective.',
            },
            {
                text: "The only regret you'll have about this in years ahead is simply that you don't have more.",
                mechanism: 'Future pacing. Plants the seed of regret for NOT buying more.',
            },
            {
                text: "The future belongs to those who prepare for today.",
                mechanism: 'Identity affirmation. Positions the prospect as someone who prepares.',
            },
            {
                text: "You can choose to be concerned about this today OR be forced to be concerned in the future.",
                mechanism: 'Autonomy + urgency. Action today = choice. Inaction = forced outcome.',
            },
        ],
    },

    contextSpecific: {
        category: 'Context-Specific Phrases',
        bestDeployed: 'Varies by context',
        phrases: [
            {
                text: "What we really have here is the union plan for the union man...and his family.",
                mechanism: 'Identity mirroring for union members. Belonging trigger.',
                context: 'Union members only',
            },
            {
                text: "This is a two-part program. The first part protects your kids when something happens to them, and the second part protects your kids when something happens to you.",
                mechanism: 'ChildSafe framing. Doubles the emotional weight of the benefit.',
                context: 'ChildSafe Kit presentations',
            },
            {
                text: "INCOME: Most members feel they're not going to miss $1 a day, but if they die their family will sure miss their income.",
                mechanism: 'Income replacement reframe. Minimizes cost while maximizing consequence.',
                context: 'Affordability discussions',
            },
            {
                text: "FUNERAL: Most members feel it is a lot easier coming up with a few dollars a week now versus having to come up with thousands of dollars later.",
                mechanism: 'Final expense reframe. Present small cost vs future catastrophic cost.',
                context: 'Final expense / funeral discussions',
            },
            {
                text: "Most people I see want their wife and kids to be able to live in the same home, have the same friends, and be able to go to the same schools whether they live or die.",
                mechanism: 'Continuity framing. Activates kin care + stability drive simultaneously.',
                context: 'Benefits presentation / closing',
            },
        ],
    },

    holidayVariant: {
        category: 'Holiday Affordability (Seasonal)',
        bestDeployed: 'During holiday season when affordability is heightened',
        phrases: [
            {
                text: "Now I know that it's Christmas time and there are gifts to be bought and it seems always funds are short this time of year. But Joe this is probably the best present you could get your loved ones. I am sure if you wrapped the policy up and put it under the tree, you won't get all the hugs and kisses the toys will get you. But really...do they even remember what you got them last year...I bet not. This is the most unselfish gift, the most valuable you can give them...it is something that will not get you all the hoopla, but as a parent sometimes we have to do what's best, not what's popular. Like I said, the wrapped gifts they won't remember, with this policy, if something happens, they'll never forget.",
                mechanism: 'Holiday reframe. Transforms insurance from expense to the ultimate gift.',
                context: 'Holiday season (November-December)',
            },
        ],
    },
};

/**
 * Get all phrases flattened into a single array.
 * @returns {Array<{text: string, mechanism: string, category: string}>}
 */
export function getAllPhrases() {
    const all = [];
    for (const [key, section] of Object.entries(POWER_PHRASES)) {
        for (const phrase of section.phrases) {
            all.push({
                ...phrase,
                category: section.category,
                bestDeployed: section.bestDeployed,
            });
        }
    }
    return all;
}

/**
 * Get phrases by category key.
 * @param {'rapportTrust'|'mortalitySalience'|'reframeClose'|'contextSpecific'|'holidayVariant'} key
 * @returns {Object|null}
 */
export function getPhrasesByCategory(key) {
    return POWER_PHRASES[key] || null;
}
