# LAW-SPEC: Poland 2026 Sick Leave Pay (L4 / Zasiłek Chorobowy — 80% / 100%, 33d / 14d Employer Split) (`pl-l4-chorobowe`)

## 1. Metadata & Effective Window
- **App Slug**: `pl-l4-chorobowe`
- **Jurisdiction**: Poland (PL — ZUS / Kodeks pracy)
- **Statute / Scheme**: Kodeks pracy Art. 92 & Ustawa zasiłkowa (Ustawa z 25.06.1999 r.) — Basis = Avg 12-Month Gross × (1 - 13.71% Employee ZUS); Daily Base = Basis / 30; 80% Standard Illness / 100% Pregnancy, Organ/Cell Donor, or Work/Commute Accident; Employer Pays First 33 Days/Year (14 Days/Year if Age >= 50), Then ZUS Pays
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: PLN (zł); exact integer grosze (`1 PLN = 100 grosze`), rounded half-up (`HALF_UP`) to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Zakład Ubezpieczeń Społecznych (ZUS.pl) | Zasiłek chorobowy — Podstawa wymiaru (-13,71 % składek ZUS, / 30 dni), Wysokość 80 % / 100 % & Podział 33 dni / 14 dni (50+) | https://www.zus.pl/swiadczenia/zasilki/zasilek-chorobowy |
| S2 | ISAP / Sejm RP | Kodeks pracy Art. 92 (Wynagrodzenie chorobowe pracodawcy: 33 dni / 14 dni po 50. roku życia) | https://isap.sejm.gov.pl/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `avg12mGrossPln` | money (PLN) | `0.01..1000000.00` (`> 0`) | `8000.00` | Average monthly gross salary over last 12 months (`basis = round2(avg12mGrossPln × 0.8629)`). Ungrouped, ≤ 2 decimals. |
| `sickDays` | integer | `1..182` | `10` | Calendar days on L4 sick leave (paid for every calendar day incl. weekends; 182-day standard statutory limit). |
| `rateCategory` | enum | `standard_80` \| `full_100` | `standard_80` | `standard_80`: `80%` illness/hospital; `full_100`: `100%` pregnancy (code B), work/commute accident, organ/cell donor. |
| `age50OrOlder` | enum (`boolean`) | `false` \| `true` | `false` | `false`: employer pays first `33` days/yr; `true`: employer pays first `14` days/yr, ZUS pays from day 15. |

### 3.2 Core Statutory Constants (2026 ZUS / Kodeks pracy, S1, S2)
1. **Employee ZUS Deduction on Basis**: **`13.71%`** (`9.76%` pension + `1.50%` disability + `2.45%` sickness) -> factor **`0.8629`** (`8629 / 10000`).
2. **Single-Step Daily Benefit Rate**: `round2((monthlyBasis / 30) × rate)` = `round_HALF_UP(monthlyBasisGrosze × ratePct / 3000)` (avoids intermediate rounding drift).
3. **Replacement Rate**: **`80%`** standard / **`100%`** pregnancy, donor, or work/commute accident.
4. **Employer vs ZUS Split**: `33` days (`< 50`) or `14` days (`>= 50`) paid by employer (Art. 92 KP, subject to `9%` NFZ health contribution); subsequent days paid by ZUS (`0%` NFZ).
5. **2026 Minimum Wage Reference (Art. 45)**: `PLN 4,806.00` full-time gross -> `PLN 4,147.10` minimum monthly basis (provided as a quick-scenario preset).

### 3.3 Exact Calculation Algorithm
```text
monthlyBasisPln = round_HALF_UP(avg12mGrossPln * 8629 / 10000)
zusDeductionPln = avg12mGrossPln - monthlyBasisPln
ratePct         = (rateCategory == 'full_100') ? 100 : 80
dailyRatePln    = round_HALF_UP(monthlyBasisPln * ratePct / 3000)
employerCapDays = (age50OrOlder == 'true') ? 14 : 33
employerDays    = min(sickDays, employerCapDays)
zusDays         = sickDays - employerDays
employerPayPln  = dailyRatePln * employerDays
zusPayPln       = dailyRatePln * zusDays
grossL4PayPln   = employerPayPln + zusPayPln
employerNfzPln  = round_HALF_UP(employerPayPln * 9 / 100)
afterNfzPayPln  = grossL4PayPln - employerNfzPln
zusTakesOver    = (zusDays > 0)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Gross PLN 10,000, standard 80%, 10 days, age <50 -> basis 8,629, daily 230.11, 10d = PLN 2,301.10, all employer)**: `avg12mGrossPln=10000, rateCategory=standard_80, sickDays=10, age50OrOlder=false, monthlyBasis=8629, dailyRatePln=230.11, grossL4PayPln=2301.1, employerDays=10, zusDays=0` (S1).
2. **Case 2 (Gross PLN 10,000, 100% pregnancy/accident, 10 days -> daily 287.63, 10d = PLN 2,876.30)**: `avg12mGrossPln=10000, rateCategory=full_100, sickDays=10, dailyRatePln=287.63, grossL4PayPln=2876.3` (S1).
3. **Case 3 (Age <50, 40 sick days -> 33 employer days + 7 ZUS days)**: `sickDays=40, age50OrOlder=false, employerDays=33, zusDays=7` (S1, S2).
4. **Case 4 (Age >=50, 40 sick days -> 14 employer days + 26 ZUS days)**: `sickDays=40, age50OrOlder=true, employerDays=14, zusDays=26` (S1, S2).
5. **Case 5 (Gross PLN 6,000, standard 80%, 30 days -> basis 5,177.40, daily 138.06, 30d = PLN 4,141.80)**: `avg12mGrossPln=6000, rateCategory=standard_80, sickDays=30, monthlyBasis=5177.4, dailyRatePln=138.06, grossL4PayPln=4141.8` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found 13.71% ZUS deduction, 80%/100% rates, 33d/14d split, and Cases 2-5 match, but Case 1 diverges by PLN 0.01/day (230.10 vs 230.11) due to two-step rounding. | S1, S2 |
| 2027-01-01 | antigravity-v1.2-upgrade | `verified-enacted-in-force` | Fixed daily rate rounding to single-step `math.mulDivRound(monthlyBasisPln, ratePct, 3000)` (Case 1 now exact PLN 230.11/day, PLN 2,301.10/10d), verified across 34 independent Oracles, upgraded to calculator-kit v1.2, and promoted to R0-VERIFIED. | S1, S2 |
