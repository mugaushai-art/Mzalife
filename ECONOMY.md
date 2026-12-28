# Economy, Billing & Payroll

- **Internal Unit**: Integer cents (`randsToCents` / `centsToRands`) inside `src/core/TransactionEngine.ts` and `src/core/HouseholdBillingEngine.ts`.
- **Period Expenses**: Monthly recurring costs (`rent`, `groceries`, `transport`, `utilities`) are multiplied by exact `elapsedMonths` (`periodMonths`) so 6 months of salary always balances against 6 months of recurring expenses.
- **No Double-Billing**: `mylife.ts` checks `familyTurnResult.householdBilled` before applying solo living expenses.
- **Partner Contribution Caps**: Partners earn into their independent `savingsCents` balance and can never contribute more than their actual available funds.
- **Negative Cash Preservation**: Household and maintenance settlement never resets a pre-existing negative balance to `0`.
- **SA Payroll (Reference Rules)**:
  - **PAYE**: Progressive tax via `src/game/taxesAndPolitics.ts`.
  - **UIF**: 1% employee + 1% employer, capped at R177.12/month.
  - **GEPF**: 7.5% employee + 13% employer for qualifying public-sector roles.
  - **SARS ITR12**: Annual filing via Workplace Portal with retirement deduction cap (27.5% / R350,000/yr).
- **Disclaimer**: Simulated economic indicators and rates are fictionalized approximations for gameplay, not official financial or tax advice.
