# Ad Tech 101 · Interactive Course

**English** · [中文](README.md)

> From “run an ad” to “know what it really earned”: an ad-systems course for beginners and engineers.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-English-0d9488?style=flat-square)](https://norwinyu.github.io/ad-tech-101/en/)
[![中文版](https://img.shields.io/badge/Live%20Demo-中文-4f46e5?style=flat-square)](https://norwinyu.github.io/ad-tech-101/)
[![Version](https://img.shields.io/badge/version-v2.1-0d9488?style=flat-square)](#whats-new)
[![Updated](https://img.shields.io/badge/updated-2026--12-64748b?style=flat-square)](#whats-new)
[![Static](https://img.shields.io/badge/site-pure%20HTML%20%C2%B7%20CSS%20%C2%B7%20JS-f59e0b?style=flat-square)](#architecture-and-local-setup)
[![No Build](https://img.shields.io/badge/build-none-64748b?style=flat-square)](#architecture-and-local-setup)

**Ad Tech 101** is an open, offline-capable interactive course on digital advertising. Organized around the full lifecycle of a campaign, it brings together the ad ecosystem, campaign workflow, auctions and billing, core metrics, targeting, attribution, experimentation, programmatic trading, anti-fraud, event tracking, privacy and consent, troubleshooting, and the TikTok product landscape into **13 modules and 5 in-depth appendices**.

Rather than stopping at definitions, the course is structured like a **textbook**. Each module consists of learning objectives, an interactive lab, an in-depth treatment (definitions, principles, formula derivations, worked examples, and common pitfalls), a summary, and collapsible self-checks. The appendices extend into experiment design and statistics, OpenRTB, ad fraud, a searchable glossary and formula reference, and an animated gallery of 20 mainstream ad placements. Readers build both a durable mental model and a practical toolkit for account diagnostics, attribution reconciliation, event-tracking QA, and technical troubleshooting.

![Course homepage preview](assets/preview.png)

![Appendix E Ad Format Gallery: animated illustrations of 20 mainstream ad placements](assets/preview-gallery.png)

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

Both editions mirror each other section by section and can be switched from the top bar (`中文` / `EN`). Every interaction runs locally in the browser; no backend is required.

## At a glance

| | |
|---|---|
| Sections | **18**: 13 modules + 5 in-depth appendices (A1–A5) |
| Interactivity | **7 interactive animations**, a **20-placement ad format gallery**, a sample-size visual lab, a glossary quick reference, and 10+ hands-on controls |
| Assessment | 20-question final quiz with missed-question review and retry, a 24-item skills checklist, module self-checks, and 3 comprehensive exercises |
| Languages | Chinese / English; identical static DOM ids and tag structure across editions |
| Learning support | Auto-generated chapter outlines, full-text search, local progress, persisted skills checklist, print / PDF export |
| Engineering | Vanilla HTML / CSS / JavaScript; no framework, no build, no third-party scripts, no external CDN; fully offline-capable |
| Quality | Playwright regression suites, bilingual structural parity checks, and real Chrome A4 PDF generation verified with text extraction |

## What’s new

**v2.1 · December 2026**

- **Fact-check pass**: updated TikTok standard event names (effective May 2025: `CompletePayment` → `Purchase`, `SubmitForm` → `Lead`; `ClickButton` / `PlaceAnOrder` soft-deprecated and supported through 2027), GMV Max (from July 2025, the default and only supported campaign type for TikTok Shop Ads), the consolidation of Video Shopping Ads / Catalog Ads, AdAttributionKit, OpenRTB 2.6 consent fields, and Chrome’s third-party cookie policy. Sources are listed under [Fact-checking and references](#fact-checking-and-references).
- **Appendix E · Ad Format Gallery**: 20 mainstream placements — 10 on TikTok, 4 on Google (including YouTube), 4 on Meta, and 2 on Amazon — rendered live and animated. Supports switching, replay, countdown skip, carousels, form submission, LIVE interaction, install progress, Stories landing pages, and product-card clicks.
- **M05 Budget Pacing Lab**: compares Standard and Accelerated delivery over 24 hours, showing the projected spend-out time, evening-peak coverage, and an explanation of the result.
- **Persisted skills checklist**: the 24-item checklist is saved in `localStorage`, restored on reload, and can be cleared in one click.
- **Verification baseline**: 80 / 80 core assertions pass in each language; gallery suite 116 (Chinese) + 76 (English) + 20 mobile checks; 27 print / PDF checks; static DOM ids match **278 / 278** and tag structure is identical.

## Who it is for and what you will learn

**Audience**

- Beginners and students preparing for work on ad platforms, delivery systems, or data teams;
- Backend, data, and client engineers who need to understand ad-serving flows, metric definitions, tracking protocols, and experiment design;
- QA, technical support, product, and operations staff who need to read account configurations, attribution reports, and mainstream placements;
- Practitioners who want a structured foundation in advertising technology.

**Prerequisites**: no prior advertising experience is required. Basic HTTP / JSON and comfort with ratios and probability are sufficient. Statistical concepts (α, power, p-values) are introduced from first principles in Appendix A and supported by a hands-on sample-size lab.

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
- **Textbook structure**: every module includes objectives, an interactive lab, an in-depth section, a summary, and collapsible self-checks; appendices provide formula derivations, worked numeric examples, terminology cross-references, definition-alignment checklists, runbooks, and experiment-planning checklists.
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
| 05 | Billing & Auctions | CPM / CPC / CPA / oCPM; eCPM derivation; first-price, second-price and generalized auctions; the 8-step charge pipeline; bidding strategies and budget pacing; diagnosing under- and overspend | Adjust bid, pCTR and pCVR to see eCPM and a three-way auction; **Budget Pacing Lab** (24-hour delivery animation for Standard vs Accelerated delivery with an adjustable daily budget) |
| 06 | Metrics Lab | CTR, CVR, CPM, CPC, CPA, ROAS, iROAS, LTV / CAC; ROAS decomposition; break-even ROAS = 1 ÷ gross margin; a diagnostic table | Six linked metric calculators; **ROAS Decomposition Lab** with a break-even line and a per-¥1,000 P&L |
| 07 | Targeting & Audiences | Platform vs first-party vs third-party data; interest and behavior, lookalikes, retargeting, exclusions; the trade-off between reach, precision and cost; frequency and overlap; privacy constraints | Five audience pools, layer by layer |
| 08 | Attribution & Measurement | The counterfactual problem; touchpoint, window and model; eight attribution models compared; platform attribution vs self-attribution vs incrementality experiments vs MMM; how not to be misled | An attribution walkthrough on a multi-touch journey; **Incrementality Lab** (randomized control, iROAS, z-test) |
| 09 | Tracking & Data Pipeline | Event data model; Pixel / Events API / MMP; anonymous ID, hashed PII and `event_id` deduplication; lifecycle of a single event; a 12-point QA checklist; error → symptom → fix | Three reporting pipelines; dual-path deduplication; `ttclid` relay vs loss |
| 10 | Privacy & Consent | GDPR / CCPA / ATT / SKAN / ITP; the consent state machine; technical responses to signal loss; Clean Rooms and modeling | Before- vs after-consent tag loading |
| 11 | Troubleshooting Lab | Ten items to align definitions; a 150-vs-110 reconciliation bridge; runbooks for five failure classes; a professional report template | A three-step, retryable case exercise |
| 12 | TikTok Products & Glossary | Twelve product surfaces; four conversion paths and their tracking requirements; standard web events (including the 2025 naming update: `Purchase` / `Lead`, GMV Max, Catalog Ads); reporting vocabulary; glossary; official resources | Comparison tables and expandable glossary; closing pointer to the Appendix E Ad Format Gallery |
| 13 | Final Quiz & Self-Assessment | **Twenty multiple-choice questions with instant explanations** (covering all 13 modules and 3 appendices, including sample size, p-values, SRM, OpenRTB auction scenarios and anti-fraud cases); three comprehensive exercises (metrics, reconciliation, attribution); a 24-item skills checklist; a 12-stop journey of one order | Instant scoring out of 20, progress saved locally; each answer highlights correctness and explanation immediately; **missed-question review + retry only the missed questions**; tickable skills checklist saved locally (with one-click clear) |
| A1 | Appendix A · Experiment Design & Statistics | H₀ / H₁, Type I / Type II errors, α and power, p-values and confidence intervals; sample-size formula for the two-proportion test and duration planning; six designs (A/B, A/B/n, holdout, geo, switchback, cluster); six pitfalls (peeking, SRM, multiple comparisons, novelty, ITT, underpowered tests); a 7-step experiment checklist | **Sample Size & Power Lab**: adjust baseline CVR, relative MDE, α (0.10 / 0.05 / 0.01), power (80% / 90%) and daily traffic per group to compute sample per group, total sample and days; an animated SVG of the H₀ / H₁ distributions shows the rejection region, α/2 area and power |
| A2 | Appendix B · Programmatic Advertising & OpenRTB | Programmatic ecosystem roles; the 6-step RTB sequence; key BidRequest / BidResponse fields with excerpted JSON (`imp`, `tmax`, `at`, `bidfloor`, `impid`, `price`, `adm`, `nurl` / `burl` / `lurl`); first-price, second-price-plus, floors and bid shading; open auction / private auction / preferred deal / programmatic guaranteed; header bidding, S2S, ads.txt / sellers.json / schain and SPO; latency budgets, consent signals, brand safety and IVT; a 7-point backend checklist | **OpenRTB Auction Lab**: adjustable CPM bids and latency for three DSPs, `tmax`, bid floor and auction type; the timeline advances in milliseconds with bids, timeouts, below-floor filtering and the winner highlighted live; shows clearing price, Win/Loss notices and billing steps |
| A3 | Appendix C · Ad Fraud & Invalid Traffic | Boundaries between GIVT / SIVT / ad fraud / brand safety; seven common schemes (data-center bots, ad stacking, domain spoofing, click farms, click injection, click flooding, device farms); six layers of signals (network, device, impressions, clicks, installs / CTIT, attribution chain); pre-bid / in-flight / post-bid closed loop; HMAC + timestamp window + nonce, idempotency and rate limiting, IVT rate and false-positive rate; evidence, disputes and deductions | **Traffic Integrity Desk**: four samples (normal user, data-center bot, click farm, ad stacking); reveals six signal layers with normal / suspicious / anomalous evidence, then animates the risk score and gauge (8 / 94 / 88 / 82) with a verdict and response advice; supports reset and mid-scan cancellation |
| A4 | Appendix D · Glossary & Formula Cheat Sheet | 16 formulas (CTR / CVR / CPM / CPC / CPA / AOV / ROAS / break-even ROAS / iROAS / three eCPM variants / sample size & MDE / two-proportion sample-size formula / win rate); 10 most-confused concept pairs; 55 terms in five categories (Ecosystem & Trading 10, Auctions & Billing 10, Metrics, Attribution & Statistics 16, Tracking & Privacy 9, Anti-Fraud & Traffic Quality 10); 3 Feynman-style exercises and 2 self-checks | **Glossary quick reference**: keyword search + category filter (combinable) with live result count; 55 term cards (abbreviation / expansion / one-sentence definition / chapter link); empty state and Escape to clear |
| A5 | Appendix E · Ad Format Gallery | 10 TikTok formats (In-Feed, TopView, Spark Ads, Carousel, Video Shopping Ads, Lead Gen, LIVE (GMV Max), Search Ads, App Promotion, Catalog Ads); 4 on Google (Search, Display / GDN, skippable YouTube in-stream, Shopping); 4 on Meta (Facebook Feed, Instagram Feed, Stories, Reels); 2 on Amazon (Sponsored Products, Sponsored Brands); working backward from placement to creative specs, CTAs and events | **Interactive gallery**: 4 platforms × 20 animated placements with switching, replay and next; countdown skip, carousel autoplay, likes, live comments and viewer count, lead form, app install progress, Stories landing page, YouTube skip to content and product-card clicks; each format includes “Where it appears / Demo highlights / When to use · What to measure” |

## Interactive labs and animations

| # | Lab / animation | Chapter | What you can do |
|---|---|---|---|
| 1 | **End-to-end ad-serving animation** (~15 s) | M03 | Four pre-launch gates → request → retrieval → ranking → auction filtering → rendering → feedback learning; play / pause / single-step / speed / replay; five candidate ads re-sort by eCPM, with budget and frequency-cap exclusions |
| 2 | **Three-network data flow** | M03 | Compare the responsibilities and speeds of online (millisecond), nearline (seconds–minutes), and offline (hours–days) compute lanes |
| 3 | **ROAS Decomposition Lab** | M06 | Adjust CTR / CVR / AOV / CPM / gross margin and watch ROAS, the break-even line, ROAS levers, and a per-¥1,000 P&L ledger update |
| 4 | **Budget Pacing Lab** | M05 | Set the daily budget and switch between Standard and Accelerated delivery; inspect 24 hourly spend bars, the spend-out time, coverage of the 18:00–22:00 evening peak, and a result verdict. With the default ¥6,000, Accelerated runs out at 10:42 |
| 5 | **Incrementality Lab** | M08 | Randomized control vs treatment; adjust conversion rates, sample size, AOV, and spend; compare platform-attributed ROAS with true iROAS and a built-in two-proportion z-test |
| 6 | **OpenRTB Auction Lab** | A2 | Adjust CPM bids and latency for three DSPs, `tmax`, bid floor, and first / second-price rules; the timeline shows request broadcast, timeouts, floor filtering, winner, and clearing price, with four pipeline nodes lighting up in sequence |
| 7 | **Traffic Integrity Desk** | A3 | Scan four traffic samples (normal user, data-center bot, click farm, ad stacking); six signal layers light up in sequence, producing a risk score, verdict, and response advice; switch samples mid-scan or reset |
| 8 | **Sample Size & Power Lab** | A1 | Adjust baseline conversion rate, relative MDE, α, power, and daily traffic; compute sample per group and expected days; SVG curves show the H₀ / H₁ distributions, rejection region, and power |
| 9 | **Glossary quick reference** | A4 | 55 terms in five categories; combinable keyword search and category filters, live counts, empty state, Escape to clear, and a jump-back link from every card to its source chapter |
| 10 | **Ad Format Gallery** | A5 | 4 platforms × 20 placements rendered live: TikTok 10, Google 4, Meta 4, Amazon 2; switch, replay, and move to the next format; includes countdown skip, carousels, likes, LIVE interactions, lead forms, install progress, Stories landing pages, and product-card clicks |

**Other interactive controls**: ecosystem map, 9-step campaign flow, account-structure tree, eCPM auction, metrics lab, audience pools, attribution models and windows, three reporting pipelines, dual-path deduplication, `ttclid` relay, before/after consent tag loading, three-step troubleshooting case, skills checklist, and the final quiz.

## Learning support

- **Auto-generated chapter outlines**: every module gets a collapsible table of contents linking to its interactive widgets and in-depth sections.
- **Full-text search**: the sidebar searches chapter and section titles, paragraphs, list items, and table cells, locating matching passages across all 13 modules and 5 appendices and showing the module and a snippet for each hit.
- **Local progress**: read modules and the last location are stored in `localStorage` (`ad-tech-101-progress-v1`); on return, the course restores progress and offers “Continue where you left off”.
- **Quiz progress and retry**: answers and missed-question records are stored in `ad-tech-101-quiz-v1`. Once all 20 questions are answered, a missed-question review links back to each question and explanation, and “Retry missed questions” resets only the wrong answers while preserving correct ones. Resetting clears the record.
- **Persisted skills checklist**: the 24-item checklist is stored in `ad-tech-101-skills-v1`, restored on refresh, and can be cleared in one click.
- **Print / export PDF**: before printing, all 47 `details` (29 static collapses + 18 generated chapter outlines) open automatically and restore afterward; scroll-reveal elements are forced visible. Interactive labs collapse to a titled note (“Interactive lab — available in the web edition”) while prose, formulas, tables, and self-check explanations remain intact. Each module starts on a new page.
- **Accessibility and responsiveness**: semantic markup, `aria-label` / `aria-live`, keyboard-operable controls, `prefers-reduced-motion` fallbacks, and responsive layouts with no horizontal overflow at 390 px.
- **Data boundary**: no backend, no cookies, no third-party analytics; learning records stay in the local browser.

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
| Deployment | GitHub Actions → GitHub Pages; pushes to `main` deploy automatically |
| Data and privacy | No backend, no cookies, no third-party analytics; `localStorage` only for local learning records |
| Browser support | Current evergreen Chrome / Edge / Safari / Firefox from the last two years |

No dependencies to install and no build step:

```bash
# Option 1: open directly
open en/index.html
# Chinese edition: open index.html

# Option 2 (recommended): local static server
python3 -m http.server 8080
# English: http://localhost:8080/en/
# Chinese: http://localhost:8080/
```

## Project structure

```text
.
├── index.html                      # Chinese edition: 13 modules + Appendices A/B/C/D/E (section#m1..#m18)
├── en/
│   └── index.html                  # English edition (mirrors the Chinese edition)
├── assets/
│   ├── style.css                   # design tokens, layout, animations, responsiveness, a11y fallbacks
│   ├── app.js                      # Chinese interaction logic
│   ├── app-en.js                   # English interaction logic (same architecture and behavior)
│   ├── preview.png                 # README preview image (homepage)
│   └── preview-gallery.png         # README preview image (Appendix E gallery)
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

## Quality assurance

The development edition is verified with Playwright at desktop (1440 × 950) and mobile (390 × 844) viewports; test scripts are for development verification only and are not committed to the repository.

| Check | Coverage | Result |
|---|---|---|
| Core regression (Chinese / English) | Module structure, all interactive controls, computed values, quiz and skills persistence, appendices, progress bar | **80 / 80** in each edition, 0 failures |
| Bilingual parity | Static DOM ids, tag structure, language switch, CJK residue on English pages | **278 / 278** static ids identical; identical tag structure; only the language switch keeps 7 Chinese characters |
| Ad Format Gallery suite | 20 formats rendered, info panels, switching / replay / next, all interactions, mobile layout per format | Chinese **116** + English **76** + mobile **20**, all passing |
| Budget Pacing Lab | Standard / Accelerated, budgets 1k / 6k / 20k, spend-out time, zero bars, bar animation, reset | **44** checks passing (33 Chinese + 11 English) |
| Skills checklist persistence | Save ticks, restore on reload, uncheck, clear, clear-persists-after-reload | **28** checks passing (14 per language) |
| Final quiz and missed-question retry | Answer persistence, reload restore, missed-question review, retry only missed, perfect score, reset, mobile | **54** checks passing |
| Appendix D glossary | 55 terms, category counts, filtering, search, empty state, Escape, chapter links, mobile | **34** checks passing (25 Chinese + 9 English) |
| Print / PDF | `beforeprint` / `afterprint`, print CSS, real Chrome A4 PDF and text extraction | **27** checks passing; 47 `details`; Chinese 64 pages / 111,106 chars; English 63 pages / 258,723 chars |
| Animations and navigation | Ad-serving animation 7 phases / stepping / speed / terminal state; three-network flow; incrementality 4 scenarios; ROAS levers; 25 OpenRTB checks; 27 IVT checks; 18 generated outlines; full-text search; no mobile horizontal overflow | All passing; no console errors |

**PDF measurements** (Chrome A4, verified with `pdfinfo` / `pdftotext`): Chinese **64 pages** (6.78 MB, 111,106 text chars) and English **63 pages** (3.87 MB, 258,723 text chars); both contain Appendices D and E in full with no blank pages.

## Scope and editorial boundaries

- **Teaching simplifications**: formulas, auction mechanics, attribution, and window definitions are distilled for understanding. Real platform rules, default windows, product names, and billing details change over time; consult each platform’s official help center / Ads Manager / documentation.
- **Animations are conceptual**: the candidate counts, the ~100–200 ms latency range, competitor behavior, and model details in Module 03 are simplified. Production system boundaries, latency, and rules vary by platform; multi-path retrieval, coarse / fine ranking, and online / nearline / offline compute are common industry practice.
- **Field-observation cases**: the examples in Modules 09 / 10 (cross-page loss of `ttclid`, tag-loading differences before and after consent, a server-side tag sharing an `event_id` with a browser pixel, anonymous events without `external_id`) come from a one-off observation of public websites via a US egress on 2026-12-22. They illustrate phenomena only and **do not represent any brand’s complete or current configuration, nor do they assert anything about a brand’s compliance status**.
- **Privacy and compliance**: privacy rules and consent mechanisms evolve continuously; references to legislation, platform capabilities, and engineering practices are for technical discussion and are not legal advice.
- **Numbers**: every amount, conversion rate, sample size, and z-test output is a teaching example and does not correspond to a real account.
- **Statistical approximation**: Appendix A uses the normal-approximation sample-size formula for a two-proportion test (equal groups, two-sided). Small samples, very low conversion rates, unequal allocation, or cluster-randomized designs need exact calculation / simulation and adjustments appropriate to the design.
- **Protocols and market rules**: Appendix B’s OpenRTB fields, examples, and auction descriptions are teaching excerpts based on common OpenRTB 2.x usage. IAB Tech Lab spec versions, extension fields, exchange clearing rules, deal terms, and supply-chain requirements vary — rely on the official specifications and each exchange’s documentation.
- **Anti-fraud data**: all channels, devices, CTIT values, retention figures, and risk scores in the Appendix C Traffic Integrity Desk are fictional teaching data. GIVT / SIVT taxonomies and IVT decisions vary by verification vendor, industry, and region; real decisions should combine independent verification, raw logs, contract terms, and legal advice.
- **Glossary and formulas**: Appendix D definitions and formulas use the course’s unified teaching conventions. Some terms differ slightly across organizations and regions; refer to official documentation and platform definitions for production use.
- **Ad Format Gallery**: every interface, animation, data point, and brand in Appendix E is a teaching illustration, not an official platform screenshot or a real ad. TikTok, Google, YouTube, Meta, Facebook, Instagram, Amazon, and other names are trademarks of their respective owners and are used only to identify and teach about the platforms. Placement names, availability, creative specs, interactions, billing, and measurement definitions vary by region, version, and time; rely on each platform’s official Ads Manager, Help Center, and policies. GlowSkin, FitPulse, LumaLeaf, and other brands are fictional.

## Feedback and contributions

Please use GitHub Issues for questions, corrections, and content suggestions. Pull requests should keep both language editions in sync and describe the official sources checked for any platform-related change (with links and publication dates) along with the checks performed.

## License

Course content and code are provided for learning and discussion. For reposting, commercial use, or training redistribution, please contact the author first. Forks for personal study are welcome; please retain a link to the original source.

---

**Ad Tech 101** · Built for readers who want to understand how advertising systems actually work.
