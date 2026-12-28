import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFinancialStatementSummary,
  calculateRecurringPeriodExpensesCents,
  centsToRands,
  centsToWholeRands,
  computeNetWorthCents,
  createFinancialLedgerState,
  formatCentsZAR,
  getArrearsEscalationStage,
  isEarnedIncomeCategory,
  randsToCents,
  recordFinancialTransaction,
  settleHouseholdPeriodBills,
} from '../core';

describe('TransactionEngine (integer cents & duplicate prevention)', () => {
  it('converts rands to integer cents without floating point drift', () => {
    assert.equal(randsToCents(100.1 + 200.2), 30030);
    assert.equal(centsToRands(30030), 300.3);
    assert.equal(centsToWholeRands(12345), 123);
  });

  it('handles non-finite values safely during conversion', () => {
    assert.equal(randsToCents(Number.NaN), 0);
    assert.equal(randsToCents(Infinity), 0);
    assert.equal(centsToRands(Number.NaN), 0);
  });

  it('formats South African Rand values accurately', () => {
    assert.equal(formatCentsZAR(150000), 'R1,500');
    assert.equal(formatCentsZAR(150050), 'R1,500.50');
    assert.equal(formatCentsZAR(-500000), '-R5,000');
  });

  it('ACCEPTANCE: 6 months of R10k salary minus 6 months of R5k expenses = R30k left', () => {
    let ledger = createFinancialLedgerState(0);
    const salary = recordFinancialTransaction(ledger, {
      idempotencyKey: 'sal_Y25M6',
      datePeriodKey: 'Y25M6',
      age: 25,
      months: 6,
      characterId: 'p1',
      category: 'salary',
      description: '6-month net salary',
      amountCents: randsToCents(10000 * 6),
      grossAmountCents: randsToCents(12500 * 6),
      source: 'Employer',
      destination: 'Player Wallet',
    });
    assert.equal(salary.applied, true);
    ledger = salary.ledger;

    const exp = calculateRecurringPeriodExpensesCents({
      monthlyRentCents: randsToCents(3000),
      monthlyGroceriesCents: randsToCents(1500),
      monthlyTransportCents: randsToCents(500),
      elapsedMonths: 6,
    });
    assert.equal(exp.periodTotalCents, randsToCents(30000));
    assert.equal(exp.periodRentCents, randsToCents(18000));
    assert.equal(exp.periodGroceriesCents, randsToCents(9000));
    assert.equal(exp.periodTransportCents, randsToCents(3000));

    const bill = recordFinancialTransaction(ledger, {
      idempotencyKey: 'bills_Y25M6',
      datePeriodKey: 'Y25M6',
      age: 25,
      months: 6,
      characterId: 'p1',
      category: 'rent',
      description: '6-month recurring bills',
      amountCents: -exp.periodTotalCents,
      source: 'Player Wallet',
      destination: 'Landlord & Living',
    });
    ledger = bill.ledger;

    assert.equal(ledger.cashCents, randsToCents(30000));
    assert.equal(ledger.lifetimeEarningsCents, randsToCents(60000));
    assert.equal(ledger.totalExpensesCents, randsToCents(30000));
  });

  it('prevents duplicate transaction processing via idempotency key', () => {
    const start = createFinancialLedgerState(0);
    const first = recordFinancialTransaction(start, {
      idempotencyKey: 'sal_dup_1',
      datePeriodKey: 'Y24M0',
      age: 24,
      months: 0,
      characterId: 'p1',
      category: 'salary',
      description: 'Salary payout',
      amountCents: 1000000,
      source: 'Employer',
      destination: 'Wallet',
    });
    const second = recordFinancialTransaction(first.ledger, {
      idempotencyKey: 'sal_dup_1',
      datePeriodKey: 'Y24M0',
      age: 24,
      months: 0,
      characterId: 'p1',
      category: 'salary',
      description: 'Salary payout duplicate',
      amountCents: 1000000,
      source: 'Employer',
      destination: 'Wallet',
    });
    assert.equal(first.applied, true);
    assert.equal(second.applied, false);
    assert.equal(second.duplicate, true);
    assert.equal(second.ledger.cashCents, 1000000);
    assert.equal(second.ledger.lifetimeEarningsCents, 1000000);
  });

  it('loans, bank transfers, and gifts never inflate lifetimeEarningsCents', () => {
    let ledger = createFinancialLedgerState(0);
    const loan = recordFinancialTransaction(ledger, {
      datePeriodKey: 'Y26M0',
      age: 26,
      months: 0,
      characterId: 'p1',
      category: 'loan_disbursement',
      description: 'Personal loan',
      amountCents: 5000000,
      source: 'Bank',
      destination: 'Wallet',
    });
    ledger = loan.ledger;
    const xfer = recordFinancialTransaction(ledger, {
      datePeriodKey: 'Y26M0',
      age: 26,
      months: 0,
      characterId: 'p1',
      category: 'bank_transfer',
      description: 'Savings withdrawal',
      amountCents: 2000000,
      source: 'Savings',
      destination: 'Wallet',
    });
    ledger = xfer.ledger;
    const gift = recordFinancialTransaction(ledger, {
      datePeriodKey: 'Y26M0',
      age: 26,
      months: 0,
      characterId: 'p1',
      category: 'gift',
      description: 'Birthday gift',
      amountCents: 50000,
      source: 'Mom',
      destination: 'Wallet',
    });
    ledger = gift.ledger;

    assert.equal(ledger.cashCents, 7050000);
    assert.equal(ledger.lifetimeEarningsCents, 0);
  });

  it('classifies earned income categories strictly', () => {
    assert.equal(isEarnedIncomeCategory('salary'), true);
    assert.equal(isEarnedIncomeCategory('music_royalties'), true);
    assert.equal(isEarnedIncomeCategory('business_revenue'), true);
    assert.equal(isEarnedIncomeCategory('sponsorships'), true);
    assert.equal(isEarnedIncomeCategory('loan_disbursement'), false);
    assert.equal(isEarnedIncomeCategory('bank_transfer'), false);
    assert.equal(isEarnedIncomeCategory('inheritance'), false);
    assert.equal(isEarnedIncomeCategory('gambling'), false);
  });

  it('rejects non-finite transaction amounts cleanly', () => {
    const start = createFinancialLedgerState(10000);
    const res = recordFinancialTransaction(start, {
      datePeriodKey: 'Y20M0',
      age: 20,
      months: 0,
      characterId: 'p1',
      category: 'salary',
      description: 'Broken amount',
      amountCents: Number.NaN,
      source: 'Employer',
      destination: 'Wallet',
    });
    assert.equal(res.applied, false);
    assert.equal(res.ledger.cashCents, 10000);
  });

  it('preserves negative cash balance when overdraft allowed (default)', () => {
    const start = createFinancialLedgerState(100000);
    const res = recordFinancialTransaction(start, {
      datePeriodKey: 'Y22M6',
      age: 22,
      months: 6,
      characterId: 'p1',
      category: 'fine',
      description: 'Court fine',
      amountCents: -250000,
      source: 'Wallet',
      destination: 'Court',
    });
    assert.equal(res.applied, true);
    assert.equal(res.ledger.cashCents, -150000);
  });

  it('blocks overdraft when allowNegative is false', () => {
    const start = createFinancialLedgerState(100000);
    const res = recordFinancialTransaction(start, {
      datePeriodKey: 'Y22M6',
      age: 22,
      months: 6,
      characterId: 'p1',
      category: 'asset_purchase',
      description: 'Car',
      amountCents: -250000,
      source: 'Wallet',
      destination: 'Dealer',
      allowNegative: false,
    });
    assert.equal(res.applied, false);
    assert.equal(res.ledger.cashCents, 100000);
  });

  it('computes net worth accurately as assets minus liabilities', () => {
    const nw = computeNetWorthCents({
      cashCents: -500000, // -R5k overdraft liability
      bankBalancesCents: 2000000,
      investmentsCents: 3000000,
      propertyEquityCents: 50000000,
      businessEquityCents: 10000000,
      vehiclesValueCents: 8000000,
      totalDebtCents: 12000000,
      outstandingArrearsCents: 1000000,
    });
    assert.equal(nw.totalAssetsCents, 73000000);
    assert.equal(nw.totalLiabilitiesCents, 13500000);
    assert.equal(nw.netWorthCents, 59500000);
  });

  it('builds interactive financial statement summary filtered by period', () => {
    let ledger = createFinancialLedgerState(0);
    ledger = recordFinancialTransaction(ledger, {
      datePeriodKey: 'Y25M0',
      age: 25,
      months: 0,
      characterId: 'p1',
      category: 'salary',
      description: 'Pay 1',
      amountCents: 5000000,
      source: 'Job',
      destination: 'Wallet',
    }).ledger;
    ledger = recordFinancialTransaction(ledger, {
      datePeriodKey: 'Y25M0',
      age: 25,
      months: 0,
      characterId: 'p1',
      category: 'groceries',
      description: 'Food',
      amountCents: -1000000,
      source: 'Wallet',
      destination: 'Store',
    }).ledger;
    ledger = recordFinancialTransaction(ledger, {
      datePeriodKey: 'Y25M6',
      age: 25,
      months: 6,
      characterId: 'p1',
      category: 'salary',
      description: 'Pay 2',
      amountCents: 5000000,
      source: 'Job',
      destination: 'Wallet',
    }).ledger;

    const s1 = buildFinancialStatementSummary(ledger.transactions, 'Y25M0');
    assert.equal(s1.transactionCount, 2);
    assert.equal(s1.totalInflowCents, 5000000);
    assert.equal(s1.totalOutflowCents, 1000000);
    assert.equal(s1.netFlowCents, 4000000);
    assert.equal(s1.byCategoryCents.groceries, -1000000);
  });

  it('REGRESSION: generates unique transaction IDs past the 500-item ledger cap', () => {
    let ledger = createFinancialLedgerState(0);
    const ids = new Set<string>();
    for (let i = 0; i < 520; i++) {
      const res = recordFinancialTransaction(ledger, {
        datePeriodKey: 'Y25M0',
        age: 25,
        months: 0,
        characterId: 'p1',
        category: 'salary',
        description: 'Pay',
        amountCents: 100,
        source: 'Job',
        destination: 'Wallet',
      });
      assert.equal(ids.has(res.transaction!.id), false, `Duplicate txId: ${res.transaction!.id}`);
      ids.add(res.transaction!.id);
      ledger = res.ledger;
    }
    assert.equal(ids.size, 520);
  });
});

