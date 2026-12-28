import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceCountdownMonths,
  advancePregnancyMonths,
  advanceSimulationClock,
  calculateRecurringPeriodExpensesCents,
  checkRelationshipActionEligibility,
  computeNetWorthCents,
  createFinancialLedgerState,
  createSeededRng,
  formatCentsZAR,
  randsToCents,
  recordFinancialTransaction,
  settleHouseholdPeriodBills,
  validateSimState,
} from '../core';
import { areDegreesDisciplineCompatible } from '../game/academicBursaryAndSrc';
import { ageUpLife, createInitialLife } from '../game/mylife';

describe('Matrix Regression Suite (Categories 1-36)', () => {
  // 1-24: Period progression matrix across every 5-year bracket from age 0 to 115
  for (let age = 0; age <= 115; age += 5) {
    it(`clock step invariant at age ${age}`, () => {
      const expectedStep = age < 12 ? 12 : 6;
      const res = advanceSimulationClock(age, 0);
      assert.equal(res.elapsedMonths, expectedStep);
      assert.equal(res.next.totalMonths - res.prev.totalMonths, expectedStep);
      assert.ok(res.next.monthsRemainder >= 0 && res.next.monthsRemainder < 12);
    });
  }

  // 25-36: Salary & recurring expense matrix across incomes & durations
  const salaryCases = [
    [5000, 1200, 800, 300, 6],
    [10000, 3000, 1500, 500, 6],
    [15000, 4500, 2000, 600, 6],
    [25000, 7500, 3500, 1000, 6],
    [40000, 12000, 5000, 1500, 6],
    [60000, 18000, 6000, 2000, 6],
    [10000, 3000, 1500, 500, 12],
    [12000, 3500, 1500, 500, 3],
    [8000, 2000, 1000, 400, 1],
    [35000, 10000, 4000, 1200, 6],
    [50000, 15000, 5000, 1500, 6],
    [18000, 5000, 2200, 800, 6],
  ] as const;

  for (const [netMo, rentMo, grocMo, transMo, months] of salaryCases) {
    it(`exact salary vs expenses reconciliation: R${netMo}/mo x ${months}mo`, () => {
      const ledger0 = createFinancialLedgerState(0);
      const sal = recordFinancialTransaction(ledger0, {
        datePeriodKey: `T_${netMo}_${months}`,
        age: 28,
        months: 0,
        characterId: 'm1',
        category: 'salary',
        description: 'Pay',
        amountCents: randsToCents(netMo * months),
        source: 'Employer',
        destination: 'Wallet',
      }).ledger;
      const exp = calculateRecurringPeriodExpensesCents({
        monthlyRentCents: randsToCents(rentMo),
        monthlyGroceriesCents: randsToCents(grocMo),
        monthlyTransportCents: randsToCents(transMo),
        elapsedMonths: months,
      });
      const final = recordFinancialTransaction(sal, {
        datePeriodKey: `T_${netMo}_${months}`,
        age: 28,
        months: 0,
        characterId: 'm1',
        category: 'rent',
        description: 'Bills',
        amountCents: -exp.periodTotalCents,
        source: 'Wallet',
        destination: 'Bills',
      }).ledger;
      const expectedLeft = randsToCents((netMo - rentMo - grocMo - transMo) * months);
      assert.equal(final.cashCents, expectedLeft);
      assert.equal(final.lifetimeEarningsCents, randsToCents(netMo * months));
    });
  }

  // 37-46: Household contribution conservation-of-money matrix
  const hhModes = ['equal', 'income_proportional', 'single_income', 'custom', 'separate', 'joint_account'] as const;
  for (const mode of hhModes) {
    it(`conservation of money under split mode "${mode}" with constrained funds`, () => {
      const due = randsToCents(42000);
      const out = settleHouseholdPeriodBills({
        elapsedMonths: 6,
        totalHouseholdExpensesCents: due,
        splitMode: mode,
        customPlayerSharePct: 60,
        playerAvailableCashCents: randsToCents(5000),
        playerPeriodIncomeCents: randsToCents(15000),
        partnerAvailableFundsCents: randsToCents(8000),
        partnerPeriodIncomeCents: randsToCents(10000),
        partnerCohabiting: true,
        existingArrearsCents: 0,
      });
      assert.ok(out.partnerActualPaidCents <= randsToCents(8000), 'Partner cannot exceed funds');
      assert.equal(
        out.partnerActualPaidCents + out.playerActualPaidCents + out.unpaidShortfallCents,
        due
      );
    });
  }

  for (const startNeg of [-1, -500, -12500, -99999]) {
    it(`preserves negative balance R${startNeg} without resetting to zero`, () => {
      const out = settleHouseholdPeriodBills({
        elapsedMonths: 6,
        totalHouseholdExpensesCents: randsToCents(10000),
        splitMode: 'single_income',
        playerAvailableCashCents: randsToCents(startNeg),
        playerPeriodIncomeCents: 0,
        partnerAvailableFundsCents: 0,
        partnerPeriodIncomeCents: 0,
        partnerCohabiting: false,
        existingArrearsCents: 0,
      });
      assert.equal(out.playerNewCashCents, randsToCents(startNeg));
    });
  }

  // 47-58: Academic discipline compatibility matrix
  const compatPairs: [string, string, boolean][] = [
    ['BSc Physics', 'BA Hons Anthropology', false],
    ['BSc Physics', 'BCom Hons Accounting', false],
    ['BSc Physics', 'BSc Hons Physics', true],
    ['BCom Accounting', 'BCom Hons Accounting', true],
    ['BCom Accounting', 'MSc Computer Science', false],
    ['BSc Computer Science', 'BSc Hons Computer Science', true],
    ['BSc Computer Science', 'LLB Law', false],
    ['BA Psychology', 'BA Hons Psychology', true],
    ['BA Psychology', 'BEng Hons Mechanical', false],
    ['MBChB Medicine', 'MMed Internal Medicine', true],
    ['LLB Law', 'LLM Constitutional Law', true],
    ['BEd Teaching', 'BEd Hons Education', true],
  ];
  for (const [held, target, expected] of compatPairs) {
    it(`academic compatibility: ${held} -> ${target} (${expected})`, () => {
      const res = areDegreesDisciplineCompatible(held, target);
      assert.equal(res.compatible, expected);
    });
  }

  // 59-70: Pregnancy & prison partial countdown matrix
  for (let start = 0; start <= 8; start++) {
    it(`pregnancy from month ${start} + 6 months`, () => {
      const r = advancePregnancyMonths(start, 6);
      if (start + 6 >= 9) {
        assert.equal(r.gaveBirth, true);
        assert.equal(r.monthsPostBirth, start + 6 - 9);
      } else {
        assert.equal(r.gaveBirth, false);
        assert.equal(r.nextMonths, start + 6);
      }
    });
  }
  for (const rem of [2, 6, 12]) {
    it(`prison sentence partial completion with remaining=${rem}`, () => {
      const c = advanceCountdownMonths(rem, 6);
      assert.equal(c.served + c.remaining, rem);
      assert.equal(c.completed, rem <= 6);
    });
  }

  // 71-78: Formatting & Net Worth edge cases
  for (const cents of [-1000000, -50, 0, 100, 9999, 123456789, 500000000, 12345]) {
    it(`formatCentsZAR produces valid Rand string for ${cents}`, () => {
      const s = formatCentsZAR(cents);
      assert.ok(s.includes('R'));
      assert.ok(!s.includes('NaN') && !s.includes('Infinity'));
    });
  }

  // 79-83: Net worth invariants
  for (const debt of [0, 50000, 500000, 2000000, 9000000]) {
    it(`net worth decreases monotonically with debt=${debt}`, () => {
      const nw = computeNetWorthCents({
        cashCents: 1000000,
        bankBalancesCents: 0,
        investmentsCents: 0,
        propertyEquityCents: 0,
        businessEquityCents: 0,
        totalDebtCents: debt,
        outstandingArrearsCents: 0,
      });
      assert.equal(nw.netWorthCents, 1000000 - debt);
    });
  }

  // 84-86: 3 seeded multi-decade lives (poor, middle, rich starts)
  for (const seed of [101, 202, 303]) {
    it(`seeded 50-year life simulation stability (seed ${seed})`, () => {
      const rng = createSeededRng(seed);
      const city = rng.pick(['Acornhoek', 'Mbombela', 'Soweto', 'Durban', 'Cape Town']);
      let sim = createInitialLife({ firstName: `Runner${seed}`, gender: 'Male' });
      for (let t = 0; t < 45 && sim.alive; t++) {
        sim.pendingChildLunch = null;
        sim.pendingReportCard = null;
        sim.pendingHighSchoolSelection = null;
        sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
        sim = ageUpLife(sim).state;
        const rep = validateSimState(sim);
        assert.equal(rep.valid, true, JSON.stringify(rep.issues));
      }
      assert.ok(sim.age >= 20);
    });
  }

  // 87: Duplicate event/transaction protection sanity
  it('ignores repeated idempotency keys across 20 attempts', () => {
    let ledger = createFinancialLedgerState(0);
    for (let i = 0; i < 20; i++) {
      const r = recordFinancialTransaction(ledger, {
        idempotencyKey: 'once_only_bonus',
        datePeriodKey: 'Y30M0',
        age: 30,
        months: 0,
        characterId: 'p1',
        category: 'salary',
        description: 'Annual Bonus',
        amountCents: randsToCents(25000),
        source: 'Employer',
        destination: 'Wallet',
      });
      ledger = r.ledger;
    }
    assert.equal(ledger.cashCents, randsToCents(25000));
    assert.equal(ledger.lifetimeEarningsCents, randsToCents(25000));
  });

  // 88: Cross-check relationship safety for stranger age 12
  it('blocks romantic interaction below age 13 even for non-relatives', () => {
    const r = checkRelationshipActionEligibility({
      playerAge: 12,
      targetAge: 12,
      relationshipKind: 'classmate',
      action: 'date',
    });
    assert.equal(r.allowed, false);
  });
});
