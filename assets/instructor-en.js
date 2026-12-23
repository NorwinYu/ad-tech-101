/* ============================================================
   Ad Tech 101 · Instructor Guide: Scheduling, Lesson Plans & Assessment
   ============================================================ */
(function initInstructorGuide() {
  'use strict';
  var LEARNER = '../index.html';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (id) { return document.getElementById(id); };

  var UI = {
    minute: 'min',
    goals: 'Learning objectives',
    stage: 'Stage',
    time: 'Time',
    teacher: 'What the instructor does',
    student: 'What learners do',
    discuss: 'Class discussion',
    pitfall: 'Common pitfalls',
    task: 'Post-class task: ',
    assess: 'Assessment: ',
    open: 'Open learner edition'
  };

  var PLANS = {
    workshop: {
      label: '6 hours · Hands-on workshop',
      meta: '6 sessions · 360 minutes total · Core journey only; suits a one-day workshop or internal introduction',
      note: 'The hands-on workshop does not replace systematic study: M04 Account Structure & Campaign Objectives, M07 Targeting & Audiences, the experiment-statistics details in M08, and the terminology framework in M11 / M12 are recommended as pre-reading and take-home work. For a formal course, choose the 18h or 30h plan.',
      sessions: [
        { n: 1, min: 50, mods: 'Introduction · M01 · M02', focus: 'Ecosystem map + the 9-step journey; deliverable: a one-page diagram of the 5 roles and three flows. Pre-read M04 / M07.' },
        { n: 2, min: 70, mods: 'M03 · M05 (part 1)', focus: 'Ad system animation (predict–observe–explain) + eCPM auction; deliverable: predict the winners in 2 setups and explain them with eCPM.' },
        { n: 3, min: 70, mods: 'M05 (part 2) · M06', focus: 'Budget pacing + ROAS decomposition; deliverable: calculate one break-even ROAS and make one pacing choice.' },
        { n: 4, min: 70, mods: 'M08 · M09 (part 1)', focus: 'Attribution models / incrementality lab + event model and deduplication; deliverable: explain one reconciliation gap and write one event field.' },
        { n: 5, min: 60, mods: 'M09 (part 2) · M10', focus: 'Traffic integrity desk + before/after consent comparison; deliverable: classify 4 samples and write one consent check.' },
        { n: 6, min: 40, mods: 'M12 · M13', focus: 'Gallery of 20 formats + 20-question quiz (can be assigned after class); deliverable: one placement choice and a list of missed questions.' }
      ]
    },
    standard: {
      label: '18 hours · Standard course',
      meta: '12 sessions × 90 minutes · Covers all 13 modules and the glossary appendix · Suits bootcamps and short semester courses',
      note: 'We recommend assigning the 3 capstone exercises and the one-page experiment design as take-home work; to add a course project, upgrade to the 30h plan or extend the 90 minutes in M13 into project presentations.',
      sessions: [
        { n: 1, min: 90, mods: 'Introduction · M01 · M02', focus: 'Build the full picture from one ecosystem map and the 9-step journey; deliverable: ecosystem role cards + a journey prediction.' },
        { n: 2, min: 90, mods: 'M03', focus: 'Ad system animation (single-step replay) + the three networks; deliverable: a 6-stage diagram of one impression.' },
        { n: 3, min: 90, mods: 'M04 · M05 (part 1)', focus: 'Account structure, translating objectives, eCPM derivation and bidding; deliverable: business goal → optimization-event setup + 2 bidding predictions.' },
        { n: 4, min: 90, mods: 'M05 (part 2)', focus: 'Budget pacing + OpenRTB auction lab; deliverable: the winner, clearing price, and one supply-chain issue.' },
        { n: 5, min: 90, mods: 'M06', focus: 'Metric relationships + ROAS decomposition + break-even line; deliverable: a break-even ROAS card for your own business.' },
        { n: 6, min: 90, mods: 'M07 · M08 (part 1)', focus: 'Targeting and audience pools + attribution models / windows / incrementality lab; deliverable: an explanation of model differences.' },
        { n: 7, min: 90, mods: 'M08 (part 2)', focus: 'Experiment design and statistics + sample-size lab; deliverable: a one-page experiment design (H₀, MDE, sample size, α, power).' },
        { n: 8, min: 90, mods: 'M09 (part 1)', focus: 'Event model, Pixel / Events API, ttclid, event_id, consent; deliverable: a minimal event spec.' },
        { n: 9, min: 90, mods: 'M09 (part 2)', focus: 'Traffic integrity desk, anti-fraud governance loop, reconciliation bridge; deliverable: sample verdicts + reconciliation steps.' },
        { n: 10, min: 90, mods: 'M10 · M11', focus: 'Before/after consent comparison + the 3-step troubleshooting case; deliverable: a 5-sentence investigation report.' },
        { n: 11, min: 90, mods: 'M12', focus: 'TikTok products and the 2025 naming update + gallery of 20 formats; deliverable: a 2-platform, 3-placement comparison card.' },
        { n: 12, min: 90, mods: 'M13', focus: 'The 20-question final quiz, reviewing missed questions, and capstone exercises; deliverable: a skills self-check and a next-step learning plan.' }
      ]
    },
    semester: {
      label: '30 hours · Semester course',
      meta: '15 sessions × 120 minutes · Deep dives into every topic plus a course project · Suits semester courses and systematic internal training',
      note: 'See “Assessment & Grading” for the course-project requirements; you can extend session 15 into a 2-week project showcase, or split each weekly 120 minutes into two 60-minute sessions.',
      sessions: [
        { n: 1, min: 120, mods: 'Introduction · M01 · M02', focus: 'The three ecosystem flows, the 9-step journey and RACI; deliverable: ecosystem role cards + describe one campaign in your own business.' },
        { n: 2, min: 120, mods: 'M03 · M04', focus: 'Retrieval / ranking / auction / feedback + account structure and objective translation; deliverable: a journey diagram + configuration table.' },
        { n: 3, min: 120, mods: 'M05 (part 1)', focus: 'eCPM derivation, first-price / second-price / generalized auctions, billing and pacing lab; deliverable: an auction explanation and break-even calculation.' },
        { n: 4, min: 120, mods: 'M05 (part 2)', focus: 'OpenRTB data model, the 6-step RTB timeline, tmax / bid floor / Deals, Header Bidding, ads.txt / schain; deliverable: an analysis of one auction scenario.' },
        { n: 5, min: 120, mods: 'M06', focus: 'Metrics lab + ROAS decomposition + the boundary between gross margin and iROAS; deliverable: a complete metrics diagnostic table.' },
        { n: 6, min: 120, mods: 'M07', focus: 'The five-layer audience pool, Lookalike seeds, exclusions and frequency, privacy impact on targeting; deliverable: a three-layer audience test plan.' },
        { n: 7, min: 120, mods: 'M08 (part 1)', focus: 'Attribution touchpoints / windows / models; incrementality lab; platform attribution vs iROAS; deliverable: a model comparison along one journey.' },
        { n: 8, min: 120, mods: 'M08 (part 2)', focus: 'Experiment design and statistics (hypotheses, α / power, MDE, sample size, SRM and other pitfalls); deliverable: an actionable one-page experiment plan.' },
        { n: 9, min: 120, mods: 'M09 (part 1)', focus: 'Event model, three reporting paths, ttclid / event_id, consent and deduplication; deliverable: an event spec and acceptance assertions.' },
        { n: 10, min: 120, mods: 'M09 (part 2)', focus: 'Anti-fraud: GIVT / SIVT, seven techniques, six layers of signals, traffic integrity desk, governance loop; deliverable: case analysis and recommended actions.' },
        { n: 11, min: 120, mods: 'M10', focus: 'GDPR / CCPA / ATT / SKAN / AdAttributionKit / ITP; the consent state machine and data strategy; deliverable: a consent acceptance checklist.' },
        { n: 12, min: 120, mods: 'M11', focus: 'The 10-point reconciliation checklist, the 150 vs 110 reconciliation bridge, runbooks for five failure classes, investigation report; deliverable: a full report and peer review.' },
        { n: 13, min: 120, mods: 'M12 (part 1)', focus: 'TikTok product map, the four conversion paths, 2025 events and GMV Max; deliverable: an objective–event–tracking mapping table.' },
        { n: 14, min: 120, mods: 'M12 (part 2)', focus: 'Gallery of 20 formats, platform placement comparison, and a placement-selection workshop; deliverable: a placement selection card and a short presentation.' },
        { n: 15, min: 120, mods: 'M13 · Course project', focus: 'The 20-question quiz, review of the 3 capstone exercises, project presentations and course recap; deliverable: a skills self-check and a capstone project.' }
      ]
    }
  };

  var LESSONS = [
    {
      id: 'm1', code: 'M01', title: 'The Ad Ecosystem Map', time: 'Suggested: 45 min',
      q: 'Which roles sit behind a single ad impression? How do money, content, and data flow?',
      goals: ['Explain, on one diagram, who does what among advertisers, platforms, users, and intermediaries', 'Explain which problem DSPs, SSPs, AdX, MMPs, CMPs, and verification vendors each solve, and for whom', 'Place a new term correctly on the ecosystem map'],
      flow: [
        ['Introduction', 5, 'Ask: “How many companies does it take to place one ad?” Have learners first write down 2–3 roles', 'Write down your own answer; hold off on discussion'],
        ['Interaction', 12, 'Project the ad ecosystem map and ask 2–3 learners to click roles; follow up: “Who does this role serve?”', 'Click roles and note where your prediction differed'],
        ['Deep dive', 15, 'Walk through the roles along the three flows — money, impressions, and data; distinguish walled gardens from open programmatic', 'Annotate the three flows and roles on the handout'],
        ['Discussion', 8, '“Can’t the advertiser just pay the platform directly?” Guide learners to name the two kinds of friction', 'Groups give one concrete example'],
        ['Wrap-up', 5, 'Summarize in 3 sentences; assign an exit ticket: place any new term on the map', 'Complete the exit ticket and explain one role using the map']
      ],
      discuss: ['Which kind of “friction” do agencies, DSPs, SSPs, AdX, and verification vendors each solve?', 'Why does the same “platform” play a different role in a walled garden versus open programmatic?'],
      pitfall: 'Treating “the platform” as a single role; overlooking intermediaries such as MMPs, CMPs, and verification vendors.',
      task: 'Pick one advertising term you have heard and explain which problem it solves and for whom on the ecosystem map.',
      assess: 'Self-check 1; in-class exit ticket'
    },
    {
      id: 'm2', code: 'M02', title: 'The End-to-End Campaign Journey', time: 'Suggested: 45 min',
      q: 'What are the 9 steps from objective to post-campaign review, and which steps set the ceiling?',
      goals: ['Recite the 9-step campaign flow and the deliverable of each step', 'Describe the RACI split across roles', 'Identify which steps to inspect when diagnosing “why isn’t it delivering / why can’t I spend the budget?”'],
      flow: [
        ['Introduction', 4, 'Give a “budget won’t spend” scenario and ask where it most likely got stuck', 'Write down one guess'],
        ['Interaction', 12, 'Play the 9-step flow; pause at “Objective / Budget / Targeting / Creative” and ask “Which 4 steps set the ceiling?”', 'Follow along and mark the 4 ceiling-setting steps'],
        ['Deep dive', 12, 'Explain the 4 pre-launch gates, the learning phase, and the campaign lifecycle; stress that “created ≠ will deliver”', 'Write the owner of each step on the flow diagram'],
        ['Discussion', 10, 'Hand out a failure case with one clue each for budget, targeting, bid, and review', 'Groups decide which step to check first and cite the evidence'],
        ['Wrap-up', 7, 'Reinforce “the first 4 steps set the ceiling; the last 5 determine actual delivery”; assign the task', 'Exit ticket: put the 9 steps in your own words']
      ],
      discuss: ['What does each of the 4 pre-launch gates filter out? If the wrong creative was uploaded, which of the 9 steps shows symptoms first?', 'Why shouldn’t you “change the bid today, swap the creative tomorrow, and change the audience the day after”?'],
      pitfall: 'Assuming that “created” means “delivering”; confusing the learning phase with the review period.',
      task: 'Compress the 9-step journey into a hand-drawn poster or sticky-note map of no more than 6 nodes, and bring it to the next class.',
      assess: 'Self-check 2; flow-diagram exit ticket'
    },
    {
      id: 'm3', code: 'M03', title: 'Inside the Ad System: How an Impression Gets Chosen', time: 'Suggested: 90 min',
      q: 'What happens in the few hundred milliseconds between a page refresh and an ad appearing?',
      goals: ['Describe the 4 pre-launch gates and each stage of the real-time pipeline', 'Use eCPM to explain retrieval, ranking, and auction filtering', 'Explain why production systems need coarse ranking, multi-path retrieval, and feedback learning'],
      flow: [
        ['Introduction', 6, 'Ask “What decisions does the system make between you refreshing and seeing an ad?” Give 60 seconds to write answers', 'Quickly write down the steps'],
        ['Interaction', 20, 'Play the full ad-system animation first and ask learners what they observed; then replay step by step, pausing at ranking and auction', 'Record each stage’s inputs / outputs and compare with your guess'],
        ['Deep dive', 20, 'Walk through retrieval → coarse ranking → fine ranking → auction filtering → rendering → feedback learning; stress estimates and calibration', 'Mark pCTR / pCVR / eCPM on the diagram'],
        ['Discussion', 14, 'Look at the three networks (online / nearline / offline); ask “Why is feedback learning delayed?”', 'In groups, give one task for each network'],
        ['Practice', 20, 'Give three “estimate is off” cases (pCTR too high / pCVR too low / frequency cap hit) and have groups mark on the flow where each ad is filtered or re-ranked', 'In pairs, trace “estimates → eCPM → ranking → filtering” for one case'],
        ['Wrap-up', 10, 'Retell why one winner won, using the flow diagram; preview M05', 'Exit ticket: write down 3 reasons an ad can be blocked']
      ],
      discuss: ['Why doesn’t the ad with the highest eCPM always get shown?', 'What tasks suit online, nearline, and offline computation respectively?'],
      pitfall: 'Treating ad serving as a single ranking step; assuming pCTR is historical CTR.',
      task: 'Draw a diagram of “one impression” with at least 6 stages and one input and output for each.',
      assess: 'Self-check 3; exit ticket; Quiz Q3'
    },
    {
      id: 'm4', code: 'M04', title: 'Account Structure & Campaign Objectives', time: 'Suggested: 45 min',
      q: 'How do you translate a business goal into the platform’s optimization event? What symptoms do common misconfigurations cause?',
      goals: ['Distinguish the responsibilities of Campaign / Ad Group / Ad', 'Translate “sell products / generate leads / drive installs” into optimization events and billing methods', 'Recognize common misconfigurations and learning-phase traps'],
      flow: [
        ['Introduction', 4, '“To clear 1,000 pairs of shoes from inventory, which objective would you pick in the platform UI?” Collect gut reactions', 'Write down one platform setup'],
        ['Interaction', 10, 'Open the account-structure tree and click through each level to see available settings and naming examples', 'Compare with your setup and note the differences'],
        ['Deep dive', 14, 'Business goal → Objective → Optimization Event → billing method; cover the TikTok 2025 naming (Purchase / Lead)', 'Complete an objective translation table'],
        ['Discussion', 10, 'Give 3 misconfiguration cases (optimizing for Pageview to sell products, missing value, mixed objectives)', 'Groups diagnose the symptom and the fix'],
        ['Wrap-up', 7, 'Why you shouldn’t make frequent changes during the learning phase; reinforce “created ≠ will deliver”', 'Exit ticket: translate one of your own business goals']
      ],
      discuss: ['Why is “billed by click” not the same as “optimizing for clicks”?', 'What happens when the optimization event is too far from the money?'],
      pitfall: 'Conflating the billing event with the optimization event; ignoring the learning phase.',
      task: 'Turn a real or fictional business goal into a setup: objective / optimization event / bid strategy / billing method / success metric.',
      assess: 'Self-check 4; objective translation table'
    },
    {
      id: 'm5', code: 'M05', title: 'Auctions, Billing & Programmatic Trading', time: 'Suggested: 120 min (can split into two sessions)',
      q: 'How does eCPM decide who wins? Why isn’t the bid the actual price paid? And how does the open internet buy and sell ads?',
      goals: ['Derive eCPM for CPC / CPA bids and distinguish the bid from the billing event', 'Explain how first-price / second-price auctions, bid floors, and budget pacing affect delivery', 'Read the key OpenRTB fields and the tmax / latency budget, and understand the role of ads.txt / schain'],
      flow: [
        ['Introduction', 6, 'Bid ¥2, pCTR 3%, pCVR 5% — first guess eCPM and who wins', 'Calculate independently, then vote by show of hands'],
        ['Interaction', 20, 'Use the eCPM auction simulator to vary CPM / CPC / CPA bids and pCTR / pCVR, and watch the winner', 'Record 3 sets of parameters and results'],
        ['Deep dive', 18, 'Derive eCPM; compare first-price / second-price / generalized auctions; explain “bid ≠ actual payment”', 'Correct your warm-up calculation'],
        ['Interaction', 14, 'Budget pacing lab: standard vs accelerated, budgets of 1k / 6k / 20k; ask “Why does running out early hurt the evening?”', 'Predict the exhaustion time and verify'],
        ['Discussion', 12, 'Case: two platforms report different order counts — how do auction rule differences create reporting differences?', 'Explain with the formula and propose one validation method'],
        ['Practice', 30, 'OpenRTB auction lab: vary 3 DSPs’ bids / latency, tmax, bid floor, at 1/2; verify why DSP C, at 130ms latency, does not bid', 'In pairs, record the winner and clearing price for 3 scenarios'],
        ['Wrap-up', 20, 'Connect the 6-step RTB timeline, Deal types, tail latency, and the consent signal', 'Exit ticket: explain in 4 sentences “why the bid is not the clearing price”']
      ],
      discuss: ['Why do DSPs do bid shading in a first-price auction?', 'What do tmax and the timeout budget mean for user experience and platform revenue respectively?', 'Why does the programmatic market need ads.txt, sellers.json, and schain?'],
      pitfall: 'Treating eCPM as the amount actually charged; confusing first-price, second-price, and generalized auctions; assuming a late bid will be “waited for”.',
      task: 'Describe an auction scenario with 3 DSPs and 120ms tmax; state the winner, the clearing price, and at least one optimization action.',
      assess: 'Self-check 5; Quiz Q3, 14–18; auction experiment record'
    },
    {
      id: 'm6', code: 'M06', title: 'Core Metrics & ROAS', time: 'Suggested: 60 min',
      q: 'What question does each of CTR, CVR, and ROAS answer? Does a healthy ROAS mean you’re making money?',
      goals: ['Distinguish CTR / CVR / CPM / CPC / CPA / ROAS / iROAS', 'Break ROAS into actionable levers and calculate break-even ROAS', 'Use the funnel to diagnose “high clicks, low conversions”'],
      flow: [
        ['Introduction', 5, 'Quick calculation: CPM ¥12, CTR 2%, CVR 3.84% → guess CPA and ROAS', 'Calculate independently'],
        ['Interaction', 15, 'Metrics lab: change impressions / clicks / conversions / spend / revenue and watch how the 6 metrics interact', 'Record two patterns of change'],
        ['Deep dive', 15, 'Derive the metric relationships; stress that ROAS = attributed revenue ÷ spend, not profit', 'Correct your warm-up calculation and wording'],
        ['Interaction', 12, 'ROAS Deconstruction Lab: vary gross margin, CPM, CTR, CVR, and AOV; look at the break-even line and the ¥1,000 ledger', 'Find the threshold where ROAS goes from profitable to unprofitable'],
        ['Discussion', 8, 'For a funnel with “high CTR, low CVR”, which part would you check first?', 'Use the funnel diagram to propose a set of diagnostic actions'],
        ['Wrap-up', 5, 'Summary: check gross margin and break-even ROAS first, then ROAS', 'Exit ticket: calculate a break-even line for your own business']
      ],
      discuss: ['Why could an ROAS of 3.5 still be unprofitable?', 'If revenue doubles with the same spend, does a doubled ROAS prove the ads are more effective?'],
      pitfall: 'Treating ROAS as a profit multiple; looking only at CTR and not CVR; ignoring refunds and costs.',
      task: 'Pick a product category; provide AOV, gross margin, CTR, CVR, and CPM, then calculate break-even ROAS and current CPA.',
      assess: 'Self-check 6; Quiz Q1, 2, 8, 10'
    },
    {
      id: 'm7', code: 'M07', title: 'Targeting & Audiences', time: 'Suggested: 45 min',
      q: 'Is tighter targeting always better? How do you trade off scale, cost, and privacy?',
      goals: ['Distinguish broad targeting, interest / behavior targeting, Lookalikes, retargeting, and exclusions', 'Explain what data each targeting type needs and which stage it suits', 'Explain the downsides of a narrow audience: higher CPMs and too few samples to learn from'],
      flow: [
        ['Introduction', 4, '“Would it be better to target only women aged 25–30 in Shanghai who recently bought running shoes and viewed 3 competitor products?”', 'Vote and explain your reasoning'],
        ['Interaction', 12, 'Audience pool interactive: explore the size, required data, and best stage for each of the 5 audience pools', 'Record the input data and use case for each layer'],
        ['Deep dive', 12, 'Targeting is a filter; the scale × precision × cost trade-off; how signals change under privacy constraints', 'Draw your own targeting funnel'],
        ['Discussion', 10, 'Case: why does choosing “sweepstakes entrants” as a Lookalike seed perform poorly?', 'Groups propose better seed criteria'],
        ['Wrap-up', 7, 'Exclusions and frequency matter just as much; revisit privacy (setting up M10)', 'Exit ticket: write a “broad-to-narrow” test plan']
      ],
      discuss: ['Why does Lookalike quality depend on the seed rather than its size?', 'Why is stacking 6 targeting conditions in one ad group usually a bad idea?'],
      pitfall: 'Equating “precise” with “good”; overlooking exclusions for existing customers and frequency caps.',
      task: 'For a cold-start product, write a three-layer audience test — broad / interest-and-behavior / Lookalike — and give each layer one metric to watch.',
      assess: 'Self-check 7; audience test plan'
    },
    {
      id: 'm8', code: 'M08', title: 'Attribution, Measurement & Experiment Design', time: 'Suggested: 120 min (can split into two sessions)',
      q: 'Whose order is this? Is the incrementality behind platform-attributed results real? How can you prove it?',
      goals: ['Explain touchpoints, windows, common attribution models, and their biases', 'Distinguish platform-attributed ROAS from iROAS, and evaluate incrementality with a controlled experiment', 'Design for sample size, MDE, and α / power, and recognize traps such as SRM and peeking'],
      flow: [
        ['Introduction', 6, '“Day 0: TikTok click. Day 2: Google click. Day 4: Meta impression. Day 5: purchase. Who gets the order?”', 'Write down your choice and reasoning'],
        ['Interaction', 16, 'Attribution model animation: switch among last-click / linear / view-through and change the window; watch credit shift', 'Record the assumptions and blind spots of each model'],
        ['Deep dive', 14, 'The three elements — touchpoint / window / model; attributed revenue ≠ incremental; when you need iROAS', 'Summarize “the limits of platform attribution” in one sentence'],
        ['Interaction', 14, 'Incrementality lab: randomization, sample size, conversion rate, and spend; compare platform ROAS with iROAS', 'Predict the result and verify'],
        ['Discussion', 10, 'Why does “sales rose after the ads” not prove the ads worked?', 'Groups design an experiment that can answer a causal question'],
        ['Practice', 40, 'Sample size and power lab: vary MDE, α, power, and daily traffic; calculate per-group sample and days; ask “Why does halving MDE quadruple the sample?”', 'Complete 2 one-page experiment designs'],
        ['Wrap-up', 20, 'A p-value is not the probability that H₀ is true; check for SRM first; traps such as peeking / multiple comparisons / novelty effects', 'Exit ticket: write a testable hypothesis and a sample size']
      ],
      discuss: ['When are platform-attributed ROAS and iROAS each overestimated / underestimated?', 'Does p = 0.03 tell you how large the effect is?'],
      pitfall: 'Treating attributed revenue as incremental; treating statistical significance as business value; stopping an experiment as soon as it looks significant.',
      task: 'Write a one-page experiment design for a campaign optimization idea: H₀ / H₁, primary metric, MDE, sample size, α, power, analysis plan, and decision threshold.',
      assess: 'Self-check 8; Quiz Q4, 11–13; one-page experiment design'
    },
    {
      id: 'm9', code: 'M09', title: 'Tracking, Data Pipelines & Anti-Fraud', time: 'Suggested: 120 min (can split into two sessions)',
      q: 'How does the ad system “see” a conversion? And how do you spot fake traffic?',
      goals: ['Explain the differences between Pixel / Events API / MMP and when to use each', 'Explain the roles of ttclid, event_id, hashed PII, and consent state in the data pipeline', 'Identify GIVT / SIVT signals and design a governance loop across pre-bid, real-time, and post-bid'],
      flow: [
        ['Introduction', 6, '“TikTok reports 150 orders; your own backend shows 110 — what do you fix first?”', 'Write down your first step and why'],
        ['Interaction', 18, 'Three data-path animations + two-path deduplication: follow the same event from Pixel / API to the platform; observe results when event_id matches / doesn’t match', 'Predict deduplication outcomes and record the fields'],
        ['Deep dive', 16, 'Event model, ttclid → cookie → callback, deduplication, anonymous ID and hashed PII, consent signals', 'Draw the minimum fields of an event payload'],
        ['Discussion', 10, 'Use the 150 vs 110 reconciliation bridge to break the gap into metric definitions, latency, cross-device, duplicate counting, and more', 'Groups decide which side should count each source of discrepancy'],
        ['Practice', 30, 'Traffic integrity desk: normal users / data-center crawlers / click farms / ad stacking; inspect the 6 signal layers; combine with CTIT, D7 retention, and CTR', 'Groups draw a conclusion for each sample and cite the evidence'],
        ['Deep dive', 14, 'GIVT / SIVT / fraud; click injection and click flooding; valid HMAC signatures don’t prove a real user; governance loop and appeals', 'Revise the group’s conclusions'],
        ['Discussion', 14, '“High CTR + low retention + very short CTIT” — what is this? Is a callback with a valid signature always safe?', 'Agree on next actions and an evidence checklist'],
        ['Wrap-up', 12, 'Summarize the acceptance checklist (12 items) and reconciliation steps; stress consent and data minimization', 'Exit ticket: write one event-acceptance assertion']
      ],
      discuss: ['If the server already reports Purchase, why still use the Pixel? And the reverse?', 'Why can’t you judge fraud from CTR alone?'],
      pitfall: 'Using ttclid as the deduplication key; assuming server-side reporting bypasses consent; judging fraud on a single signal.',
      task: 'Write a minimal event spec for one Purchase: event name, event_id, where ttclid is read / stored, value / currency, consent state, and how to verify it.',
      assess: 'Self-checks 9 and 10; Quiz Q5–7, 19, 20'
    },
    {
      id: 'm10', code: 'M10', title: 'Privacy & Consent', time: 'Suggested: 45 min',
      q: 'What have privacy rules changed? Should tags load before consent?',
      goals: ['Distinguish GDPR opt-in from CCPA / CPRA opt-out', 'Explain how ATT / SKAN / AdAttributionKit and ITP affect attribution', 'Load tags and server-side events correctly for each consent state'],
      flow: [
        ['Introduction', 4, '“The user hasn’t clicked the cookie consent banner yet — can we load the TikTok Pixel?”', 'Vote and give one reason'],
        ['Interaction', 12, 'Consent comparison: toggle to see how loaded tags, tracking events, and permitted data transmission change', 'Record the “before consent vs after consent” differences'],
        ['Deep dive', 12, 'GDPR / CCPA differences; ATT and SKAN / AdAttributionKit; ITP and Chrome cookies', 'Mark the rule changes on a timeline'],
        ['Discussion', 10, '“Can server-side reporting bypass consent?” After discussion, conclude: “compliance comes first”', 'Groups give 2 correct practices'],
        ['Wrap-up', 7, 'Consent signals must match on the front end and back end; when there’s less data, use experiments and modeling', 'Exit ticket: write one consent acceptance check']
      ],
      discuss: ['Why is consent an engineering requirement, not just a pop-up?', 'When observed data shrinks, how can you still judge whether ads are effective?'],
      pitfall: 'Assuming server-side reporting bypasses consent; treating consent rates as purely a legal issue.',
      task: 'Describe what the page and your server should each do in the three consent states (undecided / accepted / rejected).',
      assess: 'Self-check 11; Quiz Q9'
    },
    {
      id: 'm11', code: 'M11', title: 'Troubleshooting Lab: Reconciliation & Root Cause', time: 'Suggested: 60 min',
      q: 'When reconciliation shows a 40-order gap, how do you find the root cause by checking definitions first, then samples, then the pipeline?',
      goals: ['Align two reports using the 10-point definitions checklist', 'Use the reconciliation bridge and the 8 categories of discrepancy to locate the problem', 'Write an actionable investigation report and verify the fix'],
      flow: [
        ['Introduction', 4, 'Read the case: TikTok 150 orders vs 110 in your own system; first write down the question you’d ask the client', 'Write down the question and expected evidence'],
        ['Interaction', 15, 'Three-step troubleshooting case: choose “what to do first” step by step, with immediate feedback; retry and compare against the better path', 'Record your choices and reasoning'],
        ['Deep dive', 12, 'Reconciliation bridge (definitions / window / cross-device / time zone / duplicate counting / missing events); definitions first, then samples, then pipeline', 'Draw your own discrepancy tree'],
        ['Discussion', 12, 'Role-play: the client says “the platform is inflating its numbers” — how do you respond with evidence?', 'In pairs: one plays client, one plays engineer'],
        ['Wrap-up', 17, 'Provide the investigation report template (symptom, definitions, evidence, root cause, fix, monitoring); explain when to escalate', 'Write a field report in 5 sentences']
      ],
      discuss: ['If both the platform and your backend are “not wrong”, where else could the difference come from?', 'What evidence would make the claim “the platform is overcounting” hold up?'],
      pitfall: 'Changing bids or reinstalling tracking right away; failing to preserve raw evidence; not separating definitional differences from a real bug.',
      task: 'Based on the case, write an investigation report: problem, definition alignment, evidence, root cause, fix, and monitoring to prevent recurrence.',
      assess: 'Self-check 12; investigation report'
    },
    {
      id: 'm12', code: 'M12', title: 'TikTok Ad Products & Ad Format Gallery', time: 'Suggested: 90 min',
      q: 'What ad products and formats does TikTok offer? Why does the same product need different creative on different platforms?',
      goals: ['Get to know TikTok’s main ad products and 2025 naming changes (Purchase / Lead, GMV Max, Catalog Ads)', 'Describe the four conversion paths and their tracking', 'Compare creative, CTA, and measurement across 20 mainstream placements on 4 platforms'],
      flow: [
        ['Introduction', 5, '“Can a single 16:9 landscape product video run directly in TikTok In-Feed and IG Stories?”', 'Answer and explain why'],
        ['Interaction', 16, 'Ad Format Gallery: browse 10 TikTok formats and click through key interactions (TopView skip, Spark boost, LIVE, Search, App Install, etc.)', 'Choose one format and explain to a partner where it appears and what users can do with it'],
        ['Deep dive', 15, 'TikTok’s four conversion paths; Pixel / Events API / ad products; the 2025 event rename (Purchase / Lead); GMV Max (the default and only supported campaign type for TikTok Shop Ads since 2025-07)', 'Add tracking to your objective translation table'],
        ['Discussion', 12, 'Same goal — brand awareness vs direct sale: which two platforms / placements would you pick for each?', 'Groups give choices and reasons, citing the gallery'],
        ['Practice', 25, 'In groups, open the gallery and compare mainstream placements on Google / Meta / Amazon; each group builds a “placement selection card” covering creative specs, CTA, and measurement', 'Complete a comparison table for 2 placements'],
        ['Discussion', 10, 'Why is “viewing” different between TikTok In-Feed and a skippable YouTube pre-roll?', 'State the measurement differences and creative strategy'],
        ['Wrap-up', 7, 'Summary: placement determines creative grammar; remind learners to check the latest official docs', 'Exit ticket: write down one placement choice and the reason for it']
      ],
      discuss: ['Why might the same ad creative need a completely different opening on different placements?', 'How does user intent differ between “search result ads” and “feed ads”?'],
      pitfall: 'Treating placements across platforms as “the same video at a new size”; using pre-2025 event names without understanding compatibility.',
      task: 'For the same fictional brand, choose 2 platforms and 3 placements, and write a one-page comparison: creative, CTA, placement, measurement, and tracking.',
      assess: 'Self-check 13; placement selection card; gallery discussion'
    },
    {
      id: 'm13', code: 'M13', title: 'Final Quiz', time: 'Suggested: 60 min',
      q: 'How do you connect the 13 modules into a coherent body of knowledge you can verify yourself?',
      goals: ['Use the 20-question final quiz to identify your weakest modules', 'Complete the capstone exercises independently and explain your reasoning', 'Plan your next steps with the 24-item skills self-check'],
      flow: [
        ['Introduction', 4, '“Without opening the book, write down one topic you feel most confident about and one you feel least confident about”', 'Write down two topics and put them on the whiteboard'],
        ['Assessment', 15, 'Learners complete the 20-question final quiz independently (open-book: they may consult the glossary appendix); then review missed questions', 'After finishing, review missed questions and jump back to the original items'],
        ['Review', 10, 'Group missed questions by skill area and focus on the 1–2 with the highest error rates', 'Note your own error type (concept / calculation / misreading)'],
        ['Practice', 16, 'Redo only the missed questions, then choose 1 of the 3 capstone exercises and explain it aloud to a partner', 'Redo only missed questions and explain your reasoning'],
        ['Wrap-up', 15, 'The 24-item skills self-check + the 12-stop journey recap; write a next-step plan', 'Tick the self-check and write one action you can verify within 7 days']
      ],
      discuss: ['Which question did you answer correctly but still can’t explain why?', 'Which module would you study again, and why?'],
      pitfall: 'Checking answers without explaining them; mistaking “I can recall the formula” for “I can make the judgment call”.',
      task: 'Complete the 24-item skills self-check and list 3 gaps to close; explain iROAS to a colleague in 5 sentences.',
      assess: '20-question final quiz, 3 capstone exercises, and the 24-item skills self-check'
    }
  ];

  var BLUEPRINT = [
    { area: 'Metrics & Billing', qs: '1 · 2 · 3 · 10', ans: 'A C C D', note: 'CTR / CPC / eCPM / ROAS definitions' },
    { area: 'Attribution & Experiments', qs: '4 · 11 · 12 · 13', ans: 'C C A D', note: 'Incrementality, MDE, p-value, SRM' },
    { area: 'Tracking, Privacy & Identity', qs: '5 · 6 · 7 · 9', ans: 'B A D B', note: 'event_id, ttclid, consent, ATT / SKAN' },
    { area: 'Diagnosis & Metric Application', qs: '8', ans: 'C', note: 'Funnel diagnosis for high CTR, low CVR' },
    { area: 'OpenRTB & Supply Chain', qs: '14 · 15 · 16 · 17 · 18', ans: 'B B D B C', note: 'tmax, auction clearing, bidfloor, nurl / lurl / burl, ads.txt / schain' },
    { area: 'Anti-Fraud & Traffic Quality', qs: '19 · 20', ans: 'A D', note: 'SIVT signal combinations, the limits of HMAC' }
  ];

  function renderPlans() {
    var mode = el('plan-mode'); if (!mode) return;
    var body = el('plan-body'), sum = el('plan-summary'), note = el('plan-note');
    var current = 'standard';
    function render(key) {
      var p = PLANS[key]; if (!p) return;
      current = key;
      $$('button[data-plan]', mode).forEach(function (b) {
        var on = b.getAttribute('data-plan') === key;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      sum.innerHTML = '<b>' + p.label + '</b><span>' + p.meta + '</span>';
      body.innerHTML = p.sessions.map(function (s) {
        return '<tr><td><b>' + s.n + '</b></td><td>' + s.min + ' ' + UI.minute + '</td><td>' + s.mods + '</td><td>' + s.focus + '</td></tr>';
      }).join('');
      note.textContent = p.note;
    }
    mode.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-plan]') : null;
      if (b && b.getAttribute('data-plan') !== current) render(b.getAttribute('data-plan'));
    });
    render('standard');
  }

  function renderLessons() {
    var wrap = el('lesson-plans'); if (!wrap) return;
    wrap.innerHTML = LESSONS.map(function (L) {
      var goals = L.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('');
      var flow = L.flow.map(function (f) {
        return '<tr><td><b>' + f[0] + '</b></td><td>' + f[1] + ' ' + UI.minute + '</td><td>' + f[2] + '</td><td>' + f[3] + '</td></tr>';
      }).join('');
      var discuss = L.discuss.map(function (d) { return '<li>' + d + '</li>'; }).join('');
      return '<article class="card ig-lesson" id="lesson-' + L.id + '" data-lesson="' + L.code + '">' +
        '<div class="ig-lesson-head"><span class="mnum">' + L.code + '</span>' +
        '<div class="ig-lesson-title"><h3>' + L.title + '</h3><p class="ig-lesson-q">' + L.q + '</p></div>' +
        '<span class="ig-time">' + L.time + '</span></div>' +
        '<div class="ig-goals"><b>' + UI.goals + '</b><ul class="clean">' + goals + '</ul></div>' +
        '<div class="table-wrap"><table class="ig-flow"><thead><tr><th>' + UI.stage + '</th><th>' + UI.time + '</th><th>' + UI.teacher + '</th><th>' + UI.student + '</th></tr></thead><tbody>' + flow + '</tbody></table></div>' +
        '<div class="grid-2 ig-lesson-notes"><div class="mini"><span class="tag">' + UI.discuss + '</span><ul class="clean">' + discuss + '</ul></div>' +
        '<div class="mini"><span class="tag">' + UI.pitfall + '</span><p>' + L.pitfall + '</p></div></div>' +
        '<div class="ig-lesson-foot"><span><b>' + UI.task + '</b>' + L.task + '</span><span><b>' + UI.assess + '</b>' + L.assess + '</span>' +
        '<a class="btn small ig-open" href="' + LEARNER + '#' + L.id + '">' + UI.open + ' ' + L.code + ' →</a></div>' +
        '</article>';
    }).join('');
  }

  function renderBlueprint() {
    var body = el('blueprint-body'); if (!body) return;
    body.innerHTML = BLUEPRINT.map(function (b) {
      return '<tr><td><b>' + b.area + '</b></td><td>' + b.qs + '</td><td><code>' + b.ans + '</code></td><td>' + b.note + '</td></tr>';
    }).join('');
  }

  function initNav() {
    var links = $$('#ig-nav .side-link');
    if (!links.length) return;
    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    var lockUntil = 0;
    var ids = ['guide-overview', 'guide-schedule', 'guide-lessons', 'guide-assessment', 'guide-facilitation', 'guide-resources'];
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (Date.now() < lockUntil) return;
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        if (visible.length) {
          visible.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
          setActive(visible[0].target.id);
        }
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      ids.forEach(function (id) { var n = el(id); if (n) io.observe(n); });
    }
    links.forEach(function (a) { a.addEventListener('click', function () { lockUntil = Date.now() + 1400; setActive(a.getAttribute('href').slice(1)); }); });
    setActive('guide-overview');
  }

  function initPrintAndTop() {
    $$('.print-trigger').forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
    var top = el('toTop');
    if (top) {
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      var onScroll = function () { top.classList.toggle('show', window.scrollY > 500); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  renderPlans();
  renderLessons();
  renderBlueprint();
  initNav();
  initPrintAndTop();
})();