describe('HouseholdBillingEngine (partner cap, arrears & negative balance)', () => {
  it('ACCEPTANCE: R50k bills, player R0, partner R10k -> max paid R10k, arrears R40k', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(50000),
      splitMode: 'equal',
      playerAvailableCashCents: 0,
      playerPeriodIncomeCents: 0,
      partnerAvailableFundsCents: randsToCents(10000),
      partnerPeriodIncomeCents: randsToCents(10000),
      partnerCohabiting: true,
      existingArrearsCents: 0,
    });
    assert.equal(res.partnerActualPaidCents, randsToCents(10000));
    assert.equal(res.partnerRemainingFundsCents, 0);
    assert.equal(res.playerActualPaidCents, 0);
    assert.equal(res.unpaidShortfallCents, randsToCents(40000));
    assert.equal(res.totalArrearsAfterCents, randsToCents(40000));
    // Strict conservation of money:
    assert.equal(
      res.partnerActualPaidCents + res.playerActualPaidCents + res.unpaidShortfallCents,
      randsToCents(50000)
    );
  });

  it('never resets a pre-existing negative cash balance to zero', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(20000),
      splitMode: 'single_income',
      playerAvailableCashCents: randsToCents(-5000),
      playerPeriodIncomeCents: 0,
      partnerAvailableFundsCents: 0,
      partnerPeriodIncomeCents: 0,
      partnerCohabiting: false,
      existingArrearsCents: 0,
      allowPlayerNegativeCash: false,
    });
    assert.equal(res.playerNewCashCents, randsToCents(-5000));
    assert.equal(res.totalArrearsAfterCents, randsToCents(20000));
  });

  it('supports equal split when both parties have sufficient funds', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(30000),
      splitMode: 'equal',
      playerAvailableCashCents: randsToCents(40000),
      playerPeriodIncomeCents: randsToCents(40000),
      partnerAvailableFundsCents: randsToCents(40000),
      partnerPeriodIncomeCents: randsToCents(40000),
      partnerCohabiting: true,
      existingArrearsCents: 0,
    });
    assert.equal(res.partnerActualPaidCents, randsToCents(15000));
    assert.equal(res.playerActualPaidCents, randsToCents(15000));
    assert.equal(res.playerNewCashCents, randsToCents(25000));
    assert.equal(res.partnerRemainingFundsCents, randsToCents(25000));
    assert.equal(res.unpaidShortfallCents, 0);
    assert.equal(res.arrearsStage, 'current');
  });

  it('supports income-proportional split accurately', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(40000),
      splitMode: 'income_proportional',
      playerAvailableCashCents: randsToCents(100000),
      playerPeriodIncomeCents: randsToCents(60000),
      partnerAvailableFundsCents: randsToCents(100000),
      partnerPeriodIncomeCents: randsToCents(20000), // 25% of combined income
      partnerCohabiting: true,
      existingArrearsCents: 0,
    });
    assert.equal(res.partnerActualPaidCents, randsToCents(10000));
    assert.equal(res.playerActualPaidCents, randsToCents(30000));
  });

  it('supports custom percentage split accurately', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(10000),
      splitMode: 'custom',
      customPlayerSharePct: 70,
      playerAvailableCashCents: randsToCents(10000),
      playerPeriodIncomeCents: randsToCents(10000),
      partnerAvailableFundsCents: randsToCents(10000),
      partnerPeriodIncomeCents: randsToCents(10000),
      partnerCohabiting: true,
      existingArrearsCents: 0,
    });
    assert.equal(res.partnerActualPaidCents, randsToCents(3000));
    assert.equal(res.playerActualPaidCents, randsToCents(7000));
  });

  it('escalates arrears gradually across realistic stages', () => {
    assert.equal(getArrearsEscalationStage(0, 500000), 'current');
    assert.equal(getArrearsEscalationStage(200000, 500000), 'reminder');
    assert.equal(getArrearsEscalationStage(700000, 500000), 'payment_arrangement');
    assert.equal(getArrearsEscalationStage(1500000, 500000), 'service_warning');
    assert.equal(getArrearsEscalationStage(2500000, 500000), 'eviction_or_repo_risk');
  });

  it('never bills a non-cohabiting partner', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(12000),
      splitMode: 'equal',
      playerAvailableCashCents: randsToCents(20000),
      playerPeriodIncomeCents: randsToCents(20000),
      partnerAvailableFundsCents: randsToCents(50000),
      partnerPeriodIncomeCents: randsToCents(50000),
      partnerCohabiting: false,
      existingArrearsCents: 0,
    });
    assert.equal(res.partnerActualPaidCents, 0);
    assert.equal(res.playerActualPaidCents, randsToCents(12000));
  });

  it('REGRESSION: allowPlayerNegativeCash maintains conservation of money and avoids eviction stress on current stage', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(50000),
      splitMode: 'equal',
      playerAvailableCashCents: randsToCents(10000),
      playerPeriodIncomeCents: 0,
      partnerAvailableFundsCents: randsToCents(20000),
      partnerPeriodIncomeCents: 0,
      partnerCohabiting: true,
      existingArrearsCents: 0,
      allowPlayerNegativeCash: true,
    });
    assert.equal(res.partnerActualPaidCents, randsToCents(20000));
    assert.equal(res.playerActualPaidCents, randsToCents(30000));
    assert.equal(res.playerNewCashCents, randsToCents(-20000));
    assert.equal(res.unpaidShortfallCents, 0);
    assert.equal(res.arrearsStage, 'current');
    assert.equal(res.stressDelta, 4);
    assert.equal(
      res.partnerActualPaidCents + res.playerActualPaidCents + res.unpaidShortfallCents,
      randsToCents(50000)
    );
  });
});
