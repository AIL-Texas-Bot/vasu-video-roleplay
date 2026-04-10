// js/data/rebuttals.js
// =============================================================================
// REBUTTAL LIBRARY — Verified Verbatim from Playbook
// =============================================================================
// Source: VASU_Verified_Rebuttal_Library_and_Corrections.docx
// Source: VASU_Phone_Rebuttal_Engine.docx
// =============================================================================

// ---------------------------------------------------------------------------
// THE BIG 3 IN-HOME REBUTTALS (Verified Verbatim)
// ---------------------------------------------------------------------------

export const IN_HOME_REBUTTALS = {
    affordability: {
        id: 'affordability',
        name: 'The Affordability Rebuttal',
        trigger: 'Client says "I can\'t afford this" or shows financial hesitation.',
        structure: ['Validate', 'Honor', 'Pivot (Mortality Salience)', 'Reframe + Close'],
        verbatim: `I can understand that. It's difficult nowadays to make ends meet. Every time it seems we're just about to get caught up, another bill comes up to put us back in the hole. But when you think about it, over the years, when anything ever did come up, you've been able to make whatever adjustments were necessary to keep food on the table and heat in the winter time for your family. A lot of times our families can take us for granted. But you get up everyday, go to work, and brings the money home to take care of things and make ends meet. The only thing that could ever prevent this from happening is if all of a sudden you aren't here anymore. All of a sudden that income that everyone took for granted is cut off forever. And that's an adjustment that you won't be here to make, and your family couldn't possibly make without you. Sure this is another adjustment to make, but just treat it as if your taxes went up a bit. You're here and you can make it as you always have to prevent your family from being faced with an adjustment they couldn't possibly make without you. Your program is setup right around one hour's wage per week...it's [$/week] or [$/month] and has inflation protection built in; is that comfortable for you, or did you want to adjust it a little bit?`,
        keyWord: '"Adjustment" — used throughout as a double-duty word. Adjustments the prospect CAN make vs. the one their family CAN\'T.',
        hardRule: 'If the agent drops the price or offers a smaller plan BEFORE delivering this rebuttal, the AI triggers an AUTOMATIC NO. The rebuttal must come first.',
    },

    enoughInsurance: {
        id: 'enoughInsurance',
        name: 'The "I Have Enough Insurance" Rebuttal',
        trigger: 'Client says "I already have insurance" or "I have enough coverage."',
        structure: ['Validate', 'Reframe (Income Math)', 'Truth (Loss Aversion)', 'Comfort Close'],
        verbatim: `I can understand that; if you had $75,000 or $100,000 of insurance that would seem like a lot of money. In fact, if we were to stack that much money on this table I don't know how high that would be. But when you talk about your income, something we just take for granted, being gone forever, all of a sudden it doesn't seem like that much. For example, your income right now is about $40,000 a year and you've been earning that for about the last 5 years. Now that's about $200,000. How much of that do you have left? You see if something happened to you 5 years ago, your family right now would be faced with - what do we sell first or what government line do we stand in? You see it's very difficult to have enough insurance. Your family always needs more but you can only do what you can do. So it's a matter of comfortability. Your program is setup right around one hour's wage per week...it's [$/week] or [$/month] and has inflation protection built in; is that comfortable for you, or did want to adjust it a little bit?`,
        note: 'This rebuttal REQUIRES data from the Member Survey (income, years worked). An agent who rushed through the survey cannot personalize this rebuttal.',
    },

    thinkAboutIt: {
        id: 'thinkAboutIt',
        name: 'The "Think About It" Rebuttal (Multi-Layer)',
        trigger: 'Client says "I need to think about it" or "Let me sleep on it."',
        layers: [
            {
                name: 'Layer 1 — Main Response (Enrollment Basis)',
                verbatim: `No problem...I understand where you're at. The only thing is though, like I said before; they wanted us to do this on an enrollment basis...like the letter said. They figured they could do it this way because they already checked everything out and approved it for the members. You know, the Company is rated at the top of the entire industry, 100% union and over 20,000 other unions, credit unions, and associations have approved this as well. The insurance benefits have been checked and rechecked and these are the ones your entitled to and eligible for. I mean you do what you want, but the main thing is getting in on the benefits...BUT KEEPING IT COMFORTABLE! Remember it's member owned--so, if it ever becomes uncomfortable for you down the road, you could always change it later...does that make sense? Your program is setup right around one hour's wage per week...it's [$/week] or [$/month] and has inflation protection built in; is that comfortable for you, or did want to adjust it a little bit?`,
            },
            {
                name: 'Layer 2 — Alternate Response (Enrollment Window)',
                verbatim: `I can understand that... a lot of members feel that way. But we try to explain, as I mentioned before, that we are only supposed to see each member once each enrollment; and our enrollments run about three or four years. Now, I know how much you like this program and how much your family needs it so I wouldn't want to take anything away from you. I'm sure you didn't mind the fact that if anything happens to you, Mary and the kids will get an extra $370,000. If this was offered to you free, I'm sure you would jump at it. So really, it's a matter of whether [$/week] is actually comfortable for you. Your program is setup right around one hour's wage per week...it's [$/week] or [$/month] and has inflation protection built in; is that comfortable for you, or did want to adjust it a little bit?`,
            },
            {
                name: 'Layer 3 — Still Want to Think About It',
                verbatim: `Just for the record, do you feel that if something did happen that this program would be helpful for the family? Well, you know they have me running like crazy, like I told you...and people are already calling from all over wanting to get involved and we can't seem to get out to them. And you know, as I said, the program is member owned, so once you're enrolled this is yours...you can do what you want with it. So if [$/week] is comfortable for you right now...go with it...it's yours, you could always change it later. Make sense?`,
            },
            {
                name: 'Layer 4 — Spouse Says "What Do You Think?"',
                verbatim: `Well, you must be the one who handles the budget....remember the main thing is getting in on the insurance benefits but keep it comfortable. Most members are enrolling at [$/week] is that comfortable or would you rather start with less?`,
            },
            {
                name: 'Layer 5 — Long Hesitation (Proactive Down-Close)',
                verbatim: `Just because you are hesitating so long, I don't think it's a good idea you do it at this level. Again, the important thing is getting in on the benefits but keeping it comfortable. So let's do this...we will keep most of the benefits in tact since you really need them, we'll just adjust the amounts a bit and that will bring it down to [$/week]...does that make better sense right now?`,
            },
            {
                name: 'Layer 6 — Walk Out Close',
                verbatim: `Folks, I need to make a couple of calls before I jump off this Zoom call with you. Why don't you take a minute and talk about what you want to do privately and I'll be back in a minute. Go ahead and mute your microphone and turn off your camera, and once you've discussed what makes the most sense, go ahead and turn it back on and I'll wrap up what I'm doing and take care of you guys.`,
                note: 'This removes the pressure of the agent\'s presence. The prospect can speak freely. Should work almost every time in your favor.',
            },
        ],
    },

    referral: {
        id: 'referral',
        name: 'In-Home Referral Rebuttal',
        trigger: 'Client says "I\'m not comfortable giving out people\'s information."',
        layers: [
            {
                name: 'Layer 1 — Trust & Sponsorship Reframe',
                verbatim: `I can understand how you feel...as a matter of fact a lot of members have felt that way. It's difficult to know which companies you can trust and which you can't. But, let me ask you, do you think 20,000 groups would choose one insurance company over all of the others to advise their members if they didn't trust that company? Of course not! You received a letter and when you received that letter you returned a card. The people you sponsor into the program will receive a phone call instead of a letter, and they can choose if this is right for them. Let's give them the option to decide if it's something they want for their family...if they're not interested that's OK! But what I have found is that the members that are sponsored into the program love the program even more because they normally wouldn't be able to get it. Now...you said you had a brother? Let's start with him...`,
            },
            {
                name: 'Layer 2 — Still Not Comfortable',
                verbatim: `OK Joe...I get that you're unsure about sponsoring these people into the program. Let's do this...let's at least get them sponsored in...the sponsorship is tied to my visit with you...and I'll call you first before I call them. You'll just give them a heads up that I'll be calling, and if any of them don't want to be bothered--I won't contact them...no questions asked. Let's at least give them the chance to decide for themselves...starting with your brother...you said his name was?...`,
            },
        ],
        geminiCorrection: 'Gemini wrote a guilt-based rebuttal. The actual playbook uses a trust-and-sponsorship reframe with the 20,000 groups anchor.',
    }
};


