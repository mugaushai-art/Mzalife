import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SA_PROVINCE_ECONOMIES,
  clampCreditScore,
  createInitialLivingEconomy,
  estimateMortgageMonthlyZar,
  getCreditScoreTier,
  getEconomyImpactMultipliers,
  getProvinceEconomy,
  relocateToProvince,
  stepLivingEconomy,
  type SAProvinceCode,
} from '../game/livingEconomy';
import {
  SA_ESTATE_ABATEMENT_ZAR,
  SA_ESTATE_DUTY_RATE,
  SA_EXECUTOR_FEE_RATE,
  calculateLegacyScore,
  computeEstateSettlement,
  createDefaultWillPlan,
} from '../game/generationalLegacy';
import {
  ACHIEVEMENT_CATEGORIES,
  SA_ACHIEVEMENTS,
  evaluateAchievements,
} from '../game/achievements';
import {
  MINI_GAMES_CATALOG,
  createInitialMiniGameStats,
  playInteractiveMiniGame,
} from '../game/miniGamesEngine';
import { ageUpLife, createInitialLife, reincarnateAsChild } from '../game/mylife';

function makeCleanSim(overrides: Record<string, unknown> = {}) {
  const sim = createInitialLife({ firstName: 'Lerato', gender: 'Female' });
  sim.age = 28;
  sim.months = 0;
  sim.money = 120_000;
  sim.pendingChildLunch = null;
  sim.pendingReportCard = null;
  sim.pendingHighSchoolSelection = null;
  sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
  Object.assign(sim, overrides);
  return sim;
}

describe('Mega Update 4.0 — Living Economy', () => {
  it('defines all 9 distinct South African provinces', () => {
    const expectedCodes: SAProvinceCode[] = ['GP', 'WC', 'KZN', 'EC', 'FS', 'MP', 'LP', 'NW', 'NC'];
    assert.equal(SA_PROVINCE_ECONOMIES.length, 9);
    const actualCodes = SA_PROVINCE_ECONOMIES.map((p) => p.code);
    for (const code of expectedCodes) {
      assert.ok(actualCodes.includes(code), `Missing province code ${code}`);
    }
    const uniqueNames = new Set(SA_PROVINCE_ECONOMIES.map((p) => p.name));
    assert.equal(uniqueNames.size, 9);
    for (const p of SA_PROVINCE_ECONOMIES) {
      assert.ok(p.keyIndustries.length >= 3);
      assert.ok(p.unemploymentRate > 0 && p.unemploymentRate < 100);
      assert.ok(p.salaryMultiplier > 0 && p.livingCostMultiplier > 0);
    }
  });

  it('resolves province lookup by code, city, and township aliases', () => {
    assert.equal(getProvinceEconomy('WC').code, 'WC');
    assert.equal(getProvinceEconomy('Soweto, South Africa').code, 'GP');
    assert.equal(getProvinceEconomy('Stellenbosch').code, 'WC');
    assert.equal(getProvinceEconomy('Durban').code, 'KZN');
    assert.equal(getProvinceEconomy('Polokwane').code, 'LP');
  });

  it('steps macro indicators deterministically, compounds RA, clamps credit score, and is idempotent per periodKey', () => {
    const sim = {
      id: 'eco_test_1',
      age: 30,
      months: 0,
      money: 80_000,
      city: 'Johannesburg',
      job: { monthlySalary: 32_000 },
      ownedHouses: [{ price: 1_200_000 }],
      ownedCars: [{ price: 250_000 }],
      livingEconomy: {
        ...createInitialLivingEconomy('Johannesburg', 29),
        retirementFundZar: 100_000,
        monthlyRetirementContributionZar: 2_500,
        creditScore: 650,
      },
    };

    const first = stepLivingEconomy(sim, 6, 42);
    assert.equal(first.lastProcessedPeriodKey, 'Y30M0');
    assert.equal(first.primeRate, Number((first.repoRate + 3.5).toFixed(2)));
    assert.ok(first.inflationRate >= 2.5 && first.inflationRate <= 11.8);
    assert.ok(first.fuelPriceZar >= 15.5 && first.fuelPriceZar <= 34.5);
    assert.ok(first.unemploymentRate >= 22 && first.unemploymentRate <= 44);
    assert.ok(first.creditScore >= 300 && first.creditScore <= 850);
    assert.ok(first.creditScore > 650, 'Employed player with positive cash should gain credit score');
    assert.ok(first.retirementFundZar > 100_000 + 2_500 * 6, 'RA should compound plus receive monthly contributions');
    assert.equal(first.history.length, 2);

    // Idempotency: calling again with same periodKey must not mutate history or RA again
    const raBefore = first.retirementFundZar;
    const second = stepLivingEconomy(sim, 6, 999);
    assert.equal(second.history.length, 2);
    assert.equal(second.retirementFundZar, raBefore);
  });

  it('caps history length at 32 points and clamps credit score to 300..850', () => {
    assert.equal(clampCreditScore(100), 300);
    assert.equal(clampCreditScore(1200), 850);
    assert.equal(clampCreditScore(Number.NaN), 620);

    const sim = {
      id: 'eco_hist_cap',
      age: 18,
      months: 0,
      money: 15_000,
      city: 'Cape Town',
      livingEconomy: createInitialLivingEconomy('Cape Town', 18),
    };
    for (let i = 1; i <= 40; i++) {
      sim.age = 18 + i;
      stepLivingEconomy(sim, 12, 100 + i);
    }
    assert.equal(sim.livingEconomy.history.length, 32);
    for (const pt of sim.livingEconomy.history) {
      assert.ok(Number.isFinite(pt.inflationRate));
      assert.ok(Number.isFinite(pt.fuelPriceZar));
      assert.ok(Number.isFinite(pt.netWorthZar));
    }
  });

  it('tracks relocated provinces and adjusts economic impact multipliers', () => {
    let eco = createInitialLivingEconomy('GP', 20);
    const gpMult = getEconomyImpactMultipliers(eco);
    const moved = relocateToProvince(eco, 'LP');
    eco = moved.eco;
    assert.equal(moved.province.code, 'LP');
    assert.deepEqual(eco.periodsVisitedProvinces, ['GP', 'LP']);
    const lpMult = getEconomyImpactMultipliers(eco);
    assert.ok(lpMult.salaryMult < gpMult.salaryMult);
    assert.ok(lpMult.costOfLivingMult < gpMult.costOfLivingMult);
    // Moving back should not duplicate visited province code
    eco = relocateToProvince(eco, 'GP').eco;
    assert.deepEqual(eco.periodsVisitedProvinces, ['GP', 'LP']);
  });

  it('computes mortgage payments reflecting prime rate and credit score tier', () => {
    const lowCredit = { ...createInitialLivingEconomy('GP', 30), primeRate: 11.75, creditScore: 500 };
    const highCredit = { ...createInitialLivingEconomy('GP', 30), primeRate: 11.75, creditScore: 790 };
    assert.equal(getCreditScoreTier(790).label, 'Excellent');
    assert.equal(getCreditScoreTier(500).label, 'High Risk');

    const mLow = estimateMortgageMonthlyZar(1_000_000, lowCredit, 20);
    const mHigh = estimateMortgageMonthlyZar(1_000_000, highCredit, 20);
    assert.ok(mHigh.effectiveAnnualRatePct < mLow.effectiveAnnualRatePct);
    assert.ok(mHigh.monthlyPaymentZar < mLow.monthlyPaymentZar);
    assert.equal(mHigh.totalRepayableZar, mHigh.monthlyPaymentZar * 240);
  });
});

