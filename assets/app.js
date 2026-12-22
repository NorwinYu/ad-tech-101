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
  const moduleIds = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12'];
  const readSet = new Set();

  function updateProgressUI() {
    const n = readSet.size;
    id('readbar').style.width = (n / moduleIds.length * 100) + '%';
    id('progtext').textContent = n + ' / ' + moduleIds.length;
    $$('.side-link').forEach(a => {
      const m = a.dataset.mod;
      a.classList.toggle('read', readSet.has(m));
    });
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
    $$('.side-link').forEach(a => a.classList.toggle('active', a.dataset.mod === active));
    updateProgressUI();
    id('toTop').classList.toggle('show', window.scrollY > 800);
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
      tryNote: '很多品牌的广告由代理代投；平台 SE 平时沟通的“客户方技术/投放”，不少就来自代理。'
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
      tryNote: '这就是“埋点 / 归因 / A-B 实验”这些技术岗位的主战场——也是本教程后半段的重点。'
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
    { short: '目标', emoji: '🎯', title: '定目标：到底想要什么结果？', text: '卖货（成交）、拿线索、拉新安装，还是只想让更多人知道？目标决定后面优化哪个事件、按什么方式计费、怎么衡量成功。', eg: '例：一双 $49.99 的洞洞鞋做新客首单 → 目标选「成交」，优化事件 = Purchase / CompletePayment。' },
    { short: '预算', emoji: '💳', title: '设预算与出价：愿意花多少钱', text: '日预算 / 总预算是“最多花多少”，出价是“为了想要的行动愿意付多少”。出价方式会决定平台怎么帮你抢曝光（见模块 04）。', eg: '例：每天预算 ¥1,000，oCPM 出价 ¥20（每笔购买的期望出价）。' },
    { short: '定向', emoji: '🎛️', title: '选人：给谁看、不给谁看', text: '用地域、年龄、兴趣、行为、自定义名单、相似受众来圈人；也别忘了排除已购用户。', eg: '例：女性 18–34 岁、对时尚/购物感兴趣、近 30 天看过商品页但未购买；排除 30 天内已购。' },
    { short: '素材', emoji: '🎨', title: '做素材与落地页：用什么吸引、到哪里接住', text: '素材负责让人停下并点击（CTR），落地页负责让人愿意加购/下单（CVR）。两者要一致：视频说什么，页面就有什么。', eg: '例：15 秒视频前 3 秒展示「冬日新款，满 2 双 8 折」→ 点击进同款商品页，首屏有折扣和尺码。' },
    { short: '竞价', emoji: '⚖️', title: '竞价与曝光：广告系统决定“这次给谁”', text: '用户打开 App 的一瞬间，平台用 eCPM 给候选广告排序：出价 × 预估点击率 × 预估转化率。赢的广告被展示，同时预算计入消耗。', eg: '例：你和 2 个对手抢同一次曝光，你的 eCPM ¥52 > A ¥45 > B ¥38 → 曝光给你。' },
    { short: '点击', emoji: '👆', title: '用户点击，进入落地页', text: '点击会产生 CPC 消耗（按点击计费时）。URL 上通常会带上 click ID（TikTok 是 ttclid）和 UTM 参数，用来把这次点击和后续转化串起来。', eg: '例：用户点进商品页，URL = /p/classic-clog?cid=001&ttclid=…；页面 JS 将 ttclid 写入 cookie。' },
    { short: '转化', emoji: '🛒', title: '落地页里的转化：加购、结账、购买', text: '用户的每一步行为都由埋点上报给平台和你的分析工具：Pageview、ViewContent、AddToCart、InitiateCheckout、Purchase……参数（value、content_id、currency）必须准确。', eg: '例：用户选尺码 → 加购（AddToCart）→ 去结账（InitiateCheckout）→ 填写支付 → 购买（Purchase，value=49.99）。' },
    { short: '归因', emoji: '🧾', title: '归因：这笔订单算谁的？', text: '平台把这次支付和之前的点击/曝光关联合并，决定归给哪条广告、哪个素材、哪个计划。归因窗口、点击/曝光模型不同，结果就不同。', eg: '例：归因窗口内最后一次点击来自 TikTok 广告 → 记 1 个 Purchase；服务端和浏览器同时报也按 event_id 只算 1 单。' },
    { short: '复盘', emoji: '🔄', title: '复盘与优化：再跑一圈', text: '看数据找问题：是素材不吸睛、落地页不转化、受众太泛、还是事件没上报？调参数后再跑 1–3 天；平台也会持续学习转化样本。', eg: '例：CTR 只有 0.8% → 换前 3 秒钩子；CVR 太低且加购多 → 优化价格/运费展示；ROAS 高但退款多 → 看净收入与复购。' }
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
    { name: '排除 Exclusion', width: 8, val: '80 万', desc: '不给他们看：已购、已注册、内部员工、已退订。', need: '自己的客户/订单名单，或 Pixel 的 CompletePayment 人群。', eg: '把「过去 30 天已购」的人从新客广告中排除，避免重复花钱。', pit: '排除人群太大 → 可投的人太少或偏；名单要记得更新。' }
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
      if (eViews.length) return '<b>曝光归因（View-through）</b>：Day 4 的 Meta <strong>曝光</strong>距购买 1 天，恰好落在 ' + VIEW_WINDOW + ' 天曝光窗口内 → Meta 拿走 100% 功劳。用户<strong>没有点</strong> Meta 广告也算——这就是 view-through 与其他模型的巨大差异。';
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
        { k: '01 · 触发', t: '页面里的 JS', d: 'ttq.load(像素ID); ttq.track("CompletePayment", {value, currency})' },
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
        { k: '04 · 结果', t: 'SKAN / 平台报表', d: 'iOS 受 ATT 授权影响；被拒后依赖 SKAdNetwork 的聚合与延迟数据' }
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
      id('cm-attr').textContent = t ? '100%（示意）' : '0%';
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
      q: '广告主说：TikTok 后台 120 单，自家后台只有 80 单。你第一步做什么？',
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
      q: '对齐口径后，差异集中在两类：①有一部分是归因窗口内、但客户按“下单当天”统计的延迟转化；②另一部分发生在加购/结账页，Pixel 和 Events API 都收不到事件。接下来优先查什么？',
      opts: [
        { t: 'ttclid 是否只在落地页读取、后续页面丢了 callback；以及结账链路的事件是否覆盖', ok: true },
        { t: '把出价减半，再看一周', ok: false },
        { t: '把归因窗口直接改成 30 天', ok: false },
        { t: '换一批素材', ok: false }
      ],
      explOk: '对。延迟转化先把时间窗口对齐；结账页事件缺失，重点看 click ID 传递断点（ttclid 没存 cookie / 后续没带）以及结账页有没有埋 Purchase 事件。',
      explNo: '投放动作（出价、素材、窗口）改不了“事件缺失”的事实。差异已经定位到数据链路，就该查 ttclid 的传递与结账页事件覆盖。'
    },
    {
      q: '修好 ttclid 与结账事件后，客户又问：“为什么 Pixel 和 Events API 都报 Purchase，TikTok 只算 1 单？” 你怎么回答？',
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
     12. M12 结业测验
     ============================================================ */
  const QUIZ = [
    { q: '显示 100 万次曝光，带来 20,000 次点击。CTR 是多少？', opts: ['2%', '0.2%', '20%', '5%'], a: 0, expl: 'CTR = Clicks ÷ Impressions = 20,000 ÷ 1,000,000 = 0.02 = <b>2%</b>。' },
    { q: 'CPM 为 ¥50，CTR = 2%。按 CPM 计费时，每次点击的等效成本（CPC）是多少？', opts: ['¥0.10', '¥1.00', '¥2.50', '¥25.00'], a: 2, expl: 'CPC = CPM ÷ (1000 × CTR) = 50 ÷ (1000 × 0.02) = 50 ÷ 20 = <b>¥2.50</b>。' },
    { q: '按点击出价 ¥2，平台预估 pCTR = 3%、pCVR = 5%。这条广告的 eCPM 约是多少？', opts: ['¥0.30', '¥3.00', '¥60.00', '¥200.00'], a: 2, expl: '按点击出价时：eCPM = 出价 × pCTR × 1000 = 2 × 0.03 × 1000 = <b>¥60</b>。pCVR 影响的是后续的 CPA/转化，不改变按点击计费时的 eCPM。' },
    { q: '想衡量“广告带来的真正增量收入”，最直接的方法是？', opts: ['看 ROAS', '看 CTR 和曝光量', '做对照实验，算 iROAS = 增量收入 ÷ 花费', '看点击量'], a: 2, expl: 'ROAS 用的是“被归因到的全部收入”，其中可能包含本来就会买的人。真正增量要靠<b>对照组实验</b>（看广告 vs 不看广告），用 <b>iROAS</b> 衡量。' },
    { q: '同一次购买，Pixel 和 Events API 都上报了，平台主要按什么去重？', opts: ['ttclid', 'event_id', '用户 IP', '订单金额'], a: 1, expl: '平台按 <b>event_id</b> 去重：两边用同一个 event_id 就只算一次；不一致才会被当成两次。<code>ttclid</code> 是用来把点击和转化关联起来的，不负责事件去重。' },
    { q: '落地页 URL 上带的 ttclid，最主要的作用是？', opts: ['把这次广告点击和后续的转化关联起来', '加密用户的邮箱', '决定你的出价高低', '防止广告素材被拒审'], a: 0, expl: '<b>ttclid</b> 是 TikTok 的 click ID：让平台知道“这次点击带来的后续行为”。所以要写进 cookie 并在后续事件中带回去（context.ad.callback），跨页丢了就会归因断链。' },
    { q: '用户未同意 Cookie 时，某站点不加载 TikTok Pixel。最直接的后果是？', opts: ['用户无法下单', '广告一定被拒审', '平台会自动补全这些用户的全部转化', 'TikTok 在这些用户上的曝光/转化数据缺失，报表可能低估'], a: 3, expl: '未同意就不加载标签，平台当然就看不到这些人的行为 → 数据缺失、归因偏低。这不是平台“作弊”，而是隐私规则下的必然代价；可用同意模式或服务端补报改善。' },
    { q: '某广告 CTR 很高，但 CVR 很低。以下哪个原因最可能？', opts: ['出价设得太低', '曝光量太小', '素材很吸引点击，但落地页 / 价格 / 受众与承诺不匹配', '归因窗口太长'], a: 2, expl: 'CTR 高说明素材“钩子”强；CVR 低说明点进来之后的事没接住：落地页慢或不一致、价格/库存/受众不符、结账太麻烦。拆开看点击→加购→结账→支付哪段漏最多。' },
    { q: 'iOS 14.5 之后，App 广告归因主要受哪两项影响？', opts: ['HTTPS 与 CDN', 'ATT 授权 + SKAdNetwork（SKAN）', 'TCP 慢启动', 'LocalStorage 容量'], a: 1, expl: 'iOS 要求 App 通过 <b>ATT</b> 弹窗获得追踪许可；用户拒绝后个人级追踪受限，归因依赖 Apple 的 <b>SKAdNetwork / SKAN</b>：数据聚合、延迟、转化值有限。' },
    { q: 'ROAS = 3.5 最准确的说法是？', opts: ['广告带来的增量利润是 3.5 倍', '每单的毛利是 3.5 元', '点击率是 3.5%', '每 1 元广告花费被归因到 3.5 元收入'], a: 3, expl: 'ROAS = 归因收入 ÷ 花费，所以 3.5 表示每 1 元花费“被归因到” 3.5 元收入。它没扣商品成本/运费/退货，也不等于增量利润——要看毛利润、LTV 和 iROAS。' }
  ];
  (function initQuiz() {
    const list = id('quiz-list'); if (!list) return;
    let answers = new Array(QUIZ.length).fill(-1);
    function score() { return answers.reduce((s, a, i) => s + (a === QUIZ[i].a ? 1 : 0), 0); }
    function renderAll() {
      list.innerHTML = QUIZ.map((q, i) => {
        const chosen = answers[i], done = chosen !== -1;
        const opts = q.opts.map((o, j) => {
          let cls = '';
          if (done) cls = j === q.a ? 'ok' : (j === chosen ? 'no' : '');
          return '<button type="button" class="qopt ' + cls + '" data-q="' + i + '" data-o="' + j + '"' + (done ? ' disabled' : '') + '><span class="ol">' + 'ABCD'[j] + '</span><span>' + o + '</span></button>';
        }).join('');
        const expl = done ? '<div class="qexpl"><b>' + (chosen === q.a ? '✅ 答对了。' : '❌ 正确答案是 ' + 'ABCD'[q.a] + '。') + '</b> ' + q.expl + '</div>' : '';
        return '<div class="qcard ' + (done ? (chosen === q.a ? 'ok' : 'no') : '') + ' answered" data-q="' + i + '"><div class="qhead"><span class="qnum">' + (i + 1) + '</span><div class="qtext">' + q.q + '</div></div><div class="qopts">' + opts + '</div>' + expl + '</div>';
      }).join('');
      id('quiz-score').textContent = score();
      const done = answers.filter(a => a !== -1).length;
      id('quiz-hint').textContent = done === QUIZ.length ? '已答完，下面是你的成绩。' : ('已答 ' + done + ' / ' + QUIZ.length + ' 题');
      const fin = id('quiz-final');
      if (done === QUIZ.length) {
        const s = score();
        let title, msg;
        if (s >= 9) { title = '广告技术新星 ✨'; msg = '几乎全对。你已经有能力跟面试官聊清竞价、归因链路和排障思路了——剩下的是把它们用到真实账户上。'; }
        else if (s >= 7) { title = '基础扎实 👍'; msg = '大部分概念都掌握了。把答错的题对应的模块再读一遍，重点看公式与归因/埋点部分。'; }
        else if (s >= 5) { title = '及格，继续加油 💪'; msg = '框架有了。建议回到模块 04（竞价）、05（指标）、07（归因）和 08（埋点）重新做一遍互动实验。'; }
        else { title = '再学一轮会更好 🌱'; msg = '别急，这本来就是新领域。从模块 01 重新走一遍，每个实验都亲手点一点再继续。'; }
        fin.style.display = '';
        fin.innerHTML = '<div class="badge">' + s + '<small>/ 10</small></div><h4 style="font-size:18px;margin:4px 0 6px">' + title + '</h4><p>' + msg + '</p>';
      } else {
        fin.style.display = 'none'; fin.innerHTML = '';
      }
    }
    list.addEventListener('click', (ev) => {
      const b = ev.target.closest('.qopt'); if (!b) return;
      const qi = +b.dataset.q, oi = +b.dataset.o;
      if (answers[qi] !== -1) return;
      answers[qi] = oi;
      renderAll();
      // scroll newly rendered card slightly into view so the explanation is visible
      const card = list.querySelector('.qcard[data-q="' + qi + '"]');
      if (card) requestAnimationFrame(() => { const r = card.getBoundingClientRect(); if (r.bottom > window.innerHeight - 20) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    });
    id('quiz-reset').addEventListener('click', () => { answers = new Array(QUIZ.length).fill(-1); renderAll(); id('m12').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    renderAll();
  })();

  // initial UI state
  updateProgressUI();
})();
