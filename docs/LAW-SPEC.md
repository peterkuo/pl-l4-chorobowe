# LAW-SPEC: Poland 2026 Sick Leave Pay (L4 / Zasiłek Chorobowy — 80% / 100%, 33d / 14d Employer Split) (`pl-l4-chorobowe`)

## 1. Metadata & Effective Window
- **App Slug**: `pl-l4-chorobowe`
- **Jurisdiction**: Poland (PL — ZUS / Kodeks pracy)
- **Statute / Scheme**: Kodeks pracy Art. 92 & Ustawa zasiłkowa — Basis = Avg 12-Month Gross × (1 - 13.71% Employee ZUS); Daily Base = Basis / 30; 80% Standard Illness / 100% Pregnancy or Work/Commute Accident; Employer Pays First 33 Days/Year (14 Days/Year if Age >= 50), Then ZUS Pays
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: PLN (zł); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Zakład Ubezpieczeń Społecznych (ZUS.pl) | Zasiłek chorobowy — Podstawa wymiaru (-13,71 % składek ZUS, / 30 dni), Wysokość 80 % / 100 % & Podział 33 dni / 14 dni (50+) | https://www.zus.pl/swiadczenia/zasilki/zasilek-chorobowy |
| S2 | ISAP / Sejm RP | Kodeks pracy Art. 92 (Wynagrodzenie chorobowe pracodawcy: 33 dni / 14 dni po 50. roku życia) | https://isap.sejm.gov.pl/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `avg12mGrossPln` | number | `> 0` | `8000` | Average monthly gross salary over last 12 months (`basis = avg12mGrossPln × 0.8629`). |
| `sickDays` | integer | `1..182` | `10` | Calendar days on L4 sick leave (paid for every calendar day incl. weekends). |
| `rateCategory` | enum | `standard_80` \| `full_100` | `standard_80` | `standard_80`: `80%` illness/hospital; `full_100`: `100%` pregnancy, work/commute accident, organ/cell donor. |
| `age50OrOlder` | boolean | `true` \| `false` | `false` | `false`: employer pays first `33` days/yr; `true`: employer pays first `14` days/yr, ZUS pays from day 15. |

### 3.2 Core Statutory Constants (2026 ZUS / Kodeks pracy, S1, S2)
1. **Employee ZUS Deduction on Basis**: **`13.71%`** (`9.76%` pension + `1.50%` disability + `2.45%` sickness) -> factor **`0.8629`**.
2. **Daily Basis**: `(avg12mGrossPln × 0.8629) / 30`.
3. **Replacement Rate**: **`80%`** standard / **`100%`** pregnancy or work/commute accident.
4. **Employer vs ZUS Split**: `33` days (`< 50`) or `14` days (`>= 50`).

### 3.3 Exact Calculation Algorithm
```text
monthlyBasis = round2(avg12mGrossPln * 0.8629)
dailyRatePln = round2((monthlyBasis / 30) * ((rateCategory == 'full_100') ? 1.00 : 0.80))
grossL4PayPln = round2(dailyRatePln * sickDays)
employerCapDays = age50OrOlder ? 14 : 33
employerDays = min(sickDays, employerCapDays)
zusDays = max(0, sickDays - employerCapDays)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Gross PLN 10,000, standard 80%, 10 days, age <50 -> basis 8,629, daily 230.11, 10d = PLN 2,301.10, all employer)**: `avg12mGrossPln=10000, rateCategory=standard_80, sickDays=10, age50OrOlder=false, monthlyBasis=8629, dailyRatePln=230.11, grossL4PayPln=2301.1, employerDays=10, zusDays=0` (S1).
2. **Case 2 (Gross PLN 10,000, 100% pregnancy/accident, 10 days -> daily 287.63, 10d = PLN 2,876.30)**: `avg12mGrossPln=10000, rateCategory=full_100, sickDays=10, dailyRatePln=287.63, grossL4PayPln=2876.3` (S1).
3. **Case 3 (Age <50, 40 sick days -> 33 employer days + 7 ZUS days)**: `sickDays=40, age50OrOlder=false, employerDays=33, zusDays=7` (S1, S2).
4. **Case 4 (Age >=50, 40 sick days -> 14 employer days + 26 ZUS days)**: `sickDays=40, age50OrOlder=true, employerDays=14, zusDays=26` (S1, S2).
5. **Case 5 (Gross PLN 6,000, standard 80%, 30 days -> basis 5,177.40, daily 138.06, 30d = PLN 4,141.80)**: `avg12mGrossPln=6000, rateCategory=standard_80, sickDays=30, monthlyBasis=5177.4, dailyRatePln=138.06, grossL4PayPln=4141.8` (S1).

## 5. Uncertainties & Open Questions
- **Runtime Audit (`MISMATCH`, `MED`)**: `13.71%` ZUS deduction, `80%`/`100%` rates, `33d`/`14d` employer-ZUS split, and Cases 2–5 match, but Case 1 diverges (`PLN 230.10/day` and `2,301.00` total vs LAW-SPEC `PLN 230.11/day` and `2,301.10`) due to two-step rounding `round(base/30)*0.80` vs single-step `round((base/30)*0.80)`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found 13.71% ZUS deduction, 80%/100% rates, 33d/14d split, and Cases 2-5 match, but Case 1 diverges by PLN 0.01/day (230.10 vs 230.11) due to two-step rounding. | S1, S2 |
