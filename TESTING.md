# Automated Testing

MzaLife uses Node's built-in `node:test` runner via `tsx` (zero extra paid or heavy dependencies).

```powershell
npm run test
npm run test:watch
npm run test:coverage
```

## Suites
- `src/tests/core-clock-and-rng.test.ts` — Seeded PRNG determinism, unified integer-month clock, acceptance test (`25yo + newborn + 12 adult turns => 31yo + 6yo child`), pregnancy, partial countdowns, 100-year sync.
- `src/tests/core-finance-and-billing.test.ts` — Integer cents, exact `R60k - R30k = R30k` reconciliation, duplicate prevention, earned vs non-earned income, net worth, partner cap (`R50k bills / R0 player / R10k partner => R10k paid / R40k arrears`), negative cash preservation, arrears escalation.
- `src/tests/core-safety-and-save.test.ts` — Family/minor relationship eligibility guards, `StateValidator`, `SaveManager` multi-slot CRUD, checksums, corruption recovery, stale-revision protection, export/import, non-destructive legacy migration.
- `src/tests/simulation-integration.test.ts` — Live `ageUpLife` regressions, `processFamilyLifeTurn` child aging, 6-month living bills, `lifetimeEarningsCents`, prison duration text, devices/workplace/UIF/GEPF/SARS ITR12, academic compatibility, bursaries (incl. KTB), SRC, music royalties, blackjack deck, and 100-year simulation stability.
- `src/tests/domain-matrix.test.ts` — Parameterized matrices across ages 0–115, salaries, household split modes, negative balances, academic pairs, pregnancy/prison partials, net worth, and multi-seed 50-year runs.
