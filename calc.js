/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.plL4ChoroboweCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('pl-l4-chorobowe: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "pl-l4-chorobowe-2026",
    region: "PL",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Zakład Ubezpieczeń Społecznych (ZUS) / Kodeks pracy Art. 92 & Ustawa zasiłkowa",
    officialUrl: "https://www.zus.pl/swiadczenia/zasilki/zasilek-chorobowy",
    currency: "PLN",
    timeZone: "Europe/Warsaw"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'pl-l4-chorobowe-state-v2',
    mirrorV2: 'pl-l4-chorobowe-mirror-v2',
    optIn: 'pl-l4-chorobowe-optin-v2',
    optInGen: 'pl-l4-chorobowe-optingen-v2',
    lang: 'pl-l4-chorobowe-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "avg12mGrossPln": "8000.00",
  "sickDays": "10",
  "rateCategory": "standard_80",
  "age50OrOlder": "false"
});

  const PRESETS = Object.freeze({
  "standard10": {
    "avg12mGrossPln": "8000.00",
    "sickDays": "10",
    "rateCategory": "standard_80",
    "age50OrOlder": "false"
  },
  "minWage2026": {
    "avg12mGrossPln": "4806.00",
    "sickDays": "14",
    "rateCategory": "standard_80",
    "age50OrOlder": "false"
  },
  "pregnancy100": {
    "avg12mGrossPln": "10000.00",
    "sickDays": "10",
    "rateCategory": "full_100",
    "age50OrOlder": "false"
  },
  "age50Split": {
    "avg12mGrossPln": "10000.00",
    "sickDays": "40",
    "rateCategory": "standard_80",
    "age50OrOlder": "true"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computePlL4Chorobowe: evaluate,
    evaluateRuntimeWithDrafts
  });
});
