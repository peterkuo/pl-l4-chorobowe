'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "pl-l4-chorobowe",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "PL",
    "jurisdiction": "Poland (ZUS / Kodeks pracy)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Zakład Ubezpieczeń Społecznych (ZUS) / Kodeks pracy Art. 92 & Ustawa zasiłkowa",
    "officialUrl": "https://www.zus.pl/swiadczenia/zasilki/zasilek-chorobowy",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Warsaw",
    "sources": [
      "ZUS.pl — Zasiłek chorobowy: podstawa wymiaru (−13,71 % składek ZUS, / 30 dni), stawka 80 % / 100 % oraz podział 33 / 14 dni.",
      "ISAP / Sejm RP — Kodeks pracy Art. 92 (wynagrodzenie chorobowe pracodawcy: 33 dni lub 14 dni po 50. roku życia) i Ustawa zasiłkowa."
    ],
    "exclusions": [
      "Does not compute PIT income tax advances, PPK contributions, or special workplace accident (wypadek przy pracy) ZUS-from-day-1 overrides.",
      "Does not model 12-month variable bonus pro-rating or maternity/rehabilitation benefits beyond the 182-day standard sickness limit."
    ],
    "assumptions": [
      "All PLN amounts are computed in exact integer grosze and rounded half-up (HALF_UP) to 2 decimal places.",
      "Daily benefit rate uses single-step rounding round_HALF_UP((monthlyBasis / 30) × rate) per 2026 LAW-SPEC; 9% NFZ health contribution applies only to employer sick pay (0% on ZUS benefit)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "pl-l4-chorobowe-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "pl2026"
    }
  ],
  "format": {
    "currency": "PLN",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "avg12mGrossPln",
      "type": "money",
      "min": "1",
      "max": "100000000",
      "default": "8000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "sickDays",
      "type": "integer",
      "min": "1",
      "max": "182",
      "default": "10",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "rateCategory",
      "type": "enum",
      "options": [
        "standard_80",
        "full_100"
      ],
      "default": "standard_80",
      "privacy": "private",
      "required": true
    },
    {
      "id": "age50OrOlder",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "pl2026": {
      "zero": "0",
      "basisFactorBps": "8629",
      "tenThousand": "10000",
      "dailyDenom": "3000",
      "nfzPct": "9",
      "hundred": "100",
      "validRateTable": {
        "standard_80": "1",
        "full_100": "1"
      },
      "ratePctTable": {
        "standard_80": "80",
        "full_100": "100"
      },
      "validAgeTable": {
        "false": "1",
        "true": "1"
      },
      "employerCapTable": {
        "false": "33",
        "true": "14"
      }
    }
  },
  "nodes": [
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.avg12mGrossPln"
      ],
      "hardMin": "1",
      "hardMax": "100000000",
      "errorField": "avg12mGrossPln"
    },
    {
      "id": "guardDays",
      "op": "round.clamp",
      "args": [
        "$in.sickDays"
      ],
      "hardMin": "1",
      "hardMax": "182",
      "errorField": "sickDays"
    },
    {
      "id": "rateValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validRateTable",
        "$in.rateCategory"
      ]
    },
    {
      "id": "guardRate",
      "op": "round.clamp",
      "args": [
        "$n.rateValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "rateCategory"
    },
    {
      "id": "ageValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validAgeTable",
        "$in.age50OrOlder"
      ]
    },
    {
      "id": "guardAge",
      "op": "round.clamp",
      "args": [
        "$n.ageValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "age50OrOlder"
    },
    {
      "id": "ratePctRaw",
      "op": "lookup.exact",
      "args": [
        "$p.ratePctTable",
        "$in.rateCategory"
      ],
      "requires": [
        "$n.guardRate"
      ]
    },
    {
      "id": "ratePct",
      "op": "math.add",
      "args": [
        "$n.ratePctRaw",
        "$p.zero"
      ]
    },
    {
      "id": "employerCapDaysRaw",
      "op": "lookup.exact",
      "args": [
        "$p.employerCapTable",
        "$in.age50OrOlder"
      ],
      "requires": [
        "$n.guardAge"
      ]
    },
    {
      "id": "employerCapDays",
      "op": "math.add",
      "args": [
        "$n.employerCapDaysRaw",
        "$p.zero"
      ]
    },
    {
      "id": "monthlyBasisPln",
      "op": "math.mulDivRound",
      "args": [
        "$in.avg12mGrossPln",
        "$p.basisFactorBps",
        "$p.tenThousand"
      ],
      "requires": [
        "$n.guardGross"
      ]
    },
    {
      "id": "zusDeductionPln",
      "op": "math.sub",
      "args": [
        "$in.avg12mGrossPln",
        "$n.monthlyBasisPln"
      ],
      "requires": [
        "$n.guardGross"
      ]
    },
    {
      "id": "dailyRatePln",
      "op": "math.mulDivRound",
      "args": [
        "$n.monthlyBasisPln",
        "$n.ratePct",
        "$p.dailyDenom"
      ]
    },
    {
      "id": "employerDays",
      "op": "math.min",
      "args": [
        "$in.sickDays",
        "$n.employerCapDays"
      ],
      "requires": [
        "$n.guardDays"
      ]
    },
    {
      "id": "zusDays",
      "op": "math.sub",
      "args": [
        "$in.sickDays",
        "$n.employerDays"
      ],
      "requires": [
        "$n.guardDays"
      ]
    },
    {
      "id": "employerPayPln",
      "op": "math.mul",
      "args": [
        "$n.dailyRatePln",
        "$n.employerDays"
      ]
    },
    {
      "id": "zusPayPln",
      "op": "math.mul",
      "args": [
        "$n.dailyRatePln",
        "$n.zusDays"
      ]
    },
    {
      "id": "grossL4PayPln",
      "op": "math.add",
      "args": [
        "$n.employerPayPln",
        "$n.zusPayPln"
      ]
    },
    {
      "id": "employerNfzPln",
      "op": "math.mulDivRound",
      "args": [
        "$n.employerPayPln",
        "$p.nfzPct",
        "$p.hundred"
      ]
    },
    {
      "id": "afterNfzPayPln",
      "op": "math.sub",
      "args": [
        "$n.grossL4PayPln",
        "$n.employerNfzPln"
      ]
    },
    {
      "id": "zusTakesOver",
      "op": "logic.gt",
      "args": [
        "$n.zusDays",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "grossL4PayPln",
      "ref": "$n.grossL4PayPln",
      "type": "money",
      "primary": true
    },
    {
      "id": "dailyRatePln",
      "ref": "$n.dailyRatePln",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyBasisPln",
      "ref": "$n.monthlyBasisPln",
      "type": "money",
      "primary": false
    },
    {
      "id": "zusDeductionPln",
      "ref": "$n.zusDeductionPln",
      "type": "money",
      "primary": false
    },
    {
      "id": "employerCapDays",
      "ref": "$n.employerCapDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "employerDays",
      "ref": "$n.employerDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "zusDays",
      "ref": "$n.zusDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "employerPayPln",
      "ref": "$n.employerPayPln",
      "type": "money",
      "primary": false
    },
    {
      "id": "zusPayPln",
      "ref": "$n.zusPayPln",
      "type": "money",
      "primary": false
    },
    {
      "id": "employerNfzPln",
      "ref": "$n.employerNfzPln",
      "type": "money",
      "primary": false
    },
    {
      "id": "afterNfzPayPln",
      "ref": "$n.afterNfzPayPln",
      "type": "money",
      "primary": false
    },
    {
      "id": "ratePct",
      "ref": "$n.ratePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "zusTakesOver",
      "ref": "$n.zusTakesOver",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
