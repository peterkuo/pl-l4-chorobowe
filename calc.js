'use strict';

// Poland L4 Sick Leave Pay Calculator (Wynagrodzenie chorobowe i zasiłek chorobowy).
// Pure integer-grosze calculation engine & Date.UTC() date utilities (zero DOM dependencies).
// Legal basis: Kodeks pracy (Art. 92), Ustawa z 25.06.1999 r. o świadczeniach pieniężnych
// z ubezpieczenia społecznego w razie choroby i macierzyństwa (Art. 11, 36, 45).

const LAW_META = Object.freeze({
  region: 'PL',
  taxYear: '2025-2026',
  effectiveFrom: '2026-01-01',
  reviewDue: '2027-01-01',
  authority: 'ZUS / Kodeks pracy (Art. 92 KP, Ustawa zasiłkowa)',
  officialUrl: 'https://www.zus.pl/swiadczenia/zasilki/zasilek-chorobowy'
});

const ZUS_DEDUCTION_BPS = 1371; // 9.76% emerytalna + 1.50% rentowa + 2.45% chorobowa = 13.71%
const NFZ_HEALTH_PCT = 9;       // 9% składka zdrowotna applies to employer pay, 0% to ZUS benefit
const EMPLOYER_LIMIT_UNDER_50 = 33;
const EMPLOYER_LIMIT_50_PLUS = 14;
const MAX_GROSZE = 100_000_000_00; // 100,000,000.00 PLN
const MIN_WAGE_BY_YEAR_GROSZE = Object.freeze({
  2025: 466600, // 4,666.00 PLN gross (2025)
  2026: 480600  // 4,806.00 PLN gross (2026)
});

function isLawReviewDue(meta = LAW_META, nowIso) {
  const today = nowIso || new Date().toISOString().slice(0, 10);
  if (!meta || !meta.reviewDue) return false;
  return String(today) > String(meta.reviewDue);
}

function clampInt(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function parsePlnToGrosze(raw, fallbackGrosze = 0) {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? clampInt(Math.round(raw * 100), 0, MAX_GROSZE, fallbackGrosze) : fallbackGrosze;
  }
  const s = String(raw ?? '').trim().replace(/\s+/g, '').replace(',', '.');
  if (!s) return 0;
  const cleaned = s.replace(/[^\d.-]/g, '');
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return fallbackGrosze;
  return clampInt(Math.round(n * 100), 0, MAX_GROSZE, fallbackGrosze);
}

function formatPln(grosze, lang = 'pl') {
  const safe = Number.isFinite(grosze) ? Math.round(grosze) : 0;
  const neg = safe < 0;
  const abs = Math.abs(safe);
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, '0');
  const sep = lang === 'pl' ? '\u00A0' : ',';
  const dec = lang === 'pl' ? ',' : '.';
  const grouped = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return (neg ? '−' : '') + grouped + dec + frac + '\u00A0PLN';
}

function parseUtcDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const ms = Date.UTC(y, mo - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return ms;
}

function countInclusiveDaysUtc(startIso, endIso) {
  const start = parseUtcDate(startIso);
  const end = parseUtcDate(endIso);
  if (start === null || end === null || end < start) return null;
  return Math.round((end - start) / 86_400_000) + 1;
}

function addDaysUtc(iso, deltaDays) {
  const start = parseUtcDate(iso);
  if (start === null) return '';
  const dt = new Date(start + clampInt(deltaDays, -3650, 3650, 0) * 86_400_000);
  return dt.toISOString().slice(0, 10);
}

function computeAverageMonthlyGrossGrosze(monthsGrosze, fallbackAvgGrosze = 0) {
  if (!Array.isArray(monthsGrosze) || monthsGrosze.length === 0) return fallbackAvgGrosze;
  const valid = monthsGrosze
    .map(v => (v === null || v === undefined || v === '' ? null : clampInt(v, 0, MAX_GROSZE, 0)))
    .filter(v => v !== null && v >= 0);
  if (valid.length === 0) return fallbackAvgGrosze;
  let sum = 0;
  for (const v of valid) sum += v;
  return Math.round(sum / valid.length);
}

function normalizeInput(input = {}) {
  const useMonthlyBreakdown = Boolean(input.useMonthlyBreakdown);
  const avgGrossGrosze = useMonthlyBreakdown
    ? computeAverageMonthlyGrossGrosze(input.monthsGrosze, clampInt(input.avgGrossGrosze, 0, MAX_GROSZE, 800000))
    : clampInt(input.avgGrossGrosze, 0, MAX_GROSZE, 800000);

  let leaveDays = clampInt(input.leaveDays, 0, 366, 10);
  if (input.useDateRange && input.startDate && input.endDate) {
    const utcDays = countInclusiveDaysUtc(input.startDate, input.endDate);
    if (utcDays !== null) leaveDays = clampInt(utcDays, 0, 366, leaveDays);
  }

  const ratePct = Number(input.ratePct) === 100 ? 100 : 80;
  const age50Plus = Boolean(input.age50Plus);
  const priorUsedDays = clampInt(input.priorUsedDays, 0, 366, 0);
  const applyMinFloor = Boolean(input.applyMinFloor);
  const minWageYear = Number(input.minWageYear) === 2025 ? 2025 : 2026;
  const ftePct = clampInt(input.ftePct, 1, 100, 100);

  return {
    useMonthlyBreakdown,
    avgGrossGrosze,
    leaveDays,
    ratePct,
    age50Plus,
    priorUsedDays,
    applyMinFloor,
    minWageYear,
    ftePct
  };
}

