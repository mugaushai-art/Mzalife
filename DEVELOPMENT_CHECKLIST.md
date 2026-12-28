# MzaLife — Persistent Development Checklist

Status Legend: `[x]` Completed & verified · `[~]` Partially implemented / existing module · `[ ]` Planned next phase

## P0 — Foundation, Data Integrity & Critical Bug Fixes (COMPLETED)
- [x] Repository audit verified against live source (`src/App.tsx`, `src/game/mylife.ts`, `src/game/familyEngine.ts`, `src/game/copsAndPrison.ts`, `package.json`).
- [x] `src/core/RandomEngine.ts` — Seeded deterministic PRNG (Mulberry32).
- [x] `src/core/SimulationClock.ts` — Unified integer-month clock (0–11: +12 mo, 12+: +6 mo, custom/partial durations).
- [x] `src/core/TransactionEngine.ts` — Integer-cents ledger, idempotency keys, exact period expense calculation, accurate `lifetimeEarningsCents` (excludes loans/transfers/gifts), net worth calculator.
- [x] `src/core/HouseholdBillingEngine.ts` — Single authoritative household billing engine, strict partner contribution caps, gradual arrears escalation, negative cash preservation.
- [x] `src/core/RelationshipEligibility.ts` — Engine-level guards blocking family romance/intimacy and restricting intimate/marriage actions to consenting adults (18+).
- [x] `src/core/StateValidator.ts` — Central NaN/Infinity, duplicate ID/ownership, age, and family sanity validator.
- [x] `src/core/SaveManager.ts` — Multi-slot offline-first save manager with IndexedDB mirror, 3 rotating backups per slot, FNV-1a checksums, corruption recovery, revision sequencing, export/import, and non-destructive legacy import.
- [x] Wired `SimulationClock`, `HouseholdBillingEngine`, and `TransactionEngine` into `src/game/mylife.ts` and `src/game/familyEngine.ts`.
- [x] Fixed 6-month salary vs 1-month recurring living expenses bug (now multiplies monthly rent/groceries/transport by `periodMonths`).
- [x] Fixed duplicate household billing between `mylife.ts` and `familyEngine.ts`.
- [x] Fixed child aging slower than parent (children now advance by exact `periodMonths`, not hardcoded `5`).
- [x] Fixed negative cash balance reset to zero in household & maintenance settlement.
- [x] Fixed hardcoded `"Served 5 months"` prison messages in `ageUpLife` and `servePrisonFiveMonths`.
- [x] Fixed `moneyEarned` inflating on loans/withdrawals/internal transfers in `src/App.tsx`.
- [x] Wired `SaveManager` + `visibilitychange` background save flush in `src/App.tsx` without altering UI.

## P1 — Architecture, Testing & Metadata (COMPLETED)
- [x] Updated `package.json` (`mzansi-life`, v`1.0.0`, `test`, `test:watch`, `test:coverage`, `typecheck`, `lint`, `build`).
- [x] Automated regression test suite (`src/tests/*.test.ts`) covering 150+ deterministic & integration tests.
- [x] GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- [x] Documentation (`README.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `SAVE_MIGRATION.md`, `TESTING.md`, `KNOWN_ISSUES.md`, `DEVELOPMENT_ROADMAP.md`, `ECONOMY.md`, `GAME_SYSTEMS.md`, `PERFORMANCE.md`).

## P1–P3 — Ongoing Incremental Phases (BACKLOG)
- [~] Incremental modular extraction of `src/App.tsx` (~7.8k lines) and `src/game/mylife.ts` (~19.2k lines) into `src/systems/*` and `src/screens/*`.
- [~] Deep provincial/municipal economic simulation expansion beyond existing `worldState`.
- [~] Persistent NPC autonomous life & memory graph expansion across all non-partner contacts.
- [ ] Expand relationship contextual interaction library to 1,500+ unique entries.
- [ ] Full Grade 10 subject selection & APS institution configurator.
- [ ] Government tender 13-stage lifecycle with cost overruns & delayed payments.
- [ ] Expand achievement catalogue from current set to 250+ achievements.
- [ ] Expand South African naming database to 1,000+ first names & 1,000+ surnames.
- [ ] Full virtualized list & bundle code-splitting pass for low-memory Android devices.
