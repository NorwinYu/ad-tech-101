/* ============================================================
   Ad Tech 101 · Interactive Tutorial — interactions
   Vanilla JS. No dependencies.
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const id = (x) => document.getElementById(x);
  const fmt = (n, d = 2) => (isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—');
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  /* ============================================================
     1. Global: scroll progress / sidebar highlighting / reveal / back to top
     ============================================================ */
  const moduleIds = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm18'];
  const readSet = new Set();
  const PROGRESS_KEY = 'ad-tech-101-progress-v1';
  let lastActive = 'm1';
  let resumeTarget = null;
  let lastSavedSig = '';

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  (function restoreProgress() {
    const d = loadProgress();
    (Array.isArray(d.read) ? d.read : []).forEach(m => { if (moduleIds.indexOf(m) !== -1) readSet.add(m); });
    if (typeof d.last === 'string' && moduleIds.indexOf(d.last) !== -1) {
      lastActive = d.last; resumeTarget = d.last;
    }
  })();
  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify({ read: Array.from(readSet), last: lastActive })); } catch (e) {}
  }
  function renderResumeLink() {
    const link = id('resume-link'); if (!link) return;
    if (!resumeTarget) { link.style.display = 'none'; return; }
    const a = $('#sidenav .side-link[data-mod="' + resumeTarget + '"]');
    const label = a ? a.textContent.replace(/^\s*\d+\s*/, '').trim() : '';
    link.href = '#' + resumeTarget;
    link.textContent = '→ Resume: ' + label;
    link.style.display = 'inline';
  }

  function updateProgressUI() {
    const n = readSet.size;
    id('readbar').style.width = (n / moduleIds.length * 100) + '%';
    id('progtext').textContent = n + ' / ' + moduleIds.length;
    $$('.side-link').forEach(a => {
      const m = a.dataset.mod;
      a.classList.toggle('read', readSet.has(m));
    });
    renderResumeLink();
  }

  function onScroll() {
    const vh = window.innerHeight || 800;
    let active = moduleIds[0];
    for (const m of moduleIds) {
      const el = id(m);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= 150) active = m;
      if (r.top < vh * 0.55 && r.bottom > 0) readSet.add(m);
    }
    if (window.scrollY > 150) lastActive = active;
    $$('.side-link').forEach(a => a.classList.toggle('active', a.dataset.mod === active));
    updateProgressUI();
    id('toTop').classList.toggle('show', window.scrollY > 800);
    const sig = readSet.size + '|' + lastActive;
    if (sig !== lastSavedSig) { lastSavedSig = sig; saveProgress(); }
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { ticking = false; onScroll(); });
    }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  id('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // reveal on scroll
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        // trigger any width-based fills inside (funnel, etc.)
        $$('[data-w]', e.target).forEach((el, i) => {
          if (el.dataset.filled) return;
          el.dataset.filled = '1';
          setTimeout(() => { el.style.width = el.dataset.w + '%'; }, 120 + i * 80);
        });
        revealIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => revealIO.observe(el));

  // hero funnel animation on load
  window.addEventListener('load', () => {
    $$('.hf-fill').forEach((el, i) => {
      setTimeout(() => { el.style.width = el.dataset.w + '%'; }, 260 + i * 140);
    });
    onScroll();
  });

  /* ============================================================
     2. M01 The advertising ecosystem
     ============================================================ */
  const ECO = {
    advertiser: {
      tag: 'Advertiser', title: 'Advertiser (brand / merchant / app)',
      body: 'The party willing to pay for traffic and conversions. Their goal may be selling products, generating leads, driving app installs, or simply raising awareness.',
      list: ['Define the goal: impressions, clicks, purchases, sign-ups, installs…', 'Set the budget, bid, audience, and creative', 'Provide the landing page (website / app / form)', 'Read the data and decide: scale up, cut back, or swap creative'],
      tryNote: 'From the advertiser\'s point of view: spend ¥10,000 and what matters is how many orders / customers it brings back.'
    },
    agency: {
      tag: 'Agency', title: 'Agency / media buying team',
      body: 'A professional team that runs ad accounts on behalf of advertisers: media buying, creative production, and day-to-day optimization, usually paid a monthly fee or a percentage of spend.',
      list: ['Help advertisers set strategy and allocate budgets', 'Open accounts on multiple platforms, build campaigns, and optimize', 'Produce creative, write copy, and build reports', 'Liaise between advertiser and platform: policies, support, and credits'],
      tryNote: 'Many brands run their ads through agencies; when platforms work with customers on technical integration and delivery, the people they deal with are often agencies.'
    },
    platform: {
      tag: 'Platform · Publisher', title: 'Platform (e.g. TikTok, Google, Meta)',
      body: 'The party that owns user attention and also provides the buying interface: advertisers set goals, bid, choose audiences, and view reports here.',
      list: ['Monetize ad slots in content, social, and search', 'Use auctions to decide which ad gets each impression', 'Collect clicks, conversions, and other data; run attribution, fraud prevention, and reporting', 'Provide Pixel / SDK / Events API tools for advertisers to integrate'],
      tryNote: 'A platform has to balance three parties: advertisers finding it effective, users finding it acceptable, and its own revenue growing.'
    },
    user: {
      tag: 'User · Audience', title: 'User (audience)',
      body: 'The person who sees an ad, may tap through, and may or may not buy. They give up attention and data (with consent) in exchange for content and product information.',
      list: ['Generate impressions, clicks, dwell time, add-to-carts, purchases, and other actions', 'Shape what the data looks like: consent to or decline tracking, block ads', 'Platforms earn from them; advertisers close sales through them', 'The people privacy rules protect: ATT, GDPR, CCPA'],
      tryNote: 'Every technical metric is ultimately an approximate measurement of user behavior. Don\'t forget there is a real person behind the screen.'
    },
    data: {
      tag: 'Data / Attribution · Data', title: 'Data and attribution tools (MMP, analytics, tag management)',
      body: 'The role that keeps the books for advertisers: records clicks and conversions, assigns credit to ads, and validates data. Common examples include MMPs (AppsFlyer, Adjust), web analytics (GA4), and tag management (GTM, Tealium).',
      list: ['MMP: install and in-app event attribution for mobile apps, plus fraud prevention', 'Web analytics: visits, conversions, and channel sources', 'Tag management: manage Pixels/scripts in one place and control load order (e.g. Adobe Launch, Tealium, GTM)', 'Attribution, reconciliation, and experiments: tell advertisers what the true incremental impact is'],
      tryNote: 'This is the main arena for tracking / attribution / A/B experiments — and the focus of the second half of this tutorial.'
    }
  };
  const ecoInfo = id('eco-info');
  if (ecoInfo) {
    const defaultEco = '<span class="who">Meet the players first</span><h4>Click a role in the diagram on the left</h4><p>No single player in the ad ecosystem keeps all the money. Advertisers pay, platforms supply traffic, users supply attention, and agencies and attribution tools sit in between to provide services and keep the books.</p><ul><li><strong>Money</strong>: Advertiser → Platform</li><li><strong>Impressions / clicks</strong>: Platform → User</li><li><strong>Data</strong>: User behavior → Platform / attribution tools → Advertiser</li></ul><div class="try">Want to understand a new term fast? First ask: whose job does it do in this diagram?</div>';
    ecoInfo.innerHTML = defaultEco;
    const nodes = $$('.eco-node');
    const edges = $$('.eco-edge');
    function selectEco(key) {
      nodes.forEach(n => n.classList.toggle('active', n.dataset.node === key));
      edges.forEach(e => e.classList.toggle('lit', e.dataset.from === key || e.dataset.to === key));
      const d = ECO[key];
      ecoInfo.innerHTML = '<span class="who">' + d.tag + '</span><h4>' + d.title + '</h4><p>' + d.body + '</p><ul>' + d.list.map(x => '<li>' + x + '</li>').join('') + '</ul><div class="try">💡 ' + d.tryNote + '</div>';
    }
    nodes.forEach(n => {
      n.addEventListener('click', () => selectEco(n.dataset.node));
      n.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectEco(n.dataset.node); }
      });
    });
  }

  /* ============================================================
     3. M02 The full delivery workflow
     ============================================================ */
  const JOURNEY = [
    { short: 'Goal', emoji: '🎯', title: 'Set the goal: what outcome do you actually want?', text: 'Sell products (purchases), capture leads, drive app installs, or just build awareness? The goal determines which event gets optimized, how you are charged, and how success is measured.', eg: 'Example: a $49.99 pair of clogs targeting first-time buyers → goal "Purchase", optimization event = Purchase (called CompletePayment on TikTok before May 2025).' },
    { short: 'Budget', emoji: '💳', title: 'Set budget and bid: how much are you willing to spend', text: 'Daily or lifetime budget is the most you are willing to spend; the bid is how much you are willing to pay for the action you want. The bidding strategy determines how the platform competes for impressions on your behalf (see Module 05).', eg: 'Example: ¥1,000 daily budget, oCPM bid ¥20 (the target cost per purchase).' },
    { short: 'Targeting', emoji: '🎛️', title: 'Choose who sees it — and who doesn\'t', text: 'Build audiences using location, age, interests, behaviors, custom lists, and lookalikes; and don\'t forget to exclude existing customers.', eg: 'Example: women 18–34 interested in fashion/shopping who viewed a product page in the last 30 days but didn\'t buy; exclude anyone who purchased in the last 30 days.' },
    { short: 'Creative', emoji: '🎨', title: 'Create the ad and landing page: what stops the scroll and where the click lands', text: 'The creative stops people and earns the click (CTR); the landing page turns them into add-to-carts and orders (CVR). The two must agree: what the video promises is what the page delivers.', eg: 'Example: a 15-second video whose first 3 seconds show "Winter arrivals, 20% off 2 pairs" → taps land on the same product page, with the discount and sizes above the fold.' },
    { short: 'Auction', emoji: '⚖️', title: 'Auction and impression: the ad system decides who gets this one', text: 'The moment a user opens the app, the platform ranks candidate ads by eCPM: bid × predicted CTR × predicted CVR. The winning ad is shown and its budget is charged.', eg: 'Example: you and two rivals compete for the same impression; your eCPM ¥52 > A ¥45 > B ¥38 → you get the impression.' },
    { short: 'Click', emoji: '👆', title: 'The user clicks and lands on the page', text: 'A click incurs CPC spend (under click-based billing). The URL usually carries a click ID (ttclid on TikTok) and UTM parameters that tie this click to later conversions.', eg: 'Example: the user taps through to the product page, URL = /p/classic-clog?cid=001&ttclid=…; the page\'s JS writes ttclid to a cookie.' },
    { short: 'Conversion', emoji: '🛒', title: 'Conversions on the landing page: add to cart, checkout, purchase', text: 'Every user action is reported to the platform and your analytics tools through tracking: Pageview, ViewContent, AddToCart, InitiateCheckout, Purchase… Parameters (value, content_id, currency) must be accurate.', eg: 'Example: the user picks a size → AddToCart → InitiateCheckout → enters payment → Purchase (value=49.99).' },
    { short: 'Attribution', emoji: '🧾', title: 'Attribution: whose order is this?', text: 'The platform links the payment to earlier clicks or impressions and decides which ad, creative, and campaign get the credit. Attribution window and click/view models change the answer.', eg: 'Example: the last click within the attribution window came from a TikTok ad → 1 Purchase is recorded; even if the server and browser both report it, event_id ensures it counts only once.' },
    { short: 'Review', emoji: '🔄', title: 'Review and optimize: go around again', text: 'Read the data to find the problem: is the creative not stopping the scroll, is the landing page not converting, is the audience too broad, or is an event not firing? Change one variable at a time and wait for enough sample (usually a few days) before you judge; the platform also keeps learning from conversion data.', eg: 'Example: CTR is only 0.8% → swap the first-3-second hook; CVR is low with many add-to-carts → fix price/shipping display; ROAS is high but refunds are heavy → look at net revenue and repeat purchases.' }
  ];
  (function initJourney() {
    const stepsEl = id('journey-steps'); if (!stepsEl) return;
    const panel = id('journey-panel');
    let cur = 0, timer = null;
    JOURNEY.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'step-pill'; b.dataset.i = i;
      b.innerHTML = '<span class="sn">' + (i + 1) + '</span>' + s.short;
      b.setAttribute('role', 'tab');
      b.addEventListener('click', () => { stopPlay(); go(i); });
      stepsEl.appendChild(b);
    });
    function render() {
      const s = JOURNEY[cur];
      panel.innerHTML = '<div class="jp-emoji">' + s.emoji + '</div><div class="jp-step">Step ' + (cur + 1) + ' / ' + JOURNEY.length + '</div><h4>' + s.title + '</h4><p>' + s.text + '</p><div class="jp-eg">' + s.eg + '</div>';
      panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
      $$('.step-pill', stepsEl).forEach((b, i) => {
        b.classList.toggle('active', i === cur);
        b.classList.toggle('done', i < cur);
        b.setAttribute('aria-selected', i === cur ? 'true' : 'false');
      });
      id('j-count').textContent = (cur + 1) + ' / ' + JOURNEY.length;
      id('j-prog').style.width = ((cur + 1) / JOURNEY.length * 100) + '%';
      id('j-prev').disabled = cur === 0;
      id('j-next').disabled = cur === JOURNEY.length - 1;
    }
    function go(i) {
      cur = clamp(i, 0, JOURNEY.length - 1);
      render();
      const act = $$('.step-pill', stepsEl)[cur];
      if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    function stopPlay() {
      if (timer) { clearInterval(timer); timer = null; }
      id('j-play').textContent = '▶ Autoplay';
      id('j-play').classList.remove('on');
    }
    id('j-prev').addEventListener('click', () => { stopPlay(); go(cur - 1); });
    id('j-next').addEventListener('click', () => { stopPlay(); go(cur + 1); });
    id('j-play').addEventListener('click', () => {
      if (timer) { stopPlay(); return; }
      if (cur === JOURNEY.length - 1) cur = 0;
      id('j-play').textContent = '⏸ Pause';
      id('j-play').classList.add('on');
      go(cur);
      timer = setInterval(() => {
        if (cur >= JOURNEY.length - 1) { stopPlay(); return; }
        go(cur + 1);
      }, 3600);
    });
    render();
  })();

  /* ============================================================
     4. M03 Account structure tree
     ============================================================ */
  const TREE = {
    campaign: {
      tag: 'Layer 1 · Campaign', title: 'Campaign',
      text: 'One campaign = one business goal + one overall budget. This layer decides what the platform optimizes for.',
      list: ['Objective: awareness / traffic / sales / leads / app installs', 'Overall budget and schedule (daily spend vs. one-time)', 'Every ad group in the campaign shares this objective'],
      eg: 'Example (TikTok): the "Campaign" objective is set to "Website conversions", with a ¥1,000 daily budget.'
    },
    adgroup: {
      tag: 'Layer 2 · Ad Group / Ad Set', title: 'Ad Group / Ad Set',
      text: 'Decides who sees the ad, where, how much you are willing to pay, and which event to optimize for. This is the layer you adjust most often.',
      list: ['Audience: location, age, interests, behaviors, lookalike/retargeting, exclusions', 'Placements: TikTok feed, Pangle, search, and so on (platform-dependent)', 'Bid strategy + optimization event: CPC / oCPM / conversion goal', 'Ad group budget, schedule, frequency cap, etc.'],
      eg: 'Example: women 18–34 with fashion interests; placement TikTok; optimization event "Purchase"; oCPM bid ¥20.'
    },
    ad: {
      tag: 'Layer 3 · Ad', title: 'Ad',
      text: 'What the user actually sees: video/image, headline, button, and where the click leads.',
      list: ['Creative: video, image, carousel, Spark Ads, etc.', 'Copy, headline, CTA button (Shop Now / Learn More)', 'Landing page: product page, campaign page, App Store, or a form', 'Run multiple creatives at once and let the platform learn A/B'],
      eg: 'Example: three 15-second videos + headline "Winter arrivals, 20% off 2 pairs" → landing on the same product page.'
    }
  };
  (function initTree() {
    const wrap = id('tree-info'); if (!wrap) return;
    function render(key) {
      const t = TREE[key];
      wrap.innerHTML = '<div class="ti-tag">' + t.tag + '</div><h4>' + t.title + '</h4><p>' + t.text + '</p><div class="kv">' + t.list.map(x => '<span>' + x + '</span>').join('') + '</div><p style="margin-top:10px;color:#4f46e5;font-size:12.5px">' + t.eg + '</p>';
    }
    $$('#tree .tree-node').forEach(b => b.addEventListener('click', () => {
      $$('#tree .tree-node').forEach(x => x.classList.toggle('active', x === b));
      render(b.dataset.level);
    }));
    render('campaign');
  })();

  /* ============================================================
     5. M04 Billing and auctions
     ============================================================ */
  (function initAuction() {
    const bidEl = id('auc-bid'); if (!bidEl) return;
    const modes = {
      cpm: { label: 'CPM bid', bid: 40, min: 5, max: 200, step: 1, unit: '¥ / 1,000 impressions' },
      cpc: { label: 'CPC bid', bid: 1.5, min: 0.2, max: 10, step: 0.1, unit: '¥ / click' },
      cpa: { label: 'CPA bid', bid: 20, min: 1, max: 100, step: 1, unit: '¥ / conversion' }
    };
    let mode = 'cpc';
    function bidOut(v) { return mode === 'cpc' ? '¥' + Number(v).toFixed(2) : '¥' + Math.round(v); }
    function setMode(m) {
      mode = m;
      const c = modes[m];
      bidEl.min = c.min; bidEl.max = c.max; bidEl.step = c.step; bidEl.value = c.bid;
      id('auc-bid-label').textContent = c.label;
      $$('#auc-mode button').forEach(b => b.classList.toggle('active', b.dataset.mode === m));
      resetOut();
      calc();
    }
    function compute() {
      const c = modes[mode];
      const bid = +bidEl.value, ctr = +id('auc-ctr').value / 100, cvr = +id('auc-cvr').value / 100;
      let ecpm, eq;
      if (mode === 'cpm') { ecpm = bid; eq = 'eCPM = CPM bid = ¥' + bid.toFixed(2); }
      else if (mode === 'cpc') { ecpm = bid * ctr * 1000; eq = 'eCPM = CPC bid ' + bidOut(bid) + ' × pCTR ' + (ctr * 100).toFixed(1) + '% × 1000'; }
      else { ecpm = bid * ctr * cvr * 1000; eq = 'eCPM = CPA bid ' + bidOut(bid) + ' × pCTR ' + (ctr * 100).toFixed(1) + '% × pCVR ' + (cvr * 100).toFixed(1) + '% × 1000'; }
      return { ecpm, eq, cpc: ecpm / (1000 * ctr), cpa: ecpm / (1000 * ctr * cvr) };
    }
    function bars(ecpm, animate) {
      const max = Math.max(60, ecpm, 45, 38) * 1.06;
      const setW = (el, v) => { el.style.width = clamp(v / max * 100, 0, 100) + '%'; };
      if (animate) { ['bar-you', 'bar-A', 'bar-B'].forEach(x => id(x).style.width = '0%'); setTimeout(() => { setW(id('bar-you'), ecpm); setW(id('bar-A'), 45); setW(id('bar-B'), 38); }, 40); }
      else { setW(id('bar-you'), ecpm); setW(id('bar-A'), 45); setW(id('bar-B'), 38); }
    }
    function resetOut() {
      $$('.bid-row').forEach(r => r.classList.remove('win'));
      const out = id('auc-out'); out.className = 'arena-result';
      out.textContent = 'Set the parameters on the left, then click "Run auction" to see who wins this impression.';
    }
    function calc(animate) {
      const r = compute();
      id('auc-bid-out').textContent = bidOut(bidEl.value);
      id('auc-ctr-out').textContent = (+id('auc-ctr').value).toFixed(1) + '%';
      id('auc-cvr-out').textContent = (+id('auc-cvr').value).toFixed(1) + '%';
      id('auc-ecpm').textContent = '¥' + r.ecpm.toFixed(2);
      id('auc-eq').textContent = r.eq + ' = ¥' + r.ecpm.toFixed(2);
      id('auc-cpc').textContent = '¥' + r.cpc.toFixed(2);
      id('auc-cpa').textContent = '¥' + r.cpa.toFixed(2);
      id('val-you').textContent = '¥' + r.ecpm.toFixed(2);
      bars(r.ecpm, !!animate);
      return r;
    }
    $$('#auc-mode button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    ['auc-bid', 'auc-ctr', 'auc-cvr'].forEach(x => id(x).addEventListener('input', () => { resetOut(); calc(); }));
    id('auc-go').addEventListener('click', () => {
      const r = calc(true);
      const out = id('auc-out');
      $$('.bid-row').forEach(x => x.classList.remove('win'));
      if (r.ecpm > 45) {
        out.className = 'arena-result win';
        out.innerHTML = '🏆 You win! Your eCPM ¥' + r.ecpm.toFixed(1) + ' > A ¥45 > B ¥38 — this impression is yours.';
        $('.bid-row.you').classList.add('win');
      } else {
        out.className = 'arena-result lose';
        out.innerHTML = 'Not this time: rival A has the highest eCPM at ¥45. Raise your bid, pCTR, or pCVR and try again.';
        $('.bid-row.rivalA').classList.add('win');
      }
    });
    calc();
    // animate bars the first time the widget scrolls into view
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) { calc(true); io.disconnect(); } });
    }, { threshold: 0.25 });
    io.observe(id('bar-you'));
  })();

  /* ============================================================
     6. M05 Metrics lab
     ============================================================ */
  (function initMetrics() {
    const ins = ['mi', 'mc', 'mv', 'msp', 'mrev'].map(id); if (!ins[0]) return;
    function val(el) { const n = parseFloat(el.value); return isFinite(n) && n >= 0 ? n : 0; }
    function calc() {
      const imp = val(id('mi')), clk = val(id('mc')), conv = val(id('mv')), spend = val(id('msp')), rev = val(id('mrev'));
      id('o-ctr').innerHTML = imp > 0 ? (clk / imp * 100).toFixed(2) + '<small>%</small>' : '—';
      id('o-cvr').innerHTML = clk > 0 ? (conv / clk * 100).toFixed(2) + '<small>%</small>' : '—';
      id('o-cpm').innerHTML = imp > 0 ? '¥' + fmt(spend / imp * 1000) : '—';
      id('o-cpc').innerHTML = clk > 0 ? '¥' + fmt(spend / clk) : '—';
      id('o-cpa').innerHTML = conv > 0 ? '¥' + fmt(spend / conv) : '—';
      id('o-roas').innerHTML = spend > 0 ? fmt(rev / spend) + '<small>x</small>' : '—';
    }
    ins.forEach(el => el.addEventListener('input', calc));
    calc();
  })();

  /* ============================================================
     7. M06 Targeting and audiences
     ============================================================ */
  const AUD = [
    { name: 'Broad / system expansion', width: 100, val: '10M', desc: 'No extra interest targeting; let the platform find people based on your conversion goal and learn as it spends.', need: 'No strict data requirement (the system learns fastest when the Pixel / SDK sends back conversions).', eg: 'Launching a new product and wanting conversion data quickly; or handing most exploration to the platform\'s automated delivery.', pit: 'Learning costs are higher early on and results fluctuate; creative and event quality determine how fast it learns.' },
    { name: 'Interest / Behavior', width: 36, val: '3.6M', desc: 'Target by users\' interest labels, content they have viewed, and categories they have bought from.', need: 'Platform-native behavioral data; you don\'t need your own list.', eg: 'Women who recently viewed running shoes or have recent e-commerce purchases.', pit: 'Stack too many conditions → the audience gets too narrow, CPMs rise, and there isn\'t enough data to learn from.' },
    { name: 'Lookalike audience', width: 12, val: '1.2M', desc: 'Use the profile of a seed audience (e.g. existing customers) to find similar people on the platform.', need: 'A high-quality seed: minimum sizes vary by platform, usually a few hundred to a few thousand records; can come from hashed emails/phone numbers or Pixel audiences.', eg: 'Upload 2,000 existing customers → generate a 1% lookalike audience to scale.', pit: 'A poor seed (e.g. giveaway entrants) → inaccurate expansion; audiences that are too big or too small both underperform.' },
    { name: 'Retargeting', width: 5, val: '500K', desc: 'Bring back people who have interacted with you: viewed a product, added to cart without buying, signed up without paying.', need: 'On-site behavior collected by the Pixel / SDK, or a list you upload yourself.', eg: '"Added to cart in the last 7 days but did not purchase" → send a coupon or show the same product.', pit: 'Keep the window short (audiences go stale); too much frequency annoys users; remember to exclude purchasers.' },
    { name: 'Exclusion', width: 8, val: '800K', desc: 'Don\'t show ads to them: existing purchasers, registered users, employees, unsubscribers.', need: 'Your own customer/order list, or a Purchase audience from the Pixel.', eg: 'Exclude "purchased in the last 30 days" from new-customer campaigns so you don\'t pay to reach them again.', pit: 'An overly broad exclusion leaves too few or skewed users; keep the list updated.' }
  ];
  (function initAudience() {
    const pool = id('aud-pool'); if (!pool) return;
    const info = id('aud-info');
    let cur = 0;
    AUD.forEach((a, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'aud-item'; b.dataset.i = i;
      b.innerHTML = '<span class="an">' + a.name + '</span><span class="abar"><i data-w="' + a.width + '"></i></span><span class="av">' + a.val + '</span>';
      b.addEventListener('click', () => select(i));
      pool.appendChild(b);
    });
    function select(i) {
      cur = i;
      $$('.aud-item', pool).forEach((b, j) => b.classList.toggle('active', j === i));
      const a = AUD[i];
      info.innerHTML = '<div class="ai-k">Audience layer ' + (i + 1) + ' / ' + AUD.length + ' · Illustrative size ' + a.val + '</div><h4>' + a.name + '</h4><p>' + a.desc + '</p><div class="ai-label">What data it needs</div><div class="ai-val">' + a.need + '</div><div class="ai-label">Example</div><div class="ai-val">' + a.eg + '</div><div class="ai-label">Common pitfalls</div><div class="ai-val">' + a.pit + '</div>';
      // emphasise the selected bar
      $$('.aud-item .abar i', pool).forEach((bar, j) => { bar.style.width = j === i ? Math.min(100, AUD[j].width + 4) + '%' : AUD[j].width + '%'; bar.style.opacity = j === i ? '1' : '.5'; });
    }
    // animate widths once when visible
    const io = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (e.isIntersecting) {
          $$('.aud-item .abar i', pool).forEach((bar, j) => { bar.style.width = AUD[j].width + '%'; });
          io.disconnect();
        }
      });
    }, { threshold: 0.25 });
    io.observe(pool);
    select(0);
    // re-apply widths after initial zero transition
    setTimeout(() => { if (pool.getBoundingClientRect().top < window.innerHeight) $$('.aud-item .abar i', pool).forEach((bar, j) => { bar.style.width = AUD[j].width + '%'; }); }, 300);
  })();

  /* ============================================================
     8. M07 Attribution
     ============================================================ */
  (function initAttribution() {
    const bar = id('credit-bar'); if (!bar) return;
    const TOUCH = [
      { day: 0, ch: 'TikTok', kind: 'click', name: 'TikTok ad click', cls: 'click' },
      { day: 2, ch: 'Google Ads', kind: 'click', name: 'Google Ads ad click', cls: 'click' },
      { day: 4, ch: 'Meta', kind: 'view', name: 'Meta ad impression', cls: 'view' },
      { day: 5, ch: 'Purchase', kind: 'purchase', name: 'Purchase', cls: 'purchase' }
    ];
    const PURCHASE_DAY = 5, VIEW_WINDOW = 1;
    let model = 'last', clickWindow = 7;
    function elig(t) { return (t.kind === 'click' && PURCHASE_DAY - t.day <= clickWindow) || (t.kind === 'view' && PURCHASE_DAY - t.day <= VIEW_WINDOW); }
    function credits() {
      const out = {};
      const eClicks = TOUCH.filter(t => t.kind === 'click' && elig(t)).sort((a, b) => a.day - b.day);
      const eViews = TOUCH.filter(t => t.kind === 'view' && elig(t)).sort((a, b) => a.day - b.day);
      const add = (k, v) => { out[k] = (out[k] || 0) + v; };
      if (model === 'last') { if (eClicks.length) add(eClicks[eClicks.length - 1].ch, 100); else add('none', 100); }
      else if (model === 'first') { if (eClicks.length) add(eClicks[0].ch, 100); else add('none', 100); }
      else if (model === 'linear') { const all = eClicks.concat(eViews); if (all.length) all.forEach(t => add(t.ch, 100 / all.length)); else add('none', 100); }
      else if (model === 'view') { if (eViews.length) add(eViews[eViews.length - 1].ch, 100); else add('none', 100); }
      return out;
    }
    function verdict(cred) {
      const eClicks = TOUCH.filter(t => t.kind === 'click' && elig(t)).sort((a, b) => a.day - b.day);
      const eViews = TOUCH.filter(t => t.kind === 'view' && elig(t));
      if (model === 'last') {
        if (eClicks.length) return '<b>Last-click</b>: within the ' + clickWindow + '-day click window, the last attributable click is <b>' + eClicks[eClicks.length - 1].ch + ' (Day ' + eClicks[eClicks.length - 1].day + ')</b>, and it takes 100% of the credit.' + (eClicks.length > 1 ? 'The earlier TikTok click is still inside the window, but "last" wins, so it gets nothing.' : '');
        return '<b>Last-click</b>: there are <strong>no attributable clicks</strong> inside the ' + clickWindow + '-day click window (the most recent click was on Day 2, 3 days before purchase) → this order is recorded as organic / unattributed. Raise the window above 3 days for Google Ads to earn credit again.';
      }
      if (model === 'first') {
        if (eClicks.length) return '<b>First-click</b>: within the ' + clickWindow + '-day click window, the earliest click is <b>' + eClicks[0].ch + ' (Day ' + eClicks[0].day + ')</b>, and it takes 100% of the credit.' + (eClicks.length === 1 && clickWindow < 5 ? 'TikTok\'s Day 0 click falls outside the ' + clickWindow + '-day window, so it doesn\'t count.' : '');
        return '<b>First-click</b>: no qualifying clicks in the ' + clickWindow + '-day window → unattributed.';
      }
      if (model === 'linear') {
        const parts = [];
        eClicks.forEach(t => parts.push(t.ch + ' (Day ' + t.day + ' click)'));
        eViews.forEach(t => parts.push(t.ch + ' (Day ' + t.day + ' impression)'));
        if (parts.length) return '<b>Linear</b>: the ' + parts.length + ' valid touchpoints in the window split 100% of the credit equally → ' + parts.join(' + ') + ', each getting <b>' + (100 / parts.length).toFixed(1) + '%</b>. This also depends on whether impressions count as touchpoints — platforms and models define it differently.';
        return '<b>Linear</b>: no valid touchpoints in the window → unattributed.';
      }
      if (eViews.length) return '<b>View-through</b>: Meta\'s Day 4 <strong>impression</strong> is 1 day before the purchase, right inside the ' + VIEW_WINDOW + '-day view window → Meta takes 100% of the credit. The user <strong>never clicked</strong> the Meta ad and it still counts — that is the huge difference between view-through and the other models. Note: most real platforms give clicks priority, so when there is a valid click in the window (here, Google on Day 2) the impression usually gets no credit; this view isolates the view-through rule.';
      return '<b>View-through</b>: no impression falls inside the view window → unattributed.';
    }
    function render() {
      id('attr-window-out').textContent = clickWindow + ' days';
      // timeline
      id('attr-timeline').innerHTML = TOUCH.map(t => {
        const isPurchase = t.kind === 'purchase';
        const ok = !isPurchase && elig(t);
        const extra = isPurchase ? '' : (ok ? 'eligible' : 'excluded');
        let tag, tagCls = '';
        if (isPurchase) tag = '🎯 Conversion event';
        else if (t.kind === 'click') tag = ok ? '✓ Inside click window' : '✗ Outside click window';
        else tag = ok ? '✓ Inside view window' : '✗ Outside view window';
        if (!isPurchase && !ok) tagCls = 'bad';
        return '<div class="atp ' + t.cls + ' ' + extra + '"><div class="dot"></div><div class="ad">' + t.name + '</div><div class="dd">Day ' + t.day + '</div><div class="tt ' + tagCls + '">' + tag + '</div></div>';
      }).join('');
      // credits
      const cr = credits();
      const order = ['TikTok', 'Google Ads', 'Meta', 'none'];
      const names = { 'TikTok': 'TikTok', 'Google Ads': 'Google Ads', 'Meta': 'Meta', 'none': 'Unattributed' };
      const cls = { 'TikTok': 'tiktok', 'Google Ads': 'google', 'Meta': 'meta', 'none': 'none' };
      const segs = order.filter(k => (cr[k] || 0) > 0.01);
      bar.innerHTML = segs.map(k => '<div class="cs ' + cls[k] + '" data-p="' + cr[k] + '" style="width:0%">' + (cr[k] >= 11 ? names[k] + ' ' + Math.round(cr[k]) + '%' : '') + '</div>').join('');
      requestAnimationFrame(() => { requestAnimationFrame(() => { $$('.cs', bar).forEach(el => { el.style.width = el.dataset.p + '%'; }); }); });
      id('attr-verdict').innerHTML = verdict(cr) + '<br><span class="hint">Tip: drag the "Click attribution window" slider to see when the Day 0 and Day 2 clicks expire.</span>';
    }
    $$('#attr-models button').forEach(b => b.addEventListener('click', () => {
      model = b.dataset.model;
      $$('#attr-models button').forEach(x => x.classList.toggle('active', x === b));
      render();
    }));
    id('attr-window').addEventListener('input', (e) => { clickWindow = +e.target.value; render(); });
    render();
  })();

  /* ============================================================
     9. M08 Data pipeline: pipeline / dedupe / ttclid trail
     ============================================================ */
  const PIPE = {
    pixel: {
      stages: [
        { k: '01 · Trigger', t: 'JavaScript on the page', d: 'ttq.load(pixelId); ttq.track("Purchase", {value, currency})' },
        { k: '02 · Transport', t: 'Browser HTTPS POST', d: 'analytics.tiktok.com/api/v2/pixel, carrying event_id, context.ad.callback(ttclid), and anonymous IDs' },
        { k: '03 · Receive', t: 'TikTok Pixel service', d: 'Validates, deduplicates, and stores events (the same event_id counts only once)' },
        { k: '04 · Result', t: 'Events Manager & reporting', d: 'Attributed to the ad/creative/campaign; usable as an optimization event' }
      ],
      note: '✅ Pros: fast to integrate, with access to page context such as ttclid, URL, and referrer.<br>⚠️ Cons: affected by ad blockers / ITP / withheld consent / slow connections; when the SDK loads slowly or the page navigates away too quickly, above-the-fold events are easily missed.'
    },
    server: {
      stages: [
        { k: '01 · Trigger', t: 'Your server', d: 'Order payment succeeds; the server assembles the event: event, event_id, event_time, value, currency, hashed email…' },
        { k: '02 · Transport', t: 'HTTPS POST → Events API', d: 'business-api.tiktok.com (with access token); can include ttclid / hashed email/phone as matching fields' },
        { k: '03 · Receive', t: 'TikTok Events API', d: 'Deduplicated against the same Pixel event by event_id' },
        { k: '04 · Result', t: 'Attribution & reporting', d: 'More stable; can backfill missed events and support offline conversions' }
      ],
      note: '✅ Pros: not blocked by browsers, so data is more complete; supports backfilling and offline conversions; can send hashed emails/phone numbers.<br>⚠️ Cons: you must maintain the access token, field mapping, server-side tracking, and secure storage; if the request has no ttclid, it still cannot be attributed to a click.'
    },
    app: {
      stages: [
        { k: '01 · Trigger', t: 'In-app event', d: 'Install, sign-up, trial, payment, subscription…' },
        { k: '02 · Transport', t: 'SDK → MMP', d: 'AppsFlyer / Adjust / Branch and similar tools collect device information and events, then forward them to the ad platform' },
        { k: '03 · Receive', t: 'MMP + platform', d: 'Install attribution, in-app event forwarding, fraud prevention (click injection / fake installs)' },
        { k: '04 · Result', t: 'SKAN / platform reporting', d: 'iOS is subject to ATT authorization; once declined, it relies on aggregated and delayed data from SKAdNetwork / AdAttributionKit' }
      ],
      note: '✅ Pros: the most complete view of in-app behavior; MMPs handle cross-channel attribution and fraud prevention.<br>⚠️ Cons: since iOS ATT, person-level data is limited, and SKAN has delays, conversion windows, and privacy thresholds — app ad attribution is getting "fuzzier" all the time.'
    }
  };
  (function initPipeline() {
    const stagesEl = id('pipe-stages'); if (!stagesEl) return;
    const pipeline = id('pipeline');
    function renderPipe(key) {
      stagesEl.innerHTML = PIPE[key].stages.map(s => '<div class="pipe-stage"><div class="ps-k">' + s.k + '</div><div class="ps-t">' + s.t + '</div><div class="ps-d">' + s.d + '</div></div>').join('');
      id('pipe-note').innerHTML = PIPE[key].note;
      pipeline.classList.remove('playing'); void pipeline.offsetWidth; pipeline.classList.add('playing');
    }
    $$('#pipe-tabs button').forEach(b => b.addEventListener('click', () => {
      $$('#pipe-tabs button').forEach(x => x.classList.toggle('active', x === b));
      renderPipe(b.dataset.pipe);
    }));
    renderPipe('pixel');

    // dedupe
    let same = true;
    function renderDedupe() {
      const idA = id('dt-id-a'), idB = id('dt-id-b');
      const tokPix = id('dt-pixel'), tokSrv = id('dt-server'), res = id('dt-result');
      const extra = id('dt-extra');
      tokPix.classList.remove('same', 'diff'); tokSrv.classList.remove('same', 'diff');
      if (same) {
        idA.textContent = 'evt_9f2a'; idB.textContent = 'evt_9f2a';
        tokPix.classList.add('same'); tokSrv.classList.add('same');
        res.className = 'dt-result one';
        res.innerHTML = 'Result: same event_id → deduplicated to <b>1 order</b>';
        id('dedupe-note').innerHTML = 'Correct: the browser and the server use the <strong>same event_id</strong>. The platform deduplicates by event_id and counts the purchase only once.';
        extra.style.display = 'none';
      } else {
        idA.textContent = 'evt_9f2a-7c'; idB.textContent = 'evt_9f2a-b3';
        tokPix.classList.add('diff'); tokSrv.classList.add('diff');
        res.className = 'dt-result two';
        res.innerHTML = 'Result: mismatched event_id → counted as <b>2 orders</b> (double-counted)';
        id('dedupe-note').innerHTML = 'Incident: one purchase is counted twice → CPA looks lower, ROAS looks inflated, and the optimization model learns from a false signal. Fix: share the same event_id as the unique key on both sides.';
        extra.style.display = 'none';
      }
      $$('#dedupe-toggle button').forEach(x => x.classList.toggle('active', (x.dataset.same === 'yes') === same));
    }
    $$('#dedupe-toggle button').forEach(b => b.addEventListener('click', () => { same = b.dataset.same === 'yes'; renderDedupe(); }));
    renderDedupe();

    // ttclid trail
    let trailMode = 'good';
    function renderTrail() {
      const stops = ['Landing page', 'Category page', 'Product page', 'Checkout page'];
      const good = trailMode === 'good';
      id('trail').innerHTML = stops.map((name, i) => {
        const ok = good || i === 0;
        const badge = good ? '✓ ttclid carried' : (i === 0 ? '✓ ttclid read from URL' : '✗ No callback — lost');
        const note = good ? (i === 0 ? 'Read URL → write first-party cookie' : 'Read from cookie → set context.ad.callback') : (i === 0 ? 'Only read the URL on the landing page' : 'URL has no ttclid, and the code never reads the cookie');
        return '<div class="trail-stop ' + (ok ? '' : 'lost') + '"><div class="ts-day">' + (i === 0 ? 'Day 0 · Ad click' : 'On-site step ' + i) + '</div><div class="ts-name">' + name + '</div><span class="ts-badge ' + (ok ? 'ok' : 'lost') + '">' + badge + '</span><span class="ts-note">' + note + '</span></div>';
      }).join('');
      id('trail-note').innerHTML = good
        ? '✅ The landing page writes the ttclid from the URL into a first-party cookie; every later page reads it from the cookie and places it in <code>context.ad.callback</code>. The click ID has to relay all the way to Purchase for attribution to work.'
        : '❌ Reading the URL only on the landing page: once the user moves to the next page, the URL no longer carries ttclid, and later events have no callback. <strong>Even if the cookie still holds ttclid, it doesn\'t help</strong> — the code never reads it. This is exactly what we observed on a footwear brand\'s direct-to-consumer site, and it breaks attribution across pages.';
      $$('#trail-toggle button').forEach(x => x.classList.toggle('active', x.dataset.trail === trailMode));
    }
    $$('#trail-toggle button').forEach(b => b.addEventListener('click', () => { trailMode = b.dataset.trail; renderTrail(); }));
    renderTrail();
  })();

  /* ============================================================
     10. M09 Privacy and consent
     ============================================================ */
  (function initConsent() {
    const pool = id('vendor-pool'); if (!pool) return;
    const BEFORE = ['Meta', 'Google Ads', 'GTM'];
    const AFTER = ['Meta', 'Google Ads', 'GTM', 'TikTok', 'Pinterest', 'Reddit', 'Microsoft Ads', 'TTD', 'Amazon Ads'];
    let state = 'before';
    function chip(name, delay) {
      const sp = document.createElement('span');
      sp.className = 'vchip' + (name === 'TikTok' ? ' tiktok' : '');
      if (delay !== undefined) { sp.classList.add('enter'); sp.style.animationDelay = delay + 'ms'; }
      sp.innerHTML = '<span class="vd"></span>' + name;
      return sp;
    }
    function render() {
      pool.innerHTML = '';
      (state === 'before' ? BEFORE : AFTER).forEach((n, i) => { pool.appendChild(chip(n, state === 'after' ? i * 55 : undefined)); });
      $$('#consent-toggle button').forEach(x => x.classList.toggle('active', x.dataset.consent === state));
      const t = state === 'after';
      id('cm-tiktok').textContent = t ? '100%' : '0%';
      id('cm-attr').textContent = t ? '100% (consented users only, illustrative)' : '0%';
      id('cm-bar-tiktok').style.width = t ? '100%' : '0%';
      id('cm-bar-attr').style.width = t ? '100%' : '0%';
      id('consent-note').innerHTML = t
        ? '<strong>After consent:</strong> TikTok Pixel loads alongside Pinterest, Reddit, Microsoft Ads, TTD, Amazon Ads, and others, and TikTok starts receiving page events. Most sites only load these tags after the user accepts cookies — so the consent rate directly limits how much traffic can be attributed.'
        : '<strong>Before consent:</strong> the page has only fired basic tags such as Meta, Google Ads, and GTM; <strong>the TikTok Pixel hasn\'t loaded yet</strong> — which is why a site can "look like it has a Pixel" while TikTok-attributed conversions may still be missing from reports.';
    }
    $$('#consent-toggle button').forEach(b => b.addEventListener('click', () => { state = b.dataset.consent; render(); }));
    render();
  })();

  /* ============================================================
     11. M10 Troubleshooting lab
     ============================================================ */
  const CASE = [
    {
      q: 'The advertiser says: TikTok reports 120 orders, but our GA4 credits TikTok with only 80. What is your first step?',
      opts: [
        { t: 'Immediately advise the client to cut bids by 40%', ok: false },
        { t: 'First align definitions: conversion definition, attribution model, attribution window, time zone, and refund rules', ok: true },
        { t: 'Just tell the client "platform data is never wrong"', ok: false },
        { t: 'Delete the Pixel and reinstall it', ok: false }
      ],
      explOk: 'Correct. Without aligned definitions, every later reconciliation is wasted effort. Start by making "the platform\'s 120 orders" and "the client\'s 80 orders" mean the same thing.',
      explNo: 'Don\'t change delivery or reinstall tracking yet. The first step is always to align definitions — the two sides may define conversions, attribution windows, time zones, and refund rules differently.'
    },
    {
      q: 'After aligning definitions, most of the gap is explained by the platform including 1-day view-through and counting by click date. But when you sample 20 order IDs, 3 of them appear twice as Purchase in TikTok\'s event log. What do you check next?',
      opts: [
        { t: 'Compare the Pixel and Events API payloads for those orders: do the event_ids match, and does a thank-you-page refresh or a server retry generate a new ID?', ok: true },
        { t: 'Halve the bids and wait a week', ok: false },
        { t: 'Change the attribution window to 30 days', ok: false },
        { t: 'Swap in a new batch of creative', ok: false }
      ],
      explOk: 'Correct. Definition differences are settled by aligning rules; "one order, two Purchase events" is a real engineering bug, most often caused by mismatched event_ids between the two paths or a new ID generated on refresh / retry.',
      explNo: 'Delivery changes (bids, creative, window) cannot change the fact that the same order was reported twice. Since the gap is already localized to the data pipeline, compare the event_ids of the two paths using sample orders.'
    },
    {
      q: 'After fixing event_id, the client asks: "Why does TikTok count only 1 order when both the Pixel and the Events API report the Purchase?" What do you say?',
      opts: [
        { t: 'It\'s a platform bug that swallows half the conversions', ok: false },
        { t: 'Because both requests use the same event_id, and the platform deduplicates by event_id, counting the purchase only once — that is correct behavior', ok: true },
        { t: 'You must delete one of them, or it will never count more than 1 order', ok: false },
        { t: 'Rename the two events differently and it will count 2 orders', ok: false }
      ],
      explOk: 'Correct. When reporting on two paths, using the same event_id for deduplication is standard practice; only mismatched event_ids get counted as two orders, inflating conversions.',
      explNo: 'Counting only 1 order is exactly deduplication working: two reports sharing the same event_id are one purchase. Deleting one side loses a layer of data coverage; only two different event_ids would cause double counting.'
    }
  ];
  (function initCase() {
    const box = id('case-box'); if (!box) return;
    let qIdx = 0, chosen = null, done = false;
    function render() {
      if (done) {
        box.innerHTML = '<div class="case-final"><div class="big">🎉</div><h4>Investigation complete: this path is worth memorizing</h4><p><strong>Definitions → sample → pipeline → deduplication → evidence and fixes</strong><br>First agree on what you are measuring, then find which stage the gap comes from, and finally use event_id / ttclid / event logs as evidence.</p><button class="btn primary small" id="case-restart" type="button">↺ Run it again</button></div>';
        id('case-restart').addEventListener('click', () => { qIdx = 0; chosen = null; done = false; render(); });
        return;
      }
      const q = CASE[qIdx];
      const steps = CASE.map((_, i) => '<i class="' + (i < qIdx ? 'done' : (i === qIdx ? 'now' : '')) + '"></i>').join('');
      const opts = q.opts.map((o, i) => {
        let cls = '';
        if (chosen !== null) { cls = o.ok ? 'correct' : (i === chosen ? 'wrong' : 'dim'); }
        return '<button type="button" class="case-opt ' + cls + '" data-o="' + i + '"' + (chosen !== null ? ' disabled' : '') + '><span class="ol">' + 'ABCD'[i] + '</span><span>' + o.t + '</span></button>';
      }).join('');
      let fb = '';
      if (chosen !== null) {
        const right = q.opts[chosen].ok;
        fb = '<div class="case-feedback ' + (right ? 'ok' : 'no') + '">' + (right ? '✅ ' + q.explOk : '🤔 ' + q.explNo) + '</div>';
        fb += '<div class="case-next">' + (right ? '<button type="button" class="btn primary small" id="case-next">' + (qIdx === CASE.length - 1 ? 'Finish investigation →' : 'Next step →') + '</button>' : '<button type="button" class="btn small" id="case-retry">Think again and pick another answer</button>') + '</div>';
      }
      box.innerHTML = '<div class="case-steps">' + steps + '</div><div class="hint" style="font-weight:700;margin-bottom:4px">Step ' + (qIdx + 1) + ' / ' + CASE.length + '</div><div class="case-q">' + q.q + '</div><div class="case-opts">' + opts + '</div>' + fb;
      $$('.case-opt', box).forEach(b => b.addEventListener('click', () => { if (chosen !== null) return; chosen = +b.dataset.o; render(); }));
      const next = id('case-next'); if (next) next.addEventListener('click', () => { if (qIdx === CASE.length - 1) { done = true; } else { qIdx++; chosen = null; } render(); });
      const retry = id('case-retry'); if (retry) retry.addEventListener('click', () => { chosen = null; render(); });
    }
    render();
  })();

  /* ============================================================
     M03 Inside the ad system: how one ad gets picked
     ============================================================ */
  (function initAdSim() {
    const root = id('adsim'); if (!root) return;
    const phone = id('phone'), adSlot = id('ad-slot');
    const candsEl = id('sim-cands');
    const D = (a, b) => a * b;

    /* 5 illustrative candidate ads (all conversion-bid; eCPM = bid × pCTR × pCVR × 1000) */
    const SIM_ADS = [
      { id: 'fitpulse', name: 'FitPulse Fitness App', bid: 12, pctr: 2.8, pcvr: 3.1, eligible: true },
      { id: 'glowskin', name: 'GlowSkin Repair Serum', bid: 20, pctr: 3.4, pcvr: 4.2, eligible: true },
      { id: 'nimbus', name: 'Nimbus Cloud Notes', bid: 30, pctr: 1.2, pcvr: 1.8, eligible: true },
      { id: 'lazycat', name: 'LazyCat Cat Food', bid: 18, pctr: 2.2, pcvr: 2.6, eligible: false, reason: 'Frequency cap: already shown 3 times today' },
      { id: 'tasty', name: 'TastyBite Snacks', bid: 15, pctr: 4.0, pcvr: 3.5, eligible: false, reason: 'Budget exhausted' }
    ];
    SIM_ADS.forEach(a => { a.ecpm = a.bid * (a.pctr / 100) * (a.pcvr / 100) * 1000; });
    const maxEcpm = Math.max.apply(null, SIM_ADS.map(a => a.ecpm));
    const SORTED = SIM_ADS.slice().sort((a, b) => b.ecpm - a.ecpm);
    const WINNER = SORTED.filter(a => a.eligible)[0];

    const MS_RANGE = { request: [0, 15], retrieve: [15, 45], rank: [45, 95], filter: [95, 120], render: [120, 150] };
    const PHASES = [
      { key: 'prep', dur: 2600, tick: 'Before launch', k: 'Before launch · Advertiser\'s ad manager', title: 'First, there has to be an ad ready to run', text: 'In Ads Manager, the advertiser picks an objective, sets the budget and bid, chooses an audience, and uploads the video creative. The creative must pass machine and human review (violations are rejected); the platform also transcodes the video into multiple resolutions, generates a cover image, and runs safety checks. Only after all of that does the ad enter the deliverable ad pool.' },
      { key: 'request', dur: 1800, tick: 'Request', k: 'Real time · t = 0 ms', title: 'The user swipes to refresh and the app sends an ad request', text: 'Every time you open the app or swipe to refresh, you see a dozen or so posts, with ads mixed in. The app immediately sends a request to the ad server: who I am (device, region, language, etc.), what content I am viewing, how large the ad slot is, and how many ads can be placed this time.' },
      { key: 'retrieve', dur: 2000, tick: 'Retrieval', k: 'Real time · t ≈ 15 ms', title: 'Retrieval: a first pass over millions of ads', text: 'There are millions of active ads in the pool. The system first uses fast, cheap filters to narrow them down: whose targeting matches this user? Whose budget is not exhausted? Who has not hit a frequency cap? Do the placement and creative format fit? This shrinks the candidates from millions to hundreds or thousands. The animation shows only 5 for illustration.' },
      { key: 'rank', dur: 2300, tick: 'Ranking', k: 'Real time · t ≈ 45 ms', title: 'Ranking: the model scores every ad', text: 'For each candidate, the system uses models to predict pCTR — the probability this user clicks — and pCVR — the probability of converting after a click. Multiplying the bid by both predictions gives the expected value per thousand impressions: eCPM = bid × pCTR × pCVR × 1000 (under conversion-based bidding). The more accurate the predictions, the better the ranking.' },
      { key: 'filter', dur: 2100, tick: 'Auction', k: 'Real time · t ≈ 95 ms', title: 'Auction & filtering: the final gate on budget, frequency, and quality', text: 'A high score is not enough. The budget and frequency values read at retrieval may be stale, so they are re-checked with live counters right before the final auction: in these few dozen milliseconds, other requests used up TastyBite\'s remaining budget, and LazyCat just reached its cap of 3 impressions to this user today. Both are out. Among the rest, the winner with the highest eCPM and acceptable quality and relevance (GlowSkin) gets this impression.' },
      { key: 'render', dur: 1900, tick: 'Render', k: 'Real time · t ≈ 120–150 ms', title: 'Return & render: the ad appears on your screen', text: 'The server sends the winner\'s creative URL, headline, CTA button, and impression tracking URLs back to the app. The app inserts the ad into the feed and renders it to look almost like an ordinary video, with just a small "Sponsored" label. From request to display usually takes 100–200 milliseconds.' },
      { key: 'feedback', dur: 3000, tick: 'Feedback', k: 'After the impression', title: 'An impression is not the finish line: feedback makes the next one more accurate', text: 'You pause to watch, tap the CTA, visit the landing page, add to cart, and pay — these actions are reported back through the Pixel, SDK, or Events API. The platform attributes conversions to the right impressions or clicks and builds reports; at the same time, it feeds these real outcomes — who clicks, who buys — back into the model. On the next request, pCTR and pCVR predictions are more accurate. This is the loop that makes the ad system understand you better the longer it runs.' }
    ];
    let acc = 0;
    PHASES.forEach(p => { p.start = acc; acc += p.dur; });
    const TOTAL = acc;

    let playing = false, elapsed = 0, lastTs = 0, rafId = 0, speed = 1, curKey = 'idle';

    // timeline ticks
    const ticksEl = id('sim-tl-ticks');
    ticksEl.innerHTML = PHASES.map(p => '<span style="left:' + (p.start / TOTAL * 100) + '%">' + p.tick + '</span>').join('');

    function candHTML() {
      return SIM_ADS.map(a => {
        const w = Math.max(8, Math.round(a.ecpm / maxEcpm * 100));
        return '<div class="sim-cand" data-ad="' + a.id + '" style="--w:' + w + '%">' +
          '<div class="sc-top"><span class="sc-rank"></span><span class="sc-name">' + a.name + '</span><span class="sc-status"></span></div>' +
          '<div class="sc-meta"><span>Bid ¥' + a.bid + '</span><span>pCTR ' + a.pctr.toFixed(1) + '%</span><span>pCVR ' + a.pcvr.toFixed(1) + '%</span><span>eCPM <b>¥' + a.ecpm.toFixed(2) + '</b></span></div>' +
          '<div class="sc-bar"><i></i></div></div>';
      }).join('');
    }
    function resetCands() { candsEl.innerHTML = candHTML(); }

    function setNarration(k, title, text) {
      id('sn-k').textContent = k; id('sn-title').textContent = title; id('sn-text').textContent = text;
      const box = id('sim-narration'); box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap');
    }
    function setTip(t) { id('sim-tip').textContent = t; }
    function setCaption(t) { id('phone-caption').textContent = t; }
    function updatePlayBtn() {
      const b = id('sim-play-btn');
      b.textContent = playing ? '⏸ Pause' : (elapsed >= TOTAL ? '▶ Replay' : (elapsed > 0 ? '▶ Resume' : '▶ Play animation'));
    }
    function updateTicks(idx) {
      $$('#sim-tl-ticks span').forEach((s, i) => s.classList.toggle('active', i === idx));
    }
    function updatePreflight(p) {
      const n = Math.min(4, Math.floor(p * 4) + 1);
      $$('.pf-chip', root).forEach((c, i) => c.classList.toggle('lit', i < n));
    }
    function updateFeedback(p) {
      const step = Math.min(4, Math.floor(p * 5));
      $$('.fb-node', root).forEach((n, i) => n.classList.toggle('lit', i <= step));
    }
    function flipReorder(container, sorted) {
      const kids = Array.from(container.children);
      const before = {};
      kids.forEach(k => { before[k.dataset.ad] = k.getBoundingClientRect().top; });
      sorted.forEach(a => { const el = container.querySelector('.sim-cand[data-ad="' + a.id + '"]'); if (el) container.appendChild(el); });
      Array.from(container.children).forEach(el => {
        const dy = before[el.dataset.ad] - el.getBoundingClientRect().top;
        el.style.transition = 'none'; el.style.transitionDelay = '0ms';
        el.style.transform = 'translateY(' + dy + 'px)';
        void el.offsetHeight;
        requestAnimationFrame(() => {
          el.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)';
          el.style.transform = 'translateY(0)';
          setTimeout(() => { el.style.transition = ''; el.style.transform = ''; }, 700);
        });
      });
    }
    function flyPacket(fromEl, toEl) {
      const grid = $('.sim-grid', root); if (!grid || !fromEl || !toEl || !grid.animate) return;
      const g = grid.getBoundingClientRect(), f = fromEl.getBoundingClientRect(), t = toEl.getBoundingClientRect();
      const dot = document.createElement('div'); dot.className = 'sim-packet';
      const x0 = f.right - g.left - 12, y0 = f.top - g.top + f.height / 2 - 7;
      const x1 = t.left - g.left + t.width / 2 - 7, y1 = t.top - g.top + 90;
      dot.style.left = x0 + 'px'; dot.style.top = y0 + 'px';
      grid.appendChild(dot);
      if (!dot.animate) { dot.remove(); return; }
      const dx = x1 - x0, dy = y1 - y0;
      const anim = dot.animate([
        { transform: 'translate(0,0) scale(.8)', opacity: .3 },
        { transform: 'translate(' + (dx * 0.55) + 'px,' + (dy * 0.2 - 30) + 'px) scale(1.15)', opacity: 1, offset: .55 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.55)', opacity: .15 }
      ], { duration: 950, easing: 'cubic-bezier(.3,.1,.2,1)' });
      anim.onfinish = () => dot.remove();
      setTimeout(() => dot.remove(), 1400);
    }

    function enterPhase(key) {
      const idx = PHASES.findIndex(x => x.key === key);
      const ph = PHASES[idx]; if (!ph) return;
      setNarration(ph.k, ph.title, ph.text);
      const stageIdx = { request: 0, retrieve: 1, rank: 2, filter: 3, render: 4 }[key];
      $$('.sim-stage', root).forEach((s, i) => {
        s.classList.toggle('active', i === stageIdx);
        s.classList.toggle('done', stageIdx !== undefined && i < stageIdx);
      });

      if (key === 'prep') {
        setTip('Before launch: the ad is being polished in the background and has not entered the real-time pipeline yet');
        setCaption('The advertiser is preparing creative and settings in the ad platform');
      }
      if (key === 'request') {
        $$('.pf-chip', root).forEach(c => c.classList.add('lit'));
        phone.classList.remove('swiping'); void phone.offsetWidth; phone.classList.add('swiping');
        id('sim-poolhint').classList.remove('hide');
        setTip('📲 Request sent: who is watching, what they are viewing, and how big the ad slot is');
        setCaption('Swipe to refresh → ad request sent');
      }
      if (key === 'retrieve') {
        resetCands();
        const els = $$('.sim-cand', candsEl);
        els.forEach((el, i) => { el.style.transitionDelay = (i * 70) + 'ms'; requestAnimationFrame(() => el.classList.add('enter')); });
        setTimeout(() => els.forEach(el => { el.style.transitionDelay = '0ms'; }), 800);
        id('sim-poolhint').classList.add('hide');
        adSlot.className = 'ad-slot loading';
        setTip('Retrieval: 5 candidate ads come in (illustrative; a real system has hundreds to thousands)');
        setCaption('The feed is waiting for an ad…');
      }
      if (key === 'rank') {
        const ranks = {}; SORTED.forEach((a, i) => { ranks[a.id] = i + 1; });
        $$('.sim-cand', candsEl).forEach(el => {
          el.querySelector('.sc-rank').textContent = ranks[el.dataset.ad];
          el.classList.add('scored');
        });
        flipReorder(candsEl, SORTED);
        setTip('Ranking: eCPM = bid × pCTR × pCVR × 1000 — the model scores every ad');
        setCaption('The feed is waiting for an ad…');
      }
      if (key === 'filter') {
        $$('.sim-cand', candsEl).forEach(el => {
          const a = SIM_ADS.find(x => x.id === el.dataset.ad);
          const st = el.querySelector('.sc-status');
          if (!a.eligible) { el.classList.add('excluded'); st.textContent = a.reason; }
          else if (a.id === WINNER.id) { el.classList.add('winner'); st.textContent = '🏆 Winner'; }
        });
        setTip('Auction & filtering: budgets exhausted or frequency caps hit → out of the auction; the compliant ad with the highest eCPM gets the impression');
        setCaption('Almost there…');
      }
      if (key === 'render') {
        adSlot.className = 'ad-slot show';
        setCaption('The ad appears in the feed · Sponsored');
        setTip('Return & render: creative + headline + CTA go back to the app, and the ad slots into the feed');
        setTimeout(() => { const wEl = candsEl.querySelector('.sim-cand.winner'); flyPacket(wEl, phone); }, 320);
      }
      if (key === 'feedback') {
        phone.classList.remove('swiping');
        phone.classList.add('tapped');
        adSlot.classList.add('show');
        $$('.sim-stage', root).forEach(s => { s.classList.remove('active'); s.classList.add('done'); });
        setTip('After the impression: view / click / purchase → events reported → attribution → model learning');
        setCaption('User taps the CTA → events reported → the model gets smarter');
      }
    }

    function renderAt(t) {
      let idx = PHASES.length - 1, start = 0;
      for (let i = 0; i < PHASES.length; i++) {
        if (t < PHASES[i].start + PHASES[i].dur) { idx = i; break; }
      }
      const ph = PHASES[idx]; const p = clamp((t - ph.start) / ph.dur, 0, 1);
      if (ph.key !== curKey) { curKey = ph.key; enterPhase(ph.key); }
      updateTicks(idx);
      id('sim-tl-fill').style.width = (t / TOTAL * 100) + '%';
      id('sim-elapsed').textContent = (t / 1000).toFixed(1);
      if (ph.key === 'prep') { id('sim-clock').textContent = 'Before launch'; updatePreflight(p); }
      else if (ph.key === 'feedback') { id('sim-clock').textContent = 'After the impression'; updateFeedback(p); }
      else { const r = MS_RANGE[ph.key]; id('sim-clock').textContent = 't = ' + Math.round(r[0] + (r[1] - r[0]) * p) + ' ms'; }
    }

    function stopLoop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
    function pause() { if (!playing) return; playing = false; stopLoop(); root.classList.add('paused'); updatePlayBtn(); }
    function loop(ts) {
      if (!playing) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(120, ts - lastTs); lastTs = ts;
      elapsed = Math.min(TOTAL, elapsed + dt * speed);
      renderAt(elapsed);
      if (elapsed >= TOTAL) { playing = false; stopLoop(); root.classList.add('paused'); updatePlayBtn(); }
      else rafId = requestAnimationFrame(loop);
    }
    function start() {
      if (elapsed >= TOTAL) resetAll();
      if (!playing) {
        root.classList.remove('paused');
        playing = true; lastTs = 0; updatePlayBtn();
        rafId = requestAnimationFrame(loop);
      }
    }
    function resetAll() {
      playing = false; stopLoop(); elapsed = 0; curKey = 'idle';
      root.classList.add('paused');
      $$('.pf-chip', root).forEach(c => c.classList.remove('lit'));
      $$('.sim-stage', root).forEach(s => s.classList.remove('active', 'done'));
      $$('.fb-node', root).forEach(n => n.classList.remove('lit'));
      phone.classList.remove('swiping', 'tapped');
      adSlot.className = 'ad-slot';
      resetCands();
      id('sim-poolhint').classList.remove('hide');
      id('sim-tip').textContent = '—';
      id('sim-clock').textContent = 't = —';
      id('sim-elapsed').textContent = '0.0';
      id('sim-tl-fill').style.width = '0%';
      $$('#sim-tl-ticks span').forEach(s => s.classList.remove('active'));
      setCaption('Open the app and get ready to refresh');
      setNarration('Ready', 'Click "Play animation" to see how an ad is chosen', 'From an advertiser creating an ad to it appearing in your feed, being clicked, converting, and feeding back into learning — the full pipeline takes about 15 seconds.');
      updateTicks(-1);
      updatePlayBtn();
    }
    function stepToNext() {
      if (playing) pause();
      if (elapsed >= TOTAL) { resetAll(); }
      let idx = 0;
      if (elapsed > 0) {
        let cur = PHASES.length - 1;
        for (let i = 0; i < PHASES.length; i++) { if (elapsed < PHASES[i].start + PHASES[i].dur) { cur = i; break; } }
        idx = Math.min(PHASES.length - 1, cur + 1);
      }
      elapsed = Math.min(TOTAL, PHASES[idx].start + 1);
      root.classList.add('paused');
      renderAt(elapsed);
      updatePlayBtn();
    }

    id('sim-play-btn').addEventListener('click', () => { if (playing) pause(); else start(); });
    id('sim-step-btn').addEventListener('click', stepToNext);
    id('sim-replay-btn').addEventListener('click', () => { resetAll(); start(); });
    $$('#sim-speed button').forEach(b => b.addEventListener('click', () => {
      speed = parseFloat(b.dataset.speed) || 1;
      $$('#sim-speed button').forEach(x => x.classList.toggle('active', x === b));
    }));
    resetAll();
  })();

  /* ============================================================
     12. M12 Final quiz
     ============================================================ */
  const QUIZ = [
    { q: 'A campaign delivers 1,000,000 impressions and generates 20,000 clicks. What is the CTR?', opts: ['2%', '0.2%', '20%', '5%'], a: 0, expl: 'CTR = Clicks ÷ Impressions = 20,000 ÷ 1,000,000 = 0.02 = <b>2%</b>.' },
    { q: 'CPM is ¥50 and CTR is 2%. Under CPM billing, what is the effective cost per click (CPC)?', opts: ['¥0.10', '¥1.00', '¥2.50', '¥25.00'], a: 2, expl: 'CPC = CPM ÷ (1000 × CTR) = 50 ÷ (1000 × 0.02) = 50 ÷ 20 = <b>¥2.50</b>.' },
    { q: 'With a CPC bid of ¥2 and platform predictions pCTR = 3% and pCVR = 5%, roughly what is this ad\'s eCPM?', opts: ['¥0.30', '¥3.00', '¥60.00', '¥200.00'], a: 2, expl: 'Under CPC bidding: eCPM = bid × pCTR × 1000 = 2 × 0.03 × 1000 = <b>¥60</b>. pCVR affects downstream CPA/conversions; it does not change eCPM when you bid per click.' },
    { q: 'To measure the true incremental revenue generated by ads, which method is the most direct?', opts: ['Look at ROAS', 'Look at CTR and impressions', 'Run a controlled experiment and compute iROAS = incremental revenue ÷ spend', 'Look at clicks'], a: 2, expl: 'ROAS uses all attributed revenue, which may include people who would have bought anyway. Measuring true incrementality requires a <b>holdout experiment</b> (seeing ads vs. not seeing ads), measured with <b>iROAS</b>.' },
    { q: 'When the same purchase is reported by both the Pixel and the Events API, what does the platform primarily deduplicate on?', opts: ['ttclid', 'event_id', 'User IP', 'Order value'], a: 1, expl: 'The platform deduplicates by <b>event_id</b>: if both sides use the same event_id, it counts once; only a mismatch is treated as two purchases. <code>ttclid</code> links clicks to conversions; it does not deduplicate events.' },
    { q: 'What is the primary role of the ttclid on a landing page URL?', opts: ['Link this ad click to subsequent conversions', 'Encrypt the user\'s email', 'Determine how much you bid', 'Prevent the creative from being rejected in review'], a: 0, expl: '<b>ttclid</b> is TikTok\'s click ID: it tells the platform which later actions came from this click. So it must be written to a cookie and passed back in later events (context.ad.callback in Pixel requests, user.ttclid in the Events API); lose it across pages and attribution breaks.' },
    { q: 'A site does not load the TikTok Pixel when the user has not consented to cookies. What is the most direct consequence?', opts: ['Users cannot check out', 'The ad is guaranteed to be rejected in review', 'The platform automatically backfills all conversions for these users', 'TikTok does not receive on-site events or conversions from these users, so reports may undercount'], a: 3, expl: 'If the tag is not loaded without consent, the platform simply cannot see what these users do on the site → missing conversion data and under-attribution. This is not the platform "cheating"; it is the necessary cost of privacy rules. You can improve it by raising the consent rate, integrating consent signals, and using modeling, but you cannot bypass consent to send the data anyway.' },
    { q: 'An ad has a high CTR but a low CVR. Which cause is most likely?', opts: ['The bid is set too low', 'Impressions are too low', 'The creative is compelling enough to earn clicks, but the landing page / price / audience does not match the promise', 'The attribution window is too long'], a: 2, expl: 'A high CTR means the creative\'s "hook" is strong; a low CVR means what happens after the click is not landing: a slow or inconsistent landing page, price/stock/audience mismatch, or a cumbersome checkout. Break it down to see where the biggest drop-off is: click → add to cart → checkout → payment.' },
    { q: 'Since iOS 14.5, which two things mainly affect app ad attribution?', opts: ['HTTPS and CDN', 'ATT authorization + SKAdNetwork (SKAN)', 'TCP slow start', 'localStorage capacity'], a: 1, expl: 'iOS requires apps to request tracking permission through the <b>ATT</b> prompt; if the user declines, person-level tracking is limited and attribution relies on Apple\'s <b>SKAdNetwork / SKAN</b> (and its successor, AdAttributionKit): aggregated data, delays, and limited conversion values.' },
    { q: 'What is the most accurate statement about ROAS = 3.5?', opts: ['The ads generate 3.5x incremental profit', 'Gross profit per order is ¥3.5', 'The click-through rate is 3.5%', 'Every ¥1 of ad spend is attributed to ¥3.5 of revenue'], a: 3, expl: 'ROAS = attributed revenue ÷ spend, so 3.5 means every ¥1 of spend is attributed to ¥3.5 of revenue. It does not subtract product cost, shipping, or returns, and it is not incremental profit — look at gross profit, LTV, and iROAS.' },
    { q: 'With a 4% baseline conversion rate, you want to detect a 10% relative lift at α = 0.05 and 80% power. If the target becomes a 5% relative lift (everything else unchanged), roughly how large does the required sample per group become?', opts: ['About half', 'About 2×', 'About 4×', 'Unchanged'], a: 2, expl: 'Sample size is inversely proportional to the square of the effect size: n ∝ 1 ÷ (p₂ − p₁)². Halving the relative lift from 10% to 5% makes the required sample about 4× larger (Appendix A lab: 39,475 → 154,304 per group).' },
    { q: 'An experiment reports p = 0.03 with α = 0.05. What is the most accurate interpretation?', opts: ['If H₀ is true, the probability of observing a difference at least this extreme is about 3%', 'The probability that H₀ is true is 3%', 'The probability that H₁ is true is 97%', 'The effect size is 3%'], a: 0, expl: 'The p-value is the probability of observing the current or a more extreme difference assuming H₀ is true. p = 0.03 does not mean “H₀ is true with probability 3%”, nor is it the effect size. Because 0.03 &lt; 0.05, we reject H₀ at α = 0.05.' },
    { q: 'An A/B test intended a 50 / 50 split, but with a large sample you observe 53% / 47%. What should you do first?', opts: ['Declare the treatment group the winner immediately', 'Switch to revenue as the primary metric', 'Top up the smaller group to 50 / 50 and compute', 'Check the split and tracking for sample ratio mismatch (SRM)'], a: 3, expl: 'A large deviation from the intended split (53 / 47 instead of 50 / 50) signals SRM and usually points to a bug in randomization, tracking, or bot traffic. Diagnose the system first; do not interpret results from a contaminated experiment.' },
    { q: 'A BidRequest sets tmax = 120 ms, but a DSP returns its BidResponse at 135 ms. What does the exchange typically do?', opts: ['Still accept it, but make the DSP pay a higher price', 'Treat it as a no-bid for this auction', 'Accept half of its bid', 'Cache it for the next impression'], a: 1, expl: 'OpenRTB tmax is the auction deadline. A BidResponse that arrives after tmax does not take part in this auction; the exchange treats that DSP as having submitted no bid (no-bid).' },
    { q: 'OpenRTB CPM bids: DSP A ¥18 at 45 ms, DSP B ¥22 at 60 ms, DSP C ¥30 at 130 ms; tmax = 120 ms, floor = ¥15, first-price auction (at = 1). Who wins and what is the clearing price?', opts: ['DSP C, ¥30', 'DSP B, ¥22', 'DSP C, ¥22', 'DSP B, ¥18'], a: 1, expl: 'DSP C missed the 120 ms deadline (130 ms &gt; 120 ms) and is treated as no-bid. The valid bids are DSP A ¥18 and DSP B ¥22. Under first-price, the highest valid bidder — DSP B — wins and pays its own bid, ¥22 CPM.' },
    { q: 'What does imp.bidfloor mean in an OpenRTB BidRequest?', opts: ['The minimum cost-per-click bid', 'A fixed budget per impression', 'The minimum viewability ratio for the placement', 'The seller’s floor price in CPM'], a: 3, expl: 'imp.bidfloor is the seller’s minimum acceptable CPM (same unit as price, set by bidfloorcur). Bids below the floor do not win. It is not a CPC bid, a per-impression budget, or a viewability ratio.' },
    { q: 'In OpenRTB, what are nurl, lurl and burl commonly used for in a BidResponse?', opts: ['nurl notifies the publisher site, lurl records conversions, burl records clicks', 'nurl is the win notice / optional markup-on-win URL, lurl is the loss notice, burl is the billing notice', 'They are three aliases for the same notification URL', 'nurl controls budget, lurl controls frequency caps, burl controls the bid price'], a: 1, expl: 'nurl is the win notice URL called when the bid wins (and is also used to return markup on win); lurl is the loss notice URL (if configured); burl is the billing notice URL fired when a winning impression becomes billable. Exact firing rules depend on the exchange.' },
    { q: 'What problem do ads.txt, sellers.json and schain primarily address?', opts: ['Speeding up creative loading', 'Reducing iOS install attribution delay', 'Verifying seller authorization, identity and supply-chain transparency', 'Encrypting user IDs to prevent leaks'], a: 2, expl: 'ads.txt / app-ads.txt declare which sellers are authorized to sell a publisher’s inventory; sellers.json helps verify seller identity; OpenRTB’s schain describes the intermediaries a request has passed through. Together they improve supply-chain transparency and reduce domain spoofing and unauthorized resale risk.' },
    { q: 'A channel’s CTR rises from 2% to 8% and installs increase, but D7 retention drops from 28% to 3% and CTIT clusters at 30–45 seconds after the click. What is the most reasonable conclusion?', opts: ['Investigate as SIVT (e.g., click farm or device farm): cap spend first and verify CTIT, device fingerprints and retention', 'High CTR proves the creative is working — scale the budget', 'Rising installs prove real incrementality — no further checks needed', 'This is normal noise caused by iOS ATT and cannot be investigated'], a: 0, expl: 'A rising CTR together with collapsing D7 retention and a tightly clustered 30–45 second CTIT is a classic combination of signals for SIVT such as click farms or device farms (with click injection, CTIT is usually even shorter: only a few seconds). Throttle spend, freeze raw logs, and verify with device fingerprints, retention and independent measurement before scaling — never judge by install volume alone.' },
    { q: 'A server-to-server postback passes HMAC signature verification. Which statement is most accurate?', opts: ['It proves the click came from a real human', 'It guarantees the install cannot be deducted', 'It proves the conversion will be attributed to TikTok', 'It only proves the message was not tampered with and came from a party holding the key — not that the traffic is valid'], a: 3, expl: 'An HMAC signature proves message integrity and that the sender holds the shared secret. It does not prove the clicker is human or the install is genuine; device farms can also produce validly signed callbacks. Combine it with CTIT, device fingerprints, retention, duplicate checks and supply-chain authorization.' }
  ];
  (function initQuiz() {
    const list = id('quiz-list'); if (!list) return;
    const STORE_KEY = 'ad-tech-101-quiz-v1';
    let answers = new Array(QUIZ.length).fill(-1);
    (function restore() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
        if (Array.isArray(saved) && saved.length === QUIZ.length && saved.every((v, i) => Number.isInteger(v) && v >= -1 && v < QUIZ[i].opts.length)) answers = saved;
      } catch (e) {}
    })();
    function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(answers)); } catch (e) {} }
    function score() { return answers.reduce((s, a, i) => s + (a === QUIZ[i].a ? 1 : 0), 0); }
    function wrongList() { return QUIZ.map((q, i) => i).filter(i => answers[i] !== -1 && answers[i] !== QUIZ[i].a); }
    function renderAll() {
      list.innerHTML = QUIZ.map((q, i) => {
        const chosen = answers[i], done = chosen !== -1;
        const opts = q.opts.map((o, j) => {
          let cls = '';
          if (done) cls = j === q.a ? 'ok' : (j === chosen ? 'no' : '');
          return '<button type="button" class="qopt ' + cls + '" data-q="' + i + '" data-o="' + j + '"' + (done ? ' disabled' : '') + '><span class="ol">' + 'ABCD'[j] + '</span><span>' + o + '</span></button>';
        }).join('');
        const expl = done ? '<div class="qexpl"><b>' + (chosen === q.a ? '✅ Correct.' : '❌ The correct answer is ' + 'ABCD'[q.a] + '.') + '</b> ' + q.expl + '</div>' : '';
        return '<div class="qcard ' + (done ? (chosen === q.a ? 'ok' : 'no') + ' answered' : '') + '" data-q="' + i + '"><div class="qhead"><span class="qnum">' + (i + 1) + '</span><div class="qtext">' + q.q + '</div></div><div class="qopts">' + opts + '</div>' + expl + '</div>';
      }).join('');
      id('quiz-score').textContent = score();
      const done = answers.filter(a => a !== -1).length;
      id('quiz-hint').textContent = done === QUIZ.length ? 'All questions answered. Here is your score.' : ('Answered ' + done + ' / ' + QUIZ.length + ' questions');
      const fin = id('quiz-final');
      if (done === QUIZ.length) {
        const s = score(), wrong = wrongList();
        let title, msg;
        if (s >= 18) { title = 'Ad Tech Rising Star ✨'; msg = 'Almost perfect. You can already explain auctions, attribution pipelines, and troubleshooting clearly — now apply them to real accounts and real data.'; }
        else if (s >= 14) { title = 'Solid Foundations 👍'; msg = 'You have most concepts down. Revisit the modules or appendices for any missed questions, paying close attention to formulas, attribution, tracking, experiments, and protocols.'; }
        else if (s >= 10) { title = 'Passing — Keep Going 💪'; msg = 'The framework is in place. We suggest revisiting Modules 05 (auctions), 06 (metrics), 08 (attribution), and 09 (tracking) to redo the interactive experiments.'; }
        else { title = 'Another Round Will Help 🌱'; msg = 'No rush — ad tech is a new field for most people. Walk through from Module 01 again and try each experiment hands-on before moving on.'; }
        let review;
        if (wrong.length) {
          review = '<div class="quiz-review"><div class="qr-head"><b>Review missed questions · ' + wrong.length + '</b><span>Click a question to jump to it, or retry only the ones you missed</span></div><div class="qr-list">' +
            wrong.map(i => '<button type="button" class="qr-item" data-jump="' + i + '"><span>Q' + (i + 1) + '</span>' + QUIZ[i].q + '</button>').join('') +
            '</div><button type="button" class="btn small qr-retry" id="quiz-retry-wrong">🎯 Retry missed questions (' + wrong.length + ')</button></div>';
        } else {
          review = '<div class="quiz-review perfect"><b>🏅 All 20 questions correct on the first pass — no missed questions</b><span>Want more practice? Use “Retake quiz” above to start over.</span></div>';
        }
        fin.style.display = '';
        fin.innerHTML = '<div class="badge">' + s + '<small>/ 20</small></div><h4 style="font-size:18px;margin:4px 0 6px">' + title + '</h4><p>' + msg + '</p>' + review;
      } else {
        fin.style.display = 'none'; fin.innerHTML = '';
      }
    }
    list.addEventListener('click', (ev) => {
      const b = ev.target.closest('.qopt'); if (!b) return;
      const qi = +b.dataset.q, oi = +b.dataset.o;
      if (answers[qi] !== -1) return;
      answers[qi] = oi;
      save();
      renderAll();
      // scroll newly rendered card slightly into view so the explanation is visible
      const card = list.querySelector('.qcard[data-q="' + qi + '"]');
      if (card) requestAnimationFrame(() => { const r = card.getBoundingClientRect(); if (r.bottom > window.innerHeight - 20) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    });
    // wrong-question review: jump to a question, or reset only wrong answers while keeping correct ones
    id('quiz-final').addEventListener('click', (ev) => {
      const jump = ev.target.closest('.qr-item');
      if (jump) {
        const card = list.querySelector('.qcard[data-q="' + jump.dataset.jump + '"]');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const retry = ev.target.closest('#quiz-retry-wrong');
      if (!retry) return;
      const wrong = wrongList();
      if (!wrong.length) return;
      wrong.forEach(i => { answers[i] = -1; });
      save(); renderAll();
      id('quiz-hint').textContent = 'Missed questions reset: ' + wrong.length + ' left to redo. Your correct answers are kept.';
      const first = list.querySelector('.qcard[data-q="' + wrong[0] + '"]');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    id('quiz-reset').addEventListener('click', () => {
      answers = new Array(QUIZ.length).fill(-1);
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      renderAll();
      id('m13').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    renderAll();
  })();


  /* ============================================================
     M13 Skills self-check checklist
     ============================================================ */
  (function initSkills() {
    const wrap = id('skills'); if (!wrap) return;
    const items = $$('.skill-item', wrap);
    const STORE_KEY = 'ad-tech-101-skills-v1';
    function readSaved() { try { const a = JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
    function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(items.map((b, i) => b.classList.contains('on') ? i : -1).filter(i => i >= 0))); } catch (e) {} }
    function update() {
      const on = items.filter(b => b.classList.contains('on')).length;
      id('skill-count').textContent = on;
      id('skill-bar').style.width = (on / items.length * 100) + '%';
    }
    const saved = readSaved();
    items.forEach((b, i) => {
      const isOn = saved.indexOf(i) !== -1;
      b.classList.toggle('on', isOn);
      b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      b.addEventListener('click', () => {
        const on = !b.classList.contains('on');
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        save(); update();
      });
    });
    const reset = id('skill-reset');
    if (reset) reset.addEventListener('click', () => {
      items.forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      update();
    });
    update();
  })();

  /* ============================================================
     M08 Incrementality Lab
     ============================================================ */
  (function initLiftLab() {
    const root = id('lift-lab'); if (!root) return;
    const el = (x) => id(x);
    let raf = 0;
    function read() {
      const pc = +el('lift-cvr-c').value, pt = +el('lift-cvr-t').value;
      const n = Math.round(+el('lift-n').value * 1000);
      const aov = +el('lift-aov').value, spend = +el('lift-spend').value;
      return { pc, pt, n, aov, spend };
    }
    function calc() {
      const { pc, pt, n, aov, spend } = read();
      const convC = Math.round(n * pc / 100), convT = Math.round(n * pt / 100);
      const inc = convT - convC;
      const naiveRev = convT * aov, incrRev = inc * aov;
      const roas = naiveRev / spend, iroas = incrRev / spend;
      const p1 = convT / n, p2 = convC / n;
      const se = Math.sqrt(p1 * (1 - p1) / n + p2 * (1 - p2) / n);
      const z = se > 0 ? (p1 - p2) / se : 0;
      return { pc, pt, n, aov, spend, convC, convT, inc, naiveRev, incrRev, roas, iroas, z };
    }
    const money = (x) => '¥' + Math.round(x).toLocaleString('en-US');
    function renderValues(v, override) {
      const o = override || v;
      el('lift-conv-c').textContent = Math.round(o.convC).toLocaleString('en-US');
      el('lift-conv-t').textContent = Math.round(o.convT).toLocaleString('en-US');
      el('lr-naive-conv').textContent = Math.round(o.convT).toLocaleString('en-US') + ' orders';
      const incShown = Math.abs(Math.round(o.inc !== undefined ? o.inc : v.inc));
      el('lr-incr-conv').textContent = (v.inc >= 0 ? '' : '−') + incShown.toLocaleString('en-US') + ' orders';
      el('lr-naive-rev').textContent = money(o.naiveRev);
      el('lr-incr-rev').textContent = (v.incrRev < 0 ? '−' : '') + money(Math.abs(o.incrRev));
      el('lr-roas').textContent = o.roas.toFixed(2);
      el('lr-iroas').textContent = (v.iroas < 0 ? '−' : '') + Math.abs(o.iroas).toFixed(2);
    }
    function render(animate) {
      const v = calc();
      el('lift-cvr-c-out').textContent = v.pc.toFixed(1) + '%';
      el('lift-cvr-t-out').textContent = v.pt.toFixed(1) + '%';
      el('lift-n-out').textContent = v.n.toLocaleString('en-US') + ' people';
      el('lift-aov-out').textContent = '¥' + v.aov;
      el('lift-spend-out').textContent = '¥' + v.spend.toLocaleString('en-US');
      el('lg-people-c').textContent = v.n.toLocaleString('en-US');
      el('lg-people-t').textContent = v.n.toLocaleString('en-US');
      el('lg-rate-c').textContent = 'Conversion rate ' + v.pc.toFixed(1) + '%';
      el('lg-rate-t').textContent = 'Conversion rate ' + v.pt.toFixed(1) + '%';
      const scale = (p) => Math.max(0, Math.min(100, p / 10 * 100));
      const neg = v.pt < v.pc;
      const basePart = neg ? v.pt : v.pc;
      const incPart = neg ? 0 : (v.pt - v.pc);
      const tg = el('lift-g-treat');
      tg.classList.toggle('negative', neg);
      el('lift-bar-c').style.width = scale(v.pc) + '%';
      el('lift-bar-tbase').style.width = scale(basePart) + '%';
      el('lift-bar-inc').style.width = scale(incPart) + '%';
      el('lg-note-t').textContent = neg ? 'The treatment group converts worse: the ad is producing negative lift' : (incPart === 0 ? 'Both groups are identical: zero lift (only the control group\'s organic conversions)' : 'Conversions = control baseline (blue) + incremental lift from ads (green)');
      const pill = el('lift-inc-pill');
      pill.className = v.inc > 0 ? '' : (v.inc < 0 ? 'negative' : 'zero');
      pill.textContent = v.inc > 0 ? 'Incremental lift +' + v.inc.toLocaleString('en-US') + ' orders' : (v.inc < 0 ? 'Negative lift ' + v.inc.toLocaleString('en-US') + ' orders' : 'Zero lift');
      const vd = el('lift-verdict');
      const sig = Math.abs(v.z) >= 1.96;
      const zb = sig ? '<span class="zbadge ok">Significant · z≈' + Math.abs(v.z).toFixed(2) + '</span>' : '<span class="zbadge bad">Not significant · z≈' + Math.abs(v.z).toFixed(2) + '</span>';
      vd.className = 'lift-verdict' + (v.inc < 0 ? ' neg' : '');
      if (!sig) {
        vd.innerHTML = zb + 'The difference between the two groups is <b>not statistically significant</b> (|z| &lt; 1.96, about 95% confidence): the gap today may just be random noise. When the sample is too small, don\'t rush to conclude that ads "work / don\'t work" — add more people per group and look again.';
      } else if (v.inc > 0) {
        vd.innerHTML = zb + 'Platform attribution gives ads credit for all <b>' + v.convT.toLocaleString('en-US') + ' orders</b> in the treatment group (ROAS <b>' + v.roas.toFixed(2) + '</b>); but the control group shows that even without ads there are <b>' + v.convC.toLocaleString('en-US') + ' orders</b>. The ads genuinely brought in <b class="hl">' + v.inc.toLocaleString('en-US') + ' extra orders</b>, so true incremental return iROAS is only <b class="hl">' + v.iroas.toFixed(2) + '</b>. Attributed ROAS counts organic conversions as ad results.';
      } else if (v.inc < 0) {
        vd.innerHTML = zb + 'The treatment group converted <b>' + Math.abs(v.inc).toLocaleString('en-US') + ' orders</b> fewer than the control group: the ads produced no lift — incremental impact is negative (iROAS ' + v.iroas.toFixed(2) + '). Platform-attributed ROAS alone would never reveal this.';
      } else {
        vd.innerHTML = zb + 'Both groups converted identically: the ads produced no lift, and iROAS = 0. Even if the platform-attributed ROAS looks good, it is simply assigning conversions that would have happened anyway to the ads.';
      }
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (!animate) { renderValues(v); return; }
      renderValues(v, { convC: 0, convT: 0, naiveRev: 0, incrRev: 0, roas: 0, iroas: 0, inc: 0 });
      el('lift-bar-c').style.width = '0%';
      el('lift-bar-tbase').style.width = '0%'; el('lift-bar-inc').style.width = '0%';
      void root.offsetWidth;
      requestAnimationFrame(() => {
        el('lift-bar-c').style.width = scale(v.pc) + '%';
        el('lift-bar-tbase').style.width = scale(basePart) + '%';
        el('lift-bar-inc').style.width = scale(incPart) + '%';
        const t0 = performance.now(), dur = 800;
        (function tick(now) {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          renderValues(v, { convC: v.convC * e, convT: v.convT * e, naiveRev: v.naiveRev * e, incrRev: v.incrRev * e, roas: v.roas * e, iroas: v.iroas * e, inc: v.inc * e });
          if (k < 1) raf = requestAnimationFrame(tick); else { raf = 0; renderValues(v); }
        })(performance.now());
      });
      const res = el('lift-results'); res.classList.remove('flash'); void res.offsetWidth; res.classList.add('flash');
    }
    ['lift-cvr-c', 'lift-cvr-t', 'lift-n', 'lift-aov', 'lift-spend'].forEach(x => el(x).addEventListener('input', () => render(false)));
    el('lift-run').addEventListener('click', () => render(true));
    el('lift-reset').addEventListener('click', () => {
      const defaults = { 'lift-cvr-c': '4', 'lift-cvr-t': '5', 'lift-n': '10', 'lift-aov': '80', 'lift-spend': '10000' };
      Object.keys(defaults).forEach(k => { el(k).value = defaults[k]; });
      render(true);
    });
    render(false);
  })();

  /* ============================================================
     1b. Auto-generated chapter contents + sidebar knowledge search
     ============================================================ */
  (function initTocAndSearch() {
    const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const sections = $$('section.module');
    const index = [];
    sections.forEach(sec => {
      const mod = sec.id;
      const mnum = sec.querySelector('.mnum') ? sec.querySelector('.mnum').textContent.trim() : mod.toUpperCase();
      const h2 = sec.querySelector('.module-head h2');
      const modTitle = h2 ? h2.textContent.trim() : mod;
      const nodes = Array.from(new Set(Array.from(sec.querySelectorAll(':scope > .card > h3, :scope > .card.deep > h4, :scope > .widget > .widget-head > h3'))));
      const items = [];
      nodes.forEach((h, i) => {
        if (!h.id) h.id = 'toc-' + mod + '-' + (i + 1);
        const label = h.textContent.replace(/^📖\s*/, '').replace(/\s+/g, ' ').trim();
        if (!label) return;
        items.push({ id: h.id, label, tag: h.tagName });
        index.push({ id: h.id, label, mnum, modTitle, mod });
      });
      // Extra searchable headings (h4 inside cards and widgets) that are not listed in the TOC
      const nodeSet = new Set(nodes);
      Array.from(sec.querySelectorAll(':scope > .card h4, :scope > .widget h4')).forEach((h, i) => {
        if (nodeSet.has(h) || h.closest('details')) return;
        if (!h.id) h.id = 'toc-' + mod + '-x' + (i + 1);
        const label = h.textContent.replace(/\s+/g, ' ').trim();
        if (label) index.push({ id: h.id, label, mnum, modTitle, mod });
      });
      if (items.length >= 2) {
        const det = document.createElement('details');
        det.className = 'chapter-toc';
        det.innerHTML = '<summary>Chapter contents <span>' + items.length + ' sections · Click to jump</span></summary><ol>' + items.map(it => '<li class="' + (it.tag === 'H4' ? 'sub' : '') + '"><a href="#' + it.id + '">' + esc(it.label) + '</a></li>').join('') + '</ol>';
        const goals = sec.querySelector('.goals');
        if (goals) goals.insertAdjacentElement('afterend', det);
      }
    });

    // Full-text index: paragraphs, list items, table cells and callout boxes
    sections.forEach(sec => {
      const mod = sec.id;
      const mnum = sec.querySelector('.mnum') ? sec.querySelector('.mnum').textContent.trim() : mod.toUpperCase();
      const h2 = sec.querySelector('.module-head h2');
      const modTitle = h2 ? h2.textContent.trim() : mod;
      let n = 0;
      const blocks = sec.querySelectorAll(':scope > .card p, :scope > .card li, :scope > .card td, :scope > .card th, :scope > .card > .callout, :scope > .widget > .widget-body > .pipe-note');
      blocks.forEach(el => {
        if (el.tagName !== 'P' && el.querySelector('p, li, td, th')) return;
        let raw = el.textContent;
        if (el.querySelector('br')) { const c = el.cloneNode(true); c.querySelectorAll('br').forEach(br => br.replaceWith(' ')); raw = c.textContent; }
        const text = raw.replace(/\s+/g, ' ').trim();
        if (text.length < 6) return;
        if (!el.id) el.id = 'sr-' + mod + '-' + (++n);
        index.push({ id: el.id, label: text, mnum: mnum, modTitle: modTitle, mod: mod, body: true });
      });
    });

    const input = id('search-input'), box = id('search-results');
    if (!input || !box) return;
    function close() { box.hidden = true; }
    function render(q) {
      const query = q.trim().toLowerCase();
      if (query.length < 2) { close(); return; }
      const terms = query.split(/\s+/).filter(Boolean);
      const scored = [];
      index.forEach((it, gi) => {
        const labelLower = it.label.toLowerCase();
        const hay = labelLower + ' ' + it.modTitle.toLowerCase();
        if (!terms.every(t => hay.indexOf(t) !== -1)) return;
        let score = it.body ? -1 : 0;
        if (labelLower.indexOf(query) === 0) score += it.body ? 1 : 3;
        if (labelLower.indexOf(query) !== -1) score += it.body ? 1 : 2;
        if (it.body) score -= Math.min(1, it.label.length / 600);
        scored.push({ it: it, score: score, gi: gi });
      });
      scored.sort((a, b) => b.score - a.score || a.gi - b.gi);
      if (!scored.length) {
        box.innerHTML = '<div class="sr-empty">Nothing found for “' + esc(q) + '”.<br>Try keywords such as eCPM, ttclid, CTIT, GIVT, ROAS, consent, or event.</div>';
        box.hidden = false; return;
      }
      box.innerHTML = '<div class="sr-head">' + scored.length + ' results · click to jump</div>' + scored.slice(0, 9).map(s => {
        let text = s.it.label;
        if (s.it.body && text.length > 112) {
          const at = Math.max(0, text.toLowerCase().indexOf(terms[0]));
          const start = Math.max(0, at - 34);
          text = (start > 0 ? '…' : '') + text.slice(start, start + 106) + (start + 106 < s.it.label.length ? '…' : '');
        }
        return '<button type="button" class="sr-item" data-target="' + s.it.id + '"><small>' + esc(s.it.mnum) + ' · ' + esc(s.it.modTitle) + (s.it.body ? ' · text' : '') + '</small>' + esc(text) + '</button>';
      }).join('');
      box.hidden = false;
    }
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('focus', () => { if (input.value.trim().length >= 2) render(input.value); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; close(); input.blur(); } });
    box.addEventListener('mousedown', (e) => {
      const b = e.target.closest('.sr-item'); if (!b) return;
      e.preventDefault();
      const target = b.dataset.target;
      close(); input.value = '';
      const t = document.getElementById(target);
      if (t) {
        const det = t.closest('details');
        if (det && !det.open) det.open = true;
        if (history.replaceState) history.replaceState(null, '', '#' + target);
        t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.side-search')) close(); });
  })();

  /* ============================================================
     M06 ROAS breakdown lab
     ============================================================ */
  (function initRoasLab() {
    const root = id('roas-lab'); if (!root) return;
    const defaults = { ctr: 2, cvr: 3.8, aov: 60, cpm: 12, margin: 40 };
    let roasRaf = 0, shownRoas = 0;
    function read() {
      return { ctr: +id('roas-ctr').value, cvr: +id('roas-cvr').value, aov: +id('roas-aov').value, cpm: +id('roas-cpm').value, margin: +id('roas-margin').value };
    }
    const fmtY = (x) => (x < 0 ? '−' : '') + '¥' + Math.abs(Math.round(x)).toLocaleString('en-US');
    function render(animate) {
      const d = read();
      id('roas-ctr-out').textContent = d.ctr.toFixed(2) + '%';
      id('roas-cvr-out').textContent = d.cvr.toFixed(1) + '%';
      id('roas-aov-out').textContent = '¥' + d.aov;
      id('roas-cpm-out').textContent = '¥' + d.cpm;
      id('roas-margin-out').textContent = d.margin + '%';
      const roas = 1000 * (d.ctr / 100) * (d.cvr / 100) * d.aov / d.cpm;
      const be = 100 / d.margin;
      const cpc = d.cpm / (1000 * d.ctr / 100);
      const cpa = d.cpm / (1000 * d.ctr / 100 * d.cvr / 100);
      const rev = roas * 1000, gp = rev * d.margin / 100, profit = gp - 1000;
      id('roas-break').textContent = be.toFixed(2);
      id('roas-margin-note').textContent = 'Gross margin ' + d.margin + '% → 1 ÷ gross margin';
      id('roas-cpa').textContent = '¥' + cpa.toFixed(2);
      id('roas-cpc').textContent = 'CPA / CPC: CPC ¥' + cpc.toFixed(2);
      id('roas-delta').textContent = 'Per ¥1,000 of spend → attributed revenue ¥' + Math.round(rev).toLocaleString('en-US');
      id('rp-rev').textContent = fmtY(rev);
      id('rp-gp').textContent = fmtY(gp);
      id('rp-spend').textContent = '−¥1,000';
      const profEl = id('rp-profit');
      profEl.textContent = (profit >= 0 ? '+' : '−') + '¥' + Math.abs(Math.round(profit)).toLocaleString('en-US');
      profEl.classList.toggle('neg', profit < 0);
      const good = roas >= be;
      const fill = id('roas-fill'); fill.classList.toggle('bad', !good);
      const vd = id('roas-verdict'); vd.className = 'roas-verdict ' + (good ? 'good' : 'bad');
      vd.innerHTML = good
        ? '✅ ROAS <b>' + roas.toFixed(2) + '</b> is above the break-even line of <b>' + be.toFixed(2) + '</b>: every ¥1,000 of ad spend brings ¥' + Math.round(rev).toLocaleString('en-US') + ' in attributed revenue and ' + fmtY(gp) + ' in gross profit; after subtracting ad spend, contribution margin is <b>+' + Math.round(profit).toLocaleString('en-US') + '</b>. This still excludes shipping, returns, payment fees, and so on.'
        : '⚠️ ROAS <b>' + roas.toFixed(2) + '</b> is below the break-even line of <b>' + be.toFixed(2) + '</b>: every ¥1,000 of ad spend brings only ' + fmtY(gp) + ' in gross profit, leaving a loss of <b>' + fmtY(Math.abs(profit)) + '</b> after ad spend (before shipping, returns, etc.). Either raise ROAS or raise gross margin.';
      const scaleMax = Math.max(8, Math.ceil(Math.max(roas, be) * 1.15));
      const pct = (x) => Math.max(0, Math.min(100, x / scaleMax * 100));
      const fillW = pct(roas) + '%';
      fill.style.width = animate ? '0%' : fillW;
      id('roas-breakmark').style.left = pct(be) + '%';
      id('rm-scale').innerHTML = [0, .25, .5, .75, 1].map((k, i) => '<span>' + (i === 4 ? '≥' : '') + (scaleMax * k).toFixed(scaleMax <= 10 ? 1 : 0) + '</span>').join('');
      if (roasRaf) cancelAnimationFrame(roasRaf);
      const main = id('roas-main');
      if (!animate) { main.textContent = roas.toFixed(2); shownRoas = roas; fill.style.width = fillW; return; }
      const topEl = root.querySelector('.roas-top');
      topEl.classList.remove('flash'); void topEl.offsetWidth; topEl.classList.add('flash');
      const from = shownRoas, to = roas, t0 = performance.now(), dur = 520;
      requestAnimationFrame(() => { fill.style.width = fillW; });
      (function tick(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        main.textContent = (from + (to - from) * e).toFixed(2);
        shownRoas = from + (to - from) * e;
        if (k < 1) roasRaf = requestAnimationFrame(tick); else { roasRaf = 0; shownRoas = to; main.textContent = to.toFixed(2); }
      })(performance.now());
    }
    ['ctr', 'cvr', 'aov', 'cpm', 'margin'].forEach(k => id('roas-' + k).addEventListener('input', () => render(false)));
    const cfg = { ctr: { min: .2, max: 5, step: .05 }, cvr: { min: .5, max: 10, step: .1 }, aov: { min: 20, max: 200, step: 5 }, cpm: { min: 5, max: 60, step: 1 } };
    $$('.roas-levers button[data-lever]', root).forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.lever, el = id('roas-' + k), c = cfg[k];
      let v = +el.value * (k === 'cpm' ? 0.9 : 1.1);
      v = Math.round(v / c.step) * c.step;
      el.value = String(Math.max(c.min, Math.min(c.max, +v.toFixed(2))));
      render(true);
    }));
    id('roas-reset').addEventListener('click', () => {
      Object.keys(defaults).forEach(k => { id('roas-' + k).value = defaults[k]; });
      shownRoas = 0; render(true);
    });
    shownRoas = 0; render(true);
  })();

  /* ============================================================
     Appendix A · Sample Size and Power Lab
     ============================================================ */
  (function initSampleSizeLab() {
    const root = id('sslab'); if (!root) return;
    const ZA = { '0.10': 1.6448536, '0.05': 1.959964, '0.01': 2.5758293 };
    const ZB = { '0.80': 0.8416212, '0.90': 1.2815516 };
    let alpha = 0.05, power = 0.80;
    let rafN = 0, shownN = 0;
    const fmtInt = (v) => Math.round(v).toLocaleString('en-US');
    function read() { return { p1: +id('ss-p1').value, mde: +id('ss-mde').value, daily: +id('ss-daily').value }; }

    function draw(zc, mu, animate) {
      const svg = id('ss-svg');
      const W = 660, left = 26, right = 640, xmin = -3.6, xmax = Math.max(6.2, mu + 3.3);
      const baseY = 190, topY = 34, peak = 0.39894228;
      const X = (z) => left + (z - xmin) / (xmax - xmin) * (right - left);
      const pdf = (z, m) => Math.exp(-0.5 * (z - m) * (z - m)) / Math.sqrt(2 * Math.PI);
      const Y = (v) => baseY - (v / peak) * (baseY - topY);
      function curve(m) {
        let d = ''; const N = 150;
        for (let i = 0; i <= N; i++) { const z = xmin + (xmax - xmin) * i / N; d += (i ? ' L ' : 'M ') + X(z).toFixed(1) + ' ' + Y(pdf(z, m)).toFixed(1); }
        return d;
      }
      function area(m, a, b) {
        let d = 'M ' + X(a).toFixed(1) + ' ' + baseY + ' L ' + X(a).toFixed(1) + ' ' + Y(pdf(a, m)).toFixed(1);
        const N = 80;
        for (let i = 1; i <= N; i++) { const z = a + (b - a) * i / N; d += ' L ' + X(z).toFixed(1) + ' ' + Y(pdf(z, m)).toFixed(1); }
        return d + ' L ' + X(b).toFixed(1) + ' ' + baseY + ' Z';
      }
      const xc = X(zc), x0 = X(0), xm = X(mu);
      const rightA = area(0, zc, xmax), leftA = area(0, xmin, -zc), powerR = area(mu, zc, xmax);
      const drawCls = animate ? ' draw' : '';
      svg.innerHTML =
        '<path class="ss-area-a" d="' + rightA + '"></path>' +
        '<path class="ss-area-a" d="' + leftA + '"></path>' +
        '<path class="ss-area-p" d="' + powerR + '"></path>' +
        '<path class="ss-curve h0' + drawCls + '" pathLength="1" d="' + curve(0) + '"></path>' +
        '<path class="ss-curve h1' + drawCls + '" pathLength="1" d="' + curve(mu) + '"></path>' +
        '<line class="ss-axis" x1="' + left + '" y1="' + baseY + '" x2="' + right + '" y2="' + baseY + '"></line>' +
        '<line class="ss-crit" x1="' + xc.toFixed(1) + '" y1="' + (topY - 14) + '" x2="' + xc.toFixed(1) + '" y2="' + baseY + '"></line>' +
        '<text class="ss-tag h0" x="' + x0.toFixed(1) + '" y="' + (Y(peak) - 10) + '" text-anchor="middle">H₀</text>' +
        '<text class="ss-tag h1" x="' + xm.toFixed(1) + '" y="' + (Y(peak) - 10) + '" text-anchor="middle">H₁</text>' +
        '<text class="ss-lbl-a" x="' + (right - 6) + '" y="' + (baseY - 7) + '" text-anchor="end">α/2</text>' +
        '<text class="ss-lbl-p" x="' + xm.toFixed(1) + '" y="' + (baseY - 22) + '" text-anchor="middle">Power 1−β</text>' +
        '<text class="ss-txt" x="' + x0.toFixed(1) + '" y="' + (baseY + 20) + '" text-anchor="middle">0</text>' +
        '<text class="ss-txt" x="' + (xc + 6).toFixed(1) + '" y="' + (baseY + 20) + '">Critical value z=' + zc.toFixed(2) + '</text>' +
        '<text class="ss-txt" x="' + (right - 2) + '" y="' + (topY - 14) + '" text-anchor="end">Right-tail α/2 region → reject H₀</text>';
    }

    function render(animate) {
      const d = read();
      const p1 = d.p1 / 100, rel = d.mde / 100, p2 = p1 * (1 + rel), pbar = (p1 + p2) / 2;
      const za = ZA[alpha.toFixed(2)], zb = ZB[power.toFixed(2)];
      const n = Math.ceil(Math.pow(za * Math.sqrt(2 * pbar * (1 - pbar)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)), 2) / Math.pow(p2 - p1, 2));
      const total = 2 * n, days = Math.ceil(n / d.daily);
      id('ss-p1-out').textContent = d.p1.toFixed(1) + '%';
      id('ss-mde-out').textContent = d.mde + '%';
      id('ss-daily-out').textContent = fmtInt(d.daily);
      const elN = id('ss-n'), elT = id('ss-total'), elD = id('ss-days');
      if (rafN) cancelAnimationFrame(rafN); rafN = 0;
      if (animate && shownN > 0) {
        const from = shownN, to = n, t0 = performance.now(), dur = 560;
        (function tick(now) {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), cur = from + (to - from) * e;
          elN.textContent = fmtInt(cur); elT.textContent = fmtInt(cur * 2); elD.textContent = fmtInt(Math.ceil(cur / d.daily));
          if (k < 1) rafN = requestAnimationFrame(tick); else { rafN = 0; shownN = n; elN.textContent = fmtInt(n); elT.textContent = fmtInt(total); elD.textContent = fmtInt(days); }
        })(performance.now());
      } else {
        shownN = n; elN.textContent = fmtInt(n); elT.textContent = fmtInt(total); elD.textContent = fmtInt(days);
      }
      draw(za, za + zb, animate);
      id('ss-note').innerHTML = 'Baseline conversion rate <b>' + (p1 * 100).toFixed(1) + '%</b> → test group <b>' + (p2 * 100).toFixed(2) + '%</b> (relative lift ' + d.mde + '%); α=' + alpha.toFixed(2) + ' (two-sided), power ' + Math.round(power * 100) + '%. Each group needs <b>' + fmtInt(n) + '</b> people, <b>' + fmtInt(total) + '</b> in total; at ' + fmtInt(d.daily) + ' people per group per day, at least <b>' + fmtInt(days) + '</b> days (we recommend covering a full week). Halve the MDE and the sample size grows about 4×.';
    }

    ['ss-p1', 'ss-mde', 'ss-daily'].forEach(k => id(k).addEventListener('input', () => render(false)));
    $$('#ss-alpha button').forEach(b => b.addEventListener('click', () => {
      alpha = +b.dataset.alpha;
      $$('#ss-alpha button').forEach(x => x.classList.toggle('active', x === b));
      render(true);
    }));
    $$('#ss-power button').forEach(b => b.addEventListener('click', () => {
      power = +b.dataset.power;
      $$('#ss-power button').forEach(x => x.classList.toggle('active', x === b));
      render(true);
    }));
    id('ss-run').addEventListener('click', () => { shownN = 0; render(true); });
    id('ss-reset').addEventListener('click', () => {
      id('ss-p1').value = '4'; id('ss-mde').value = '10'; id('ss-daily').value = '5000';
      alpha = 0.05; power = 0.80;
      $$('#ss-alpha button').forEach(x => x.classList.toggle('active', x.dataset.alpha === '0.05'));
      $$('#ss-power button').forEach(x => x.classList.toggle('active', x.dataset.power === '0.80'));
      shownN = 0; render(true);
    });
    render(false);
    // expose for deterministic demo re-render
    root._render = render;
  })();

  /* ============================================================
     Appendix B · OpenRTB auction lab
     ============================================================ */
  (function initRtbLab() {
    const root = id('rtb-lab'); if (!root) return;
    const XMAX = 230;
    const DSP = [{ k: 'a', name: 'DSP A' }, { k: 'b', name: 'DSP B' }, { k: 'c', name: 'DSP C' }];
    let at = 1, raf = 0, timers = [];
    function clearRun() { timers.forEach(t => clearTimeout(t)); timers = []; if (raf) cancelAnimationFrame(raf); raf = 0; }
    function params() {
      const o = { tmax: +id('rtb-tmax').value, floor: +id('rtb-floor').value, at: at, dsp: [] };
      DSP.forEach(d => o.dsp.push({ k: d.k, name: d.name, bid: +id('rtb-' + d.k + '-bid').value, lat: +id('rtb-' + d.k + '-lat').value }));
      return o;
    }
    function compute(o) {
      const valid = [], timedOut = [], below = [];
      o.dsp.forEach(d => {
        if (d.lat > o.tmax) timedOut.push(d);
        else if (d.bid < o.floor) below.push(d);
        else valid.push(d);
      });
      valid.sort((x, y) => y.bid - x.bid || x.lat - y.lat);
      const winner = valid[0] || null;
      const clear = winner ? (o.at === 1 ? winner.bid : (valid[1] ? Math.max(o.floor, valid[1].bid) : o.floor)) : null;
      return { valid: valid, timedOut: timedOut, below: below, winner: winner, clear: clear, losers: winner ? valid.slice(1) : [] };
    }
    function readout(o) {
      id('rtb-tmax-out').textContent = o.tmax + 'ms';
      id('rtb-tmax-tag').textContent = o.tmax + 'ms';
      id('rtb-floor-out').textContent = '¥' + o.floor;
      o.dsp.forEach(d => {
        id('rtb-' + d.k + '-bid-out').textContent = '¥' + d.bid;
        id('rtb-' + d.k + '-lat-out').textContent = d.lat + 'ms';
      });
    }
    function resetVisual(o) {
      clearRun();
      o.dsp.forEach(d => {
        id('rtb-dot-' + d.k).style.left = '0%';
        id('rtb-label-' + d.k).textContent = 'Waiting';
        root.querySelector('.rtb-lane[data-dsp="' + d.k + '"]').dataset.state = 'waiting';
      });
      root.querySelectorAll('.rtb-fnode').forEach(n => n.classList.remove('on'));
      id('rtb-clock').textContent = 't = 0 ms';
      id('rtb-timeline').style.setProperty('--dl', (o.tmax / XMAX * 100).toFixed(2) + '%');
      const res = id('rtb-result'); res.className = 'rtb-result idle';
      res.textContent = 'Adjust the parameters, then click “Run auction” to see which DSP wins this impression.';
    }
    function renderIdle() { const o = params(); readout(o); resetVisual(o); }
    function noticeText(o, r) {
      const lines = [];
      r.valid.forEach(d => lines.push(d.name + ' bid ¥' + d.bid + ', arrived at ' + d.lat + 'ms, valid'));
      r.below.forEach(d => lines.push(d.name + ' bid ¥' + d.bid + ', below the floor of ¥' + o.floor + ', filtered out'));
      r.timedOut.forEach(d => lines.push(d.name + ' bid ¥' + d.bid + ', but ' + d.lat + 'ms > tmax ' + o.tmax + 'ms, timed out and treated as no bid'));
      return lines;
    }
    function showResult(o, r) {
      const res = id('rtb-result');
      if (!r.winner) {
        res.className = 'rtb-result nobid';
        res.innerHTML = '<div class="rtb-res-head"><span class="rtb-badge no">No-bid</span><b>No valid bids — this impression goes unsold</b></div>' +
          '<p>' + noticeText(o, r).join('; ') + '. The exchange returns an empty response to the publisher (commonly HTTP 204 No Content); the slot may be filled by direct-sold or other demand.</p>';
        return;
      }
      const w = r.winner;
      let rule;
      if (o.at === 1) {
        rule = 'First-price: the winner pays its own bid of ¥' + r.clear + '. Bid too high and you overpay; bid too low and you lose — you need bid shading and win-rate data.';
      } else if (r.valid.length > 1) {
        rule = 'Second-price: the winner pays max(second-highest bid ¥' + r.valid[1].bid + ', floor ¥' + o.floor + ') = ¥' + r.clear + '.';
      } else {
        rule = 'Second-price: there is only 1 valid bid, so the winner pays the floor of ¥' + r.clear + '.';
      }
      res.className = 'rtb-result win';
      res.innerHTML = '<div class="rtb-res-head"><span class="rtb-badge win">Won</span><b>' + w.name + ' wins this impression</b><span class="rtb-tag">' + (o.at === 1 ? 'First-price at=1' : 'Second-price at=2') + '</span></div>' +
        '<div class="rtb-res-nums"><div><span>Clearing price (CPM)</span><b>¥' + r.clear + '</b></div><div><span>' + (o.at === 1 ? 'Pay = own bid' : 'Pay = max(second-highest bid, floor)') + '</span><em>' + rule + '</em></div></div>' +
        '<p>' + noticeText(o, r).join('; ') + '.</p>' +
        '<p class="rtb-res-next">Next: the exchange fires a Win notice (nurl) to ' + w.name + ' and sends a Loss notice (lurl, if configured) to losing bidders; once the billing beacon burl fires, the impression enters reconciliation.</p>';
    }
    function runAuction() {
      const o = params();
      readout(o);
      resetVisual(o);
      const r = compute(o);
      const res = id('rtb-result');
      res.className = 'rtb-result running';
      res.textContent = 'Auction in progress: DSPs return their bids in parallel within tmax...';
      root.querySelector('.rtb-fnode[data-step="0"]').classList.add('on');
      o.dsp.forEach(d => { id('rtb-label-' + d.k).textContent = 'Request sent'; });
      const DUR = 2100, t0 = performance.now();
      function frame(now) {
        const p = Math.min(1, (now - t0) / DUR);
        const simT = p * o.tmax;
        id('rtb-clock').textContent = 't = ' + Math.round(simT) + ' ms';
        o.dsp.forEach(d => {
          const lane = root.querySelector('.rtb-lane[data-dsp="' + d.k + '"]');
          const pos = Math.min(simT, d.lat, o.tmax);
          id('rtb-dot-' + d.k).style.left = (pos / XMAX * 100).toFixed(2) + '%';
          if (simT >= d.lat && d.lat <= o.tmax) {
            if (d.bid < o.floor) {
              if (lane.dataset.state !== 'below') { lane.dataset.state = 'below'; id('rtb-label-' + d.k).textContent = 'Below floor'; }
            } else if (lane.dataset.state === 'waiting') {
              lane.dataset.state = 'bid';
              id('rtb-label-' + d.k).textContent = '¥' + d.bid + ' · ' + d.lat + 'ms';
            }
          }
        });
        if (p < 1) { raf = requestAnimationFrame(frame); return; }
        raf = 0;
        o.dsp.forEach(d => {
          if (d.lat > o.tmax) {
            const lane = root.querySelector('.rtb-lane[data-dsp="' + d.k + '"]');
            lane.dataset.state = 'timeout';
            id('rtb-label-' + d.k).textContent = 'Timeout · no bid';
          }
        });
        if (r.winner) {
          const wl = root.querySelector('.rtb-lane[data-dsp="' + r.winner.k + '"]');
          wl.dataset.state = 'won';
          id('rtb-label-' + r.winner.k).textContent = '🏆 Winner';
          r.losers.forEach(d => {
            const ll = root.querySelector('.rtb-lane[data-dsp="' + d.k + '"]');
            ll.dataset.state = 'lost';
            id('rtb-label-' + d.k).textContent = 'Lost';
          });
        }
        root.querySelector('.rtb-fnode[data-step="1"]').classList.add('on');
        showResult(o, r);
        timers.push(setTimeout(() => { root.querySelector('.rtb-fnode[data-step="2"]').classList.add('on'); }, 240));
        timers.push(setTimeout(() => { root.querySelector('.rtb-fnode[data-step="3"]').classList.add('on'); }, 520));
      }
      raf = requestAnimationFrame(frame);
    }
    ['rtb-tmax', 'rtb-floor'].forEach(k => id(k).addEventListener('input', renderIdle));
    DSP.forEach(d => ['bid', 'lat'].forEach(s => id('rtb-' + d.k + '-' + s).addEventListener('input', renderIdle)));
    $$('#rtb-at button').forEach(b => b.addEventListener('click', () => {
      at = +b.dataset.at;
      $$('#rtb-at button').forEach(x => x.classList.toggle('active', x === b));
      renderIdle();
    }));
    id('rtb-run').addEventListener('click', runAuction);
    id('rtb-reset').addEventListener('click', () => {
      id('rtb-a-bid').value = 18; id('rtb-a-lat').value = 45;
      id('rtb-b-bid').value = 22; id('rtb-b-lat').value = 60;
      id('rtb-c-bid').value = 30; id('rtb-c-lat').value = 130;
      id('rtb-tmax').value = 120; id('rtb-floor').value = 15;
      at = 1;
      $$('#rtb-at button').forEach(x => x.classList.toggle('active', x.dataset.at === '1'));
      renderIdle();
    });
    renderIdle();
  })();
  /* ============================================================
     Appendix C · Traffic Integrity Desk (IVT Triage Lab)
     ============================================================ */
  (function initIvtLab() {
    const root = id('ivt-lab'); if (!root) return;
    const DATA = {
      normal: {
        desc: 'A residential broadband user who looks like an ordinary mobile click and install.',
        metrics: [['Source', 'Residential broadband'], ['CTR', '2.0%'], ['Viewability', '68%'], ['Median CTIT', '18 min']],
        risk: 8, level: 'low',
        verdict: 'Low risk · Normal traffic',
        advice: 'Bill normally; routine spot checks are enough. Low risk is not zero risk, so keep monitoring for anomalous batches.',
        signals: [
          ['ok', 'Source & IP / ASN', 'Residential broadband ASN; no hits in IP risk databases; geography and time zone match.'],
          ['ok', 'Device & UA fingerprint', 'UA, device model, and historical behavior are consistent; no large group of devices shares the same fingerprint.'],
          ['ok', 'Impressions & viewability', 'Viewability 68%; impressions are smoothly distributed over time, in line with the placement baseline.'],
          ['ok', 'Click behavior', 'CTR 2.0%; average post-click dwell time 42 seconds, with micro-behaviors such as scrolling and add-to-cart.'],
          ['ok', 'Install & CTIT', 'Median CTIT about 18 minutes; D7 retention 32%; distribution is normal.'],
          ['ok', 'Attribution chain & authorization', 'Comes through an authorized ads.txt path; postback signature is valid, with no duplicate events.']
        ]
      },
      bot: {
        desc: 'Bulk requests from cloud hosts: impression and click volumes are high, but there is almost no real user behavior.',
        metrics: [['Source', 'Cloud IDC / proxy'], ['CTR', '15.0%'], ['Viewability', '2%'], ['Median CTIT', '— (zero installs)']],
        risk: 94, level: 'high',
        verdict: 'High risk · General invalid traffic (GIVT)',
        advice: 'Block the ASN / proxy range at pre-bid and enable general IVT filtering; invalid impressions are not billed.',
        signals: [
          ['bad', 'Source & IP / ASN', 'Data-center / cloud-service ASN; the IP is not in a residential or mobile network.'],
          ['bad', 'Device & UA fingerprint', 'Anomalous UA and device fingerprint: headless traits, outdated OS version, fixed resolution.'],
          ['bad', 'Impressions & viewability', 'Viewability 2%; impressions arrive in batches within seconds, inconsistent with normal reading patterns.'],
          ['bad', 'Click behavior', 'CTR 15.0%; post-click dwell time 0.2 seconds, with no scroll or input events.'],
          ['bad', 'Install & CTIT', 'Zero installs, with no genuine downstream behavior or retention.'],
          ['warn', 'Attribution chain & authorization', 'Even a valid postback signature only establishes the source; it cannot prove a human was behind the click—keep the two questions separate.']
        ]
      },
      farm: {
        desc: 'Residential proxies plus a device farm: the clicks and installs “really happen,” but the people clicking are not real users.',
        metrics: [['Source', 'Residential proxy / device farm'], ['CTR', '8.0%'], ['Viewability', '31%'], ['Median CTIT', '38 s']],
        risk: 88, level: 'high',
        verdict: 'High risk · Sophisticated invalid traffic (SIVT)',
        advice: 'Pause the channel and freeze raw logs; use device-fingerprint, CTIT, and retention evidence to deduct per contract, and escalate to manual review.',
        signals: [
          ['warn', 'Source & IP / ASN', 'Residential proxies and heavy reuse of device IDs; IPs are dispersed, but device fingerprints repeat at scale.'],
          ['bad', 'Device & UA fingerprint', 'Many device fingerprints are unusually similar; matches emulator / automation-framework signatures.'],
          ['warn', 'Impressions & viewability', 'Viewability 31%, below the roughly 60% baseline for comparable placements.'],
          ['bad', 'Click behavior', 'CTR 8.0%; average dwell time 1.1 seconds; click cadence is highly regular.'],
          ['bad', 'Install & CTIT', 'Installs cluster 30–45 seconds after the click; median CTIT is 38 seconds and D7 retention is only 1%.'],
          ['warn', 'Attribution chain & authorization', 'Signature and authorization chain are valid—fake traffic can also use legitimate SDK callbacks; a signature does not prove a human.']
        ]
      },
      stack: {
        desc: 'Impression volume looks healthy and CTR looks “normal,” but the vast majority of ads were never actually seen.',
        metrics: [['Source', 'Unauthorized resale path'], ['CTR', '0.5%'], ['Viewability', '4%'], ['Median CTIT', '— (very few clicks)']],
        risk: 82, level: 'high',
        verdict: 'High risk · Impression fraud (SIVT)',
        advice: 'Take down the suspicious placements and resale paths; require viewability verification and an ads.txt / schain audit, and claim credits for invalid impressions.',
        signals: [
          ['warn', 'Source & IP / ASN', 'The supply path is not on the authorized ads.txt list; multiple resale hops make the chain opaque.'],
          ['warn', 'Device & UA fingerprint', 'The UA looks normal, but the same device reports impressions on multiple placements concurrently within a short period.'],
          ['bad', 'Impressions & viewability', "9,000 impressions with 4% viewability; most never actually made it into the user's viewport."],
          ['ok', 'Click behavior', 'CTR 0.5% looks normal—but a low click rate is no guarantee that traffic is “clean.”'],
          ['bad', 'Install & CTIT', 'Click-to-install 2%; the clicker profile differs sharply from the audience that saw the impressions.'],
          ['bad', 'Attribution chain & authorization', 'The reseller schain is incomplete, so the authorization link between placement and domain cannot be verified.']
        ]
      }
    };
    const STATE_LABEL = { ok: 'Normal', warn: 'Suspicious', bad: 'Anomalous', pending: 'Pending' };
    let cur = 'normal', timers = [], raf = 0;
    function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; if (raf) cancelAnimationFrame(raf); raf = 0; }
    function renderProfile() {
      clearTimers();
      const p = DATA[cur];
      $$('#ivt-scenarios button').forEach(b => b.classList.toggle('active', b.dataset.ivt === cur));
      id('ivt-metrics').innerHTML = p.metrics.map(m => '<div class="ivt-m"><span>' + m[0] + '</span><b>' + m[1] + '</b></div>').join('');
      id('ivt-desc').textContent = p.desc;
      id('ivt-signals').innerHTML = p.signals.map((s, i) =>
        '<div class="ivt-sig pending" data-i="' + i + '"><span class="ivt-num">' + (i + 1) + '</span><div class="ivt-sig-body"><b>' + s[1] + '</b><p>' + s[2] + '</p></div><span class="ivt-badge pending">Pending</span></div>'
      ).join('');
      id('ivt-out').className = 'ivt-out';
      const score = id('ivt-score'); score.textContent = '—'; score.className = '';
      const fill = id('ivt-fill'); fill.style.width = '0%'; fill.className = 'ivt-fill';
      const vd = id('ivt-verdict'); vd.className = 'ivt-verdict'; vd.textContent = 'Choose a sample and click “Start scan” to inspect the six signal layers one by one.';
    }
    function revealVerdict(p) {
      const fill = id('ivt-fill'), score = id('ivt-score');
      fill.className = 'ivt-fill ' + p.level;
      id('ivt-out').className = 'ivt-out ' + p.level;
      requestAnimationFrame(() => { fill.style.width = p.risk + '%'; });
      const vd = id('ivt-verdict'); vd.className = 'ivt-verdict ' + p.level;
      vd.innerHTML = '<div class="ivt-vhead"><span class="ivt-vbadge ' + p.level + '">' + p.verdict + '</span><b>' + p.advice + '</b></div>';
      score.className = p.level;
      const to = p.risk, t0 = performance.now(), dur = 650;
      (function tick(now) {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        score.textContent = String(Math.round(to * e));
        if (k < 1) raf = requestAnimationFrame(tick); else { raf = 0; score.textContent = String(to); }
      })(performance.now());
    }
    function scan() {
      const p = DATA[cur];
      clearTimers();
      const rows = Array.from(root.querySelectorAll('.ivt-sig'));
      rows.forEach(r => { r.className = 'ivt-sig pending'; const b = r.querySelector('.ivt-badge'); b.className = 'ivt-badge pending'; b.textContent = 'Pending'; });
      const fill = id('ivt-fill'); fill.style.width = '0%'; fill.className = 'ivt-fill';
      const score = id('ivt-score'); score.textContent = '—'; score.className = '';
      const vd = id('ivt-verdict'); vd.className = 'ivt-verdict'; vd.textContent = 'Scanning… checking network, device, impression, click, install, and attribution signals layer by layer.';
      rows.forEach((r, i) => {
        timers.push(setTimeout(() => {
          const s = p.signals[i];
          r.className = 'ivt-sig on ' + s[0];
          const b = r.querySelector('.ivt-badge'); b.className = 'ivt-badge ' + s[0]; b.textContent = STATE_LABEL[s[0]];
        }, 240 + i * 360));
      });
      timers.push(setTimeout(() => revealVerdict(p), 240 + rows.length * 360 + 180));
    }
    $$('#ivt-scenarios button').forEach(b => b.addEventListener('click', () => { cur = b.dataset.ivt; renderProfile(); }));
    id('ivt-run').addEventListener('click', scan);
    id('ivt-reset').addEventListener('click', () => { cur = 'normal'; renderProfile(); });
    renderProfile();
  })();


  /* ============================================================
     Print / export to PDF: open all <details> while printing, then restore
     ============================================================ */
  (function initPrint() {
    const triggers = $$('.print-trigger');
    if (!triggers.length) return;
    function openAll() {
      $$('details').forEach(d => { if (!d.open) { d.dataset.printClosed = '1'; d.open = true; } });
    }
    function restore() {
      $$('details[data-print-closed]').forEach(d => { d.open = false; delete d.dataset.printClosed; });
    }
    triggers.forEach(b => b.addEventListener('click', () => { openAll(); window.print(); }));
    window.addEventListener('beforeprint', openAll);
    window.addEventListener('afterprint', restore);
  })();

  /* ============================================================
     Appendix D · Glossary quick reference (search + category filter)
     ============================================================ */
  (function initGlossary() {
    const root = id('glossary'); if (!root) return;
    const G = [
      ['DSP · Demand-Side Platform', 'Demand-Side Platform', 'eco', 'The buy-side platform that decides, in milliseconds, whether to bid and how much, and selects the creative, on behalf of advertisers.', '#m1', 'M01'],
      ['SSP · Supply-Side Platform', 'Supply-Side Platform', 'eco', 'The publisher-side monetization platform that connects ad inventory to multiple demand sources, runs the auction, and manages inventory.', '#m1', 'M01'],
      ['Ad Exchange', 'Ad Exchange', 'eco', 'The real-time trading venue connecting buyers and sellers, receiving BidRequests, collecting BidResponses, and picking a winner.', '#m15', 'A2'],
      ['DMP · Data Management Platform', 'Data Management Platform', 'eco', 'A platform that aggregates and manages audience data and supplies audience segments for targeting and bidding (subject to privacy and consent constraints).', '#m1', 'M01'],
      ['MMP · Mobile Measurement Partner', 'Mobile Measurement Partner', 'eco', 'A third party that attributes mobile app installs and downstream events, such as AppsFlyer, Adjust, and Singular.', '#m9', 'M09'],
      ['CMP · Consent Management Platform', 'Consent Management Platform', 'eco', 'A system that collects and manages user consent and passes consent signals to tags and third parties.', '#m10', 'M10'],
      ['OpenRTB', 'OpenRTB (IAB Tech Lab)', 'eco', 'The open real-time bidding specification maintained by IAB Tech Lab, describing an auction with BidRequest / BidResponse.', '#m15', 'A2'],
      ['Header Bidding', 'Header Bidding', 'eco', 'A publisher lets multiple demand sources bid simultaneously in the page header (client-side or S2S), rather than going through a single ad server.', '#m15', 'A2'],
      ['ads.txt / app-ads.txt', 'Authorized Digital Sellers', 'eco', 'A publicly posted list of authorized sellers on a publisher\'s domain, helping buyers identify unauthorized resale and domain spoofing.', '#m15', 'A2'],
      ['schain · SupplyChain Object', 'SupplyChain Object', 'eco', 'The OpenRTB field that describes which intermediaries a request passed through, used for supply-chain transparency and verification.', '#m15', 'A2'],

      ['CPM · Cost Per Mille', 'Cost Per Mille', 'bid', 'The ad cost per 1,000 impressions; also the pricing unit for price / bidfloor in OpenRTB.', '#m5', 'M05'],
      ['CPC · Cost Per Click', 'Cost Per Click', 'bid', 'The cost per click; CPC = spend ÷ clicks = CPM ÷ (1000 × CTR).', '#m6', 'M06'],
      ['CPA · Cost Per Acquisition / Action', 'Cost Per Acquisition / Action', 'bid', 'The cost per target conversion; CPA = spend ÷ conversions = CPM ÷ (1000 × CTR × CVR).', '#m6', 'M06'],
      ['oCPM · Optimized CPM', 'Optimized CPM', 'bid', 'Bidding on an “optimized CPM” basis: bid to the conversion goal and pay per impression; eCPM = bid × pCTR × pCVR × 1000.', '#m5', 'M05'],
      ['eCPM · Effective CPM', 'Effective CPM', 'bid', 'In this course, the “expected value per thousand impressions” used for ranking and bidding, derived from the bid and predicted click / conversion rates; it is not the amount actually billed. In publisher-side reports, eCPM instead means revenue ÷ impressions × 1000, calculated after the fact.', '#m5', 'M05'],
      ['bidfloor · Bid Floor', 'Bid Floor', 'bid', 'The lowest CPM the seller will accept; bids below the floor usually do not clear.', '#m15', 'A2'],
      ['tmax · Maximum Auction Time', 'Maximum Auction Time', 'bid', 'The millisecond limit for an auction in an OpenRTB request; responses arriving after tmax are treated as no-bid.', '#m15', 'A2'],
      ['First-Price Auction', 'First-Price Auction', 'bid', 'The winner pays its own bid; DSPs use bid shading to balance win rate against the cost of winning.', '#m15', 'A2'],
      ['Second-Price Auction', 'Second-Price Auction', 'bid', 'The winner pays the greater of the second-highest valid bid and the reserve price; the exact clearing method varies by exchange.', '#m15', 'A2'],
      ['Bid Shading', 'Bid Shading', 'bid', 'A DSP estimates the competitive price and shades its bid down to reduce the winner\'s curse and overpayment in first-price auctions.', '#m15', 'A2'],

      ['CTR · Click-Through Rate', 'Click-Through Rate', 'met', 'Clicks ÷ impressions; measures how well the creative and placement attract clicks.', '#m6', 'M06'],
      ['CVR · Conversion Rate', 'Conversion Rate', 'met', 'Conversions ÷ clicks; measures how well the landing page, price, and audience match convert clicks.', '#m6', 'M06'],
      ['AOV · Average Order Value', 'Average Order Value', 'met', 'Revenue ÷ orders; a higher AOV increases the value of each conversion.', '#m6', 'M06'],
      ['ROAS · Return on Ad Spend', 'Return on Ad Spend', 'met', 'Revenue attributed to ads ÷ ad spend; platform-reported ROAS may include organic conversions and is not the same as incremental return.', '#m6', 'M06'],
      ['iROAS · Incremental ROAS', 'Incremental ROAS', 'met', 'Incremental revenue ÷ ad spend; can only be measured with a controlled experiment, a holdout, or a credible causal design.', '#m8', 'M08'],
      ['Break-even ROAS', 'Break-even ROAS', 'met', 'The ROAS needed to cover the cost of goods, equal to 1 ÷ gross margin; for example, a 40% gross margin → break-even ROAS = 2.5.', '#m6', 'M06'],
      ['LTV · Lifetime Value', 'Lifetime Value', 'met', 'The value (usually on a gross-margin basis) a user contributes over their entire lifetime, used to compare against acquisition cost.', '#m6', 'M06'],
      ['CAC · Customer Acquisition Cost', 'Customer Acquisition Cost', 'met', 'The cost of acquiring one new paying user; often compared with LTV and considered alongside payback period.', '#m6', 'M06'],
      ['Attribution Window', 'Attribution Window', 'met', 'How long after a click or impression a conversion still counts toward that ad touchpoint; longer windows usually capture more attributed conversions.', '#m8', 'M08'],
      ['Last-click Attribution', 'Last-click Attribution', 'met', 'A model that gives all the credit to the last click before the conversion; simple, but it ignores earlier touchpoints.', '#m8', 'M08'],
      ['Incrementality', 'Incrementality', 'met', 'The additional conversions an ad genuinely causes, rather than conversions that would have happened anyway; estimated with randomized controlled experiments and similar methods.', '#m8', 'M08'],
      ['MMM · Marketing Mix Modeling', 'Marketing Mix Modeling', 'met', 'A statistical model that uses aggregated time-series data (including seasonality and macroeconomic factors) to estimate each channel\'s contribution, without user-level tracking.', '#m8', 'M08'],
      ['p-value', 'p-value', 'met', 'The probability of seeing a difference at least this extreme if H₀ were true; it is not the probability that H₀ is true.', '#m14', 'A1'],
      ['Statistical Power', '1 − β', 'met', 'The probability that an experiment correctly detects an effect that truly exists; commonly 80% or 90%.', '#m14', 'A1'],
      ['MDE · Minimum Detectable Effect', 'Minimum Detectable Effect', 'met', 'The smallest lift reliably detectable given α, power, and sample size; sample size is inversely proportional to MDE squared.', '#m14', 'A1'],
      ['SRM · Sample Ratio Mismatch', 'Sample Ratio Mismatch', 'met', 'The observed allocation ratio deviates significantly from the designed ratio (e.g., 50 / 50 designed but 53 / 47 observed), usually signaling a bug in assignment or tracking.', '#m14', 'A1'],

      ['Pixel · Browser Pixel', 'Tracking Pixel', 'trk', 'Tracking code loaded on a web page that reports page events to the platform; on the browser side it is affected by iOS / Safari / consent settings.', '#m9', 'M09'],
      ['Events API · Server-Side Events API', 'Events API / Conversions API', 'trk', 'An interface that sends events directly from your server to the platform; it often shares event_id with the browser Pixel for deduplication.', '#m9', 'M09'],
      ['ttclid', 'TikTok Click ID', 'trk', 'The click identifier TikTok appends to the landing page URL to link an ad click to later conversions.', '#m9', 'M09'],
      ['event_id · Event ID', 'Event ID', 'trk', 'A unique ID that identifies a single event (and supports deduplication); the same event sent by both Pixel and Events API should use the same value.', '#m9', 'M09'],
      ['Consent · User Consent', 'Consent', 'trk', 'A user\'s permission for cookies, data use, or personalized ads; when consent is absent, related tags and data transfers should degrade or stop per policy.', '#m10', 'M10'],
      ['TCF · Transparency and Consent Framework', 'Transparency and Consent Framework', 'trk', 'IAB Europe\'s consent-signal framework, commonly a TCF string, conveying consent purposes and scope to vendors.', '#m10', 'M10'],
      ['ATT · App Tracking Transparency', 'App Tracking Transparency', 'trk', 'iOS\'s app-tracking authorization framework; if the user opts out, advertisers cannot access cross-app identifiers such as the IDFA.', '#m10', 'M10'],
      ['SKAdNetwork / SKAN', 'StoreKit Ad Network', 'trk', 'Apple\'s privacy-preserving attribution framework: it does not expose user identifiers directly, using privacy-thresholded postbacks and aggregated reports to measure installs and conversions. Its successor is AdAttributionKit (iOS 17.4+).', '#m10', 'M10'],
      ['ITP · Intelligent Tracking Prevention', 'Intelligent Tracking Prevention', 'trk', 'Safari\'s anti-tracking mechanism, which restricts third-party cookies and the lifetime of script-written cookies, affecting web attribution.', '#m10', 'M10'],

      ['IVT · Invalid Traffic', 'Invalid Traffic', 'ivt', 'Traffic that should not be billed or should be filtered / discounted, including general invalid traffic (GIVT) and sophisticated invalid traffic (SIVT).', '#m16', 'A3'],
      ['GIVT · General Invalid Traffic', 'General Invalid Traffic', 'ivt', 'Invalid traffic usually identifiable from lists and rules, such as known bots, data-center bulk requests, and some proxy traffic.', '#m16', 'A3'],
      ['SIVT · Sophisticated Invalid Traffic', 'Sophisticated Invalid Traffic', 'ivt', 'Invalid traffic disguised as real users that requires multiple signals and behavioral / device analysis, such as click farms, click injection, and ad stacking.', '#m16', 'A3'],
      ['CTIT · Click-to-Install Time', 'Click-to-Install Time', 'ivt', 'The interval between click and install; click injection often shows extremely short CTIT, while click farms may cluster CTIT around a few tens of seconds.', '#m16', 'A3'],
      ['Viewability', 'Viewability', 'ivt', 'Whether an ad actually enters the user\'s viewport; common MRC standards are 50% of pixels visible for ≥1 second for display and ≥2 seconds for video (check the latest definition).', '#m16', 'A3'],
      ['HMAC Signature', 'Hash-based Message Authentication Code', 'ivt', 'A message authentication code generated from callback parameters with a shared secret, verifying integrity and origin; it does not prove the clicker is real or the conversion valid.', '#m16', 'A3'],
      ['Replay Attack', 'Replay Attack', 'ivt', 'Intercepting and resending a valid request or callback to double-bill / double-count; defend with nonces, timestamp windows, and event_id idempotency.', '#m16', 'A3'],
      ['Click Injection', 'Click Injection', 'ivt', 'An Android fraud where a malicious app listens for the “new app installed” broadcast and fires a fake click before the app is first opened, stealing last-click credit from organic or other channels; the typical signal is an extremely short CTIT.', '#m16', 'A3'],
      ['Click Flooding', 'Click Flooding', 'ivt', 'Reporting fake clicks in bulk without the user knowing, betting that some of those users will install organically later, and so stealing last-click credit; shows up as huge click volume with a very low conversion rate and a long, flat CTIT distribution.', '#m16', 'A3'],
      ['Ad Stacking', 'Ad Stacking', 'ivt', 'Overlapping or hiding multiple ads in invisible pixels while reporting multiple impressions; signals include very low viewability and concurrent multi-placement impressions on one device.', '#m16', 'A3']
    ];
    const input = id('glossary-q'), list = id('glossary-list'), cats = id('glossary-cats'), empty = id('glossary-empty'), count = id('glossary-count');
    let cat = 'all';
    const GESC = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const CAT_LABEL = { all: 'All', eco: 'Ecosystem & Trading', bid: 'Auctions & Billing', met: 'Metrics, Attribution & Statistics', trk: 'Tracking & Privacy', ivt: 'Anti-Fraud & Traffic Quality' };
    $$('#glossary-cats button').forEach(b => {
      const c = b.dataset.cat, n = c === 'all' ? G.length : G.filter(g => g[2] === c).length;
      const em = b.querySelector('em'); if (em) em.textContent = n;
    });
    function render() {
      const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const rows = G.filter(g => {
        if (cat !== 'all' && g[2] !== cat) return false;
        const hay = (g[0] + ' ' + g[1] + ' ' + g[3]).toLowerCase();
        return terms.every(t => hay.indexOf(t) !== -1);
      });
      list.innerHTML = rows.map(g =>
        '<article class="gl-card" data-cat="' + g[2] + '"><div class="gl-head"><b>' + GESC(g[0]) + '</b><span>' + GESC(g[1]) + '</span></div><p>' + GESC(g[3]) + '</p><a class="gl-ref" href="' + g[4] + '" title="Jump to ' + g[5] + '">' + g[5] + ' →</a></article>'
      ).join('');
      empty.hidden = rows.length > 0;
      count.textContent = 'Showing ' + rows.length + ' / ' + G.length + ' terms' + (cat === 'all' ? '' : ' · ' + CAT_LABEL[cat]);
    }
    $$('#glossary-cats button').forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.cat;
      $$('#glossary-cats button').forEach(x => x.classList.toggle('active', x === b));
      render();
    }));
    input.addEventListener('input', render);
    input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.value = ''; render(); } });
    render();
  })();
  /* ============================================================
     M05 · Budget Pacing Lab
     ============================================================ */
  (function initPacingLab() {
    const root = id('pacing-lab'); if (!root) return;
    const W = [1.8, 1.2, 0.8, 0.6, 0.6, 0.8, 1.4, 2.2, 3.0, 3.3, 3.5, 3.6, 3.9, 3.7, 3.5, 3.4, 3.7, 4.1, 4.8, 5.2, 5.4, 5.0, 4.1, 2.9];
    const SUM = W.reduce((a, b) => a + b, 0);
    const SH = W.map(v => v / SUM);
    const POTENTIAL = 24000, HI = [18, 19, 20, 21];
    const MAXCAP = POTENTIAL * Math.max.apply(null, SH);
    const HI_SHARE = HI.reduce((a, h) => a + SH[h], 0);
    const CUM18 = SH.slice(0, 18).reduce((a, b) => a + b, 0);
    let mode = 'standard', raf = 0;
    const fmtY = (n) => '¥' + Math.round(n).toLocaleString('en-US');
    const fmtClock = (t) => { let h = Math.floor(t), m = Math.round((t - h) * 60); if (m === 60) { h += 1; m = 0; } h = Math.min(24, h); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
    function compute() {
      const budget = +id('pac-budget').value;
      const spend = new Array(24).fill(0);
      let exhaust = 24;
      if (mode === 'standard') {
        for (let h = 0; h < 24; h++) spend[h] = budget * SH[h];
      } else {
        const cap = SH.map(s => POTENTIAL * s);
        let rem = budget;
        for (let h = 0; h < 24 && rem > 0.005; h++) {
          spend[h] = Math.min(cap[h], rem);
          rem -= spend[h];
          if (rem <= 0.005) exhaust = Math.min(24, h + spend[h] / cap[h]);
        }
      }
      const total = spend.reduce((a, b) => a + b, 0);
      let coverage = 1;
      if (mode === 'accelerated') {
        const target = budget / POTENTIAL;
        coverage = Math.max(0, Math.min(1, (target - CUM18) / HI_SHARE));
      }
      return { budget: budget, spend: spend, exhaust: exhaust, total: total, coverage: coverage };
    }
    function render(animate) {
      if (raf) cancelAnimationFrame(raf);
      const r = compute();
      id('pac-budget-out').textContent = fmtY(r.budget);
      id('pac-spent').textContent = fmtY(r.total);
      id('pac-spent-sub').textContent = 'Budget ' + fmtY(r.budget) + ' · ' + Math.round(r.total / r.budget * 100) + '%';
      id('pac-exhaust').textContent = mode === 'standard' ? '24:00' : fmtClock(r.exhaust);
      const cov = Math.round(r.coverage * 100);
      const evEl = id('pac-evening');
      evEl.textContent = cov >= 100 ? 'Full coverage' : (cov <= 0 ? 'Not covered' : 'About ' + cov + '% covered');
      evEl.className = cov >= 100 ? 'good' : (cov <= 0 ? 'bad' : 'mid');
      id('pac-exhaust').className = (mode === 'accelerated' && r.exhaust < 18) ? 'bad' : 'good';
      const chart = id('pac-chart');
      chart.dataset.mode = mode;
      chart.innerHTML = SH.map((s, h) => {
        const cap = POTENTIAL * s;
        const ghost = (cap / MAXCAP * 100).toFixed(1);
        const fill = (r.spend[h] / MAXCAP * 100).toFixed(2);
        const hi = HI.indexOf(h) !== -1 ? ' hi' : '';
        const label = String(h).padStart(2, '0') + ':00–' + String(h).padStart(2, '0') + ':59 · Spend ' + fmtY(r.spend[h]) + ' · Available opportunity ' + fmtY(cap);
        return '<div class="pac-col' + hi + '" title="' + label + '"><i class="pc-ghost" style="height:' + ghost + '%"></i><b class="pc-fill' + (r.spend[h] <= 0.005 ? ' zero' : '') + '" style="height:0%" data-h="' + fill + '%"></b></div>';
      }).join('');
      const fills = Array.from(chart.querySelectorAll('.pc-fill'));
      const apply = () => fills.forEach((f, i) => { f.style.transitionDelay = (animate ? Math.min(i * 22, 420) : 0) + 'ms'; f.style.height = f.dataset.h; });
      if (animate) requestAnimationFrame(() => requestAnimationFrame(apply)); else apply();
      const vd = id('pac-verdict');
      if (mode === 'standard') {
        vd.className = 'pac-verdict good';
        vd.innerHTML = '<b>✅ Standard delivery:</b> The budget is spent in proportion to traffic share throughout the day, running out right at 24:00 with <b>' + fmtY(r.total) + '</b> spent; the high-conversion opportunity during the evening peak (18–22h) is fully covered. A good fit for accounts that want steady delivery all day without ending early.';
      } else if (r.exhaust <= 18) {
        vd.className = 'pac-verdict bad';
        vd.innerHTML = '<b>⚠️ Accelerated delivery:</b> The budget runs out at <b>' + fmtClock(r.exhaust) + '</b> — before 18:00 there is nothing left, so you <b>miss the high-conversion evening peak (18–22h)</b>, which represents about ' + Math.round(HI_SHARE * 100) + '% of total daily opportunity. Unless you need to capture volume while keeping CPA under control, prefer Standard delivery — or increase the budget / slow the spend rate.';
      } else if (r.coverage < 1) {
        vd.className = 'pac-verdict mid';
        vd.innerHTML = '<b>◐ Accelerated delivery:</b> The budget runs out at <b>' + fmtClock(r.exhaust) + '</b>, leaving the evening peak with coverage of only about <b>' + cov + '%</b> of its opportunity. Front-loading spend can capture volume, but it sacrifices part of the high-conversion evening window; weigh CPA against budget when deciding whether to switch to Standard delivery.';
      } else {
        vd.className = 'pac-verdict good';
        vd.innerHTML = '<b>Accelerated delivery:</b> The budget lasts until <b>' + fmtClock(r.exhaust) + '</b>, essentially covering the evening peak. Still, keep in mind that accelerated delivery may bid higher during peak competition, causing CPA to fluctuate.';
      }
    }
    id('pac-budget').addEventListener('input', () => render(false));
    $$('#pac-mode button').forEach(b => b.addEventListener('click', () => {
      mode = b.dataset.mode;
      $$('#pac-mode button').forEach(x => x.classList.toggle('active', x === b));
      render(true);
    }));
    id('pac-run').addEventListener('click', () => render(true));
    id('pac-reset').addEventListener('click', () => {
      id('pac-budget').value = '6000';
      mode = 'standard';
      $$('#pac-mode button').forEach(x => x.classList.toggle('active', x.dataset.mode === 'standard'));
      render(true);
    });
    render(true);
  })();
  /* ============================================================
     Appendix E · Ad Format Gallery
     ============================================================ */
  (function initFmtGallery() {
    const root = id('fmt-gallery'); if (!root) return;
    const stage = id('fg-stage'), info = id('fg-info'), cap = id('fg-caption'), plats = id('fg-platforms'), fmts = id('fg-formats'), dots = id('fg-dots');
    let curP = 'tiktok', curK = 'tt_infeed', fgTO = [], fgIV = [];
    const later = (fn, ms) => { const t = setTimeout(fn, ms); fgTO.push(t); return t; };
    const every = (fn, ms) => { const t = setInterval(fn, ms); fgIV.push(t); return t; };
    const clearFg = () => { fgTO.forEach(clearTimeout); fgIV.forEach(clearInterval); fgTO = []; fgIV = []; };
    const PLATFORMS = [
      { k: 'tiktok', name: 'TikTok', sub: '10 formats · Short video / LIVE / Search' },
      { k: 'google', name: 'Google', sub: '4 formats · Search / Display / YouTube / Shopping' },
      { k: 'meta', name: 'Meta', sub: '4 formats · Facebook / Instagram' },
      { k: 'amazon', name: 'Amazon', sub: '2 formats · Search and brand ads' }
    ];
    const ITEMS = [
      { k: 'tt_infeed', p: 'tiktok', name: 'In-Feed Video Ads', en: 'In-Feed Ads', tag: 'Vertical video / image · Autoplay', where: 'TikTok’s For You feed, between videos as users swipe up and down.', sub: 'TikTok’s most native ad format: it looks like a regular short video, but carries a Sponsored label next to the account name and can include a CTA.', demo: 'The video loops automatically, the progress bar runs to the end, and the spinning record turns; tap the ♥ on the right to like, and the count increases by 1.', watch: 'Suits a wide range of objectives: impressions, clicks, conversions, app installs, and more. Track 2-second views / completions, engagement, clicks, and final conversions; diagnose "high views, low conversions" and "high clicks, poor retention" separately.' },
      { k: 'tt_topview', p: 'tiktok', name: 'TopView / Splash', en: 'TopView', tag: 'Full-screen video · First thing on open', where: 'The first screen after opening TikTok (the first-impression splash placement).', sub: 'A full-screen brand video that fills the screen the moment the app opens, with a countdown / skip option and a brand CTA.', demo: 'After a 3-second countdown, the "Skip ad" button becomes clickable; click it and the ad exits into the feed.', watch: 'Good for product launches, major events, and brand recall. Track reach, plays / completions, branded search, and ad recall; availability, duration, and billing vary by market and flight dates.' },
      { k: 'tt_spark', p: 'tiktok', name: 'Spark Ads · Boosted Posts', en: 'Spark Ads', tag: 'Organic post · Creator-authorized', where: 'The For You feed, appearing as a native post from the brand or creator.', sub: 'Rather than building a new ad, you use Spark to boost an existing organic TikTok post; the original post’s likes, comments, and shares stay with it.', demo: 'Click "Boost with Spark": the post gains a Sponsored · Spark Ads label and a Reach callout, while engagement data stays native. Live campaigns require authorization from the post author.', watch: 'Good for amplifying proven hits or creator content and building social proof. Track engagement rate, completion, follows, and conversions; secure author authorization and confirm the permitted promotion scope.' },
      { k: 'tt_carousel', p: 'tiktok', name: 'Carousel Ads · Swipeable Cards', en: 'Carousel Ads', tag: 'Multiple cards · Swipeable', where: 'Appears in the For You feed as a set of swipeable cards.', sub: 'Multiple images / cards in a single placement; users swipe left and right to explore different selling points or products.', demo: 'Cards advance automatically every 1.9 seconds; click a dot to jump to any card — Repair Serum, UV Shield, Calm Mask, or Eye Cream.', watch: 'Good for multiple SKUs, step-by-step selling points, and comparison scenarios. Track first-card clicks, the share of users who swipe to card N, and conversions per card; keep the number of cards modest.' },
      { k: 'tt_collection', p: 'tiktok', name: 'Video Shopping Ads · Video + Product Cards', en: 'Video Shopping Ads', tag: 'Video + tappable product grid', where: 'In the For You feed: a set of product cards below the video / embedded in the full screen.', sub: 'A video grabs attention while multiple clickable products are shown right away, letting users move quickly into product details or checkout. This layout was originally called Collection Ads; it was folded into Video Shopping Ads in 2023.', demo: 'After the video plays, the product panel slides in automatically; tap any product card and the bottom toast shows a "Selected → Product page" prompt.', watch: 'Good for e-commerce and multi-SKU retail, shortening the path from "see" to "select product." Track product-card clicks, add-to-cart, and purchases; make sure your catalog, prices, and inventory stay in sync.' },
      { k: 'tt_leadgen', p: 'tiktok', name: 'Lead Generation Ads · Lead Forms', en: 'Lead Generation Ads', tag: 'In-app form · Autofill', where: 'A For You feed ad with an on-platform form that opens after the user taps the CTA.', sub: 'Users can submit a lead without leaving the app, using pre-filled profile details (name, email, and so on are provided by the platform and subject to user consent).', demo: 'Click "Get my personalized plan" to open the form; click "Submit" for a ✓ success state and a Lead event notice.', watch: 'Good for lead-driven businesses (aesthetics, education, B2B, local services). Track form open rate, submission rate, qualified-lead rate, and downstream wins; pay attention to consent and lead quality.' },
      { k: 'tt_live', p: 'tiktok', name: 'LIVE Shopping · LIVE GMV Max', en: 'LIVE GMV Max', tag: 'Live selling · Real-time interaction', where: 'LIVE entry points and live cards in the LIVE hub / For You; the ad brings people into the live room.', sub: 'The livestream itself is where conversion happens: host demos, the chat, pinned product cards, and limited-time offers work together to drive on-the-spot orders. Formerly LIVE Shopping Ads; since July 2025, LIVE ads that sell through TikTok Shop are created with LIVE GMV Max.', demo: '"LIVE" blinks, the viewer count climbs, hearts float up, and comments scroll; click "Buy now" to see a prompt that opens the live product card.', watch: 'Good for launches, flash sales, and creator selling. Track entry rate, average watch time, product clicks, GMV, and return rate; the goal is to bring the right people into the room, not just rack up impressions.' },
      { k: 'tt_search', p: 'tiktok', name: 'Search Ads · Search Results', en: 'Search Ads', tag: 'Search-term triggered · Top of results', where: 'In TikTok search results, ad results matched to the user’s search query.', sub: 'Appears when users actively search, signaling stronger intent than the feed; results are clearly labeled Ad.', demo: 'The search box types glow serum automatically and the results fade in: the first item carries the Ad label and Shop now, with organic results below.', watch: 'Good for defending brand terms, capturing category terms, and driving product purchases. Track query relevance, CTR, CVR, and CPA; evaluate brand terms and category terms separately.' },
      { k: 'tt_app', p: 'tiktok', name: 'App Promotion Ads · App Installs', en: 'App Promotion Ads', tag: 'App download / open · Post-install events', where: 'For You and other feeds: ads with an app icon, star rating, and Install CTA.', sub: 'The goal is a download, open, or in-app action rather than an on-platform purchase; post-install events can be measured with an MMP / Events API.', demo: 'Click "Install": the progress bar runs from 0 to 100%, the button changes to Open, and an app_install → MMP / postback notice appears.', watch: 'Good for app user acquisition, activation, and monetization. Track cost per install, activation rate, next-day retention / purchases, and ROI; use deep links to reach key screens and separate clicks from actual installs.' },
      { k: 'tt_dynamic', p: 'tiktok', name: 'Catalog Ads · Dynamic Product Ads', en: 'Catalog Ads', tag: 'Product showcase recommended by behavior', where: 'Appears in the For You feed as a multi-product showcase (requires a product catalog and signals).', sub: 'Dynamically assembles cards from your product catalog and user behavior (views, add-to-cart, purchases, etc.), so everyone sees a different storefront. Formerly Dynamic Showcase Ads; now part of Video Shopping Ads (Catalog).', demo: 'Behavior tags appear at the top; the four product cards are highlighted in turn as "Recommended for you." Click any product to see a prompt.', watch: 'Good for e-commerce brands with many SKUs that want retargeting or personalized recommendations. Track product clicks, add-to-cart, and ROAS; start with clean feed data and consistent prices, inventory, and entitlements.' },
      { k: 'gg_search', p: 'google', name: 'Google Search Ads', en: 'Search Ads', tag: 'Text ad + sitelinks · CPC', where: 'Top / bottom of Google search results, where the ad closely matches the query.', sub: 'Headlines, descriptions, and sitelinks directly answer the search intent; typically billed on cost-per-click (see Google Ads for current bidding and formats).', demo: 'The search box types best running shoes, and the first Sponsored result expands to show a headline, description, and multiple sitelinks.', watch: 'Good for categories with clear search demand, and for brand terms / category terms. Track impression share, CTR, CVR, and CPA; review search terms and negative keywords regularly.' },
      { k: 'gg_display', p: 'google', name: 'Google Display Ads (GDN)', en: 'Responsive Display Ads', tag: 'Image / responsive · Across sites', where: 'Google Display Network placements on news, blog, and app pages — sidebars, in-article units, and more.', sub: 'Responsive display ads automatically combine images, headlines, and CTAs to fit available sizes, appearing across a wide range of partner sites and apps.', demo: 'A 300×250 sidebar ad on an article page rotates a new creative version (image + headline + CTA) every 1.8 seconds, conveying the "automatic combination" idea.', watch: 'Good for retargeting, awareness, and low-cost traffic. Track impressions, clicks, conversions, and viewability; watch frequency capping, brand safety, and the "many impressions, few conversions" funnel.' },
      { k: 'gg_youtube', p: 'google', name: 'YouTube Skippable In-Stream', en: 'Skippable In-Stream', tag: 'Pre-roll video · Skippable after 5 seconds', where: 'Video ad slots before / during YouTube videos.', sub: 'Viewers can usually skip after 5 seconds (see Google for the exact rules); the demo shortens the countdown to 3 seconds for easier exploration.', demo: 'Click "Skip ad" or wait for the countdown and then click: the ad exits and the main video starts; replay to watch again.', watch: 'Good for brand storytelling, product demos, and retargeting. Track engaged views, watch time, engagement, and conversions; give viewers a reason to stay in the first 5 seconds.' },
      { k: 'gg_shopping', p: 'google', name: 'Google Shopping Ads', en: 'Shopping Ads', tag: 'Product image + price + merchant', where: 'Shopping modules and the Shopping tab in Google Search results; product data comes from Merchant Center.', sub: 'Shows real product images, titles, prices, and merchant information in shopping search, where users are already comparing purchases.', demo: 'After searching for skincare gift set, four product cards appear in sequence; click a card to see a prompt opening the merchant’s product page.', watch: 'Good for e-commerce and advertisers with a product catalog. Track product clicks, conversion value, and ROAS; keep feed titles, prices, inventory, and ratings accurate in real time.' },
      { k: 'meta_fb', p: 'meta', name: 'Facebook Feed Sponsored Post', en: 'Sponsored Post (Facebook Feed)', tag: 'Feed · Image / video / carousel', where: 'Sponsored posts from Pages in the Facebook Feed on desktop and mobile.', sub: 'Appears as a Page post: profile image + copy + image / video / carousel + link card and CTA, labeled Sponsored.', demo: 'The video autoplays (illustrative); click the "Like" button and it turns blue, with the reaction count rising by 1; you can also click the Comment / Share areas to see the response.', watch: 'Good for awareness, community engagement, traffic, and conversions. Track reach, engagement rate, link clicks, conversions, and frequency; creative should feel like Page content, not a hard-sell ad.' },
      { k: 'meta_igfeed', p: 'meta', name: 'Instagram Feed Ad', en: 'Sponsored Post (Instagram Feed)', tag: 'Square / vertical creative · Feed', where: 'In the Instagram home feed, between posts from accounts you follow.', sub: 'Appears as an image or video post with a Sponsored label and a CTA; visual quality drives clicks and saves.', demo: 'Click the creative or the ♥ to like: a heart pops up and the count rises by 1; the "Shop Now" CTA at the bottom gives a clear next step.', watch: 'Good for visual-first categories and retargeting. Track reach, saves / likes, clicks, and conversions; Stories / Reels use different aspect ratios, so do not mix assets.' },
      { k: 'meta_igstories', p: 'meta', name: 'Instagram Stories Ad', en: 'Stories Ads', tag: 'Full-screen vertical · Immersive swiping', where: 'Full-screen placements between friends’ Stories on Instagram.', sub: 'Full-screen vertical (9:16) with a progress bar and an upward-swipe / tap CTA; more immersive, and well suited to brand stories and driving traffic.', demo: 'Click "Shop Now ↑" at the bottom to simulate a jump to the landing page; click "×" at the top right or "Back to Story" to return to the Story.', watch: 'Good for brand discovery, new launches, and limited-time offers. Track reach, Story completion / exits, swipes up or clicks, and landing-page conversions; keep text and CTAs clear of the top and bottom UI.' },
      { k: 'meta_igreels', p: 'meta', name: 'Instagram Reels Ad', en: 'Reels Ads', tag: 'Full-screen vertical video · Between Reels', where: 'Between the short videos users swipe through on Instagram’s Reels tab.', sub: 'Full-screen vertical video with the interaction rail on the right, account and caption at the bottom, and a bottom CTA; the content itself earns the watch time.', demo: 'The video loops automatically; the ♥ / comment / share controls on the right and Shop Now at the bottom are clickable; click the CTA to see a link prompt.', watch: 'Good for product discovery, reaching new audiences, and retargeting. Track 2-second views / completions, engagement, clicks, and conversions; content should feel native and move fast.' },
      { k: 'amz_sp', p: 'amazon', name: 'Amazon Sponsored Products', en: 'Sponsored Products', tag: 'Search results · Cost-per-click', where: 'Amazon search results (top / middle / bottom) and product detail pages, labeled Sponsored.', sub: 'Puts a single product in front of shoppers who are searching for or browsing similar products; typically billed on cost-per-click (CPC).', demo: 'Two "Sponsored" products alternate highlighting in the search results; click either one to see a prompt opening the product detail page.', watch: 'Good for sellers with product pages and reviews in place. Track clicks, ad-attributed sales, and ACOS / ROAS; optimize titles, main images, prices, and reviews.' },
      { k: 'amz_sb', p: 'amazon', name: 'Amazon Sponsored Brands', en: 'Sponsored Brands', tag: 'Brand banner + product set', where: 'The brand ad placement at the top of Amazon search results (availability and layout vary slightly by marketplace).', sub: 'Shows the brand logo, headline, and a set of product cards (commonly 3) to feature the brand and core SKUs; typically billed on cost-per-click.', demo: 'The brand banner slides in at the top and multiple product cards appear in sequence; click "Shop GlowSkin" or a product card to see a prompt.', watch: 'Good for brand-registered sellers and product families. Track brand-page / product clicks, ad-attributed sales, and ACOS; use it to build branded search and product-line awareness.' }
    ];
    const PH = (cls, inner) => `<div class="fg-phone ${cls}"><span class="fg-notch"></span>${inner}</div>`;
    const B = (cls, url, inner) => `<div class="fg-browser ${cls}"><div class="fg-chrome"><i></i><i></i><i></i><span class="fg-url">${url}</span></div><div class="fg-page">${inner}</div></div>`;
    const AMZNAV = (q) => `<div class="fg-amz-nav"><b>amazon</b><div class="fg-amz-search"><span>🔍</span>${q}</div><span class="fg-amz-cart">🛒</span></div>`;
    const GLOW = (title = 'GLOWSKIN', sub = 'Repair Serum · 30ml') => `<div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><div class="fg-hero-name">${title}</div><small>${sub}</small>`;
    const V = {};
    V.tt_infeed = () => PH('ttv tt-infeed', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-tt-scene">${GLOW()}</div>
      <span class="fg-spon">Sponsored</span>
      <div class="fg-tt-rail">
        <button type="button" class="fg-tt-like" data-act="tt-like" aria-pressed="false"><i>♥</i><em>12.4K</em></button>
        <span class="fg-tt-ric">💬<em>2,048</em></span><span class="fg-tt-ric">↗<em>Share</em></span>
      </div>
      <div class="fg-tt-bottom">
        <div class="fg-tt-user">@glowskin <span>· Follow</span></div>
        <p>3 morning steps to rescue late-night skin ✨ <b>#skincare #glow</b></p>
        <div class="fg-tt-cta">Shop now <span>›</span></div>
      </div>
      <div class="fg-tt-disc">♫</div><div class="fg-tt-sound">Original sound – glowskin</div>
      <div class="fg-tt-prog"><i></i></div>`);
    V.tt_topview = () => PH('ttv tt-topview', `
      <div class="fg-tv-ad">
        <div class="fg-tt-scene">${GLOW('GLOWSKIN', '3 minutes each morning · Wake up your skin')}</div>
        <span class="fg-tv-tag">TopView · Splash</span>
        <button type="button" class="fg-tv-skip" data-act="tt-skip" disabled><span id="fg-tv-count">3</span>s until you can skip</button>
        <div class="fg-tv-cta">Try it now <span>›</span></div>
      </div>
      <div class="fg-tv-feed"><div class="fg-tv-feedtop"><b>For You</b></div>
        <div class="fg-tv-feedcard"><span class="fg-ava g1"></span><div><b>@daily.lin</b><p>You’re in the feed now · Keep swiping to watch videos</p></div></div>
        <div class="fg-tv-feedcard"><span class="fg-ava g2"></span><div><b>@momo.skin</b><p>The first organic video after the splash ad</p></div></div>
        <div class="fg-tv-feedcard"><span class="fg-ava g3"></span><div><b>@fitpulse</b><p>Your 7-minute workout starts now</p></div></div>
      </div>`);
    V.tt_spark = () => PH('ttv tt-spark', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-tt-scene v2">${GLOW('GLOWSKIN', '7-day repair routine')}</div>
      <span class="fg-spon">Natural post</span><span class="fg-spark-tag">Sponsored · Spark Ads 🚀</span>
      <div class="fg-tt-rail">
        <span class="fg-tt-ric">♥<em>8.2K</em></span><span class="fg-tt-ric">💬<em>318</em></span><span class="fg-tt-ric">↗<em>Share</em></span>
      </div>
      <div class="fg-tt-bottom">
        <div class="fg-tt-user">@glowskin.official <span>· 3h</span></div>
        <p>My 7-day repair routine, no filter ✨ <b>#glowskin #spark</b></p>
        <div class="fg-tt-cta">Shop now <span>›</span></div>
        <button type="button" class="fg-spark-btn" data-act="tt-boost" aria-pressed="false" data-on="🔥 Boosting · Spark Ads active" data-off="🚀 Boost with Spark">🚀 Boost with Spark</button>
      </div>
      <div class="fg-tt-disc">♫</div><div class="fg-tt-sound">Original sound – glowskin.official</div>
      <div class="fg-tt-prog"><i></i></div>`);
    V.tt_carousel = () => PH('ttv tt-carouself', `
      <div class="fg-car-head"><span class="fg-spon-inline">Sponsored</span><b>GlowSkin</b><span>Shop now ›</span></div>
      <div class="fg-car-win"><div class="fg-car-track" id="fg-car-track">
        ${[['Repair Serum', 'Barrier repair', 'v1'], ['UV Shield', 'Daily UV defense', 'v2'], ['Calm Mask', 'Soothing hydration', 'v3'], ['Eye Cream', 'Brightening eye care', 'v4']].map((c, i) => `<div class="fg-car-card ${c[2]}" data-title="${c[0]} · ${c[1]}"><div class="fg-bottle"><i></i><i></i></div><span class="fg-car-series">GLOWSKIN · 0${i + 1}</span><b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}
      </div></div>
      <div class="fg-car-dots" id="fg-car-dots">${[0, 1, 2, 3].map(i => `<button type="button" class="${i === 0 ? 'on' : ''}" data-act="tt-car-dot" data-i="${i}" aria-label="Card ${i + 1}"></button>`).join('')}</div>
      <div class="fg-car-cap" id="fg-car-cap">1 / 4 · Repair Serum · Barrier repair</div>
      <div class="fg-car-cta">Shop now <span>›</span></div>`);
    V.tt_collection = () => PH('ttv tt-coll', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-coll-video"><div class="fg-tt-scene">${GLOW('GLOWSKIN', 'Your 7-day glow ritual')}</div><span class="fg-spon">Sponsored</span><div class="fg-coll-copy"><div class="fg-tt-user">@glowskin</div><p>Your whole morning routine in one set</p></div></div>
      <div class="fg-coll-sheet"><div class="fg-coll-hd"><b>Shop the routine</b><span>4 items</span></div><div class="fg-coll-grid">
        ${[['Repair Serum', '¥188', 'fg-c1'], ['UV Shield', '¥129', 'fg-c2'], ['Calm Mask', '¥69', 'fg-c3'], ['Eye Cream', '¥159', 'fg-c4']].map(c => `<button type="button" class="fg-coll-item ${c[2]}" data-act="tt-coll" data-name="${c[0]}" data-note="Selected “{name}” → Go to the product page (illustrative)"><i></i><b>${c[0]}</b><span>${c[1]}</span></button>`).join('')}
      </div></div>
      <div class="fg-coll-toast" id="fg-coll-toast">Tap any product card to see the response</div>`);
    V.tt_leadgen = () => PH('ttv tt-lead', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-lead-hero"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><span class="fg-spon">Sponsored</span><b>Claim your free 7-day skincare plan</b><small>A GlowSkin advisor will follow up after you submit</small></div>
      <button type="button" class="fg-lead-open" data-act="tt-lead-open">Get my personalized plan</button>
      <div class="fg-lead-panel"><div class="fg-lead-hd"><b>Get your personalized plan</b><small>One-tap autofill · No need to leave the app</small></div><label>Name<input type="text" value="Lin" readonly></label><label>Email<input type="text" value="lin@example.com" readonly></label><button type="button" class="fg-lead-submit" data-act="tt-lead-submit">Submit</button><div class="fg-lead-ok">✓ Submitted successfully <em>Lead → Events API</em></div></div>`);
    V.tt_live = () => PH('ttv tt-livef', `
      <div class="fg-live-scene"><div class="fg-live-glow"></div><div class="fg-bottle"><i></i><i></i></div><div class="fg-live-host">🌸 GlowSkin Official LIVE<small>The host is trying Repair Serum</small></div></div>
      <div class="fg-live-top"><span class="fg-live-badge"><i></i>LIVE</span><span class="fg-live-viewers"><b id="fg-live-viewers">2,318</b> watching now</span><span class="fg-live-x">✕</span></div>
      <div class="fg-live-hearts"><i>❤</i><i>❤</i><i>😍</i><i>❤</i><i>✨</i><i>❤</i></div>
      <div class="fg-live-chat" id="fg-live-chat"><p>Xiaolu: Does this serum really work?</p><p>Momo: Just ordered!</p><p>Kiki: The host’s skin is glowing 😍</p></div>
      <div class="fg-live-pin"><i class="fg-pin-pic"></i><div><b>Repair Serum 30ml</b><span>¥188 <s>¥239</s></span><em>LIVE exclusive</em></div><button type="button" data-act="tt-live-buy" data-done="Product card opened ›">Buy now</button></div>`);
    V.tt_search = () => PH('ttv tt-searchf', `
      <div class="fg-sbar"><span>🔍</span><b id="fg-squery"></b><i class="fg-caret"></i><span class="fg-sbtn">Search</span></div>
      <div class="fg-ttabs"><span class="on">Top</span><span>Users</span><span>Videos</span><span>Sounds</span><span>LIVE</span><span>Products</span></div>
      <div class="fg-sres">
        <div class="fg-sres-item fg-sres-ad"><div class="fg-sres-head"><span class="fg-ad-pill">Ad</span><span>GlowSkin</span></div><div class="fg-sres-thumb v3"><i class="fg-bottle sm"><i></i><i></i></i></div><div class="fg-sres-body"><b>GlowSkin Repair Serum</b><p>7 days to brighter skin · Barrier repair · Safe for sensitive skin</p><span class="fg-sres-cta">Shop now ›</span></div></div>
        <div class="fg-sres-item"><div class="fg-sres-thumb v1"><span>▶</span></div><div class="fg-sres-body"><b>#glowroutine Morning skincare vlog</b><p>@daily.lin · 12.1K plays</p></div></div>
        <div class="fg-sres-item"><div class="fg-sres-thumb v2"><span>▶</span></div><div class="fg-sres-body"><b>“Late-night face” rescue serum tested</b><p>@momo.skin · 8.7K plays</p></div></div>
      </div>`);
    V.tt_app = () => PH('ttv tt-appf', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-app-hero"><div class="fg-app-ring"></div><div class="fg-app-phone"><div class="fg-app-phonein"><b>7 MIN</b><span>DAILY FIT</span></div></div><span class="fg-spon">Sponsored</span></div>
      <div class="fg-app-copy"><p>7 minutes a day, follow-along workouts that never get boring</p></div>
      <div class="fg-app-card"><div class="fg-appicon">FP</div><div class="fg-app-meta"><b>FitPulse · 7 Min</b><span>★★★★★ 4.8 · Free</span><small>In-App Purchases</small></div><button type="button" class="fg-app-install" data-act="tt-app-install" data-installing="Installing…" data-open="Open" data-note="✓ Installed · app_install sent to MMP / Events API">Install</button></div>
      <div class="fg-app-prog" id="fg-app-prog"><i id="fg-app-progfill"></i></div>
      <div class="fg-app-note" id="fg-app-note">After install, app_install is reported via MMP / Events API</div>`);
    V.tt_dynamic = () => PH('ttv tt-dsa', `
      <div class="fg-dsa-head"><b>Catalog Ads</b><span>Recommended for you</span></div>
      <div class="fg-dsa-chips"><span>👀 Viewed · Running Shoes</span><span>🛒 Added to cart · Yoga Mat</span><span>🔁 Repurchased · Repair Mask</span></div>
      <div class="fg-dsa-grid">
        ${[['Running Shoes', '¥299', '👟'], ['Yoga Mat', '¥89', '🧘'], ['Repair Mask', '¥69', '🧖'], ['UV Shield', '¥129', '☀️']].map((c, i) => `<button type="button" class="fg-dsa-item" data-act="tt-dsa" data-name="${c[0]}" data-note="Tap {name} → Go to the product page; cards combine dynamically based on behavior" style="animation-delay:${i * 0.25}s"><span>${c[2]}</span><b>${c[0]}</b><em>${c[1]}</em></button>`).join('')}
      </div>
      <div class="fg-dsa-note" id="fg-dsa-note">Product cards assembled dynamically from behavior · Try clicking one</div>`);
    V.gg_search = () => B('ggsearch', 'google.com/search?q=best+running+shoes', `
      <div class="fg-ghead"><span class="fg-glogo"><i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i></span><div class="fg-gsearch"><b id="fg-gquery"></b><i class="fg-caret"></i></div></div>
      <div class="fg-gtabs"><span class="on">All</span><span>Shopping</span><span>Videos</span><span>News</span><span>Maps</span></div>
      <div class="fg-gres">
        <div class="fg-gad"><div class="fg-gad-top"><span class="fg-ad-pill">Sponsored</span><span>fitpulse.example</span></div><a class="fg-gtitle">FitPulse Running Shoes — Built for Daily Miles</a><p>Lightweight cushioning, breathable knit upper and all-day comfort. Free shipping on selected styles.</p><div class="fg-gsitelinks"><span>Shop now</span><span>Best sellers</span><span>Size guide</span><span>Reviews</span></div></div>
        <div class="fg-gorganic"><span class="fg-gsite">runnerworld.example › guides</span><a class="fg-gtitle small">How to pick your first pair of running shoes</a><p>Stack height, drop and how to try shoes before you buy…</p></div>
        <div class="fg-gorganic"><span class="fg-gsite">runningclub.example › tips</span><a class="fg-gtitle small">Cushioning vs stability: what actually matters</a><p>A practical guide based on your stride and weekly mileage…</p></div>
      </div>
      <div class="fg-gnote" id="fg-gnote">Top result is a search ad · Marked Sponsored with sitelinks</div>`);
    V.gg_display = () => B('ggdisplay', 'dailyread.example › sleep-habits', `
      <div class="fg-art"><span class="fg-art-tag">Health · Sleep</span><h4>10 small habits for better sleep</h4><div class="fg-art-meta">By Maya Lin · 6 min read</div>
        <div class="fg-art-cols"><div class="fg-art-text"><p>Small changes to your evening routine can make a noticeable difference…</p><div class="fg-skel"></div><div class="fg-skel w80"></div><div class="fg-skel"></div><div class="fg-skel w60"></div><div class="fg-skel"></div><div class="fg-skel w80"></div><div class="fg-skel"></div></div>
          <aside class="fg-disp-slot" id="fg-disp-slot"><span class="fg-disp-label">Sponsored</span><div id="fg-disp-creative"></div></aside>
        </div>
        <div class="fg-skel w80"></div><div class="fg-skel"></div><div class="fg-skel w60"></div>
      </div>`);
    V.gg_youtube = () => B('ggyoutube', 'youtube.com/watch?v=zzzz', `
      <div class="fg-yt-wrap"><div class="fg-yt-player" id="fg-yt">
        <div class="fg-yt-adbg"><div class="fg-tt-scene">${GLOW('GLOWSKIN', 'Repair while you sleep')}</div></div>
        <span class="fg-yt-adchip">Ad · GlowSkin · 30s</span>
        <div class="fg-yt-cta">Shop now <span>›</span></div>
        <button type="button" class="fg-yt-skipbtn" data-act="gg-yt-skip" disabled><span id="fg-yt-count">3</span>s until you can skip</button>
        <div class="fg-yt-content"><b>Now playing · 8 small habits for better sleep</b><small>▶ Playing · 0:00 / 6:12</small></div>
        <div class="fg-yt-bar"><i></i></div>
        <div class="fg-yt-ctrl">▶ 🔉 ⚙ ⛶</div>
      </div>
      <div class="fg-yt-below"><div class="fg-yt-title"><b>8 small habits for better sleep — and better skin</b><div class="fg-yt-meta"><span class="fg-yt-ava"></span><span>Daily Read</span><span>128K views · 1 day ago</span></div></div>
        <div class="fg-yt-next"><span class="fg-yt-thumb"></span><div><b>Next: A 5-minute evening wind-down</b><small>Daily Read · 4:20</small></div></div></div>
      </div>`);
    V.gg_shopping = () => B('ggshop', 'google.com/search?q=skincare+gift+set&tbm=shop', `
      <div class="fg-ghead"><span class="fg-glogo small">Shopping</span><div class="fg-gsearch"><span>skincare gift set</span></div></div>
      <div class="fg-shoppromo">Sponsored products · Product feed from Merchant Center</div>
      <div class="fg-shopgrid">
        ${[['GlowSkin Repair Serum 30ml', '¥188', 'glowskin.example', 'kv1'], ['GlowSkin 7-Day Glow Set', '¥328', 'glowskin.example', 'kv2'], ['Hydra Boost Cream 50ml', '¥159', 'luma.example', 'kv3'], ['Calm Night Mask 5-pack', '¥99', 'luma.example', 'kv4']].map((p, i) => `<button type="button" class="fg-shopcard" data-act="gg-shop-card" data-name="${p[0]}" data-note="Opening the merchant’s product page for “{name}” (illustrative)"><div class="fg-shopimg ${p[3]}"><div class="fg-bottle sm"><i></i><i></i></div><span>${i % 2 === 0 ? 'Sponsored' : '&nbsp;'}</span></div><b>${p[0]}</b><em>${p[1]}</em><small>${p[2]}</small></button>`).join('')}
      </div>
      <div class="fg-gnote" id="fg-gnote">Product images, prices, and merchants come from the Merchant Center feed</div>`);
    V.meta_fb = () => B('fgfb', 'facebook.com', `
      <div class="fg-fb-top"><b>facebook</b><span class="fg-fb-tabs"><i>Home</i><i>Friends</i><i>Watch</i></span></div>
      <div class="fg-fb-post"><div class="fg-fb-head"><span class="fg-avatar fb">G</span><div><b>GlowSkin</b><small>Sponsored · 🌐</small></div><span class="fg-fb-more">···</span></div>
        <p class="fg-fb-copy">A fresh start for your skin. Meet the Repair Serum that works while you sleep. ✨</p>
        <div class="fg-fb-media"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><b>GLOWSKIN</b><small>Repair Serum · overnight ritual</small><span class="fg-fb-video">▶ 0:12 · Autoplay (illustrative)</span></div>
        <div class="fg-fb-link"><div><small>glowskin.example › serum</small><b>GlowSkin Repair Serum — The overnight reset</b></div><span class="fg-fb-cta">Shop Now</span></div>
        <div class="fg-fb-stats"><span id="fg-fb-likes">👍❤️ 2.1K</span><span>148 comments · 36 shares</span></div>
        <div class="fg-fb-actions"><button type="button" data-act="fb-like" aria-pressed="false" data-on="👍 Liked" data-off="👍 Like" data-likes-on="👍❤️ 2.2K" data-likes-off="👍❤️ 2.1K">👍 Like</button><span>💬 Comment</span><span>↗ Share</span></div>
      </div>`);
    V.meta_igfeed = () => PH('ttv igfeedf', `
      <div class="fg-ig-top"><b>Instagram</b><span>♡ ✎</span></div>
      <div class="fg-ig-post"><div class="fg-ig-head"><span class="fg-avatar ig">G</span><div><b>glowskin</b><small>Sponsored</small></div><span>···</span></div>
        <div class="fg-ig-media" data-act="ig-like-media"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><b>GLOWSKIN</b><small>Repair Serum</small><i class="fg-ig-heartpop" id="fg-ig-heartpop">♥</i></div>
        <div class="fg-ig-acts"><button type="button" class="fg-ig-like" data-act="ig-like" aria-pressed="false" data-on="♥" data-off="♡">♡</button><span>💬</span><span>➤</span><span class="fg-ig-save">🔖</span></div>
        <div class="fg-ig-likes"><b id="fg-ig-count">8,420</b> likes</div>
        <p><b>glowskin</b> The overnight reset your skin has been waiting for ✨ <span>#glowreset</span></p>
        <div class="fg-ig-cta">Shop Now</div>
      </div>`);
    V.meta_igstories = () => PH('ttv igstoryf', `
      <div class="fg-story-bg"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><b>GLOWSKIN</b><small>Glow while you sleep</small></div>
      <div class="fg-story-prog"><i></i><i></i></div>
      <div class="fg-story-head"><span class="fg-avatar ig">G</span><b>glowskin</b><small>Sponsored</small><span class="fg-story-x">✕</span></div>
      <button type="button" class="fg-story-cta" data-act="ig-story-cta">Shop Now <span>↗</span></button>
      <div class="fg-story-landing"><div class="fg-story-url"><span>🔒</span>glowskin.example/serum</div><div class="fg-story-bottle"><div class="fg-bottle"><i></i><i></i></div></div><b>GlowSkin Repair Serum</b><span>¥188 · 30ml</span><a class="fg-story-buy">Add to Bag</a><button type="button" class="fg-story-back" data-act="ig-story-back">‹ Back to Story</button></div>`);
    V.meta_igreels = () => PH('ttv igreelsf', `
      <div class="fg-reel-bg"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div></div>
      <div class="fg-reel-top"><b>Reels</b><span>📷</span></div>
      <div class="fg-reel-rail"><span>♥<em>14.2K</em></span><span>💬<em>486</em></span><span>➤<em>Share</em></span><span>···</span></div>
      <div class="fg-reel-meta"><div class="fg-tt-user"><span class="fg-avatar ig sm">G</span> glowskin <span class="fg-reel-sp">Sponsored</span></div><p>Nighttime repair routine 🌙 Let your skin quietly improve while you sleep <b>#glowreset</b></p><button type="button" class="fg-reel-cta" data-act="ig-reel-cta">Shop Now ›</button></div>
      <div class="fg-reel-toast" id="fg-reel-toast">glowskin.example/serum →</div>
      <div class="fg-reel-hint">↑ Next Reel</div>
      <div class="fg-reel-bar"><i></i></div>`);
    V.amz_sp = () => B('amzsp', 'amazon.com/s?k=vitamin+c+serum', `${AMZNAV('vitamin c serum')}
      <div class="fg-amz-crumbs">Results · 1–16 of 3,000+ for “vitamin c serum”</div>
      <div class="fg-amz-list">
        <button type="button" class="fg-amz-row fg-amz-ad" data-act="amz-sp" data-note="Opening the GlowSkin Vitamin C Serum product page (illustrative)"><div class="fg-amz-thumb kv1"><div class="fg-bottle sm"><i></i><i></i></div></div><div class="fg-amz-info"><span class="fg-amz-spon">Sponsored</span><b>GlowSkin Vitamin C Serum — Brightening &amp; Hydrating, 30ml</b><div class="fg-amz-rate">★★★★☆ <small>1,284</small></div><span class="fg-amz-price">¥188.00</span><small>FREE delivery · In stock</small></div></button>
        <div class="fg-amz-row"><div class="fg-amz-thumb kv2"></div><div class="fg-amz-info"><b>LumaLeaf Hydrating Toner 200ml — Alcohol Free</b><div class="fg-amz-rate">★★★★★ <small>3,901</small></div><span class="fg-amz-price">¥96.00</span><small>FREE delivery · In stock</small></div></div>
        <button type="button" class="fg-amz-row fg-amz-ad ad2" data-act="amz-sp" data-note="Opening the GlowSkin Night Repair Cream product page (illustrative)"><div class="fg-amz-thumb kv3"><div class="fg-bottle sm"><i></i><i></i></div></div><div class="fg-amz-info"><span class="fg-amz-spon">Sponsored</span><b>GlowSkin Night Repair Cream — Overnight Barrier Care, 50ml</b><div class="fg-amz-rate">★★★★☆ <small>842</small></div><span class="fg-amz-price">¥159.00</span><small>FREE delivery · In stock</small></div></button>
      </div>
      <div class="fg-gnote" id="fg-gnote">Sponsored products mixed with organic results · CPC billing · Try clicking one</div>`);
    V.amz_sb = () => B('amzsb', 'amazon.com/s?k=glowskin', `${AMZNAV('glowskin')}
      <div class="fg-sb-card"><div class="fg-sb-copy"><span class="fg-amz-spon">Sponsored</span><b>GlowSkin</b><span>Brightening repair collection · Barrier care from morning to night</span><span class="fg-sb-link">Shop GlowSkin ›</span></div>
        <div class="fg-sb-items">${[['Repair Serum', '¥188', 'kv1'], ['UV Shield', '¥129', 'kv2'], ['Calm Mask', '¥69', 'kv3']].map(p => `<button type="button" class="fg-sb-item" data-act="amz-sb" data-name="${p[0]}" data-note="Tap {name} → Go to the product details page (illustrative)"><div class="fg-sb-thumb ${p[2]}"><div class="fg-bottle sm"><i></i><i></i></div></div><b>${p[0]}</b><span>${p[1]}</span></button>`).join('')}</div>
      </div>
      <div class="fg-amz-list"><div class="fg-amz-row"><div class="fg-amz-thumb kv4"></div><div class="fg-amz-info"><b>GlowSkin Discovery Set — 3-Step Travel Kit</b><div class="fg-amz-rate">★★★★☆ <small>512</small></div><span class="fg-amz-price">¥99.00</span><small>FREE delivery · In stock</small></div></div></div>
      <div class="fg-gnote" id="fg-gnote">Brand logo + headline + multiple product cards (often 3) · Try clicking a product</div>`);
    const DS = [
      '<div class="fg-disp-kv kv1"><div class="fg-bottle sm"><i></i><i></i></div></div><b>Wake up to glowing skin</b><span>GlowSkin Repair Serum</span><em>Shop now ›</em>',
      '<div class="fg-disp-kv kv2"><div class="fg-bottle sm"><i></i><i></i></div></div><b>Your 7-night glow ritual</b><span>Save 20% this week</span><em>Shop now ›</em>',
      '<div class="fg-disp-kv kv3"><div class="fg-bottle sm"><i></i><i></i></div></div><b>Sleep better. Glow brighter.</b><span>GlowSkin · Shop the set</span><em>Learn more ›</em>'
    ];
    function activate(k) {
      root._fgCar = null;
      if (k === 'tt_topview') {
        let n = 3; const btn = stage.querySelector('.fg-tv-skip'), cnt = stage.querySelector('#fg-tv-count');
        every(() => { if (btn.disabled && n > 0) { n--; if (n > 0) cnt.textContent = String(n); else { cnt.textContent = '0'; btn.disabled = false; btn.innerHTML = 'Skip ad ›'; } } }, 1000);
      }
      if (k === 'tt_carousel') {
        const track = stage.querySelector('#fg-car-track'), capEl = stage.querySelector('#fg-car-cap'), dotsEl = stage.querySelector('#fg-car-dots'), cards = Array.from(stage.querySelectorAll('.fg-car-card'));
        let i = 0;
        const setCar = (n) => { i = (n + cards.length) % cards.length; track.style.transform = 'translateX(-' + (i * 100) + '%)'; dotsEl.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i)); capEl.textContent = (i + 1) + ' / ' + cards.length + ' · ' + cards[i].dataset.title; };
        root._fgCar = setCar; setCar(0); every(() => setCar(i + 1), 1900);
      }
      if (k === 'tt_live') {
        const msgs = ['Xiaolu: Does this serum really work?', 'Momo: Just ordered!', 'Kiki: The host’s skin is glowing 😍', 'Nana: Link please!', 'Azhe: Just bought 2 bottles'];
        let mi = 0, viewers = 2318;
        every(() => { viewers += 3 + Math.floor(Math.random() * 8); const el = stage.querySelector('#fg-live-viewers'); if (el) el.textContent = viewers.toLocaleString('en-US'); }, 1200);
        every(() => { const box = stage.querySelector('#fg-live-chat'); if (!box) return; const p = document.createElement('p'); p.textContent = msgs[mi++ % msgs.length]; box.appendChild(p); while (box.children.length > 3) box.removeChild(box.firstElementChild); }, 1500);
      }
      if (k === 'tt_search') {
        const q = 'glow serum', el = stage.querySelector('#fg-squery'), res = stage.querySelector('.fg-sres'); let i = 0;
        every(() => { if (i <= q.length) { el.textContent = q.slice(0, i); i++; } }, 95);
        later(() => { if (res) res.classList.add('on'); }, 1150);
      }
      if (k === 'tt_dynamic') {
        const items = Array.from(stage.querySelectorAll('.fg-dsa-item')); let i = 0;
        if (items.length) every(() => { items.forEach((x, j) => x.classList.toggle('pulse', j === i)); i = (i + 1) % items.length; }, 1200);
      }
      if (k === 'gg_search') {
        const q = 'best running shoes', el = stage.querySelector('#fg-gquery'), res = stage.querySelector('.fg-gres'); let i = 0;
        every(() => { if (i <= q.length) { el.textContent = q.slice(0, i); i++; } }, 70);
        later(() => { if (res) res.classList.add('on'); }, 1100);
      }
      if (k === 'gg_display') {
        const el = stage.querySelector('#fg-disp-creative'); let i = 0;
        const set = () => { if (!el) return; el.innerHTML = DS[i % DS.length]; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); i++; };
        set(); every(set, 1900);
      }
      if (k === 'gg_youtube') {
        let n = 3; const btn = stage.querySelector('.fg-yt-skipbtn'), cnt = stage.querySelector('#fg-yt-count');
        every(() => { if (btn.disabled && n > 0) { n--; if (n > 0) cnt.textContent = String(n); else { cnt.textContent = '0'; btn.disabled = false; btn.innerHTML = 'Skip ad ›'; } } }, 1000);
      }
    }
    stage.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-act]'); if (!b) return;
      const act = b.dataset.act;
      if (act === 'tt-like') { const on = b.classList.toggle('liked'); b.setAttribute('aria-pressed', String(on)); b.querySelector('em').textContent = on ? '12.5K' : '12.4K'; }
      else if (act === 'tt-skip') { if (!b.disabled) { const ph = stage.querySelector('.tt-topview'); if (ph) ph.classList.add('skipped'); } }
      else if (act === 'tt-boost') { const ph = stage.querySelector('.tt-spark'); const on = ph.classList.toggle('boosted'); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? b.dataset.on : b.dataset.off; }
      else if (act === 'tt-car-dot') { if (root._fgCar) root._fgCar(+b.dataset.i); }
      else if (act === 'tt-coll') { const el = stage.querySelector('#fg-coll-toast'); if (el) { el.textContent = b.dataset.note.replace('{name}', b.dataset.name); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } }
      else if (act === 'tt-lead-open') { const ph = stage.querySelector('.tt-lead'); if (ph) ph.classList.add('opened'); }
      else if (act === 'tt-lead-submit') { const ph = stage.querySelector('.tt-lead'); if (ph) ph.classList.add('submitted'); }
      else if (act === 'tt-live-buy') { b.textContent = b.dataset.done; b.classList.add('done'); }
      else if (act === 'tt-app-install') { b.disabled = true; b.textContent = b.dataset.installing; const ph = stage.querySelector('.tt-appf'); if (ph) ph.classList.add('installing'); later(() => { b.textContent = b.dataset.open; b.classList.add('open'); if (ph) ph.classList.add('done'); const nt = stage.querySelector('#fg-app-note'); if (nt) nt.textContent = b.dataset.note; }, 950); }
      else if (act === 'tt-dsa') { const el = stage.querySelector('#fg-dsa-note'); if (el) el.textContent = b.dataset.note.replace('{name}', b.dataset.name); }
      else if (act === 'gg-yt-skip') { if (!b.disabled) { const pl = stage.querySelector('.fg-yt-player'); if (pl) pl.classList.add('skipped'); } }
      else if (act === 'gg-shop-card' || act === 'amz-sp' || act === 'amz-sb') { const el = stage.querySelector('#fg-gnote'); if (el) el.textContent = b.dataset.note.replace('{name}', b.dataset.name || ''); }
      else if (act === 'fb-like') { const ph = stage.querySelector('.fgfb'); const on = ph.classList.toggle('liked'); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? b.dataset.on : b.dataset.off; const l = stage.querySelector('#fg-fb-likes'); if (l) l.textContent = on ? b.dataset.likesOn : b.dataset.likesOff; }
      else if (act === 'ig-like' || act === 'ig-like-media') { const ph = stage.querySelector('.igfeedf'); const on = ph.classList.toggle('liked'); const btnL = stage.querySelector('.fg-ig-like'); if (btnL) { btnL.textContent = on ? btnL.dataset.on : btnL.dataset.off; btnL.setAttribute('aria-pressed', String(on)); } const c = stage.querySelector('#fg-ig-count'); if (c) c.textContent = on ? '8,421' : '8,420'; }
      else if (act === 'ig-story-cta') { const ph = stage.querySelector('.igstoryf'); if (ph) ph.classList.add('landing'); }
      else if (act === 'ig-story-back') { const ph = stage.querySelector('.igstoryf'); if (ph) ph.classList.remove('landing'); }
      else if (act === 'ig-reel-cta') { const ph = stage.querySelector('.igreelsf'); if (ph) ph.classList.add('clicked'); }
    });
    function renderPlatforms() {
      plats.innerHTML = PLATFORMS.map(p => '<button type="button" role="tab" data-p="' + p.k + '" aria-selected="' + (p.k === curP) + '" class="' + (p.k === curP ? 'on' : '') + '"><b>' + p.name + '</b><span>' + p.sub + '</span></button>').join('');
      $$('button', plats).forEach(b => b.addEventListener('click', () => { if (curP === b.dataset.p) return; curP = b.dataset.p; curK = ITEMS.find(i => i.p === curP).k; renderAll(); }));
    }
    function renderFormats() {
      fmts.innerHTML = ITEMS.filter(i => i.p === curP).map(i => '<button type="button" role="tab" data-k="' + i.k + '" aria-selected="' + (i.k === curK) + '" class="' + (i.k === curK ? 'on' : '') + '"><span>' + i.name + '</span><em>' + i.en + '</em></button>').join('');
      $$('button', fmts).forEach(b => b.addEventListener('click', () => { if (curK === b.dataset.k) return; curK = b.dataset.k; renderAll(); }));
    }
    function renderAll() {
      clearFg();
      renderPlatforms(); renderFormats();
      const it = ITEMS.find(i => i.k === curK) || ITEMS[0];
      const p = PLATFORMS.find(x => x.k === it.p) || PLATFORMS[0];
      const list = ITEMS.filter(i => i.p === it.p);
      const idx = list.indexOf(it) + 1;
      stage.innerHTML = V[curK] ? V[curK]() : '';
      info.innerHTML = '<span class="fg-info-tag">' + it.tag + '</span><h4>' + it.name + ' <span>' + it.en + '</span></h4><p class="fg-info-sub">' + it.sub + '</p><dl><div><dt>Where it appears</dt><dd>' + it.where + '</dd></div><div><dt>Demo highlights</dt><dd>' + it.demo + '</dd></div><div><dt>When to use · What to measure</dt><dd>' + it.watch + '</dd></div></dl>';
      dots.innerHTML = ITEMS.map(i => '<i class="' + (i.k === it.k ? 'on ' : '') + (i.p === it.p ? 'cur' : '') + '"></i>').join('');
      cap.textContent = p.name + ' · ' + it.name + ' (' + it.en + ') · ' + idx + ' / ' + list.length + ' · Illustrative animation · not an official screenshot';
      activate(curK);
    }
    id('fg-replay').addEventListener('click', renderAll);
    id('fg-next').addEventListener('click', () => {
      const n = ITEMS[(ITEMS.findIndex(i => i.k === curK) + 1) % ITEMS.length];
      curK = n.k; curP = n.p; renderAll();
    });
    renderAll();
  })();

  // initial UI state
  updateProgressUI();
})();
