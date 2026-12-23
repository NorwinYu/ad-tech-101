/* ============================================================
   Ad Tech 101 · Classroom Teaching Deck
   13 modules × 4 cards = 52 projection cards: Question → Mechanism → Interaction → Wrap-up
   ============================================================ */
(function initTeachingDeck() {
  'use strict';

  var LEARNER = '../index.html';
  var INSTRUCTOR = '../instructor.html';
  var STORAGE_KEY = 'ad-tech-101-deck-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (id) { return document.getElementById(id); };

  var UI = {
    predictLabel: 'Predict first',
    exitLabel: 'Exit ticket:',
    deliverableLabel: 'Homework:',
    labLabel: 'Interactive lab',
    noteLabel: 'Speaker note:',
    openLab: 'Open interactive lab',
    lesson: 'View full lesson plan',
    selfcheck: 'Open learner module',
    restore: 'Your last-viewed card has been restored.'
  };

  var DECKS = [
    {
      id: 'm1', code: 'M01', short: 'Ad Ecosystem Map', tab: 'Ad ecosystem',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'Who actually makes one ad impression happen?',
          lead: 'Forget the acronyms for now: every intermediary removes some kind of friction for one party.',
          prompt: '30 seconds: write down 3 ad roles you have heard of, then check them against the ecosystem map.',
          note: 'Do not give the answers first. Let learners reveal what they already think, then open the ecosystem map and check each role together.' },
        { type: 'concept', kicker: 'Mechanism · Three flows', time: '3 min', title: 'Read an ecosystem map through three flows',
          formula: 'Money flow → Impression flow → Data flow: which flow does each role sit on?',
          points: ['Advertisers buy attention, platforms sell inventory, and users give up some attention and data.', 'Agencies, DSPs, SSPs, AdX, MMPs, CMPs, and verification vendors each fill a gap in matching, transactions, measurement, or trust.', 'Walled gardens run the full chain in-house; open programmatic splits buying and selling across specialized players.'],
          example: 'Example: the same “platform” sets the rules in TikTok’s walled garden but is one link in the SSP / AdX chain on the open web.',
          note: 'When a learner names an acronym, have them first answer: “Whose friction does it solve?”' },
        { type: 'lab', kicker: 'Interaction · Ecosystem map', time: '6 min', title: 'Click a role: whose problem does it solve?',
          predict: 'Does a verification vendor work for the advertiser, the platform, or the user?',
          steps: ['Click any 2–3 roles on the ecosystem map and read their responsibilities.', 'Compare them with your earlier predictions and note any mismatches.', 'Remove just one role: which flow would break, and how?'],
          lab: 'Ad Ecosystem Map',
          note: 'Do not click through every role. Pick two roles learners often confuse, such as verification vendors and MMPs, and ask, “What happens without it?”' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Take away the map: first ask, “Whose problem does it solve?”',
          takeaways: ['Three flows: money, impressions, and data.', 'Two platform models: walled gardens vs. open programmatic.', 'When you meet a new term, place it on the map before memorizing its definition.'],
          exit: 'Choose any new term and explain in one sentence whose problem it solves and how.',
          deliverable: 'Use the ecosystem map to explain one role that matters most in your work.',
          note: 'Check whether the exit ticket names both the role and the friction. If learners only recite definitions, send them back to Deep Dive 01.' }
      ]
    },
    {
      id: 'm2', code: 'M02', short: 'The Campaign Journey', tab: 'Campaign journey',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'From objective to review, what are the 9 steps of a campaign?',
          lead: 'Creating a campaign does not mean it will deliver. Learn the full journey and the output of each step.',
          prompt: '30 seconds: write down the campaign steps you can think of, in order. It does not have to be complete.',
          note: 'Collect a few learners’ sequences without correcting them yet; compare them with the 9 steps on the mechanism card later.' },
        { type: 'concept', kicker: 'Mechanism · The 9-step journey', time: '4 min', title: 'The first 4 steps set the ceiling; the last 5 set actual delivery',
          formula: 'Set objective → Set budget → Target audience → Produce creative → Compete in auction → Earn clicks → Drive conversions → Attribute results → Review',
          points: ['The first 4 steps — objective, budget, targeting, and creative — set the ceiling. Creative and landing page together determine CTR × CVR.', 'The auction uses eCPM to decide who gets the impression. The click URL carries ttclid, linking the click to later conversions.', 'In reviews, change one variable at a time and wait for enough samples before judging. Do not adjust bid, targeting, and creative on the same day.'],
          example: 'Example: with CTR at only 0.8%, refresh the first 3 seconds of the hook. If add-to-carts are high but purchases are low, check price, shipping, and checkout.',
          note: 'Emphasize “the first 4 steps set the ceiling; the last 5 set actual delivery.” This gives learners a home for everything in M03–M12.' },
        { type: 'lab', kicker: 'Interaction · The 9-step journey', time: '7 min', title: 'Walk the 9 steps: which one do you miss most often?',
          predict: 'A ¥1,000 budget will not spend. Which step is most likely blocking it?',
          steps: ['Open the 9-step journey and click through from objective to post-campaign review.', 'Pause at the “4 pre-launch gates”: what does each gate filter out?', 'Choose a failure case, name the step to check first, and state the evidence.'],
          lab: 'The Campaign Journey',
          note: 'Prepare a “budget will not spend” case and have learners map the symptom back to a step instead of guessing outright.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Compress the 9 steps into 6 nodes',
          takeaways: ['The first 4 steps set the ceiling: objective, budget, targeting, and creative.', 'The last 5 steps set delivery: auction, clicks, conversions, attribution, and review.', 'Change one variable at a time and wait for enough samples before reviewing.'],
          exit: 'Compress the 9 steps into 6 nodes and mark the weakest step in your business.',
          deliverable: 'Draw your own 6-node campaign flow and bring it to the next class.',
          note: 'After class, check whether each learner can name the weakest step and the evidence behind that judgment.' }
      ]
    },
    {
      id: 'm3', code: 'M03', short: 'Inside Ad Serving: How an Impression Gets Selected', tab: 'Ad serving',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'What happens in the few hundred milliseconds after a refresh?',
          lead: 'An impression is not a random pick from an ad library. It is a real-time pipeline shaped by budget, models, and objectives.',
          prompt: '60 seconds: write down the steps between a refresh and an ad appearing, then compare with the animation.',
          note: 'Give learners 60 seconds to write their guesses before playing the animation; resist starting the animation first.' },
        { type: 'concept', kicker: 'Mechanism · Real-time pipeline', time: '5 min', title: '4 pre-launch gates + 7 real-time stages',
          formula: 'Retrieval → Ranking → Auction filtering → Rendering → Feedback learning',
          points: ['Every ad first clears 4 pre-launch gates: objective, budget / bid, targeting, and review. Fail one and it never enters the candidate pool.', 'At runtime, the system retrieves a large pool of ads, ranks them by eCPM using pCTR, pCVR, and bid, then filters for budget, frequency, quality, and floor price.', 'Online (milliseconds), nearline (seconds to minutes), and offline (hours to days) computing each do their part to produce ever-better predictions.'],
          example: 'Example: an ad with a high eCPM can still be blocked by a frequency cap or exhausted budget. The highest score does not guarantee an impression.',
          note: 'Use “highest score but no impression” to challenge the idea that ranking alone decides delivery. Introduce the three networks only as needed.' },
        { type: 'lab', kicker: 'Interaction · Ad-serving animation', time: '10 min', title: 'Predict first, then play: who will win this impression?',
          predict: 'If one ad’s pCTR suddenly doubles, how will its eCPM and win rate change?',
          steps: ['First inspect the 5 candidate ads and predict which one wins this impression.', 'Play the full animation once, then replay step by step, pausing at ranking and auction filtering.', 'Change only one variable, such as pCTR, and explain which stage blocks or re-ranks the ad.'],
          lab: 'Ad-Serving Pipeline Animation + the Three Networks',
          note: 'Follow Predict → Play → Explain → Vary. Keep wrong predictions on the board and revisit them during wrap-up.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'One impression, two gates',
          takeaways: ['The winner is the highest-value ad that also clears every filter.', 'eCPM is a ranking signal, not the amount actually charged.', 'Online, nearline, and offline computing work together to drive feedback learning.'],
          exit: 'List 3 reasons an ad can be blocked and match each to a stage of the pipeline.',
          deliverable: 'Draw a 6-stage pipeline diagram with 1 input and 1 output per stage.',
          note: 'Check whether learners can place budget, frequency capping, review, and relevance at the correct stage.' }
      ]
    },
    {
      id: 'm4', code: 'M04', short: 'Account Structure & Campaign Goals', tab: 'Accounts & goals',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'How do you translate a business goal into an event the platform understands?',
          lead: 'Account structure is not a folder tree. It defines the boundaries for budget, audience, bidding, and machine learning.',
          prompt: '30 seconds: you need to clear 1,000 pairs of shoes. Which objective would you choose in the ad platform? Write it down first.',
          note: 'Have learners write their answers first, then discuss why choosing an event closer to the page click does not necessarily make it easier to ramp up delivery.' },
        { type: 'concept', kicker: 'Mechanism · Three tiers and events', time: '4 min', title: 'The Account Tree and one objective translation',
          formula: 'Business goal → Objective → Optimization Event → Billing method',
          points: ['Campaign sets the objective and budget; Ad Group sets audience, placements, bid, and optimization event; Ad holds creative and landing page.', 'The optimization event determines what the platform learns; the billing event determines when you are charged. They can differ.', 'Changing settings too often during learning, before enough data arrives, forces the model to restart learning again and again.'],
          example: 'Example: to win a new customer’s first order, choose Purchase as the optimization event, not a proxy like Pageview that is too far from revenue.',
          note: 'Walk through one concrete business and have the class fill in Objective / optimization event / billing / success metric together.' },
        { type: 'lab', kicker: 'Interaction · Account setup', time: '7 min', title: 'Open the Account Tree and find the 3 misconfigurations',
          predict: 'Does “billed by click” mean “optimizing for clicks”? Vote first, then explain why or why not.',
          steps: ['Open the three-tier account structure and identify what can and cannot be changed at each tier.', 'Review symptoms from 3 misconfigurations. In groups, diagnose whether the objective, optimization event, or billing is set wrong.', 'Translate one real business goal into Objective / optimization event / billing / success metric.'],
          lab: 'Account Structure & Campaign Goals',
          note: 'Focus on the difference between optimization event and billing method, and on why frequent changes disrupt the learning phase.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Translate the objective first',
          takeaways: ['Three tiers: Campaign → Ad Group → Ad.', 'The optimization event defines what the model learns; the billing event defines when you are charged.', 'Get the objective translation right before debating creative and bids.'],
          exit: 'Write an objective translation for your business: Objective / optimization event / billing / success metric.',
          deliverable: 'Translate one real or fictional business goal into this setup, ready for peer review next class.',
          note: 'Show 1–2 exit tickets and ask peers to check one thing only: are the optimization event and billing event kept separate?' }
      ]
    },
    {
      id: 'm5', code: 'M05', short: 'Auctions, Billing, Pacing & OpenRTB', tab: 'Auctions & OpenRTB',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '3 min', title: 'You bid ¥2. Why is the final price not ¥2?',
          lead: 'From eCPM to budget pacing and into OpenRTB on the open internet: billing and auctions are the economics of ad systems.',
          prompt: '1 minute: with a bid of ¥2 per click, pCTR 3%, and pCVR 5%, first guess the eCPM and the winner.',
          note: 'Have learners write their numbers first; they need not be right. Use wrong answers to show that different bid types require different eCPM conversions. Ask: when bidding per click, does the 5% pCVR matter?' },
        { type: 'concept', kicker: 'Mechanism · Billing and auctions', time: '6 min', title: 'Three bid types, one eCPM; your bid is not what you pay',
          formula: 'eCPM(CPC) = Bid × pCTR × 1000  |  eCPM(CPA) = Bid × pCTR × pCVR × 1000',
          points: ['CPM compares bids directly per impression; CPC converts through click probability; CPA / oCPM converts through click × conversion probability.', 'First price: the winner pays its own bid. Second price: the winner pays the next-highest bid plus an increment. Generalized auctions serve multiple placements and use more complex rules.', 'Budget pacing: daily budget × accelerated delivery can exhaust the budget in the morning and miss the evening peak; standard delivery spreads spend across 24 hours.'],
          example: 'Example: in OpenRTB, tmax = 120ms. A DSP that responds at 130ms is treated as a no-bid by the platform. The system does not wait for late responses.',
          note: 'Derive the formulas once: explain each factor, then ask why pCVR does not appear in the CPC formula.' },
        { type: 'lab', kicker: 'Interaction · Budget pacing + OpenRTB', time: '12 min', title: 'Two hands-on labs: budget pacing and the open auction',
          predict: 'Accelerated delivery will exhaust a ¥6,000 daily budget early. When do you think it runs out, and can you still buy the evening peak?',
          steps: ['Budget pacing: switch between standard and accelerated delivery, then read the exhaustion time and evening-peak coverage.', 'OpenRTB: adjust bids, latency, and tmax for 3 DSPs plus the floor price. Predict the winner and clearing price before you verify.', 'Switch between first-price and second-price and explain why the clearing price changes.'],
          lab: 'Budget Pacing Lab + OpenRTB Auction Lab',
          note: 'Split into two groups: one starts with paced delivery, the other with OpenRTB. At the end, each group reports one counterintuitive finding to the other.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '3 min', title: 'Explain auctions in 4 sentences',
          takeaways: ['eCPM is the common currency for ranking; bid types are just different conversion paths.', 'Billing event ≠ optimization goal. First- or second-price rules determine the clearing price.', 'Budget pacing shapes which hours you can buy; OpenRTB uses tmax to bound latency.', 'ads.txt, sellers.json, and schain verify who may sell and how the supply chain is structured.'],
          exit: 'In 4 sentences, explain to a colleague why the bid is not the clearing price.',
          deliverable: 'Design an auction with 3 DSPs and tmax 120ms. State the winner and clearing price clearly.',
          note: 'If time is short, keep only the first two takeaway sentences and assign supply-chain governance as reading; review it for 2 minutes next class.' }
      ]
    },
    {
      id: 'm6', code: 'M06', short: 'Core Metrics & ROAS', tab: 'Metrics & ROAS',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '3 min', title: 'ROAS = 3.5, so why could you still be losing money?',
          lead: 'Metrics are not a glossary. They are levers that move one another.',
          prompt: '1 minute: CPM ¥15, CTR 2%, CVR 4%, AOV ¥100. How much revenue does every 1,000 impressions bring in, and what is ROAS?',
          note: 'Have learners write the formulas first, then compute. Answers: 20 clicks, 0.8 orders, ¥80 revenue, ¥15 spend, and ROAS ≈ 5.33.' },
        { type: 'concept', kicker: 'Mechanism · The metric chain', time: '4 min', title: 'From CPM to ROAS to the break-even line',
          formula: 'ROAS = attributed revenue ÷ spend  |  break-even ROAS = 1 ÷ gross margin',
          points: ['CTR measures willingness to click; CVR measures how well the landing page converts. Multiply them to see conversions per impression.', 'ROAS is attributed revenue ÷ spend, not profit. A 40% gross margin means break-even ROAS = 2.5.', 'iROAS = incremental revenue ÷ ad spend. Platform-attributed ROAS also counts orders that would have happened anyway.'],
          example: 'Example: at a 40% gross margin, break-even ROAS = 2.5. If ROAS is only 2.0, you lose about ¥0.2 for every ¥1 spent.',
          note: '“High ROAS means profit” is the main intuition to correct in this module. Put the break-even line on the board.' },
        { type: 'lab', kicker: 'Interaction · Metrics labs', time: '9 min', title: 'Turn 5 levers and find the break-even point',
          predict: 'Lower gross margin from 40% to 25%: will break-even ROAS go up or down?',
          steps: ['Metrics Lab: change impressions, clicks, conversions, spend, and revenue, and watch all 6 metrics move together.', 'ROAS Deconstruction: adjust CTR, CVR, AOV, CPM, and gross margin; watch the break-even line and the ledger per ¥1,000.', 'Write one threshold condition that turns ROAS from profitable to unprofitable.'],
          lab: 'Core Metrics Lab + ROAS Deconstruction Lab',
          note: 'Have learners predict the direction of the gross-margin change before moving the sliders. Finish with each learner writing one threshold condition.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Check the break-even line before ROAS',
          takeaways: ['ROAS is not profit. Check gross margin and break-even ROAS first.', 'High CTR and low CVR → check the promise, audience, and landing page first; low CTR → check the creative’s first 3 seconds and the placement.', 'Platform ROAS ≠ incremental. Validate iROAS with a controlled experiment.'],
          exit: 'Calculate a break-even ROAS for your business and name the one metric you should check first right now.',
          deliverable: 'Use the 5 inputs to calculate break-even ROAS and current CPA for one product category.',
          note: 'Use the exit tickets to confirm that learners can explain both “break-even ROAS = 1 ÷ gross margin” and “ROAS is not profit.”' }
      ]
    },
    {
      id: 'm7', code: 'M07', short: 'Targeting & Audiences', tab: 'Targeting',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'Does tighter targeting always improve performance?',
          lead: 'Targeting is a filter. It filters audience size, cost, and the samples your model can learn from.',
          prompt: '30 seconds: target only women aged 25–30 in Shanghai who recently bought running shoes and viewed 3 competitor products. Will that perform better? Vote by show of hands.',
          note: 'Do not judge right or wrong yet. Ask one learner from each side for a reason, then return to those reasons on the mechanism card.' },
        { type: 'concept', kicker: 'Mechanism · Audience pools', time: '4 min', title: 'Audience pools and three targeting approaches',
          formula: 'Scale × precision × cost: it is hard to max out all three at once',
          points: ['Platform data (interests / behavior), first-party data (CRM / retargeting), and third-party data (partners and supplements) differ in origin and availability.', 'Broad targeting suits exploration and scaling; interest / behavior targeting suits cold-start validation; Lookalike quality depends on seed quality.', 'Excluding existing buyers, frequency capping, and managing audience overlap are often more effective than adding another targeting condition.'],
          example: 'Example: if a Lookalike seed is “sweepstakes entrants,” the model finds more freebie hunters, not buyers.',
          note: 'Treat “scale × precision × cost” as the three questions to ask for every targeting decision.' },
        { type: 'lab', kicker: 'Interaction · Audience pools', time: '7 min', title: 'Open the 5 audience pools one by one and make a trade-off',
          predict: 'If you stack 6 targeting conditions in one ad group, what side effect is likely to appear first?',
          steps: ['Explore the 5 audience pools layer by layer: their size, required data, and best-fit stage.', 'Design a three-layer test for a cold-start product: broad → interest / behavior → Lookalike. Give each layer one metric to watch.', 'Check exclusions and frequency: are you chasing people who already bought?'],
          lab: 'Targeting & Audiences: The 5 Audience Pools',
          note: 'Ask learners to spell out “one metric per layer.” This turns a targeting hunch into a testable hypothesis.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Broad first, then narrow; give each layer one metric',
          takeaways: ['Targeting is a filter, not magic. Narrow audiences mean higher CPMs and fewer samples.', 'Lookalike quality depends on seed quality; retargeting and exclusion management can improve efficiency further.', 'Privacy limits are shrinking the signals platforms can use. Fall back on experiments and first-party data.'],
          exit: 'Write a “broad-to-narrow” audience test plan with exactly one metric per layer.',
          deliverable: 'List 3 targeting hypotheses for your business and the data source each one requires.',
          note: 'Collect 1 test plan and critique it with two questions: is the sample large enough, and can the metric actually validate the hypothesis?' }
      ]
    },
    {
      id: 'm8', code: 'M08', short: 'Attribution, Incrementality & Experiment Design', tab: 'Attribution & experiments',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '3 min', title: 'One order, and three platforms each claim credit?',
          lead: 'Attribution asks who gets the credit. Incrementality experiments ask whether the order would have happened without the ad.',
          prompt: '30 seconds: click TikTok on Day 0, click Google on Day 2, see a Meta impression on Day 4, buy on Day 5. Whose order is it? Write your rule and reasoning.',
          note: 'Record the different answers: last-click, first-click, linear. Do not evaluate them yet; the mechanism card breaks the problem into three elements.' },
        { type: 'concept', kicker: 'Mechanism · Attribution and experiments', time: '6 min', title: 'Attribution looks at rules; incrementality looks at controls. Significance is not profit.',
          formula: 'iROAS = incremental revenue ÷ ad spend  |  sample size ∝ 1 / MDE²',
          points: ['Attribution has three elements: touchpoint, window, and model. Last-click undervalues upper-funnel touchpoints; view-through can claim credit for organic conversions.', 'Platform-attributed ROAS is not incremental. Estimate causality with randomized controlled trials, holdouts, geo tests, or switchback designs.', 'Define H₀ / H₁ and MDE before launching. Halve the MDE, and the required sample scales roughly ×4. Check the p-value, but also guard against SRM, peeking, and multiple comparisons.'],
          example: 'Example: p = 0.03 means “if H₀ were true, the probability of seeing data this extreme or more is about 3%.” It does not mean “there is only a 3% chance H₀ is true.”',
          note: 'Do not teach this whole card at once: cover the three attribution elements first, then incrementality and sample size, with a question break in between.' },
        { type: 'lab', kicker: 'Interaction · Attribution + incrementality + sample size', time: '12 min', title: 'Switch the attribution model, then run an incrementality experiment',
          predict: 'If you widen the attribution window from 1 day to 7 days, will platform ROAS go up or down? Will true incremental revenue change?',
          steps: ['Attribution model: on the same journey, switch among last-click, linear, and view-through, and change the window. Watch credit move.', 'Incrementality Lab: randomize users and adjust conversion rate, sample size, and spend. Compare platform ROAS with true iROAS.', 'Sample Size & Power: adjust MDE, α, power, and daily traffic. Watch sample per group, days needed, and “halve MDE → 4× sample.”'],
          lab: 'Attribution Animation + Incrementality Lab + Sample Size & Power Lab',
          note: 'If time is limited, prioritize the Incrementality Lab and the Sample Size & Power Lab. Assign the attribution animation as after-class review.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Design the experiment before you claim “the ads worked”',
          takeaways: ['Attributed revenue ≠ incremental revenue. Compare platform ROAS with iROAS.', 'An experiment = hypothesis + MDE + sample size + randomization + a preregistered analysis plan. A p-value is not an effect size.', 'Check for SRM, peeking, and novelty effects before scaling or stopping the test.'],
          exit: 'Write one testable hypothesis, one primary metric, and an MDE. You do not need to calculate the full sample size.',
          deliverable: 'A one-page experiment design: H₀ / H₁, MDE, sample size, α, power, and decision threshold.',
          note: 'If an exit ticket cannot state a falsifiable H₁, send the learner back to the 7-step experiment checklist in M08 to try again.' }
      ]
    },
    {
      id: 'm9', code: 'M09', short: 'Tracking, Data Pipelines & Anti-Fraud', tab: 'Tracking & anti-fraud',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '3 min', title: 'The platform reports 150 orders; your own backend shows 110. Where is the gap?',
          lead: 'Tracking is the engineering pipeline that lets the ad system see conversions. Anti-fraud ensures that what it sees is a real signal.',
          prompt: '1 minute: do not touch the bid yet. Write down the first 3 questions you would ask the client.',
          note: 'Put learners’ questions on the board. M11 will use them when we answer with “definitions first, then samples, then the pipeline.”' },
        { type: 'concept', kicker: 'Mechanism · Events and traffic', time: '6 min', title: 'The journey of one event: from browser to callback',
          formula: 'Event → Verification → Deduplication → Attribution / billing → Optimization model',
          points: ['Pixel collects in the browser or App SDK; Events API reports from the server; MMPs handle mobile attribution. If both paths report the same event, deduplicate with event_id.', 'ttclid sits on the landing page URL and is carried by cookies through to conversion. It is not the deduplication key, and it does not guarantee a 100% match.', 'Anti-fraud: GIVT is obviously non-human, such as data-center crawlers. SIVT disguises itself as a real user, so combine multiple signal layers in a traffic integrity desk.'],
          example: 'Example: one Purchase is reported by both Pixel and Events API. The platform uses event_id to recognize it as the same event. Missing parameters, cookies lost across domains, and denied consent all cause under-reporting.',
          note: 'Make the distinct roles of ttclid and event_id clear: one links a click to a conversion, the other deduplicates.' },
        { type: 'lab', kicker: 'Interaction · Deduplication and traffic verification', time: '12 min', title: 'Two-path deduplication + traffic verification: which orders deserve trust?',
          predict: 'High CTR, D7 retention crashing to 3%, and a CTIT of only 30–45 seconds after the click. What do you suspect first?',
          steps: ['Open the three data paths and two-path deduplication. Compare outcomes when event_id matches and when it does not.', 'Traffic Integrity Desk: scan a normal user, a data-center crawler, a click farm, and ad stacking. Read the 6 signal layers and risk score before deciding.', 'Remove just one piece of evidence, such as the click-farm signal. Does your conclusion still hold? Explain.'],
          lab: 'Three Data Paths + Traffic Integrity Desk',
          note: 'Stress that “no single signal is a death sentence.” Ask each group to cite at least 3 layers of evidence before recommending an action.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Make every conversion verifiable',
          takeaways: ['Tracking acceptance checks: event_id, ttclid, value / currency, consent state, and deduplication.', 'Definitions first, then samples, then the pipeline. Do not jump straight to changing bids or reinstalling tracking.', 'Anti-fraud relies on the evidence mix: CTIT, retention, CTR, device / IP / behavior. Cross-check multiple signals.'],
          exit: 'Write a minimal event spec for one Purchase and one acceptance assertion.',
          deliverable: 'Write 1 acceptance checklist for your conversion event with at least 6 fields.',
          note: 'The checklist should cover, at a minimum, event name, event_id, how ttclid is read and stored, value / currency, consent state, and deduplication.' }
      ]
    },
    {
      id: 'm10', code: 'M10', short: 'Privacy & Consent', tab: 'Privacy & consent',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'Privacy rules change more than the wording in a pop-up',
          lead: 'Consent state determines whether a tag can load. As data shrinks, measurement must lean on experiments and modeling.',
          prompt: '30 seconds: the user has not clicked the cookie consent banner yet. Can TikTok Pixel load? Vote first, then explain why or why not.',
          note: 'Do not make this purely a legal discussion. Ask engineers what the page and the server must each check.' },
        { type: 'concept', kicker: 'Mechanism · Rules and states', time: '4 min', title: 'Four rules or mechanisms, one principle: consent first, then load',
          formula: 'consent state → may the tag load? → may data be transmitted? → may it be used for attribution / optimization?',
          points: ['GDPR is primarily opt-in; CCPA / CPRA provide opt-out and “do not sell / share” rights.', 'ATT requires authorization for iOS App tracking. SKAN / AdAttributionKit provide privacy-preserving aggregate attribution. ITP limits third-party cookie lifetimes.', 'Consent is not just legal: loading a tag without consent is a violation, and server-side reporting cannot bypass backend consent checks.'],
          example: 'Example: when a user rejects cookies, the page does not load Pixel and the server should stop sending identifiable events. The resulting undercount is not “the platform swallowing orders.”',
          note: 'Emphasize that “no consent, no loading” is a shared engineering constraint on both the front end and the back end.' },
        { type: 'lab', kicker: 'Interaction · Before and after consent', time: '6 min', title: 'Switch consent states and watch tag loading and data flow change',
          predict: 'What changes in your conversion reports before and after a user clicks “Accept”? Can missing historical data be recovered?',
          steps: ['Switch among accepted, rejected, and undecided. Observe which tags load and which events may be sent.', 'Flag one violation: the page has loaded a tag, but the backend performs no consent check.', 'Write what the front end and the back end should each do in all three states.'],
          lab: 'Privacy & Consent: Before and After Consent',
          note: 'Turning the behavior of all three states into a comparison table has more engineering value than reciting GDPR articles.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Less data must not mean worse judgment',
          takeaways: ['Consent first, then load. The server must enforce consent checks too.', 'ATT / SKAN / AdAttributionKit / ITP limit tracking, but they do not mean “no data.” Use aggregate data and experiments to fill the gap.', 'Consent rate is both a product-experience issue and a data-quality issue. Monitor it.'],
          exit: 'Write one consent acceptance check covering both the front end and the server.',
          deliverable: 'Draw the consent state machine (undecided / accepted / rejected) and the required behavior in each state.',
          note: 'Check whether the exit ticket covers both layers: tag loading and server-side transmission.' }
      ]
    },
    {
      id: 'm11', code: 'M11', short: 'Troubleshooting Lab: Reconciliation & Root Cause', tab: 'Troubleshooting',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'A 40-order reconciliation gap: adjust bids first, or align definitions first?',
          lead: 'Troubleshooting is not guessing at causes. It is a sequence of eliminations: definitions first, then samples, then the pipeline.',
          prompt: '1 minute: TikTok reports 150 orders; your backend reports 110. Write down the first question you would ask the client.',
          note: 'Collect the questions and sort them. Most learners will suspect attribution or tracking first; revisit those guesses after the case.' },
        { type: 'concept', kicker: 'Mechanism · Reconciliation bridge', time: '4 min', title: 'Break a 40-order gap into testable hypotheses',
          formula: 'Align definitions → Check samples → Trace pipeline / callbacks → Find root cause and prevent recurrence',
          points: ['The 10-point definitions checklist: conversion event, attribution window, time zone, currency, cross-device, refunds, deduplication, data latency, click / impression definitions, and permissions or filters.', 'Align definitions first, then sample 5–10 orders and check them one by one. Finally, trace the pipeline through ttclid / event_id / callback.', '12 acceptance assertions and 5 Runbook categories make troubleshooting repeatable. Write the conclusion as a reproducible report.'],
          example: 'Example: 150 vs. 110 may not be missing orders. The platform may count a 7-day attribution window (including cross-device), while your own system counts only same-day on-site payments. Align definitions first.',
          note: 'List the 10 definitions on the board and have learners mark the 3 most likely to explain this case.' },
        { type: 'lab', kicker: 'Interaction · Three-step troubleshooting', time: '9 min', title: 'A three-step decision case: what would you do first?',
          predict: 'If both the platform and your backend are “not wrong,” where is the difference most likely to come from?',
          steps: ['Start the 3-step decision case. At each step, write your hypothesis and evidence before revealing the feedback.', 'Use the reconciliation bridge to split 150 and 110 into 4–6 sources of difference. Give each one a verification action.', 'Role-play: a client says “the platform is inflating its numbers.” Respond with evidence, not platitudes.'],
          lab: 'Troubleshooting Lab: Reconciliation & Root Cause',
          note: 'The case allows retries. A wrong first choice is fine; what matters is explaining why the current evidence cannot yet support a conclusion.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Respond with evidence, not guesses',
          takeaways: ['Sequence: definitions → samples → pipeline. Do not change settings first.', 'Preserve the evidence before concluding: event_id, ttclid, callback logs, and report screenshots.', 'Report structure: symptom / definitions / evidence / root cause / fix / recurrence monitoring.'],
          exit: 'Write down your first troubleshooting step and the 3 pieces of evidence you would collect.',
          deliverable: 'Write a 5-sentence investigation report: symptom, definitions, evidence, root cause, fix, and monitoring.',
          note: 'At wrap-up, revisit the opening question: what would you ask the client first now? Compare it with the opening answers.' }
      ]
    },
    {
      id: 'm12', code: 'M12', short: 'TikTok Products & the 20-Format Gallery', tab: 'Products & placements',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'Why does the same product need 4 different creatives across 4 platforms?',
          lead: 'Placements shape creative grammar, user actions, and measurement. Choose the placement before debating the creative.',
          prompt: '30 seconds: can a single 16:9 landscape product video run directly in TikTok In-Feed and IG Stories? Why or why not?',
          note: 'Ask learners to name one placement difference before opening the gallery. Emphasize that the gallery is a teaching illustration, not official screenshots.' },
        { type: 'concept', kicker: 'Mechanism · Product map + placements', time: '6 min', title: 'The TikTok product map + a 20-format gallery',
          formula: 'Placement → Creative specs → User action → Measurement event',
          points: ['TikTok products and 2025 updates: Purchase / Lead replace some legacy event names; since 2025-07, GMV Max is the default and only supported campaign type for TikTok Shop Ads; Catalog Ads / Video Shopping Ads consolidation.', 'Four conversion paths: on-platform purchase, leads, App installs, and add-to-cart / product page. Check the matching event and optimization goal for each path.', 'The gallery contains 20 formats: TikTok 10, Google 4 (including YouTube), Meta 4, and Amazon 2. Different placements mean different creative, CTA, and measurement.'],
          example: 'Example: TikTok In-Feed relies on sound and a first-3-second hook. Skippable YouTube pre-roll must hold attention through the first 5 seconds. On Amazon product pages, purchase intent is high, so lead with price and reviews.',
          note: 'Keep the version updates brief. The main goal is to build the habit of checking placement rules before choosing creative.' },
        { type: 'lab', kicker: 'Interaction · 20-format gallery', time: '10 min', title: 'Open the gallery: pick placements and build a selection card',
          predict: 'For brand awareness vs. direct sales, which two platforms or placements would you choose? Write your choices and reasons, then check the gallery.',
          steps: ['Browse the TikTok 10 formats and their creative specs, CTAs, and interactions, such as skipping, carousels, LIVE, and app installs.', 'Compare mainstream Google, Meta, and Amazon placements. Each group selects 2 platforms × 3 placements.', 'Build a placement selection card: objective / placement / creative / measurement / tracking.'],
          lab: 'Ad Format Gallery (20 Formats)',
          note: 'Work in groups; do not click through every format as a whole class. Each group reports just one placement and one sentence on “why not the other one.”' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'Placement determines creative grammar',
          takeaways: ['Placement determines creative grammar. The same video cannot simply be resized and reused.', 'Choose the platform, then the placement. Consider user intent, creative specs, user actions, and measurement.', 'TikTok naming and products change. Rely on the latest official documentation; course examples are simplified for teaching.'],
          exit: 'For a fictional brand, choose 2 platforms and 3 placements, and write one sentence of justification.',
          deliverable: 'Create a one-page placement selection card: objective / creative / CTA / measurement / tracking.',
          note: 'At wrap-up, remind learners that creative quality is not about flashiness. It is about fit with the placement and the objective.' }
      ]
    },
    {
      id: 'm13', code: 'M13', short: 'Final Quiz, Exercises & Wrap-up', tab: 'Final review',
      slides: [
        { type: 'cover', kicker: 'Opening · Core question', time: '2 min', title: 'How do the 13 modules fit into one body of knowledge you can prove you own?',
          lead: 'The finale is not another recap to memorize. Use a quiz to find gaps and exit tickets to prove you can make the call.',
          prompt: '1 minute: without opening the book, write down one topic you feel most confident about and one you feel least confident about.',
          note: 'Invite two learners to share their most and least confident topics, then revisit them at the end of the wrap-up.' },
        { type: 'concept', kicker: 'Mechanism · Three chains, one course', time: '4 min', title: 'Metric chain, attribution chain, data chain: three lines that tie together all 13 modules',
          formula: 'Metric chain: impression → click → conversion → ROAS / iROAS  |  Attribution chain: touchpoint → window → model → incrementality  |  Data chain: trigger → event → deduplication → reconciliation',
          points: ['First, explain the definitions. Then calculate correctly. Finally, turn insight into engineering or business action. Mastery requires all three layers.', 'The 20-question final quiz identifies weak competency areas. For each missed question, go back to the module; do not just memorize the answer choice.', 'The 24-item skills self-check, 3 comprehensive exercises, and 12-stop journey of one order are the threads that stitch all 13 modules together.'],
          example: 'Example: if you miss a sample-size question, do not just memorize the answer. Return to M08 and run the “halve MDE → about 4× the sample” lab.',
          note: 'Draw the three chains on the board and place each module back onto them. This is the course’s “compression pack”; have learners retell it after class.' },
        { type: 'lab', kicker: 'Interaction · Final quiz', time: '12 min', title: 'Use the quiz and error review to pinpoint your next step',
          predict: 'First guess: which two competency areas are your weakest? After the quiz, compare your guess with the results.',
          steps: ['Complete the 20-question final quiz on your own (you may consult the glossary appendix), then review your missed questions.', 'Redo only the questions you missed. Choose 1 of the 3 comprehensive exercises and explain it aloud to a partner.', 'Return to the skills self-check and pick 3 gaps to close, each with an action you can verify within 7 days.'],
          lab: '20-Question Final Quiz + Error Review',
          note: 'The 20 questions may be open-book. Ask learners to classify each miss as a concept, calculation, or reading error.' },
        { type: 'exit', kicker: 'Wrap-up · Exit ticket', time: '2 min', title: 'For your next step, set just one verifiable action',
          takeaways: ['Knowing formulas ≠ knowing how to judge. Mastery means you can explain, calculate, and apply.', 'Missed questions are navigation. Go back to the module and its lab, then return and redo only the missed questions.', 'Set only 1–3 verifiable actions for your next step. Do not write a list of 13 wishes.'],
          exit: 'Write down 1 module to review this week and 1 action to verify your progress.',
          deliverable: 'Complete the 24-item skills self-check and the 3 comprehensive exercises. See the Instructor Guide for the course project.',
          note: 'Circle back to the opening “most confident / least confident” topics and ask learners to name one thing that changed.' }
      ]
    }
  ];

  var flat = [];
  DECKS.forEach(function (deck) {
    deck.slides.forEach(function (slide, si) { flat.push({ deck: deck, slide: slide, si: si }); });
  });

  var pos = 0, notesOn = true;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function persist() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ pos: pos, notes: notesOn })); } catch (e) {}
  }
  function restoreState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY); if (!raw) return null;
      var v = JSON.parse(raw);
      if (v && typeof v.pos === 'number' && v.pos >= 0 && v.pos < flat.length) {
        pos = v.pos; notesOn = v.notes !== false; return v;
      }
    } catch (e) {}
    return null;
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function slideHtml(deck, slide, si, print) {
    var meta = '<div class="dk-meta"><span class="dk-code">' + deck.code + '</span><span class="dk-kicker">' + esc(slide.kicker) + '</span><span class="dk-time">' + esc(slide.time) + '</span></div>';
    var title = '<h2 class="dk-title">' + esc(slide.title) + '</h2>';
    var note = '<p class="dk-slide-note"><b>' + esc(UI.noteLabel) + '</b>' + esc(slide.note) + '</p>';
    if (slide.type === 'cover') {
      return meta + title + '<p class="dk-lead">' + esc(slide.lead) + '</p><div class="dk-prompt"><b>' + esc(UI.predictLabel) + '</b>' + esc(slide.prompt) + '</div>' + note;
    }
    if (slide.type === 'concept') {
      var points = '<ul class="dk-points">' + slide.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      return meta + title + (slide.formula ? '<div class="dk-formula">' + esc(slide.formula) + '</div>' : '') + points + (slide.example ? '<div class="dk-example">' + esc(slide.example) + '</div>' : '') + note;
    }
    if (slide.type === 'lab') {
      var steps = '<ul class="dk-points">' + slide.steps.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      var links = '<div class="dk-links"><span class="dk-lab-name">' + esc(UI.labLabel) + ' · ' + esc(slide.lab) + '</span>' +
        '<a class="dk-link primary" href="' + LEARNER + '#' + deck.id + '" target="_blank" rel="noopener">' + esc(UI.openLab) + ' →</a>' +
        '<a class="dk-link ghost" href="' + INSTRUCTOR + '#lesson-' + deck.id + '" target="_blank" rel="noopener">' + esc(UI.lesson) + ' ↗</a></div>';
      return meta + title + '<div class="dk-predict"><b>' + esc(UI.predictLabel) + '</b>' + esc(slide.predict) + '</div>' + steps + links + note;
    }
    var exitPoints = '<ul class="dk-points">' + slide.takeaways.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
    var exitBox = '<div class="dk-exit"><b>' + esc(UI.exitLabel) + '</b>' + esc(slide.exit) + '</div>';
    var taskBox = '<div class="dk-deliverable"><b>' + esc(UI.deliverableLabel) + '</b>' + esc(slide.deliverable) + '</div>';
    var selfLink = '<div class="dk-links"><a class="dk-link ghost" href="' + LEARNER + '#' + deck.id + '" target="_blank" rel="noopener">' + esc(UI.selfcheck) + ' →</a></div>';
    return meta + title + exitPoints + exitBox + taskBox + selfLink + note;
  }

  function slideClass(slide) { return 'deck-slide dk-' + slide.type; }

  function renderTabs() {
    var tabs = el('deck-tabs'); if (!tabs) return;
    tabs.innerHTML = DECKS.map(function (d) {
      return '<button type="button" class="deck-tab" role="tab" id="dk-tab-' + d.id + '" aria-selected="false" aria-controls="deck-slide" data-mod="' + d.id + '"><b>' + d.code + '</b><span>' + esc(d.tab) + '</span></button>';
    }).join('');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-mod]') : null; if (b) goModule(b.getAttribute('data-mod'), true);
    });
  }

  function renderOutline() {
    var box = el('deck-outline'); if (!box) return;
    box.innerHTML = DECKS.map(function (d) {
      return '<button type="button" class="deck-ocard" data-mod="' + d.id + '"><span class="dk-ocard-top"><b>' + d.code + '</b><span>4 cards →</span></span><h3>' + esc(d.short) + '</h3><p>' + esc(d.slides[0].title) + '</p></button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-mod]') : null; if (b) goModule(b.getAttribute('data-mod'), true);
    });
  }

  function renderPrint() {
    var box = el('deck-print'); if (!box) return;
    box.innerHTML = flat.map(function (it) {
      return '<article class="' + slideClass(it.slide) + ' dk-print-slide" data-mod="' + it.deck.id + '" data-slide="' + it.si + '">' + slideHtml(it.deck, it.slide, it.si, true) + '</article>';
    }).join('');
  }

  function render() {
    var it = flat[pos]; if (!it) return;
    var stage = el('deck-slide'); if (!stage) return;
    stage.className = slideClass(it.slide);
    stage.innerHTML = slideHtml(it.deck, it.slide, it.si, false);
    var posEl = el('dk-pos'); if (posEl) posEl.textContent = (pos + 1) + ' / ' + flat.length;
    var bar = el('dk-bar'); if (bar) bar.style.width = ((pos + 1) / flat.length * 100).toFixed(2) + '%';
    var label = el('dk-module-label'); if (label) label.textContent = it.deck.code + ' · ' + it.deck.short;
    var prev = el('dk-prev'), next = el('dk-next');
    if (prev) prev.disabled = pos === 0;
    if (next) next.disabled = pos === flat.length - 1;
    $$('#deck-tabs .deck-tab').forEach(function (b) {
      var on = b.getAttribute('data-mod') === it.deck.id;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.deck-ocard').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mod') === it.deck.id); });
    var noteEl = el('deck-note-text'); if (noteEl) noteEl.textContent = it.slide.note;
    var notes = el('deck-notes'); if (notes) notes.hidden = !notesOn;
    var nbtn = el('dk-notes-toggle');
    if (nbtn) {
      nbtn.setAttribute('aria-pressed', notesOn ? 'true' : 'false');
      nbtn.textContent = notesOn ? nbtn.getAttribute('data-on') : nbtn.getAttribute('data-off');
    }
    persist();
  }

  function go(delta) {
    var n = Math.min(flat.length - 1, Math.max(0, pos + delta));
    if (n !== pos) { pos = n; render(); }
  }
  function goModule(id, scroll) {
    var i = flat.findIndex(function (it) { return it.deck.id === id; });
    if (i === -1) return;
    pos = i; render();
    if (scroll) {
      var stage = el('deck-stage');
      if (stage) stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }
  function toggleNotes() { notesOn = !notesOn; render(); }
  function isFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFullscreen() {
    var root = document.documentElement;
    if (!isFullscreen()) {
      var req = root.requestFullscreen || root.webkitRequestFullscreen;
      if (req) { try { var p = req.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    } else {
      var exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) { try { exit.call(document); } catch (e) {} }
    }
  }
  function syncFullscreen() {
    var on = isFullscreen();
    document.body.classList.toggle('is-presenting', on);
    var btn = el('dk-full');
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? btn.getAttribute('data-off') : btn.getAttribute('data-on');
    }
  }

  function init() {
    var stage = el('deck-slide'); if (!stage) return;
    renderTabs(); renderOutline(); renderPrint();
    restoreState();
    render();
    var prev = el('dk-prev'), next = el('dk-next');
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    var notesBtn = el('dk-notes-toggle'); if (notesBtn) notesBtn.addEventListener('click', toggleNotes);
    var fullBtn = el('dk-full'); if (fullBtn) fullBtn.addEventListener('click', toggleFullscreen);
    var printBtn = el('dk-print-btn'); if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    syncFullscreen();
    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target || {};
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
      else if (e.key === 'Home') { e.preventDefault(); pos = 0; render(); }
      else if (e.key === 'End') { e.preventDefault(); pos = flat.length - 1; render(); }
      else if (e.key === 'n' || e.key === 'N') { e.preventDefault(); toggleNotes(); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
    });
  }

  init();
})();