describe('Mega Update 4.0 — Generational Legacy & SA Estate Duty', () => {
  it('charges 3.5% executor fee and zero SA Estate Duty below R3.5M abatement', () => {
    const res = computeEstateSettlement({
      cashZar: 1_000_000,
      housesCount: 1,
      housesValueZar: 1_000_000,
      businessesCount: 0,
      businessesValueZar: 0,
      kidsCount: 2,
      hasPartner: false,
      will: { ...createDefaultWillPlan(), mode: 'equal_children' },
    });
    assert.equal(res.grossEstateZar, 2_000_000);
    assert.equal(res.executorFeeZar, Math.round(2_000_000 * SA_EXECUTOR_FEE_RATE));
    assert.equal(res.estateDutyZar, 0);
    assert.equal(res.heirShareZar, Math.round((2_000_000 - res.executorFeeZar) / 2));
    assert.equal(res.propertiesPassedCount, 1);
  });

  it('charges 20% SA Estate Duty strictly above R3.5M after executor fee', () => {
    const gross = 10_000_000;
    const res = computeEstateSettlement({
      cashZar: gross,
      housesCount: 2,
      housesValueZar: 0,
      businessesCount: 1,
      businessesValueZar: 0,
      kidsCount: 1,
      hasPartner: false,
      will: { ...createDefaultWillPlan(), mode: 'eldest_child', includePropertySuccession: false, includeBusinessSuccession: true },
    });
    const expectedFee = Math.round(gross * SA_EXECUTOR_FEE_RATE);
    const expectedDuty = Math.round((gross - expectedFee - SA_ESTATE_ABATEMENT_ZAR) * SA_ESTATE_DUTY_RATE);
    assert.equal(res.executorFeeZar, expectedFee);
    assert.equal(res.estateDutyZar, expectedDuty);
    assert.ok(res.estateDutyZar > 0);
    assert.equal(res.propertiesPassedCount, 0);
    assert.equal(res.businessesPassedCount, 1);
  });

  it('settles negative cash debts before distribution and supports all 4 will modes', () => {
    const debtRes = computeEstateSettlement({
      cashZar: -200_000,
      housesCount: 1,
      housesValueZar: 500_000,
      businessesCount: 0,
      businessesValueZar: 0,
      kidsCount: 1,
      hasPartner: false,
    });
    assert.equal(debtRes.debtsSettledZar, 200_000);
    assert.equal(debtRes.grossEstateZar, 300_000);

    const eldest = computeEstateSettlement({
      cashZar: 1_000_000, housesCount: 0, housesValueZar: 0, businessesCount: 0, businessesValueZar: 0,
      kidsCount: 3, hasPartner: true, will: { ...createDefaultWillPlan(), mode: 'eldest_child' },
    });
    assert.equal(eldest.familyDisputeRisk, 'high');

    const partner = computeEstateSettlement({
      cashZar: 1_000_000, housesCount: 0, housesValueZar: 0, businessesCount: 0, businessesValueZar: 0,
      kidsCount: 2, hasPartner: true, will: { ...createDefaultWillPlan(), mode: 'partner_first' },
    });
    assert.equal(partner.familyDisputeRisk, 'moderate');
    assert.equal(partner.heirShareZar, Math.round(partner.netDistributableZar * 0.5));

    const charity = computeEstateSettlement({
      cashZar: 1_000_000, housesCount: 0, housesValueZar: 0, businessesCount: 0, businessesValueZar: 0,
      kidsCount: 2, hasPartner: false, will: { ...createDefaultWillPlan(), mode: 'charity_legacy', charityPercent: 20 },
    });
    assert.equal(charity.familyDisputeRisk, 'high');
    assert.ok(charity.charityShareZar > 0);
    assert.ok(charity.heirShareZar < charity.netDistributableZar);
  });

  it('scales legacy score sensibly across wealth, dynasty, education, politics, and crime', () => {
    const modest = calculateLegacyScore({
      netWorthZar: 50_000, age: 40, generation: 1, achievementsCount: 2, kidsCount: 1,
      fame: 0, businessesCount: 0, propertiesCount: 0, educationLevelBonus: 0,
      hasPoliticalOffice: false, hasCriminalRecord: true,
    });
    const mogul = calculateLegacyScore({
      netWorthZar: 50_000_000, age: 82, generation: 3, achievementsCount: 40, kidsCount: 3,
      fame: 90, businessesCount: 4, propertiesCount: 5, educationLevelBonus: 300,
      hasPoliticalOffice: true, hasCriminalRecord: false,
    });
    assert.ok(mogul > modest * 4);
  });
});

