'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'pl-l4-chorobowe.language';
const stateStorageKey = 'pl-l4-chorobowe.state';

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let toastTimer = 0;
let pendingUndo = null;

function showToast(message, undoFn = null, durationMs = null) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  pendingUndo = typeof undoFn === 'function' ? undoFn : null;
  const ms = durationMs ?? (pendingUndo ? 4000 : 2200);
  if (undoBtn) undoBtn.hidden = !pendingUndo;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    pendingUndo = null;
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, ms);
}

if (undoBtn) {
  undoBtn.onclick = () => {
    const fn = pendingUndo;
    pendingUndo = null;
    undoBtn.hidden = true;
    clearTimeout(toastTimer);
    toast.classList.remove('show');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
    if (fn) fn();
  };
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}

el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function defaultState() {
  const today = new Date();
  const startIso = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())).toISOString().slice(0, 10);
  const endIso = addDaysUtc(startIso, 9);
  return {
    tab: 'calc',
    avgGrossGrosze: 800_000,
    useMonthlyBreakdown: false,
    monthsGrosze: Array(12).fill(null),
    applyMinFloor: false,
    minWageYear: 2026,
    ftePct: 100,
    leaveDays: 10,
    useDateRange: false,
    startDate: startIso,
    endDate: endIso,
    ratePct: 80,
    age50Plus: false,
    priorUsedDays: 0
  };
}

function sanitizeState(raw) {
  const def = defaultState();
  if (!raw || typeof raw !== 'object') return def;
  const months = Array.isArray(raw.monthsGrosze) && raw.monthsGrosze.length === 12
    ? raw.monthsGrosze.map(v => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.round(v) : null))
    : def.monthsGrosze;
  return {
    tab: raw.tab === 'sheet' ? 'sheet' : 'calc',
    avgGrossGrosze: typeof raw.avgGrossGrosze === 'number' && Number.isFinite(raw.avgGrossGrosze) && raw.avgGrossGrosze >= 0
      ? Math.round(raw.avgGrossGrosze) : def.avgGrossGrosze,
    useMonthlyBreakdown: Boolean(raw.useMonthlyBreakdown),
    monthsGrosze: months,
    applyMinFloor: Boolean(raw.applyMinFloor),
    minWageYear: Number(raw.minWageYear) === 2025 ? 2025 : 2026,
    ftePct: typeof raw.ftePct === 'number' && Number.isFinite(raw.ftePct) ? Math.min(100, Math.max(1, Math.round(raw.ftePct))) : 100,
    leaveDays: typeof raw.leaveDays === 'number' && Number.isFinite(raw.leaveDays) ? Math.min(366, Math.max(0, Math.round(raw.leaveDays))) : def.leaveDays,
    useDateRange: Boolean(raw.useDateRange),
    startDate: parseUtcDate(raw.startDate) !== null ? raw.startDate : def.startDate,
    endDate: parseUtcDate(raw.endDate) !== null ? raw.endDate : def.endDate,
    ratePct: Number(raw.ratePct) === 100 ? 100 : 80,
    age50Plus: Boolean(raw.age50Plus),
    priorUsedDays: typeof raw.priorUsedDays === 'number' && Number.isFinite(raw.priorUsedDays) ? Math.min(366, Math.max(0, Math.round(raw.priorUsedDays))) : 0
  };
}

let state = defaultState();
try {
  const saved = localStorage.getItem(stateStorageKey);
  if (saved) state = sanitizeState(JSON.parse(saved));
} catch {}

function saveState() {
  try { localStorage.setItem(stateStorageKey, JSON.stringify(state)); } catch {}
}

function cloneState(s) {
  return JSON.parse(JSON.stringify(s));
}

// Build 12 monthly salary cells once
const monthsGrid = el('monthsGrid');
const monthInputs = [];
for (let i = 0; i < 12; i++) {
  const wrap = document.createElement('label');
  wrap.className = 'month-cell';
  const cap = document.createElement('span');
  cap.textContent = `M−${12 - i}`;
  const inp = document.createElement('input');
  inp.size = 1;
  inp.type = 'text';
  inp.inputMode = 'decimal';
  inp.autocomplete = 'off';
  inp.dir = 'ltr';
  inp.placeholder = '—';
  inp.dataset.monthIdx = String(i);
  inp.oninput = () => {
    const val = inp.value.trim();
    state.monthsGrosze[i] = val === '' ? null : parsePlnToGrosze(val, 0);
    state.useMonthlyBreakdown = state.monthsGrosze.some(v => v !== null);
    saveState();
    render();
  };
  wrap.append(cap, inp);
  monthsGrid.append(wrap);
  monthInputs.push(inp);
}

