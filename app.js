(function () {
  'use strict';

  /* =====================================================================
     Constants & Utilities
     ===================================================================== */
  const STORAGE_KEY = 'cadence_habits_v2';
  const LEGACY_STORAGE_KEY = 'cadence_habits_v1';
  const DEMO_IDS = ['h_meditation', 'h_eau', 'h_deepwork', 'h_marche', 'h_lecture', 'h_revue'];
  const THEME_KEY = 'cadence_theme_v1';
  const DAY_LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const DAY_FULL = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  const MONTH_FULL = [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
  ];
  const MONTH_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const COLOR_TOKENS = [
    { id: 'primary', label: 'Principal' },
    { id: 'chart-1', label: 'Océan' },
    { id: 'chart-2', label: 'Émeraude' },
    { id: 'chart-3', label: 'Ambre' },
    { id: 'chart-4', label: 'Azur' },
    { id: 'chart-5', label: 'Corail' },
    { id: 'chart-6', label: 'Forêt' },
    { id: 'success', label: 'Succès' }
  ];
  const MOMENT_META = {
    matin: { label: 'Matin', order: 0 },
    journee: { label: 'Journée', order: 1 },
    soir: { label: 'Soir', order: 2 },
    any: { label: 'À tout moment', order: 3 }
  };

  const ICONS = {
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    plus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    minus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    flame: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    sparkles: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    note: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function toDateKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseDateKey(k) { const p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function getTodayDate() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function addDays(d, delta) { const c = new Date(d.getFullYear(), d.getMonth(), d.getDate()); c.setDate(c.getDate() + delta); return c; }
  function getIsoDay(d) { return (d.getDay() + 6) % 7; }
  function getMonday(d) { return addDays(d, -getIsoDay(d)); }

  function formatLongDate(d) {
    const dayNum = d.getDate() === 1 ? '1er' : String(d.getDate());
    return DAY_FULL[getIsoDay(d)] + ' ' + dayNum + ' ' + MONTH_FULL[d.getMonth()] + ' ' + d.getFullYear();
  }
  function formatShortDate(d) { return d.getDate() + ' ' + MONTH_SHORT[d.getMonth()]; }
  function formatNumber(n) {
    if (Number.isInteger(n)) return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return String(Math.round(n * 100) / 100).replace('.', ',');
  }
  function colorVar(token) {
    return 'var(--' + (COLOR_TOKENS.some(c => c.id === token) ? token : 'primary') + ')';
  }
  function genId() { return 'h_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7); }
  function seededRand(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  /* =====================================================================
     Theme Handling (Auto / Clair / Sombre)
     ===================================================================== */
  function getStoredTheme() {
    try { return localStorage.getItem(THEME_KEY) || 'auto'; } catch (e) { return 'auto'; }
  }
  function applyTheme(mode) {
    const root = document.documentElement;
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-theme', mode);
    else root.removeAttribute('data-theme');

    const btn = document.getElementById('btn-theme');
    if (btn) {
      btn.title = 'Thème : ' + (mode === 'light' ? 'Clair' : mode === 'dark' ? 'Sombre' : 'Automatique');
      btn.innerHTML = mode === 'light' ? ICONS.sun : mode === 'dark' ? ICONS.moon : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" opacity="0.25"/></svg>';
    }
  }
  let currentTheme = getStoredTheme();
  applyTheme(currentTheme);

  document.getElementById('btn-theme').addEventListener('click', () => {
    const order = ['auto', 'light', 'dark'];
    currentTheme = order[(order.indexOf(currentTheme) + 1) % order.length];
    try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) {}
    applyTheme(currentTheme);
    showToast('Thème : ' + (currentTheme === 'light' ? 'Clair' : currentTheme === 'dark' ? 'Sombre' : 'Automatique'));
  });

  /* =====================================================================
     Storage & Seed Data
     ===================================================================== */
  let storageAvailable = true;

  function createSeedData() {
    const today = getTodayDate();
    const todayKey = toDateKey(today);
    const createdKey = toDateKey(addDays(today, -84));

    const habits = [
      { id: 'h_meditation', name: 'Méditation', category: 'Esprit', moment: 'matin', type: 'binary', target: 1, step: 1, unit: '', days: [0, 1, 2, 3, 4, 5, 6], color: 'chart-2', hint: '10 min au calme · 07h15', createdAt: createdKey },
      { id: 'h_eau', name: 'Hydratation', category: 'Santé', moment: 'journee', type: 'count', target: 2000, step: 250, unit: 'ml', days: [0, 1, 2, 3, 4, 5, 6], color: 'chart-1', hint: 'Objectif de la journée', createdAt: createdKey },
      { id: 'h_deepwork', name: 'Session de concentration', category: 'Productivité', moment: 'matin', type: 'binary', target: 1, step: 1, unit: '', days: [0, 1, 2, 3, 4], color: 'primary', hint: '90 min sans notifications', createdAt: createdKey },
      { id: 'h_marche', name: 'Marche rapide', category: 'Santé', moment: 'journee', type: 'count', target: 30, step: 10, unit: 'min', days: [0, 1, 2, 3, 4, 5, 6], color: 'success', hint: 'Sortir prendre l’air', createdAt: createdKey },
      { id: 'h_lecture', name: 'Lecture', category: 'Apprentissage', moment: 'soir', type: 'count', target: 25, step: 5, unit: 'pages', days: [0, 1, 2, 3, 4, 5, 6], color: 'chart-3', hint: 'Avant de dormir, sans écran', createdAt: createdKey },
      { id: 'h_revue', name: 'Revue du soir', category: 'Esprit', moment: 'soir', type: 'binary', target: 1, step: 1, unit: '', days: [0, 1, 2, 3, 4, 6], color: 'chart-4', hint: '3 priorités pour demain', createdAt: createdKey }
    ];

    const logs = {};
    const rand = seededRand(20261222);
    const baseRates = { h_meditation: 0.84, h_eau: 0.8, h_deepwork: 0.78, h_marche: 0.72, h_lecture: 0.76, h_revue: 0.68 };

    for (let offset = -83; offset <= -1; offset++) {
      const d = addDays(today, offset);
      const key = toDateKey(d);
      const iso = getIsoDay(d);
      const entry = {};

      habits.forEach(h => {
        if (!h.days.includes(iso)) return;
        const boost = offset > -14 ? 0.1 : offset > -30 ? 0.04 : 0;
        const p = Math.min(0.95, (baseRates[h.id] || 0.75) + boost);
        if (rand() < p) entry[h.id] = h.target;
        else if (h.type === 'count' && rand() < 0.45) {
          const steps = Math.max(1, Math.floor((h.target / h.step) * (0.3 + rand() * 0.45)));
          entry[h.id] = Math.min(h.target - h.step, steps * h.step);
        }
      });

      if (offset >= -6 && habits[0].days.includes(iso)) entry.h_meditation = 1;
      if (offset >= -4) {
        if (habits[1].days.includes(iso)) entry.h_eau = 2000;
        if (habits[4].days.includes(iso)) entry.h_lecture = 25;
      }
      if (offset >= -3 && habits[2].days.includes(iso)) entry.h_deepwork = 1;

      if (Object.keys(entry).length > 0) logs[key] = entry;
    }

    logs[todayKey] = { h_meditation: 1, h_eau: 1250, h_marche: 20 };
    if (habits[2].days.includes(getIsoDay(today))) logs[todayKey].h_deepwork = 1;

    const notes = {};
    notes[todayKey] = 'Bonne énergie ce matin, objectif : terminer la lecture ce soir.';
    return { version: 1, habits, logs, notes, seeded: true };
  }

  function createEmptyData() {
    return { version: 2, habits: [], logs: {}, notes: {}, seeded: false };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.habits)) {
          return {
            version: 2,
            habits: parsed.habits,
            logs: parsed.logs || {},
            notes: parsed.notes || {},
            seeded: false
          };
        }
      }

      // Migration automatique depuis v1 : efface les scores de démonstration pour démarrer à zéro
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        try {
          const legacy = JSON.parse(legacyRaw);
          const customHabits = Array.isArray(legacy && legacy.habits)
            ? legacy.habits.filter(h => !DEMO_IDS.includes(h.id))
            : [];
          const migrated = { version: 2, habits: customHabits, logs: {}, notes: {}, seeded: false };
          saveState(migrated);
          localStorage.removeItem(LEGACY_STORAGE_KEY);
          return migrated;
        } catch (err) {
          localStorage.removeItem(LEGACY_STORAGE_KEY);
        }
      }

      const empty = createEmptyData();
      saveState(empty);
      return empty;
    } catch (e) {
      storageAvailable = false;
      document.getElementById('storage-warning').classList.remove('hidden');
      return createEmptyData();
    }
  }

  function saveState(next) {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      storageAvailable = false;
      document.getElementById('storage-warning').classList.remove('hidden');
    }
  }

  /* =====================================================================
     App State & Domain Logic
     ===================================================================== */
  let data = loadState();
  const ui = {
    tab: 'today',
    selectedDate: getTodayDate(),
    categoryFilter: 'Toutes',
    gridMode: 'week',
    gridWeekStart: getMonday(getTodayDate()),
    gridMonth: new Date(getTodayDate().getFullYear(), getTodayDate().getMonth(), 1),
    statsRange: 30,
    noteOpen: false,
    editingDays: [0, 1, 2, 3, 4, 5, 6],
    editingType: 'binary',
    editingColor: 'primary',
    lastPoppedId: null
  };

  function isScheduled(h, d) { return h.days.includes(getIsoDay(d)); }
  function getValue(k, id) { const l = data.logs[k]; return l && typeof l[id] === 'number' && !isNaN(l[id]) ? l[id] : 0; }
  function isDone(h, k) { return getValue(k, h.id) >= h.target; }

  function setValue(k, id, v) {
    if (!data.logs[k]) data.logs[k] = {};
    if (v <= 0) {
      delete data.logs[k][id];
      if (Object.keys(data.logs[k]).length === 0) delete data.logs[k];
    } else {
      data.logs[k][id] = Math.round(v * 100) / 100;
    }
    saveState(data);
  }

  function computeCurrentStreak(h) {
    const today = getTodayDate();
    let cur = new Date(today);
    if (isScheduled(h, cur) && !isDone(h, toDateKey(cur))) cur = addDays(cur, -1);
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      if (!isScheduled(h, cur)) { cur = addDays(cur, -1); continue; }
      if (isDone(h, toDateKey(cur))) { streak++; cur = addDays(cur, -1); }
      else break;
    }
    return streak;
  }

  function computeBestStreak(h) {
    const today = getTodayDate();
    let earliest = h.createdAt ? parseDateKey(h.createdAt) : addDays(today, -90);
    Object.keys(data.logs).forEach(k => {
      if (data.logs[k][h.id] >= h.target) {
        const d = parseDateKey(k);
        if (d < earliest) earliest = d;
      }
    });
    let best = 0, run = 0, cur = new Date(earliest);
    while (cur <= today) {
      if (isScheduled(h, cur)) {
        if (isDone(h, toDateKey(cur))) { run++; if (run > best) best = run; }
        else run = 0;
      }
      cur = addDays(cur, 1);
    }
    return best;
  }

  function computeDayStats(d) {
    const key = toDateKey(d);
    const sched = data.habits.filter(h => isScheduled(h, d));
    const done = sched.filter(h => isDone(h, key));
    return { total: sched.length, done: done.length, rate: sched.length ? done.length / sched.length : 0 };
  }

  function computeHabitRate(h, daysCount) {
    const today = getTodayDate();
    let total = 0, done = 0;
    for (let i = 0; i < daysCount; i++) {
      const d = addDays(today, -i);
      if (!isScheduled(h, d)) continue;
      total++;
      if (isDone(h, toDateKey(d))) done++;
    }
    return { done, total, rate: total ? done / total : 0 };
  }

  function computeGlobalRate(daysCount) {
    const today = getTodayDate();
    let total = 0, done = 0;
    for (let i = 0; i < daysCount; i++) {
      const s = computeDayStats(addDays(today, -i));
      total += s.total; done += s.done;
    }
    return { done, total, rate: total ? done / total : 0 };
  }

  function getCategories() {
    return ['Toutes', ...Array.from(new Set(data.habits.map(h => h.category).filter(Boolean)))];
  }

  /* =====================================================================
     Toast & Confirm Modal & Tooltips
     ===================================================================== */
  let toastTimer = null, toastActionCb = null;
  function showToast(msg, label, cb) {
    const el = document.getElementById('toast');
    const txt = document.getElementById('toast-text');
    const btn = document.getElementById('toast-action');
    txt.textContent = msg;
    if (label && cb) { btn.textContent = label; btn.classList.remove('hidden'); toastActionCb = cb; }
    else { btn.classList.add('hidden'); toastActionCb = null; }
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.classList.add('hidden'); toastActionCb = null; }, 4000);
  }
  document.getElementById('toast-action').addEventListener('click', () => {
    if (toastActionCb) { const cb = toastActionCb; toastActionCb = null; document.getElementById('toast').classList.add('hidden'); cb(); }
  });

  let confirmCb = null;
  function openConfirm(title, message, okLabel, onConfirm, isDanger = true) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    const okBtn = document.getElementById('btn-confirm-ok');
    okBtn.textContent = okLabel || 'Confirmer';
    okBtn.style.background = isDanger ? 'var(--error)' : 'var(--primary)';
    confirmCb = onConfirm;
    document.getElementById('confirm-modal').classList.remove('hidden');
  }
  function closeConfirm() { document.getElementById('confirm-modal').classList.add('hidden'); confirmCb = null; }
  document.getElementById('btn-confirm-cancel').addEventListener('click', closeConfirm);
  document.getElementById('btn-confirm-ok').addEventListener('click', () => { const cb = confirmCb; closeConfirm(); if (cb) cb(); });

  const installModal = document.getElementById('install-modal');
  document.getElementById('btn-install-guide').addEventListener('click', () => {
    document.getElementById('data-menu').classList.add('hidden');
    installModal.classList.remove('hidden');
  });
  document.getElementById('btn-close-install').addEventListener('click', () => installModal.classList.add('hidden'));
  document.getElementById('btn-install-done').addEventListener('click', () => installModal.classList.add('hidden'));
  installModal.addEventListener('click', e => { if (e.target === installModal) installModal.classList.add('hidden'); });

  const tipEl = document.getElementById('chart-tooltip');
  function attachTooltips(root) {
    root.querySelectorAll('[data-tip]').forEach(node => {
      node.addEventListener('mouseenter', e => { tipEl.textContent = node.getAttribute('data-tip'); tipEl.classList.remove('hidden'); moveTip(e); });
      node.addEventListener('mousemove', moveTip);
      node.addEventListener('mouseleave', () => tipEl.classList.add('hidden'));
    });
  }
  function moveTip(e) {
    const r = tipEl.getBoundingClientRect();
    let x = e.clientX + 12, y = e.clientY - r.height - 10;
    if (x + r.width > window.innerWidth - 10) x = e.clientX - r.width - 12;
    if (y < 8) y = e.clientY + 12;
    tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px';
  }

  /* =====================================================================
     Navigation & Render
     ===================================================================== */
  function renderTabs() {
    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === ui.tab);
    });
  }

  function updateSubtitle() {
    const today = getTodayDate();
    const s = computeDayStats(today);
    document.getElementById('header-subtitle').textContent = data.habits.length === 0
      ? 'Créez votre première habitude'
      : formatLongDate(today) + ' · ' + s.done + '/' + s.total + ' aujourd’hui';
  }

  function render() {
    renderTabs();
    updateSubtitle();
    tipEl.classList.add('hidden');
    const main = document.getElementById('main-content');
    if (ui.tab === 'today') { main.innerHTML = renderTodayView(); bindTodayEvents(main); }
    else if (ui.tab === 'grid') { main.innerHTML = renderGridView(); bindGridEvents(main); }
    else { main.innerHTML = renderStatsView(); bindStatsEvents(main); }
    attachTooltips(main);
    ui.lastPoppedId = null;
  }

  function renderEmptyState() {
    return `
      <div class="card empty-state anim-view">
        <div class="empty-icon">${ICONS.sparkles}</div>
        <div>
          <h2 class="modal-title">Aucune habitude pour le moment</h2>
          <p class="hero-sub" style="max-width:340px">Créez votre première habitude quotidienne ou chargez des exemples pour tester l’interface.</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">
          <button type="button" data-action="open-new" class="btn-primary">${ICONS.plus}<span>Créer une habitude</span></button>
          <button type="button" data-action="load-demo" class="btn-secondary">Charger les exemples</button>
        </div>
      </div>
    `;
  }

  /* =====================================================================
     View 1: Aujourd'hui
     ===================================================================== */
  function renderTodayView() {
    if (data.habits.length === 0) return renderEmptyState();
    const today = getTodayDate();
    const sel = ui.selectedDate;
    const selKey = toDateKey(sel);
    const isToday = selKey === toDateKey(today);
    const s = computeDayStats(sel);
    const pct = Math.round(s.rate * 100);
    const r = 30, circ = 2 * Math.PI * r, offset = circ * (1 - s.rate);
    const week = computeGlobalRate(7);
    const bestStreak = data.habits.reduce((m, h) => Math.max(m, computeCurrentStreak(h)), 0);
    const cats = getCategories();
    if (!cats.includes(ui.categoryFilter)) ui.categoryFilter = 'Toutes';

    const scheduled = data.habits.filter(h => isScheduled(h, sel));
    const off = data.habits.filter(h => !isScheduled(h, sel));
    const filtered = ui.categoryFilter === 'Toutes' ? scheduled : scheduled.filter(h => h.category === ui.categoryFilter);

    const groups = ['matin', 'journee', 'soir', 'any'].map(k => ({
      key: k, label: MOMENT_META[k].label, items: filtered.filter(h => (h.moment || 'any') === k)
    })).filter(g => g.items.length > 0);

    const noteVal = data.notes[selKey] || '';
    const allDone = s.total > 0 && s.done === s.total;
    const ringColor = allDone ? 'var(--success)' : 'var(--primary)';

    return `
      <div class="stack anim-view">
        <section class="card card-pad">
          <div class="hero-inner">
            <div class="hero-left">
              <div class="date-nav">
                <button type="button" id="btn-prev-day" class="btn-icon" style="width:32px;height:32px" aria-label="Jour précédent">${ICONS.chevronLeft}</button>
                <h2 class="date-title">${isToday ? 'Aujourd’hui · ' : ''}${formatShortDate(sel)}</h2>
                <button type="button" id="btn-next-day" class="btn-icon" style="width:32px;height:32px" aria-label="Jour suivant">${ICONS.chevronRight}</button>
                ${!isToday ? '<button type="button" id="btn-go-today" class="btn-secondary" style="height:32px;font-size:12px;color:var(--primary)">Aujourd’hui</button>' : ''}
              </div>
              <p class="hero-sub">${formatLongDate(sel)}${allDone ? ' — Journée complète !' : ''}</p>
              <div class="mini-metrics">
                <span class="mini-metric"><span style="color:var(--warning);display:flex">${ICONS.flame}</span>Série : <strong class="tabular-nums">${bestStreak} j</strong></span>
                <span class="mini-metric">7 jours : <strong class="tabular-nums">${Math.round(week.rate * 100)} %</strong></span>
                <span class="mini-metric">Validées : <strong class="tabular-nums">${s.done} / ${s.total}</strong></span>
              </div>
            </div>
            <div class="ring-wrap">
              <svg class="ring-svg" viewBox="0 0 76 76" aria-label="Progression ${pct}%">
                <circle cx="38" cy="38" r="${r}" fill="none" stroke="var(--content)" stroke-width="6.5" />
                <circle cx="38" cy="38" r="${r}" fill="none" stroke="${ringColor}" stroke-width="6.5" stroke-linecap="round"
                  stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" class="ring-progress" />
              </svg>
              <span class="ring-label tabular-nums">${pct}%</span>
            </div>
          </div>
        </section>

        <div class="filter-row">
          <div class="chips">
            ${cats.length > 2 ? cats.map(c => `<button type="button" data-cat="${escapeHtml(c)}" class="chip ${c === ui.categoryFilter ? 'active' : ''}">${escapeHtml(c)}</button>`).join('') : ''}
          </div>
          <button type="button" id="btn-toggle-note" class="chip ${noteVal ? 'has-note' : ''}">
            ${ICONS.note}<span>${noteVal ? 'Note du jour' : 'Ajouter une note'}</span>
          </button>
        </div>

        ${ui.noteOpen ? `
          <section class="card card-pad">
            <div class="row-between">
              <label for="daily-note-input" style="font-size:12px;font-weight:600;color:var(--muted-foreground)">Note rapide · ${formatShortDate(sel)}</label>
              <span id="note-saved-hint" style="font-size:12px;color:var(--muted-foreground)">Sauvegarde auto</span>
            </div>
            <textarea id="daily-note-input" rows="2" class="note-textarea" placeholder="Comment s’est passée votre journée ?">${escapeHtml(noteVal)}</textarea>
          </section>
        ` : ''}

        ${groups.length === 0 ? `
          <section class="card card-pad" style="text-align:center;color:var(--muted-foreground);font-size:13px">
            ${scheduled.length === 0 ? 'Aucune habitude prévue ce jour-là.' : 'Aucune habitude dans cette catégorie pour ce jour.'}
          </section>
        ` : groups.map(g => `
          <section class="card card-clip">
            <div class="group-header">
              <span class="group-title">${g.key === 'matin' ? ICONS.sun : g.key === 'soir' ? ICONS.moon : g.key === 'journee' ? ICONS.clock : ICONS.sparkles}<span>${escapeHtml(g.label)}</span></span>
              <span class="tabular-nums">${g.items.filter(h => isDone(h, selKey)).length}/${g.items.length}</span>
            </div>
            <div class="habit-list">
              ${g.items.map(h => renderHabitRow(h, sel, selKey, false)).join('')}
            </div>
          </section>
        `).join('')}

        ${off.length > 0 && ui.categoryFilter === 'Toutes' ? `
          <details class="card card-clip off-details">
            <summary><span>Hors planning ce jour (${off.length})</span><span>Jour de repos</span></summary>
            <div class="habit-list">${off.map(h => renderHabitRow(h, sel, selKey, true)).join('')}</div>
          </details>
        ` : ''}
      </div>
    `;
  }

  function renderHabitRow(h, selDate, selKey, isOff) {
    const val = getValue(selKey, h.id);
    const done = val >= h.target;
    const pct = h.target > 0 ? Math.min(100, Math.round((val / h.target) * 100)) : 0;
    const streak = computeCurrentStreak(h);
    const cVar = colorVar(h.color);

    const dots = [];
    for (let i = -6; i <= 0; i++) {
      const d = addDays(selDate, i), k = toDateKey(d), sc = isScheduled(h, d), dn = isDone(h, k), v = getValue(k, h.id);
      const bg = !sc ? 'transparent' : dn ? cVar : v > 0 ? 'color-mix(in srgb,' + cVar + ' 38%,transparent)' : 'var(--content)';
      const bd = !sc ? 'var(--border)' : dn || v > 0 ? cVar : 'var(--border)';
      const op = !sc ? '0.35' : '1';
      const tip = DAY_FULL[getIsoDay(d)] + ' ' + formatShortDate(d) + ' : ' + (!sc ? 'repos' : dn ? 'validée' : v > 0 ? formatNumber(v) + '/' + formatNumber(h.target) + ' ' + h.unit : 'non faite');
      dots.push(`<span class="dot-cell" style="background:${bg};border-color:${bd};opacity:${op}" data-tip="${escapeHtml(tip)}"></span>`);
    }

    return `
      <div class="habit-row" style="--tint:${cVar}">
        <button type="button" data-toggle="${escapeHtml(h.id)}" class="habit-check ${ui.lastPoppedId === h.id ? 'anim-pop' : ''}"
          style="${done ? 'background:' + cVar + ';border-color:' + cVar + ';color:var(--primary-foreground)' : 'border-color:' + (val > 0 ? cVar : 'var(--border)') + ';color:' + cVar}"
          aria-label="${done ? 'Annuler' : 'Valider'} ${escapeHtml(h.name)}">
          ${done ? ICONS.check : (val > 0 && h.type === 'count' ? `<span class="tabular-nums">${pct}%</span>` : '')}
        </button>

        <div class="habit-info">
          <div class="habit-title-line">
            <span class="habit-name truncate ${done ? 'done' : ''}">${escapeHtml(h.name)}</span>
            <span class="habit-badge">${escapeHtml(h.category)}</span>
            ${isOff ? '<span style="font-size:12px;color:var(--muted-foreground)">Bonus</span>' : ''}
          </div>
          <div class="habit-meta">
            ${h.hint ? `<span class="truncate" style="max-width:210px">${escapeHtml(h.hint)}</span>` : ''}
            ${h.type === 'count' ? `<span class="progress-text tabular-nums ${done ? 'done' : ''}">${formatNumber(val)} / ${formatNumber(h.target)} ${escapeHtml(h.unit)}</span>` : ''}
          </div>
          ${h.type === 'count' ? `<div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${cVar}"></div></div>` : ''}
        </div>

        <div class="dots-7" aria-hidden="true">${dots.join('')}</div>

        ${h.type === 'count' ? `
          <div class="stepper">
            <button type="button" data-step-id="${escapeHtml(h.id)}" data-step-dir="-1" class="step-btn ${val <= 0 ? 'dim' : ''}" aria-label="Retirer ${h.step}">${ICONS.minus}</button>
            <button type="button" data-step-id="${escapeHtml(h.id)}" data-step-dir="1" class="step-btn" aria-label="Ajouter ${h.step}">${ICONS.plus}</button>
          </div>
        ` : ''}

        <div class="streak-pill tabular-nums ${streak > 0 ? 'active' : ''}" title="Série en cours">${ICONS.flame}<span>${streak}j</span></div>
        <button type="button" data-edit="${escapeHtml(h.id)}" class="btn-ghost" aria-label="Modifier ${escapeHtml(h.name)}">${ICONS.edit}</button>
      </div>
    `;
  }

  function bindTodayEvents(root) {
    root.querySelectorAll('[data-action="open-new"]').forEach(b => b.addEventListener('click', () => openHabitModal()));
    root.querySelectorAll('[data-action="load-demo"]').forEach(b => b.addEventListener('click', () => { data = createSeedData(); saveState(data); render(); showToast('Exemples chargés'); }));
    const prev = root.querySelector('#btn-prev-day'), next = root.querySelector('#btn-next-day'), goT = root.querySelector('#btn-go-today');
    if (prev) prev.addEventListener('click', () => { ui.selectedDate = addDays(ui.selectedDate, -1); render(); });
    if (next) next.addEventListener('click', () => { ui.selectedDate = addDays(ui.selectedDate, 1); render(); });
    if (goT) goT.addEventListener('click', () => { ui.selectedDate = getTodayDate(); render(); });
    root.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => { ui.categoryFilter = b.getAttribute('data-cat'); render(); }));

    const tNote = root.querySelector('#btn-toggle-note');
    if (tNote) tNote.addEventListener('click', () => { ui.noteOpen = !ui.noteOpen; render(); if (ui.noteOpen) { const inp = document.getElementById('daily-note-input'); if (inp) inp.focus(); } });
    const nInp = root.querySelector('#daily-note-input');
    if (nInp) {
      let t = null;
      nInp.addEventListener('input', () => {
        const k = toDateKey(ui.selectedDate), hint = document.getElementById('note-saved-hint');
        if (hint) hint.textContent = 'Enregistrement…';
        clearTimeout(t);
        t = setTimeout(() => {
          if (nInp.value.trim()) data.notes[k] = nInp.value; else delete data.notes[k];
          saveState(data); if (hint) hint.textContent = 'Enregistré';
        }, 280);
      });
    }

    const selKey = toDateKey(ui.selectedDate);
    root.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => {
      const id = b.getAttribute('data-toggle'), h = data.habits.find(x => x.id === id);
      if (!h) return;
      const prevV = getValue(selKey, id), wasDone = prevV >= h.target;
      setValue(selKey, id, wasDone ? 0 : h.target);
      ui.lastPoppedId = wasDone ? null : id;
      render();
      if (!wasDone) {
        const st = computeCurrentStreak(h);
        if (st >= 3) showToast(h.name + ' validée · série de ' + st + ' jours');
      } else {
        showToast('Validation annulée : ' + h.name, 'Rétablir', () => { setValue(selKey, id, prevV); render(); });
      }
    }));

    root.querySelectorAll('[data-step-id]').forEach(b => b.addEventListener('click', () => {
      const id = b.getAttribute('data-step-id'), dir = Number(b.getAttribute('data-step-dir')), h = data.habits.find(x => x.id === id);
      if (!h) return;
      const prevV = getValue(selKey, id), nextV = Math.max(0, prevV + dir * h.step);
      if (nextV === prevV) return;
      const crossed = prevV < h.target && nextV >= h.target;
      setValue(selKey, id, nextV);
      if (crossed) ui.lastPoppedId = id;
      render();
      if (crossed) showToast('Objectif atteint : ' + h.name);
    }));

    root.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
      const h = data.habits.find(x => x.id === b.getAttribute('data-edit'));
      if (h) openHabitModal(h);
    }));
  }

  /* =====================================================================
     View 2: Grille (Semaine / Mois)
     ===================================================================== */
  function renderGridView() {
    if (data.habits.length === 0) return renderEmptyState();
    const today = getTodayDate(), todayKey = toDateKey(today);

    const header = `
      <div class="row-between">
        <div class="segmented">
          <button type="button" data-grid-mode="week" class="seg-btn ${ui.gridMode === 'week' ? 'active' : ''}">Semaine</button>
          <button type="button" data-grid-mode="month" class="seg-btn ${ui.gridMode === 'month' ? 'active' : ''}">Mois</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <button type="button" id="btn-grid-prev" class="btn-icon" style="width:34px;height:34px" aria-label="Période précédente">${ICONS.chevronLeft}</button>
          <span style="font-size:13px;font-weight:600;min-width:130px;text-align:center">
            ${ui.gridMode === 'week'
              ? formatShortDate(ui.gridWeekStart) + ' – ' + formatShortDate(addDays(ui.gridWeekStart, 6))
              : MONTH_FULL[ui.gridMonth.getMonth()].charAt(0).toUpperCase() + MONTH_FULL[ui.gridMonth.getMonth()].slice(1) + ' ' + ui.gridMonth.getFullYear()}
          </span>
          <button type="button" id="btn-grid-next" class="btn-icon" style="width:34px;height:34px" aria-label="Période suivante">${ICONS.chevronRight}</button>
          <button type="button" id="btn-grid-today" class="btn-secondary" style="height:34px;font-size:12px;color:var(--primary)">Actuel</button>
        </div>
      </div>
    `;

    if (ui.gridMode === 'week') {
      const days = Array.from({ length: 7 }, (_, i) => addDays(ui.gridWeekStart, i));
      return `
        <div class="stack anim-view">
          ${header}
          <div class="card card-clip"><div class="table-scroll"><table class="matrix-table">
            <thead><tr>
              <th class="sticky-col">Habitude</th>
              ${days.map(d => `<th><div style="display:flex;flex-direction:column;align-items:center;gap:2px"><span style="font-size:12px;${toDateKey(d) === todayKey ? 'color:var(--primary);font-weight:700' : ''}">${DAY_LABELS[getIsoDay(d)]}</span><span class="matrix-day-num tabular-nums ${toDateKey(d) === todayKey ? 'today' : ''}">${d.getDate()}</span></div></th>`).join('')}
              <th style="text-align:right;padding-right:14px">Taux</th>
            </tr></thead>
            <tbody>
              ${data.habits.map(h => {
                const cVar = colorVar(h.color);
                let dn = 0, sc = 0;
                const cells = days.map(d => {
                  const k = toDateKey(d), s = isScheduled(h, d), v = getValue(k, h.id), done = v >= h.target, part = !done && v > 0;
                  if (s && d <= today) { sc++; if (done) dn++; }
                  const tip = h.name + ' · ' + formatShortDate(d) + ' : ' + (!s ? 'repos' : done ? 'validée' : part ? formatNumber(v) + '/' + formatNumber(h.target) : 'à faire');
                  return `<td><button type="button" data-cell-habit="${escapeHtml(h.id)}" data-cell-date="${k}" data-tip="${escapeHtml(tip)}" class="matrix-cell-btn ${!s && !done && !part ? 'dim' : ''}" style="${done ? 'background:' + cVar + ';border-color:' + cVar + ';color:var(--primary-foreground)' : part ? 'background:color-mix(in srgb,' + cVar + ' 26%,transparent);border-color:' + cVar : ''}">${done ? ICONS.check : (part ? Math.round((v / h.target) * 100) + '%' : '')}</button></td>`;
                }).join('');
                const pct = sc ? Math.round((dn / sc) * 100) : 0;
                return `<tr>
                  <td class="sticky-col"><div style="display:flex;align-items:center;gap:8px;min-width:0"><span style="width:9px;height:9px;border-radius:999px;background:${cVar};flex-shrink:0"></span><div style="min-width:0"><button type="button" data-edit="${escapeHtml(h.id)}" class="habit-link-btn">${escapeHtml(h.name)}</button><span class="tabular-nums" style="font-size:12px;color:var(--muted-foreground)">${computeCurrentStreak(h)} j</span></div></div></td>
                  ${cells}
                  <td style="text-align:right;padding-right:14px;white-space:nowrap"><span class="tabular-nums" style="font-weight:700;font-size:12.5px;color:${pct >= 80 ? 'var(--success)' : 'var(--foreground)'}">${pct}%</span><div class="tabular-nums" style="font-size:12px;color:var(--muted-foreground)">${dn}/${sc}</div></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table></div></div>
        </div>
      `;
    } else {
      const y = ui.gridMonth.getFullYear(), m = ui.gridMonth.getMonth(), nDays = new Date(y, m + 1, 0).getDate();
      const days = Array.from({ length: nDays }, (_, i) => new Date(y, m, i + 1));
      return `
        <div class="stack anim-view">
          ${header}
          <div class="card card-clip"><div class="table-scroll"><table class="matrix-table">
            <thead><tr>
              <th class="sticky-col">Habitude</th>
              ${days.map(d => `<th style="min-width:24px;padding:10px 2px"><span class="tabular-nums" style="${toDateKey(d) === todayKey ? 'color:var(--primary);font-weight:700' : ''}">${d.getDate()}</span></th>`).join('')}
              <th style="text-align:right;padding-right:12px">%</th>
            </tr></thead>
            <tbody>
              ${data.habits.map(h => {
                const cVar = colorVar(h.color);
                let dn = 0, sc = 0;
                const cells = days.map(d => {
                  const k = toDateKey(d), s = isScheduled(h, d), v = getValue(k, h.id), done = v >= h.target, part = !done && v > 0;
                  if (s && d <= today) { sc++; if (done) dn++; }
                  const bg = done ? cVar : part ? 'color-mix(in srgb,' + cVar + ' 38%,transparent)' : s ? 'var(--content)' : 'transparent';
                  const tip = h.name + ' · ' + formatShortDate(d) + ' : ' + (!s ? 'repos' : done ? 'validée' : part ? formatNumber(v) + '/' + formatNumber(h.target) : 'non faite');
                  return `<td style="padding:8px 2px"><button type="button" data-cell-habit="${escapeHtml(h.id)}" data-cell-date="${k}" data-tip="${escapeHtml(tip)}" class="month-cell-btn ${!s && !done && !part ? 'dim' : ''}" style="background:${bg}"></button></td>`;
                }).join('');
                const pct = sc ? Math.round((dn / sc) * 100) : 0;
                return `<tr>
                  <td class="sticky-col"><div style="display:flex;align-items:center;gap:8px;min-width:0"><span style="width:8px;height:8px;border-radius:999px;background:${cVar};flex-shrink:0"></span><span class="truncate" style="font-size:13px;font-weight:500">${escapeHtml(h.name)}</span></div></td>
                  ${cells}
                  <td class="tabular-nums" style="text-align:right;padding-right:12px;font-weight:600;font-size:12px;color:${pct >= 80 ? 'var(--success)' : 'var(--muted-foreground)'}">${pct}%</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table></div></div>
          <div class="legend-row">
            <span class="legend-item"><span class="legend-sq" style="background:var(--primary)"></span>Validée</span>
            <span class="legend-item"><span class="legend-sq" style="background:color-mix(in srgb,var(--primary) 38%,transparent)"></span>Partielle</span>
            <span class="legend-item"><span class="legend-sq" style="background:var(--content)"></span>Non faite</span>
            <span class="legend-item"><span class="legend-sq" style="border:1px dashed var(--border)"></span>Repos</span>
          </div>
        </div>
      `;
    }
  }

  function bindGridEvents(root) {
    root.querySelectorAll('[data-action="open-new"]').forEach(b => b.addEventListener('click', () => openHabitModal()));
    root.querySelectorAll('[data-action="load-demo"]').forEach(b => b.addEventListener('click', () => { data = createSeedData(); saveState(data); render(); }));
    root.querySelectorAll('[data-grid-mode]').forEach(b => b.addEventListener('click', () => { ui.gridMode = b.getAttribute('data-grid-mode'); render(); }));
    const prev = root.querySelector('#btn-grid-prev'), next = root.querySelector('#btn-grid-next'), act = root.querySelector('#btn-grid-today');
    if (prev) prev.addEventListener('click', () => {
      if (ui.gridMode === 'week') ui.gridWeekStart = addDays(ui.gridWeekStart, -7);
      else ui.gridMonth = new Date(ui.gridMonth.getFullYear(), ui.gridMonth.getMonth() - 1, 1);
      render();
    });
    if (next) next.addEventListener('click', () => {
      if (ui.gridMode === 'week') ui.gridWeekStart = addDays(ui.gridWeekStart, 7);
      else ui.gridMonth = new Date(ui.gridMonth.getFullYear(), ui.gridMonth.getMonth() + 1, 1);
      render();
    });
    if (act) act.addEventListener('click', () => {
      const t = getTodayDate();
      ui.gridWeekStart = getMonday(t);
      ui.gridMonth = new Date(t.getFullYear(), t.getMonth(), 1);
      render();
    });
    root.querySelectorAll('[data-cell-habit]').forEach(b => b.addEventListener('click', () => {
      const id = b.getAttribute('data-cell-habit'), k = b.getAttribute('data-cell-date'), h = data.habits.find(x => x.id === id);
      if (!h) return;
      setValue(k, id, getValue(k, id) >= h.target ? 0 : h.target);
      render();
    }));
    root.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
      const h = data.habits.find(x => x.id === b.getAttribute('data-edit'));
      if (h) openHabitModal(h);
    }));
  }

  /* =====================================================================
     View 3: Statistiques & Heatmap
     ===================================================================== */
  function renderStatsView() {
    if (data.habits.length === 0) return renderEmptyState();
    const range = ui.statsRange;
    const g = computeGlobalRate(range);
    const bestA = data.habits.reduce((m, h) => Math.max(m, computeCurrentStreak(h)), 0);
    const bestE = data.habits.reduce((m, h) => Math.max(m, computeBestStreak(h)), 0);
    const hStats = data.habits.map(h => ({ h, ...computeHabitRate(h, range), cur: computeCurrentStreak(h), best: computeBestStreak(h) })).sort((a, b) => b.rate - a.rate);
    const regCount = hStats.filter(s => s.rate >= 0.8 && s.total > 0).length;

    const catMap = {};
    const today = getTodayDate();
    for (let i = 0; i < range; i++) {
      const d = addDays(today, -i), k = toDateKey(d);
      data.habits.forEach(h => {
        if (!isScheduled(h, d)) return;
        if (!catMap[h.category]) catMap[h.category] = { done: 0, total: 0, color: h.color };
        catMap[h.category].total++;
        if (isDone(h, k)) catMap[h.category].done++;
      });
    }
    const cStats = Object.entries(catMap).map(([name, s]) => ({ name, ...s, rate: s.total ? s.done / s.total : 0 })).sort((a, b) => b.rate - a.rate);

    return `
      <div class="stack anim-view">
        <div class="row-between">
          <h2 class="section-title" style="font-size:16px">Vue d’ensemble</h2>
          <div class="segmented">
            ${[7, 30, 90].map(r => `<button type="button" data-range="${r}" class="seg-btn ${range === r ? 'active' : ''}">${r} j</button>`).join('')}
          </div>
        </div>

        <div class="kpi-grid">
          <div class="card card-pad"><p class="kpi-label">Taux de réussite</p><p class="kpi-value tabular-nums">${Math.round(g.rate * 100)}%</p><p class="kpi-sub tabular-nums">${g.done} / ${g.total} validées</p></div>
          <div class="card card-pad"><p class="kpi-label">Série active max</p><p class="kpi-value tabular-nums" style="color:var(--warning)">${bestA} j</p><p class="kpi-sub">En cours</p></div>
          <div class="card card-pad"><p class="kpi-label">Record absolu</p><p class="kpi-value tabular-nums">${bestE} j</p><p class="kpi-sub">Meilleure série</p></div>
          <div class="card card-pad"><p class="kpi-label">Habitudes solides</p><p class="kpi-value tabular-nums" style="color:var(--success)">${regCount} / ${data.habits.length}</p><p class="kpi-sub">Régularité ≥ 80%</p></div>
        </div>

        <section class="card card-pad stack">
          <div class="row-between"><h3 class="section-title">Constance (${range} derniers jours)</h3><span class="section-sub">Repère : 80 %</span></div>
          <div class="table-scroll">${renderTrendSvg(range)}</div>
        </section>

        <section class="card card-pad stack">
          <div class="row-between">
            <div><h3 class="section-title">Carte d’activité (12 semaines)</h3><p class="section-sub">Intensité quotidienne selon le taux de réussite</p></div>
            <div class="legend-row" style="gap:5px;font-size:12px">
              <span>Moins</span>
              <span class="legend-sq" style="background:var(--content)"></span>
              <span class="legend-sq" style="background:color-mix(in srgb,var(--primary) 28%,transparent)"></span>
              <span class="legend-sq" style="background:color-mix(in srgb,var(--primary) 55%,transparent)"></span>
              <span class="legend-sq" style="background:color-mix(in srgb,var(--primary) 80%,transparent)"></span>
              <span class="legend-sq" style="background:var(--primary)"></span>
              <span>Plus</span>
            </div>
          </div>
          <div class="table-scroll">${renderHeatmapSvg()}</div>
        </section>

        <div class="stats-grid-2">
          <section class="card card-pad stack">
            <h3 class="section-title">Classement par habitude</h3>
            <div class="stack" style="gap:12px">
              ${hStats.map(s => {
                const pct = Math.round(s.rate * 100), cv = colorVar(s.h.color);
                return `<div class="rank-item"><div class="rank-head"><span style="display:flex;align-items:center;gap:8px;min-width:0"><span style="width:9px;height:9px;border-radius:999px;background:${cv};flex-shrink:0"></span><strong class="truncate">${escapeHtml(s.h.name)}</strong></span><span class="tabular-nums" style="white-space:nowrap;color:var(--muted-foreground)">Série ${s.cur}j · <strong style="color:var(--foreground)">${pct}%</strong></span></div><div class="rank-bar-track"><div class="rank-bar-fill" style="width:${pct}%;background:${cv}"></div></div></div>`;
              }).join('')}
            </div>
          </section>
          <section class="card card-pad stack">
            <h3 class="section-title">Par catégorie</h3>
            <div class="stack" style="gap:12px">
              ${cStats.map(c => {
                const pct = Math.round(c.rate * 100), cv = colorVar(c.color);
                return `<div class="rank-item"><div class="rank-head"><strong>${escapeHtml(c.name)}</strong><span class="tabular-nums" style="color:var(--muted-foreground)">${pct}% · ${c.done}/${c.total}</span></div><div class="rank-bar-track"><div class="rank-bar-fill" style="width:${pct}%;background:${cv}"></div></div></div>`;
              }).join('')}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderTrendSvg(range) {
    const today = getTodayDate(), pts = [];
    if (range === 7) {
      for (let i = 6; i >= 0; i--) {
        const d = addDays(today, -i), s = computeDayStats(d);
        pts.push({ lbl: DAY_LABELS[getIsoDay(d)], rate: s.rate, tip: formatShortDate(d) + ' : ' + Math.round(s.rate * 100) + '% (' + s.done + '/' + s.total + ')' });
      }
    } else if (range === 30) {
      for (let i = 29; i >= 0; i--) {
        const d = addDays(today, -i), s = computeDayStats(d);
        pts.push({ lbl: i % 5 === 0 || i === 0 ? String(d.getDate()) : '', rate: s.rate, tip: formatShortDate(d) + ' : ' + Math.round(s.rate * 100) + '% (' + s.done + '/' + s.total + ')' });
      }
    } else {
      for (let w = 12; w >= 0; w--) {
        const end = addDays(today, -w * 7), start = addDays(end, -6);
        let d = 0, t = 0;
        for (let j = 0; j < 7; j++) { const s = computeDayStats(addDays(start, j)); d += s.done; t += s.total; }
        const r = t ? d / t : 0;
        pts.push({ lbl: w % 2 === 0 ? start.getDate() + '/' + (start.getMonth() + 1) : '', rate: r, tip: formatShortDate(start) + ' – ' + formatShortDate(end) + ' : ' + Math.round(r * 100) + '%' });
      }
    }
    const W = 700, H = 186, pL = 38, pR = 12, pT = 14, pB = 28, pW = W - pL - pR, pH = H - pT - pB;
    const step = pW / pts.length, bw = Math.max(8, Math.min(44, step * 0.62));
    const y80 = pT + pH * 0.2, y0 = pT + pH;
    const bars = pts.map((p, i) => {
      const x = pL + i * step + (step - bw) / 2, h = Math.max(3, p.rate * pH), y = y0 - h;
      const fill = p.rate >= 0.8 ? 'var(--success)' : p.rate >= 0.45 ? 'var(--primary)' : 'var(--chart-5)';
      return `<g data-tip="${escapeHtml(p.tip)}"><rect x="${x.toFixed(1)}" y="${pT}" width="${bw.toFixed(1)}" height="${pH}" rx="4" fill="var(--content)" opacity="0.55"/><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}" opacity="${p.rate > 0 ? 1 : 0.3}"/>${p.lbl ? `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--muted-foreground)">${escapeHtml(p.lbl)}</text>` : ''}</g>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:460px;height:auto;display:block" role="img" aria-label="Graphique de constance">
      <line x1="${pL}" y1="${pT}" x2="${W - pR}" y2="${pT}" stroke="var(--border)" stroke-opacity="0.5"/>
      <line x1="${pL}" y1="${y80}" x2="${W - pR}" y2="${y80}" stroke="var(--success)" stroke-dasharray="4 4" stroke-opacity="0.65"/>
      <line x1="${pL}" y1="${y0}" x2="${W - pR}" y2="${y0}" stroke="var(--border)"/>
      <text x="${pL - 6}" y="${pT + 4}" text-anchor="end" font-size="12" fill="var(--muted-foreground)">100%</text>
      <text x="${pL - 6}" y="${y80 + 4}" text-anchor="end" font-size="12" fill="var(--success)">80%</text>
      <text x="${pL - 6}" y="${y0 + 4}" text-anchor="end" font-size="12" fill="var(--muted-foreground)">0%</text>
      ${bars}
    </svg>`;
  }

  function renderHeatmapSvg() {
    const today = getTodayDate(), weeks = 12, start = addDays(getMonday(today), -(weeks - 1) * 7);
    const cell = 18, gap = 5, pL = 24, pT = 22, W = pL + weeks * (cell + gap) + 8, H = pT + 7 * (cell + gap) + 8;
    let cells = '', labels = '', prevM = -1;
    for (let w = 0; w < weeks; w++) {
      const wd = addDays(start, w * 7);
      if (wd.getMonth() !== prevM) { prevM = wd.getMonth(); labels += `<text x="${pL + w * (cell + gap)}" y="14" font-size="12" fill="var(--muted-foreground)">${MONTH_SHORT[prevM]}</text>`; }
      for (let d = 0; d < 7; d++) {
        const cur = addDays(wd, d);
        if (cur > today) continue;
        const s = computeDayStats(cur);
        const fill = s.total > 0 && s.done > 0 ? (s.rate >= 0.99 ? 'var(--primary)' : s.rate >= 0.7 ? 'color-mix(in srgb,var(--primary) 80%,transparent)' : s.rate >= 0.4 ? 'color-mix(in srgb,var(--primary) 55%,transparent)' : 'color-mix(in srgb,var(--primary) 28%,transparent)') : 'var(--content)';
        const tip = formatShortDate(cur) + ' : ' + (s.total ? Math.round(s.rate * 100) + '% (' + s.done + '/' + s.total + ')' : 'aucune habitude');
        cells += `<rect x="${pL + w * (cell + gap)}" y="${pT + d * (cell + gap)}" width="${cell}" height="${cell}" rx="4" fill="${fill}" ${toDateKey(cur) === toDateKey(today) ? 'stroke="var(--foreground)" stroke-width="1.5"' : ''} data-tip="${escapeHtml(tip)}"/>`;
      }
    }
    const dayAxis = ['L', '', 'M', '', 'V', '', 'D'].map((l, i) => l ? `<text x="4" y="${pT + i * (cell + gap) + 13}" font-size="12" fill="var(--muted-foreground)">${l}</text>` : '').join('');
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:360px;min-width:290px;height:auto;display:block" role="img" aria-label="Carte d'activité">${labels}${dayAxis}${cells}</svg>`;
  }

  function bindStatsEvents(root) {
    root.querySelectorAll('[data-action="open-new"]').forEach(b => b.addEventListener('click', () => openHabitModal()));
    root.querySelectorAll('[data-action="load-demo"]').forEach(b => b.addEventListener('click', () => { data = createSeedData(); saveState(data); render(); }));
    root.querySelectorAll('[data-range]').forEach(b => b.addEventListener('click', () => { ui.statsRange = Number(b.getAttribute('data-range')); render(); }));
  }

  /* =====================================================================
     Create / Edit Modal
     ===================================================================== */
  const modal = document.getElementById('habit-modal');
  function renderDaySel() {
    const el = document.getElementById('days-selector');
    el.innerHTML = DAY_LABELS.map((l, i) => `<button type="button" data-day-idx="${i}" class="day-toggle ${ui.editingDays.includes(i) ? 'active' : ''}" title="${DAY_FULL[i]}">${l}</button>`).join('');
    el.querySelectorAll('[data-day-idx]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.getAttribute('data-day-idx'));
      if (ui.editingDays.includes(i)) { if (ui.editingDays.length > 1) ui.editingDays = ui.editingDays.filter(x => x !== i); }
      else ui.editingDays = [...ui.editingDays, i].sort((a, c) => a - c);
      renderDaySel();
    }));
  }
  function renderColorSel() {
    const el = document.getElementById('color-selector');
    el.innerHTML = COLOR_TOKENS.map(t => `<button type="button" data-color="${t.id}" class="color-swatch ${ui.editingColor === t.id ? 'active' : ''}" style="background:var(--${t.id})" aria-label="${t.label}">${ui.editingColor === t.id ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary-foreground)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}</button>`).join('');
    el.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => { ui.editingColor = b.getAttribute('data-color'); renderColorSel(); }));
  }
  function updateTypeUI() {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-type') === ui.editingType));
    document.getElementById('count-options').classList.toggle('hidden', ui.editingType !== 'count');
  }

  function openHabitModal(h) {
    const isEdit = !!h;
    document.getElementById('habit-modal-title').textContent = isEdit ? 'Modifier l’habitude' : 'Nouvelle habitude';
    document.getElementById('field-id').value = isEdit ? h.id : '';
    document.getElementById('field-name').value = isEdit ? h.name : '';
    document.getElementById('field-category').value = isEdit ? h.category : 'Santé';
    document.getElementById('field-moment').value = isEdit ? (h.moment || 'any') : 'matin';
    document.getElementById('field-target').value = isEdit ? h.target : 30;
    document.getElementById('field-step').value = isEdit ? h.step : 5;
    document.getElementById('field-unit').value = isEdit ? (h.unit || '') : 'min';
    document.getElementById('field-hint').value = isEdit ? (h.hint || '') : '';
    document.getElementById('form-error').classList.add('hidden');
    ui.editingType = isEdit ? h.type : 'binary';
    ui.editingDays = isEdit ? [...h.days] : [0, 1, 2, 3, 4, 5, 6];
    ui.editingColor = isEdit ? (h.color || 'primary') : COLOR_TOKENS[data.habits.length % COLOR_TOKENS.length].id;
    updateTypeUI(); renderDaySel(); renderColorSel();
    document.getElementById('btn-delete-habit').classList.toggle('hidden', !isEdit);
    modal.classList.remove('hidden');
  }
  function closeHabitModal() { modal.classList.add('hidden'); }

  document.querySelectorAll('.type-btn').forEach(b => b.addEventListener('click', () => { ui.editingType = b.getAttribute('data-type'); updateTypeUI(); }));
  document.querySelectorAll('.freq-preset').forEach(b => b.addEventListener('click', () => {
    const p = b.getAttribute('data-freq-preset');
    ui.editingDays = p === 'weekdays' ? [0, 1, 2, 3, 4] : p === 'weekend' ? [5, 6] : [0, 1, 2, 3, 4, 5, 6];
    renderDaySel();
  }));
  document.getElementById('btn-new-habit').addEventListener('click', () => openHabitModal());
  document.getElementById('btn-close-modal').addEventListener('click', closeHabitModal);
  document.getElementById('btn-cancel-modal').addEventListener('click', closeHabitModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeHabitModal(); });

  document.getElementById('habit-form').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('field-id').value;
    const name = document.getElementById('field-name').value.trim();
    const err = document.getElementById('form-error');
    if (!name) { err.textContent = 'Veuillez saisir un nom.'; err.classList.remove('hidden'); return; }
    err.classList.add('hidden');
    const isCount = ui.editingType === 'count';
    const payload = {
      name,
      category: document.getElementById('field-category').value,
      moment: document.getElementById('field-moment').value,
      type: ui.editingType,
      target: isCount ? Math.max(0.1, Number(document.getElementById('field-target').value) || 1) : 1,
      step: isCount ? Math.max(0.1, Number(document.getElementById('field-step').value) || 1) : 1,
      unit: isCount ? document.getElementById('field-unit').value.trim() : '',
      days: [...ui.editingDays],
      color: ui.editingColor,
      hint: document.getElementById('field-hint').value.trim()
    };
    if (id) {
      const idx = data.habits.findIndex(x => x.id === id);
      if (idx !== -1) data.habits[idx] = { ...data.habits[idx], ...payload };
      showToast('Habitude mise à jour');
    } else {
      data.habits.push({ id: genId(), ...payload, createdAt: toDateKey(getTodayDate()) });
      showToast('Habitude ajoutée : ' + name);
    }
    saveState(data); closeHabitModal(); render();
  });

  document.getElementById('btn-delete-habit').addEventListener('click', () => {
    const id = document.getElementById('field-id').value, h = data.habits.find(x => x.id === id);
    if (!h) return;
    closeHabitModal();
    openConfirm('Supprimer « ' + h.name + ' » ?', 'Son historique sera retiré. Vous pourrez annuler juste après.', 'Supprimer', () => {
      const snap = JSON.parse(JSON.stringify(data));
      data.habits = data.habits.filter(x => x.id !== id);
      Object.keys(data.logs).forEach(k => { delete data.logs[k][id]; if (Object.keys(data.logs[k]).length === 0) delete data.logs[k]; });
      saveState(data); render();
      showToast('Habitude supprimée', 'Annuler', () => { data = snap; saveState(data); render(); });
    });
  });

  /* =====================================================================
     Tabs, Data Menu & Service Worker
     ===================================================================== */
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    ui.tab = b.getAttribute('data-tab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }));

  const dmBtn = document.getElementById('btn-data-menu'), dm = document.getElementById('data-menu');
  dmBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = dm.classList.contains('hidden');
    dm.classList.toggle('hidden', !open);
    dmBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => {
    if (!document.getElementById('data-menu-wrapper').contains(e.target)) {
      dm.classList.add('hidden');
      dmBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    dm.classList.add('hidden');
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'cadence-habitudes-' + toDateKey(getTodayDate()) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    showToast('Sauvegarde exportée');
  });

  const imp = document.getElementById('input-import-file');
  document.getElementById('btn-import-trigger').addEventListener('click', () => { dm.classList.add('hidden'); imp.click(); });
  imp.addEventListener('change', () => {
    const f = imp.files && imp.files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const p = JSON.parse(String(reader.result));
        if (!p || !Array.isArray(p.habits)) throw new Error('bad');
        data = { version: 1, habits: p.habits, logs: p.logs || {}, notes: p.notes || {}, seeded: false };
        saveState(data); render(); showToast('Sauvegarde importée');
      } catch (e) { showToast('Fichier JSON invalide'); }
    };
    reader.readAsText(f); imp.value = '';
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    dm.classList.add('hidden');
    openConfirm('Charger les exemples ?', 'Les données actuelles seront remplacées par des exemples sur 12 semaines.', 'Charger', () => {
      data = createSeedData(); saveState(data); render(); showToast('Exemples chargés');
    }, false);
  });

  document.getElementById('btn-clear-all').addEventListener('click', () => {
    dm.classList.add('hidden');
    openConfirm('Tout effacer ?', 'Toutes vos habitudes, validations et notes seront supprimées.', 'Tout effacer', () => {
      const snap = JSON.parse(JSON.stringify(data));
      data = { version: 1, habits: [], logs: {}, notes: {}, seeded: false };
      saveState(data); render();
      showToast('Données effacées', 'Annuler', () => { data = snap; saveState(data); render(); });
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeHabitModal(); closeConfirm(); installModal.classList.add('hidden'); dm.classList.add('hidden'); }
  });

  // Register offline Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(reg => {
        if (reg && reg.update) reg.update().catch(() => {});
      }).catch(() => {});
    });
  }

  render();
})();
