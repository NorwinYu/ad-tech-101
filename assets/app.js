/* ============================================================
   广告技术 101 · 互动教程 — interactions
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
     1. 全局：滚动进度 / 侧栏高亮 / reveal / 回顶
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
    link.textContent = '→ 继续上次：' + label;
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
     2. M01 广告生态
     ============================================================ */
  const ECO = {
    advertiser: {
      tag: '广告主 · Advertiser', title: '广告主（品牌 / 商家 / App）',
      body: '愿意为流量和转化付钱的一方。目标可以是卖货、拿线索、App 拉新，或者只是让更多人知道。',
      list: ['定义目标：曝光、点击、购买、注册、安装……', '给出预算、出价、受众与素材', '提供落地页（网站 / App / 表单）', '看数据决定：加投、缩量，还是换素材'],
      tryNote: '站在广告主的角度：花 1 万块，带回来多少订单 / 客户才是关键。'
    },
    agency: {
      tag: '代理商 · Agency', title: '代理商 / 代投团队',
      body: '替广告主操盘投放账户的专业团队：做媒介采购、素材创意、日常调优，通常按月费或投放额抽成。',
      list: ['帮广告主制定投放策略与预算分配', '在多个平台开户、搭建账户、调优', '制作素材、写文案、做报表', '在广告主和平台之间传话：要政策、要支持、要优惠'],
      tryNote: '很多品牌的广告由代理代投；平台对接客户技术与投放时，打交道的不少就是代理。'
    },
    platform: {
      tag: '平台 · 媒体 / Publisher', title: '平台（例如 TikTok、Google、Meta）',
      body: '拥有用户注意力的一方，同时提供“投放后台”：广告主在这里设目标、出价、选人、看报表。',
      list: ['把内容/社交/搜索里的广告位变现', '用拍卖决定每次曝光给哪条广告', '收集点击、转化等数据，做归因、防作弊、出报表', '提供 Pixel / SDK / Events API 等工具给广告主接入'],
      tryNote: '平台要平衡三方：广告主觉得有效、用户体验能接受、自己的收入最大化。'
    },
    user: {
      tag: '用户 · User / Audience', title: '用户（受众）',
      body: '刷到广告、可能点进去、买或不买的人。他们付出注意力和数据（在同意的前提下），换取内容和商品信息。',
      list: ['产生曝光、点击、停留、加购、购买等行为', '决定数据长什么样：同意 / 拒绝追踪、是否屏蔽广告', '平台靠他们赚钱，广告主靠他们成交', '隐私规则保护的对象：ATT、GDPR、CCPA'],
      tryNote: '所有技术指标，最终都是对“用户行为”的近似测量。别忘了屏幕后面是一个真实的人。'
    },
    data: {
      tag: '数据 / 归因 · Data', title: '数据与归因工具（MMP、分析、标签管理）',
      body: '帮广告主“记账”的角色：记录点击和转化、把功劳分给广告、校验数据。常见的有 MMP（AppsFlyer、Adjust）、网站分析（GA4）、标签管理（GTM、Tealium）。',
      list: ['MMP：移动 App 的安装与 in-app 事件归因，防作弊', '网站分析：看访问、转化、渠道来源', '标签管理：统一管理 Pixel/代码、控制加载顺序（如 Adobe Launch、Tealium、GTM）', '归因与对账、实验：告诉广告主真实增量是多少'],
      tryNote: '这就是“埋点 / 归因 / A-B 实验”的主战场——也是本教程后半段的重点。'
    }
  };
  const ecoInfo = id('eco-info');
  if (ecoInfo) {
    const defaultEco = '<span class="who">先认人，再做事</span><h4>点左边图里的角色</h4><p>广告生态里没有“一个人把钱赚完”。广告主出钱，平台出流量，用户出注意力，中间还有代理和归因工具来服务、记账。</p><ul><li><strong>钱</strong>：广告主 → 平台</li><li><strong>曝光 / 点击</strong>：平台 → 用户</li><li><strong>数据</strong>：用户行为 → 平台 / 归因工具 → 广告主</li></ul><div class="try">想快速理解一个新词？先问：它在这张图里替谁干活？</div>';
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
     3. M02 投放全流程
     ============================================================ */
  const JOURNEY = [
    { short: '目标', emoji: '🎯', title: '定目标：到底想要什么结果？', text: '卖货（成交）、拿线索、拉新安装，还是只想让更多人知道？目标决定后面优化哪个事件、按什么方式计费、怎么衡量成功。', eg: '例：一双 $49.99 的洞洞鞋做新客首单 → 目标选「成交」，优化事件 = Purchase（TikTok 旧名 CompletePayment）。' },
    { short: '预算', emoji: '💳', title: '设预算与出价：愿意花多少钱', text: '日预算 / 总预算是“最多花多少”，出价是“为了想要的行动愿意付多少”。出价方式会决定平台怎么帮你抢曝光（见模块 05）。', eg: '例：每天预算 ¥1,000，oCPM 出价 ¥20（每笔购买的目标成本）。' },
    { short: '定向', emoji: '🎛️', title: '选人：给谁看、不给谁看', text: '用地域、年龄、兴趣、行为、自定义名单、相似受众来圈人；也别忘了排除已购用户。', eg: '例：女性 18–34 岁、对时尚/购物感兴趣、近 30 天看过商品页但未购买；排除 30 天内已购。' },
    { short: '素材', emoji: '🎨', title: '做素材与落地页：用什么吸引、到哪里接住', text: '素材负责让人停下并点击（CTR），落地页负责让人愿意加购/下单（CVR）。两者要一致：视频说什么，页面就有什么。', eg: '例：15 秒视频前 3 秒展示「冬日新款，满 2 双 8 折」→ 点击进同款商品页，首屏有折扣和尺码。' },
    { short: '竞价', emoji: '⚖️', title: '竞价与曝光：广告系统决定“这次给谁”', text: '用户打开 App 的一瞬间，平台用 eCPM 给候选广告排序：出价 × 预估点击率 × 预估转化率。赢的广告被展示，同时预算计入消耗。', eg: '例：你和 2 个对手抢同一次曝光，你的 eCPM ¥52 > A ¥45 > B ¥38 → 曝光给你。' },
    { short: '点击', emoji: '👆', title: '用户点击，进入落地页', text: '点击会产生 CPC 消耗（按点击计费时）。URL 上通常会带上 click ID（TikTok 是 ttclid）和 UTM 参数，用来把这次点击和后续转化串起来。', eg: '例：用户点进商品页，URL = /p/classic-clog?cid=001&ttclid=…；页面 JS 将 ttclid 写入 cookie。' },
    { short: '转化', emoji: '🛒', title: '落地页里的转化：加购、结账、购买', text: '用户的每一步行为都由埋点上报给平台和你的分析工具：Pageview、ViewContent、AddToCart、InitiateCheckout、Purchase……参数（value、content_id、currency）必须准确。', eg: '例：用户选尺码 → 加购（AddToCart）→ 去结账（InitiateCheckout）→ 填写支付 → 购买（Purchase，value=49.99）。' },
    { short: '归因', emoji: '🧾', title: '归因：这笔订单算谁的？', text: '平台把这次支付和之前的点击/曝光关联合并，决定归给哪条广告、哪个素材、哪个计划。归因窗口、点击/曝光模型不同，结果就不同。', eg: '例：归因窗口内最后一次点击来自 TikTok 广告 → 记 1 个 Purchase；服务端和浏览器同时报也按 event_id 只算 1 单。' },
    { short: '复盘', emoji: '🔄', title: '复盘与优化：再跑一圈', text: '看数据找问题：是素材不吸睛、落地页不转化、受众太泛、还是事件没上报？每次只改一个变量，跑够样本（通常要几天）再判断；平台也会持续学习转化样本。', eg: '例：CTR 只有 0.8% → 换前 3 秒钩子；CVR 太低且加购多 → 优化价格/运费展示；ROAS 高但退款多 → 看净收入与复购。' }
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
      id('j-play').textContent = '▶ 自动播放';
      id('j-play').classList.remove('on');
    }
    id('j-prev').addEventListener('click', () => { stopPlay(); go(cur - 1); });
    id('j-next').addEventListener('click', () => { stopPlay(); go(cur + 1); });
    id('j-play').addEventListener('click', () => {
      if (timer) { stopPlay(); return; }
      if (cur === JOURNEY.length - 1) cur = 0;
      id('j-play').textContent = '⏸ 暂停';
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
     4. M03 账户结构树
     ============================================================ */
  const TREE = {
    campaign: {
      tag: '第一层 · Campaign', title: '广告系列 Campaign',
      text: '一个系列 = 一个业务目标 + 一份总预算。这一层决定了“平台帮你优化什么”。',
      list: ['目标：曝光 / 流量 / 成交 / 线索 / App 安装', '总预算与排期（天天花 vs 一次性）', '同一系列下所有广告组共享这个目标'], 
      eg: '例（TikTok）：「Campaign」目标选“网站转化”，日预算 ¥1,000。'
    },
    adgroup: {
      tag: '第二层 · Ad Group / Ad Set', title: '广告组 Ad Group / Ad Set',
      text: '决定“给谁看、在哪儿看、愿意出多少钱、优化哪个事件”。这一层最常被调。',
      list: ['受众：地域、年龄、兴趣、行为、相似/再营销、排除', '版位：TikTok 推荐流、Pangle、搜索等（看平台）', '出价方式 + 优化事件：CPC / oCPM / 转化目标', '单组预算、排期、频控等'],
      eg: '例：女性 18–34 岁 + 时尚兴趣；版位 TikTok；优化事件 “Purchase”；oCPM 出价 ¥20。'
    },
    ad: {
      tag: '第三层 · Ad', title: '广告 Ad',
      text: '用户真正看到的东西：视频/图片/标题/按钮，以及点击后去哪。',
      list: ['创意素材：视频、图片、轮播、Spark Ads 等', '文案、标题、CTA 按钮（Shop Now / Learn More）', '落地页：商品页、专题页、App Store 或表单', '同时投多条素材，让平台做 A/B 学习'],
      eg: '例：3 条 15 秒视频 + 标题「冬季新款，满 2 双 8 折」→ 落地到同款商品页。'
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
     5. M04 计费与竞价
     ============================================================ */
  (function initAuction() {
    const bidEl = id('auc-bid'); if (!bidEl) return;
    const modes = {
      cpm: { label: '千次曝光出价', bid: 40, min: 5, max: 200, step: 1, unit: '元 / 千次' },
      cpc: { label: '点击出价', bid: 1.5, min: 0.2, max: 10, step: 0.1, unit: '元 / 点击' },
      cpa: { label: '转化出价', bid: 20, min: 1, max: 100, step: 1, unit: '元 / 转化' }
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
      if (mode === 'cpm') { ecpm = bid; eq = 'eCPM = CPM 出价 = ¥' + bid.toFixed(2); }
      else if (mode === 'cpc') { ecpm = bid * ctr * 1000; eq = 'eCPM = 点击出价 ' + bidOut(bid) + ' × pCTR ' + (ctr * 100).toFixed(1) + '% × 1000'; }
      else { ecpm = bid * ctr * cvr * 1000; eq = 'eCPM = 转化出价 ' + bidOut(bid) + ' × pCTR ' + (ctr * 100).toFixed(1) + '% × pCVR ' + (cvr * 100).toFixed(1) + '% × 1000'; }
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
      out.textContent = '调好左边参数，点“开始竞价”，看谁抢到这次曝光。';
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
        out.innerHTML = '🏆 你赢了！你的 eCPM ¥' + r.ecpm.toFixed(1) + ' > A ¥45 > B ¥38，这次曝光给你。';
        $('.bid-row.you').classList.add('win');
      } else {
        out.className = 'arena-result lose';
        out.innerHTML = '这次没抢到：对手 A 的 eCPM ¥45 最高。把出价、pCTR 或 pCVR 提上来再试。';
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
     6. M05 指标实验室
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
     7. M06 定向与人群
     ============================================================ */
  const AUD = [
    { name: '泛投 / 系统扩量', width: 100, val: '1000 万', desc: '不额外限定兴趣，让平台根据转化目标自己找人，边投边学。', need: '无硬性数据要求（有 Pixel / SDK 回传转化，系统才学得快）。', eg: '新品冷启动，想快速拿到转化样本；或把大部分探索交给平台自动投放。', pit: '前期的学习成本较高、结果波动大；素材与事件质量决定它学得快不快。' },
    { name: '兴趣 / 行为', width: 36, val: '360 万', desc: '按用户的兴趣标签、看过的内容、买过的品类来定向。', need: '平台自带的行为数据，不需要你自己的名单。', eg: '「最近看过运动鞋 / 近期有电商购买行为」的女性用户。', pit: '条件堆太多 → 人群过窄、CPM 变贵、学习样本不足。' },
    { name: '相似受众 Lookalike', width: 12, val: '120 万', desc: '用一组“种子用户”（如已购客户）的画像，找平台上和 TA 们相似的人。', need: '高质量种子：各平台最低数量不同，通常几百到几千条；可来自邮箱/手机号哈希或 Pixel 人群。', eg: '上传 2,000 名已购客户 → 生成 1% 相似受众用来扩量。', pit: '种子质量差（比如抽奖参与者）→ 扩出来的人也不精准；受众太大/太小都不好。' },
    { name: '再营销 Retargeting', width: 5, val: '50 万', desc: '把和你有过互动的人再拉回来：看过商品、加购未买、注册未付。', need: 'Pixel / SDK 收集的站内行为，或你自己上传的名单。', eg: '「过去 7 天加购但未购买」→ 发优惠券或展示同款商品。', pit: '窗口别太长（人群会过时）；频次太高会打扰用户；记得排除已购。' },
    { name: '排除 Exclusion', width: 8, val: '80 万', desc: '不给他们看：已购、已注册、内部员工、已退订。', need: '自己的客户/订单名单，或 Pixel 的 Purchase 人群。', eg: '把「过去 30 天已购」的人从新客广告中排除，避免重复花钱。', pit: '排除人群太大 → 可投的人太少或偏；名单要记得更新。' }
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
      info.innerHTML = '<div class="ai-k">人群层 ' + (i + 1) + ' / ' + AUD.length + ' · 示意规模 ' + a.val + '</div><h4>' + a.name + '</h4><p>' + a.desc + '</p><div class="ai-label">需要什么数据</div><div class="ai-val">' + a.need + '</div><div class="ai-label">例子</div><div class="ai-val">' + a.eg + '</div><div class="ai-label">常见坑</div><div class="ai-val">' + a.pit + '</div>';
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
     8. M07 归因
     ============================================================ */
  (function initAttribution() {
    const bar = id('credit-bar'); if (!bar) return;
    const TOUCH = [
      { day: 0, ch: 'TikTok', kind: 'click', name: 'TikTok 广告点击', cls: 'click' },
      { day: 2, ch: 'Google Ads', kind: 'click', name: 'Google 广告点击', cls: 'click' },
      { day: 4, ch: 'Meta', kind: 'view', name: 'Meta 广告曝光', cls: 'view' },
      { day: 5, ch: 'Purchase', kind: 'purchase', name: '下单购买', cls: 'purchase' }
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
        if (eClicks.length) return '<b>末次点击（Last-click）</b>：在 ' + clickWindow + ' 天点击窗口内，最后一次可归因的点击是 <b>' + eClicks[eClicks.length - 1].ch + '（Day ' + eClicks[eClicks.length - 1].day + '）</b>，它拿走 100% 功劳。' + (eClicks.length > 1 ? '更早的 TikTok 点击在窗口内，但“末次”优先，分不到。' : '');
        return '<b>末次点击（Last-click）</b>：' + clickWindow + ' 天点击窗口内<strong>没有任何可归因的点击</strong>（最近一次点击在 Day 2，距购买 3 天）→ 这笔订单记为自然 / 未归因。把窗口调到 3 天以上，Google Ads 才会重新拿到功劳。';
      }
      if (model === 'first') {
        if (eClicks.length) return '<b>首次点击（First-click）</b>：在 ' + clickWindow + ' 天点击窗口内，最早的一次点击是 <b>' + eClicks[0].ch + '（Day ' + eClicks[0].day + '）</b>，它拿走 100% 功劳。' + (eClicks.length === 1 && clickWindow < 5 ? 'TikTok 的 Day 0 点击已经超出 ' + clickWindow + ' 天窗口，不算。' : '');
        return '<b>首次点击（First-click）</b>：' + clickWindow + ' 天窗口内没有符合条件的点击 → 未归因。';
      }
      if (model === 'linear') {
        const parts = [];
        eClicks.forEach(t => parts.push(t.ch + '（Day ' + t.day + ' 点击）'));
        eViews.forEach(t => parts.push(t.ch + '（Day ' + t.day + ' 曝光）'));
        if (parts.length) return '<b>线性（Linear）</b>：窗口内 ' + parts.length + ' 个有效触点平分 100% 功劳 → ' + parts.join(' + ') + '，各得 <b>' + (100 / parts.length).toFixed(1) + '%</b>。这还取决于“曝光算不算触点”——各平台/各模型口径不同。';
        return '<b>线性（Linear）</b>：窗口内没有任何有效触点 → 未归因。';
      }
      if (eViews.length) return '<b>曝光归因（View-through）</b>：Day 4 的 Meta <strong>曝光</strong>距购买 1 天，恰好落在 ' + VIEW_WINDOW + ' 天曝光窗口内 → Meta 拿走 100% 功劳。用户<strong>没有点</strong> Meta 广告也算——这就是 view-through 与其他模型的巨大差异。注意：真实平台大多“点击优先”，窗口内有有效点击（这里是 Day 2 的 Google）时，曝光通常拿不到功劳；这里单独演示曝光规则。';
      return '<b>曝光归因（View-through）</b>：没有落在曝光窗口内的曝光 → 未归因。';
    }
    function render() {
      id('attr-window-out').textContent = clickWindow + ' 天';
      // timeline
      id('attr-timeline').innerHTML = TOUCH.map(t => {
        const isPurchase = t.kind === 'purchase';
        const ok = !isPurchase && elig(t);
        const extra = isPurchase ? '' : (ok ? 'eligible' : 'excluded');
        let tag, tagCls = '';
        if (isPurchase) tag = '🎯 目标事件';
        else if (t.kind === 'click') tag = ok ? '✓ 在点击窗口内' : '✗ 超出点击窗口';
        else tag = ok ? '✓ 在曝光窗口内' : '✗ 超出曝光窗口';
        if (!isPurchase && !ok) tagCls = 'bad';
        return '<div class="atp ' + t.cls + ' ' + extra + '"><div class="dot"></div><div class="ad">' + t.name + '</div><div class="dd">Day ' + t.day + '</div><div class="tt ' + tagCls + '">' + tag + '</div></div>';
      }).join('');
      // credits
      const cr = credits();
      const order = ['TikTok', 'Google Ads', 'Meta', 'none'];
      const names = { 'TikTok': 'TikTok', 'Google Ads': 'Google Ads', 'Meta': 'Meta', 'none': '未归因' };
      const cls = { 'TikTok': 'tiktok', 'Google Ads': 'google', 'Meta': 'meta', 'none': 'none' };
      const segs = order.filter(k => (cr[k] || 0) > 0.01);
      bar.innerHTML = segs.map(k => '<div class="cs ' + cls[k] + '" data-p="' + cr[k] + '" style="width:0%">' + (cr[k] >= 11 ? names[k] + ' ' + Math.round(cr[k]) + '%' : '') + '</div>').join('');
      requestAnimationFrame(() => { requestAnimationFrame(() => { $$('.cs', bar).forEach(el => { el.style.width = el.dataset.p + '%'; }); }); });
      id('attr-verdict').innerHTML = verdict(cr) + '<br><span class="hint">提示：拖动“点击归因窗口”滑块，看 Day 0 / Day 2 的点击什么时候失效。</span>';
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
     9. M08 数据链路：pipeline / dedupe / ttclid trail
     ============================================================ */
  const PIPE = {
    pixel: {
      stages: [
        { k: '01 · 触发', t: '页面里的 JS', d: 'ttq.load(像素ID); ttq.track("Purchase", {value, currency})' },
        { k: '02 · 传输', t: '浏览器 HTTPS POST', d: 'analytics.tiktok.com/api/v2/pixel，带 event_id、context.ad.callback(ttclid)、匿名 ID' },
        { k: '03 · 接收', t: 'TikTok 像素服务', d: '校验、去重、入库（同一个 event_id 只算一次）' },
        { k: '04 · 结果', t: '事件管理 & 报表', d: '归因到广告/素材/系列，可作为优化事件' }
      ],
      note: '✅ 优点：接入快，能拿到 ttclid、URL、referrer 等页面上下文。<br>⚠️ 缺点：会被 adblock / ITP / 未同意 consent / 慢网速影响；SDK 加载慢或页面跳太快时，首屏事件很容易漏。'
    },
    server: {
      stages: [
        { k: '01 · 触发', t: '你的服务器', d: '订单支付成功，服务端组装事件：event、event_id、event_time、value、currency、hashed email…' },
        { k: '02 · 传输', t: 'HTTPS POST → Events API', d: 'business-api.tiktok.com（带 access token），可带 ttclid / 哈希邮箱/手机作为匹配字段' },
        { k: '03 · 接收', t: 'TikTok Events API', d: '与 Pixel 的同一事件按 event_id 去重' },
        { k: '04 · 结果', t: '归因 & 报表', d: '更稳定，可补报失败事件、支持离线转化' }
      ],
      note: '✅ 优点：不受浏览器拦截，数据更全；可补报与离线转化；可传哈希后的邮箱/手机。<br>⚠️ 缺点：要维护 access token、字段映射、服务端埋点与安全存储；如果请求里没带 ttclid，仍然无法归因到点击。'
    },
    app: {
      stages: [
        { k: '01 · 触发', t: 'App 内事件', d: '安装、注册、试用、付费、订阅…' },
        { k: '02 · 传输', t: 'SDK → MMP', d: 'AppsFlyer / Adjust / Branch 等收集设备信息与事件，再回传给广告平台' },
        { k: '03 · 接收', t: 'MMP + 平台', d: '安装归因、in-app 事件回传、防作弊（作弊点击/假安装）' },
        { k: '04 · 结果', t: 'SKAN / 平台报表', d: 'iOS 受 ATT 授权影响；被拒后依赖 SKAdNetwork / AdAttributionKit 的聚合与延迟数据' }
      ],
      note: '✅ 优点：App 内行为最全；MMP 解决跨渠道归因与反作弊。<br>⚠️ 缺点：iOS ATT 之后个人级数据受限，SKAN 有延迟、转化窗口与隐私阈值，App 广告归因越来越“模糊”。'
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
        res.innerHTML = '结果：同一个 event_id → 去重后算 <b>1 单</b>';
        id('dedupe-note').innerHTML = '正确：浏览器和服务端用<strong>同一个 event_id</strong>。平台按 event_id 去重，只计 1 次购买。';
        extra.style.display = 'none';
      } else {
        idA.textContent = 'evt_9f2a-7c'; idB.textContent = 'evt_9f2a-b3';
        tokPix.classList.add('diff'); tokSrv.classList.add('diff');
        res.className = 'dt-result two';
        res.innerHTML = '结果：event_id 不一致 → 被当成 <b>2 单</b>（重复计入）';
        id('dedupe-note').innerHTML = '事故：同一次购买被算两次 → CPA 看起来更低、ROAS 虚高、优化模型学到假信号。修复：把 event_id 作为两边共享的唯一键。';
        extra.style.display = 'none';
      }
      $$('#dedupe-toggle button').forEach(x => x.classList.toggle('active', (x.dataset.same === 'yes') === same));
    }
    $$('#dedupe-toggle button').forEach(b => b.addEventListener('click', () => { same = b.dataset.same === 'yes'; renderDedupe(); }));
    renderDedupe();

    // ttclid trail
    let trailMode = 'good';
    function renderTrail() {
      const stops = ['落地页', '品类页', '商品页', '结账页'];
      const good = trailMode === 'good';
      id('trail').innerHTML = stops.map((name, i) => {
        const ok = good || i === 0;
        const badge = good ? '✓ ttclid 已带上' : (i === 0 ? '✓ 从 URL 读到 ttclid' : '✗ 无 callback，丢失');
        const note = good ? (i === 0 ? '读 URL → 写第一方 cookie' : '从 cookie 读 → 放 context.ad.callback') : (i === 0 ? '只在落地页读了 URL' : 'URL 没有 ttclid，代码也没去读 cookie');
        return '<div class="trail-stop ' + (ok ? '' : 'lost') + '"><div class="ts-day">' + (i === 0 ? 'Day 0 · 广告点击' : '站内第 ' + i + ' 步') + '</div><div class="ts-name">' + name + '</div><span class="ts-badge ' + (ok ? 'ok' : 'lost') + '">' + badge + '</span><span class="ts-note">' + note + '</span></div>';
      }).join('');
      id('trail-note').innerHTML = good
        ? '✅ 落地页把 URL 里的 ttclid 写入第一方 cookie；之后每个页面的事件都从 cookie 取出它，放进 <code>context.ad.callback</code>。点击标识一路接力到 Purchase，才能归因。'
        : '❌ 只在落地页读 URL：用户跳到下一页，URL 不再带 ttclid，之后的事件就没有 callback 了。<strong>即使 cookie 里还存着 ttclid 也没用</strong>——代码根本没去读它。这就是实测中某鞋类品牌独立站的现象，会让跨页归因断链。';
      $$('#trail-toggle button').forEach(x => x.classList.toggle('active', x.dataset.trail === trailMode));
    }
    $$('#trail-toggle button').forEach(b => b.addEventListener('click', () => { trailMode = b.dataset.trail; renderTrail(); }));
    renderTrail();
  })();

  /* ============================================================
     10. M09 隐私与同意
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
      id('cm-attr').textContent = t ? '100%（仅限已同意用户，示意）' : '0%';
      id('cm-bar-tiktok').style.width = t ? '100%' : '0%';
      id('cm-bar-attr').style.width = t ? '100%' : '0%';
      id('consent-note').innerHTML = t
        ? '<strong>同意后：</strong>TikTok Pixel 与 Pinterest、Reddit、Microsoft Ads、TTD、Amazon Ads 等一起加载，TikTok 开始收到页面事件。多数站点在用户接受 cookie 之后才会出现这些标签——所以“同意率”直接影响可归因的流量规模。'
        : '<strong>同意前：</strong>页面只触发了 Meta、Google Ads、GTM 等基础标签，<strong>TikTok Pixel 还没加载</strong>——这就是为什么站点“看着有 Pixel”，报表里却可能没有 TikTok 的归因转化。';
    }
    $$('#consent-toggle button').forEach(b => b.addEventListener('click', () => { state = b.dataset.consent; render(); }));
    render();
  })();

  /* ============================================================
     11. M10 排障实验室
     ============================================================ */
  const CASE = [
    {
      q: '广告主说：TikTok 后台 120 单，自家 GA4 只归给 TikTok 80 单。你第一步做什么？',
      opts: [
        { t: '立即建议客户把出价降低 40%', ok: false },
        { t: '先对齐口径：转化定义、归因模型、归因窗口、时区、退款规则', ok: true },
        { t: '直接告诉客户“平台数据不会错”', ok: false },
        { t: '把 Pixel 删了重新装一遍', ok: false }
      ],
      explOk: '对。口径不对齐，后面的对账都是白做。先把“平台的 120 单”和“客户的 80 单”定义成同一件事。',
      explNo: '先别改投放、也别重装埋点。第一步一定是口径对齐——双方的转化定义、归因窗口、时区、退款规则可能根本不同。'
    },
    {
      q: '对齐口径后，差异大部分能用“平台含 1 天曝光归因、按点击日统计”解释；但抽样 20 个订单号时，发现有 3 个订单在 TikTok 事件日志里出现了两条 Purchase。接下来优先查什么？',
      opts: [
        { t: '对比这几单的 Pixel 与 Events API payload：event_id 是否一致，感谢页刷新或服务端重试是否生成了新 ID', ok: true },
        { t: '把出价减半，再看一周', ok: false },
        { t: '把归因窗口直接改成 30 天', ok: false },
        { t: '换一批素材', ok: false }
      ],
      explOk: '对。口径差异用规则对齐即可；“同一订单两条 Purchase”是真正的工程问题，最常见的根因是两条链路的 event_id 不一致，或刷新 / 重试时重新生成了 ID。',
      explNo: '投放动作（出价、素材、窗口）改变不了“同一订单被报两次”的事实。差异已经定位到数据链路，就该拿订单样本去比对两条链路的 event_id。'
    },
    {
      q: '修好 event_id 后，客户又问：“为什么 Pixel 和 Events API 都报 Purchase，TikTok 只算 1 单？” 你怎么回答？',
      opts: [
        { t: '这是平台 bug，吞了一半转化', ok: false },
        { t: '因为两个请求用了同一个 event_id，平台按 event_id 去重，同一次购买只算一次——这是正确行为', ok: true },
        { t: '必须删掉其中一个，否则永远只能算 1 单', ok: false },
        { t: '把两个事件改成不同的名字，就能算 2 单', ok: false }
      ],
      explOk: '正确。双路径上报时用同一个 event_id 去重是标准做法；如果 event_id 不一致，才会被当成两单、导致转化虚高。',
      explNo: '平台只算 1 单恰恰是去重生效：两次上报共享同一个 event_id = 同一次购买。删掉一边会少一层数据覆盖；改成两个不同的 event_id 才会变成重复计入。'
    }
  ];
  (function initCase() {
    const box = id('case-box'); if (!box) return;
    let qIdx = 0, chosen = null, done = false;
    function render() {
      if (done) {
        box.innerHTML = '<div class="case-final"><div class="big">🎉</div><h4>排查完成：这条路径可以背下来</h4><p><strong>口径 → 样本 → 链路 → 去重 → 证据与修复</strong><br>先定义同一件事，再找差异发生在哪一段，最后用 event_id / ttclid / 事件日志作为证据。</p><button class="btn primary small" id="case-restart" type="button">↺ 再走一遍</button></div>';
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
        fb += '<div class="case-next">' + (right ? '<button type="button" class="btn primary small" id="case-next">' + (qIdx === CASE.length - 1 ? '完成排查 →' : '下一步 →') + '</button>' : '<button type="button" class="btn small" id="case-retry">再想想，重选一次</button>') + '</div>';
      }
      box.innerHTML = '<div class="case-steps">' + steps + '</div><div class="hint" style="font-weight:700;margin-bottom:4px">第 ' + (qIdx + 1) + ' / ' + CASE.length + ' 步</div><div class="case-q">' + q.q + '</div><div class="case-opts">' + opts + '</div>' + fb;
      $$('.case-opt', box).forEach(b => b.addEventListener('click', () => { if (chosen !== null) return; chosen = +b.dataset.o; render(); }));
      const next = id('case-next'); if (next) next.addEventListener('click', () => { if (qIdx === CASE.length - 1) { done = true; } else { qIdx++; chosen = null; } render(); });
      const retry = id('case-retry'); if (retry) retry.addEventListener('click', () => { chosen = null; render(); });
    }
    render();
  })();

  /* ============================================================
     M03 广告系统内部动画：一条广告怎么被选出来
     ============================================================ */
  (function initAdSim() {
    const root = id('adsim'); if (!root) return;
    const phone = id('phone'), adSlot = id('ad-slot');
    const candsEl = id('sim-cands');
    const D = (a, b) => a * b;

    /* 5 条示意候选广告（全部按转化出价；eCPM = 出价 × pCTR × pCVR × 1000） */
    const SIM_ADS = [
      { id: 'fitpulse', name: 'FitPulse 健身 App', bid: 12, pctr: 2.8, pcvr: 3.1, eligible: true },
      { id: 'glowskin', name: 'GlowSkin 修护精华', bid: 20, pctr: 3.4, pcvr: 4.2, eligible: true },
      { id: 'nimbus', name: 'Nimbus 云笔记', bid: 30, pctr: 1.2, pcvr: 1.8, eligible: true },
      { id: 'lazycat', name: 'LazyCat 猫粮', bid: 18, pctr: 2.2, pcvr: 2.6, eligible: false, reason: '频控：今天已看过 3 次' },
      { id: 'tasty', name: 'TastyBite 零食', bid: 15, pctr: 4.0, pcvr: 3.5, eligible: false, reason: '预算已用尽' }
    ];
    SIM_ADS.forEach(a => { a.ecpm = a.bid * (a.pctr / 100) * (a.pcvr / 100) * 1000; });
    const maxEcpm = Math.max.apply(null, SIM_ADS.map(a => a.ecpm));
    const SORTED = SIM_ADS.slice().sort((a, b) => b.ecpm - a.ecpm);
    const WINNER = SORTED.filter(a => a.eligible)[0];

    const MS_RANGE = { request: [0, 15], retrieve: [15, 45], rank: [45, 95], filter: [95, 120], render: [120, 150] };
    const PHASES = [
      { key: 'prep', dur: 2600, tick: '上线前', k: '上线前 · 广告主后台', title: '先有一条能投的广告', text: '广告主在 Ads Manager 里选目标、定预算与出价、选受众、上传视频素材。素材要过机器 + 人工审核（违规会被拒审），平台还会把视频转码成不同清晰度、生成封面并做安全检测。全部通过后，这条广告才进入“可投放的广告池”。' },
      { key: 'request', dur: 1800, tick: '请求', k: '实时 · t = 0 ms', title: '用户上滑刷新，App 发起广告请求', text: '每次打开 App 或上滑刷新，你会看到十几条内容，其中穿插着广告。App 立刻向广告服务器发出请求：我是谁（设备、地区、语言等）、我正在看什么内容、广告位多大、这次能放几条广告。' },
      { key: 'retrieve', dur: 2000, tick: '召回', k: '实时 · t ≈ 15 ms', title: '召回 Retrieval：从几百万条里“海选”', text: '广告池里有海量在投广告。系统先用又快又便宜的方式粗筛：谁的定向匹配这个用户？谁的预算还没花完？谁没有触发频控？广告位和素材格式是否合适？这一步把候选从几百万缩到几百～几千条。动画里只拿 5 条做示意。' },
      { key: 'rank', dur: 2300, tick: '排序', k: '实时 · t ≈ 45 ms', title: '排序 Ranking：模型给每条广告打分', text: '对每个候选广告，系统用模型预估这个用户点击它的概率 pCTR，以及点击后还会转化的概率 pCVR。把出价和两个预估值相乘，就得到每千次曝光的预期价值 eCPM = 出价 × pCTR × pCVR × 1000（按转化出价时）。预估越准，排序越靠谱。' },
      { key: 'filter', dur: 2100, tick: '竞价', k: '实时 · t ≈ 95 ms', title: '竞价 & 过滤：预算、频控、质量的最后一关', text: '分数高还不够。召回时读到的预算和频次可能已经过时，最终竞价前要用实时计数再复核一次：就在这几十毫秒里，TastyBite 的预算被其他请求花完了；LazyCat 对这个用户今天的展示也刚到 3 次上限。两条都出局。剩下的广告里 eCPM 最高、质量与相关性达标的赢家（GlowSkin）拿到这次曝光。' },
      { key: 'render', dur: 1900, tick: '渲染', k: '实时 · t ≈ 120–150 ms', title: '返回 & 渲染：广告出现在你的屏幕上', text: '服务器把赢家的素材地址、标题、CTA 按钮、曝光监测地址等返回给 App。App 把广告插进信息流，渲染成和普通视频几乎一样的样子，只多了一个小小的 “Sponsored” 标识。从请求到展示，通常就在 100～200 毫秒内完成。' },
      { key: 'feedback', dur: 3000, tick: '反馈', k: '展示之后', title: '展示不是终点：反馈让下一次更准', text: '你停留观看、点击 CTA、进落地页、加购、付款——这些动作会通过 Pixel、SDK 或 Events API 回传。平台把转化归到合适的曝光/点击上，生成报表；同时把这些“谁会点、谁会买”的真实结果喂回模型。下一次请求时，pCTR / pCVR 的预估会更准。这就是广告系统越投越“懂你”的循环。' }
    ];
    let acc = 0;
    PHASES.forEach(p => { p.start = acc; acc += p.dur; });
    const TOTAL = acc;

    let playing = false, elapsed = 0, lastTs = 0, rafId = 0, speed = 1, curKey = 'idle';

    // 时间轴刻度
    const ticksEl = id('sim-tl-ticks');
    ticksEl.innerHTML = PHASES.map(p => '<span style="left:' + (p.start / TOTAL * 100) + '%">' + p.tick + '</span>').join('');

    function candHTML() {
      return SIM_ADS.map(a => {
        const w = Math.max(8, Math.round(a.ecpm / maxEcpm * 100));
        return '<div class="sim-cand" data-ad="' + a.id + '" style="--w:' + w + '%">' +
          '<div class="sc-top"><span class="sc-rank"></span><span class="sc-name">' + a.name + '</span><span class="sc-status"></span></div>' +
          '<div class="sc-meta"><span>出价 ¥' + a.bid + '</span><span>pCTR ' + a.pctr.toFixed(1) + '%</span><span>pCVR ' + a.pcvr.toFixed(1) + '%</span><span>eCPM <b>¥' + a.ecpm.toFixed(2) + '</b></span></div>' +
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
      b.textContent = playing ? '⏸ 暂停' : (elapsed >= TOTAL ? '▶ 重播' : (elapsed > 0 ? '▶ 继续' : '▶ 播放动画'));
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
        setTip('上线前：广告在后台被打磨，还没有进入实时链路');
        setCaption('广告主正在后台准备素材与配置');
      }
      if (key === 'request') {
        $$('.pf-chip', root).forEach(c => c.classList.add('lit'));
        phone.classList.remove('swiping'); void phone.offsetWidth; phone.classList.add('swiping');
        id('sim-poolhint').classList.remove('hide');
        setTip('📲 请求发出：谁在看、正在看什么、广告位多大');
        setCaption('上滑刷新 → 发出广告请求');
      }
      if (key === 'retrieve') {
        resetCands();
        const els = $$('.sim-cand', candsEl);
        els.forEach((el, i) => { el.style.transitionDelay = (i * 70) + 'ms'; requestAnimationFrame(() => el.classList.add('enter')); });
        setTimeout(() => els.forEach(el => { el.style.transitionDelay = '0ms'; }), 800);
        id('sim-poolhint').classList.add('hide');
        adSlot.className = 'ad-slot loading';
        setTip('召回：5 条候选进入（示意；真实系统是几百～几千条）');
        setCaption('Feed 正在等广告…');
      }
      if (key === 'rank') {
        const ranks = {}; SORTED.forEach((a, i) => { ranks[a.id] = i + 1; });
        $$('.sim-cand', candsEl).forEach(el => {
          el.querySelector('.sc-rank').textContent = ranks[el.dataset.ad];
          el.classList.add('scored');
        });
        flipReorder(candsEl, SORTED);
        setTip('排序：eCPM = 出价 × pCTR × pCVR × 1000，模型给每条广告打分');
        setCaption('Feed 正在等广告…');
      }
      if (key === 'filter') {
        $$('.sim-cand', candsEl).forEach(el => {
          const a = SIM_ADS.find(x => x.id === el.dataset.ad);
          const st = el.querySelector('.sc-status');
          if (!a.eligible) { el.classList.add('excluded'); st.textContent = a.reason; }
          else if (a.id === WINNER.id) { el.classList.add('winner'); st.textContent = '🏆 赢家'; }
        });
        setTip('竞价 & 过滤：预算用完、频控触发 → 不参与竞价；eCPM 最高且合规的赢家拿到曝光');
        setCaption('很快就好…');
      }
      if (key === 'render') {
        adSlot.className = 'ad-slot show';
        setCaption('广告出现在信息流里 · Sponsored');
        setTip('返回 & 渲染：素材 + 标题 + CTA 回到 App，广告插进信息流');
        setTimeout(() => { const wEl = candsEl.querySelector('.sim-cand.winner'); flyPacket(wEl, phone); }, 320);
      }
      if (key === 'feedback') {
        phone.classList.remove('swiping');
        phone.classList.add('tapped');
        adSlot.classList.add('show');
        $$('.sim-stage', root).forEach(s => { s.classList.remove('active'); s.classList.add('done'); });
        setTip('展示之后：观看 / 点击 / 下单 → 事件回传 → 归因 → 模型学习');
        setCaption('用户点了 CTA → 回传事件 → 模型变聪明');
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
      if (ph.key === 'prep') { id('sim-clock').textContent = '上线前'; updatePreflight(p); }
      else if (ph.key === 'feedback') { id('sim-clock').textContent = '展示之后'; updateFeedback(p); }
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
      setCaption('打开 App，准备刷新');
      setNarration('准备就绪', '点“播放动画”，看一条广告如何被选中', '从广告主创建广告开始，到它出现在你的信息流里并被点击、转化、回传学习——完整链路约 15 秒。');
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
     12. M12 结业测验
     ============================================================ */
  const QUIZ = [
    { q: '一条广告获得 100 万次曝光，带来 20,000 次点击。CTR 是多少？', opts: ['2%', '0.2%', '20%', '5%'], a: 0, expl: 'CTR = Clicks ÷ Impressions = 20,000 ÷ 1,000,000 = 0.02 = <b>2%</b>。' },
    { q: 'CPM 为 ¥50，CTR = 2%。按 CPM 计费时，每次点击的等效成本（CPC）是多少？', opts: ['¥0.10', '¥1.00', '¥2.50', '¥25.00'], a: 2, expl: 'CPC = CPM ÷ (1000 × CTR) = 50 ÷ (1000 × 0.02) = 50 ÷ 20 = <b>¥2.50</b>。' },
    { q: '按点击出价 ¥2，平台预估 pCTR = 3%、pCVR = 5%。这条广告的 eCPM 约是多少？', opts: ['¥0.30', '¥3.00', '¥60.00', '¥200.00'], a: 2, expl: '按点击出价时：eCPM = 出价 × pCTR × 1000 = 2 × 0.03 × 1000 = <b>¥60</b>。pCVR 影响的是后续的 CPA/转化，不改变按点击出价时的 eCPM。' },
    { q: '想衡量“广告带来的真正增量收入”，最直接的方法是？', opts: ['看 ROAS', '看 CTR 和曝光量', '做对照实验，算 iROAS = 增量收入 ÷ 花费', '看点击量'], a: 2, expl: 'ROAS 用的是“被归因到的全部收入”，其中可能包含本来就会买的人。真正增量要靠<b>对照组实验</b>（看广告 vs 不看广告），用 <b>iROAS</b> 衡量。' },
    { q: '同一次购买，Pixel 和 Events API 都上报了，平台主要按什么去重？', opts: ['ttclid', 'event_id', '用户 IP', '订单金额'], a: 1, expl: '平台按 <b>event_id</b> 去重：两边用同一个 event_id 就只算一次；不一致才会被当成两次。<code>ttclid</code> 是用来把点击和转化关联起来的，不负责事件去重。' },
    { q: '落地页 URL 上带的 ttclid，最主要的作用是？', opts: ['把这次广告点击和后续的转化关联起来', '加密用户的邮箱', '决定你的出价高低', '防止广告素材被拒审'], a: 0, expl: '<b>ttclid</b> 是 TikTok 的 click ID：让平台知道“这次点击带来的后续行为”。所以要写进 cookie 并在后续事件中带回去（Pixel 请求里是 context.ad.callback，Events API 里是 user.ttclid），跨页丢了就会归因断链。' },
    { q: '用户未同意 Cookie 时，某站点不加载 TikTok Pixel。最直接的后果是？', opts: ['用户无法下单', '广告一定被拒审', '平台会自动补全这些用户的全部转化', 'TikTok 收不到这些用户的站内事件与转化，报表可能低估'], a: 3, expl: '未同意就不加载标签，平台就看不到这些人在站内的行为 → 转化数据缺失、归因偏低。这不是平台“作弊”，而是隐私规则下的必然代价；可以提高同意率、接入同意信号与建模来改善，但不能绕过同意补发数据。' },
    { q: '某广告 CTR 很高，但 CVR 很低。以下哪个原因最可能？', opts: ['出价设得太低', '曝光量太小', '素材很吸引点击，但落地页 / 价格 / 受众与承诺不匹配', '归因窗口太长'], a: 2, expl: 'CTR 高说明素材“钩子”强；CVR 低说明点进来之后的事没接住：落地页慢或不一致、价格/库存/受众不符、结账太麻烦。拆开看点击→加购→结账→支付哪段漏最多。' },
    { q: 'iOS 14.5 之后，App 广告归因主要受哪两项影响？', opts: ['HTTPS 与 CDN', 'ATT 授权 + SKAdNetwork（SKAN）', 'TCP 慢启动', 'LocalStorage 容量'], a: 1, expl: 'iOS 要求 App 通过 <b>ATT</b> 弹窗获得追踪许可；用户拒绝后个人级追踪受限，归因依赖 Apple 的 <b>SKAdNetwork / SKAN</b>（及其继任者 AdAttributionKit）：数据聚合、延迟、转化值有限。' },
    { q: 'ROAS = 3.5 最准确的说法是？', opts: ['广告带来的增量利润是 3.5 倍', '每单的毛利是 3.5 元', '点击率是 3.5%', '每 1 元广告花费被归因到 3.5 元收入'], a: 3, expl: 'ROAS = 归因收入 ÷ 花费，所以 3.5 表示每 1 元花费“被归因到” 3.5 元收入。它没扣商品成本/运费/退货，也不等于增量利润——要看毛利润、LTV 和 iROAS。' },
    { q: '基线转化率 4%，希望检测 10% 的相对提升（α = 0.05，功效 80%）。如果把目标改为 5% 的相对提升（其他条件不变），每组所需样本量大约变为？', opts: ['约一半', '约 2 倍', '约 4 倍', '不变'], a: 2, expl: '样本量与效应大小的平方成反比：n ∝ 1 ÷ (p₂ − p₁)²。相对提升从 10% 减半到 5%，所需样本量约变为 4 倍（附录 A 实验室：39,475 → 154,304 人 / 组）。' },
    { q: '实验报告 p = 0.03，α = 0.05。以下哪种解释最准确？', opts: ['若 H₀ 为真，观察到当前或更极端差异的概率约为 3%', 'H₀ 为真的概率是 3%', 'H₁ 为真的概率是 97%', '效应量的大小是 3%'], a: 0, expl: 'p 值是在“H₀ 为真”的假设下，观察到当前或更极端差异的概率。p = 0.03 不是“H₀ 为真的概率”，也不等于效应量；因为 0.03 &lt; 0.05，在 α = 0.05 下拒绝 H₀。' },
    { q: 'A/B 实验原定按 50 / 50 分流，但大样本下实际看到 53% / 47%。你首先应该做什么？', opts: ['立即宣布实验组胜出', '直接把主指标换成收入', '把较少的一组补到 50 / 50 再算', '先检查分流与埋点是否存在样本比例失衡（SRM）'], a: 3, expl: '大幅偏离预期分流（53 / 47 而非 50 / 50）提示 SRM，通常意味着分流、埋点或机器人流量出了问题。先查系统与数据，不要解读一个被污染实验的结果。' },
    { q: 'BidRequest 中 tmax = 120ms，某 DSP 在 135ms 才返回 BidResponse。交易平台通常会怎么处理？', opts: ['仍参与本次竞价，但要支付更高价格', '视为本次无出价（no-bid）', '以出价的一半参与竞价', '缓存到下一次曝光再试'], a: 1, expl: 'OpenRTB 的 tmax 是竞价截止时间。超过 tmax 才到达的响应不参与本次竞价，交易平台视为该 DSP 此次没有出价（no-bid）。' },
    { q: 'OpenRTB 竞价：DSP A 出价 ¥18（45ms）、DSP B ¥22（60ms）、DSP C ¥30（130ms）；tmax = 120ms、底价 ¥15，拍卖机制为第一价格（at = 1）。赢家与成交价是？', opts: ['DSP C，¥30', 'DSP B，¥22', 'DSP C，¥22', 'DSP B，¥18'], a: 1, expl: 'DSP C 的 130ms 超过 120ms 上限，视为无出价；有效出价为 A ¥18 与 B ¥22。第一价格（at = 1）下出价最高的有效者 DSP B 获胜，并支付自己的出价 ¥22 CPM。' },
    { q: 'OpenRTB BidRequest 中的 imp.bidfloor 指的是？', opts: ['最低点击出价', '每次曝光的固定预算', '广告位的最低可见性比例', '卖方要求的 CPM 底价'], a: 3, expl: 'imp.bidfloor 是卖方愿意接受的最低 CPM 底价（与 price 同单位，由 bidfloorcur 指定币种）。低于底价的出价不会成交；它不是 CPC 出价、单次曝光预算或可见性比例。' },
    { q: 'OpenRTB 的 BidResponse 中，nurl、lurl 与 burl 常见的用途分别是？', opts: ['nurl 通知源站，lurl 记录转化，burl 记录点击', 'nurl 用于 Win 通知 / 按需返回素材，lurl 用于 Loss 通知，burl 用于计费通知', '三者只是同一个通知 URL 的别名', 'nurl 控预算，lurl 控频控，burl 控出价'], a: 1, expl: 'nurl 是中标时触发的 Win 通知 URL，也可用于中标后按需返回素材；lurl 是未中标时的 Loss 通知 URL（如配置了）；burl 是计费通知 URL，在赢得的曝光进入可计费状态时触发。具体触发规则因交易平台而异。' },
    { q: 'ads.txt、sellers.json 与 schain 共同解决的主要问题是？', opts: ['提升素材加载速度', '降低 iOS 安装归因延迟', '验证卖方授权、身份与供给链的透明度', '加密用户 ID 防止泄露'], a: 2, expl: 'ads.txt / app-ads.txt 声明哪些卖方被授权销售媒体的库存；sellers.json 帮助验证卖方身份；OpenRTB 的 schain 描述请求经过的中间商。三者共同提升供应链透明度，降低域名欺骗与未授权转售风险。' },
    { q: '某渠道 CTR 从 2% 涨到 8%、安装量上升，但 D7 留存从 28% 跌到 3%，CTIT 集中在点击后 30–45 秒。最合理的判断是？', opts: ['按 SIVT 调查（如点击农场 / 设备农场）：先限流，并核验 CTIT、设备指纹与留存', 'CTR 高说明素材非常成功，应追加预算', '安装量上升说明一定是真实增量，无需再查', '这是 iOS ATT 导致的正常波动，无法调查'], a: 0, expl: 'CTR 升高叠加 D7 留存崩塌、CTIT 高度集中在 30–45 秒，是点击农场、设备农场等 SIVT 的典型组合信号（点击注入的 CTIT 通常更短，只有几秒）。应先限流、冻结原始日志，并用设备指纹、留存与独立验证复核，而不是只看安装量追加预算。' },
    { q: '某服务端 postback 通过了 HMAC 签名校验。以下哪项最准确？', opts: ['说明这次点击一定来自真实用户', '说明这笔安装一定不能被扣量', '说明这笔转化一定归因给 TikTok', '只证明消息未被篡改且来自持有密钥的一方，不代表流量真实有效'], a: 3, expl: 'HMAC 签名证明消息完整且来自持有共享密钥的一方，但不能证明点击者是人、安装是真实的；设备农场同样可以产生签名合法的回调。还要结合 CTIT、设备指纹、留存、重复事件与授权链综合判断。' }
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
        const expl = done ? '<div class="qexpl"><b>' + (chosen === q.a ? '✅ 答对了。' : '❌ 正确答案是 ' + 'ABCD'[q.a] + '。') + '</b> ' + q.expl + '</div>' : '';
        return '<div class="qcard ' + (done ? (chosen === q.a ? 'ok' : 'no') + ' answered' : '') + '" data-q="' + i + '"><div class="qhead"><span class="qnum">' + (i + 1) + '</span><div class="qtext">' + q.q + '</div></div><div class="qopts">' + opts + '</div>' + expl + '</div>';
      }).join('');
      id('quiz-score').textContent = score();
      const done = answers.filter(a => a !== -1).length;
      id('quiz-hint').textContent = done === QUIZ.length ? '已答完，下面是你的成绩。' : ('已答 ' + done + ' / ' + QUIZ.length + ' 题');
      const fin = id('quiz-final');
      if (done === QUIZ.length) {
        const s = score(), wrong = wrongList();
        let title, msg;
        if (s >= 18) { title = '广告技术新星 ✨'; msg = '几乎全对。你已能把竞价、归因链路和排障思路讲清楚——接下来把它们用到真实账户与真实数据上。'; }
        else if (s >= 14) { title = '基础扎实 👍'; msg = '大部分概念都掌握了。答错的题回到对应模块或附录再看一遍，重点关注公式、归因、埋点、实验与协议。'; }
        else if (s >= 10) { title = '及格，继续加油 💪'; msg = '框架已经有了。建议回到模块 05（竞价）、06（指标）、08（归因）和 09（埋点）重做互动实验。'; }
        else { title = '再学一轮会更好 🌱'; msg = '别急，广告技术本来就是新领域。从模块 01 重走一遍，每个实验都亲手点一点再继续。'; }
        let review;
        if (wrong.length) {
          review = '<div class="quiz-review"><div class="qr-head"><b>错题回顾 · ' + wrong.length + ' 道</b><span>点击题目可跳转；也可以只重做错题</span></div><div class="qr-list">' +
            wrong.map(i => '<button type="button" class="qr-item" data-jump="' + i + '"><span>第 ' + (i + 1) + ' 题</span>' + QUIZ[i].q + '</button>').join('') +
            '</div><button type="button" class="btn small qr-retry" id="quiz-retry-wrong">🎯 只重做错题（' + wrong.length + '）</button></div>';
        } else {
          review = '<div class="quiz-review perfect"><b>🏅 全部 20 题一次通过，错题清零</b><span>想再巩固？点击上方的「重新测试」即可全部重做。</span></div>';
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
      id('quiz-hint').textContent = '错题已重置：还有 ' + wrong.length + ' 道需要重做，答对的题保留。';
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
     M13 能力自检清单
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
     M08 增量实验室（Incrementality Lab）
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
      el('lr-naive-conv').textContent = Math.round(o.convT).toLocaleString('en-US') + ' 单';
      const incShown = Math.abs(Math.round(o.inc !== undefined ? o.inc : v.inc));
      el('lr-incr-conv').textContent = (v.inc >= 0 ? '' : '−') + incShown.toLocaleString('en-US') + ' 单';
      el('lr-naive-rev').textContent = money(o.naiveRev);
      el('lr-incr-rev').textContent = (v.incrRev < 0 ? '−' : '') + money(Math.abs(o.incrRev));
      el('lr-roas').textContent = o.roas.toFixed(2);
      el('lr-iroas').textContent = (v.iroas < 0 ? '−' : '') + Math.abs(o.iroas).toFixed(2);
    }
    function render(animate) {
      const v = calc();
      el('lift-cvr-c-out').textContent = v.pc.toFixed(1) + '%';
      el('lift-cvr-t-out').textContent = v.pt.toFixed(1) + '%';
      el('lift-n-out').textContent = v.n.toLocaleString('en-US') + ' 人';
      el('lift-aov-out').textContent = '¥' + v.aov;
      el('lift-spend-out').textContent = '¥' + v.spend.toLocaleString('en-US');
      el('lg-people-c').textContent = v.n.toLocaleString('en-US');
      el('lg-people-t').textContent = v.n.toLocaleString('en-US');
      el('lg-rate-c').textContent = '转化率 ' + v.pc.toFixed(1) + '%';
      el('lg-rate-t').textContent = '转化率 ' + v.pt.toFixed(1) + '%';
      const scale = (p) => Math.max(0, Math.min(100, p / 10 * 100));
      const neg = v.pt < v.pc;
      const basePart = neg ? v.pt : v.pc;
      const incPart = neg ? 0 : (v.pt - v.pc);
      const tg = el('lift-g-treat');
      tg.classList.toggle('negative', neg);
      el('lift-bar-c').style.width = scale(v.pc) + '%';
      el('lift-bar-tbase').style.width = scale(basePart) + '%';
      el('lift-bar-inc').style.width = scale(incPart) + '%';
      el('lg-note-t').textContent = neg ? '实验组转化率反而更低：广告增量是负的' : (incPart === 0 ? '两组一样：没有增量（只是对照组的自然转化）' : '转化 = 对照组基线（蓝）+ 广告增量（绿）');
      const pill = el('lift-inc-pill');
      pill.className = v.inc > 0 ? '' : (v.inc < 0 ? 'negative' : 'zero');
      pill.textContent = v.inc > 0 ? '广告增量 +' + v.inc.toLocaleString('en-US') + ' 单' : (v.inc < 0 ? '负增量 ' + v.inc.toLocaleString('en-US') + ' 单' : '增量 0 单');
      const vd = el('lift-verdict');
      const sig = Math.abs(v.z) >= 1.96;
      const zb = sig ? '<span class="zbadge ok">差异显著 · z≈' + Math.abs(v.z).toFixed(2) + '</span>' : '<span class="zbadge bad">不显著 · z≈' + Math.abs(v.z).toFixed(2) + '</span>';
      vd.className = 'lift-verdict' + (v.inc < 0 ? ' neg' : '');
      if (!sig) {
        vd.innerHTML = zb + '两组转化差异在统计上<b>不显著</b>（|z| &lt; 1.96，约 95% 置信）：现在的差别可能只是随机波动。样本量不够时，别急着下“广告有效 / 无效”的结论——增加每组人数再看。';
      } else if (v.inc > 0) {
        vd.innerHTML = zb + '平台口径会把实验组全部 <b>' + v.convT.toLocaleString('en-US') + ' 单</b>算作广告功劳（ROAS <b>' + v.roas.toFixed(2) + '</b>）；但对照组说明，不打广告也有 <b>' + v.convC.toLocaleString('en-US') + ' 单</b>。广告真正多带来 <b class="hl">' + v.inc.toLocaleString('en-US') + ' 单</b>，真实增量回报 iROAS 只有 <b class="hl">' + v.iroas.toFixed(2) + '</b>。归因 ROAS 把自然转化也算进来了。';
      } else if (v.inc < 0) {
        vd.innerHTML = zb + '实验组转化反而比对照组少 <b>' + Math.abs(v.inc).toLocaleString('en-US') + ' 单</b>：广告没有带来增量，增量为负（iROAS ' + v.iroas.toFixed(2) + '）。只凭平台的归因 ROAS 完全看不出这一点。';
      } else {
        vd.innerHTML = zb + '两组转化完全一样：广告没有带来增量，iROAS = 0。即便平台的归因 ROAS 看起来不错，那也只是把本来就会发生的转化算给了广告。';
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
     1b. 自动章节目录 + 侧栏知识点搜索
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
        det.innerHTML = '<summary>本章目录 <span>' + items.length + ' 节 · 点开快速跳转</span></summary><ol>' + items.map(it => '<li class="' + (it.tag === 'H4' ? 'sub' : '') + '"><a href="#' + it.id + '">' + esc(it.label) + '</a></li>').join('') + '</ol>';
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
        box.innerHTML = '<div class="sr-empty">没有找到“' + esc(q) + '”相关的内容。<br>试试 eCPM、ttclid、CTIT、GIVT、ROAS、consent、事件 等关键词。</div>';
        box.hidden = false; return;
      }
      box.innerHTML = '<div class="sr-head">找到 ' + scored.length + ' 个结果 · 点击跳转</div>' + scored.slice(0, 9).map(s => {
        let text = s.it.label;
        if (s.it.body && text.length > 112) {
          const at = Math.max(0, text.toLowerCase().indexOf(terms[0]));
          const start = Math.max(0, at - 34);
          text = (start > 0 ? '…' : '') + text.slice(start, start + 106) + (start + 106 < s.it.label.length ? '…' : '');
        }
        return '<button type="button" class="sr-item" data-target="' + s.it.id + '"><small>' + esc(s.it.mnum) + ' · ' + esc(s.it.modTitle) + (s.it.body ? ' · 正文' : '') + '</small>' + esc(text) + '</button>';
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
     M06 ROAS 拆解实验室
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
      id('roas-margin-note').textContent = '毛利率 ' + d.margin + '% → 1 ÷ 毛利率';
      id('roas-cpa').textContent = '¥' + cpa.toFixed(2);
      id('roas-cpc').textContent = 'CPA / CPC：CPC ¥' + cpc.toFixed(2);
      id('roas-delta').textContent = '每 ¥1,000 花费 → 归因收入 ¥' + Math.round(rev).toLocaleString('en-US');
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
        ? '✅ ROAS <b>' + roas.toFixed(2) + '</b> 高于保本线 <b>' + be.toFixed(2) + '</b>：每 ¥1,000 广告费带来 ¥' + Math.round(rev).toLocaleString('en-US') + ' 归因收入、' + fmtY(gp) + ' 毛利，扣掉广告费后贡献毛利 <b>+' + Math.round(profit).toLocaleString('en-US') + '</b>。还没扣运费、退货、支付手续费等。'
        : '⚠️ ROAS <b>' + roas.toFixed(2) + '</b> 低于保本线 <b>' + be.toFixed(2) + '</b>：每 ¥1,000 广告费只带来 ' + fmtY(gp) + ' 毛利，扣掉广告费后亏 <b>' + fmtY(Math.abs(profit)) + '</b>（还未计运费、退货等）。要么提 ROAS，要么提毛利率。';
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
     附录 A · 样本量与功效实验室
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
        '<text class="ss-lbl-p" x="' + xm.toFixed(1) + '" y="' + (baseY - 22) + '" text-anchor="middle">功效 1−β</text>' +
        '<text class="ss-txt" x="' + x0.toFixed(1) + '" y="' + (baseY + 20) + '" text-anchor="middle">0</text>' +
        '<text class="ss-txt" x="' + (xc + 6).toFixed(1) + '" y="' + (baseY + 20) + '">临界值 z=' + zc.toFixed(2) + '</text>' +
        '<text class="ss-txt" x="' + (right - 2) + '" y="' + (topY - 14) + '" text-anchor="end">右尾 α/2 区域 → 拒绝 H₀</text>';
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
      id('ss-note').innerHTML = '基线转化率 <b>' + (p1 * 100).toFixed(1) + '%</b> → 实验组 <b>' + (p2 * 100).toFixed(2) + '%</b>（相对提升 ' + d.mde + '%）；α=' + alpha.toFixed(2) + '（双侧）、功效 ' + Math.round(power * 100) + '%。每组需要 <b>' + fmtInt(n) + '</b> 人，共 <b>' + fmtInt(total) + '</b> 人；按每组每天 ' + fmtInt(d.daily) + ' 人，至少 <b>' + fmtInt(days) + '</b> 天（建议覆盖完整周）。把 MDE 减半，样本量约 ×4。';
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
     附录 B · OpenRTB 竞价实验室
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
        id('rtb-label-' + d.k).textContent = '待出价';
        root.querySelector('.rtb-lane[data-dsp="' + d.k + '"]').dataset.state = 'waiting';
      });
      root.querySelectorAll('.rtb-fnode').forEach(n => n.classList.remove('on'));
      id('rtb-clock').textContent = 't = 0 ms';
      id('rtb-timeline').style.setProperty('--dl', (o.tmax / XMAX * 100).toFixed(2) + '%');
      const res = id('rtb-result'); res.className = 'rtb-result idle';
      res.textContent = '调整参数后点击「发起竞价」，看哪家 DSP 赢下这次曝光。';
    }
    function renderIdle() { const o = params(); readout(o); resetVisual(o); }
    function noticeText(o, r) {
      const lines = [];
      r.valid.forEach(d => lines.push(d.name + ' 出价 ¥' + d.bid + '，' + d.lat + 'ms 到达，有效'));
      r.below.forEach(d => lines.push(d.name + ' 出价 ¥' + d.bid + '，低于底价 ¥' + o.floor + '，被过滤'));
      r.timedOut.forEach(d => lines.push(d.name + ' 出价 ¥' + d.bid + '，但 ' + d.lat + 'ms > tmax ' + o.tmax + 'ms，超时视为无出价'));
      return lines;
    }
    function showResult(o, r) {
      const res = id('rtb-result');
      if (!r.winner) {
        res.className = 'rtb-result nobid';
        res.innerHTML = '<div class="rtb-res-head"><span class="rtb-badge no">No-bid</span><b>无有效出价——本次曝光不成交</b></div>' +
          '<p>' + noticeText(o, r).join('；') + '。交易平台会向媒体返回空响应（常见为 HTTP 204 No Content）；广告位可能由直投或其他需求兜底。</p>';
        return;
      }
      const w = r.winner;
      let rule;
      if (o.at === 1) {
        rule = '第一价格：赢家支付自己的出价 ¥' + r.clear + '。出价过高会多付，出价过低会输——需要 bid shading 与赢率数据。';
      } else if (r.valid.length > 1) {
        rule = '第二价格：赢家支付 max(第二高出价 ¥' + r.valid[1].bid + ', 底价 ¥' + o.floor + ') = ¥' + r.clear + '。';
      } else {
        rule = '第二价格：只有 1 个有效出价，赢家支付底价 ¥' + r.clear + '。';
      }
      res.className = 'rtb-result win';
      res.innerHTML = '<div class="rtb-res-head"><span class="rtb-badge win">成交</span><b>' + w.name + ' 赢得本次曝光</b><span class="rtb-tag">' + (o.at === 1 ? '第一价格 at=1' : '第二价格 at=2') + '</span></div>' +
        '<div class="rtb-res-nums"><div><span>成交价（CPM）</span><b>¥' + r.clear + '</b></div><div><span>' + (o.at === 1 ? '支付 = 自己的出价' : '支付 = max(第二高价, 底价)') + '</span><em>' + rule + '</em></div></div>' +
        '<p>' + noticeText(o, r).join('；') + '。</p>' +
        '<p class="rtb-res-next">随后：交易平台向 ' + w.name + ' 触发 Win 通知（nurl），向未中标者发送 Loss 通知（lurl，若配置了）；计费信标 burl 触发后进入对账。</p>';
    }
    function runAuction() {
      const o = params();
      readout(o);
      resetVisual(o);
      const r = compute(o);
      const res = id('rtb-result');
      res.className = 'rtb-result running';
      res.textContent = '竞价进行中：DSP 在 tmax 内并行返回出价……';
      root.querySelector('.rtb-fnode[data-step="0"]').classList.add('on');
      o.dsp.forEach(d => { id('rtb-label-' + d.k).textContent = '请求已发送'; });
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
              if (lane.dataset.state !== 'below') { lane.dataset.state = 'below'; id('rtb-label-' + d.k).textContent = '低于底价'; }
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
            id('rtb-label-' + d.k).textContent = '超时 · 无出价';
          }
        });
        if (r.winner) {
          const wl = root.querySelector('.rtb-lane[data-dsp="' + r.winner.k + '"]');
          wl.dataset.state = 'won';
          id('rtb-label-' + r.winner.k).textContent = '🏆 赢家';
          r.losers.forEach(d => {
            const ll = root.querySelector('.rtb-lane[data-dsp="' + d.k + '"]');
            ll.dataset.state = 'lost';
            id('rtb-label-' + d.k).textContent = '未中标';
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
     附录 C · 流量鉴真台（IVT Triage Lab）
     ============================================================ */
  (function initIvtLab() {
    const root = id('ivt-lab'); if (!root) return;
    const DATA = {
      normal: {
        desc: '住宅宽带用户，看起来像一次正常的移动端点击与安装。',
        metrics: [['来源', '住宅宽带'], ['CTR', '2.0%'], ['可见性', '68%'], ['CTIT 中位数', '18 分钟']],
        risk: 8, level: 'low',
        verdict: '低风险 · 正常流量',
        advice: '按正常结算；常规抽检即可。低风险不是零风险，异常批次仍需持续监控。',
        signals: [
          ['ok', '来源与 IP / ASN', '住宅宽带 ASN；IP 风险库无命中，地理与时区一致。'],
          ['ok', '设备与 UA 指纹', 'UA、机型与历史行为一致；没有大量设备共用相同指纹。'],
          ['ok', '曝光与可见性', '可见性 68%；曝光随时间平滑分布，符合该版位基线。'],
          ['ok', '点击行为', 'CTR 2.0%；点击后平均停留 42 秒，有滚动与加购等微行为。'],
          ['ok', '安装与 CTIT', 'CTIT 中位数约 18 分钟；D7 留存 32%，分布正常。'],
          ['ok', '归因链与授权', '来自授权的 ads.txt 路径；postback 签名有效，无重复事件。']
        ]
      },
      bot: {
        desc: '云端主机批量请求：曝光与点击数量很高，但几乎没有真实用户行为。',
        metrics: [['来源', '云 IDC / 代理'], ['CTR', '15.0%'], ['可见性', '2%'], ['CTIT 中位数', '—（零安装）']],
        risk: 94, level: 'high',
        verdict: '高风险 · 一般无效流量（GIVT）',
        advice: 'Pre-bid 拦截该 ASN / 代理段并启用通用 IVT 过滤；无效曝光不结算。',
        signals: [
          ['bad', '来源与 IP / ASN', '数据中心 / 云服务 ASN；IP 不在住宅或移动网络中。'],
          ['bad', '设备与 UA 指纹', 'UA 与设备指纹异常：headless 特征、版本过旧、分辨率固定。'],
          ['bad', '曝光与可见性', '可见性 2%；曝光在数秒内成批出现，不符合正常阅读节奏。'],
          ['bad', '点击行为', 'CTR 15.0%；点击后停留 0.2 秒，无滚动或输入事件。'],
          ['bad', '安装与 CTIT', '零安装，没有真实的下游行为或留存。'],
          ['warn', '归因链与授权', '即使 postback 签名合法也只能说明来源，不能证明是人——两件事要分开看。']
        ]
      },
      farm: {
        desc: '住宅代理 + 群控设备：点击与安装都“真实发生”，但点击者不是真实用户。',
        metrics: [['来源', '住宅代理 / 设备场'], ['CTR', '8.0%'], ['可见性', '31%'], ['CTIT 中位数', '38 秒']],
        risk: 88, level: 'high',
        verdict: '高风险 · 复杂无效流量（SIVT）',
        advice: '暂停该渠道并冻结原始日志；用设备指纹、CTIT 与留存证据按合同扣量，并升级人工审查。',
        signals: [
          ['warn', '来源与 IP / ASN', '住宅代理与多设备 ID 复用；IP 分散，但设备指纹大量重复。'],
          ['bad', '设备与 UA 指纹', '大量设备指纹异常相似；命中模拟器 / 自动化框架特征。'],
          ['warn', '曝光与可见性', '可见性 31%，低于同类版位约 60% 的基线。'],
          ['bad', '点击行为', 'CTR 8.0%；平均停留 1.1 秒，点击节奏高度规律。'],
          ['bad', '安装与 CTIT', '安装集中在点击后 30–45 秒；CTIT 中位数 38 秒，D7 留存仅 1%。'],
          ['warn', '归因链与授权', '签名与授权链正常——假量也能走合法的 SDK 回传，签名不等于真人。']
        ]
      },
      stack: {
        desc: '曝光量看起来不少、CTR 也“正常”，但绝大多数广告没被真实看到。',
        metrics: [['来源', '未授权转售路径'], ['CTR', '0.5%'], ['可见性', '4%'], ['CTIT 中位数', '—（点击极少）']],
        risk: 82, level: 'high',
        verdict: '高风险 · 曝光欺诈（SIVT）',
        advice: '下线可疑版位与转售路径；要求可见性验证与 ads.txt / schain 审计，按无效曝光申请抵扣。',
        signals: [
          ['warn', '来源与 IP / ASN', '供应路径不在 ads.txt 授权列表；多跳转售，链路不透明。'],
          ['warn', '设备与 UA 指纹', 'UA 看似正常，但同一设备在短时间内并发上报多个版位曝光。'],
          ['bad', '曝光与可见性', '曝光 9,000、可见性 4%；大量曝光并未真正进入用户视口。'],
          ['ok', '点击行为', 'CTR 0.5% 看似正常——低点击率不是“干净”的保证。'],
          ['bad', '安装与 CTIT', '点击→安装 2%；点击者画像与曝光人群明显不一致。'],
          ['bad', '归因链与授权', '转售商 schain 不完整，无法验证版位与域名的授权关系。']
        ]
      }
    };
    const STATE_LABEL = { ok: '正常', warn: '可疑', bad: '异常', pending: '待扫描' };
    let cur = 'normal', timers = [], raf = 0;
    function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; if (raf) cancelAnimationFrame(raf); raf = 0; }
    function renderProfile() {
      clearTimers();
      const p = DATA[cur];
      $$('#ivt-scenarios button').forEach(b => b.classList.toggle('active', b.dataset.ivt === cur));
      id('ivt-metrics').innerHTML = p.metrics.map(m => '<div class="ivt-m"><span>' + m[0] + '</span><b>' + m[1] + '</b></div>').join('');
      id('ivt-desc').textContent = p.desc;
      id('ivt-signals').innerHTML = p.signals.map((s, i) =>
        '<div class="ivt-sig pending" data-i="' + i + '"><span class="ivt-num">' + (i + 1) + '</span><div class="ivt-sig-body"><b>' + s[1] + '</b><p>' + s[2] + '</p></div><span class="ivt-badge pending">待扫描</span></div>'
      ).join('');
      id('ivt-out').className = 'ivt-out';
      const score = id('ivt-score'); score.textContent = '—'; score.className = '';
      const fill = id('ivt-fill'); fill.style.width = '0%'; fill.className = 'ivt-fill';
      const vd = id('ivt-verdict'); vd.className = 'ivt-verdict'; vd.textContent = '选择样本并点击「开始扫描」，逐项查看六层信号。';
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
      rows.forEach(r => { r.className = 'ivt-sig pending'; const b = r.querySelector('.ivt-badge'); b.className = 'ivt-badge pending'; b.textContent = '待扫描'; });
      const fill = id('ivt-fill'); fill.style.width = '0%'; fill.className = 'ivt-fill';
      const score = id('ivt-score'); score.textContent = '—'; score.className = '';
      const vd = id('ivt-verdict'); vd.className = 'ivt-verdict'; vd.textContent = '扫描中…逐层校验网络、设备、曝光、点击、安装与归因信号。';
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
     附录 D · 术语表速查（搜索 + 分类）
     ============================================================ */
  (function initGlossary() {
    const root = id('glossary'); if (!root) return;
    const G = [
      ['DSP · 需求方平台', 'Demand-Side Platform', 'eco', '代表广告主在毫秒内决定是否出价、出多少并选择素材的买方平台。', '#m1', 'M01'],
      ['SSP · 供给方平台', 'Supply-Side Platform', 'eco', '媒体侧的变现技术平台，把广告位接入多个需求源、组织竞价并管理库存。', '#m1', 'M01'],
      ['Ad Exchange · 广告交易所', 'Ad Exchange', 'eco', '连接买方与卖方的实时交易场所，接收 BidRequest、收集 BidResponse 并选胜。', '#m15', 'A2'],
      ['DMP · 数据管理平台', 'Data Management Platform', 'eco', '聚合与管理受众数据、为定向与竞价提供人群标签的平台（受隐私与同意约束）。', '#m1', 'M01'],
      ['MMP · 移动测量合作伙伴', 'Mobile Measurement Partner', 'eco', '归因移动 App 安装与后链路事件的第三方，如 AppsFlyer、Adjust、Singular 等。', '#m9', 'M09'],
      ['CMP · 同意管理平台', 'Consent Management Platform', 'eco', '收集并管理用户同意，向标签与第三方传递同意信号的系统。', '#m10', 'M10'],
      ['OpenRTB', 'OpenRTB (IAB Tech Lab)', 'eco', 'IAB Tech Lab 维护的实时竞价开放规范，用 BidRequest / BidResponse 描述一次竞价。', '#m15', 'A2'],
      ['Header Bidding · 头部竞价', 'Header Bidding', 'eco', '媒体在页面头部同时让多个需求源竞价（浏览器端或 S2S），而不是只走一个广告服务器。', '#m15', 'A2'],
      ['ads.txt / app-ads.txt', 'Authorized Digital Sellers', 'eco', '媒体在域名上公开授权的卖方清单，帮助买方识别未授权转售与域名欺骗。', '#m15', 'A2'],
      ['schain · 供应链对象', 'SupplyChain Object', 'eco', 'OpenRTB 中描述一次请求经过哪些中间商的字段，用于供给链透明与验证。', '#m15', 'A2'],

      ['CPM · 千次曝光成本', 'Cost Per Mille', 'bid', '每 1,000 次曝光的广告成本，也是 OpenRTB 中 price / bidfloor 的计价单位。', '#m5', 'M05'],
      ['CPC · 单次点击成本', 'Cost Per Click', 'bid', '每次点击的成本；CPC = 花费 ÷ 点击 = CPM ÷（1000 × CTR）。', '#m6', 'M06'],
      ['CPA · 单次转化成本', 'Cost Per Acquisition / Action', 'bid', '每次目标转化的成本；CPA = 花费 ÷ 转化 = CPM ÷（1000 × CTR × CVR）。', '#m6', 'M06'],
      ['oCPM · 目标转化出价', 'Optimized CPM', 'bid', '以“优化后的千次曝光成本”出价：按转化目标竞价、按曝光计费；eCPM = 出价 × pCTR × pCVR × 1000。', '#m5', 'M05'],
      ['eCPM · 有效千次曝光价值', 'Effective CPM', 'bid', '本教程里指用于排序与竞价的“预期千次曝光价值”，由出价与预估点击 / 转化率换算而来，不等于实际计费金额；媒体侧报表里的 eCPM 则是事后统计的“收入 ÷ 曝光 × 1000”。', '#m5', 'M05'],
      ['bidfloor · 底价', 'Bid Floor', 'bid', '卖方愿意接受的最低 CPM；低于底价的出价通常不会成交。', '#m15', 'A2'],
      ['tmax · 竞价时限', 'Maximum Auction Time', 'bid', 'OpenRTB 请求中允许竞价的毫秒上限；晚于 tmax 到达的响应视为无出价。', '#m15', 'A2'],
      ['第一价格拍卖', 'First-price Auction', 'bid', '赢家支付自己的出价；DSP 需要通过 bid shading 平衡赢率与支付成本。', '#m15', 'A2'],
      ['第二价格拍卖', 'Second-price Auction', 'bid', '赢家支付第二高有效出价与底价中的较大值；具体清算方式因交易所而异。', '#m15', 'A2'],
      ['Bid Shading · 出价阴影', 'Bid Shading', 'bid', 'DSP 预估竞争价格并适度压低出价，以减少第一价格拍卖中的“赢家诅咒”与过度支付。', '#m15', 'A2'],

      ['CTR · 点击率', 'Click-Through Rate', 'met', '点击 ÷ 曝光；衡量素材与版位吸引点击的能力。', '#m6', 'M06'],
      ['CVR · 转化率', 'Conversion Rate', 'met', '转化 ÷ 点击；衡量点击之后的落地页、价格、受众匹配等承接能力。', '#m6', 'M06'],
      ['AOV · 客单价', 'Average Order Value', 'met', '收入 ÷ 订单数；客单价提高会放大每次转化的价值。', '#m6', 'M06'],
      ['ROAS · 广告支出回报', 'Return on Ad Spend', 'met', '归因到广告的收入 ÷ 广告花费；平台报表口径的 ROAS 可能把自然转化算进来，不等于增量回报。', '#m6', 'M06'],
      ['iROAS · 增量支出回报', 'Incremental ROAS', 'met', '增量收入 ÷ 广告花费；只能通过对照实验、holdout 或可信的因果设计测量。', '#m8', 'M08'],
      ['保本 ROAS', 'Break-even ROAS', 'met', '覆盖商品成本所需的 ROAS，等于 1 ÷ 毛利率；例如毛利率 40% → 保本 ROAS = 2.5。', '#m6', 'M06'],
      ['LTV · 用户生命周期价值', 'Lifetime Value', 'met', '一个用户在整个生命周期内贡献的（通常是毛利口径的）价值，用来与获客成本对比。', '#m6', 'M06'],
      ['CAC · 获客成本', 'Customer Acquisition Cost', 'met', '获得一个新付费用户所需的成本；常与 LTV 对比，并结合回收期一起看。', '#m6', 'M06'],
      ['Attribution Window · 归因窗口', 'Attribution Window', 'met', '点击或曝光后多久之内发生的转化才计入某次广告触点；窗口越长，归因到的转化通常越多。', '#m8', 'M08'],
      ['Last-click · 末次点击归因', 'Last-click Attribution', 'met', '把全部功劳给转化前最后一次点击的模型；简单但忽略前序触点。', '#m8', 'M08'],
      ['Incrementality · 增量', 'Incrementality', 'met', '广告真正带来的额外转化，而不是本来就会发生的转化；靠随机对照实验等方法估计。', '#m8', 'M08'],
      ['MMM · 营销组合模型', 'Marketing Mix Modeling', 'met', '用聚合时间序列数据（含季节、宏观因素）估计各渠道贡献的统计模型，不依赖用户级追踪。', '#m8', 'M08'],
      ['p-value · p 值', 'p-value', 'met', '在 H₀ 为真的前提下，出现当前或更极端差异的概率；不是“H₀ 为真的概率”。', '#m14', 'A1'],
      ['Statistical Power · 统计功效', '1 − β', 'met', '真实存在效应时，实验能正确检测到它的概率；常用 80% 或 90%。', '#m14', 'A1'],
      ['MDE · 最小可检测效应', 'Minimum Detectable Effect', 'met', '在给定 α、功效与样本量下能够可靠检出的最小提升；样本量与 MDE 的平方成反比。', '#m14', 'A1'],
      ['SRM · 样本比例失衡', 'Sample Ratio Mismatch', 'met', '实际分流比例显著偏离设计比例（如应为 50 / 50 却观察到 53 / 47），通常提示分流或埋点有 bug。', '#m14', 'A1'],

      ['Pixel · 浏览器像素', 'Tracking Pixel', 'trk', '加载在网页中的跟踪代码，向平台上报页面事件；在浏览器端受 iOS / Safari / 同意设置等影响。', '#m9', 'M09'],
      ['Events API · 服务端事件 API', 'Events API / Conversions API', 'trk', '从服务器直接上报事件到平台的接口；与浏览器 Pixel 常共用 event_id 去重。', '#m9', 'M09'],
      ['ttclid', 'TikTok Click ID', 'trk', 'TikTok 加在落地页 URL 上的点击标识，用来把广告点击与后续转化关联起来。', '#m9', 'M09'],
      ['event_id · 事件唯一标识', 'Event ID', 'trk', '区分一次事件（以及去重）的唯一 ID；同一事件由 Pixel 与 Events API 双报时应保持一致。', '#m9', 'M09'],
      ['Consent · 用户同意', 'Consent', 'trk', '用户对 Cookie、数据使用或个性化广告的授权；未同意时应按政策降级或停止相关标签与数据传输。', '#m10', 'M10'],
      ['TCF · 透明与同意框架', 'Transparency and Consent Framework', 'trk', 'IAB Europe 的同意信号框架，常见为 TCF 字符串，向供应商传递同意目的与范围。', '#m10', 'M10'],
      ['ATT · 应用跟踪透明度', 'App Tracking Transparency', 'trk', 'iOS 的 App 跟踪授权框架；用户拒绝后，广告主无法获取 IDFA 等跨 App 追踪标识。', '#m10', 'M10'],
      ['SKAdNetwork / SKAN', 'StoreKit Ad Network', 'trk', 'Apple 的隐私保护归因框架：不直接暴露用户标识，用带隐私阈值的回传与聚合报告衡量安装与转化；继任框架是 AdAttributionKit（iOS 17.4+）。', '#m10', 'M10'],
      ['ITP · 智能防跟踪', 'Intelligent Tracking Prevention', 'trk', 'Safari 的防跟踪机制，会限制第三方 Cookie 与脚本可写入 Cookie 的生存期，影响网页归因。', '#m10', 'M10'],

      ['IVT · 无效流量', 'Invalid Traffic', 'ivt', '不应计入计费或应被过滤 / 折价的流量，包括一般无效流量（GIVT）与复杂无效流量（SIVT）。', '#m16', 'A3'],
      ['GIVT · 一般无效流量', 'General Invalid Traffic', 'ivt', '通常可用名单与规则识别的无效流量，如已知爬虫、数据中心批量请求、部分代理流量。', '#m16', 'A3'],
      ['SIVT · 复杂无效流量', 'Sophisticated Invalid Traffic', 'ivt', '伪装成真实用户、需要多信号与行为 / 设备分析识别的无效流量，如点击农场、点击注入、广告堆叠。', '#m16', 'A3'],
      ['CTIT · 点击到安装时间', 'Click-to-Install Time', 'ivt', '点击与安装之间的时间间隔；点击注入常表现为极短 CTIT，点击农场可能把 CTIT 集中在几十秒区间。', '#m16', 'A3'],
      ['Viewability · 可见性', 'Viewability', 'ivt', '广告是否真的进入用户视口；常见 MRC 标准为展示广告 50% 像素可见 ≥1 秒、视频 ≥2 秒（以最新口径为准）。', '#m16', 'A3'],
      ['HMAC 签名', 'Hash-based Message Authentication Code', 'ivt', '用共享密钥对回调参数生成的消息认证码，验证完整性与来源；不证明点击者是真人与转化有效。', '#m16', 'A3'],
      ['Replay Attack · 重放攻击', 'Replay Attack', 'ivt', '截获并重复发送合法请求或回调以重复计费 / 计数；用 nonce、时间戳窗口与 event_id 幂等防御。', '#m16', 'A3'],
      ['Click Injection · 点击注入', 'Click Injection', 'ivt', 'Android 上恶意 App 监听“新应用安装”广播，在应用首次打开前伪造一次点击，抢走自然量或其他渠道的末次点击归因；典型信号是 CTIT 极短。', '#m16', 'A3'],
      ['Click Flooding · 点击洪水', 'Click Flooding', 'ivt', '在用户不知情时批量上报假点击，赌其中一部分人之后会自然安装，从而抢走末次点击归因；表现为点击量巨大但转化率极低、CTIT 分布又长又平。', '#m16', 'A3'],
      ['Ad Stacking · 广告堆叠', 'Ad Stacking', 'ivt', '把多个广告重叠或藏进不可见像素，却上报多次曝光；信号包括极低可见性与单设备并发多版位曝光。', '#m16', 'A3']
    ];
    const input = id('glossary-q'), list = id('glossary-list'), cats = id('glossary-cats'), empty = id('glossary-empty'), count = id('glossary-count');
    let cat = 'all';
    const GESC = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const CAT_LABEL = { all: '全部', eco: '生态与交易', bid: '竞价与计费', met: '指标、归因与统计', trk: '埋点与隐私', ivt: '反作弊与流量质量' };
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
        '<article class="gl-card" data-cat="' + g[2] + '"><div class="gl-head"><b>' + GESC(g[0]) + '</b><span>' + GESC(g[1]) + '</span></div><p>' + GESC(g[3]) + '</p><a class="gl-ref" href="' + g[4] + '" title="跳转到 ' + g[5] + '">' + g[5] + ' →</a></article>'
      ).join('');
      empty.hidden = rows.length > 0;
      count.textContent = '显示 ' + rows.length + ' / ' + G.length + ' 个术语' + (cat === 'all' ? '' : ' · ' + CAT_LABEL[cat]);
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
     M05 · 预算节奏实验室（Pacing Lab）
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
      id('pac-spent-sub').textContent = '预算 ' + fmtY(r.budget) + ' · ' + Math.round(r.total / r.budget * 100) + '%';
      id('pac-exhaust').textContent = mode === 'standard' ? '24:00' : fmtClock(r.exhaust);
      const cov = Math.round(r.coverage * 100);
      const evEl = id('pac-evening');
      evEl.textContent = cov >= 100 ? '完整覆盖' : (cov <= 0 ? '未覆盖' : '覆盖约 ' + cov + '%');
      evEl.className = cov >= 100 ? 'good' : (cov <= 0 ? 'bad' : 'mid');
      id('pac-exhaust').className = (mode === 'accelerated' && r.exhaust < 18) ? 'bad' : 'good';
      const chart = id('pac-chart');
      chart.dataset.mode = mode;
      chart.innerHTML = SH.map((s, h) => {
        const cap = POTENTIAL * s;
        const ghost = (cap / MAXCAP * 100).toFixed(1);
        const fill = (r.spend[h] / MAXCAP * 100).toFixed(2);
        const hi = HI.indexOf(h) !== -1 ? ' hi' : '';
        const label = String(h).padStart(2, '0') + ':00–' + String(h).padStart(2, '0') + ':59 · 花费 ' + fmtY(r.spend[h]) + ' · 可用机会 ' + fmtY(cap);
        return '<div class="pac-col' + hi + '" title="' + label + '"><i class="pc-ghost" style="height:' + ghost + '%"></i><b class="pc-fill' + (r.spend[h] <= 0.005 ? ' zero' : '') + '" style="height:0%" data-h="' + fill + '%"></b></div>';
      }).join('');
      const fills = Array.from(chart.querySelectorAll('.pc-fill'));
      const apply = () => fills.forEach((f, i) => { f.style.transitionDelay = (animate ? Math.min(i * 22, 420) : 0) + 'ms'; f.style.height = f.dataset.h; });
      if (animate) requestAnimationFrame(() => requestAnimationFrame(apply)); else apply();
      const vd = id('pac-verdict');
      if (mode === 'standard') {
        vd.className = 'pac-verdict good';
        vd.innerHTML = '<b>✅ 标准投放：</b>预算按全天流量占比均匀消耗，24:00 正好花完 <b>' + fmtY(r.total) + '</b>；晚间 18–22 时的高转化机会被完整覆盖。适合希望全天平稳交付、不提前结束投放的账户。';
      } else if (r.exhaust <= 18) {
        vd.className = 'pac-verdict bad';
        vd.innerHTML = '<b>⚠️ 加速投放：</b>预算在 <b>' + fmtClock(r.exhaust) + '</b> 就耗尽——到 18:00 之前已经没有预算，<b>错过晚间 18–22 时的高转化时段</b>（约占全天机会的 ' + Math.round(HI_SHARE * 100) + '%）。除非需要抢量且 CPA 可控，否则优先标准投放，或提高预算 / 降低放量速度。';
      } else if (r.coverage < 1) {
        vd.className = 'pac-verdict mid';
        vd.innerHTML = '<b>◐ 加速投放：</b>预算在 <b>' + fmtClock(r.exhaust) + '</b> 耗尽，晚间高峰只覆盖约 <b>' + cov + '%</b> 的机会。提前放量能抢量，但会牺牲一部分晚间高转化时段；请对照 CPA 与预算决定是否切换标准投放。';
      } else {
        vd.className = 'pac-verdict good';
        vd.innerHTML = '<b>加速投放：</b>预算能撑到 <b>' + fmtClock(r.exhaust) + '</b>，基本覆盖了晚间高峰。仍然要留意：加速投放可能在竞争高峰出价更高，导致 CPA 波动。';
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
     附录 E · 广告形态图鉴（Ad Format Gallery）
     ============================================================ */
  (function initFmtGallery() {
    const root = id('fmt-gallery'); if (!root) return;
    const stage = id('fg-stage'), info = id('fg-info'), cap = id('fg-caption'), plats = id('fg-platforms'), fmts = id('fg-formats'), dots = id('fg-dots');
    let curP = 'tiktok', curK = 'tt_infeed', fgTO = [], fgIV = [];
    const later = (fn, ms) => { const t = setTimeout(fn, ms); fgTO.push(t); return t; };
    const every = (fn, ms) => { const t = setInterval(fn, ms); fgIV.push(t); return t; };
    const clearFg = () => { fgTO.forEach(clearTimeout); fgIV.forEach(clearInterval); fgTO = []; fgIV = []; };
    const PLATFORMS = [
      { k: 'tiktok', name: 'TikTok', sub: '10 种形态 · 短视频 / 直播 / 搜索' },
      { k: 'google', name: 'Google', sub: '4 种形态 · 搜索 / 展示 / YouTube / Shopping' },
      { k: 'meta', name: 'Meta', sub: '4 种形态 · Facebook / Instagram' },
      { k: 'amazon', name: 'Amazon', sub: '2 种形态 · 搜索与品牌广告' }
    ];
    const ITEMS = [
      { k: 'tt_infeed', p: 'tiktok', name: '信息流广告', en: 'In-Feed Ads', tag: '竖屏视频 / 图片 · 自动播放', where: 'TikTok「For You」信息流：用户上下滑的视频之间。', sub: '最原生的 TikTok 广告：看起来像一条普通短视频，但在账号旁标有 Sponsored，并可带 CTA。', demo: '视频自动循环、进度条走完、音乐转盘旋转；点右侧 ♥ 点赞，计数会 +1。', watch: '适合曝光、点击、转化、App 安装等多种目标。看 2 秒 / 完播、互动、点击与最终转化；把「高播放、低转化」与「点击高、留存差」分开诊断。' },
      { k: 'tt_topview', p: 'tiktok', name: '开屏 / TopView', en: 'TopView', tag: '全屏视频 · 开屏第一眼', where: '打开 TikTok 后的第一屏（首刷开屏位）。', sub: '打开 App 立刻占满屏幕的品牌视频，带倒计时 / 跳过与品牌 CTA。', demo: '倒计时 3 秒后「跳过」按钮可点；点击后广告退场，进入信息流。', watch: '适合新品发布、大事件、品牌记忆度。看触达、播放 / 完播、品牌搜索与回忆度；可用性、时长与计费因市场与档期而异。' },
      { k: 'tt_spark', p: 'tiktok', name: 'Spark Ads · 加热原生帖', en: 'Spark Ads', tag: '原生帖 · 作者授权', where: 'For You 信息流中，以品牌或创作者的原生帖子形态出现。', sub: '不是重新做一条广告，而是把已有的原生 TikTok 帖子用 Spark 加热；保留原帖的点赞、评论与转发。', demo: '点「用 Spark 加热」：帖子出现 Sponsored · Spark Ads 标记与 Reach 提示，互动数据保持原生。真实投放需帖子作者授权。', watch: '适合放大已验证的爆款或达人内容、积累社交证明。看互动率、完播、关注与转化；确保获得作者授权并核对可推广范围。' },
      { k: 'tt_carousel', p: 'tiktok', name: '轮播广告 · Carousel', en: 'Carousel Ads', tag: '多卡片 · 可左右滑', where: 'For You 信息流中以多张可滑动卡片出现。', sub: '一个广告位里放多张图片 / 卡片，用户左右滑动查看不同卖点或商品。', demo: '卡片每 1.9 秒自动轮播；点圆点可跳到「修护、防晒、面膜、眼霜」任意一张。', watch: '适合多 SKU、分步骤讲卖点、对比场景。看首卡点击、滑动到第 N 张的比例、各卡转化；卡数不宜堆太多。' },
      { k: 'tt_collection', p: 'tiktok', name: 'Video Shopping Ads · 视频 + 商品卡', en: 'Video Shopping Ads', tag: '视频 + 即点商品网格', where: 'For You 中：视频下方 / 全屏内嵌一组商品卡。', sub: '用一条视频吸引注意，同时直接展示多个可点击商品，用户可快速进入商品详情或购物流程。这种版式早期叫 Collection Ads，2023 年起并入 Video Shopping Ads。', demo: '视频播放后商品面板自动滑入；点任意商品卡，底部会显示「已选商品 → 商品页」提示。', watch: '适合电商与多 SKU 零售，缩短「看到 → 选商品」的路径。看商品卡点击、加购与购买；确保商品目录、价格与库存同步。' },
      { k: 'tt_leadgen', p: 'tiktok', name: 'Lead Generation Ads · 线索表单', en: 'Lead Generation Ads', tag: '站内表单 · 自动填充', where: 'For You 信息流中的广告 + 点击 CTA 后在站内展开的表单。', sub: '用户不用离开 App，就能用已填好的个人资料提交线索（姓名、邮箱等由平台提供且受用户授权约束）。', demo: '点「获取专属方案」展开表单；点「提交」显示 ✓ 提交成功与 Lead 事件提示。', watch: '适合线索型业务（医美、教育、B2B、本地服务）。看表单打开率、提交率、有效线索率与后续成交；注意同意与线索质量。' },
      { k: 'tt_live', p: 'tiktok', name: '直播购物广告 · LIVE GMV Max', en: 'LIVE GMV Max', tag: '直播带货 · 实时互动', where: '直播广场 / For You 的直播入口与直播卡片；广告把人带进直播间。', sub: '直播本身就是转化的发生地：主播试用、评论区、置顶商品卡与限时优惠共同推动现场下单。原名 LIVE Shopping Ads；2025 年 7 月起，在 TikTok Shop 成交的直播广告统一用 LIVE GMV Max 创建。', demo: '「LIVE」闪烁、观众数递增、爱心上浮、评论滚动；点「去购买」提示打开直播间商品卡。', watch: '适合新品首发、限时促销、达人带货。看进房率、人均观看时长、商品点击、GMV 与退货率；广告目标是「带对的人进房」，不是只看曝光。' },
      { k: 'tt_search', p: 'tiktok', name: 'Search Ads · 搜索结果广告', en: 'Search Ads', tag: '搜索词触发 · 列表顶部', where: 'TikTok 搜索结果页中，与用户搜索词匹配的广告结果。', sub: '用户在主动搜索时出现，意图比信息流更强；结果中明确标注 Ad / 广告。', demo: '搜索框自动输入 glow serum，结果渐显：第一条带「Ad · 广告」与 Shop now，下面才是自然结果。', watch: '适合品牌词防守、品类词截流与商品购买。看搜索词相关性、CTR、转化率与 CPA；把「品牌词」与「品类词」分开评估。' },
      { k: 'tt_app', p: 'tiktok', name: 'App Promotion Ads · 应用推广', en: 'App Promotion Ads', tag: '应用下载 / 打开 · 安装后事件', where: 'For You 等信息流：带应用图标、评分与 Install CTA 的广告。', sub: '目标是下载、打开或应用内行为，而不是站内购买；可与 MMP / Events API 度量安装后事件。', demo: '点「Install」：进度条从 0 到 100%，按钮变成 Open，并出现 app_install → MMP / 回传提示。', watch: '适合 App 拉新、激活、付费。看安装成本、激活率、次留 / 付费与 ROI；用深层链接直达关键页面，区分点击与真实安装。' },
      { k: 'tt_dynamic', p: 'tiktok', name: 'Catalog Ads · 动态商品广告', en: 'Catalog Ads', tag: '按行为推荐的商品橱窗', where: 'For You 信息流中以多商品橱窗形式出现（需要商品目录与信号）。', sub: '基于商品目录和用户行为（浏览、加购、购买等）动态组合要展示的卡片，让每个人看到不同的橱窗。原名 Dynamic Showcase Ads，现已并入 Video Shopping Ads（Catalog）。', demo: '顶部展示行为标签；四张商品卡依次被高亮为「为你推荐」。点任意商品查看提示。', watch: '适合 SKU 多、想再营销或做个性化推荐的电商。看商品点击、加购与 ROAS；先保证 feed 数据干净、价格库存与授权一致。' },
      { k: 'gg_search', p: 'google', name: 'Google 搜索广告', en: 'Search Ads', tag: '文字链 + 附加链接 · CPC', where: 'Google 搜索结果页顶部 / 底部，与搜索词高度相关的位置。', sub: '用标题、描述与附加链接直接回答搜索意图；通常按点击计费（具体出价与版式以 Google Ads 为准）。', demo: '搜索框输入 best running shoes，首条带 Sponsored 的结果展开：标题、描述与多条附加链接。', watch: '适合有明确检索需求的品类与品牌词 / 品类词。看展示份额、点击率、转化率与 CPA；定期复盘搜索词与否定词。' },
      { k: 'gg_display', p: 'google', name: 'Google 展示广告 · Display（GDN）', en: 'Responsive Display Ads', tag: '图片 / 自适应 · 跨网站', where: 'Google 展示广告网络中的新闻 / 博客 / App 等内容页侧栏、文中等位置。', sub: '响应式展示广告会根据可用尺寸自动组合图片、标题与 CTA，出现在大量合作网站与 App 上。', demo: '文章页 300×250 侧栏广告每 1.8 秒轮换一个创意版本（图片 + 标题 + CTA），展示「自动组合」的感觉。', watch: '适合再营销、认知与低成本流量。看展示、点击、转化与可见性；注意频控、品牌安全与「展示多、转化少」的漏斗。' },
      { k: 'gg_youtube', p: 'google', name: 'YouTube 可跳过插播广告', en: 'Skippable In-Stream', tag: '视频前贴片 · 5 秒后可跳过', where: 'YouTube 视频播放前 / 中的视频广告位。', sub: '观众通常 5 秒后可以跳过（具体规则以 Google 官方为准）；演示缩短为 3 秒倒计时，方便体验。', demo: '点「跳过广告」或等倒计时结束再点：广告退场，进入正片；可重播再看一遍。', watch: '适合品牌故事、产品演示与再营销。看有效观看、观看时长、互动与转化；前 5 秒给出留下来的理由。' },
      { k: 'gg_shopping', p: 'google', name: 'Google Shopping 购物广告', en: 'Shopping Ads', tag: '商品图 + 价格 + 店铺', where: 'Google 搜索结果中的购物模块与 Shopping 标签页；商品信息来自 Merchant Center。', sub: '用真实商品图、标题、价格与商家信息展示在购物搜索中；用户已经在比较购买。', demo: '搜索 skincare gift set 后四张商品卡依次进入；点卡片显示进入商家商品页的提示。', watch: '适合电商与有商品目录的广告主。看商品点击、转化价值与 ROAS；保持 feed 的标题、价格、库存与评分实时准确。' },
      { k: 'meta_fb', p: 'meta', name: 'Facebook Feed 赞助帖', en: 'Sponsored Post (Facebook Feed)', tag: '信息流 · 图片 / 视频 / 轮播', where: 'Facebook 桌面与移动端动态消息（Feed）中，来自主页的赞助贴。', sub: '以主页帖子的形式出现：头像 + 文案 + 图片 / 视频 / 轮播 + 链接卡与 CTA，并标注 Sponsored。', demo: '视频自动播放（示意）；点「赞」按钮：按钮变蓝、心情计数 +1；可点评论 / 分享区域观察反馈。', watch: '适合品牌认知、社区互动、引流与转化。看触达、互动率、链接点击、转化与频次；素材要像主页内容而不是硬广。' },
      { k: 'meta_igfeed', p: 'meta', name: 'Instagram Feed 广告', en: 'Sponsored Post (Instagram Feed)', tag: '方形 / 竖版创意 · 信息流', where: 'Instagram 主页信息流（Feed）中，账号帖子之间。', sub: '以图片或视频帖子出现，带 Sponsored 标签与 CTA；视觉质量决定点击与收藏。', demo: '点创意区或 ♥ 点赞：心形弹出、计数 +1；底部「Shop Now」为明确 CTA。', watch: '适合视觉驱动品类与再营销。看触达、收藏 / 点赞、点击与转化；与 Stories / Reels 的素材比例不同，别混用。' },
      { k: 'meta_igstories', p: 'meta', name: 'Instagram Stories 广告', en: 'Stories Ads', tag: '全屏竖版 · 沉浸翻页', where: 'Instagram 用户查看好友 Stories 之间的全屏插播。', sub: '全屏竖版（9:16）、带进度条与上滑 / 点击 CTA；更沉浸，适合品牌故事与导流。', demo: '点击底部「Shop Now ↑」：模拟跳转到落地页；点右上「×」或「返回」回到 Story。', watch: '适合品牌种草、新品与限时活动。看触达、故事完播 / 退出、上滑或点击、落地页转化；注意文字与 CTA 避开顶部、底部 UI。' },
      { k: 'meta_igreels', p: 'meta', name: 'Instagram Reels 广告', en: 'Reels Ads', tag: '全屏竖视频 · Reels 之间', where: 'Instagram Reels 标签页中，用户上下滑动的短视频之间。', sub: '全屏竖屏视频，右侧互动栏、底部账号与文案、底部 CTA；靠内容本身赢取停留。', demo: '视频自动循环，右侧 ♥ / 评论 / 分享与底部 Shop Now 可点；点 CTA 出现链接提示。', watch: '适合种草、触达新受众与再营销。看 2 秒播放 / 完播、互动、点击与转化；内容需原生、节奏快。' },
      { k: 'amz_sp', p: 'amazon', name: 'Amazon Sponsored Products', en: 'Sponsored Products', tag: '搜索结果 · 按点击计费', where: 'Amazon 搜索结果页（顶部 / 中部 / 底部）与商品详情页，带 Sponsored 标签。', sub: '把单个商品推到正在搜索或浏览同类商品的人面前，通常按点击计费（CPC）。', demo: '搜索结果页中两条「Sponsored」商品交替高亮；点任意一条显示进入商品详情页的提示。', watch: '适合已有商品页与评价的卖家。看点击、广告销售额、ACOS / ROAS；优化标题、主图、价格与评价。' },
      { k: 'amz_sb', p: 'amazon', name: 'Amazon Sponsored Brands', en: 'Sponsored Brands', tag: '品牌横幅 + 商品组', where: 'Amazon 搜索结果页顶部的品牌广告位（不同站点可用性与版式略有差异）。', sub: '以品牌 logo、标题与一组商品卡片（常见 3 个）展示品牌与核心 SKU，通常按点击计费。', demo: '顶部品牌横幅滑入，多张商品卡依次出现；点「Shop GlowSkin」或商品卡显示提示。', watch: '适合品牌型卖家与系列商品。看品牌页 / 商品点击、广告销售额与 ACOS；用于建立品牌搜索与系列认知。' }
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
        <p>清晨 3 步，把熬夜脸救回来 ✨ <b>#skincare #glow</b></p>
        <div class="fg-tt-cta">Shop now <span>›</span></div>
      </div>
      <div class="fg-tt-disc">♫</div><div class="fg-tt-sound">Original sound – glowskin</div>
      <div class="fg-tt-prog"><i></i></div>`);
    V.tt_topview = () => PH('ttv tt-topview', `
      <div class="fg-tv-ad">
        <div class="fg-tt-scene">${GLOW('GLOWSKIN', '清晨 3 分钟 · 肌肤醒过来')}</div>
        <span class="fg-tv-tag">TopView · 开屏</span>
        <button type="button" class="fg-tv-skip" data-act="tt-skip" disabled><span id="fg-tv-count">3</span> 秒后可跳过</button>
        <div class="fg-tv-cta">立即体验 <span>›</span></div>
      </div>
      <div class="fg-tv-feed"><div class="fg-tv-feedtop"><b>For You</b></div>
        <div class="fg-tv-feedcard"><span class="fg-ava g1"></span><div><b>@daily.lin</b><p>你已经进入信息流 · 继续下滑看视频</p></div></div>
        <div class="fg-tv-feedcard"><span class="fg-ava g2"></span><div><b>@momo.skin</b><p>开屏之后，第一条自然视频</p></div></div>
        <div class="fg-tv-feedcard"><span class="fg-ava g3"></span><div><b>@fitpulse</b><p>7 分钟训练开始</p></div></div>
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
        <button type="button" class="fg-spark-btn" data-act="tt-boost" aria-pressed="false" data-on="🔥 加热中 · Spark Ads 生效" data-off="🚀 用 Spark 加热这条原生帖">🚀 用 Spark 加热这条原生帖</button>
      </div>
      <div class="fg-tt-disc">♫</div><div class="fg-tt-sound">Original sound – glowskin.official</div>
      <div class="fg-tt-prog"><i></i></div>`);
    V.tt_carousel = () => PH('ttv tt-carouself', `
      <div class="fg-car-head"><span class="fg-spon-inline">Sponsored</span><b>GlowSkin</b><span>Shop now ›</span></div>
      <div class="fg-car-win"><div class="fg-car-track" id="fg-car-track">
        ${[['修护精华', 'Repair Serum', 'v1'], ['清透防晒', 'UV Shield', 'v2'], ['舒缓面膜', 'Calm Mask', 'v3'], ['焕亮眼霜', 'Eye Cream', 'v4']].map((c, i) => `<div class="fg-car-card ${c[2]}" data-title="${c[0]} · ${c[1]}"><div class="fg-bottle"><i></i><i></i></div><span class="fg-car-series">GLOWSKIN · 0${i + 1}</span><b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}
      </div></div>
      <div class="fg-car-dots" id="fg-car-dots">${[0, 1, 2, 3].map(i => `<button type="button" class="${i === 0 ? 'on' : ''}" data-act="tt-car-dot" data-i="${i}" aria-label="第 ${i + 1} 张"></button>`).join('')}</div>
      <div class="fg-car-cap" id="fg-car-cap">1 / 4 · 修护精华 · Repair Serum</div>
      <div class="fg-car-cta">Shop now <span>›</span></div>`);
    V.tt_collection = () => PH('ttv tt-coll', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-coll-video"><div class="fg-tt-scene">${GLOW('GLOWSKIN', 'Your 7-day glow ritual')}</div><span class="fg-spon">Sponsored</span><div class="fg-coll-copy"><div class="fg-tt-user">@glowskin</div><p>一套搞定晨间护肤</p></div></div>
      <div class="fg-coll-sheet"><div class="fg-coll-hd"><b>Shop the routine</b><span>4 items</span></div><div class="fg-coll-grid">
        ${[['修护精华', '¥188', 'fg-c1'], ['清透防晒', '¥129', 'fg-c2'], ['舒缓面膜', '¥69', 'fg-c3'], ['焕亮眼霜', '¥159', 'fg-c4']].map(c => `<button type="button" class="fg-coll-item ${c[2]}" data-act="tt-coll" data-name="${c[0]}" data-note="已选「{name}」→ 进入商品详情页（示意）"><i></i><b>${c[0]}</b><span>${c[1]}</span></button>`).join('')}
      </div></div>
      <div class="fg-coll-toast" id="fg-coll-toast">点任一商品卡查看反馈</div>`);
    V.tt_leadgen = () => PH('ttv tt-lead', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-lead-hero"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><span class="fg-spon">Sponsored</span><b>免费领取 7 天护肤方案</b><small>填写后由 GlowSkin 顾问联系</small></div>
      <button type="button" class="fg-lead-open" data-act="tt-lead-open">获取专属方案</button>
      <div class="fg-lead-panel"><div class="fg-lead-hd"><b>领取专属方案</b><small>一键填充 · 无需跳出</small></div><label>姓名<input type="text" value="Lin" readonly></label><label>Email<input type="text" value="lin@example.com" readonly></label><button type="button" class="fg-lead-submit" data-act="tt-lead-submit">提交</button><div class="fg-lead-ok">✓ 提交成功 <em>Lead → Events API</em></div></div>`);
    V.tt_live = () => PH('ttv tt-livef', `
      <div class="fg-live-scene"><div class="fg-live-glow"></div><div class="fg-bottle"><i></i><i></i></div><div class="fg-live-host">🌸 GlowSkin 官方直播<small>主播正在试用修护精华</small></div></div>
      <div class="fg-live-top"><span class="fg-live-badge"><i></i>LIVE</span><span class="fg-live-viewers"><b id="fg-live-viewers">2,318</b> 人正在看</span><span class="fg-live-x">✕</span></div>
      <div class="fg-live-hearts"><i>❤</i><i>❤</i><i>😍</i><i>❤</i><i>✨</i><i>❤</i></div>
      <div class="fg-live-chat" id="fg-live-chat"><p>小鹿：这个精华好用吗？</p><p>Momo：已下单！</p><p>Kiki：主播皮肤好好 😍</p></div>
      <div class="fg-live-pin"><i class="fg-pin-pic"></i><div><b>修护精华 30ml</b><span>¥188 <s>¥239</s></span><em>直播专享</em></div><button type="button" data-act="tt-live-buy" data-done="已打开商品卡 ›">去购买</button></div>`);
    V.tt_search = () => PH('ttv tt-searchf', `
      <div class="fg-sbar"><span>🔍</span><b id="fg-squery"></b><i class="fg-caret"></i><span class="fg-sbtn">Search</span></div>
      <div class="fg-ttabs"><span class="on">Top</span><span>Users</span><span>Videos</span><span>Sounds</span><span>LIVE</span><span>Products</span></div>
      <div class="fg-sres">
        <div class="fg-sres-item fg-sres-ad"><div class="fg-sres-head"><span class="fg-ad-pill">Ad · 广告</span><span>GlowSkin</span></div><div class="fg-sres-thumb v3"><i class="fg-bottle sm"><i></i><i></i></i></div><div class="fg-sres-body"><b>GlowSkin Repair Serum</b><p>7 天焕亮 · 修护屏障 · 敏感肌可用</p><span class="fg-sres-cta">Shop now ›</span></div></div>
        <div class="fg-sres-item"><div class="fg-sres-thumb v1"><span>▶</span></div><div class="fg-sres-body"><b>#glowroutine 早安护肤 vlog</b><p>@daily.lin · 12.1K plays</p></div></div>
        <div class="fg-sres-item"><div class="fg-sres-thumb v2"><span>▶</span></div><div class="fg-sres-body"><b>“熬夜脸”急救精华实测</b><p>@momo.skin · 8.7K plays</p></div></div>
      </div>`);
    V.tt_app = () => PH('ttv tt-appf', `
      <div class="fg-tt-top"><span>Following</span><b>For You</b><span>🔍</span></div>
      <div class="fg-app-hero"><div class="fg-app-ring"></div><div class="fg-app-phone"><div class="fg-app-phonein"><b>7 MIN</b><span>DAILY FIT</span></div></div><span class="fg-spon">Sponsored</span></div>
      <div class="fg-app-copy"><p>每天 7 分钟，跟练燃脂不重样</p></div>
      <div class="fg-app-card"><div class="fg-appicon">FP</div><div class="fg-app-meta"><b>FitPulse · 7 Min</b><span>★★★★★ 4.8 · Free</span><small>In-App Purchases</small></div><button type="button" class="fg-app-install" data-act="tt-app-install" data-installing="安装中…" data-open="打开" data-note="✓ 安装完成 · app_install 回传 MMP / Events API">Install</button></div>
      <div class="fg-app-prog" id="fg-app-prog"><i id="fg-app-progfill"></i></div>
      <div class="fg-app-note" id="fg-app-note">安装后由 MMP / Events API 回传 app_install</div>`);
    V.tt_dynamic = () => PH('ttv tt-dsa', `
      <div class="fg-dsa-head"><b>Catalog Ads</b><span>为你推荐</span></div>
      <div class="fg-dsa-chips"><span>👀 浏览 · 跑步鞋</span><span>🛒 加购 · 瑜伽垫</span><span>🔁 复购 · 面膜</span></div>
      <div class="fg-dsa-grid">
        ${[['轻跑鞋', '¥299', '👟'], ['瑜伽垫', '¥89', '🧘'], ['修护面膜', '¥69', '🧖'], ['清透防晒', '¥129', '☀️']].map((c, i) => `<button type="button" class="fg-dsa-item" data-act="tt-dsa" data-name="${c[0]}" data-note="点选「{name}」→ 进入商品页；商品卡会按行为动态组合" style="animation-delay:${i * 0.25}s"><span>${c[2]}</span><b>${c[0]}</b><em>${c[1]}</em></button>`).join('')}
      </div>
      <div class="fg-dsa-note" id="fg-dsa-note">按行为动态组合商品卡 · 点一张试试</div>`);
    V.gg_search = () => B('ggsearch', 'google.com/search?q=best+running+shoes', `
      <div class="fg-ghead"><span class="fg-glogo"><i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i></span><div class="fg-gsearch"><b id="fg-gquery"></b><i class="fg-caret"></i></div></div>
      <div class="fg-gtabs"><span class="on">All</span><span>Shopping</span><span>Videos</span><span>News</span><span>Maps</span></div>
      <div class="fg-gres">
        <div class="fg-gad"><div class="fg-gad-top"><span class="fg-ad-pill">Sponsored</span><span>fitpulse.example</span></div><a class="fg-gtitle">FitPulse Running Shoes — Built for Daily Miles</a><p>Lightweight cushioning, breathable knit upper and all-day comfort. Free shipping on selected styles.</p><div class="fg-gsitelinks"><span>Shop now</span><span>Best sellers</span><span>Size guide</span><span>Reviews</span></div></div>
        <div class="fg-gorganic"><span class="fg-gsite">runnerworld.example › guides</span><a class="fg-gtitle small">How to pick your first pair of running shoes</a><p>Stack height, drop and how to try shoes before you buy…</p></div>
        <div class="fg-gorganic"><span class="fg-gsite">runningclub.example › tips</span><a class="fg-gtitle small">Cushioning vs stability: what actually matters</a><p>A practical guide based on your stride and weekly mileage…</p></div>
      </div>
      <div class="fg-gnote" id="fg-gnote">首条为搜索广告 · 带 Sponsored 标识与附加链接</div>`);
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
        <button type="button" class="fg-yt-skipbtn" data-act="gg-yt-skip" disabled><span id="fg-yt-count">3</span> 秒后可跳过</button>
        <div class="fg-yt-content"><b>正片开始 · 8 small habits for better sleep</b><small>▶ Playing · 0:00 / 6:12</small></div>
        <div class="fg-yt-bar"><i></i></div>
        <div class="fg-yt-ctrl">▶ 🔉 ⚙ ⛶</div>
      </div>
      <div class="fg-yt-below"><div class="fg-yt-title"><b>8 small habits for better sleep — and better skin</b><div class="fg-yt-meta"><span class="fg-yt-ava"></span><span>Daily Read</span><span>128K views · 1 day ago</span></div></div>
        <div class="fg-yt-next"><span class="fg-yt-thumb"></span><div><b>Next: A 5-minute evening wind-down</b><small>Daily Read · 4:20</small></div></div></div>
      </div>`);
    V.gg_shopping = () => B('ggshop', 'google.com/search?q=skincare+gift+set&tbm=shop', `
      <div class="fg-ghead"><span class="fg-glogo small">Shopping</span><div class="fg-gsearch"><span>skincare gift set</span></div></div>
      <div class="fg-shoppromo">Sponsored products · 来自 Merchant Center 的商品 feed</div>
      <div class="fg-shopgrid">
        ${[['GlowSkin Repair Serum 30ml', '¥188', 'glowskin.example', 'kv1'], ['GlowSkin 7-Day Glow Set', '¥328', 'glowskin.example', 'kv2'], ['Hydra Boost Cream 50ml', '¥159', 'luma.example', 'kv3'], ['Calm Night Mask 5-pack', '¥99', 'luma.example', 'kv4']].map((p, i) => `<button type="button" class="fg-shopcard" data-act="gg-shop-card" data-name="${p[0]}" data-note="已进入「{name}」的商家商品页（示意）"><div class="fg-shopimg ${p[3]}"><div class="fg-bottle sm"><i></i><i></i></div><span>${i % 2 === 0 ? 'Sponsored' : '&nbsp;'}</span></div><b>${p[0]}</b><em>${p[1]}</em><small>${p[2]}</small></button>`).join('')}
      </div>
      <div class="fg-gnote" id="fg-gnote">商品图片、价格与商家来自 Merchant Center feed</div>`);
    V.meta_fb = () => B('fgfb', 'facebook.com', `
      <div class="fg-fb-top"><b>facebook</b><span class="fg-fb-tabs"><i>Home</i><i>Friends</i><i>Watch</i></span></div>
      <div class="fg-fb-post"><div class="fg-fb-head"><span class="fg-avatar fb">G</span><div><b>GlowSkin</b><small>Sponsored · 🌐</small></div><span class="fg-fb-more">···</span></div>
        <p class="fg-fb-copy">A fresh start for your skin. Meet the Repair Serum that works while you sleep. ✨</p>
        <div class="fg-fb-media"><div class="fg-tt-glow"></div><div class="fg-bottle"><i></i><i></i></div><b>GLOWSKIN</b><small>Repair Serum · overnight ritual</small><span class="fg-fb-video">▶ 0:12 · 自动播放（示意）</span></div>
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
      <div class="fg-reel-meta"><div class="fg-tt-user"><span class="fg-avatar ig sm">G</span> glowskin <span class="fg-reel-sp">Sponsored</span></div><p>夜间修护 routine 🌙 让皮肤在你睡觉时偷偷变好 <b>#glowreset</b></p><button type="button" class="fg-reel-cta" data-act="ig-reel-cta">Shop Now ›</button></div>
      <div class="fg-reel-toast" id="fg-reel-toast">glowskin.example/serum →</div>
      <div class="fg-reel-hint">↑ 下一条 Reel</div>
      <div class="fg-reel-bar"><i></i></div>`);
    V.amz_sp = () => B('amzsp', 'amazon.com/s?k=vitamin+c+serum', `${AMZNAV('vitamin c serum')}
      <div class="fg-amz-crumbs">Results · 1–16 of 3,000+ for “vitamin c serum”</div>
      <div class="fg-amz-list">
        <button type="button" class="fg-amz-row fg-amz-ad" data-act="amz-sp" data-note="已进入「GlowSkin Vitamin C Serum」商品详情页（示意）"><div class="fg-amz-thumb kv1"><div class="fg-bottle sm"><i></i><i></i></div></div><div class="fg-amz-info"><span class="fg-amz-spon">Sponsored</span><b>GlowSkin Vitamin C Serum — Brightening &amp; Hydrating, 30ml</b><div class="fg-amz-rate">★★★★☆ <small>1,284</small></div><span class="fg-amz-price">¥188.00</span><small>FREE delivery · In stock</small></div></button>
        <div class="fg-amz-row"><div class="fg-amz-thumb kv2"></div><div class="fg-amz-info"><b>LumaLeaf Hydrating Toner 200ml — Alcohol Free</b><div class="fg-amz-rate">★★★★★ <small>3,901</small></div><span class="fg-amz-price">¥96.00</span><small>FREE delivery · In stock</small></div></div>
        <button type="button" class="fg-amz-row fg-amz-ad ad2" data-act="amz-sp" data-note="已进入「GlowSkin Night Repair Cream」商品详情页（示意）"><div class="fg-amz-thumb kv3"><div class="fg-bottle sm"><i></i><i></i></div></div><div class="fg-amz-info"><span class="fg-amz-spon">Sponsored</span><b>GlowSkin Night Repair Cream — Overnight Barrier Care, 50ml</b><div class="fg-amz-rate">★★★★☆ <small>842</small></div><span class="fg-amz-price">¥159.00</span><small>FREE delivery · In stock</small></div></button>
      </div>
      <div class="fg-gnote" id="fg-gnote">Sponsored 商品与自然结果混排 · CPC 计费 · 点一条试试</div>`);
    V.amz_sb = () => B('amzsb', 'amazon.com/s?k=glowskin', `${AMZNAV('glowskin')}
      <div class="fg-sb-card"><div class="fg-sb-copy"><span class="fg-amz-spon">Sponsored</span><b>GlowSkin</b><span>焕亮修护系列 · 从早到晚的肌肤屏障</span><span class="fg-sb-link">Shop GlowSkin ›</span></div>
        <div class="fg-sb-items">${[['修护精华', '¥188', 'kv1'], ['清透防晒', '¥129', 'kv2'], ['舒缓面膜', '¥69', 'kv3']].map(p => `<button type="button" class="fg-sb-item" data-act="amz-sb" data-name="${p[0]}" data-note="点选「{name}」→ 进入商品详情页（示意）"><div class="fg-sb-thumb ${p[2]}"><div class="fg-bottle sm"><i></i><i></i></div></div><b>${p[0]}</b><span>${p[1]}</span></button>`).join('')}</div>
      </div>
      <div class="fg-amz-list"><div class="fg-amz-row"><div class="fg-amz-thumb kv4"></div><div class="fg-amz-info"><b>GlowSkin Discovery Set — 3-Step Travel Kit</b><div class="fg-amz-rate">★★★★☆ <small>512</small></div><span class="fg-amz-price">¥99.00</span><small>FREE delivery · In stock</small></div></div></div>
      <div class="fg-gnote" id="fg-gnote">品牌 logo + 标题 + 多商品卡片（常见 3 个）· 点商品试试</div>`);
    const DS = [
      '<div class="fg-disp-kv kv1"><div class="fg-bottle sm"><i></i><i></i></div></div><b>Wake up to glowing skin</b><span>GlowSkin Repair Serum</span><em>Shop now ›</em>',
      '<div class="fg-disp-kv kv2"><div class="fg-bottle sm"><i></i><i></i></div></div><b>Your 7-night glow ritual</b><span>Save 20% this week</span><em>Shop now ›</em>',
      '<div class="fg-disp-kv kv3"><div class="fg-bottle sm"><i></i><i></i></div></div><b>Sleep better. Glow brighter.</b><span>GlowSkin · Shop the set</span><em>Learn more ›</em>'
    ];
    function activate(k) {
      root._fgCar = null;
      if (k === 'tt_topview') {
        let n = 3; const btn = stage.querySelector('.fg-tv-skip'), cnt = stage.querySelector('#fg-tv-count');
        every(() => { if (btn.disabled && n > 0) { n--; if (n > 0) cnt.textContent = String(n); else { cnt.textContent = '0'; btn.disabled = false; btn.innerHTML = '跳过广告 ›'; } } }, 1000);
      }
      if (k === 'tt_carousel') {
        const track = stage.querySelector('#fg-car-track'), capEl = stage.querySelector('#fg-car-cap'), dotsEl = stage.querySelector('#fg-car-dots'), cards = Array.from(stage.querySelectorAll('.fg-car-card'));
        let i = 0;
        const setCar = (n) => { i = (n + cards.length) % cards.length; track.style.transform = 'translateX(-' + (i * 100) + '%)'; dotsEl.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i)); capEl.textContent = (i + 1) + ' / ' + cards.length + ' · ' + cards[i].dataset.title; };
        root._fgCar = setCar; setCar(0); every(() => setCar(i + 1), 1900);
      }
      if (k === 'tt_live') {
        const msgs = ['小鹿：这个精华好用吗？', 'Momo：已下单！', 'Kiki：主播皮肤好好 😍', 'Nana：求链接！', '阿哲：已拍 2 瓶'];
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
        every(() => { if (btn.disabled && n > 0) { n--; if (n > 0) cnt.textContent = String(n); else { cnt.textContent = '0'; btn.disabled = false; btn.innerHTML = '跳过广告 ›'; } } }, 1000);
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
      info.innerHTML = '<span class="fg-info-tag">' + it.tag + '</span><h4>' + it.name + ' <span>' + it.en + '</span></h4><p class="fg-info-sub">' + it.sub + '</p><dl><div><dt>出现在哪</dt><dd>' + it.where + '</dd></div><div><dt>演示看点</dt><dd>' + it.demo + '</dd></div><div><dt>何时用 · 看什么</dt><dd>' + it.watch + '</dd></div></dl>';
      dots.innerHTML = ITEMS.map(i => '<i class="' + (i.k === it.k ? 'on ' : '') + (i.p === it.p ? 'cur' : '') + '"></i>').join('');
      cap.textContent = p.name + ' · ' + it.name + '（' + it.en + '） · ' + idx + ' / ' + list.length + ' · 示意动画，非官方截图';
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
