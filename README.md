# PL Sick Leave L4 Pay Calc (`pl-l4-chorobowe`)

An offline-first Polish sick leave (**L4 / ZUS**) pay calculator for iPhone, iPad, Android, and desktop browsers (**Poland-specific · `PL`**).

- **12-month average gross base (`−13.71%` ZUS)**: Computes *podstawa wymiaru* in exact integer grosze (deducting 9.76% pension + 1.50% disability + 2.45% sickness contributions), with optional 12-month individual salary breakdown and statutory Art. 45 minimum base floor (2025: 4,666 PLN / 2026: 4,806 PLN).
- **80% standard vs 100% pregnancy / accident**: Applies ZUS multi-step grosze rounding (`1/30` daily rate rounded to 1 gr, then `80%` or `100%` rounded to 1 gr).
- **33-day / 14-day Employer vs ZUS split**: Splits calendar sick-leave days between employer pay (*wynagrodzenie chorobowe*, Art. 92 KP: first 33 days/year or 14 days if age ≥ 50, minus prior used days) and ZUS sickness benefit (*zasiłek chorobowy*), noting 9% NFZ health contribution on employer pay vs 0% NFZ on ZUS benefit.
- **UTC date range & A4 statement**: Counts inclusive calendar days via `Date.UTC()` immune to DST shifts and prints a clean A4 statement from any tab (`@media print`).

> **Disclaimer**: Reference calculation only under 2025–2026 Polish rules (ZUS / Kodeks pracy Art. 92 KP). Not formal legal, payroll, or tax advice.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file HTML copy.

Languages currently supported in Beta: Polish (`pl`) and English (`en`), with automatic fallback to English for unsupported browser primary languages.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