describe('Mega Update 4.0 — Achievements (250+)', () => {
  it('contains at least 250 unique achievements across all 10 categories', () => {
    assert.ok(SA_ACHIEVEMENTS.length >= 250, `Expected >= 250 achievements, got ${SA_ACHIEVEMENTS.length}`);
    const ids = SA_ACHIEVEMENTS.map((a) => a.id);
    assert.equal(new Set(ids).size, SA_ACHIEVEMENTS.length, 'Duplicate achievement IDs detected');
    const usedCategories = new Set(SA_ACHIEVEMENTS.map((a) => a.category));
    for (const cat of ACHIEVEMENT_CATEGORIES) {
      assert.ok(usedCategories.has(cat), `Category ${cat} has no achievements`);
    }
  });

  it('evaluates new Mega Update 4.0 achievements accurately', () => {
    const result = evaluateAchievements({
      age: 35,
      money: 2_000_000,
      job: { id: 'dev', title: 'Software Engineer', monthlySalary: 60_000, promotions: 3 },
      generation: 3,
      livingEconomy: {
        creditScore: 785,
        retirementFundZar: 1_200_000,
        recessionsSurvived: 2,
        periodsVisitedProvinces: ['GP', 'WC', 'KZN', 'EC', 'FS', 'MP', 'LP', 'NW', 'NC'],
      },
      legacyHistory: [{ legacyScore: 6500 }, { legacyScore: 4200 }],
      miniGameStats: { gamesPlayed: 30, gamesWon: 12, playedIds: Array.from({ length: 20 }, (_, i) => `g_${i}`), adultSelfExcluded: false },
      unlockedAchievements: [],
    });
    const ids = new Set(result.nextUnlocked);
    assert.ok(ids.has('fin4_credit_760'));
    assert.ok(ids.has('fin4_ra_1m'));
    assert.ok(ids.has('trv4_prov_9'));
    assert.ok(ids.has('rel4_gen_3'));
    assert.ok(ids.has('dig4_mg_all_20'));
  });
});