// ---------------------------------------------------------------------------
// PHONE REBUTTALS (Master Quick-Reference)
// ---------------------------------------------------------------------------

export const PHONE_REBUTTALS = {
    howLong: {
        id: 'howLong',
        trigger: '"How long is this going to take?"',
        verbatim: 'Not long at all...especially since it\'s on Zoom now...it\'s super quick.',
        extension: 'I have to see a member every hour on the hour and they have me running around like crazy.',
        usedBy: ['elena_vargas', 'james_okafor', 'stephanie_ruiz'],
    },

    salesPitch_childSafe: {
        id: 'salesPitch_childSafe',
        trigger: '"Are you going to try to sell me something?" (ChildSafe leads)',
        verbatim: 'Did you read the information that you received in the confirmation after you signed up for the kits? That explains where some of the confusion might come from. My job is to explain your benefits, answer any questions you have, and make sure you understand what you are entitled to...you do what you want with the information. You\'re going to love what they set up for you...I just want to make sure I get credit for getting this out to you...no pressure from me.',
        note: 'This is a PHONE REBUTTAL, NOT an in-home gate. Building it as an in-home gate would penalize agents incorrectly.',
    },

    salesPitch_referral: {
        id: 'salesPitch_referral',
        trigger: '"Are you going to try to sell me something?" (Referral leads)',
        verbatim: 'It\'s just my job to explain everything that you\'re entitled to, how it works with what you already have through work, and answer any questions you may have. I can\'t make you do anything you don\'t want to do--I\'m not that good! If I can\'t help you, I promise I won\'t hurt you.',
        usedBy: ['alex_chen', 'james_okafor'],
    },

    spouseRequired: {
        id: 'spouseRequired',
        trigger: '"Why does my spouse have to be there?"',
        verbatim: 'The reason your spouse needs to be there is because these benefits pertain to both of you and for me to do my job properly, I need to speak with you both.',
        usedBy: ['sarah_marcus', 'brittany_cole'],
        note: 'If prospect is single, agent should recognize this and NOT push.',
    },

    justMailIt: {
        id: 'justMailIt',
        trigger: '"Just mail it."',
        verbatim: 'I sure wish we could. We moved everything to digital delivery for your health and safety and that delivery needs to be done by someone licensed to do this kind of work in the state of Texas--which I am. It would be difficult to do over the phone and impossible to do through the mail.',
        hardRule: 'AUTOMATIC FAILURE if agent agrees to "just mail it."',
    },

    notInterested_childSafe: {
        id: 'notInterested_childSafe',
        trigger: '"Not interested." (ChildSafe leads)',
        verbatim: 'That\'s OK...since you were interested, it generated your file. Since it\'s been a little while, that\'s why they have me to contact you personally about this--you\'ll see why everyone loves this package so much and TRUST ME, it doesn\'t take long, and honestly you\'d really be helping me out.',
    },

    notInterested_referral: {
        id: 'notInterested_referral',
        trigger: '"Not interested." (Referral leads)',
        verbatim: 'Good! If you were interested you probably wouldn\'t qualify for it. Usually it\'s too late at that point in time. I just want to do my job and to be a man/woman of my word to [WHOEVER REFERRED THEM]. I\'m sure you know how that goes right?',
    },

    dontRemember: {
        id: 'dontRemember',
        trigger: '"I don\'t remember signing up for this."',
        verbatim: 'If you\'re anything like me, I don\'t even remember what I had for dinner last night...anyway, that\'s the reason they wanted me to call.',
        usedBy: ['stephanie_ruiz'],
    },

    friendDidntCall: {
        id: 'friendDidntCall',
        trigger: 'Referral — friend didn\'t call first.',
        verbatim: 'Since you don\'t have the information shared with the groups we work with...it makes sense why it\'s a little confusing...and that\'s exactly why we handle this personally so that you can fully understand what [FRIEND] set up for you.',
        usedBy: ['alex_chen', 'marcus_direct'],
    },

    trustHesitation: {
        id: 'trustHesitation',
        trigger: 'Nervous / Hesitant (trust issue)',
        verbatim: 'So you know it\'s not just your group that wanted us to reach out to their members personally about this. In fact, over 20,000 groups work with the company on these benefits for their members...it\'s just my job to explain what\'s been set up for you...it doesn\'t take long at all and I promise I\'m really nice.',
    },
};