function syncInputsFromState() {
  const grossPln = (state.avgGrossGrosze / 100).toFixed(state.avgGrossGrosze % 100 === 0 ? 0 : 2);
  if (document.activeElement !== el('grossInput')) el('grossInput').value = grossPln;
  el('useMonthlyCheck').checked = state.useMonthlyBreakdown;
  for (let i = 0; i < 12; i++) {
    if (document.activeElement !== monthInputs[i]) {
      const g = state.monthsGrosze[i];
      monthInputs[i].value = g === null ? '' : (g / 100).toFixed(g % 100 === 0 ? 0 : 2);
    }
  }
  el('minFloorCheck').checked = state.applyMinFloor;
  el('minFloorOpts').hidden = !state.applyMinFloor;
  el('minWageYearSelect').value = String(state.minWageYear);
  if (document.activeElement !== el('fteInput')) el('fteInput').value = String(state.ftePct);

  if (document.activeElement !== el('daysInput')) el('daysInput').value = String(state.leaveDays);
  el('useDatesCheck').checked = state.useDateRange;
  el('startDateInput').value = state.startDate;
  el('endDateInput').value = state.endDate;
  el('endDateInput').min = state.startDate || '';
  const dateErr = el('dateRangeError');
  if (dateErr) {
    const invalidRange = Boolean(state.startDate && state.endDate && countInclusiveDaysUtc(state.startDate, state.endDate) === null);
    dateErr.hidden = !invalidRange;
  }

  el('rate80Btn').setAttribute('aria-pressed', String(state.ratePct === 80));
  el('rate100Btn').setAttribute('aria-pressed', String(state.ratePct === 100));
  el('ageUnder50Btn').setAttribute('aria-pressed', String(!state.age50Plus));
  el('age50PlusBtn').setAttribute('aria-pressed', String(state.age50Plus));
  if (document.activeElement !== el('priorInput')) el('priorInput').value = String(state.priorUsedDays);

  for (const btn of document.querySelectorAll('.chip-btn[data-gross]')) {
    const val = Number(btn.dataset.gross) * 100;
    btn.setAttribute('aria-pressed', String(!state.useMonthlyBreakdown && state.avgGrossGrosze === val));
  }
  for (const btn of document.querySelectorAll('.chip-btn[data-days]')) {
    const val = Number(btn.dataset.days);
    btn.setAttribute('aria-pressed', String(state.leaveDays === val));
  }

  const ws = document.querySelector('.workspace');
  if (ws) ws.dataset.tab = state.tab;
  el('tabCalc').setAttribute('aria-selected', String(state.tab === 'calc'));
  el('tabSheet').setAttribute('aria-selected', String(state.tab === 'sheet'));
}

