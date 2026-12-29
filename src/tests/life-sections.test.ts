import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialLife } from '../game/mylife';
import {
  LIFE_SECTIONS,
  getFloatingPillarShortcuts,
  getSectionButtonMeta,
  inferSectionIdFromAction,
  resolveLogSectionId,
} from '../game/lifeSections';

test('Work Harder, Gym workout, Football training, and Talk to Mama resolve to correct Back to pills', () => {
  const sim = createInitialLife();
  sim.age = 24;
  sim.job = {
    id: 'job_1',
    title: 'TV Extra',
    workplace: 'Auckland Park Sets',
    sector: 'Entertainment' as NonNullable<typeof sim.job>['sector'],
    monthlySalary: 5367,
    hoursPerWeek: 40,
    promotions: 0,
  };

  // Work Harder
  const workId = resolveLogSectionId({ text: 'Age 24: [Workplace] You worked harder (+4h overtime).' });
  assert.equal(workId, 'work');
  const workMeta = getSectionButtonMeta(sim, workId!, 'Auckland Park Sets');
  assert.equal(workMeta?.emoji, '💼');
  assert.equal(workMeta?.label, 'Back to Auckland Park Sets');

  // Activities pill
  const actMeta = getSectionButtonMeta(sim, 'activities');
  assert.equal(actMeta?.emoji, '🎯');
  assert.equal(actMeta?.label, 'Back to Activities');

  // Gym workout
  const gymId = inferSectionIdFromAction('Gym Workout', 'You lifted weights and ran cardio.');
  assert.equal(gymId, 'gym');
  const gymMeta = getSectionButtonMeta(sim, gymId!);
  assert.equal(gymMeta?.emoji, '🏋️');
  assert.equal(gymMeta?.label, 'Back to Gym');

  // Football training
  const footId = inferSectionIdFromAction('Play Football', 'Solid football training session.');
  assert.equal(footId, 'football');
  const footMeta = getSectionButtonMeta(sim, footId!);
  assert.equal(footMeta?.emoji, '⚽');
  assert.equal(footMeta?.label, 'Back to Football');

  // Talk to Mama
  const famId = inferSectionIdFromAction('Talk to Mama', 'Mama gave you warm advice.');
  assert.equal(famId, 'family');
  const famMeta = getSectionButtonMeta(sim, famId!);
  assert.equal(famMeta?.emoji, '👨‍👩‍👧');
  assert.equal(famMeta?.label, 'Back to Family');
});

test('All 15 life sections exist in registry and resolve from realistic log entries', () => {
  const expected = [
    'work', 'activities', 'school', 'football', 'music', 'gym', 'dating', 'family',
    'clinic', 'shop', 'home', 'business', 'courses', 'church', 'police',
  ] as const;
  for (const id of expected) {
    assert.ok(LIFE_SECTIONS[id], `Missing section ${id}`);
  }

  assert.equal(resolveLogSectionId({ text: 'Recorded a track in the music studio.' }), 'music');
  assert.equal(resolveLogSectionId({ text: 'Booked a GP appointment at the private clinic.' }), 'clinic');
  assert.equal(resolveLogSectionId({ text: 'Attended Sunday service at church.' }), 'church');
  assert.equal(resolveLogSectionId({ text: 'Police pulled me over for a check.' }), 'police');
  assert.equal(resolveLogSectionId({ text: 'Enrolled in a short course certificate.' }), 'courses');
  assert.equal(resolveLogSectionId({ text: 'Went on a romantic date.' }), 'dating');
  assert.equal(resolveLogSectionId({ text: 'Restocked my tuck shop business.' }), 'business');
  assert.equal(resolveLogSectionId({ text: 'Bought groceries at Checkers.' }), 'shop');
  assert.equal(resolveLogSectionId({ text: 'Fixed the geyser in my house.' }), 'home');
  assert.equal(resolveLogSectionId({ text: 'Studied for my university exam.' }), 'school');
});

test('Fired job turns into Find Job fallback, and graduated school hides Back to School pill', () => {
  const sim = createInitialLife();
  sim.age = 30;
  sim.schoolDroppedOut = true;
  sim.isStudying = false;
  sim.collegeState = undefined;
  sim.job = null;

  const workMeta = getSectionButtonMeta(sim, 'work');
  assert.equal(workMeta?.label, 'Find Job');
  assert.equal(workMeta?.isFallback, true);

  const schoolMeta = getSectionButtonMeta(sim, 'school');
  assert.equal(schoolMeta, null);
});

test('Main shortcut pills row shows strictly 2 pills: Work/School/Find Job + Activities (no Partner pill)', () => {
  // Employed (even with partner, team, business) -> strictly 💼 Work + 🎯 Activities
  const emp = createInitialLife();
  emp.age = 26;
  emp.partner = 'Thandi';
  emp.footballSkill = 55;
  emp.ownedShops = [{ uid: 'b1' } as NonNullable<typeof emp.ownedShops>[number]];
  emp.job = {
    id: 'j1',
    title: 'Cashier',
    workplace: 'Shoprite',
    sector: 'Retail' as NonNullable<typeof emp.job>['sector'],
    monthlySalary: 5000,
    hoursPerWeek: 40,
    promotions: 0,
  };
  const empPills = getFloatingPillarShortcuts(emp);
  assert.equal(empPills.length, 2);
  assert.deepEqual(empPills.map((p) => p.label), ['Work', 'Activities']);

  // In school (unemployed) -> 🎒 School + 🎯 Activities
  const stu = createInitialLife();
  stu.age = 15;
  stu.schoolDroppedOut = false;
  stu.job = null;
  const stuPills = getFloatingPillarShortcuts(stu);
  assert.equal(stuPills.length, 2);
  assert.deepEqual(stuPills.map((p) => p.label), ['School', 'Activities']);

  // Unemployed adult -> 💼 Find Job + 🎯 Activities
  const unemp = createInitialLife();
  unemp.age = 30;
  unemp.schoolDroppedOut = true;
  unemp.job = null;
  const unempPills = getFloatingPillarShortcuts(unemp);
  assert.equal(unempPills.length, 2);
  assert.deepEqual(unempPills.map((p) => p.label), ['Find Job', 'Activities']);
});
