import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ageUpNpcProfile,
  applyNpcLifeShock,
  applyNpcSupportAction,
  buildPlayerIndividualProfile,
  canNpcGetHighJob,
  computeFertilityForAge,
  ensureNpcIndividualStats,
  generateNpcIndividualProfile,
  getCoworkerMissWorkChance,
  getDatingDifficultyMultiplier,
  getNpcFightChanceModifier,
  getNpcMoneyHelpChance,
  getVisibleMentalConditions,
  stylizeNpcDialogueForStats,
  willNpcPayForBraai,
} from '../game/npcStatsSystem';
import { ageUpLife, createInitialLife, ensureContacts, performDeepRelationshipAction } from '../game/mylife';

test('Every contact gets permanent 0-100 core stats and 3-5 non-contradicting traits (no rerolling)', () => {
  const sim = createInitialLife();
  const contacts1 = ensureContacts(sim);
  assert.ok(contacts1.length > 0);
  sim.contacts = contacts1;

  for (const c of contacts1) {
    const p = c.npcStats!;
    assert.ok(p, `Contact ${c.name} missing npcStats`);
    assert.ok(p.traitTags.length >= 3 && p.traitTags.length <= 5, `Contact ${c.name} should have 3-5 traits`);
    for (const [k, v] of Object.entries(p.coreStats)) {
      assert.ok(v >= 0 && v <= 100, `${c.name}.${k}=${v} out of bounds`);
    }
    // Opposing traits never appear together
    const set = new Set(p.traitTags);
    const pairs: [string, string][] = [
      ['Introvert', 'Extrovert'],
      ['Loyal', 'Cheater'],
      ['Calm', 'Angry'],
      ['Generous', 'Stingy'],
      ['Funny', 'Serious'],
      ['Religious', 'Not Religious'],
      ['Hardworking', 'Lazy'],
      ['Romantic', 'Cold'],
      ['Honest', 'Liar'],
      ['Brave', 'Shy'],
    ];
    for (const [a, b] of pairs) {
      assert.ok(!(set.has(a as never) && set.has(b as never)), `Contradicting traits ${a} & ${b}`);
    }
  }

  // Calling ensureContacts again MUST return identical saved stats (never reroll)
  const contacts2 = ensureContacts(sim);
  assert.equal(contacts2[0].npcStats!.coreStats.smarts, contacts1[0].npcStats!.coreStats.smarts);
  assert.equal(contacts2[0].npcStats!.coreStats.looks, contacts1[0].npcStats!.coreStats.looks);
  assert.deepEqual(contacts2[0].npcStats!.traitTags, contacts1[0].npcStats!.traitTags);
});

test('Realistic normal distribution: most 40-65, low-Smarts and average looks exist, rare gems ~2%', () => {
  let rareCount = 0;
  let dumbCount = 0;
  let plainCount = 0;
  let highLooksCount = 0;
  let depressionCount = 0;
  const N = 1000;

  for (let i = 0; i < N; i++) {
    const p = generateNpcIndividualProfile(`dist_${i}`, { npcAge: 28, gender: i % 2 === 0 ? 'Female' : 'Male' });
    if (p.isRareGem) rareCount++;
    if (p.coreStats.smarts <= 35) dumbCount++;
    if (p.coreStats.looks <= 50) plainCount++;
    if (p.coreStats.looks >= 85) highLooksCount++;
    if (p.mentalHealthState.conditions.includes('Depression')) depressionCount++;
  }

  assert.ok(rareCount >= 5 && rareCount <= 45, `Rare gems should be ~2% (got ${rareCount}/${N})`);
  assert.ok(dumbCount >= 80, `Should have realistic dumb population (got ${dumbCount}/${N})`);
  assert.ok(plainCount >= 300, `Should have realistic average/plain looks (got ${plainCount}/${N})`);
  assert.ok(highLooksCount <= 80, `High looks 85+ should be uncommon (got ${highLooksCount}/${N})`);
  assert.ok(depressionCount >= 40 && depressionCount <= 180, `Depression should be realistic % (got ${depressionCount}/${N})`);
});

test('Mental health privacy gating: strangers show Mood only; close bond or diagnosed reveals conditions', () => {
  const base = generateNpcIndividualProfile('privacy_npc', { npcAge: 27, gender: 'Female' });
  base.mentalHealthState = {
    conditions: ['Depression', 'Anxiety'],
    diagnosed: false,
    inTherapy: false,
    severity: 55,
  };

  const stranger = {
    id: 's1',
    name: 'Random Person',
    relation: 'Acquaintance',
    group: 'Friends',
    status: 25,
    trust: 20,
    npcStats: base,
  };
  assert.equal(getVisibleMentalConditions(stranger).canSeeConditions, false);

  const closeFriend = { ...stranger, status: 80, trust: 75 };
  assert.equal(getVisibleMentalConditions(closeFriend).canSeeConditions, true);
  assert.deepEqual(getVisibleMentalConditions(closeFriend).conditions, ['Depression', 'Anxiety']);

  const diagnosedStranger = {
    ...stranger,
    npcStats: { ...base, mentalHealthState: { ...base.mentalHealthState, diagnosed: true } },
  };
  assert.equal(getVisibleMentalConditions(diagnosedStranger).canSeeConditions, true);
});

