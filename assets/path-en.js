/* ============================================================
   Ad Tech 101 · Learning Path Finder
   Fully local logic: background × goal × existing confidence × time per week → a personalized route
   ============================================================ */
(function initPathfinder() {
  'use strict';

  var LEARNER = '../index.html';
  var INSTRUCTOR = '../instructor.html';
  var STORAGE_KEY = 'ad-tech-101-path-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (id) { return document.getElementById(id); };

  var UI = {
    kicker: 'Your learning path',
    hoursLabel: 'Estimated self-study time',
    weeksLabel: 'Suggested pace',
    focusLabel: 'Priority / pre-test',
    firstLabel: 'First stop',
    hoursUnit: 'hours',
    about: '~',
    weekUnit: 'weeks',
    perWeek: 'at',
    perWeekUnit: 'hours per week',
    focusUnit: 'modules',
    open: 'Open learner edition',
    startPrefix: 'Start with the first stop',
    error: 'Choose both your background and your goal to continue; the remaining questions can keep their defaults, and you can leave topics you are unsure about unchecked.',
    restored: 'Your last locally saved learning path has been restored.',
    actions: {
      priority: 'Focus here: read the concepts first, then work through the interactive labs and module self-checks — this is the core lever for your goal.',
      pretest: 'Take the module self-check or exit card first to find the gaps, then study only what you need instead of spending time on material you already know.',
      skim: 'Skim the summary, formulas, and key diagrams; use the 20-question final quiz to check whether the ideas really stuck.',
      learn: 'Work through the interactive labs and self-checks in order to build the shared foundation for the priority modules ahead.',
      capstone: 'Finish with the 20-question final quiz and comprehensive exercises, then revisit the matching modules to close any gaps.'
    },
    tags: {
      priority: 'Priority focus',
      pretest: 'Test first',
      skim: 'Quick skim',
      learn: 'In sequence',
      capstone: 'Final check'
    }
  };

  var MODULES = {
    m1: { code: 'M01', title: 'Ad Ecosystem Map', hours: 0.5 },
    m2: { code: 'M02', title: 'The Campaign Journey', hours: 0.5 },
    m3: { code: 'M03', title: 'Inside Ad Serving: How an Impression Gets Chosen', hours: 1 },
    m4: { code: 'M04', title: 'Account Structure & Campaign Goals', hours: 0.5 },
    m5: { code: 'M05', title: 'Auctions, Billing, Pacing & OpenRTB', hours: 1.5 },
    m6: { code: 'M06', title: 'Core Metrics & ROAS', hours: 1 },
    m7: { code: 'M07', title: 'Targeting & Audiences', hours: 0.5 },
    m8: { code: 'M08', title: 'Attribution, Incrementality & Experiment Design', hours: 1.5 },
    m9: { code: 'M09', title: 'Tracking, Data Pipelines & Anti-Fraud', hours: 1.5 },
    m10: { code: 'M10', title: 'Privacy & Consent', hours: 0.5 },
    m11: { code: 'M11', title: 'Troubleshooting Lab: Reconciliation & Root Cause', hours: 0.5 },
    m12: { code: 'M12', title: 'TikTok Products & 20 Ad Format Gallery', hours: 1 },
    m13: { code: 'M13', title: 'Final Quiz, Comprehensive Exercises & Wrap-up', hours: 0.5 }
  };

  var TRACKS = {
    marketer: {
      label: 'Marketing / operations / content', name: 'Marketing & operations',
      summary: 'Start with the big picture of the business, get to grips with metrics, attribution, and placement choices, then fill in the systems and data pipeline.',
      order: ['m1', 'm2', 'm4', 'm5', 'm6', 'm12', 'm3', 'm7', 'm8', 'm9', 'm10', 'm11', 'm13']
    },
    engineer: {
      label: 'Backend / client / data engineering', name: 'Engineering',
      summary: 'Start with the system and data pipeline, then add metrics, experimentation, and product context.',
      order: ['m1', 'm2', 'm3', 'm5', 'm9', 'm10', 'm11', 'm4', 'm6', 'm8', 'm12', 'm7', 'm13']
    },
    data: {
      label: 'Data analytics / growth science', name: 'Data & growth',
      summary: 'Start by building judgment around metrics and experiments, then move into auctions, systems, and tracking details.',
      order: ['m1', 'm2', 'm6', 'm8', 'm9', 'm5', 'm3', 'm4', 'm7', 'm11', 'm10', 'm12', 'm13']
    },
    product: {
      label: 'Product / design', name: 'Product & design',
      summary: 'From business goals and placements to creative and measurement, see how user actions are picked up by the system.',
      order: ['m1', 'm2', 'm4', 'm5', 'm6', 'm12', 'm7', 'm8', 'm3', 'm9', 'm10', 'm11', 'm13']
    },
    student: {
      label: 'Student / career switcher / general interest', name: 'General introduction',
      summary: 'Follow the full course in order, with an interactive lab at every stop to turn concepts into intuition.',
      order: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13']
    }
  };

  var GOALS = {
    overview: {
      label: 'Build the big picture and follow a campaign', name: 'The big picture',
      line: ' See how money, traffic, and data flow first, then connect every role through the path of a single impression.',
      emphasis: ['m1', 'm2', 'm3', 'm6', 'm8']
    },
    growth: {
      label: 'Improve campaign performance and ROAS; run experiments', name: 'Growth experiments',
      line: ' Tie budget, bidding, ROAS, incrementality, and experiments into one verifiable growth method.',
      emphasis: ['m5', 'm6', 'm8', 'm9']
    },
    build: {
      label: 'Design or debug ad systems, tracking and protocols', name: 'Systems & engineering',
      line: ' Go deep along the impression path — systems, protocols, events, and troubleshooting — to build engineering-grade judgment.',
      emphasis: ['m3', 'm5', 'm9', 'm10', 'm11']
    },
    placements: {
      label: 'Choose platforms and placements; make better creatives and products', name: 'Product & placements',
      line: ' Start from goals and user actions, choose the right placements, and know how to measure them.',
      emphasis: ['m4', 'm6', 'm7', 'm12']
    },
    teach: {
      label: 'Teach the course or learn with a team', name: 'Teaching & facilitation',
      line: ' Turn each module into a lesson and use the instructor handbook scheduling tools and lesson plans to structure your teaching.',
      emphasis: ['m1', 'm2', 'm3', 'm5', 'm6', 'm8', 'm9', 'm12']
    }
  };

  var TIMES = {
    light: { label: 'Up to 2 hours a week', perWeek: 1.5 },
    steady: { label: '3–4 hours a week', perWeek: 3.5 },
    intense: { label: '5+ hours a week', perWeek: 5.5 }
  };

  var TOPICS = [
    { id: 'foundations', label: 'Ad ecosystem, campaign flow, and account goals', mods: ['m1', 'm2', 'm4'] },
    { id: 'serving', label: 'Inside ad serving: retrieval, ranking, and auctions', mods: ['m3'] },
    { id: 'auction', label: 'eCPM, billing, bidding, and OpenRTB', mods: ['m5'] },
    { id: 'metrics', label: 'CTR / CVR / ROAS and break-even analysis', mods: ['m6'] },
    { id: 'audience', label: 'Targeting, audiences, privacy, and consent', mods: ['m7', 'm10'] },
    { id: 'measurement', label: 'Attribution, incrementality experiments, and statistics', mods: ['m8'] },
    { id: 'tracking', label: 'Tracking, data pipelines, anti-fraud, and troubleshooting', mods: ['m9', 'm11'] },
    { id: 'platforms', label: 'TikTok products and 20 ad formats', mods: ['m12'] }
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
      summary: 'Your background: ' + track.label + '. Your goal: ' + goal.label + '. ' + track.summary + goal.line,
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
