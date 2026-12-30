import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  CAREER_WORLD_SCENARIOS,
  pickCareerScenario,
  resolveCareerScenarioChoice,
  resolveSoccerJobRole,
} from '../game/careerWorld.ts';
import { buyHouseListing, createInitialLife, getCurrentHouseLabel } from '../game/mylife.ts';
import { getHomePropertyMeta } from '../game/familyEngine.ts';
import {
  applyHomeActionEventChoice,
  HOME_ACTION_EVENTS,
  isHomeActionUsedThisPeriod,
  markHomeActionUsed,
  rollHomeActionEvent,
} from '../game/homeActionEvents.ts';
import {
  applyCommunityEncounterChoice,
  COMMUNITY_ENCOUNTERS,
  interactWithCommunityPerson,
  pickCommunityEncounter,
} from '../game/communitySystem.ts';

function run(name: string, fn: () => void) {
  fn();
  console.log(`✅ ${name}`);
}

run('1. Referee strictly receives referee-only events (never player/coach events)', () => {
  const sim = createInitialLife();
  sim.age = 28;
  sim.job = {
    id: 'soccer_ref',
    title: 'Football Referee',
    workplace: 'SAFA Regional League',
    monthlySalary: 3500,
    sector: 'Sport',
    promotions: 0,
  };
  assert.equal(resolveSoccerJobRole(sim), 'referee');

  for (let i = 0; i < 40; i++) {
    const picked = pickCareerScenario(sim);
    assert.ok(picked, 'Referee should always receive a scenario');
    assert.equal(picked!.worldId, 'soccer');
    assert.ok(picked!.soccerRoles?.includes('referee'), `Unexpected scenario ${picked!.id}`);
    assert.ok(!['cw_soccer_benched', 'cw_soccer_injury', 'cw_soccer_transfer'].includes(picked!.id));
  }

  const derby = CAREER_WORLD_SCENARIOS.find((s) => s.id === 'cw_ref_soweto_derby');
  assert.ok(derby, 'Exact Soweto Derby Referee event must exist');
  assert.equal(derby!.title, 'SOWETO DERBY - YOU ARE THE REFEREE');
  assert.equal(derby!.choices.length, 3);
  assert.match(derby!.description, /VAR in your ear/i);

  const res = resolveCareerScenarioChoice(structuredClone(sim), 'cw_ref_soweto_derby', 'no_pen_yellow');
  assert.equal(res.handled, true);
  assert.match(res.logText, /Integrity \+20/i);
});

run('2. Soccer player and coach are strictly isolated from referee events', () => {
  const player = createInitialLife();
  player.age = 22;
  player.job = {
    id: 'soccer_player',
    title: 'PSL Striker',
    workplace: 'Soweto FC',
    monthlySalary: 45000,
    sector: 'Sport',
    promotions: 0,
  };
  assert.equal(resolveSoccerJobRole(player), 'player');
  for (let i = 0; i < 20; i++) {
    const picked = pickCareerScenario(player);
    assert.ok(picked?.soccerRoles?.includes('player'));
  }

  const coach = structuredClone(player);
  coach.job = { ...coach.job!, id: 'soccer_coach', title: 'Head Coach' };
  assert.equal(resolveSoccerJobRole(coach), 'coach');
  for (let i = 0; i < 20; i++) {
    const picked = pickCareerScenario(coach);
    assert.ok(picked?.soccerRoles?.includes('coach'));
  }
});