test('Traits affect behaviour: angry/jealous, stingy/generous, lazy/hardworking, low-Smarts speech & dating', () => {
  const base = generateNpcIndividualProfile('behav_1', { npcAge: 29, gender: 'Male' });

  const angryJealous = { ...base, traitTags: ['Angry', 'Cheater', 'Stingy'] as const, coreStats: { ...base.coreStats, jealousy: 80, kindness: 30, smarts: 28, looks: 25 } };
  const calmGenerous = { ...base, traitTags: ['Calm', 'Loyal', 'Generous', 'Hardworking'] as const, wealthTier: 'Rich' as const, coreStats: { ...base.coreStats, jealousy: 20, kindness: 85, smarts: 78, looks: 85 } };

  assert.ok(getNpcFightChanceModifier({ ...angryJealous, traitTags: [...angryJealous.traitTags] }) > getNpcFightChanceModifier({ ...calmGenerous, traitTags: [...calmGenerous.traitTags] }));
  assert.equal(willNpcPayForBraai({ ...angryJealous, traitTags: [...angryJealous.traitTags] }), false);
  assert.equal(willNpcPayForBraai({ ...calmGenerous, traitTags: [...calmGenerous.traitTags] }), true);
  assert.ok(getNpcMoneyHelpChance({ ...calmGenerous, traitTags: [...calmGenerous.traitTags] }) > getNpcMoneyHelpChance({ ...angryJealous, traitTags: [...angryJealous.traitTags] }));
  assert.ok(getCoworkerMissWorkChance({ ...base, traitTags: ['Lazy'] }) > getCoworkerMissWorkChance({ ...calmGenerous, traitTags: [...calmGenerous.traitTags] }));

  assert.equal(canNpcGetHighJob({ ...angryJealous, traitTags: [...angryJealous.traitTags] }), false);
  assert.equal(canNpcGetHighJob({ ...calmGenerous, traitTags: [...calmGenerous.traitTags] }), true);
  assert.ok(getDatingDifficultyMultiplier(25) < getDatingDifficultyMultiplier(85));

  const txt = stylizeNpcDialogueForStats('Because tomorrow you definitely need money friend', { ...angryJealous, traitTags: [...angryJealous.traitTags] });
  assert.match(txt, /coz|tomoro|defnitly|muny|frend/i);
});

test('Stats evolve on Age Up: untreated Depression drops Happiness/Energy, Therapy heals, Fertility follows age', () => {
  assert.equal(computeFertilityForAge(12, 'Female', 70), 0);
  assert.equal(computeFertilityForAge(55, 'Female', 70), 0);
  assert.ok(computeFertilityForAge(24, 'Female', 60) > computeFertilityForAge(40, 'Female', 60));

  const depressed = generateNpcIndividualProfile('dep_1', { npcAge: 30, gender: 'Female' });
  depressed.coreStats.happiness = 60;
  depressed.coreStats.energy = 60;
  depressed.mentalHealthState = {
    conditions: ['Depression'],
    diagnosed: true,
    inTherapy: false,
    severity: 55,
  };

  const worsened = ageUpNpcProfile(depressed, 31, 'Female', 1, () => 0.5);
  assert.ok(worsened.coreStats.happiness < 60, 'Untreated depression should lower happiness');
  assert.ok(worsened.coreStats.energy < 60, 'Untreated depression should lower energy');

  const shocked = applyNpcLifeShock(worsened, 'death');
  assert.ok(shocked.coreStats.mentalHealth < worsened.coreStats.mentalHealth);

  const treated = applyNpcSupportAction(shocked, 'therapy');
  assert.equal(treated.mentalHealthState.inTherapy, true);
  assert.equal(treated.mentalHealthState.diagnosed, true);
  assert.ok(treated.coreStats.mentalHealth > shocked.coreStats.mentalHealth);

  const older = ageUpNpcProfile(treated, 72, 'Female', 1, () => 0.5);
  assert.ok(older.coreStats.health < treated.coreStats.health, 'Health should decline at age 72');

  // Player profile & live ageUpLife integration check
  let sim = createInitialLife();
  sim.money = 5000;
  sim.contacts = ensureContacts(sim);
  const firstId = sim.contacts[0].id;
  const th = performDeepRelationshipAction(sim, firstId, 'fund_therapy');
  assert.equal(th.ok, true);
  assert.equal(th.state.contacts![0].npcStats!.mentalHealthState.inTherapy, true);
  const aged = ageUpLife(th.state).state;
  assert.ok(aged.contacts![0].npcStats!.lastUpdatedAtAge >= 0);

  const playerProf = buildPlayerIndividualProfile(aged);
  assert.ok(playerProf.traitTags.length >= 3 && playerProf.traitTags.length <= 5);
  assert.ok(ensureNpcIndividualStats(aged.contacts![0], aged.age).coreStats.health >= 0);
});
