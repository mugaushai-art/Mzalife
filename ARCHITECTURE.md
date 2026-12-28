# Architecture Overview

## Core Layer (`src/core/`)
Pure, zero-dependency, strictly typed modules designed for deterministic testing and incremental extraction from `src/game/mylife.ts` and `src/App.tsx`:

- `RandomEngine.ts` — Seeded Mulberry32 PRNG for reproducible tests and simulation scenarios.
- `SimulationClock.ts` — Canonical integer-month clock (`0–11` -> `+12 mo`, `12+` -> `+6 mo`, custom/partial periods, canonical `TURN_PROCESSING_ORDER`).
- `TransactionEngine.ts` — Integer-cents financial accounting, idempotent transaction keys, recurring period expenses, net worth (`assets - liabilities`), and strict earned-income classification.
- `HouseholdBillingEngine.ts` — Authoritative household settlement enforcing strict conservation of money (`partnerPaid + playerPaid + unpaidShortfall === totalDue`), partner balance caps, negative balance preservation, and gradual arrears escalation.
- `RelationshipEligibility.ts` — Engine-level relationship safety checks blocking family romance/intimacy and enforcing consenting adult rules (18+).
- `StateValidator.ts` — Runtime and test validator catching `NaN`/`Infinity`, duplicate IDs/ownership, and impossible ages.
- `SaveManager.ts` — Offline-first persistence with FNV-1a checksums, 3 rotating backups per slot, revision sequencing, export/import, legacy non-destructive migration, and IndexedDB mirroring.

## Existing Feature Modules (`src/game/`)
Retained and preserved without removing existing working features, including family life, banking, education, qualifications, bursaries (incl. KTB), SRC, workplace payroll/UIF/GEPF/SARS, devices (iOS/Android/macOS/Windows), business systems, crime/prison, politics, travel, music, and soccer.