function render() {
  const code = currentLang();
  const t = messages[code];
  syncInputsFromState();

  // Cross-year reviewDue yellow banner (R130)
  const reviewBanner = el('lawReviewBanner');
  if (reviewBanner) {
    reviewBanner.hidden = !isLawReviewDue(LAW_META);
  }

  const res = calculateL4(state);
  el('heroOutput').textContent = formatPln(res.totalGrossGrosze, code);
  el('heroDaily').textContent = `${t.heroDailyPrefix} ${res.config.ratePct}%): ${formatPln(res.dailyBenefitGrosze, code)}`;

  const badge = el('payerBadge');
  badge.className = 'status-pill ' + (
    res.payerMode === 'employer' ? 'is-employer'
      : res.payerMode === 'split' ? 'is-split'
      : res.payerMode === 'zus' ? 'is-zus'
      : 'is-none'
  );
  badge.textContent = res.payerMode === 'employer' ? t.payerEmployer
    : res.payerMode === 'split' ? t.payerSplit
    : res.payerMode === 'zus' ? t.payerZus
    : t.payerNone;

  const totalDays = res.config.leaveDays;
  const empPct = totalDays > 0 ? (res.employerDays / totalDays) * 100 : 0;
  const zusPct = totalDays > 0 ? (res.zusDays / totalDays) * 100 : 0;
  el('barEmployer').style.width = `${empPct}%`;
  el('barZus').style.width = `${zusPct}%`;

  el('quotaText').textContent =
    `${t.quotaHint} ${res.config.priorUsedDays + res.employerDays}/${res.employerCap} ${t.daysShort} ${t.quotaUsed} (${res.remainingEmployerAfterLeave} ${t.daysShort} ${t.quotaLeft})`;

  el('valBase').textContent = formatPln(res.baseGrosze, code);
  el('valEmployer').textContent = formatPln(res.employerGrossGrosze, code);
  el('daysEmployer').textContent = `${res.employerDays} ${t.daysShort}`;
  el('valZus').textContent = formatPln(res.zusGrossGrosze, code);
  el('daysZus').textContent = `${res.zusDays} ${t.daysShort}`;
  el('valAfterNfz').textContent = formatPln(res.totalAfterNfzBeforePitGrosze, code);

  const floorBanner = el('minFloorBanner');
  if (res.minFloorTriggered) {
    floorBanner.hidden = false;
    floorBanner.textContent = `${t.minFloorNote} ${formatPln(res.minFloorBaseGrosze, code)}`;
  } else {
    floorBanner.hidden = true;
  }

  // Detailed step-by-step A4 ledger
  const rows = [
    [t.stepAvgGross, state.useMonthlyBreakdown ? t.formula12mAvg : t.formulaGross100, formatPln(res.avgGrossGrosze, code), ''],
    [t.stepZus1371, t.formulaZus1371, '−' + formatPln(res.zusDeductedGrosze, code), 'is-sub'],
    [t.stepBase, res.minFloorTriggered ? t.formulaArt45 : t.formulaBase8629, formatPln(res.baseGrosze, code), ''],
    [t.stepDaily100, t.formulaDiv30, formatPln(res.daily100Grosze, code), 'is-sub'],
    [t.stepDailyBenefit, `${res.config.ratePct}% ${t.formulaDailyPct}`, formatPln(res.dailyBenefitGrosze, code), ''],
    [t.stepEmployerGross, `${res.employerDays} ${t.daysShort} × ${formatPln(res.dailyBenefitGrosze, code)}`, formatPln(res.employerGrossGrosze, code), ''],
    [t.stepZusGross, `${res.zusDays} ${t.daysShort} × ${formatPln(res.dailyBenefitGrosze, code)}`, formatPln(res.zusGrossGrosze, code), ''],
    [t.stepTotalGross, `${res.config.leaveDays} ${t.daysShort} (${res.employerDays} + ${res.zusDays})`, formatPln(res.totalGrossGrosze, code), 'is-total'],
    [t.stepNfz, `${t.formulaNfz} (${formatPln(res.employerGrossGrosze, code)})`, '−' + formatPln(res.employerNfzGrosze, code), 'is-sub'],
    [t.stepAfterNfz, t.formulaBeforePit, formatPln(res.totalAfterNfzBeforePitGrosze, code), ''],
    [t.stepRegularDiff, `${res.config.leaveDays}${t.formulaPeriodGross}`, (res.grossDiffGrosze < 0 ? '−' : '+') + formatPln(Math.abs(res.grossDiffGrosze), code), 'is-sub']
  ];

  const tbody = el('ledgerBody');
  tbody.textContent = '';
  for (const [step, formula, amount, cls] of rows) {
    const tr = document.createElement('tr');
    if (cls) tr.className = cls;
    const td1 = document.createElement('td');
    td1.textContent = step;
    const td2 = document.createElement('td');
    td2.textContent = formula;
    const td3 = document.createElement('td');
    td3.className = 'num';
    td3.dir = 'ltr';
    td3.textContent = amount;
    tr.append(td1, td2, td3);
    tbody.append(tr);
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'pl-l4-chorobowe', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

// Tabs
el('tabCalc').onclick = () => { state.tab = 'calc'; saveState(); render(); };
el('tabSheet').onclick = () => { state.tab = 'sheet'; saveState(); render(); };

// Gross salary & breakdown
el('grossInput').oninput = () => {
  state.useMonthlyBreakdown = false;
  state.avgGrossGrosze = parsePlnToGrosze(el('grossInput').value, 0);
  saveState();
  render();
};
el('grossDown').onclick = () => {
  state.useMonthlyBreakdown = false;
  state.avgGrossGrosze = Math.max(0, state.avgGrossGrosze - 50_000);
  saveState();
  render();
};
el('grossUp').onclick = () => {
  state.useMonthlyBreakdown = false;
  state.avgGrossGrosze = Math.min(100_000_000_00, state.avgGrossGrosze + 50_000);
  saveState();
  render();
};
for (const btn of document.querySelectorAll('.chip-btn[data-gross]')) {
  btn.onclick = () => {
    state.useMonthlyBreakdown = false;
    state.avgGrossGrosze = Number(btn.dataset.gross) * 100;
    saveState();
    render();
  };
}

el('useMonthlyCheck').onchange = () => {
  state.useMonthlyBreakdown = el('useMonthlyCheck').checked;
  saveState();
  render();
};
el('minFloorCheck').onchange = () => {
  state.applyMinFloor = el('minFloorCheck').checked;
  saveState();
  render();
};
el('minWageYearSelect').onchange = () => {
  state.minWageYear = Number(el('minWageYearSelect').value) === 2025 ? 2025 : 2026;
  saveState();
  render();
};
el('fteInput').oninput = () => {
  const n = Number(el('fteInput').value);
  if (Number.isFinite(n)) state.ftePct = Math.min(100, Math.max(1, Math.round(n)));
  saveState();
  render();
};

// Days & UTC date range
el('daysInput').oninput = () => {
  state.useDateRange = false;
  const n = Number(el('daysInput').value);
  state.leaveDays = Number.isFinite(n) ? Math.min(366, Math.max(0, Math.round(n))) : 0;
  saveState();
  render();
};
el('daysDown').onclick = () => {
  state.useDateRange = false;
  state.leaveDays = Math.max(0, state.leaveDays - 1);
  saveState();
  render();
};
el('daysUp').onclick = () => {
  state.useDateRange = false;
  state.leaveDays = Math.min(366, state.leaveDays + 1);
  saveState();
  render();
};
for (const btn of document.querySelectorAll('.chip-btn[data-days]')) {
  btn.onclick = () => {
    state.useDateRange = false;
    state.leaveDays = Number(btn.dataset.days);
    saveState();
    render();
  };
}

el('useDatesCheck').onchange = () => {
  state.useDateRange = el('useDatesCheck').checked;
  if (state.useDateRange) {
    const days = countInclusiveDaysUtc(state.startDate, state.endDate);
    if (days !== null) state.leaveDays = Math.min(366, days);
  }
  saveState();
  render();
};
function onDateChange() {
  state.startDate = el('startDateInput').value;
  state.endDate = el('endDateInput').value;
  const days = countInclusiveDaysUtc(state.startDate, state.endDate);
  if (days !== null) {
    state.useDateRange = true;
    state.leaveDays = Math.min(366, days);
  }
  saveState();
  render();
}
el('startDateInput').onchange = onDateChange;
el('endDateInput').onchange = onDateChange;

// Rate & Age switches
el('rate80Btn').onclick = () => { state.ratePct = 80; saveState(); render(); };
el('rate100Btn').onclick = () => { state.ratePct = 100; saveState(); render(); };
el('ageUnder50Btn').onclick = () => { state.age50Plus = false; saveState(); render(); };
el('age50PlusBtn').onclick = () => { state.age50Plus = true; saveState(); render(); };

// Prior days
el('priorInput').oninput = () => {
  const n = Number(el('priorInput').value);
  state.priorUsedDays = Number.isFinite(n) ? Math.min(366, Math.max(0, Math.round(n))) : 0;
  saveState();
  render();
};
el('priorDown').onclick = () => {
  state.priorUsedDays = Math.max(0, state.priorUsedDays - 1);
  saveState();
  render();
};
el('priorUp').onclick = () => {
  state.priorUsedDays = Math.min(366, state.priorUsedDays + 1);
  saveState();
  render();
};

// Actions: Sample (with Undo), Copy, Reset (with Undo), Print A4
el('sampleBtn').onclick = () => {
  const t = messages[currentLang()];
  const prev = cloneState(state);
  state = {
    ...defaultState(),
    tab: state.tab,
    avgGrossGrosze: 920_000,
    leaveDays: 40,
    ratePct: 80,
    age50Plus: false,
    priorUsedDays: 5
  };
  saveState();
  render();
  showToast(t.sampleLoaded, () => {
    state = prev;
    saveState();
    render();
    showToast(messages[currentLang()].undone, null, 1600);
  });
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  const prev = cloneState(state);
  state = {
    ...defaultState(),
    tab: state.tab,
    avgGrossGrosze: 0,
    leaveDays: 0,
    priorUsedDays: 0
  };
  saveState();
  render();
  showToast(t.resetDone, () => {
    state = prev;
    saveState();
    render();
    showToast(messages[currentLang()].undone, null, 1600);
  });
};

el('copyBtn').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = calculateL4(state);
  const text = [
    `${t.appTitle} (${LAW_META.region} · ${LAW_META.taxYear})`,
    `${t.stepAvgGross}: ${formatPln(res.avgGrossGrosze, code)}`,
    `${t.stepBase}: ${formatPln(res.baseGrosze, code)}`,
    `${t.stepDailyBenefit} (${res.config.ratePct}%): ${formatPln(res.dailyBenefitGrosze, code)}`,
    `${t.stepEmployerGross} (${res.employerDays} ${t.daysShort}): ${formatPln(res.employerGrossGrosze, code)}`,
    `${t.stepZusGross} (${res.zusDays} ${t.daysShort}): ${formatPln(res.zusGrossGrosze, code)}`,
    `${t.stepTotalGross}: ${formatPln(res.totalGrossGrosze, code)}`,
    `${t.stepAfterNfz}: ${formatPln(res.totalAfterNfzBeforePitGrosze, code)}`
  ].join('\n');

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copiedSummary);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copiedSummary : t.copyFailed);
  } catch {
    showToast(t.copyFailed);
  }
};

el('printBtn').onclick = () => {
  window.print();
};

translate();
