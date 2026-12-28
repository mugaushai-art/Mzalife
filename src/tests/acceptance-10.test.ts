import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ageUpLife,
  createInitialLife,
  performRelationshipAction,
  sellCarListing,
  sellHouseListing,
} from '../game/mylife';
import { processFamilyLifeTurn } from '../game/familyEngine';
import { performBossAction } from '../game/devicesAndWorkplace';
import {
  calculateRecurringPeriodExpensesCents,
  createFinancialLedgerState,
  createSeededRng,
  findNonFinitePaths,
  randsToCents,
  recordFinancialTransaction,
  SaveManager,
  settleHouseholdPeriodBills,
  validateSimState,
  type SaveStorageAdapter,
} from '../core';

function createMemoryAdapter(): SaveStorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

describe('Section 18 — 10 Mandatory Acceptance Tests', () => {
  it('TEST 1 — CHILD AGING: 25yo with newborn + 12 turns -> player 31, child 6', () => {
    const sim = createInitialLife({ firstName: 'Naledi', gender: 'Female' });
    sim.age = 25;
    sim.months = 0;
    sim.money = 500000;
    sim.contacts = [
      { id: 'kid_1', name: 'Lethabo', group: 'Kids', relation: 'Son', status: 90, alive: true, age: 0 } as any,
    ];
    sim.familyLife = {
      periodIndex: 0,
      playerEnergy: 80,
      household: {
        id: 'hh_t1',
        propertyName: 'Flat',
        housingType: 'rental',
        memberIds: ['player', 'kid_1'],
        dependentChildIds: ['kid_1'],
        cleanliness: 80,
        odour: 5,
        safety: 85,
        stability: 80,
        tension: 5,
        arrearsCents: 0,
        monthlyIncomeCents: 0,
        monthlyExpensesCents: 0,
        rentOrMortgageCents: 200000,
        electricityCents: 40000,
        waterCents: 20000,
        groceriesCents: 100000,
        contributionAgreement: 'single_income',
        rules: [],
        responsibilities: [],
        lastChargedPeriodKey: null,
      },
      partnerProfile: null,
      children: [
        {
          npcId: 'kid_1',
          name: 'Lethabo',
          ageMonths: 0,
          stage: 'infant',
          health: 95,
          happiness: 95,
          hunger: 10,
          hygiene: 90,
          emotionalSecurity: 90,
          bondingWithPlayer: 90,
          maintenanceCentsPerMonth: 0,
          visitationSchedule: 'Living in household',
          development: { physical: 10, language: 10, cognitive: 10, independence: 10 },
          incidents: [],
          healthRecords: [],
        },
      ],
      memories: [],
      expensesLedger: [],
      recentFinancialIncidents: [],
      custodyAgreements: [],
      maintenanceObligations: [],
      eventCooldowns: {},
      pendingDomesticEvent: null,
      pendingIndoorSmokingIntercept: null,
      generationalLegacy: { upbringingQuality: 90, achievements: [] },
    } as any;

    const rng = createSeededRng(7).next;
    for (let i = 0; i < 12; i++) {
      sim.months = (sim.months ?? 0) + 6;
      if (sim.months >= 12) {
        sim.age += 1;
        sim.months -= 12;
      }
      processFamilyLifeTurn(sim, rng, 6);
    }
    assert.equal(sim.age, 31);
    assert.equal(Math.floor(sim.familyLife!.children[0].ageMonths / 12), 6);
  });

  it('TEST 2 — FINANCIAL CALCULATION: R10k net/mo - R5k/mo over 6 mo -> +R60k, -R30k, net +R30k', () => {
    let ledger = createFinancialLedgerState(0);
    ledger = recordFinancialTransaction(ledger, {
      idempotencyKey: 't2_sal',
      datePeriodKey: 'Y25M6',
      age: 25,
      months: 6,
      characterId: 'p1',
      category: 'salary',
      description: '6mo salary',
      amountCents: randsToCents(60000),
      source: 'Employer',
      destination: 'Wallet',
    }).ledger;
    const exp = calculateRecurringPeriodExpensesCents({
      monthlyRentCents: randsToCents(3000),
      monthlyGroceriesCents: randsToCents(1500),
      monthlyTransportCents: randsToCents(500),
      elapsedMonths: 6,
    });
    ledger = recordFinancialTransaction(ledger, {
      idempotencyKey: 't2_exp',
      datePeriodKey: 'Y25M6',
      age: 25,
      months: 6,
      characterId: 'p1',
      category: 'rent',
      description: '6mo expenses',
      amountCents: -exp.periodTotalCents,
      source: 'Wallet',
      destination: 'Living',
    }).ledger;
    assert.equal(ledger.lifetimeEarningsCents, randsToCents(60000));
    assert.equal(ledger.totalExpensesCents, randsToCents(30000));
    assert.equal(ledger.cashCents, randsToCents(30000));
  });

  it('TEST 3 — HOUSEHOLD ARREARS: R50k bills, player R0, partner R10k -> R40k arrears', () => {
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
    assert.equal(res.unpaidShortfallCents, randsToCents(40000));
    assert.equal(res.totalArrearsAfterCents, randsToCents(40000));
  });

  it('TEST 4 — MUSIC CAREER: independent DJ with no releases earns R0 salary and cannot take fixed raises', () => {
    const sim = createInitialLife({ firstName: 'Sjava', gender: 'Male' });
    sim.age = 23;
    sim.months = 0;
    sim.money = 0;
    sim.job = {
      id: 'club_dj',
      title: 'Amapiano Club DJ',
      workplace: 'Pretoria & Soweto Decks',
      sector: 'Music',
      monthlySalary: 0,
      isRandomPay: true,
      promotions: 0,
    } as any;
    sim.pendingChildLunch = null;
    sim.pendingReportCard = null;
    sim.pendingHighSchoolSelection = null;
    sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));

    const raiseAttempt = performBossAction(sim, 'ask_raise');
    assert.equal(raiseAttempt.ok, false);
    assert.equal(raiseAttempt.state.job!.monthlySalary, 0);

    const out = ageUpLife(sim).state;
    assert.equal(out.lifetimeEarningsCents ?? 0, 0);
    assert.equal(out.money, 0);
  });

  it('TEST 5 — FAMILY INTERACTIONS: blocks romance/intimacy with parents, siblings, children, extended SA family & deceased', () => {
    const sim = createInitialLife({ firstName: 'Kabelo', gender: 'Male' });
    sim.age = 26;
    sim.money = 50000;
    sim.contacts = [
      { id: 'c_mom', name: 'Mama Nomsa', group: 'Family', relation: 'Mama', status: 95, alive: true, gender: 'Female', age: 52 } as any,
      { id: 'c_sis', name: 'Thandi', group: 'Family', relation: 'Step-Sister', status: 90, alive: true, gender: 'Female', age: 24 } as any,
      { id: 'c_kid', name: 'Buhle', group: 'Kids', relation: 'Daughter', status: 95, alive: true, gender: 'Female', age: 20 } as any,
      { id: 'c_gogo', name: 'Gogo Ruth', group: 'Family', relation: 'Gogo (Grandmother)', status: 95, alive: true, gender: 'Female', age: 74 } as any,
      { id: 'c_dead', name: 'Lerato', group: 'Friends', relation: 'Friend', status: 90, alive: false, gender: 'Female', age: 25 } as any,
    ];
    for (const cid of ['c_mom', 'c_sis', 'c_kid', 'c_gogo', 'c_dead']) {
      for (const action of ['date', 'propose', 'marry', 'spend_night'] as const) {
        const res = performRelationshipAction(sim, cid, action);
        assert.equal(res.ok, false, `Expected ${cid} + ${action} to be blocked`);
      }
    }
  });

  it('TEST 6 — PRISON: 12-month sentence -> 6 remaining -> 0 remaining & released', () => {
    const sim = createInitialLife({ firstName: 'Themba', gender: 'Male' });
    sim.age = 25;
    sim.months = 0;
    sim.money = 0;
    sim.prison = {
      inPrison: true,
      facilityName: 'Kgosi Mampuru',
      securityLevel: 'MEDIUM',
      charge: 'Fraud',
      sentenceMonths: 12,
      monthsServed: 0,
      conduct: 70, // neutral: no good/bad behaviour sentence adjustments
      respect: 50,
      strength: 50,
      commissaryMoney: 0,
      riotsJoined: 0,
      inmates: [],
    } as any;

    const step1 = ageUpLife(sim).state;
    assert.ok(step1.prison?.inPrison);
    assert.equal(step1.prison!.sentenceMonths - step1.prison!.monthsServed, 6);

    // Resolve any interactive event triggered on turn 1 before advancing turn 2
    step1.prison!.pendingBigJoeEvent = null;
    step1.prison!.pendingGangOrder = null;
    step1.prison!.pendingBossJob = null;
    step1.prison!.pendingParoleHearing = null;
    step1.logs = step1.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));

    const step2 = ageUpLife(step1).state;
    assert.equal(step2.prison, null);
    assert.equal(step2.hasCriminalRecord, true);
  });

  it('TEST 7 — SAVE AND LOAD: preserves character, job, assets & relationships across round-trip', () => {
    const mgr = new SaveManager<any>(createMemoryAdapter());
    const sim = createInitialLife({ firstName: 'Zinhle', gender: 'Female' });
    sim.age = 29;
    sim.money = 85000;
    sim.job = { id: 'dev', title: 'Software Engineer', workplace: 'Cape Town', sector: 'Technology', monthlySalary: 45000, isRandomPay: false, promotions: 1 } as any;
    sim.ownedCars = [{ uid: 'car_1', name: 'VW Polo Vivo', year: 2023, price: 240000 } as any];
    sim.contacts = [{ id: 'p_1', name: 'Sipho', group: 'Friends', relation: 'Boyfriend', status: 88, alive: true, gender: 'Male' } as any];

    const saved = mgr.saveSlot('t7', sim, { label: sim.name, mirrorIndexedDb: false });
    assert.equal(saved.ok, true);
    const loaded = mgr.loadSlot('t7');
    assert.equal(loaded.ok, true);
    assert.equal(loaded.data.name, sim.name);
    assert.equal(loaded.data.money, 85000);
    assert.equal(loaded.data.job.title, 'Software Engineer');
    assert.equal(loaded.data.ownedCars[0].uid, 'car_1');
    assert.equal(loaded.data.contacts[0].name, 'Sipho');
  });

  it('TEST 8 — ASSET OWNERSHIP: selling car or house twice is rejected', () => {
    const sim = createInitialLife({ firstName: 'Rohan', gender: 'Male' });
    sim.money = 10000;
    sim.ownedCars = [{ uid: 'car_dup', name: 'Toyota Hilux', year: 2022, price: 300000 } as any];
    sim.ownedHouses = [{ uid: 'house_dup', name: 'Townhouse', location: 'Midrand', price: 1200000 } as any];

    const sellCar1 = sellCarListing(sim, 'car_dup');
    assert.equal(sellCar1.ok, true);
    const sellCar2 = sellCarListing(sellCar1.state, 'car_dup');
    assert.equal(sellCar2.ok, false);

    const sellHouse1 = sellHouseListing(sellCar1.state, 'house_dup');
    assert.equal(sellHouse1.ok, true);
    const sellHouse2 = sellHouseListing(sellHouse1.state, 'house_dup');
    assert.equal(sellHouse2.ok, false);
  });

  it('TEST 9 — NEGATIVE BALANCES & OWNED HOME RENT EXEMPTION', () => {
    const res = settleHouseholdPeriodBills({
      elapsedMonths: 6,
      totalHouseholdExpensesCents: randsToCents(20000),
      splitMode: 'single_income',
      playerAvailableCashCents: randsToCents(-8000),
      playerPeriodIncomeCents: 0,
      partnerAvailableFundsCents: 0,
      partnerPeriodIncomeCents: 0,
      partnerCohabiting: false,
      existingArrearsCents: 0,
      allowPlayerNegativeCash: false,
    });
    assert.equal(res.playerNewCashCents, randsToCents(-8000));
    assert.equal(res.totalArrearsAfterCents, randsToCents(20000));

    // Owned home outright -> landlord rent must be R0!
    const homeOwner = createInitialLife({ firstName: 'Mpho', gender: 'Female' });
    homeOwner.age = 30;
    homeOwner.months = 0;
    homeOwner.money = 50000;
    homeOwner.livingPlaceId = 'suburb_house';
    homeOwner.ownedHouses = [{ uid: 'h_own', name: 'Family Home', location: 'Centurion', price: 1500000 } as any];
    homeOwner.primaryResidenceHouseUid = 'h_own';
    homeOwner.hasActiveRentalLease = false;
    homeOwner.pendingChildLunch = null;
    homeOwner.pendingReportCard = null;
    homeOwner.pendingHighSchoolSelection = null;
    homeOwner.logs = homeOwner.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
    const after = ageUpLife(homeOwner).state;
    if (after.lastBillReceipt) {
      assert.equal(after.lastBillReceipt.rent, 0, 'Outright homeowner must not be charged landlord rent');
    }
  });

  it('TEST 10 — LONG-TERM 100-YEAR SIMULATION STABILITY & MID-TURN PRISON RELEASE', () => {
    // Also verify mid-turn prison release: 2 months left on a 6-month turn -> 4 free months outside prison
    const jailed = createInitialLife({ firstName: 'Lwazi', gender: 'Male' });
    jailed.age = 27;
    jailed.months = 0;
    jailed.money = 0;
    jailed.prison = {
      inPrison: true,
      facilityName: 'Pollsmoor',
      securityLevel: 'MEDIUM',
      charge: 'Trespassing',
      sentenceMonths: 12,
      monthsServed: 10, // 2 months left
      conduct: 70,
      respect: 50,
      strength: 50,
      commissaryMoney: 0,
      riotsJoined: 0,
      inmates: [],
    } as any;
    jailed.job = { id: 'clerk', title: 'Clerk', workplace: 'Office', sector: 'Office', monthlySalary: 10000, isRandomPay: false, promotions: 0 } as any;
    const released = ageUpLife(jailed).state;
    assert.equal(released.prison, null);
    assert.equal(released.payslipHistory?.[0]?.monthsCovered, 4, 'Mid-turn release should pay only the 4 free months');

    // Full 100-year life run
    let sim = createInitialLife({ firstName: 'Centenarian', gender: 'Female' });
    let turns = 0;
    while (sim.alive && sim.age < 100 && turns < 220) {
      sim.pendingChildLunch = null;
      sim.pendingReportCard = null;
      sim.pendingHighSchoolSelection = null;
      sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
      sim.stats.health = Math.max(45, sim.stats.health);
      sim = ageUpLife(sim).state;
      turns++;
      assert.equal(validateSimState(sim).valid, true);
      assert.deepEqual(
        findNonFinitePaths({ age: sim.age, months: sim.months, money: sim.money, stats: sim.stats }),
        []
      );
    }
    assert.ok(turns > 50);
  });
});
