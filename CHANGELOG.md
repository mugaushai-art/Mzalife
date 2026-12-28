# Changelog

## [1.0.0] - 2026-12-24
### Added
- `src/core/RandomEngine.ts` — Seeded deterministic PRNG (Mulberry32).
- `src/core/SimulationClock.ts` — Unified integer-month simulation clock (0–11: +12 mo, 12+: +6 mo).
- `src/core/TransactionEngine.ts` — Integer-cents ledger, idempotency keys, period expense calculator, net worth computation, accurate lifetime earnings classification.
- `src/core/HouseholdBillingEngine.ts` — Single authoritative household billing engine with partner balance caps, gradual arrears escalation, and negative cash preservation.
- `src/core/RelationshipEligibility.ts` — Engine-level relationship eligibility and consenting-adult (18+) safety guards.
- `src/core/StateValidator.ts` — Central state integrity validator (`NaN`/`Infinity`, duplicate IDs, age/child checks).
- `src/core/SaveManager.ts` — Multi-slot offline-first save manager with IndexedDB mirror, 3 rotating backups per slot, FNV-1a checksums, revision sequencing, export/import, and recovery history.
- Automated regression test suite (`src/tests/*.test.ts`) with `npm run test`, `test:watch`, `test:coverage`, and `typecheck`.
- GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Repository documentation suite & `DEVELOPMENT_CHECKLIST.md`.

### Fixed
- **6-month salary vs 1-month living expenses**: `ageUpLife` now multiplies monthly rent, groceries, and transport by `periodMonths`.
- **Duplicate household billing**: `mylife.ts` skips individual rent/groceries/transport when `familyEngine.processFamilyLifeTurn` already billed the household for the current period.
- **Child aging drift**: `processFamilyLifeTurn` now advances children and relationship durations by exact `periodMonths` instead of hardcoded `5`.
- **Partner contribution cap**: Partners can no longer contribute more than their actual available funds (`savingsCents` + earned income).
- **Negative cash balance reset**: Pre-existing negative cash balances are preserved instead of clamped to `0` during household and maintenance billing.
- **Hardcoded prison duration text**: Replaced `"Served 5 months"` messages with actual elapsed `periodMonths`.
- **Lifetime earnings inflation**: `moneyEarned` now reads `lifetimeEarningsCents` (real earned income only), never bank loans, withdrawals, or internal transfers.
- **Save corruption protection**: `App.tsx` now saves with checksums, rotating backups, and `visibilitychange` background flushes, recovering from backups instead of overwriting corrupted saves.