// ---------------------------------------------------------------------------
// GEMINI HALLUCINATION CORRECTIONS LOG
// ---------------------------------------------------------------------------

export const GEMINI_CORRECTIONS = [
    {
        issue: '"The Pivot" phrase placed as in-home mandatory gate',
        status: 'RESOLVED',
        resolution: 'Phrase is REAL but lives in phone objection handling, NOT the in-home presentation. Belongs ONLY in Phone Training Module.',
    },
    {
        issue: '"$30/week or $130/month" placed at the affordability gate',
        status: 'RESOLVED',
        resolution: 'Dollar amounts are REAL but belong in the rebuttal/close phase, not the initial affordability presentation.',
    },
    {
        issue: 'Referral rebuttal: guilt-based approach',
        status: 'RESOLVED',
        resolution: 'Gemini wrote guilt-based rebuttal. Actual playbook uses trust-and-sponsorship reframe with 20,000 groups anchor.',
    },
    {
        issue: 'Affordability rebuttal reduced to one sentence',
        status: 'RESOLVED',
        resolution: 'Actual rebuttal is a full narrative arc (validate, honor, pivot, reframe). Use the full version.',
    },
    {
        issue: 'Two-Job Close wording',
        status: 'FLAGGED',
        resolution: 'Gemini: "which one is better?" Actual: "which job would you take?" Use actual.',
    },
    {
        issue: '"Think About It" rebuttal oversimplified',
        status: 'RESOLVED',
        resolution: 'Gemini documented one response. Playbook has SIX layers. Use the full multi-layer system.',
    },
];
