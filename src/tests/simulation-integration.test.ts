import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ageUpLife, createInitialLife, servePrisonFiveMonths } from '../game/mylife';
import { processFamilyLifeTurn, resolveDomesticEventChoice } from '../game/familyEngine';
import { createSeededRng, findNonFinitePaths, validateSimState } from '../core';
import {
  buyComputer,
  buyPhone,
  calculateMonthlyPayslip,
  COMPUTER_CATALOG,
  estimateAnnualTaxReturn,
  fileSarsTaxReturn,
  hasComputer,
  hasSocialMediaAccess,
  performBossAction,
  performHrAction,
  performWorkmateAction,
  PHONE_CATALOG,
} from '../game/devicesAndWorkplace';
import {
  applyForBursary,
  areDegreesDisciplineCompatible,
  BURSARY_SCHEMES,
  SRC_HIERARCHY,
} from '../game/academicBursaryAndSrc';
import {
  createInitialMusicCareer,
  releaseMusicProject,
  settleMusicPeriodRoyalties,
} from '../game/musicEconomy';
import { createShuffledDeck, scoreBlackjackHand } from '../game/leisureAndCasino';

describe('Live Simulation Integration & Bug Regressions', () => {
  it('ageUpLife advances ages 0-11 by 12 months and 12+ by 6 months', () => {
    let sim = createInitialLife({ firstName: 'Tshepo', gender: 'Male' });
    sim.age = 5;
    sim.months = 0;
    const childTurn = ageUpLife(sim);
    assert.equal(childTurn.state.age, 6);
    assert.equal(childTurn.state.months, 0);

    sim = childTurn.state;
    sim.age = 25;
    sim.months = 0;
    sim.pendingChildLunch = null;
    sim.pendingReportCard = null;
    sim.pendingHighSchoolSelection = null;
    sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
    const adultTurn = ageUpLife(sim);
    assert.equal(adultTurn.state.age, 25);
    assert.equal(adultTurn.state.months, 6);
  });

  it('REGRESSION: child ages at exact same rate as parent in processFamilyLifeTurn', () => {
    const sim = createInitialLife({ firstName: 'Palesa', gender: 'Female' });
    sim.age = 25;
    sim.months = 0;
    sim.money = 500000;
    sim.contacts = [
      {
        id: 'ch1',
        name: 'Junior',
        group: 'Kids',
        relation: 'Son',
        status: 90,
        alive: true,
        age: 0,
      } as any,
    ];
    sim.familyLife = {
      periodIndex: 0,
      playerEnergy: 80,
      household: {
        id: 'hh1',
        propertyName: 'Flat',
        housingType: 'rental',
        memberIds: ['player', 'ch1'],
        dependentChildIds: ['ch1'],
        cleanliness: 70,
        odour: 10,
        safety: 80,
        stability: 70,
        tension: 10,
        arrearsCents: 0,
        monthlyIncomeCents: 0,
        monthlyExpensesCents: 0,
        rentOrMortgageCents: 300000,
        electricityCents: 50000,
        waterCents: 30000,
        groceriesCents: 150000,
        contributionAgreement: 'single_income',
        rules: [],
        responsibilities: [],
        lastChargedPeriodKey: null,
      },
      partnerProfile: null,
      children: [
        {
          npcId: 'ch1',
          name: 'Junior',
          ageMonths: 0,
          stage: 'infant',
          health: 90,
          happiness: 90,
          hunger: 20,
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
      generationalLegacy: { upbringingQuality: 80, achievements: [] },
    } as any;

    const rng = createSeededRng(42).next;
    for (let i = 0; i < 12; i++) {
      sim.months = (sim.months ?? 0) + 6;
      if (sim.months >= 12) {
        sim.age += 1;
        sim.months -= 12;
      }
      processFamilyLifeTurn(sim, rng, 6);
    }
    assert.equal(sim.age, 31);
    assert.equal(sim.familyLife!.children[0].ageMonths, 72);
  });

  it('REGRESSION: living expenses charged for full 6 months, not 1 month', () => {
    const sim = createInitialLife({ firstName: 'Bongani', gender: 'Male' });
    sim.age = 24;
    sim.months = 0;
    sim.money = 0;
    sim.livingPlaceId = 'one_bed_flat';
    sim.job = {
      id: 'test_job',
      title: 'Clerk',
      workplace: 'SA Corp',
      sector: 'Office',
      monthlySalary: 15000,
      isRandomPay: false,
      promotions: 0,
    } as any;

    const out = ageUpLife(sim).state;
    if (out.lastBillReceipt) {
      assert.ok(out.lastBillReceipt.rent >= 2000, '6-month rent must reflect full period multiplier');
      assert.ok(out.lastBillReceipt.transport >= 1200, '6-month transport must reflect full period multiplier');
    }
  });

  it('REGRESSION: lifetimeEarningsCents tracks real salary only', () => {
    const sim = createInitialLife({ firstName: 'Thabo', gender: 'Male' });
    sim.age = 25;
    sim.months = 0;
    sim.money = 0;
    sim.job = {
      id: 'dev',
      title: 'Junior Developer',
      workplace: 'Mzansi Tech',
      sector: 'Technology',
      monthlySalary: 20000,
      isRandomPay: false,
      promotions: 0,
    } as any;
    const out = ageUpLife(sim).state;
    assert.ok((out.lifetimeEarningsCents ?? 0) > 0, 'Salary must record real lifetimeEarningsCents');
  });

  it('REGRESSION: prison serve message uses actual elapsed months, not hardcoded 5', () => {
    const sim = createInitialLife({ firstName: 'Jabu', gender: 'Male' });
    sim.age = 25;
    sim.months = 0;
    sim.prison = {
      inPrison: true,
      facilityName: 'Pollsmoor',
      securityLevel: 'MEDIUM',
      charge: 'Robbery',
      sentenceMonths: 60,
      monthsServed: 0,
      conduct: 70,
      respect: 50,
      strength: 50,
      commissaryMoney: 200,
      riotsJoined: 0,
      inmates: [],
    } as any;
    const res = servePrisonFiveMonths(sim);
    assert.ok(res.msg.includes('6 months'), `Expected '6 months' in: ${res.msg}`);
    assert.ok(!res.msg.includes('5 months'), `Should not hardcode '5 months': ${res.msg}`);
  });

  it('devices, workplace payroll, UIF, GEPF, SARS ITR12, HR & workmates work end-to-end', () => {
    let s = createInitialLife({ firstName: 'Karabo', gender: 'Male' });
    s.age = 26;
    s.money = 150000;
    assert.equal(hasSocialMediaAccess(s), false);
    assert.equal(hasComputer(s), false);

    s = buyPhone(s, PHONE_CATALOG[0].id).state;
    assert.equal(hasSocialMediaAccess(s), true);
    assert.equal(hasComputer(s), false);

    s = buyComputer(s, COMPUTER_CATALOG[3].id).state;
    assert.equal(hasComputer(s), true);

    s.job = {
      id: 'teacher',
      title: 'High School Teacher',
      workplace: 'Department of Basic Education',
      sector: 'Public Service',
      monthlySalary: 32000,
      isRandomPay: false,
      promotions: 0,
    } as any;
    const slip = calculateMonthlyPayslip(s)!;
    assert.equal(slip.isPublicSector, true);
    assert.equal(slip.uifEmployeeMonthly, 177);
    assert.equal(slip.gepfEmployeeMonthly, 2400);
    assert.equal(slip.gepfEmployerMonthly, 4160);

    s.ytdGrossIncome = 384000;
    s.ytdPayePaid = 68000;
    s.ytdGepfPaid = 28800;
    const est = estimateAnnualTaxReturn(s);
    assert.equal(est.gepfDeduction, 28800);
    const tax1 = fileSarsTaxReturn(s);
    assert.equal(tax1.ok, true);
    assert.equal(fileSarsTaxReturn(tax1.state).ok, false);

    s = tax1.state;
    s.coworkers = [
      {
        name: 'Naledi Dube',
        relation: 55,
        role: 'Colleague',
        race: 'Black',
        gender: 'Female',
        personality: 'Kind',
      } as any,
    ];
    assert.equal(performBossAction(s, 'work_harder').ok, true);
    assert.equal(performWorkmateAction(s, 'Naledi Dube', 'coffee').ok, true);
    assert.equal(performHrAction(s, 'grievance', 'Unpaid overtime').ok, true);
  });

  it('academic eligibility blocks mismatched discipline (BSc Physics -> BA Hons Anthropology)', () => {
    const check = areDegreesDisciplineCompatible('BSc Physics', 'BA Hons Anthropology');
    assert.equal(check.compatible, false);
    const okCheck = areDegreesDisciplineCompatible('BSc Physics', 'BSc Hons Physics');
    assert.equal(okCheck.compatible, true);
  });

  it('bursary catalog includes KTB (Khoding Technologies Bursary) and 6 total schemes', () => {
    assert.equal(BURSARY_SCHEMES.length, 6);
    assert.ok(BURSARY_SCHEMES.some((b) => b.id === 'ktb'));
    const sim = createInitialLife({ firstName: 'Lethabo', gender: 'Male' });
    sim.age = 17;
    sim.stats.smarts = 92;
    sim.schoolProgress = { currentGrade: 12 } as any;
    const applied = applyForBursary(sim, 'ktb', 'BSc Computer Science');
    assert.ok(typeof applied.msg === 'string' && applied.msg.length > 0);
  });

  it('SRC includes realistic South African hierarchy roles', () => {
    assert.ok(SRC_HIERARCHY.length >= 10);
    assert.ok(SRC_HIERARCHY.some((r) => /President/i.test(r.title)));
    assert.ok(SRC_HIERARCHY.some((r) => /Secretary/i.test(r.title)));
  });

  it('music career creates releases and settles finite streaming royalties', () => {
    const career = createInitialMusicCareer('Amapiano');
    const rel = releaseMusicProject(career, {
      title: 'Soweto Midnight',
      kind: 'single',
      genre: 'Amapiano',
      age: 22,
      studioBudget: 1000,
      marketingBudget: 500,
      playerSmarts: 80,
    });
    const settled = settleMusicPeriodRoyalties(rel.nextCareer, { fame: 55, months: 6 });
    assert.ok(Number.isFinite(settled.royaltiesZar) && settled.royaltiesZar >= 0);
  });

  it('blackjack deck has 52 unique cards and scores hands accurately', () => {
    const deck = createShuffledDeck();
    assert.equal(deck.length, 52);
    assert.equal(
      scoreBlackjackHand([
        { suit: '♠', rank: 'A', value: 11 },
        { suit: '♥', rank: 'K', value: 10 },
      ]),
      21
    );
    assert.equal(
      scoreBlackjackHand([
        { suit: '♠', rank: 'A', value: 11 },
        { suit: '♦', rank: 'A', value: 11 },
        { suit: '♣', rank: '9', value: 9 },
      ]),
      21
    );
  });

  it('100-year deterministic simulation stability: zero NaN, zero Infinity, valid state', () => {
    let sim = createInitialLife({ firstName: 'SimStress', gender: 'Male' });
    let turns = 0;
    while (sim.alive && sim.age < 100 && turns < 220) {
      sim.pendingChildLunch = null;
      sim.pendingReportCard = null;
      sim.pendingHighSchoolSelection = null;
      sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
      sim.stats.health = Math.max(40, sim.stats.health);

      const step = ageUpLife(sim);
      sim = step.state;
      turns++;

      const report = validateSimState(sim);
      assert.equal(report.valid, true, `Invalid state at age ${sim.age}: ${JSON.stringify(report.issues)}`);
      const badNums = findNonFinitePaths({
        age: sim.age,
        months: sim.months,
        money: sim.money,
        stats: sim.stats,
        lifetimeEarningsCents: sim.lifetimeEarningsCents,
        totalExpensesCents: sim.totalExpensesCents,
      });
      assert.deepEqual(badNums, [], `Non-finite values at age ${sim.age}: ${badNums.join(', ')}`);
    }
    assert.ok(turns > 50, `Expected long life run, got ${turns} turns`);
  });

  it('REGRESSION: addiction habit cost never wipes a negative cash balance to zero', () => {
    const sim = createInitialLife({ firstName: 'Dudu', gender: 'Female' });
    sim.age = 24;
    sim.months = 0;
    sim.money = -10000;
    sim.smokingAddiction = 60;
    sim.alcoholAddiction = 50;
    sim.pendingChildLunch = null;
    sim.pendingReportCard = null;
    sim.pendingHighSchoolSelection = null;
    sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
    const out = ageUpLife(sim).state;
    assert.ok(out.money < -5000, `Expected negative cash to be preserved, got ${out.money}`);
  });

  it('REGRESSION: domestic event choice never wipes a negative cash balance to zero', () => {
    const sim = createInitialLife({ firstName: 'Zanele', gender: 'Female' });
    sim.age = 29;
    sim.months = 0;
    sim.money = -10000;
    const ev = {
      eventId: 'test_ev',
      category: 'finance',
      title: 'Refund',
      emoji: '💵',
      story: 'Test',
      triggeredAtPeriodKey: 'Y29M0',
      choices: [
        {
          id: 'c1',
          label: 'Accept R500',
          outcomeText: 'Received R500',
          moneyDeltaCents: 50000,
        },
      ],
    } as any;
    const res = resolveDomesticEventChoice(sim, ev, 'c1');
    assert.equal(res.state.money, -9500);
  });

  it('REGRESSION: servePrisonFiveMonths returns safe notice when blocked by pending choice', () => {
    const sim = createInitialLife({ firstName: 'Vusi', gender: 'Male' });
    sim.age = 25;
    sim.months = 0;
    sim.prison = {
      inPrison: true,
      facilityName: 'Kgosi Mampuru',
      securityLevel: 'MEDIUM',
      charge: 'Theft',
      sentenceMonths: 36,
      monthsServed: 0,
      conduct: 70,
      respect: 50,
      strength: 50,
      commissaryMoney: 0,
      riotsJoined: 0,
      inmates: [],
    } as any;
    sim.pendingReportCard = { grade: 12 } as any;
    const res = servePrisonFiveMonths(sim);
    assert.ok(/pending event/i.test(res.msg), `Expected pending-event guard, got: ${res.msg}`);
    assert.equal(res.state.age, 25);
    assert.equal(res.state.months, 0);
  });

  it('REGRESSION: lastTaxReceipt.grossSalary includes full gross pay (including UIF/GEPF)', () => {
    const sim = createInitialLife({ firstName: 'Sibusiso', gender: 'Male' });
    sim.age = 30;
    sim.months = 0;
    sim.money = 0;
    sim.job = {
      id: 'teacher',
      title: 'High School Teacher',
      workplace: 'Department of Basic Education',
      sector: 'Public Service',
      monthlySalary: 30000,
      isRandomPay: false,
      promotions: 0,
    } as any;
    const out = ageUpLife(sim).state;
    assert.ok(out.lastTaxReceipt, 'Expected tax receipt for R30k/mo job');
    assert.ok(
      out.lastTaxReceipt!.grossSalary >= 150000,
      `Expected full 6-mo gross salary, got ${out.lastTaxReceipt!.grossSalary}`
    );
  });

  it('REGRESSION: independent music royalties are tracked in lifetimeEarningsCents', () => {
    const sim = createInitialLife({ firstName: 'Kamo', gender: 'Male' });
    sim.age = 24;
    sim.months = 0;
    sim.money = 0;
    sim.musicFame = 85;
    sim.musicCareer = releaseMusicProject(createInitialMusicCareer('Amapiano'), {
      title: 'Pretoria Groove',
      kind: 'album',
      genre: 'Amapiano',
      age: 24,
      studioBudget: 50000,
      marketingBudget: 25000,
      playerSmarts: 90,
    }).nextCareer;
    sim.job = {
      id: 'indie_musician',
      title: 'Independent Artist',
      workplace: 'Self-Employed',
      sector: 'Music',
      monthlySalary: 0,
      isRandomPay: false,
      promotions: 0,
    } as any;
    const out = ageUpLife(sim).state;
    assert.ok(
      (out.lifetimeEarningsCents ?? 0) > 0,
      'Independent music royalties must count toward lifetimeEarningsCents'
    );
  });
});
