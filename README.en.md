# Ad Tech 101 · Interactive Course on Advertising Systems

**English** · [中文](README.md)

> From a single ad to the whole ad system: serving, auctions, attribution, experiments, anti-fraud, and ad formats.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-English-0d9488?style=flat-square)](https://norwinyu.github.io/ad-tech-101/en/)
[![中文版](https://img.shields.io/badge/Live%20Demo-中文-4f46e5?style=flat-square)](https://norwinyu.github.io/ad-tech-101/)
[![Version](https://img.shields.io/badge/version-v2.5-0d9488?style=flat-square)](#whats-new)
[![Updated](https://img.shields.io/badge/updated-2026--12-64748b?style=flat-square)](#whats-new)
[![Static](https://img.shields.io/badge/site-pure%20HTML%20%C2%B7%20CSS%20%C2%B7%20JS-f59e0b?style=flat-square)](#architecture-and-local-setup)
[![No Build](https://img.shields.io/badge/build-none-64748b?style=flat-square)](#architecture-and-local-setup)

**Ad Tech 101** is an open, offline-capable interactive course on digital advertising. Organized around the full lifecycle of a campaign, it brings together the ad ecosystem, campaign workflow, auctions and billing, core metrics, targeting, attribution, experimentation, programmatic trading, anti-fraud, event tracking, privacy and consent, troubleshooting, and the TikTok product landscape into **13 modules plus 1 glossary and formula appendix**. The experiment design and statistics, OpenRTB, anti-fraud, and ad format gallery topics that were previously standalone appendices are now in-depth sections inside the modules where they belong.

Rather than stopping at definitions, the course is structured like a **textbook**. Each module consists of learning objectives, an interactive lab, an in-depth treatment (definitions, principles, formula derivations, worked examples, and common pitfalls), a summary, and collapsible self-checks. Experiment design and statistics (M08), OpenRTB (M05), anti-fraud (M09), and the animated gallery of 20 mainstream ad placements (M12) are embedded as dedicated in-depth topics in the relevant modules; a single searchable glossary and formula appendix closes the book. Readers build both a durable mental model and a practical toolkit for account diagnostics, attribution reconciliation, event-tracking QA, and technical troubleshooting.

**Also included: a separate bilingual Instructor Guide.** The teacher-facing handbook provides 13 module-by-module lesson plans, three scheduling plans (6h workshop / 18h standard course / 30h semester course), a 20-question quiz blueprint, grading rubrics, and classroom facilitation methods—ready for university electives, bootcamps, and in-house training.

**Plus a Learning Path Finder.** [`path.html`](path.html) asks four quick questions and builds a 13-stop route from your background, goal, prior knowledge, and weekly study time; save, reset, or print it. No score, no network requests, and everything stays on your device.

**And 52 Classroom Teaching Cards for instructors.** [`deck.html`](deck.html) turns each module into 4 projection cards (Question → Mechanism → Interaction → Wrap-up) with ←/→ paging, F fullscreen, an N speaker-notes toggle, and resume-on-refresh. Presenting mode leaves only the current card on screen; printing produces a 52-page handout with speaker notes automatically.

![Course homepage preview](assets/preview.png)

![M12 Ad Format Gallery: animated illustrations of 20 mainstream ad placements](assets/preview-gallery.png)

![Instructor Guide preview: course overview, scheduling plans and lesson-plan entry points](assets/preview-instructor.png)

![Learning Path Finder preview: a data-and-growth route with 13 stops, estimated hours, and priority labels](assets/preview-path.png)

![Teaching Deck preview: 52 projection cards, speaker notes and presentation controls](assets/preview-deck.png)

---

## Contents

- [Live editions](#live-editions)
- [At a glance](#at-a-glance)
- [What’s new](#whats-new)
- [Who it is for and what you will learn](#who-it-is-for-and-what-you-will-learn)
- [Course design](#course-design)
- [Curriculum](#curriculum)
- [Interactive labs and animations](#interactive-labs-and-animations)
- [Learning support](#learning-support)
- [Learning path finder](#learning-path-finder)
- [Teaching deck and presentation mode](#teaching-deck-and-presentation-mode)
- [Instructor Guide and lesson plans](#instructor-guide-and-lesson-plans)
- [Fact-checking and references](#fact-checking-and-references)
- [Architecture and local setup](#architecture-and-local-setup)
- [Project structure](#project-structure)
- [Extending the course](#extending-the-course)
- [Quality assurance](#quality-assurance)
- [Scope and editorial boundaries](#scope-and-editorial-boundaries)
- [Feedback and contributions](#feedback-and-contributions)
- [License](#license)

---

## Live editions

| Edition | URL |
|---|---|
| English | https://norwinyu.github.io/ad-tech-101/en/ |
| 中文版 | https://norwinyu.github.io/ad-tech-101/ |
| 中文 README | [README.md](README.md) |
| Instructor Guide (English) | https://norwinyu.github.io/ad-tech-101/en/instructor.html |
| 教师手册（中文） | https://norwinyu.github.io/ad-tech-101/instructor.html |
| Learning Path Finder | https://norwinyu.github.io/ad-tech-101/en/path.html |
| 学习路径诊断（中文） | https://norwinyu.github.io/ad-tech-101/path.html |
| Teaching Deck (English) | https://norwinyu.github.io/ad-tech-101/en/deck.html |
| 课堂讲解卡（中文） | https://norwinyu.github.io/ad-tech-101/deck.html |

Both editions mirror each other section by section and can be switched from the top bar (`中文` / `EN`). The Instructor Guide, the Learning Path Finder, and the Teaching Deck are also published in both languages; every interaction runs locally in the browser with no backend required.

## At a glance

| | |
|---|---|
| Sections | **14**: 13 modules + 1 glossary and formula appendix |
| Integrated topics | Experiment design & statistics → M08; programmatic OpenRTB → M05; anti-fraud & invalid traffic → M09; ad format gallery → M12 |
| Interactivity | **7 interactive animations**, a **20-placement ad format gallery**, a sample-size visual lab, a glossary quick reference, and 10+ hands-on controls |
| Assessment | 20-question final quiz with missed-question review and retry, a 24-item skills checklist, module self-checks, and 3 comprehensive exercises |
| Languages | Chinese / English; identical static DOM ids and tag structure across editions |
| Learning support | Auto-generated chapter outlines, full-text search, local progress, persisted skills checklist, print / PDF export |
| Instructor Guide | **13 module-by-module lesson plans**; **3 scheduling plans** (6h / 18h / 30h); 20-question quiz blueprint; three-level rubric, course project, facilitation methods, and resource index |
| Learning path | A 2-minute diagnostic (5 backgrounds × 5 goals × 8 self-rated topics × 3 time budgets) → 13-stop route, priority labels and suggested pace; save / reset / print; 4 quick-start routes |
| Teaching deck | **13 sets × 4 cards = 52 projection cards** (Question / Mechanism / Interaction / Wrap-up); fullscreen presenting, keyboard paging, notes toggle, resume on refresh; printable (52-page PDF in each language); each set links to its learner lab and teacher lesson plan |
| Engineering | Vanilla HTML / CSS / JavaScript; no framework, no build, no third-party scripts, no external CDN; fully offline-capable |
| Quality | Playwright regression suites, bilingual structural parity checks, and real Chrome A4 PDF generation verified with text extraction |

## What’s new

**v2.5 · December 2026**

- **New Classroom Teaching Deck** (separate bilingual pages [`deck.html`](deck.html) / [`en/deck.html`](en/deck.html)): 13 modules × 4 = **52 projection cards**, always in the order “Core question → Mechanism → Interaction → Wrap-up.” Each card carries the module code, card type, suggested time, title, key points / formula / example (or prediction, steps, exit ticket), and a speaker note.
- **Presentation controls**: ←/→ page (no wrap), Home/End jump to first/last, N toggles speaker notes, and F enters/exits fullscreen. Fullscreen keeps only the current card, transport, and progress—hiding the top bar, module picker, page intro, and notes; Esc exits. 13 module tabs and overview cards jump to a set's first card; refresh restores your last card and notes setting (`ad-tech-101-deck-v1`).
- **Classroom integration**: every interaction card offers “Open interactive lab” (straight to learner M01–M13) and “View full lesson plan” (straight to `#lesson-mN` in the Instructor Guide). The Instructor Guide sidebar, footer, and resource index now link to the Teaching Deck (13 companion resources).
- **Printing / PDF**: regardless of what is on screen, the print version includes all 52 cards, one card per page with its speaker note; 52 pages in each language.
- **Verification baseline**: Teaching Deck suite **72 / 72** (13×4 structure, every card type and required field, 52 print copies, keyboard and boundaries, 13 tabs / overview / lab and lesson links, save-restore and N, fullscreen simulation, print CSS, mobile, bilingual structure parity); Teaching Deck print / PDF **16 / 16** (Chinese 52 pages / 14,432 chars; English 52 pages / 40,253 chars); core regression **82 / 82** in each language; Instructor Guide **66 / 66** and print **18 / 18** re-run (Chinese 22 pages / 26,355 chars; English 29 pages / 66,219 chars); Learning Path Finder **65 / 65**, print **14 / 14**, and learner print **27 / 27** regression checks pass.

**v2.4 · December 2026**

- **New Learning Path Finder** (separate bilingual pages [`path.html`](path.html) / [`en/path.html`](en/path.html)): 5 backgrounds × 5 learning goals × an 8-topic self-rating × 3 weekly time budgets. After validation it generates a personalized 13-stop route with a title and rationale, **~6–11 hours** of estimated self-study, a **2–8 week** suggested pace, counts for priority and test-first modules, the first stop, and 13 labeled step cards (Priority focus / Test first / Quick skim / In sequence / Final check), each linking directly to the matching learner module.
- **Quick-start routes and local storage**: 4 typical background routes fill the form and generate the full path in one click. Answers and results are stored in `localStorage` (`ad-tech-101-path-v1`) and restored on reload; “Reset diagnostic” clears them. No account, no server requests; the result prints on its own with the form and controls hidden.
- **Cross-site entry points and mobile refinement**: the learner edition now links to the Path Finder from its sidebar and footer, and the Instructor Guide resource index includes the diagnostic (12 resources). On mobile, both learner and teacher sidebars keep only the single-row chapter bar; print, path, and Instructor Guide links remain in the footer. The learner sticky bar drops from **151px** to about **53px**.
- **Verification baseline**: Path Finder suite **65 / 65** (bilingual, validation errors, generation / tags / hours / weeks / all-known 6h floor, save-restore, reset, 4 quick routes, print button / CSS, active navigation, mobile, structural parity); Path Finder print / PDF **14 / 14** (Chinese 5 pages / 4,157 chars; English 6 pages / 10,491 chars); core regression **82 / 82** in each language; Instructor Guide suite **64 / 64** and print **18 / 18** re-run (Chinese 22 pages / 26,270 chars; English 29 pages / 65,858 chars); learner print **27 / 27** re-run (Chinese 62 pages / 110,422 chars; English 61 pages / 259,367 chars).

**v2.3 · December 2026**

- **New bilingual Instructor Guide** (separate pages [`instructor.html`](instructor.html) / [`en/instructor.html`](en/instructor.html)): 13 module-by-module lesson plans (core question, suggested class time, learning objectives, stage-by-stage flow with teacher and learner actions, discussion prompts, common pitfalls, homework, and assessment); an interactive scheduling builder covering **6h workshop (6 sessions / 360 min), 18h standard course (12 × 90 min), and 30h semester course (15 × 120 min)** with modules and classroom deliverables for every session.
- **Assessment and facilitation toolkit**: teacher answer key and blueprint for the 20-question final quiz (competency area × question number × answer × concept, covering questions 1–20), suggested grade weights, a three-level rubric, a course-project brief, the POEE teaching routine, audience-specific emphasis, classroom FAQ, resource index, and a 15-minute pre-class checklist.
- **Entry points and realistic study time**: the learner editions now link to the Instructor Guide from the sidebar and footer; the suggested self-study time is recalibrated from “~4–5 hours” to “~8–12 hours · learn in parts”.
- **Verification baseline**: Instructor Guide suite **64 / 64** (bilingual rendering, all three schedules and minute totals, lesson-plan flows/objectives, 20-question blueprint, navigation and print wiring, mobile layout, and print CSS); Instructor Guide PDF checks **18 / 18** (Chinese 22 pages / 26,302 chars; English 29 pages / 65,647 chars); core regression is now **81 / 81** in each language with the guide-link checks; learner-edition PDFs re-measured at Chinese 62 pages / 110,422 chars and English 61 pages / 259,367 chars.

**v2.2 · December 2026**

- **Fewer appendices, topics where they belong**: of the previous five appendices, Experiment Design & Statistics now lives in **M08 Attribution and Measurement**, Programmatic Advertising & OpenRTB in **M05 Billing and Auctions**, Ad Fraud & Invalid Traffic in **M09 Tracking and the Data Pipeline**, and the Ad Format Gallery in **M12 TikTok Products & Format Gallery**. Only **one appendix remains: Glossary & Formula Cheat Sheet**. The book goes from 18 sections to 14, with every lab, gallery interaction, and self-check preserved.
- **Rewritten module framing**: M05 / M08 / M09 / M12 introductions, learning objectives, and cross-references were updated for the merged scope; every glossary link points to the new chapter location, with no dangling anchors.
- **Verification baseline**: 14 generated chapter outlines; core regression 80 / 80 in each language; static DOM ids remain **278 / 278** with identical tag structure; print / PDF checks pass with 43 `details`; Chinese **62 pages / 110,412 text chars**, English **61 pages / 259,348 text chars**.

**v2.1 · December 2026**

- **Fact-check pass**: updated TikTok standard event names (effective May 2025: `CompletePayment` → `Purchase`, `SubmitForm` → `Lead`; `ClickButton` / `PlaceAnOrder` soft-deprecated and supported through 2027), GMV Max (from July 2025, the default and only supported campaign type for TikTok Shop Ads), the consolidation of Video Shopping Ads / Catalog Ads, AdAttributionKit, OpenRTB 2.6 consent fields, and Chrome’s third-party cookie policy. Sources are listed under [Fact-checking and references](#fact-checking-and-references).
- **Ad Format Gallery** (integrated into M12 as of v2.2): 20 mainstream placements — 10 on TikTok, 4 on Google (including YouTube), 4 on Meta, and 2 on Amazon — rendered live and animated. Supports switching, replay, countdown skip, carousels, form submission, LIVE interaction, install progress, Stories landing pages, and product-card clicks.
- **M05 Budget Pacing Lab**: compares Standard and Accelerated delivery over 24 hours, showing the projected spend-out time, evening-peak coverage, and an explanation of the result.
- **Persisted skills checklist**: the 24-item checklist is saved in `localStorage`, restored on reload, and can be cleared in one click.
- **Verification baseline**: 80 / 80 core assertions pass in each language; gallery suite 116 (Chinese) + 76 (English) + 20 mobile checks; 27 print / PDF checks; static DOM ids match **278 / 278** and tag structure is identical.

## Who it is for and what you will learn

**Audience**

- Beginners and students preparing for work on ad platforms, delivery systems, or data teams;
- Backend, data, and client engineers who need to understand ad-serving flows, metric definitions, tracking protocols, and experiment design;
- QA, technical support, product, and operations staff who need to read account configurations, attribution reports, and mainstream placements;
- Practitioners who want a structured foundation in advertising technology;
- University lecturers, corporate trainers, and bootcamp instructors who need ready-to-teach lesson plans, schedules, projection cards, and grading tools; the [Instructor Guide](instructor.html) and [Teaching Deck](deck.html) map one-to-one to the learner modules.

**Prerequisites**: no prior advertising experience is required. Basic HTTP / JSON and comfort with ratios and probability are sufficient. Statistical concepts (α, power, p-values) are introduced from first principles in the Experiment Design & Statistics topic in M08 and supported by a hands-on sample-size lab.

**Learning outcomes**. By the end of the course you will be able to:

1. Explain the full lifecycle of a campaign — setup, review, retrieval, ranking, auction, delivery, attribution, billing, and review;
2. Derive and calculate eCPM, CTR, CVR, CPM, CPC, CPA, ROAS, and iROAS, and recognize break-even ROAS, attribution windows, and incrementality definitions;
3. Specify hypotheses, sample size, and MDE for an experiment, and reason about power, false positives, SRM, and multiple comparisons;
4. Read core OpenRTB BidRequest / BidResponse fields, auction mechanics, and supply-chain governance;
5. Design an auditable event model (Pixel, Events API, `ttclid`, `event_id`, `value`) and write reconciliation and debugging paths;
6. Recognize typical GIVT / SIVT signals and reason about pre-bid, in-flight, and post-bid controls;
7. Compare mainstream ad placements on TikTok, Google, Meta, and Amazon by creative requirements, user actions, and measurement focus, and choose placements deliberately.

## Course design

- **Systematic progression**: ecosystem → campaign workflow → auctions → metrics → targeting → attribution → event tracking → privacy → troubleshooting → platform products, with cross-references between chapters.
- **Textbook structure**: every module includes objectives, an interactive lab, an in-depth section, a summary, and collapsible self-checks; the integrated topics provide formula derivations, worked numeric examples, definition-alignment checklists, runbooks, and experiment-planning checklists; the closing appendix provides a searchable glossary and formula sheet.
- **Interaction first**: abstract mechanics are introduced through animations or labs (ad-serving pipeline, randomized incrementality, budget pacing, OpenRTB auction, traffic integrity), then formalized with formulas and engineering detail.
- **Engineering lens**: beyond “what it is”, the course covers where the data comes from, why definitions diverge, how systems implement the mechanics, and how to prove and fix discrepancies.
- **Dual-audit perspective**: platform attribution, internal back-office data, MMPs, and incrementality experiments each tell a different story; the course repeatedly trains the sequence “definitions → samples → pipeline”.
- **Verifiable**: interactive outputs, regression assertions, the print PDF, and bilingual structural parity can all be reproduced; test data and scope boundaries are stated explicitly at the end.

## Curriculum

| # | Module | What you will learn | Interactive element |
|---|---|---|---|
| 01 | The Ad Ecosystem | Advertisers, agencies, platforms, users, DSPs / SSPs / AdX, MMPs, verification and data tools; first-, second- and third-party data; money, attention and data flows; closed platforms vs open programmatic | Click the ecosystem map to inspect each role |
| 02 | The Campaign Journey | The 9-step workflow, team responsibilities (RACI), the learning phase and campaign lifecycle, a 6-question retrospective | 9-step flow with autoplay and stepping |
| 03 | How an Ad Is Chosen Inside TikTok | Four pre-launch gates; request → retrieval → ranking (pCTR / pCVR / eCPM) → auction filtering → rendering → feedback learning; why production systems add coarse ranking and multi-path retrieval; online / nearline / offline compute | **Full ad-serving simulation** (~15 s; play / pause / single-step / speed / replay) and a **three-network data-flow animation** |
| 04 | Account Structure & Goals | Responsibility boundaries of Campaign → Ad Group → Ad; translating business goals into optimization events; the learning phase; common misconfigurations | Click the three-level tree to inspect configuration |
| 05 | Billing & Auctions (with Programmatic & OpenRTB) | CPM / CPC / CPA / oCPM; eCPM derivation; first-price, second-price and generalized auctions; the charge pipeline, bidding strategies and budget pacing; **programmatic topic**: SSP / DSP / Ad Exchange, the 6-step RTB sequence, BidRequest / BidResponse fields, first / second-price rules, floors and bid shading, deal types, header bidding, ads.txt / sellers.json / schain, latency budgets and consent signals | Tune bids / pCTR / pCVR; **Budget Pacing Lab**; **OpenRTB Auction Lab** (3 DSP bids / latencies, `tmax`, floor, at 1 / 2) |
| 06 | Core Metrics Lab | CTR, CVR, CPM, CPC, CPA, ROAS, iROAS, LTV / CAC; ROAS decomposition; break-even ROAS = 1 ÷ gross margin; diagnostics table | Six metrics update together; **ROAS Decomposition Lab** with break-even line and a per-¥1,000 ledger |
| 07 | Targeting & Audiences | Platform / first-party / third-party data; interest and behavior, lookalikes, retargeting, exclusions; scale, precision and cost trade-offs; frequency and overlap; privacy constraints | Five audience pools, layer by layer |
| 08 | Attribution & Measurement (with Experiment Design & Statistics) | Touchpoints / windows / models; eight attribution models compared; platform attribution / self-attribution / incrementality / MMM; **experiment design topic**: H₀ / H₁, α / β, power, p-values, confidence intervals, sample-size formula; A/B, A/B/n, holdout, geo, switchback and cluster designs; six pitfalls; 7-step checklist | Attribution animation; **Incrementality Lab** (randomized control, iROAS, z-test); **Sample Size & Power Lab** (SVG distributions, rejection and power regions) |
| 09 | Tracking & Data Pipeline (with Anti-Fraud & Invalid Traffic) | Event data model; Pixel / Events API / MMP; anonymous IDs, hashed PII, `event_id` deduplication; event lifecycle; 12-item acceptance checklist; failure → symptom → fix; **anti-fraud topic**: GIVT / SIVT boundaries, seven fraud tactics, six signal layers, pre-bid / in-flight / post-bid loop, HMAC + timestamp window + nonce, evidence and disputes | Three reporting pipelines; dual-path dedup; `ttclid` relay; **Traffic Integrity Desk** (four samples, six signal layers, risk score and response advice) |
| 10 | Privacy & Consent | GDPR / CCPA / ATT / SKAN / AdAttributionKit / ITP; consent state machine; technical responses to data loss; clean rooms and modeling | Before/after consent tag-loading comparison |
| 11 | Troubleshooting Lab | Ten definition-alignment checks; the 150 vs 110 reconciliation bridge; runbooks for five common failure classes; professional investigation report structure | Three-step case decisions (retryable) |
| 12 | TikTok Products & Ad Format Gallery | Twelve TikTok product surfaces and the 2025 naming updates (`Purchase` / `Lead`, GMV Max, Catalog Ads); four conversion paths and their tracking; reporting vocabulary; **ad format gallery topic**: 20 mainstream placements — 10 on TikTok, 4 on Google (incl. YouTube), 4 on Meta, 2 on Amazon — with comparison and selection guidance | Product and terminology cards; **interactive gallery of 20 placements** (switching, replay, countdown skip, forms, LIVE, Stories, YouTube, product cards, and more) |
| 13 | Final Quiz & Self-Assessment | **Twenty multiple-choice questions with instant explanations** (covering all 13 modules, including sample size & statistics, attribution, OpenRTB auctions and anti-fraud); three comprehensive exercises; a 24-item skills checklist; a 12-stop journey of one order | Instant scoring out of 20, progress saved locally; **missed-question review + retry only missed questions**; tickable skills checklist saved locally (one-click clear) |
| A | Appendix · Glossary & Formula Cheat Sheet | 16 formulas (CTR / CVR / CPM / CPC / CPA / AOV / ROAS / break-even ROAS / iROAS / three eCPM variants / sample size & MDE / two-proportion sample-size formula / win rate); 10 most-confused concept pairs; 55 terms in five categories (Ecosystem & Trading 10, Auctions & Billing 10, Metrics, Attribution & Statistics 16, Tracking & Privacy 9, Anti-Fraud & Traffic Quality 10); 3 Feynman-style exercises and 2 self-checks | **Glossary quick reference**: keyword search + combinable category filters, live N / 55 count, empty state, Escape to clear, and a jump-back chapter link on every card |

## Interactive labs and animations

| # | Lab / animation | Chapter | What you can do |
|---|---|---|---|
| 1 | **End-to-end ad-serving animation** (~15 s) | M03 | Four pre-launch gates → request → retrieval → ranking → auction filtering → rendering → feedback learning; play / pause / single-step / speed / replay; five candidate ads re-sort by eCPM, with budget and frequency-cap exclusions |
| 2 | **Three-network data flow** | M03 | Compare the responsibilities and speeds of online (millisecond), nearline (seconds–minutes), and offline (hours–days) compute lanes |
| 3 | **ROAS Decomposition Lab** | M06 | Adjust CTR / CVR / AOV / CPM / gross margin and watch ROAS, the break-even line, ROAS levers, and a per-¥1,000 P&L ledger update |
| 4 | **Budget Pacing Lab** | M05 | Set the daily budget and switch between Standard and Accelerated delivery; inspect 24 hourly spend bars, the spend-out time, coverage of the 18:00–22:00 evening peak, and a result verdict. With the default ¥6,000, Accelerated runs out at 10:42 |
| 5 | **Incrementality Lab** | M08 | Randomized control vs treatment; adjust conversion rates, sample size, AOV, and spend; compare platform-attributed ROAS with true iROAS and a built-in two-proportion z-test |
| 6 | **OpenRTB Auction Lab** | M05 | Adjust CPM bids and latency for three DSPs, `tmax`, bid floor, and first / second-price rules; the timeline shows request broadcast, timeouts, floor filtering, winner, and clearing price, with four pipeline nodes lighting up in sequence |
| 7 | **Traffic Integrity Desk** | M09 | Scan four traffic samples (normal user, data-center bot, click farm, ad stacking); six signal layers light up in sequence, producing a risk score, verdict, and response advice; switch samples mid-scan or reset |
| 8 | **Sample Size & Power Lab** | M08 | Adjust baseline conversion rate, relative MDE, α, power, and daily traffic; compute sample per group and expected days; SVG curves show the H₀ / H₁ distributions, rejection region, and power |
| 9 | **Glossary quick reference** | Appendix | 55 terms in five categories; combinable keyword search and category filters, live counts, empty state, Escape to clear, and a jump-back link from every card to its source chapter |
| 10 | **Ad Format Gallery** | M12 | 4 platforms × 20 placements rendered live: TikTok 10, Google 4, Meta 4, Amazon 2; switch, replay, and move to the next format; includes countdown skip, carousels, likes, LIVE interactions, lead forms, install progress, Stories landing pages, and product-card clicks |

**Other interactive controls**: ecosystem map, 9-step campaign flow, account-structure tree, eCPM auction, metrics lab, audience pools, attribution models and windows, three reporting pipelines, dual-path deduplication, `ttclid` relay, before/after consent tag loading, three-step troubleshooting case, skills checklist, and the final quiz.

## Learning support

- **Auto-generated chapter outlines**: every module gets a collapsible table of contents linking to its interactive widgets and in-depth sections.
- **Full-text search**: the sidebar searches chapter and section titles, paragraphs, list items, and table cells, locating matching passages across all 13 modules and the appendix and showing the module and a snippet for each hit.
- **Local progress**: read modules and the last location are stored in `localStorage` (`ad-tech-101-progress-v1`); on return, the course restores progress and offers “Continue where you left off”.
- **Quiz progress and retry**: answers and missed-question records are stored in `ad-tech-101-quiz-v1`. Once all 20 questions are answered, a missed-question review links back to each question and explanation, and “Retry missed questions” resets only the wrong answers while preserving correct ones. Resetting clears the record.
- **Persisted skills checklist**: the 24-item checklist is stored in `ad-tech-101-skills-v1`, restored on refresh, and can be cleared in one click.
- **Print / export PDF**: before printing, all 43 `details` (29 static collapses + 14 generated chapter outlines) open automatically and restore afterward; scroll-reveal elements are forced visible. Interactive labs collapse to a titled note (“Interactive lab — available in the web edition”) while prose, formulas, tables, and self-check explanations remain intact. Each module starts on a new page.
- **Accessibility and responsiveness**: semantic markup, `aria-label` / `aria-live`, keyboard-operable controls, `prefers-reduced-motion` fallbacks, and responsive layouts with no horizontal overflow at 390 px.
- **Teaching Deck entry points**: the Instructor Guide sidebar (“Teaching Deck · Present Mode”), footer, and resource index link to [`deck.html`](deck.html); 13 decks support ←/→ paging, Home/End, N for notes, and F for fullscreen, and resume on refresh; only the current card index and notes setting are stored locally (`ad-tech-101-deck-v1`).
- **Learning Path Finder entry points**: the sidebar (“Learning Path Finder”) and footer link to [`path.html`](path.html), which builds a 13-stop route in 2 minutes without scoring. The result is stored in `ad-tech-101-path-v1` and can be reset; on mobile the sticky sidebar keeps only the chapter links to save screen space.
- **Instructor Guide entry points**: the learner-edition sidebar (“Instructor Guide · Lesson Plans”) and footer link to the teacher edition, with 13 lesson plans, an interactive scheduling builder, and assessment tools.
- **Data boundary**: no backend, no cookies, no third-party analytics; learning records stay in the local browser.

## Learning path finder

**Live pages**: English https://norwinyu.github.io/ad-tech-101/en/path.html · Chinese https://norwinyu.github.io/ad-tech-101/path.html . Source files: [`path.html`](path.html) / [`en/path.html`](en/path.html); scripts: [`assets/path.js`](assets/path.js) / [`assets/path-en.js`](assets/path-en.js); shared `assets/style.css`.

- **Four diagnostic questions**: 5 backgrounds; 5 goals for this course; 3 weekly time budgets; an 8-topic self-rating of what you can already explain (multi-select; leave unsure items unchecked).
- **Personalized generation**: each background has its own 13-stop order (all modules stay included; only the sequence changes). The goal highlights 4–8 emphasis modules; checked topics turn their modules into “Test first / Quick skim,” while the rest become “Priority focus / In sequence.” M13 is always the final check.
- **Result panel**: route title and rationale, estimated self-study time (6–11 hours, counting known topics at reduced time), suggested pace (1.5 / 3.5 / 5.5 hours per week), priority / test-first count, first stop, and 13 labeled step cards linking straight to the learner modules.
- **Persistence and restart**: results are stored in `localStorage` (`ad-tech-101-path-v1`) and restore on reload; “Reset diagnostic” clears the record and form. No account, network request, or third-party analytics.
- **Quick-start paths**: four typical background routes fill and generate in one click; a full M01 → M13 order is also shown with direct links to the Instructor Guide, final quiz, and glossary appendix.
- **Privacy and scope**: the path is a learning suggestion, not an exam or a credential, and does not replace teacher scheduling. All rules and weights run client-side and must be kept in sync when modules change.
- **Printing**: the generated path prints on its own (form and controls hidden): Chinese PDF **5 pages / 4,157 chars**, English **6 pages / 10,491 chars**.

## Teaching deck and presentation mode

**Live pages**: English https://norwinyu.github.io/ad-tech-101/en/deck.html · Chinese https://norwinyu.github.io/ad-tech-101/deck.html . Source files: [`deck.html`](deck.html) / [`en/deck.html`](en/deck.html); scripts: [`assets/deck.js`](assets/deck.js) / [`assets/deck-en.js`](assets/deck-en.js); shared `assets/style.css`.

- **13 sets × 4 cards = 52 cards**: every module M01–M13 has four cards—an opening Question card (core question, why it matters, predict-first prompt), a Mechanism card (key points, formula, numeric or business example), an Interaction card (predict-first, 3 classroom steps, links to its lab and full lesson plan), and a Wrap-up card (3–4 takeaways, exit ticket, homework, and a learner-module link).
- **Aligned with the Instructor Guide**: card order, core questions, lab names, and lesson plans match one-to-one; interaction cards open `#mN` in the learner edition or `#lesson-mN` in the Instructor Guide in a new tab so your place is preserved.
- **Keyboard and fullscreen**: `←`/`→`/`PageUp`/`PageDown` page, `Home`/`End` jump to first/last, `N` toggles notes, and `F` requests/exits fullscreen; Esc exits fullscreen. In fullscreen presenting only the current card, transport, and progress remain visible; notes are hidden automatically and can be read below the stage in normal view.
- **Navigation and resume**: 13 module tabs and 13 overview cards (showing each module's opening question) jump to a set's first card; the current card index and notes setting are stored in `ad-tech-101-deck-v1` and restored on refresh.
- **Print / PDF**: the print edition contains all 52 cards on white pages, one per page; buttons, links, and projection backgrounds are hidden while card content and speaker notes remain. Chinese: **52 pages / 14,432 chars**; English: **52 pages / 40,253 chars**.
- **Scope**: the cards are the projection backbone for a 45–120 minute class; they do not replace the full lesson plans in the Instructor Guide or the formula derivations in the learner edition. Platform naming and products (e.g., TikTok 2025 `Purchase` / `Lead`, GMV Max) remain subject to the latest official documentation.

## Instructor Guide and lesson plans

**Live pages**: English https://norwinyu.github.io/ad-tech-101/en/instructor.html · Chinese https://norwinyu.github.io/ad-tech-101/instructor.html . Source files: [`instructor.html`](instructor.html) / [`en/instructor.html`](en/instructor.html); interaction scripts: [`assets/instructor.js`](assets/instructor.js) / [`assets/instructor-en.js`](assets/instructor-en.js).

- **How to use the handbook**: a four-step preparation workflow, target settings (university electives, bootcamps, corporate training, mentored self-study), prerequisites, and enrollment advice.
- **Interactive scheduling builder**: 6h workshop (6 sessions / 360 minutes), 18h standard course (12 × 90 minutes), and 30h semester course (15 × 120 minutes). Each session lists its modules, classroom thread, and a tangible deliverable; scheduling principles accompany each choice.
- **13 module-by-module lesson plans**: mapped one-to-one to learner modules M01–M13, each with a core question, suggested class time, learning objectives, a stage-by-stage flow (time, teacher action, learner action), discussion prompts, common pitfalls, homework, assessment, and a direct “Open learner edition” link. All 13 modules are covered, including the merged topics inside M05 / M08 / M09 / M12.
- **Assessment and grading**: suggested grade weights; a teacher answer key and blueprint for the 20-question final quiz across six competency areas (covering questions 1–20); a three-level rubric for problem framing, evidence and calculations, engineering practicality, and communication/reflection; plus a 30h course-project brief.
- **Facilitation**: the POEE teaching routine (predict → observe → explain → vary), recommended emphasis for four learner backgrounds, online/offline and equipment preparation, and a classroom FAQ.
- **Resources and pre-class prep**: 13 resources linked straight into the matching learner sections, a 15-minute pre-class checklist, notes on fact freshness and versions, and feedback guidance.
- **Printing**: the handbook prints separately (navigation and scheduler controls hidden automatically): Chinese PDF **22 pages**, English PDF **29 pages**. It shares `assets/style.css`, adds no build step or dependencies, and the scheduler is local vanilla JavaScript.

## Fact-checking and references

Platform products, event names, and documentation change continuously. The course underwent a **fact-check pass in December 2026**. Key updates and their official sources:

- **TikTok standard event names**: effective May 1, 2025 for Web / Offline / CRM, `CompletePayment` became `Purchase` and `SubmitForm` became `Lead`, with legacy names still accepted. `ClickButton` and `PlaceAnOrder` entered soft deprecation: removed from documentation in 2025, still supported through 2027. App-channel changes followed in H2 2025. See [TikTok Ads Manager — How to Adopt TikTok’s Updated Standard Events](https://ads.tiktok.com/resources/help/article/how-to-adopt-tiktoks-updated-standard-events).
- **TikTok Shop Ads and GMV Max**: from July 2025, GMV Max is the default and only supported campaign type for TikTok Shop Ads, covering Product GMV Max and LIVE GMV Max; LIVE Shopping Ads, Product Shopping Ads, and Video Shopping Ads can no longer be created. LIVE GMV Max drives traffic to livestreams; its optimization objective and reporting definitions follow the official documentation. See [TikTok Ads Manager — Differences between LIVE Shopping Ads and LIVE GMV Max campaigns](https://ads.tiktok.com/resources/help/article/differences-between-live-shopping-ads-and-live-gmv-max-campaigns).
- **Video Shopping Ads and Catalog Ads**: since April 2023, Collection Ads and Dynamic Showcase Ads have been discontinued, with their core capabilities folded into Video Shopping Ads; Catalog Ads is the catalog-driven shopping format. See [TikTok Ads Manager — Product Sales Advertising Objective](https://ads.tiktok.com/help/article/new-product-sales-advertising-objective).
- **Privacy and protocols**: AdAttributionKit has been the successor to SKAdNetwork since iOS 17.4. OpenRTB 2.6 places the GDPR applicability flag and the TCF consent string in `regs.gdpr` and `user.consent`, and supports GPP. Actual field support depends on the IAB Tech Lab specification, exchanges, and platform documentation.
- **Browser storage and third-party cookies**: Chrome announced in 2025 that it would keep third-party cookies while adjusting Privacy Sandbox APIs; Safari ITP and private browsing modes may still restrict storage and tracking. Browser policy is fast-moving; consult official vendor announcements.

For everything else (OpenRTB, MMPs, ad platforms, and verification vendors), refer to the respective official documentation and market policies. Opinions, numeric examples, and teaching simplifications are the author’s own and do not represent any platform or vendor.

## Architecture and local setup

| Item | Notes |
|---|---|
| Stack | HTML5, CSS3 (custom properties, Grid / Flexbox, Keyframes, `prefers-reduced-motion`), vanilla JavaScript (ES6+, no dependencies) |
| Build | None. The static files are the product |
| Chinese edition | [`index.html`](index.html) + `assets/style.css` + `assets/app.js` |
| English edition | [`en/index.html`](en/index.html) + `assets/style.css` + `assets/app-en.js` (references `../assets/`) |
| Instructor Guide | [`instructor.html`](instructor.html) (Chinese) + [`en/instructor.html`](en/instructor.html) (English) + `assets/instructor.js` / `assets/instructor-en.js`; shares `assets/style.css` |
| Learning Path Finder | [`path.html`](path.html) (Chinese) + [`en/path.html`](en/path.html) (English) + `assets/path.js` / `assets/path-en.js`; shares `assets/style.css` |
| Teaching Deck | [`deck.html`](deck.html) (Chinese) + [`en/deck.html`](en/deck.html) (English) + `assets/deck.js` / `assets/deck-en.js`; shares `assets/style.css` |
| Deployment | GitHub Actions → GitHub Pages; pushes to `main` deploy automatically |
| Data and privacy | No backend, no cookies, no third-party analytics; `localStorage` only for local learning records |
| Browser support | Current evergreen Chrome / Edge / Safari / Firefox from the last two years |

No dependencies to install and no build step:

```bash
# Option 1: open directly
open en/index.html
# Chinese edition: open index.html
# Instructor Guide: open instructor.html
# English Instructor Guide: open en/instructor.html
# Learning Path Finder: open path.html
# 学习路径诊断：open en/path.html
# Teaching Deck: open deck.html
# 课堂讲解卡：open en/deck.html

# Option 2 (recommended): local static server
python3 -m http.server 8080
# English: http://localhost:8080/en/
# Chinese: http://localhost:8080/
# Instructor Guide: http://localhost:8080/instructor.html
# English Instructor Guide: http://localhost:8080/en/instructor.html
# Learning Path Finder: http://localhost:8080/path.html
# 学习路径诊断：http://localhost:8080/en/path.html
# Teaching Deck: http://localhost:8080/deck.html
# 课堂讲解卡：http://localhost:8080/en/deck.html
```

## Project structure

```text
.
├── index.html                      # Chinese edition: 13 modules + glossary & formula appendix (section#m1..#m14)
├── instructor.html                 # Chinese Instructor Guide: scheduler, 13 lesson plans, assessment blueprint, facilitation
├── path.html                       # Chinese Learning Path Finder: diagnostic form, route engine, results
├── deck.html                       # Chinese Teaching Deck: 13×4 projection cards, fullscreen presenting, print
├── en/
│   ├── index.html                  # English edition (mirrors the Chinese edition)
│   ├── instructor.html             # English Instructor Guide
│   ├── path.html                   # English Learning Path Finder
│   └── deck.html                   # English Teaching Deck
├── assets/
│   ├── style.css                   # design tokens, layout, animations, responsiveness, a11y fallbacks
│   ├── app.js                      # Chinese interaction logic
│   ├── app-en.js                   # English interaction logic (same architecture and behavior)
│   ├── instructor.js               # Chinese Instructor Guide: PLANS / LESSONS / BLUEPRINT and rendering logic
│   ├── instructor-en.js            # English Instructor Guide script
│   ├── path.js                     # Path Finder: MODULES / TRACKS / GOALS / TOPICS and local generator logic
│   ├── path-en.js                  # English Path Finder script
│   ├── deck.js                     # Teaching Deck: DECKS (13×4 data) and keyboard / fullscreen / storage / print logic
│   ├── deck-en.js                  # English Teaching Deck script
│   ├── preview.png                 # README preview image (homepage)
│   ├── preview-gallery.png         # README preview image (M12 Ad Format Gallery)
│   ├── preview-instructor.png      # README preview image (Instructor Guide)
│   ├── preview-path.png            # README preview image (Learning Path Finder result)
│   └── preview-deck.png            # README preview image (Teaching Deck)
├── .github/workflows/pages.yml     # GitHub Pages deployment
├── .nojekyll                       # serve static files as-is
├── README.md                       # Chinese README
└── README.en.md                    # English README
```

## Extending the course

- **Add a module**: follow the existing `<section class="module" id="mN" data-mod="mN">` pattern in `index.html`; update the sidebar `.side-link`, `moduleIds` at the top of `assets/app.js`, the progress denominator, and `#progtext`. Mirror the change in the English edition and `assets/app-en.js`.
- **Add a quiz question**: append `{ q, opts, a, expl }` to the `QUIZ` array in `assets/app.js` and `assets/app-en.js`, where `a` is the index of the correct option.
- **Tune the ad-serving animation**: candidate ads are defined in `SIM_ADS` (bid, pCTR, pCVR, compliance), phase durations and narration in `PHASES`, and styles in the `adsim` section of `assets/style.css`.
- **Add an interactive lab**: follow the existing pattern — select by `id`, listen for `input` / `click`, announce results with `aria-live="polite"`, prefer CSS transition / keyframes, and honor `prefers-reduced-motion`.
- **Update platform facts**: when changing event names, product names, or placements, update both language editions, the interaction scripts, the “What’s new” section, and the references above, then re-run the regression and parity checks.
- **Keep the Instructor Guide in sync**: when adding or reshaping modules, update `PLANS` (sessions and deliverables), `LESSONS` (13 lesson plans), and `BLUEPRINT` (quiz numbers / answers) in `assets/instructor.js` / `assets/instructor-en.js`, plus the teacher-page links; keep `Mxx` codes mapped to the same learner modules.
- **Keep the Learning Path Finder in sync**: when module content or order changes, update `MODULES` (codes, titles, weights), `TRACKS` (five 13-stop orders), `GOALS` (emphasis modules), `TOPICS` (topic-to-module mapping), and the three time budgets in `assets/path.js` / `assets/path-en.js`; keep the 13 `mN` targets mapped to the learner `section#mN` ids and update the Instructor Guide resource row.
- **Keep the Teaching Deck in sync**: when changing module content, labs, or lesson plans, update `DECKS` in `assets/deck.js` / `assets/deck-en.js` (four cards per module in the order `cover → concept → lab → exit`), including formulas, numbers, and speaker notes. Interaction cards link to `#mN` and the Instructor Guide `#lesson-mN`; regenerate and verify the 52-page print PDF.

## Quality assurance

The development edition is verified with Playwright at desktop (1440 × 950) and mobile (390 × 844) viewports; test scripts are for development verification only and are not committed to the repository.

| Check | Coverage | Result |
|---|---|---|
| Core regression (Chinese / English) | Module structure (14 sections), all interactive controls, computed values, quiz and skills persistence, progress bar, Instructor Guide and Path Finder links | **82 / 82** in each edition, 0 failures |
| Learning Path Finder suite | 5 backgrounds × 5 goals × 3 time budgets × 8 topics; required-field validation; 13-stop order / tags / links; 6–11 hours and 8 / 4 / 2-week conversions; known-topic 6h floor; save / restore / reset; 4 quick routes; print button / CSS; navigation and mobile; bilingual static ids / tag structure | **65 / 65** passing |
| Path Finder print / PDF | Print CSS hides form and controls, reveals result and 13 stops; real Chrome A4 PDF and text extraction | **14 / 14**; Chinese 5 pages / 4,157 chars; English 6 pages / 10,491 chars |
| Bilingual parity | Static DOM ids, tag structure, language switch, CJK residue on English pages | **278 / 278** static ids identical; identical tag structure; only the language switch keeps 7 Chinese characters |
| Ad Format Gallery suite | 20 formats rendered, info panels, switching / replay / next, all interactions, mobile layout per format | Chinese **116** + English **76** + mobile **20**, all passing |
| Budget Pacing Lab | Standard / Accelerated, budgets 1k / 6k / 20k, spend-out time, zero bars, bar animation, reset | **44** checks passing (33 Chinese + 11 English) |
| Skills checklist persistence | Save ticks, restore on reload, uncheck, clear, clear-persists-after-reload | **28** checks passing (14 per language) |
| Final quiz and missed-question retry | Answer persistence, reload restore, missed-question review, retry only missed, perfect score, reset, mobile | **54** checks passing |
| Glossary & formula appendix | 55 terms, category counts, filtering, search, empty state, Escape, chapter links (including remapped anchors), mobile | **34** checks passing (25 Chinese + 9 English) |
| Teaching Deck suite | 13 sets × 4 card types and fields; 52 print copies; ←/→/Home/End/PageUp/PageDown and boundaries; N notes, F fullscreen simulation; 13 tabs / overview; 13 lab and lesson-plan links; position / notes restore; print CSS; mobile; bilingual static ids / tag structure | **72 / 72** passing |
| Teaching Deck print / PDF | Print edition contains all 52 cards regardless of current screen position, hides buttons and links, one card per page with speaker notes; real Chrome A4 PDF and text extraction | **16 / 16**; Chinese 52 pages / 14,432 chars; English 52 pages / 40,253 chars |
| Instructor Guide suite | Bilingual rendering; 13 lesson plans / flows / objectives; scheduler 3 plans (6 / 360, 18 / 1080, 30 / 1800 minutes), switching and ARIA; 20-question blueprint 1–20 and answers; active-nav lock; print wiring; mobile overflow; Teaching Deck entry and resource row; bilingual static ids / tag structure | **66 / 66** passing |
| Instructor Guide print / PDF | Print CSS hides navigation and controls, lesson plans and schedule remain visible, real Chrome A4 PDF and text extraction | **18 / 18**; Chinese 22 pages / 26,355 chars; English 29 pages / 66,219 chars |
| Print / PDF | `beforeprint` / `afterprint`, print CSS, real Chrome A4 PDF and text extraction | **27** checks passing; 43 `details`; Chinese 62 pages / 110,422 chars; English 61 pages / 259,367 chars |
| Animations and navigation | Ad-serving animation 7 phases / stepping / speed / terminal state; three-network flow; incrementality 4 scenarios; ROAS levers; 25 OpenRTB checks; 27 IVT checks; 14 generated outlines; full-text search; no mobile horizontal overflow | All passing; no console errors |

**PDF measurements** (Chrome A4, verified with `pdfinfo` / `pdftotext`): learner-edition Chinese **62 pages** (6.74 MB, 110,422 text chars) and English **61 pages** (3.89 MB, 259,367 text chars); both contain all merged topics and the glossary appendix in full, with no blank pages. The Instructor Guide PDFs measure Chinese **22 pages / 26,355 chars** and English **29 pages / 66,219 chars**; the Learning Path Finder PDFs measure Chinese **5 pages / 4,157 chars** and English **6 pages / 10,491 chars**; the Teaching Deck PDFs measure Chinese **52 pages / 14,432 chars** and English **52 pages / 40,253 chars**.

## Scope and editorial boundaries

- **Teaching simplifications**: formulas, auction mechanics, attribution, and window definitions are distilled for understanding. Real platform rules, default windows, product names, and billing details change over time; consult each platform’s official help center / Ads Manager / documentation.
- **Animations are conceptual**: the candidate counts, the ~100–200 ms latency range, competitor behavior, and model details in Module 03 are simplified. Production system boundaries, latency, and rules vary by platform; multi-path retrieval, coarse / fine ranking, and online / nearline / offline compute are common industry practice.
- **Field-observation cases**: the examples in Modules 09 / 10 (cross-page loss of `ttclid`, tag-loading differences before and after consent, a server-side tag sharing an `event_id` with a browser pixel, anonymous events without `external_id`) come from a one-off observation of public websites via a US egress on 2026-12-22. They illustrate phenomena only and **do not represent any brand’s complete or current configuration, nor do they assert anything about a brand’s compliance status**.
- **Privacy and compliance**: privacy rules and consent mechanisms evolve continuously; references to legislation, platform capabilities, and engineering practices are for technical discussion and are not legal advice.
- **Numbers**: every amount, conversion rate, sample size, and z-test output is a teaching example and does not correspond to a real account.
- **Statistical approximation**: the Experiment Design & Statistics topic in M08 uses the normal-approximation sample-size formula for a two-proportion test (equal groups, two-sided). Small samples, very low conversion rates, unequal allocation, or cluster-randomized designs need exact calculation / simulation and adjustments appropriate to the design.
- **Protocols and market rules**: the OpenRTB fields in M05’s programmatic topic, examples, and auction descriptions are teaching excerpts based on common OpenRTB 2.x usage. IAB Tech Lab spec versions, extension fields, exchange clearing rules, deal terms, and supply-chain requirements vary — rely on the official specifications and each exchange’s documentation.
- **Anti-fraud data**: all channels, devices, CTIT values, retention figures, and risk scores in the M09 Traffic Integrity Desk are fictional teaching data. GIVT / SIVT taxonomies and IVT decisions vary by verification vendor, industry, and region; real decisions should combine independent verification, raw logs, contract terms, and legal advice.
- **Glossary and formulas**: definitions and formulas in the closing glossary appendix use the course’s unified teaching conventions. Some terms differ slightly across organizations and regions; refer to official documentation and platform definitions for production use.
- **Ad Format Gallery**: every interface, animation, data point, and brand in the M12 gallery topic is a teaching illustration, not an official platform screenshot or a real ad. TikTok, Google, YouTube, Meta, Facebook, Instagram, Amazon, and other names are trademarks of their respective owners and are used only to identify and teach about the platforms. Placement names, availability, creative specs, interactions, billing, and measurement definitions vary by region, version, and time; rely on each platform’s official Ads Manager, Help Center, and policies. GlowSkin, FitPulse, LumaLeaf, and other brands are fictional.

## Feedback and contributions

Please use GitHub Issues for questions, corrections, and content suggestions. Pull requests should keep both language editions in sync and describe the official sources checked for any platform-related change (with links and publication dates) along with the checks performed.

## License

Course content and code are provided for learning and discussion. For reposting, commercial use, or training redistribution, please contact the author first. Forks for personal study are welcome; please retain a link to the original source.

---

**Ad Tech 101** · Built for readers who want to understand how advertising systems actually work.