describe('Mega Update 4.0 — Simulation & Mini-Games Integration', () => {
  it('reincarnateAsChild credits real heirShareZar, passes assets per will, preserves livingEconomy & logs legacyHistory', () => {
    const eco = createInitialLivingEconomy('WC', 70);
    eco.fuelPriceZar = 28.5;
    eco.creditScore = 790;
    eco.retirementFundZar = 450_000;

    const parent = makeCleanSim({
      age: 72,
      money: 6_000_000,
      generation: 1,
      kidsCount: 2,
      ownedHouses: [{ uid: 'h1', name: 'Sandton Villa', price: 2_000_000 }],
      ownedShops: [{ id: 's1', name: 'Soweto Bakery', price: 500_000 }],
      livingEconomy: eco,
      legacyPlan: {
        ...createDefaultWillPlan(),
        mode: 'equal_children',
        includePropertySuccession: true,
        includeBusinessSuccession: false,
      },
    });
    parent.deathCause = 'Old age';
    parent.alive = false;

    const expected = computeEstateSettlement({
      cashZar: 6_000_000,
      housesCount: 1,
      housesValueZar: 2_000_000,
      businessesCount: 1,
      businessesValueZar: 500_000,
      kidsCount: 2,
      hasPartner: Boolean(parent.partner),
      will: parent.legacyPlan,
    });

    const child = reincarnateAsChild(parent);
    assert.equal(child.generation, 2);
    assert.equal(child.money, expected.heirShareZar);
    assert.ok(child.money > 0, 'Child must receive real positive inheritance');
    assert.equal(child.ownedHouses?.length, 1);
    assert.equal(child.ownedShops?.length, 0, 'includeBusinessSuccession=false must not pass businesses');
    assert.equal(child.legacyHistory?.length, 1);
    assert.equal(child.legacyHistory?.[0].estateDutyPaidZar, expected.estateDutyZar);
    assert.equal(child.livingEconomy?.fuelPriceZar, 28.5, 'Macro economy must persist across generations');
    assert.equal(child.livingEconomy?.creditScore, 620, 'Child credit score resets to baseline');
    assert.equal(child.livingEconomy?.retirementFundZar, 0, 'Child RA resets to zero');
  });

  it('ageUpLife advances livingEconomy smoothly without NaN/Infinity', () => {
    let sim = makeCleanSim({ livingEconomy: createInitialLivingEconomy('GP', 28) });
    const startPoints = sim.livingEconomy!.history.length;
    for (let i = 0; i < 4; i++) {
      sim = ageUpLife(sim).state;
    }
    assert.ok(sim.livingEconomy);
    assert.ok(sim.livingEconomy.history.length > startPoints);
    assert.ok(Number.isFinite(sim.livingEconomy.inflationRate));
    assert.ok(Number.isFinite(sim.livingEconomy.fuelPriceZar));
    assert.ok(Number.isFinite(sim.livingEconomy.propertyIndex));
    assert.ok(sim.livingEconomy.creditScore >= 300 && sim.livingEconomy.creditScore <= 850);
  });

  it('Mini-Games Arcade catalogs 40 playable games and enforces 18+ self-exclusion & zero cashout', () => {
    assert.equal(MINI_GAMES_CATALOG.length, 40);
    const stats = createInitialMiniGameStats();

    // Minor blocked from 18+ virtual odds
    const minorAttempt = playInteractiveMiniGame(stats, {
      gameId: 'mg_virtual_slots',
      optionId: 'safe',
      playerAge: 16,
      playerMoney: 500,
      seed: 1,
    });
    assert.equal(minorAttempt.ok, false);

    // Adult virtual odds pays zero real ZAR
    const adultPlay = playInteractiveMiniGame(stats, {
      gameId: 'mg_virtual_slots',
      optionId: 'safe',
      playerAge: 22,
      playerMoney: 500,
      seed: 2,
    });
    assert.equal(adultPlay.ok, true);
    assert.equal(adultPlay.moneyDelta, 0);

    // Self-exclusion lock blocks adult virtual odds
    const excludedStats = { ...adultPlay.nextStats, adultSelfExcluded: true };
    const blocked = playInteractiveMiniGame(excludedStats, {
      gameId: 'mg_virtual_horses',
      optionId: 'safe',
      playerAge: 25,
      playerMoney: 500,
      seed: 3,
    });
    assert.equal(blocked.ok, false);
    assert.match(blocked.msg, /Self-Exclusion/i);

    // Non-adult game still works while self-excluded
    const maths = playInteractiveMiniGame(excludedStats, {
      gameId: 'mg_school_maths',
      optionId: 'a',
      playerAge: 25,
      playerMoney: 500,
      seed: 4,
    });
    assert.equal(maths.ok, true);
  });
});
