# MzansiLife v0.7 — Living Nation Update Documentation

## Overview
MzansiLife v0.7 integrates a deterministic, persistent **Living South African Nation** engine (`src/world/`) with 10 major gameplay expansions while preserving existing player saves (`mylife_sim_state_v1`), the Midnight Edition aesthetic, procedural Web Audio feedback (`soundFX`), and the 1,640-action Living Society v0.9 engine.

---

## Architecture & Core Rules

### 1. Single-Pass World Modifier Rule (`src/world/gameplayIntegration.ts`)
- `computeWorldModifiers(worldState)` translates macroeconomic, provincial, grid, and policy conditions into bounded multipliers (`jobSalaryMultiplier`, `groceryCostMultiplier`, `interestRateDelta`, `crimeRiskMultiplier`, `healthDrainMultiplier`, etc.) in a **single pass**.
- Modifiers are applied once inside action calculations and periodic aging (`ageUpLife`), preventing compounding feedback loops.

### 2. Single-Tick Aging (`+6` Months Post-20)
- Ages `0–19` (non-college) advance by `+1 year` (`12 months`).
- College students and adults `20+` advance by **`+6 months`** (`months: 0 → 6 → age + 1, months: 0`).
- `advanceWorldStateOnce(worldState, { monthsAdvanced })` executes exactly once per Age-Up step, updating:
  - National macro cycle (`Expansion`, `Boom`, `Slowdown`, `Recovery`, `Recession`), inflation, SARB repo/prime rates, and USD/ZAR exchange rate.
  - All 9 provinces (`PROVINCE_LOCATIONS`) and 16 national industries.
  - Fictional **Mzansi News** feed across 12 categories.

### 3. Qualifications & Careers (`src/game/qualificationsCatalog.ts`, `src/game/coursesAndJobs.ts`)
- **100 Interconnected Qualifications**: `20` Higher Certificates, `20` Diplomas, `20` Bachelor's Degrees, `15` Honours Degrees, `10` Master's Degrees, and `15` PhDs.
- `checkQualificationEligibility()` enforces strict vertical NQF progression and academic discipline affinity (for example, a Diploma cannot jump directly to a Master's, and Policing Honours cannot unlock a Finance PhD).
- **139 Careers (`SA_JOBS`)**: Includes a **Politics** track (`Ward Councillor`, `Executive Mayor`, `Cabinet Minister`, `President of the Republic`) alongside Technology, Trades, Healthcare, Public Service, Business, Education, Transport, Sport, Agriculture, Hospitality, Community, Entertainment, Music, and Criminal roles, gated by `requiredQualIds` and clean-record checks.

### 4. Multi-Bank System (`src/game/bankingSystem.ts`)
- **7 South African Banks**: Capitec, FNB, Standard Bank, Absa, Nedbank, TymeBank, Discovery Bank.
- **5 Income/Liquidity Account Tiers**: Mzansi Easy, Everyday/Aspire, Gold, Premier, and Private Wealth Black Card.
- Supports custom R-amount Deposits, Withdrawals, Inter-bank EFTs, SARB-linked loans, and automated ledger receipts.

### 5. Live Markets (`src/game/liveInvestments.ts`)
- **240 Instruments** across 6 categories (`40` each): `Property`, `Stocks`, `Options`, `Towns`, `Crypto`, `Forex`.
- Real-time 5-second price ticks (`tickLiveMarkets`) linked to `WorldState` macro indicators, interactive SVG charts, custom Buy/Sell orders, and live portfolio P&L.

### 6. Politics, Elections & SARS Taxes (`src/game/taxesAndPolitics.ts`)
- Nonpartisan IEC voting across fictional SA political parties (`FICTIONAL_SA_PARTIES`).
- Run for municipal/provincial/national office (`POLITICAL_OFFICE_TRACK`) and enact national policy reforms (`enactPoliticalPolicy`) adjusting PAYE, Corporate Tax, and VAT.
- `ageUpLife` computes progressive SARS-inspired PAYE income tax (`calculatePayeForPeriod`) and business corporate tax (`calculateBusinessTax`), storing an itemized `TaxReceipt` (`lastTaxReceipt`) and cumulative `totalTaxesPaid`.
- 15% VAT (`calculateVatBreakdown`) is itemized across clothing and grocery purchases.

### 7. Expanded SA Retail, Street Life & Social Media
- **Shopping (`src/game/saShoppingCatalog.ts`)**: `50` Vehicles (brand, model, year, colour, mileage km), `50` Homes across all 9 provinces, `50` Normal + `50` Luxury clothing items, and `6` SA Grocery chains (`Shoprite`, `Checkers (Sixty60)`, `Pick n Pay`, `Woolworths Food`, `Boxer`, `SPAR / Tops`).
- **Street World (`src/game/streetWorld.ts`)**: Expanded to `7` substances (`weed`, `lean`, `mandrax`, `tik`, `nyaope`, `pills`, `coke`).
- **Social Apps (`src/game/socialApps.ts`)**: Unlocked Instagram, Facebook, and WhatsApp DM Hub (including "Invite Over" across Family & Friends, Schoolmates, Teachers, Boss, Co-workers, and Sports Mates) alongside TikTok.
- **Direct Work & Sports Interactions**: Interactive Boss, Co-workers, and Sports Teammates (`interactWithBoss`, `interactWithCoworker`, `interactWithSportsMate`).

---

## Save Migration (`v0.6 → v0.7`)
- `migrateSavedState` in `src/App.tsx` and `migrateWorldStateFromV06ToV07` in `src/world/persistence.ts` automatically backfill `worldState`, 7-key `drugStash`, `bankAccounts`, `bankTransactions`, `bankLoans`, `livePortfolio`, `completedQualifications`, `ownedClothing`, `pantrySupplies`, `socialApps`, `sportsMates`, `politicalOffice`, `totalTaxesPaid`, and `lastTaxReceipt` without resetting or losing existing character saves.
