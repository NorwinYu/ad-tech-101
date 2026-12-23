# Ad Tech 101 · Interactive Course

[中文](README.md) · **English**

> From “run an ad” to “knowing what it really earned” — a systems course in advertising for beginners and engineers.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-English-0d9488?style=flat-square)](https://norwinyu.github.io/ad-tech-101/en/)
[![中文版](https://img.shields.io/badge/Live%20Demo-中文-4f46e5?style=flat-square)](https://norwinyu.github.io/ad-tech-101/)
[![Static](https://img.shields.io/badge/site-pure%20HTML%20%C2%B7%20CSS%20%C2%B7%20JS-f59e0b?style=flat-square)](#architecture)
[![No Build](https://img.shields.io/badge/build-none-64748b?style=flat-square)](#run-locally)

**Ad Tech 101** is an open, interactive course on digital advertising. Organized around the full lifecycle of a campaign, it weaves 13 modules plus five in-depth appendices (experiment design & statistics; programmatic advertising & OpenRTB; ad fraud & invalid traffic; glossary & formula cheat sheet; ad format gallery), 7 interactive animations, a gallery of 20 interactive ad placements, 1 visual lab, 1 term quick reference and 10+ hands-on interactions into one connected body of knowledge: the ad ecosystem, campaign workflow, auctions and billing, core metrics, targeting and audiences, attribution and measurement, experiment design and statistics, programmatic trading, ad integrity and traffic quality, event tracking, privacy and consent, troubleshooting, and TikTok’s product landscape.

Unlike explainers that stop at definitions, this course is structured like a **textbook**. Every module contains learning objectives, an interactive lab, an in-depth section (definitions, principles, formula derivations, worked numerical examples and common pitfalls), a summary, and self-check questions with hidden answers. Appendix A adds a rigorous treatment of experiment design, statistical significance and sample-size planning; Appendix B unpacks real-time bidding protocols and the supply chain of the open internet, Appendix C covers GIVT / SIVT, layered detection signals and a closed-loop anti-fraud program; Appendix D gathers 55 searchable terms, 16 formulas and the most-confused concept pairs in a one-page cheat sheet; Appendix E turns 20 mainstream placements from TikTok, Google (incl. YouTube), Meta and Amazon into switchable, clickable animated illustrations. Readers don’t just “get the idea” — they leave with a framework they can apply to account diagnostics, attribution reconciliation and technical troubleshooting.

![Course home preview](assets/preview.png)

![Ad Format Gallery (Appendix E): 20 mainstream placements, switchable, clickable and replayable](assets/preview-gallery.png)

---

## Contents

- [Live editions](#live-editions)
- [Highlights](#highlights)
- [Curriculum](#curriculum)
- [Animations and interactive labs](#animations-and-interactive-labs)
- [Learning experience](#learning-experience)
- [Architecture](#architecture)
- [Run locally](#run-locally)
- [Project structure](#project-structure)
- [Extending the course](#extending-the-course)
- [Quality assurance](#quality-assurance)
- [Editorial notes and scope](#editorial-notes-and-scope)
- [License and usage](#license-and-usage)

---

## Live editions

| Edition | URL |
|---|---|
| English | https://norwinyu.github.io/ad-tech-101/en/ |
| Chinese (中文) | https://norwinyu.github.io/ad-tech-101/ |
| Chinese README | [README.md](README.md) |

Both editions cover the same syllabus one-to-one and can be switched from the top bar (`EN` / `中文`).

## Highlights

- **Structured progression** — ecosystem → campaign flow → auctions → metrics → targeting → attribution → tracking → privacy → troubleshooting → platform products, with modules cross-referencing each other.
- **Textbook format** — 13 modules, each with an introduction, interactive lab, deep dive, summary and self-check, plus five in-depth appendices: experiment design & statistics, programmatic advertising & OpenRTB, ad fraud & invalid traffic, glossary & formulas, and an ad format gallery. Includes formula derivations, worked numeric examples, glossary tables, definition-alignment checklists, runbooks and an experiment-planning checklist.
- **Animation-driven explanations** — an ad-serving simulation, a three-lane online / nearline / offline data-flow animation, a randomized incrementality lab, a ROAS decomposition lab, a budget pacing lab and an interactive gallery of 20 ad placements make abstract mechanics visible and manipulable.
- **Engineering depth** — not only *what* a concept is, but where the data comes from, why definitions diverge, how the system implements it, and how to prove and fix discrepancies.
- **Practice-oriented** — ROAS and break-even economics, reconciliation bridges, event-schema design, a 12-point tracking QA checklist, runbooks for five failure classes, and a professional troubleshooting report template.
- **Zero dependencies** — plain HTML, CSS and JavaScript; no framework, no build step, no external fonts or CDNs. Clone and open, or read fully offline.
- **Bilingual** — complete Chinese and English editions with dedicated pages and interaction scripts kept in parity.

## Curriculum

| # | Module | What you will learn | Interactive element |
|---|---|---|---|
| 01 | The Ad Ecosystem | Advertisers, agencies, platforms, users, DSPs / SSPs / AdX, MMPs, verification and data tools; first-, second- and third-party data; money, attention and data flows; closed platforms vs open programmatic | Click the ecosystem map to inspect each role |
| 02 | The Campaign Journey | The 9-step workflow, team responsibilities (RACI), the learning phase and campaign lifecycle, a 6-question retrospective | 9-step flow with autoplay and stepping |
| 03 | How an Ad Is Chosen Inside TikTok | Four pre-launch gates; request → retrieval → ranking (pCTR / pCVR / eCPM) → auction filtering → rendering → feedback learning; why production systems add coarse ranking and multi-path retrieval; online / nearline / offline compute | **Full ad-serving simulation** (~15 s; play / pause / single-step / speed / replay) and a **three-network data-flow animation** |
| 04 | Account Structure & Goals | Responsibility boundaries of Campaign → Ad Group → Ad; translating business goals into optimization events; the learning phase; common misconfigurations | Click the three-level tree to inspect configuration |
| 05 | Billing & Auctions | CPM / CPC / CPA / oCPM; eCPM derivation; first-price, second-price and generalized auctions; the 8-step charge pipeline; bidding strategies and budget pacing; diagnosing under- and overspend | Adjust bid, pCTR and pCVR to see eCPM and a three-way auction; **Budget Pacing Lab** (24-hour delivery animation for Standard vs Accelerated delivery with an adjustable daily budget) |
| 06 | Metrics Lab | CTR, CVR, CPM, CPC, CPA, ROAS, iROAS, LTV / CAC; ROAS decomposition; break-even ROAS = 1 ÷ gross margin; a diagnostic table | Six linked metric calculators; **ROAS Decomposition Lab** with a break-even line and a per-¥1,000 P&L |
| 07 | Targeting & Audiences | Platform vs first-party vs third-party data; interest and behavior, lookalikes, retargeting, exclusions; the trade-off between reach, precision and cost; frequency and overlap; privacy constraints | Five audience pools, layer by layer |
| 08 | Attribution & Measurement | The counterfactual problem; touchpoint, window and model; eight attribution models compared; platform attribution vs self-attribution vs incrementality experiments vs MMM; how not to be misled | An attribution walkthrough on a multi-touch journey; **Incrementality Lab** (randomized control, iROAS, z-test) |
| 09 | Tracking & Data Pipeline | Event data model; Pixel / Events API / MMP; anonymous ID, hashed PII and `event_id` deduplication; lifecycle of a single event; a 12-point QA checklist; error → symptom → fix | Three reporting pipelines; dual-path deduplication; `ttclid` relay vs loss |
| 10 | Privacy & Consent | GDPR / CCPA / ATT / SKAN / ITP; the consent state machine; technical responses to signal loss; Clean Rooms and modeling | Before- vs after-consent tag loading |
| 11 | Troubleshooting Lab | Ten items to align definitions; a 150-vs-110 reconciliation bridge; runbooks for five failure classes; a professional report template | A three-step, retryable case exercise |
| 12 | TikTok Products & Glossary | Twelve product surfaces; four conversion paths and their tracking requirements; standard web events; reporting vocabulary; glossary; official resources | Comparison tables and expandable glossary; closing pointer to the Appendix E Ad Format Gallery |
| 13 | Final Quiz & Self-Assessment | **Twenty multiple-choice questions with instant explanations** (covering all 13 modules and 3 appendices, including sample size, p-values, SRM, OpenRTB auction scenarios and anti-fraud cases); three comprehensive exercises (metrics, reconciliation, attribution); a 24-item skills checklist; a 12-stop journey of one order | Instant scoring out of 20, progress saved locally; each answer highlights correctness and explanation immediately; **missed-question review + retry only the missed questions**; tickable skills checklist saved locally (with one-click clear) |
| A1 | Appendix A · Experiment Design & Statistics | H₀ / H₁, Type I / Type II errors, α and power, p-values and confidence intervals; sample-size formula for the two-proportion test and duration planning; six designs (A/B, A/B/n, holdout, geo, switchback, cluster); six pitfalls (peeking, SRM, multiple comparisons, novelty, ITT, underpowered tests); a 7-step experiment checklist | **Sample Size & Power Lab**: adjust baseline CVR, relative MDE, α (0.10 / 0.05 / 0.01), power (80% / 90%) and daily traffic per group to compute sample per group, total sample and days; an animated SVG of the H₀ / H₁ distributions shows the rejection region, α/2 area and power |
| A2 | Appendix B · Programmatic Advertising & OpenRTB | Programmatic ecosystem roles; the 6-step RTB sequence; key BidRequest / BidResponse fields with excerpted JSON (`imp`, `tmax`, `at`, `bidfloor`, `impid`, `price`, `adm`, `nurl` / `burl` / `lurl`); first-price, second-price-plus, floors and bid shading; open auction / private auction / preferred deal / programmatic guaranteed; header bidding, S2S, ads.txt / sellers.json / schain and SPO; latency budgets, consent signals, brand safety and IVT; a 7-point backend checklist | **OpenRTB Auction Lab**: adjustable CPM bids and latency for three DSPs, `tmax`, bid floor and auction type; the timeline advances in milliseconds with bids, timeouts, below-floor filtering and the winner highlighted live; shows clearing price, Win/Loss notices and billing steps |
| A3 | Appendix C · Ad Fraud & Invalid Traffic | Boundaries between GIVT / SIVT / ad fraud / brand safety; seven common schemes (data-center bots, ad stacking, domain spoofing, click farms, click injection, click flooding, device farms); six layers of signals (network, device, impressions, clicks, installs / CTIT, attribution chain); pre-bid / in-flight / post-bid closed loop; HMAC + timestamp window + nonce, idempotency and rate limiting, IVT rate and false-positive rate; evidence, disputes and deductions | **Traffic Integrity Desk**: four samples (normal user, data-center bot, click farm, ad stacking); reveals six signal layers with normal / suspicious / anomalous evidence, then animates the risk score and gauge (8 / 94 / 88 / 82) with a verdict and response advice; supports reset and mid-scan cancellation |
| A4 | Appendix D · Glossary & Formula Cheat Sheet | 16 formulas (CTR / CVR / CPM / CPC / CPA / AOV / ROAS / break-even ROAS / iROAS / three eCPM variants / sample size & MDE / two-proportion sample-size formula / win rate); 10 most-confused concept pairs; 55 terms in five categories (Ecosystem & Trading 10, Auctions & Billing 10, Metrics, Attribution & Statistics 16, Tracking & Privacy 9, Anti-Fraud & Traffic Quality 10); 3 Feynman-style exercises and 2 self-checks | **Glossary quick reference**: keyword search + category filter (combinable) with live result count; 55 term cards (abbreviation / expansion / one-sentence definition / chapter link); empty state and Escape to clear |
| A5 | Appendix E · Ad Format Gallery | 10 TikTok formats (In-Feed, TopView, Spark Ads, Carousel, Collection, Lead Gen, LIVE Shopping, Search Ads, App Promotion, Dynamic Showcase); 4 on Google (Search, Display / GDN, skippable YouTube in-stream, Shopping); 4 on Meta (Facebook Feed, Instagram Feed, Stories, Reels); 2 on Amazon (Sponsored Products, Sponsored Brands); working backward from placement to creative specs, CTAs and events | **Interactive gallery**: 4 platforms × 20 animated placements with switching, replay and next; countdown skip, carousel autoplay, likes, live comments and viewer count, lead form, app install progress, Stories landing page, YouTube skip to content and product-card clicks; each format includes “Where it appears / Demo highlights / When to use · What to measure” |

## Animations and interactive labs

**Seven interactive animations**

1. **Inside ad serving (M03)** — the four pre-launch gates light up; a phone feed requests an ad; five candidate ads are retrieved, scored by pCTR / pCVR and re-sorted as eCPM bars grow; candidates failing budget or frequency capping are excluded; the winner flies into the phone as a *Sponsored* post; then the post-click feedback loop lights up step by step. Includes a synchronized millisecond clock, narration, timeline and worked formula.
2. **Three networks (M03)** — three lanes for online (milliseconds), nearline (seconds–minutes) and offline (hours–days) show continuous data flow at visibly different speeds, illustrating how real-time serving, fresh counters and model training collaborate.
3. **Incrementality Lab (M08)** — randomized control vs treatment groups; adjustable conversion rates, sample size, AOV and ad spend; animated bars and count-ups; platform-attributed ROAS beside true incremental iROAS; a built-in two-proportion z-test flags when a difference is not statistically significant.
4. **ROAS Decomposition Lab (M06)** — adjust CTR / CVR / AOV / CPM / gross margin and watch ROAS, the break-even line and a per-¥1,000 P&L update; one-click “+10%” levers demonstrate sensitivity.
5. **OpenRTB Auction Lab (Appendix B)** — adjustable CPM bids and latency for three DSPs, `tmax`, bid floor and first / second-price selection; the animated timeline shows request broadcast, bid arrivals, timeouts, floor filtering, winner highlight and clearing price; four pipeline nodes (validate → select → Win/Loss notice → impression/billing) light up in sequence; covers default, unsold (all timed out), below-floor and single-valid-bid (second price pays the floor) scenarios.

6. **IVT Triage Lab (Appendix C)** — four traffic samples (normal user, data-center bot, click farm, ad stacking); clicking “Start scan” reveals the six signal layers one by one (360 ms apart) with evidence and a normal / suspicious / anomalous badge; the risk score then counts up (8 / 94 / 88 / 82), the gradient gauge fills, and a low / high-risk verdict with response advice appears; switching samples mid-scan cancels pending timers.

7. **Budget Pacing Lab (M05)** — drag the daily budget and switch between Standard and Accelerated delivery; 24 hourly spend bars animate in sequence while pale background columns show available opportunity and 18:00–22:00 is marked as the high-conversion evening window. Default ¥6,000: Standard spends through 24:00 and fully covers the evening, while Accelerated runs out at 10:42, misses the evening peak and shows a warning; readouts show spent budget, when budget runs out, evening coverage and an explanation of the result. Supports “▶ Simulate one day”, reset and boundary budgets such as ¥20,000 / ¥1,000.

**Visual lab**

8. **Sample Size & Power Lab (Appendix A)** — five parameter controls plus α / power segmented buttons; count-up numbers for sample per group, total sample and expected days; animated SVG curves of the H₀ and H₁ distributions with the right-tail α/2 region and power shaded. Defaults (4% baseline, 10% relative MDE, α = 0.05, power 80%) give 39,475 per group, 78,950 total and 8 days; moving MDE to 5% gives 154,304 per group and 31 days.

**Interactive quick reference and gallery**

9. **Glossary quick reference (Appendix D)** — 55 core terms across five categories: Ecosystem & Trading (10), Auctions & Billing (10), Metrics, Attribution & Statistics (16), Tracking & Privacy (9), Anti-Fraud & Traffic Quality (10). Supports keyword search and category filtering (combinable), a live result count, an empty state and Escape to clear; every card links to its source chapter.

10. **Ad Format Gallery (Appendix E)** — live-rendered animated illustrations of 20 mainstream placements: 10 on TikTok, 4 on Google (incl. YouTube), 4 on Meta and 2 on Amazon. Phone, browser, search-results and video-player shells change with the placement, with automatic entrance, carousel, chat, floating hearts and progress-bar animation; expand and submit a lead form, click “Install” to watch install progress and a postback note, click “Skip ad” to enter the content or feed, click “Shop Now” to simulate a landing page, or click “Boost with Spark” to turn an organic post into a Sponsored one. The illustrative stage sits next to “Where it appears / Demo highlights / When to use · What to measure”; 20 dots mark your position, with replay and next-format controls.

**Other interactive work**: ecosystem map, 9-step campaign flow, account-structure tree, eCPM auction, budget pacing, metrics lab, audience pools, attribution models and windows, three reporting pipelines, dual-path dedup, `ttclid` relay, before/after consent, troubleshooting case, ad format gallery, skills checklist (saved locally) and final quiz.

The search index covers module headings and sub-headings (including h4 titles inside cards), so terms such as `SRM`, `MDE`, `ttclid` and `attribution` jump straight to the relevant passage.

## Learning experience

- **Auto-generated chapter contents** — every module has a collapsible outline linking directly to widgets and deep-dive sections.
- **Full-text topic search** — the sidebar searches chapter headings, paragraphs, list items and table cells. Type `eCPM`, `ttclid`, `CTIT`, `GIVT`, `SIVT`, `consent`, `SRM` and similar terms to locate and jump to headings or body passages across all 13 modules and 5 appendices; body hits show the module and a matching snippet.
- **Local learning progress** — read modules and the last location are saved in browser `localStorage`; on return the course restores progress and offers “Continue where you left off”. Quiz answers and missed-question records plus the 24-item skills checklist are saved locally too (keys `ad-tech-101-progress-v1`, `-quiz-v1`, `-skills-v1`). Data never leaves the browser.
- **Print / Save as PDF** — use “Print / Save as PDF” in the sidebar (footer on mobile) or the browser’s print command; before printing, all collapsed self-check answers and chapter contents open automatically (47 `<details>` in total: 29 static collapses + 18 generated chapter outlines) and restore afterward. Scroll-reveal elements are forced visible for print to prevent blank pages. A4 pagination starts each module on a new page, and interactive labs collapse to a titled note (“Interactive lab — available in the web edition”) so controls and dynamic states do not break pagination; prose, formulas, tables and self-check explanations are preserved in full.
- **Quiz progress and missed-question retry** — answers to the 20 questions are saved in browser `localStorage`, so a refresh or later visit resumes where you stopped. After finishing, a **missed-question review** lists every wrong answer (click to jump to the question and its explanation) and offers “Retry missed questions” — only the wrong answers are reset while correct ones stay locked; the all-correct state shows a perfect-review note. “Retake quiz” clears the saved record.
- **Skills checklist progress** — the 24-item checklist is saved automatically and restored on refresh or a later visit; “↺ Clear” resets all ticks and removes the local record, making periodic self-review easy.
- **Instructional scaffolding** — “You will learn” objectives, collapsible self-check questions with answers, skills checklist, final quiz and comprehensive exercises.
- **Accessibility & responsiveness** — semantic landmarks, `aria-label` / `aria-live` announcements, keyboard-operable diagram nodes, `prefers-reduced-motion` fallbacks, responsive layouts for desktop and mobile.

## Architecture

| Item | Detail |
|---|---|
| Stack | HTML5, CSS3 (custom properties, Grid / Flexbox, keyframes, `prefers-reduced-motion`), vanilla JavaScript (ES6+, no dependencies) |
| Build | None. Static files are the product |
| Chinese edition | [`index.html`](index.html) + `assets/style.css` + `assets/app.js` |
| English edition | [`en/index.html`](en/index.html) + `assets/style.css` + `assets/app-en.js` (referenced via `../assets/`) |
| Deployment | GitHub Actions → GitHub Pages; pushing to `main` publishes automatically |
| Data & privacy | No backend, no cookies, no third-party analytics; only `localStorage` for local progress |
| Browsers | Modern evergreen browsers (recent Chrome / Edge / Safari / Firefox) |

## Run locally

No installation or build step is required:

```bash
# Option 1 — open directly
open index.html
# English edition: open en/index.html

# Option 2 (recommended) — local static server
python3 -m http.server 8080
# Chinese: http://localhost:8080/
# English: http://localhost:8080/en/
```

## Project structure

```text
.
├── index.html                      # Chinese edition: 13 modules + Appendices A/B/C/D/E (section#m1..#m18)
├── en/
│   └── index.html                  # English edition (same structure)
├── assets/
│   ├── style.css                   # design tokens, layout, animations, responsive & a11y fallbacks
│   ├── app.js                      # Chinese interaction logic
│   ├── app-en.js                   # English interaction logic (same architecture & behavior)
│   ├── preview.png                 # README preview image (homepage)
│   └── preview-gallery.png         # README preview image (Appendix E gallery)
├── .github/workflows/pages.yml     # automated GitHub Pages deployment
├── .nojekyll                       # serve static files as-is
├── README.md                       # Chinese README
└── README.en.md                    # this file
```

## Extending the course

- **Add a module**: follow the existing `<section class="module" id="mN" data-mod="mN">` pattern in `index.html`, then update the sidebar `.side-link`, the `moduleIds` array at the top of `assets/app.js`, and the progress total / `#progtext`. Mirror the changes in `en/index.html` and `assets/app-en.js`.
- **Add a quiz item**: append `{ q, opts, a, expl }` to `QUIZ` in both `assets/app.js` and `assets/app-en.js` (`a` is the correct option index).
- **Tune the ad-serving animation**: candidates live in `SIM_ADS` (bid, pCTR, pCVR, eligibility); phase durations and narration live in `PHASES`; visuals live in the `adsim` section of `assets/style.css`.
- **Add an interactive lab**: follow the existing pattern — locate by `id`, listen to `input` / `click`, announce results with `aria-live="polite"`; prefer CSS transitions / keyframes and honor `prefers-reduced-motion`.
- **Tip**: when adding Chinese content, update the English edition in the same change; if an update must be staged, record the gap in the editorial notes of this README.

## Quality assurance

The development edition was verified with Playwright at desktop (1440 × 950) and mobile (390 × 844) viewports; test scripts are not committed to the repository:

- **Core regression**: 80 assertions for each edition, covering module structure, all interactive controls (auction, **budget pacing**, metrics, attribution, tracking, consent, troubleshooting, 20-question final quiz, skills checklist with persistence, the appendix sample-size lab, OpenRTB auction lab, IVT triage lab, glossary quick reference and the **ad format gallery** with YouTube skip), computed values, quiz-progress saving and clearing, and the progress bar.
- **Animation checks**: all 7 phases of the ad-serving simulation, single-stepping, 2× playback and terminal state; the three-network flow widget; the Incrementality Lab in four scenarios (positive, zero, negative lift, insufficient sample); ROAS Lab defaults, levers and break-even verdict; a dedicated 44-check Budget Pacing Lab suite (33 Chinese + 11 English: Standard default, Accelerated running out at 10:42, ¥20,000 covering 75% of the evening, ¥1,000 running out at 02:02, reset, seamless zero bars and bar-height animation); a dedicated 25-check OpenRTB Lab suite (first / second-price clearing, C winning after its latency drops, A below floor, all-timeout no-bid, single valid bid paying the floor, reset, mid-animation clock, search hit); a dedicated 27-check IVT Triage Lab suite (scores 8 / 94 / 88 / 82, normal / suspicious / anomalous signal counts, mid-scan state, sample-switch timer cancellation, reset and search hit).
- **Navigation & persistence**: 18 auto-generated outlines (13 modules + 5 appendices), no duplicate static ids, full-text search jumps (headings and body: `SRM`, `bid shading`, `CTIT`, `GIVT`, …), `localStorage` progress restore and “continue where you left off”; a dedicated 28-check skills suite (14 per language: save ticks, restore on reload, uncheck, clear and clear-persists-after-reload).
- **Bilingual parity**: the English and Chinese editions share the same 278 / 278 static DOM ids and identical tag structure; all 80 English interaction assertions pass; language-switch links work both ways.
- **Final quiz and missed-question retry**: **54 dedicated assertions** across both languages cover saving answers across reloads, wrong-answer explanations, the missed-question review, retrying only missed questions (correct answers preserved), the perfect score state, reset clearing storage, and mobile layout.
- **Print / export**: all **27** dedicated checks pass — `beforeprint` opens all 47 `details`, `afterprint` restores the previous state, print CSS hides navigation, sidebar and interactive controls while forcing reveal elements visible, widgets collapse to a titled note, and each module uses `break-before: page`. PDFs were generated in Chrome and validated with `pdfinfo` / `pdftotext`: **62 pages** for Chinese (6.72 MB, 106,633 text chars) and **62 pages** for English (3.83 MB, 250,805 text chars), both containing Appendices D and E with no blank pages.
- **Appendix D glossary**: **34 dedicated assertions** (25 Chinese + 9 English) cover rendering of 55 terms, category counts 10 / 10 / 16 / 9 / 10, category filtering, English/Chinese search, empty state, Escape reset, reachable chapter links, click navigation and no mobile overflow.
- **Appendix E ad format gallery**: **192 dedicated assertions** (116 Chinese + 76 English) plus **20 mobile layout checks**; they cover rendering, copy, info panels, unique IDs, stage fit, switching, replay, next and wrap-around for all 4 platforms × 20 formats; interactions include like / unlike, TopView skip into the feed, Spark boost, carousel autoplay and dot jump, Collection product click, lead form open / submit, LIVE viewer and comment increments / buy, search typing, install progress / open, Dynamic Showcase rotation, Google search typing, Display creative rotation, YouTube countdown skip into content, Shopping product click, Facebook / Instagram likes, Stories landing round-trip, Reels CTA and Amazon product clicks. At 390px all 20 formats have no horizontal overflow in Chinese or English.
- **Responsive**: no horizontal overflow on mobile; both editions share one design system.

## Editorial notes and scope

- **Teaching simplifications**: formulas, auction mechanics, attribution and window definitions are distilled for understanding. Rules, default windows, product names and billing details of real platforms (TikTok, Google, Meta, etc.) change over time; rely on each platform’s official help center / Ads Manager / documentation.
- **Animations are conceptual**: candidate counts, the ~150 ms timeline, competitor bids and model details in M03 are simplified. Production system boundaries, latency and rules vary by platform; multi-path retrieval, coarse / fine ranking and online / nearline / offline compute are common industry practice.
- **Field-observation cases**: the examples in M09 / M10 (cross-page loss of `ttclid`, tag-loading differences before and after consent, a server-side tag sharing an `event_id` with a browser pixel, anonymous events without `external_id`) come from a one-off observation of public websites via a US egress on 2026-12-22. They illustrate phenomena only and **do not represent any brand’s complete or current configuration**, nor do they assert anything about tracking compliance.
- **Privacy and compliance**: privacy rules and consent mechanisms evolve continuously; references to legislation and platform capabilities are for technical discussion and are not legal advice.
- **Numbers**: every amount, conversion rate, sample size and z-test output is a teaching example and does not correspond to a real account.
- **Statistical approximation**: Appendix A uses the normal-approximation sample-size formula for a two-proportion test (equal groups, two-sided). Small samples, very low conversion rates, unequal allocation or cluster-randomized designs need exact calculation / simulation and adjustments appropriate to the actual design.
- **Protocols and market rules**: Appendix B’s OpenRTB fields, examples and auction descriptions are teaching excerpts based on common OpenRTB 2.x usage. IAB Tech Lab spec versions, extension fields, exchange clearing rules, deal terms and supply-chain requirements vary — rely on the official specifications and each exchange’s documentation.
- **Anti-fraud data**: all channels, devices, CTIT values, retention figures and risk scores in the Appendix C Traffic Integrity Desk are fictional teaching data. GIVT / SIVT taxonomies and IVT decisions vary by verification vendor, industry and region; real decisions should combine independent verification, raw logs, contract terms and legal advice.
- **Glossary & formulas**: Appendix D definitions and formulas use the course’s unified teaching conventions. Some terms differ slightly across organizations and regions; refer to official documentation and platform definitions for production use.
- **Ad format gallery scope**: every interface, animation, data point and brand in Appendix E is a teaching illustration, not an official platform screenshot or a real ad. TikTok, Google, YouTube, Meta, Facebook, Instagram, Amazon and other names are trademarks of their respective owners and are used only to identify and teach about the platforms. Placement names, availability, creative specs, interactions, billing and measurement definitions vary by region, version and time; rely on each platform’s official Ads Manager, Help Center and policies. GlowSkin, FitPulse, LumaLeaf and other brands are fictional.

## License and usage

Course content and code are shared for learning and reference. Please contact the author before republishing, commercial use or distribution in paid training; forking for personal study is welcome — please keep a link back to the original.

---

**Built with care for people who want to understand how advertising actually works.**
