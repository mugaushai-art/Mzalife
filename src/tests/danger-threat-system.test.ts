import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAttackChoices,
  calculateDangerBreakdown,
  createDefaultDangerState,
  evaluateDangerOnAgeUp,
  resolveDangerEventChoice,
  setBodyguardTier,
  toggleProtectionItem,
} from '../game/dangerAndThreatSystem';
import {
  ageUpLife,
  createInitialLife,
  hirePlayerBodyguards,
  resolvePlayerDangerChoice,
  togglePlayerProtectionItem,
} from '../game/mylife';

test('Danger 0-100 matches character profiles (township, celebrity, president, crime boss, rich Sandton)', () => {
  const township = calculateDangerBreakdown({
    age: 26,
    money: 1500,
    stats: { health: 75, happiness: 60, smarts: 55, looks: 55 },
    city: 'Soweto, South Africa',
    livingPlaceId: 'township_backroom',
    job: null,
  });
  assert.ok(township.totalDanger >= 12 && township.totalDanger <= 25, `Township unemployed should be ~15, got ${township.totalDanger}`);

  const celeb = calculateDangerBreakdown({
    age: 27,
    money: 850000,
    stats: { health: 80, happiness: 75, smarts: 60, looks: 80 },
    city: 'Johannesburg, South Africa',
    job: { title: 'Famous Actor', monthlySalary: 90000 },
    actorFame: 85,
    tiktok: { followers: 500000 },
  });
  assert.ok(celeb.totalDanger >= 45 && celeb.totalDanger <= 70, `Famous actor 500k should be ~55, got ${celeb.totalDanger}`);

  const president = calculateDangerBreakdown({
    age: 52,
    money: 18000000,
    stats: { health: 70, happiness: 65, smarts: 80, looks: 60 },
    city: 'Pretoria, South Africa',
    politicalOffice: { roleId: 'president', title: 'President of South Africa', approvalRating: 32 },
  });
  assert.ok(president.totalDanger >= 80, `President with low approval should be 80+, got ${president.totalDanger}`);

  const crimeBoss = calculateDangerBreakdown({
    age: 34,
    money: 5000000,
    stats: { health: 75, happiness: 60, smarts: 68, looks: 55 },
    city: 'Durban, South Africa',
    job: { title: 'Crime Boss', monthlySalary: 120000 },
    streetCred: 90,
    wantedStars: 3,
  });
  assert.ok(crimeBoss.totalDanger >= 85, `Crime boss should be 85+, got ${crimeBoss.totalDanger}`);

  const richSandton = calculateDangerBreakdown({
    age: 39,
    money: 12000000,
    stats: { health: 80, happiness: 75, smarts: 78, looks: 70 },
    city: 'Sandton, South Africa',
    job: { title: 'Tech Founder', monthlySalary: 150000 },
  });
  assert.ok(richSandton.totalDanger >= 55 && richSandton.totalDanger <= 75, `Rich Sandton no security should be ~60, got ${richSandton.totalDanger}`);
});

test('Protection reduces danger, costs monthly upkeep, and gates SAPS VIP to high office', () => {
  const baseSim = {
    age: 38,
    money: 2000000,
    stats: { health: 75, happiness: 70, smarts: 70, looks: 65 },
    city: 'Sandton, South Africa',
    job: { title: 'Famous Musician', monthlySalary: 120000 },
    musicFame: 85,
  };
  const before = calculateDangerBreakdown(baseSim);

  const sapsFail = toggleProtectionItem(baseSim, 'sapsProtection');
  assert.equal(sapsFail.ok, false, 'Regular citizen cannot get free SAPS VIP');

  const bg = setBodyguardTier(baseSim, 'elite');
  assert.equal(bg.ok, true);
  assert.equal(bg.costPaid, 80000);

  const est = toggleProtectionItem({ ...baseSim, dangerState: bg.dangerState }, 'secureEstate');
  assert.equal(est.ok, true);

  const after = calculateDangerBreakdown({ ...baseSim, dangerState: est.dangerState });
  assert.ok(after.totalDanger < before.totalDanger - 40, 'Elite guards + Secure Estate should slash Danger by 40+');
  assert.equal(after.monthlyProtectionCost, 92000);
});