run('3. Housing unlocks at Age 18 (not 25) and shows Parents House until moved out', () => {
  const sim = createInitialLife();
  sim.birthplace = 'Sandton';
  sim.age = 17;
  sim.money = 5_000_000;
  const dummyHouse = {
    id: 'h_test',
    name: 'Sandton Townhouse',
    location: 'Sandton',
    provinceId: 'gauteng' as const,
    bedrooms: 2,
    price: 800000,
    happinessBoost: 15,
    healthBoost: 5,
  };
  const denied = buyHouseListing(sim, dummyHouse);
  assert.equal(denied.ok, false);
  assert.match(denied.msg, /Age 18/);

  sim.age = 18;
  assert.match(getCurrentHouseLabel(sim), /Parents' House in Sandton - Living with Parents - Free/);
  assert.equal(getHomePropertyMeta(sim).name, "Parents' House");

  const bought = buyHouseListing(sim, dummyHouse);
  assert.equal(bought.ok, true);
  assert.ok((bought.state.ownedHouses ?? []).length === 1);
});

run('4. Home actions enforce 1 per Grow Age cooldown and 30% non-repeating event pool', () => {
  let sim = createInitialLife();
  sim.age = 20;
  sim.months = 0;
  assert.equal(isHomeActionUsedThisPeriod(sim, 'sleep'), false);
  sim = markHomeActionUsed(sim, 'sleep');
  assert.equal(isHomeActionUsedThisPeriod(sim, 'sleep'), true);
  assert.equal(isHomeActionUsedThisPeriod(sim, 'cook'), false);

  // Advance age resets cooldowns
  const aged = { ...sim, age: 21, months: 0 };
  assert.equal(isHomeActionUsedThisPeriod(aged, 'sleep'), false);

  // Force event roll (< 0.30)
  const evt1 = rollHomeActionEvent(sim, 'sleep', () => 0.1);
  assert.ok(evt1, 'Roll < 0.30 should trigger an event');
  assert.equal(rollHomeActionEvent(sim, 'sleep', () => 0.5), null, 'Roll >= 0.30 should be normal outcome');

  // Anti-repeat check
  const withLast = { ...sim, lastHomeEventId: evt1!.id };
  const evt2 = rollHomeActionEvent(withLast, 'sleep', () => 0.1);
  assert.ok(evt2 && evt2.id !== evt1!.id, 'Should not repeat same event twice in a row');

  const applied = applyHomeActionEventChoice(sim, evt1!, evt1!.choices[0].id);
  assert.equal(applied.state.lastHomeEventId, evt1!.id);
  assert.ok(HOME_ACTION_EVENTS.some((e) => e.action === 'clean' && e.id === 'ha_clean_cockroach'));
  assert.ok(HOME_ACTION_EVENTS.some((e) => e.action === 'cook' && e.id === 'ha_cook_pap_burns'));
  assert.ok(HOME_ACTION_EVENTS.some((e) => e.action === 'shower' && e.id === 'ha_shower_cold'));
  assert.ok(HOME_ACTION_EVENTS.some((e) => e.action === 'chill' && e.id === 'ha_chill_psl_loss'));
});

run('5. NPC Society deleted from Activities & Community tracks only met people', () => {
  const activitiesSrc = fs.readFileSync('src/components/SimActivitiesPanel.tsx', 'utf8');
  assert.ok(!activitiesSrc.includes('NPC Society'), 'NPC Society button must be removed');
  assert.ok(activitiesSrc.includes("'Pets'") && activitiesSrc.includes("'Farming'") && activitiesSrc.includes("'Travel'"));

  const sim = createInitialLife();
  sim.age = 20;
  sim.money = 200;
  assert.equal((sim.communityPeople ?? []).length, 0);

  const enc = pickCommunityEncounter(sim, () => 0);
  assert.ok(COMMUNITY_ENCOUNTERS.length >= 5);

  const negChoice = enc.choices.find((c) => !c.addsToCommunity)!;
  const negRes = applyCommunityEncounterChoice(sim, enc, negChoice.id);
  assert.equal(negRes.addedPerson, null);
  assert.equal((negRes.state.communityPeople ?? []).length, 0);

  const posChoice = enc.choices.find((c) => c.addsToCommunity)!;
  const posRes = applyCommunityEncounterChoice(sim, enc, posChoice.id);
  assert.ok(posRes.addedPerson);
  assert.equal(posRes.state.communityPeople!.length, 1);

  const chatRes = interactWithCommunityPerson(posRes.state, posRes.addedPerson!.id, 'chat');
  assert.equal(chatRes.ok, true);
  assert.ok(chatRes.state.communityPeople![0].relationship > posRes.addedPerson!.relationship);
});

console.log('All referee/housing/home/community tests passed!');