function calculateL4(input = {}) {
  const cfg = normalizeInput(input);
  const avgGrossGrosze = cfg.avgGrossGrosze;

  // Step 1: Deduct 13.71% employee ZUS contributions (exact conservation)
  const zusDeductedGrosze = Math.round((avgGrossGrosze * ZUS_DEDUCTION_BPS) / 10_000);
  const rawBaseGrosze = avgGrossGrosze - zusDeductedGrosze;

  // Optional Art. 45 minimum base floor for employment contract (proportional to FTE)
  const minWageGrosze = Math.round((MIN_WAGE_BY_YEAR_GROSZE[cfg.minWageYear] * cfg.ftePct) / 100);
  const minFloorZusGrosze = Math.round((minWageGrosze * ZUS_DEDUCTION_BPS) / 10_000);
  const minFloorBaseGrosze = minWageGrosze - minFloorZusGrosze;
  const minFloorTriggered = cfg.applyMinFloor && rawBaseGrosze > 0 && rawBaseGrosze < minFloorBaseGrosze;
  const baseGrosze = minFloorTriggered ? minFloorBaseGrosze : rawBaseGrosze;

  // Step 2: 1/30 daily 100% rate rounded to 1 grosz, then benefit % rounded to 1 grosz (ZUS multi-step rounding)
  const daily100Grosze = Math.round(baseGrosze / 30);
  const dailyBenefitGrosze = Math.round((daily100Grosze * cfg.ratePct) / 100);

  // Step 3: Split L4 days between Employer (Art. 92 KP: 33d or 14d if 50+) and ZUS
  const employerCap = cfg.age50Plus ? EMPLOYER_LIMIT_50_PLUS : EMPLOYER_LIMIT_UNDER_50;
  const remainingEmployerDays = Math.max(0, employerCap - cfg.priorUsedDays);
  const employerDays = Math.min(cfg.leaveDays, remainingEmployerDays);
  const zusDays = cfg.leaveDays - employerDays;

  // Step 4: Gross totals (exact integer conservation)
  const employerGrossGrosze = dailyBenefitGrosze * employerDays;
  const zusGrossGrosze = dailyBenefitGrosze * zusDays;
  const totalGrossGrosze = employerGrossGrosze + zusGrossGrosze;

  // Step 5: Statutory NFZ 9% health contribution applies ONLY to employer sick pay (0% on ZUS benefit)
  const employerNfzGrosze = Math.round((employerGrossGrosze * NFZ_HEALTH_PCT) / 100);
  const employerAfterNfzGrosze = employerGrossGrosze - employerNfzGrosze;
  const totalAfterNfzBeforePitGrosze = employerAfterNfzGrosze + zusGrossGrosze;

  // Regular gross pay reference for the same number of calendar days (1/30 monthly gross * days)
  const regularGrossForPeriodGrosze = Math.round((avgGrossGrosze / 30) * cfg.leaveDays);
  const grossDiffGrosze = totalGrossGrosze - regularGrossForPeriodGrosze;

  let payerMode = 'none';
  if (cfg.leaveDays > 0) {
    if (employerDays > 0 && zusDays > 0) payerMode = 'split';
    else if (employerDays > 0) payerMode = 'employer';
    else payerMode = 'zus';
  }

  return {
    config: cfg,
    avgGrossGrosze,
    zusDeductedGrosze,
    rawBaseGrosze,
    minFloorBaseGrosze,
    minFloorTriggered,
    baseGrosze,
    daily100Grosze,
    dailyBenefitGrosze,
    employerCap,
    remainingEmployerDays,
    employerDays,
    zusDays,
    employerGrossGrosze,
    zusGrossGrosze,
    totalGrossGrosze,
    employerNfzGrosze,
    employerAfterNfzGrosze,
    totalAfterNfzBeforePitGrosze,
    regularGrossForPeriodGrosze,
    grossDiffGrosze,
    payerMode,
    remainingEmployerAfterLeave: Math.max(0, remainingEmployerDays - employerDays)
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    ZUS_DEDUCTION_BPS,
    NFZ_HEALTH_PCT,
    EMPLOYER_LIMIT_UNDER_50,
    EMPLOYER_LIMIT_50_PLUS,
    MIN_WAGE_BY_YEAR_GROSZE,
    isLawReviewDue,
    parsePlnToGrosze,
    formatPln,
    parseUtcDate,
    countInclusiveDaysUtc,
    addDaysUtc,
    computeAverageMonthlyGrossGrosze,
    normalizeInput,
    calculateL4
  };
}