test('Warning signs escalate before attack and death ONLY happens when earned (80+, ignored, no protection, bad choice)', () => {
  const basePol = {
    age: 48,
    money: 5000000,
    stats: { health: 65, happiness: 65, smarts: 75, looks: 60 },
    city: 'Pretoria, South Africa',
    partner: 'Thandi',
    politicalOffice: { roleId: 'president' as const, title: 'President', approvalRating: 30 },
    dangerState: createDefaultDangerState(),
  };

  // Force Stage 1 warning -> Ignore -> Stage 2 -> Ignore -> Stage 3 attack
  const step1 = evaluateDangerOnAgeUp(basePol, 1, () => 0.1);
  assert.equal(step1.dangerState.pendingEvent?.kind, 'warning');
  assert.equal(step1.dangerState.pendingEvent?.stage, 1);

  const ign1 = resolveDangerEventChoice({ ...basePol, dangerState: step1.dangerState }, 'ignore', () => 0.5);
  assert.equal(ign1.dangerState.activeThreats[0].stage, 2);
  assert.equal(ign1.dangerState.activeThreats[0].warningsIgnored, 1);

  // Manually verify attack choices show explicit success percentages
  const choices = buildAttackChoices(basePol, 88);
  assert.ok(choices.some((c) => c.id === 'fight_back' && typeof c.successPct === 'number' && c.label.includes('% success')));

  // Protected fail => injured, NEVER instant death
  const protectedPol = {
    ...basePol,
    dangerState: {
      ...ign1.dangerState,
      protection: { ...ign1.dangerState.protection, secureEstate: true },
      pendingEvent: {
        id: 'atk_1',
        kind: 'attack' as const,
        category: 'politician' as const,
        severity: 'Critical' as const,
        title: 'ASSASSINATION ATTEMPT',
        description: 'Shots fired!',
        enemyName: 'Vusi Mkhize',
        threatId: ign1.dangerState.activeThreats[0].id,
        stage: 3 as const,
        choices,
        firedAtAge: 49,
      },
    },
  };
  const survived = resolveDangerEventChoice(protectedPol, 'freeze', () => 0.99);
  assert.equal(survived.died, false, 'Protected player must not be unfairly instant-killed');
  assert.ok(survived.healthDelta < 0);
  assert.ok(survived.sympathyApprovalDelta > 0);
  assert.ok(survived.dangerState.mentalConditions.includes('PTSD'));
  assert.equal(survived.dangerState.partnerWantsMove, true);

  // Danger 80+, ignored warnings, NO protection, chose freeze with terrible roll => earned death
  const doomedPol = {
    ...basePol,
    dangerState: {
      ...ign1.dangerState,
      pendingEvent: protectedPol.dangerState.pendingEvent,
    },
  };
  const deathRes = resolveDangerEventChoice(doomedPol, 'freeze', () => 0.99);
  assert.equal(deathRes.died, true, 'Unprotected, Danger 80+, ignored warnings + freeze bad roll must be fatal');
});

test('Low-danger peaceful life does not spam events', () => {
  const peaceful = {
    age: 28,
    money: 25000,
    stats: { health: 85, happiness: 80, smarts: 70, looks: 65 },
    city: 'Pretoria, South Africa',
    livingPlaceId: 'suburban_flat',
    job: { title: 'Accountant', monthlySalary: 22000 },
    dangerState: createDefaultDangerState(),
  };
  for (let y = 0; y < 8; y++) {
    const res = evaluateDangerOnAgeUp({ ...peaceful, age: 28 + y }, 1, () => 0.1);
    assert.equal(res.dangerState.pendingEvent, null, 'Low danger peaceful life must stay peaceful');
  }
});

test('Live SimState integration: hire bodyguards, charge monthly protection in bills, resolve choice', () => {
  let sim = createInitialLife();
  sim.age = 32;
  sim.money = 500000;
  sim.livingPlaceId = 'parents_paid';

  const bgRes = hirePlayerBodyguards(sim, 'basic');
  assert.equal(bgRes.ok, true);
  sim = bgRes.state;
  assert.equal(sim.money, 485000);

  const armRes = togglePlayerProtectionItem(sim, 'armouredCar');
  assert.equal(armRes.ok, true);
  sim = armRes.state;

  const aged = ageUpLife(sim).state;
  assert.ok((aged.lastBillReceipt?.protection ?? 0) > 0, 'Protection upkeep must appear in monthly bills');

  // Resolve a pending warning through mylife wrapper
  aged.dangerState = {
    ...aged.dangerState!,
    pendingEvent: {
      id: 'w_live',
      kind: 'warning',
      category: 'celebrity',
      severity: 'High',
      title: 'Stalker Warning',
      description: 'Test warning',
      enemyName: 'Test Stalker',
      choices: [{ id: 'report_saps', label: 'Report to SAPS', description: 'Free', riskTag: 'Low Risk' }],
      firedAtAge: aged.age,
    },
  };
  const resolved = resolvePlayerDangerChoice(aged, 'report_saps');
  assert.equal(resolved.ok, true);
  assert.equal(resolved.state.dangerState?.pendingEvent, null);
  assert.ok(resolved.state.dangerState?.activeInvestigation);
});
