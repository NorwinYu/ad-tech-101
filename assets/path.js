/* ============================================================
   广告技术 101 · 学习路径诊断 / Learning Path Finder
   纯本地逻辑：背景 × 目标 × 已有把握 × 每周时间 → 个性化路线
   ============================================================ */
(function initPathfinder() {
  'use strict';

  var LEARNER = 'index.html';
  var INSTRUCTOR = 'instructor.html';
  var STORAGE_KEY = 'ad-tech-101-path-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (id) { return document.getElementById(id); };

  var UI = {
    kicker: '你的学习路径',
    hoursLabel: '预计自学时长',
    weeksLabel: '建议周期',
    focusLabel: '优先 / 先测',
    firstLabel: '第一站',
    hoursUnit: '小时',
    about: '约',
    weekUnit: '周',
    perWeek: '按每周',
    perWeekUnit: '小时估算',
    focusUnit: '个模块',
    open: '打开学员版',
    startPrefix: '从第一站开始',
    error: '请先选择「你的背景」和「本次目标」——其余问题可以保留默认，不确定的选项不用勾。',
    restored: '已恢复上次保存在本机的学习路径。',
    actions: {
      priority: '重点投入：先读概念，再动手做互动实验室与模块自测；这是当前目标的核心杠杆。',
      pretest: '先做模块自测或出口卡，确认薄弱点后再精学，避免把时间花在已经掌握的内容上。',
      skim: '快速扫读摘要、公式与关键图；用 20 题结业测验反查是否真的掌握。',
      learn: '按顺序完成互动实验室与自测，为后面的重点模块打好共同基础。',
      capstone: '最后用 20 题结业测验与综合练习检验，按错题回到对应模块补漏。'
    },
    tags: {
      priority: '优先精学',
      pretest: '先测后学',
      skim: '快速扫读',
      learn: '按序精学',
      capstone: '结业检验'
    }
  };

  var MODULES = {
    m1: { code: 'M01', title: '广告生态地图', hours: 0.5 },
    m2: { code: 'M02', title: '一次投放的全流程', hours: 0.5 },
    m3: { code: 'M03', title: '广告系统内部：一次曝光如何被选出', hours: 1 },
    m4: { code: 'M04', title: '账户结构与投放目标', hours: 0.5 },
    m5: { code: 'M05', title: '竞价、计费、预算节奏与 OpenRTB', hours: 1.5 },
    m6: { code: 'M06', title: '核心指标与 ROAS', hours: 1 },
    m7: { code: 'M07', title: '定向与受众', hours: 0.5 },
    m8: { code: 'M08', title: '归因、增量与实验设计', hours: 1.5 },
    m9: { code: 'M09', title: '埋点、数据链路与反作弊', hours: 1.5 },
    m10: { code: 'M10', title: '隐私与同意', hours: 0.5 },
    m11: { code: 'M11', title: '排障实验室：对账与根因', hours: 0.5 },
    m12: { code: 'M12', title: 'TikTok 产品与 20 种广告形态图鉴', hours: 1 },
    m13: { code: 'M13', title: '结业测验、综合练习与课程收束', hours: 0.5 }
  };

  var TRACKS = {
    marketer: {
      label: '市场 / 运营 / 内容', name: '市场运营向',
      summary: '先搭业务全图，拿下指标、归因与版位选择，再补系统与数据链路。',
      order: ['m1', 'm2', 'm4', 'm5', 'm6', 'm12', 'm3', 'm7', 'm8', 'm9', 'm10', 'm11', 'm13']
    },
    engineer: {
      label: '后端 / 客户端 / 数据工程', name: '工程实现向',
      summary: '先走通系统与链路，再补指标、实验与产品语境。',
      order: ['m1', 'm2', 'm3', 'm5', 'm9', 'm10', 'm11', 'm4', 'm6', 'm8', 'm12', 'm7', 'm13']
    },
    data: {
      label: '数据分析 / 增长科学', name: '数据增长向',
      summary: '先建立指标与实验的判断力，再进入竞价、系统与埋点细节。',
      order: ['m1', 'm2', 'm6', 'm8', 'm9', 'm5', 'm3', 'm4', 'm7', 'm11', 'm10', 'm12', 'm13']
    },
    product: {
      label: '产品 / 设计', name: '产品设计向',
      summary: '从业务目标、版位、素材到度量，理解用户动作如何被系统接住。',
      order: ['m1', 'm2', 'm4', 'm5', 'm6', 'm12', 'm7', 'm8', 'm3', 'm9', 'm10', 'm11', 'm13']
    },
    student: {
      label: '学生 / 转行 / 通识', name: '通识入门向',
      summary: '按完整课程顺序建立全图，每一站用互动实验室把概念变成直觉。',
      order: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13']
    }
  };

  var GOALS = {
    overview: {
      label: '建立全局观，看懂一次投放', name: '全局认知',
      line: '先看懂钱、流量与数据如何流动，再用一次曝光的链路把所有角色串起来。',
      emphasis: ['m1', 'm2', 'm3', 'm6', 'm8']
    },
    growth: {
      label: '提升投放效果与 ROAS，做实验', name: '增长实验',
      line: '把预算、出价、ROAS、增量与实验连成一套可验证的增长方法。',
      emphasis: ['m5', 'm6', 'm8', 'm9']
    },
    build: {
      label: '设计 / 排查广告系统、埋点与协议', name: '系统与工程',
      line: '沿着曝光链路深入系统、协议、事件与排障，建立工程级判断。',
      emphasis: ['m3', 'm5', 'm9', 'm10', 'm11']
    },
    placements: {
      label: '选对平台版位，做好素材与产品', name: '产品与版位',
      line: '从目标与用户动作出发，选对版位并知道如何度量。',
      emphasis: ['m4', 'm6', 'm7', 'm12']
    },
    teach: {
      label: '系统授课，或带团队一起学', name: '授课与带教',
      line: '把每个模块串成一节课，用教师手册的排课器与教案组织教学。',
      emphasis: ['m1', 'm2', 'm3', 'm5', 'm6', 'm8', 'm9', 'm12']
    }
  };

  var TIMES = {
    light: { label: '每周 ≤ 2 小时', perWeek: 1.5 },
    steady: { label: '每周 3–4 小时', perWeek: 3.5 },
    intense: { label: '每周 5 小时以上', perWeek: 5.5 }
  };

  var TOPICS = [
    { id: 'foundations', label: '广告生态、投放流程与账户目标', mods: ['m1', 'm2', 'm4'] },
    { id: 'serving', label: '广告系统内部：召回、排序与竞价', mods: ['m3'] },
    { id: 'auction', label: 'eCPM、计费、竞价与 OpenRTB', mods: ['m5'] },
    { id: 'metrics', label: 'CTR / CVR / ROAS 与保本分析', mods: ['m6'] },
    { id: 'audience', label: '定向、受众、隐私与同意', mods: ['m7', 'm10'] },
    { id: 'measurement', label: '归因、增量实验与统计', mods: ['m8'] },
    { id: 'tracking', label: '埋点、数据链路、反作弊与排障', mods: ['m9', 'm11'] },
    { id: 'platforms', label: 'TikTok 产品与 20 种广告形态', mods: ['m12'] }
  ];

  function findLabelByValue(name, value) {
    if (name === 'role') return TRACKS[value] || null;
    if (name === 'goal') return GOALS[value] || null;
    if (name === 'time') return TIMES[value] || null;
    return null;
  }

  function collectState(form) {
    var role = form.querySelector('input[name="role"]:checked');
    var goal = form.querySelector('input[name="goal"]:checked');
    var time = form.querySelector('input[name="time"]:checked');
    var known = $$('input[name="known"]:checked', form).map(function (x) { return x.value; });
    return {
      role: role ? role.value : '',
      goal: goal ? goal.value : '',
      time: time ? time.value : 'steady',
      known: known
    };
  }

  function isValidState(state) {
    return !!(state && TRACKS[state.role] && GOALS[state.goal] && TIMES[state.time || 'steady'] && Array.isArray(state.known));
  }

  function buildPath(state) {
    var track = TRACKS[state.role], goal = GOALS[state.goal], time = TIMES[state.time || 'steady'];
    var known = state.known || [];
    var confident = {};
    TOPICS.forEach(function (t) {
      if (known.indexOf(t.id) !== -1) t.mods.forEach(function (id) { confident[id] = true; });
    });
    var emph = {};
    goal.emphasis.forEach(function (id) { emph[id] = true; });
    var steps = track.order.map(function (id) {
      var mod = MODULES[id], tagKey;
      if (id === 'm13') tagKey = 'capstone';
      else if (emph[id]) tagKey = confident[id] ? 'pretest' : 'priority';
      else tagKey = confident[id] ? 'skim' : 'learn';
      return {
        id: id, code: mod.code, title: mod.title, tagKey: tagKey,
        tag: UI.tags[tagKey], action: UI.actions[tagKey], href: LEARNER + '#' + id
      };
    });
    var totalHours = 0;
    Object.keys(MODULES).forEach(function (id) { totalHours += MODULES[id].hours * (confident[id] ? 0.45 : 1); });
    totalHours = Math.max(6, Math.round(totalHours * 2) / 2);
    var weeks = Math.max(1, Math.ceil(totalHours / time.perWeek));
    var focusCount = steps.filter(function (s) { return s.tagKey === 'priority' || s.tagKey === 'pretest'; }).length;
    var first = steps[0];
    return {
      title: track.name + ' · ' + goal.name,
      summary: '你的背景是「' + track.label + '」，本次目标是「' + goal.label + '」。' + track.summary + goal.line,
      hours: totalHours, weeks: weeks, weekly: time.perWeek, focusCount: focusCount, first: first,
      steps: steps, goalKey: state.goal, roleKey: state.role
    };
  }

  function setStat(id, strongText, smallText) {
    var node = el(id); if (!node) return;
    node.innerHTML = '<strong>' + strongText + '</strong><small>' + smallText + '</small>';
  }

  function renderResult(state, options) {
    var result = el('pf-result'); if (!result) return null;
    var out = buildPath(state);
    el('pf-result-title').textContent = out.title;
    el('pf-result-summary').textContent = out.summary;
    setStat('pf-stat-hours', UI.about + ' ' + out.hours + ' ' + UI.hoursUnit, UI.hoursLabel);
    setStat('pf-stat-weeks', UI.about + ' ' + out.weeks + ' ' + UI.weekUnit, UI.weeksLabel + ' · ' + UI.perWeek + ' ' + out.weekly + ' ' + UI.perWeekUnit);
    setStat('pf-stat-focus', out.focusCount + ' ' + UI.focusUnit, UI.focusLabel);
    setStat('pf-stat-first', out.first.code + ' ' + out.first.title, UI.firstLabel);
    el('pf-steps').innerHTML = out.steps.map(function (s, i) {
      var n = (i + 1 < 10 ? '0' : '') + (i + 1);
      return '<li class="pf-step pf-tag-' + s.tagKey + '">' +
        '<div class="pf-step-top"><span class="pf-step-n">' + n + '</span><span class="pf-step-code">' + s.code + '</span><span class="pf-tag">' + s.tag + '</span></div>' +
        '<h4>' + s.title + '</h4><p>' + s.action + '</p>' +
        '<a class="pf-step-link" href="' + s.href + '">' + UI.open + ' ' + s.code + ' →</a></li>';
    }).join('');
    var start = el('pf-start');
    if (start) { start.setAttribute('href', LEARNER + '#' + out.first.id); start.textContent = UI.startPrefix + ' · ' + out.first.code + ' →'; }
    var tip = el('pf-teach-tip');
    if (tip) tip.hidden = out.goalKey !== 'teach';
    result.hidden = false;
    el('pf-status').textContent = '';
    if (options && options.restored) el('pf-status').textContent = UI.restored;
    return out;
  }

  function persist(state) {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function restore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY); if (!raw) return null;
      var state = JSON.parse(raw); return isValidState(state) ? state : null;
    } catch (e) { return null; }
  }
  function clearSaved() {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  function applyState(form, state) {
    $$('input[name="role"]', form).forEach(function (r) { r.checked = r.value === state.role; });
    $$('input[name="goal"]', form).forEach(function (r) { r.checked = r.value === state.goal; });
    $$('input[name="time"]', form).forEach(function (r) { r.checked = r.value === (state.time || 'steady'); });
    $$('input[name="known"]', form).forEach(function (r) { r.checked = state.known.indexOf(r.value) !== -1; });
  }

  function showError(msg) {
    var box = el('pf-error'); if (!box) return;
    box.textContent = msg; box.hidden = false;
  }
  function hideError() { var box = el('pf-error'); if (box) box.hidden = true; }

  function init() {
    var form = el('pf-form'); if (!form) return;
    var result = el('pf-result');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    form.addEventListener('submit', function (e) {
      e.preventDefault(); hideError();
      var state = collectState(form);
      if (!state.role || !state.goal) {
        showError(UI.error);
        var missing = form.querySelector(state.role ? 'input[name="goal"]' : 'input[name="role"]');
        if (missing) missing.focus();
        return;
      }
      var out = renderResult(state);
      persist(state);
      if (!out) return;
      if (result) result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      var title = el('pf-result-title'); if (title) title.focus({ preventScroll: true });
    });

    var resetBtn = el('pf-reset');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      clearSaved(); form.reset(); hideError();
      $$('input[name="time"]', form).forEach(function (r) { r.checked = r.value === 'steady'; });
      if (result) result.hidden = true;
      el('pf-status').textContent = '';
      var first = form.querySelector('input[name="role"]');
      if (first) first.focus();
      form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });

    $$('.pf-quick').forEach(function (btn) {
      btn.addEventListener('click', function () {
        hideError();
        var role = btn.getAttribute('data-role'), goal = btn.getAttribute('data-goal');
        if (!TRACKS[role] || !GOALS[goal]) return;
        $$('input[name="role"]', form).forEach(function (r) { r.checked = r.value === role; });
        $$('input[name="goal"]', form).forEach(function (r) { r.checked = r.value === goal; });
        if (!form.querySelector('input[name="time"]:checked')) {
          $$('input[name="time"]', form).forEach(function (r) { r.checked = r.value === 'steady'; });
        }
        var state = collectState(form);
        renderResult(state); persist(state);
        if (result) result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        var title = el('pf-result-title'); if (title) title.focus({ preventScroll: true });
      });
    });

    var printBtn = el('pf-print');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

    var saved = restore();
    if (saved) { applyState(form, saved); renderResult(saved, { restored: true }); }
  }


  function initNav() {
    var links = $$('#pf-nav .side-link');
    if (!links.length) return;
    var ids = ['path-intro', 'path-diagnostic', 'path-tracks', 'path-method'];
    var lockUntil = 0;
    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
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
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        lockUntil = Date.now() + 1400;
        setActive(a.getAttribute('href').slice(1));
      });
    });
    setActive('path-intro');
  }

  initNav();
  init();
})();
