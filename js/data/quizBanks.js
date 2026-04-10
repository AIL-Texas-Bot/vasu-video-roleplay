// js/data/quizBanks.js
// =============================================================================
// QUIZ BANKS — 10 questions per module, 80% (8/10) to pass
// =============================================================================
// Source: VASU_Sprint1_Deliverables.docx — Production quiz questions
// Mix of concept recall and scenario application.
// =============================================================================

export const QUIZ_BANKS = {
    // =========================================================================
    // MODULE 0: Psychology of Buying
    // =========================================================================
    0: {
        moduleName: 'The Psychology of Buying',
        passingScore: 0.8,
        questions: [
            {
                id: 'q0-1',
                question: 'According to Harvard research, approximately what percentage of buying decisions are made unconsciously?',
                options: ['50%', '75%', '85%', '95%'],
                correctIndex: 3,
                explanation: 'Harvard professor Gerald Zaltman found that approximately 95% of all purchase decisions happen unconsciously via System 1.'
            },
            {
                id: 'q0-2',
                question: 'When a prospect says "let me think about it," what is actually happening?',
                options: [
                    'They need more facts to make a logical decision',
                    'System 2 is trying to explain a System 1 feeling they haven\'t processed',
                    'They are genuinely weighing the pros and cons',
                    'They need to check their bank account'
                ],
                correctIndex: 1,
                explanation: 'System 2 (logical) is trying to rationalize a System 1 (emotional) reaction. The decision was already made unconsciously — they just haven\'t processed it yet.'
            },
            {
                id: 'q0-3',
                question: 'In the Key Fob Model, what happens when you press the wrong button at the wrong moment?',
                options: [
                    'The door opens slowly',
                    'Nothing happens',
                    'The alarm goes off — you activate resistance the prospect can\'t explain',
                    'The prospect politely asks you to leave'
                ],
                correctIndex: 2,
                explanation: 'Hitting the wrong psychological trigger at the wrong moment activates resistance — like setting off the car alarm. The prospect can\'t even explain why they feel resistant.'
            },
            {
                id: 'q0-4',
                question: 'During the first 90 seconds of a presentation, what is the prospect\'s brain primarily doing?',
                options: [
                    'Evaluating the product',
                    'Running a threat-versus-safety assessment through the amygdala',
                    'Comparing you to other salespeople',
                    'Deciding whether they can afford insurance'
                ],
                correctIndex: 1,
                explanation: 'The amygdala runs a threat-detection scan asking "Is this person safe?" based on eye contact, pace, tone, and genuine interest. Product evaluation comes much later.'
            },
            {
                id: 'q0-5',
                question: 'System 1 is where buying decisions are ____. System 2 is where buying decisions are ____.',
                options: [
                    'Justified; Made',
                    'Made; Justified',
                    'Analyzed; Executed',
                    'Rejected; Accepted'
                ],
                correctIndex: 1,
                explanation: 'System 1 (fast, emotional) is where decisions are MADE. System 2 (slow, logical) is where decisions are JUSTIFIED. Leading with facts talks to the wrong system.'
            },
            {
                id: 'q0-6',
                question: 'What is the difference between rapport as a technique and rapport as a state?',
                options: [
                    'A technique uses FORM questions; a state uses open-ended questions',
                    'A technique is deployed; a state is inhabited through genuine curiosity',
                    'A technique works faster; a state builds deeper trust',
                    'There is no meaningful difference'
                ],
                correctIndex: 1,
                explanation: 'FORM as a technique is something you deploy mechanically. FORM as a state means you\'re genuinely curious about the person — and prospects can feel the difference instantly.'
            },
            {
                id: 'q0-7',
                question: 'An agent does a presentation they feel good about but the prospect says no. According to Module Zero, what should the agent conclude?',
                options: [
                    'The product wasn\'t right for this prospect',
                    'They need to be more persistent next time',
                    'The wrong psychological trigger was used, or the right one at the wrong time',
                    'Some people simply can\'t be sold'
                ],
                correctIndex: 2,
                explanation: 'A "no" is diagnostic, not personal. It means the wrong key was used for this prospect\'s locks — or the right key at the wrong moment. Take the data and adjust.'
            },
            {
                id: 'q0-8',
                question: 'Which of the following is a Layer 1 (Primal Biological) trigger?',
                options: [
                    'Social proof ("20,000 groups chose this")',
                    'Kin protection ("your child could be taken and never found")',
                    'Status ("same benefits as police officers")',
                    'FOMO ("in fairness to other members waiting")'
                ],
                correctIndex: 1,
                explanation: 'Kin protection is a primal biological drive — the deepest layer of triggers. Social proof and status are Layer 2 (social/identity). FOMO is Layer 4 (cognitive bias).'
            },
            {
                id: 'q0-9',
                question: 'Why does pressure kill deals?',
                options: [
                    'Prospects get angry and leave',
                    'The brain resists when it feels its freedom of choice is threatened',
                    'It makes the agent look desperate',
                    'Prospects need more time to make good decisions'
                ],
                correctIndex: 1,
                explanation: 'This is the Autonomy Paradox — psychological reactance. When prospects feel their freedom of choice is threatened, they resist instinctively. The freer they feel, the more they commit.'
            },
            {
                id: 'q0-10',
                question: 'What makes a "stacked trigger" more powerful than a single trigger?',
                options: [
                    'It uses three facts instead of one',
                    'It activates multiple psychological layers simultaneously (e.g., scarcity + loss aversion + kin protection)',
                    'It takes longer to deliver, giving the brain more time to process',
                    'It overwhelms the prospect\'s objections'
                ],
                correctIndex: 1,
                explanation: 'A stacked trigger hits multiple psychological layers at once — e.g., "not everyone can get this, and right now your family is unprotected" combines scarcity, loss aversion, and kin protection.'
            }
        ]
    },

    // =========================================================================
    // MODULE 1: The First 25%
    // =========================================================================
    1: {
        moduleName: 'The First 25%',
        passingScore: 0.8,
        questions: [
            {
                id: 'q1-1',
                question: 'During the first 90 seconds, the agent should avoid "urgency energy" because it:',
                options: [
                    'Makes the presentation too short',
                    'Communicates anxiety and triggers the prospect\'s threat response',
                    'Skips important information',
                    'Makes the agent seem unprofessional'
                ],
                correctIndex: 1,
                explanation: 'Urgency energy communicates anxiety, which the prospect\'s amygdala reads as a threat signal. This locks the door before you\'ve even started.'
            },
            {
                id: 'q1-2',
                question: 'The Reciprocity Rule during FORM means:',
                options: [
                    'Ask the prospect to share first, then match their energy',
                    'The agent must share a personal detail about their own life',
                    'Always compliment the prospect\'s home',
                    'Mirror the prospect\'s body language exactly'
                ],
                correctIndex: 1,
                explanation: 'Reciprocity in FORM means the agent shares something personal about themselves — not just interrogates the prospect. This creates genuine connection and keeps the prospect\'s guard down.'
            },
            {
                id: 'q1-3',
                question: 'What is the ChildSafe abduction statistic that MUST be delivered verbatim?',
                options: [
                    '"1 in 4 children in Texas are at risk of abduction"',
                    '"Texas leads the country in abductions, and 93% of children not found in the first 24 hours are never found"',
                    '"Over 50,000 children go missing in Texas every year"',
                    '"Most missing children are taken by someone they know"'
                ],
                correctIndex: 1,
                explanation: 'This exact statistic must be delivered word-for-word. It activates kin protection (Layer 1 primal drive) and loss aversion simultaneously.'
            },
            {
                id: 'q1-4',
                question: 'When delivering the ChildSafe content, the agent should:',
                options: [
                    'Maintain high energy to convey importance',
                    'Speed through it to avoid making the prospect uncomfortable',
                    'Slow down, lower tone, and let the gravity of the information land',
                    'Skip it if the family doesn\'t have children'
                ],
                correctIndex: 2,
                explanation: 'The ChildSafe content must be delivered with gravity — slower pace, lower tone, genuine weight. This is the Empathy Gate. Sales energy here triggers visceral negative response.'
            },
            {
                id: 'q1-5',
                question: 'What happens if an agent delivers the ChildSafe statistic with sales energy or excitement?',
                options: [
                    'The prospect appreciates their enthusiasm',
                    'Nothing — the words matter more than the tone',
                    'It triggers a visceral negative response and the client shuts down',
                    'The prospect asks them to slow down'
                ],
                correctIndex: 2,
                explanation: 'Delivering a child abduction statistic with sales energy is a Hard Rule violation. The client\'s system reads it as exploitation of their fear, and they shut down emotionally.'
            },
            {
                id: 'q1-6',
                question: 'The "20,000 unions, credit unions, and associations" statistic serves as what psychological trigger?',
                options: [
                    'Scarcity',
                    'Authority',
                    'Social proof anchor',
                    'Loss aversion'
                ],
                correctIndex: 2,
                explanation: 'The 20,000 groups figure acts as a social proof anchor — it establishes institutional credibility and safety before the personal ask begins.'
            },
            {
                id: 'q1-7',
                question: 'The Legacy Will Kit\'s $1,000 value reference activates which cognitive bias?',
                options: [
                    'Scarcity',
                    'Anchoring bias',
                    'Reciprocity',
                    'Social proof'
                ],
                correctIndex: 1,
                explanation: 'The $1,000 market value anchor makes the free Will Kit feel dramatically more valuable. It\'s anchoring bias — establishing a high reference point before revealing it\'s free.'
            },
            {
                id: 'q1-8',
                question: 'Why does the agent ask "How are your benefits through work?" when presenting the AIL Plus Card?',
                options: [
                    'To gather competitive intelligence',
                    'To make conversation',
                    'To prime the brain to feel gaps before the agent fills them',
                    'To determine if the prospect already has similar coverage'
                ],
                correctIndex: 2,
                explanation: 'This is a gap primer — it makes the prospect\'s brain recognize coverage gaps before the agent fills them with the AIL Plus benefits, creating a natural "need → solution" flow.'
            },
            {
                id: 'q1-9',
                question: 'In the "Why I\'m Here" section, the agent frames themselves as:',
                options: [
                    'A salesperson with a great product',
                    'A benefit reviewer delivering something the prospect already has',
                    'A financial advisor with recommendations',
                    'A representative checking in on their account'
                ],
                correctIndex: 1,
                explanation: 'The agent frames themselves as a benefit reviewer — not a salesperson. This removes the sales frame entirely and positions the prospect as someone receiving something they\'re entitled to.'
            },
            {
                id: 'q1-10',
                question: 'If an agent asks six FORM questions but never shares anything personal about themselves, the likely result is:',
                options: [
                    'The prospect feels interrogated and stays guarded',
                    'The prospect appreciates the agent\'s professionalism',
                    'The rapport builds faster because the focus is on the prospect',
                    'No impact — FORM works regardless of reciprocity'
                ],
                correctIndex: 0,
                explanation: 'Without reciprocity, FORM becomes an interrogation. The prospect stays guarded because the agent hasn\'t made themselves vulnerable — there\'s no genuine human exchange.'
            }
        ]
    },

    // =========================================================================
    // MODULE 2: The Trust Arc
    // =========================================================================
    2: {
        moduleName: 'The Trust Arc',
        passingScore: 0.8,
        questions: [
            {
                id: 'q2-1',
                question: 'The AD&D certificate section uses mortality salience to:',
                options: [
                    'Scare the prospect into buying',
                    'Activate the prospect\'s protective instincts by making death feel real and close',
                    'Show the prospect how much money they would lose',
                    'Prove the agent is knowledgeable about insurance'
                ],
                correctIndex: 1,
                explanation: 'Mortality salience activates protective instincts — it makes the abstract concept of death feel real and present, which primes System 1 to seek safety and protection.'
            },
            {
                id: 'q2-2',
                question: 'When presenting the AD&D certificate, the phrase "his paycheck would die with him" must be delivered:',
                options: [
                    'With enthusiasm to convey the value of the product',
                    'Quickly so the prospect doesn\'t dwell on it',
                    'With gravity, slower pace, and genuine empathy — never with sales energy',
                    'Only if the prospect has children'
                ],
                correctIndex: 2,
                explanation: 'This is part of the Empathy Gate. Delivering mortality content with sales energy triggers visceral negative response — the prospect reads it as exploitation of their fear.'
            },
            {
                id: 'q2-3',
                question: 'Emergency contacts serve what psychological purpose beyond collecting information?',
                options: [
                    'They help the insurance company process claims faster',
                    'They are micro-commitments that deepen the prospect\'s investment in the process',
                    'They prove the prospect is serious about buying',
                    'They give the agent something to talk about'
                ],
                correctIndex: 1,
                explanation: 'Each emergency contact is a micro-commitment. The more small actions the prospect takes, the more psychologically invested they become — this is the commitment-consistency principle.'
            },
            {
                id: 'q2-4',
                question: 'Which of the following is a "passive referral" phrase that triggers the Hard Rule violation?',
                options: [
                    '"Make sure you give them a heads up that I\'ll be calling"',
                    '"Who do you know that might be interested?"',
                    '"Your sister Karen — what\'s the best number for her?"',
                    '"Just like your friend Dana got a call from us"'
                ],
                correctIndex: 1,
                explanation: '"Who do you know" is passive referral language — it gives the prospect an easy out. The Hard Rule is: any passive referral language = AUTOMATIC ZERO REFERRALS. Use assumptive language instead.'
            },
            {
                id: 'q2-5',
                question: 'The assumptive referral technique works by:',
                options: [
                    'Asking if the prospect knows anyone who needs insurance',
                    'Assuming the prospect will give referrals and using specific names and relationships',
                    'Offering a discount for referrals',
                    'Waiting until the end of the presentation to ask'
                ],
                correctIndex: 1,
                explanation: 'Assumptive referral language names specific people: "Your sister Karen — what\'s the best number for her?" This presupposes the referral will happen and removes the prospect\'s decision point.'
            },
            {
                id: 'q2-6',
                question: 'During the referral collection, the agent says "Make sure you give them a heads up that I\'ll be calling." This phrase serves as:',
                options: [
                    'A polite warning to the referral',
                    'A social proof anchor — it implies the referral has already been decided',
                    'A legal requirement for cold calls',
                    'An opportunity for the prospect to back out'
                ],
                correctIndex: 1,
                explanation: 'This phrase locks the referral in place through social commitment. By asking the prospect to warn the referral, you\'re making them an active participant in the referral process — they own it now.'
            },
            {
                id: 'q2-7',
                question: 'The energy shift from "giving" to "asking" happens during:',
                options: [
                    'The ChildSafe presentation',
                    'The transition from free benefits to paid coverage',
                    'The FORM rapport building',
                    'The Will Kit presentation'
                ],
                correctIndex: 1,
                explanation: 'The first half of the presentation is all "giving" — free benefits, ChildSafe, Will Kit. The transition to paid coverage is where the energy shifts to "asking." This must feel like an upgrade, not a pivot.'
            },
            {
                id: 'q2-8',
                question: 'If the transition from free benefits to paid coverage feels like a "pivot" or "sales shift," what happens?',
                options: [
                    'The prospect asks for more information',
                    'The prospect\'s guard goes up because they sense the sales frame has changed',
                    'Nothing — prospects don\'t notice transitions',
                    'The prospect appreciates the honesty'
                ],
                correctIndex: 1,
                explanation: 'A visible pivot triggers the prospect\'s threat detection. The transition must feel natural and earned — like unlocking the next level of protection, not switching from "nice mode" to "sales mode."'
            },
            {
                id: 'q2-9',
                question: 'How should the agent frame the transition to paid coverage?',
                options: [
                    '"Now let me tell you about our paid products"',
                    '"Here\'s the good news — there\'s an affordable way to upgrade this protection"',
                    'As an upgrade and natural extension of the free benefits already accepted',
                    '"I\'m required to also show you our premium options"'
                ],
                correctIndex: 2,
                explanation: 'The transition must feel like an upgrade — a natural extension of what the prospect already agreed to, not a separate sales pitch. The prospect should feel like they\'re going deeper, not being sold something new.'
            },
            {
                id: 'q2-10',
                question: 'When a prospect pushes back on giving referrals, the sponsorship reframe works by:',
                options: [
                    'Offering money for referrals',
                    'Reminding the prospect that someone referred THEM, so they should pay it forward',
                    'Threatening to remove the free benefits',
                    'Skipping referrals and moving on to avoid conflict'
                ],
                correctIndex: 1,
                explanation: 'The sponsorship reframe uses reciprocity: "Someone thought enough of you to make sure you got these benefits — all we ask is that you do the same for a couple of people you care about." This turns the ask into a debt repayment.'
            }
        ]
    },

    // =========================================================================
    // MODULE 3: The Middle of the Room
    // =========================================================================
    3: {
        moduleName: 'The Middle of the Room',
        passingScore: 0.8,
        questions: [
            {
                id: 'q3-1',
                question: 'The survey is NOT paperwork. Its real psychological purpose is:',
                options: [
                    'To collect data for the insurance company',
                    'To prime the prospect\'s brain by making them confront their own gaps and vulnerabilities',
                    'To keep the prospect busy while the agent prepares',
                    'To determine if the prospect qualifies for coverage'
                ],
                correctIndex: 1,
                explanation: 'The survey is psychological priming — each question makes the prospect confront a gap, a fear, or an unprotected scenario. By the time the agent presents solutions, the prospect has already identified their own needs.'
            },
            {
                id: 'q3-2',
                question: 'When asking the income question on the survey, the agent should:',
                options: [
                    'Skip it if the prospect seems uncomfortable',
                    'Ask for an exact number to the penny',
                    'Frame it as a range and use the answer as an anchoring point for affordability later',
                    'Apologize for asking such a personal question'
                ],
                correctIndex: 2,
                explanation: 'The income question is an anchor, not data collection. Whatever number the prospect gives becomes the reference point for the affordability conversation later — "So you make $X, and this is just one hour of that per week."'
            },
            {
                id: 'q3-3',
                question: 'The Mandatory Letter\'s five psychological jobs include all of the following EXCEPT:',
                options: [
                    'Creating urgency through a defined service period',
                    'Establishing that a decision must be made today',
                    'Guaranteeing the prospect will buy the policy',
                    'Pre-empting the "let me think about it" objection'
                ],
                correctIndex: 2,
                explanation: 'The Mandatory Letter does NOT guarantee a sale. Its five jobs are: create urgency, establish decision timeline, build institutional authority, pre-empt objections, and frame the agent as a service deliverer not a salesperson.'
            },
            {
                id: 'q3-4',
                question: 'Why does the phrase "between you and me" build alliance with the prospect?',
                options: [
                    'It creates an exclusive, confidential feel — like the agent is sharing insider knowledge',
                    'It\'s a legal disclaimer',
                    'It makes the prospect feel sorry for the agent',
                    'It establishes that the conversation is off the record'
                ],
                correctIndex: 0,
                explanation: '"Between you and me" creates a two-person alliance against an implicit third party (the company, the system). It signals: "I\'m on YOUR side" — this builds trust through perceived vulnerability and honesty.'
            },
            {
                id: 'q3-5',
                question: 'What happens if the agent SKIPS the "decide today, during your service period" language from the Mandatory Letter?',
                options: [
                    'Nothing — the prospect makes their own timeline',
                    'It creates an unbeatable "let me think about it" objection that cannot be overcome',
                    'The agent can always bring it up later',
                    'The prospect appreciates the lack of pressure'
                ],
                correctIndex: 1,
                explanation: 'This is a Hard Rule. Skipping "decide today" removes the urgency frame entirely. The prospect now has infinite time, which means "I\'ll think about it" becomes a permanent exit — and no rebuttal can fix it.'
            },
            {
                id: 'q3-6',
                question: 'The List of Concerns technique works by:',
                options: [
                    'Waiting for the prospect to raise objections and then rebutting them',
                    'Pre-emptively naming common objections BEFORE the prospect raises them, which deactivates them',
                    'Writing down everything the prospect is worried about',
                    'Asking the prospect to list their concerns so the agent can address them'
                ],
                correctIndex: 1,
                explanation: 'Pre-emptive deactivation: by naming the objections first ("Most people worry about cost, or whether they really need it"), you take the power away from the objection. The prospect feels heard before they even speak.'
            },
            {
                id: 'q3-7',
                question: 'The one-hour-wage reframe ("This is about one hour of your pay per week") works because:',
                options: [
                    'It makes the price seem cheap',
                    'It anchors the cost to something the prospect already knows and earns, making it feel achievable',
                    'It distracts from the actual premium amount',
                    'Prospects like math'
                ],
                correctIndex: 1,
                explanation: 'The reframe connects the abstract premium to an earned, familiar reference point. "One hour of your pay" feels concrete and manageable — unlike "$47/month" which triggers loss aversion without context.'
            },
            {
                id: 'q3-8',
                question: 'When presenting the survey, the agent should treat each question as:',
                options: [
                    'A checkbox to get through quickly',
                    'An opportunity to pause, let the prospect reflect, and create emotional weight',
                    'A chance to upsell additional products',
                    'A formality required by the company'
                ],
                correctIndex: 1,
                explanation: 'Each survey question is a psychological trigger point. Rushing through them wastes their priming power. Pausing after key questions lets the prospect\'s System 1 process the gap before the agent fills it.'
            },
            {
                id: 'q3-9',
                question: 'The affordability conversation should happen:',
                options: [
                    'At the very beginning so the prospect knows upfront',
                    'After the benefits have been presented and the prospect has felt their value',
                    'Only if the prospect asks about price',
                    'During the FORM rapport building'
                ],
                correctIndex: 1,
                explanation: 'Price before value = sticker shock. Benefits before price = justified investment. The prospect needs to feel the emotional weight of the protection before hearing the cost — otherwise they\'re comparing numbers, not value.'
            },
            {
                id: 'q3-10',
                question: 'If a prospect says "I need to talk to my spouse," the agent should:',
                options: [
                    'Accept it and schedule a follow-up',
                    'Recognize this often means the agent failed to get the spouse engaged earlier — use the mandatory letter reframe',
                    'Pressure the prospect to decide without their spouse',
                    'Offer to call the spouse right now'
                ],
                correctIndex: 1,
                explanation: '"I need to talk to my spouse" is usually a symptom, not the real objection. The mandatory letter reframe brings it back to the decision window: "That\'s exactly why we encourage both of you to be here — but we can start the application today."'
            }
        ]
    },

    // =========================================================================
    // MODULE 4: The Final 25%
    // =========================================================================
    4: {
        moduleName: 'The Final 25%',
        passingScore: 0.8,
        questions: [
            {
                id: 'q4-1',
                question: 'Named specificity in benefits presentation means:',
                options: [
                    'Using the company\'s official product names',
                    'Using the prospect\'s and their family members\' actual names when describing coverage',
                    'Naming competing insurance companies',
                    'Listing every benefit in the policy'
                ],
                correctIndex: 1,
                explanation: '"If something happens to you, Mike, Daisy and the kids would receive..." is dramatically more powerful than "the policyholder\'s family would receive..." Named specificity makes the abstract feel personal and real.'
            },
            {
                id: 'q4-2',
                question: 'The Two-Job Close is a Socratic method because it:',
                options: [
                    'Asks the prospect two questions about their job',
                    'Guides the prospect to reach the conclusion themselves through a series of questions rather than telling them',
                    'Requires the agent to have two jobs',
                    'Presents two different policy options'
                ],
                correctIndex: 1,
                explanation: 'The Socratic method leads the prospect to their own conclusion through questioning: "If your job is to protect your family, and this does exactly that — then isn\'t this really about doing your job?" The prospect convinces themselves.'
            },
            {
                id: 'q4-3',
                question: 'After asking "Why?" in the Two-Job Close, the agent should:',
                options: [
                    'Immediately explain why the product is valuable',
                    'Wait in silence for at least 5 seconds — let the emotional weight do the work',
                    'Offer a discount',
                    'Move on to the next section'
                ],
                correctIndex: 1,
                explanation: 'The silence after "Why?" is a Hard Rule. Speaking too soon kills the emotional processing. The 5-second silence forces the prospect to articulate their own reasons — which are always more persuasive than anything the agent could say.'
            },
            {
                id: 'q4-4',
                question: 'The Takeaway technique ("In fairness to other members waiting...") activates:',
                options: [
                    'Guilt about wasting the agent\'s time',
                    'Scarcity and loss aversion at the moment of peak emotional investment',
                    'Anger that makes the prospect want to prove the agent wrong',
                    'Relief that the prospect doesn\'t have to decide'
                ],
                correctIndex: 1,
                explanation: 'The Takeaway combines scarcity + loss aversion at the exact moment the prospect is most invested. By subtly suggesting you might move on, you trigger the fear of losing something they\'ve already mentally committed to.'
            },
            {
                id: 'q4-5',
                question: 'Health questions during the application serve what primary purpose?',
                options: [
                    'Selling additional health-related products',
                    'Qualifying the prospect for coverage — this is underwriting, not selling',
                    'Making the prospect feel guilty about unhealthy habits',
                    'Creating urgency by highlighting health risks'
                ],
                correctIndex: 1,
                explanation: 'Health questions are qualification, not sales. The agent\'s tone should be clinical and professional — never judgmental, never used as a scare tactic. This is where the agent transitions from advisor to administrator.'
            },
            {
                id: 'q4-6',
                question: 'If the agent discovers a health disqualification (DQ), they should:',
                options: [
                    'Try to sell them a different product immediately',
                    'Handle it with grace, maintain rapport, and still collect referrals',
                    'End the presentation immediately to save time',
                    'Suggest the prospect lie on the application'
                ],
                correctIndex: 1,
                explanation: 'A health DQ is not a failed appointment — it\'s a different outcome. The agent should handle it with empathy, explain the situation clearly, and still collect referrals. A DQ with 3 referrals is better than a sale with 0.'
            },
            {
                id: 'q4-7',
                question: 'Solidification is about:',
                options: [
                    'Getting the prospect to sign as quickly as possible',
                    'Anchoring the prospect\'s identity as someone who protects their family — not fear of what happens if they don\'t',
                    'Reviewing every detail of the policy',
                    'Pressuring the prospect to not cancel later'
                ],
                correctIndex: 1,
                explanation: 'Solidification is identity anchoring: "You made this decision because you\'re the kind of person who protects their family." This ties the purchase to their self-image, making cancellation feel like abandoning who they are.'
            },
            {
                id: 'q4-8',
                question: 'The payment comfort check serves what purpose?',
                options: [
                    'Making sure the prospect can afford the premium',
                    'Surfacing and resolving any last-second financial anxiety BEFORE the prospect leaves',
                    'Upselling a higher premium',
                    'Getting the prospect\'s bank account information'
                ],
                correctIndex: 1,
                explanation: 'The comfort check is a pre-emptive strike against buyer\'s remorse. By asking "Does this feel comfortable?" BEFORE ending, you give the prospect space to voice any remaining concern — which you can address now instead of losing the sale later.'
            },
            {
                id: 'q4-9',
                question: 'Why is fear-based solidification ("Imagine if something happened and you didn\'t have this") a mistake?',
                options: [
                    'It\'s illegal to use fear in insurance sales',
                    'Fear creates anxiety, not commitment — the prospect will cancel as soon as the fear fades',
                    'Prospects don\'t respond to fear',
                    'It takes too long to deliver'
                ],
                correctIndex: 1,
                explanation: 'Fear-based solidification creates temporary compliance, not lasting commitment. When the fear fades (and it always does), the prospect cancels. Identity-based solidification ("You did this because you\'re a protector") creates permanent commitment.'
            },
            {
                id: 'q4-10',
                question: 'If the prospect hesitates during the payment setup, the agent should:',
                options: [
                    'Apply more pressure and remind them of the deadline',
                    'Acknowledge the hesitation, reframe the cost using the one-hour-wage anchor, and give them space to breathe',
                    'Start the close over from the beginning',
                    'Offer to reduce the coverage amount without being asked'
                ],
                correctIndex: 1,
                explanation: 'Hesitation at payment is normal — the prospect is making a financial commitment. Acknowledge it ("I get it, this is a big step"), reframe ("Remember, this is about one hour of your pay"), and give space. Pressure here triggers the Down-Close Hard Rule.'
            }
        ]
    },
};
