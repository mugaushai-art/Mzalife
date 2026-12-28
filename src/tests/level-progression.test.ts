import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ageUpLife,
  buyCarListing,
  buyHouseListing,
  buyStockShares,
  checkJobGate,
  createInitialLife,
  ensureLegacyJobQualifiedOnState,
  getFieldProgress,
  isFieldQualified,
  MAX_STUDY_SESSIONS_PER_PERIOD,
  SA_CARS,
  SA_HOUSES,
  SA_JOBS,
  SA_STOCKS,
  studyQualificationField,
  writeQualificationExam,
} from '../game/mylife';

function makeAliveAt(age: number, smarts = 70) {
  const s = createInitialLife();
  s.age = age;
  s.months = 0;
  s.money = 5_000_000;
  s.stats.smarts = smarts;
  s.stats.happiness = 75;
  s.stats.health = 85;
  s.qualifiedFields = [];
  s.studyProgressByField = {};
  s.studySessionsUsedThisPeriod = 0;
  s.lastLevelUnlockLoggedAge = age;
  return s;
}

const doctorJob =
  SA_JOBS.find((j) => /doctor/i.test(j.title) && !/traditional|witch/i.test(j.title)) ??
  {
    id: 'test_doctor',
    title: 'Medical Doctor',
    sector: 'Healthcare',
    minAge: 25,
    requiredCourseId: 'course_medicine_mbchb',
    requiredQualIds: ['bach_mbchb_medicine'],
  };

const entryJob =
  SA_JOBS.find((j) => j.id === 'cleaner' || /cashier|retail|receptionist/i.test(j.title)) ??
  {
    id: 'test_cashier',
    title: 'Retail Cashier',
    sector: 'Retail',
    minAge: 18,
  };

test('Gate 1: Age 5 blocks Doctor, entry jobs, cars, houses, and stocks', () => {
  const sim = makeAliveAt(5);

  const docGate = checkJobGate(sim, doctorJob);
  assert.equal(docGate.state, 'locked_age');
  assert.equal(docGate.statusText, `🔒 Locked - Age ${docGate.unlockAge}`);
  assert.ok(docGate.unlockAge >= 18);

  const entryGate = checkJobGate(sim, entryJob);
  assert.equal(entryGate.state, 'locked_age');
  assert.equal(entryGate.statusText, `🔒 Locked - Age ${entryGate.unlockAge}`);

  const carRes = buyCarListing(sim, SA_CARS[0]);
  assert.equal(carRes.ok, false);
  assert.match(carRes.msg, /Age 21/i);

  const houseRes = buyHouseListing(sim, SA_HOUSES[0]);
  assert.equal(houseRes.ok, false);
  assert.match(houseRes.msg, /Age 25/i);

  const stockRes = buyStockShares(sim, SA_STOCKS[0].id, 1);
  assert.equal(stockRes.ok, false);
  assert.match(stockRes.msg, /Age 18/i);
});

test('Gate 2: Age 25 without studying blocks Doctor and cars without Learners and stocks without Finance', () => {
  const sim = makeAliveAt(25);

  const docGate = checkJobGate(sim, doctorJob);
  assert.equal(docGate.state, 'needs_study');
  assert.equal(docGate.requiredField, 'Medicine');
  assert.equal(docGate.progressPct, 0);
  assert.match(docGate.statusText, /Study to Qualify - Medicine 0%/);

  const carRes = buyCarListing(sim, SA_CARS[0]);
  assert.equal(carRes.ok, false);
  assert.match(carRes.msg, /Learner's/i);

  const stockRes = buyStockShares(sim, SA_STOCKS[0].id, 1);
  assert.equal(stockRes.ok, false);
  assert.match(stockRes.msg, /Finance/i);

  const houseRes = buyHouseListing(sim, SA_HOUSES[0]);
  assert.equal(houseRes.ok, true);
});

test('Study mechanics enforce 2 sessions per 6 months, reset on ageUpLife, and advance progress', () => {
  let sim = makeAliveAt(25, 80);

  const s1 = studyQualificationField(sim, 'Medicine', () => 0.5);
  assert.equal(s1.ok, true);
  assert.ok(s1.progressPct >= 8 && s1.progressPct <= 28);
  assert.match(s1.msg, /I studied Medicine/i);
  assert.equal(s1.state.stats.happiness, sim.stats.happiness - 2);
  assert.equal(s1.state.stats.smarts, sim.stats.smarts + 1);
  sim = s1.state;

  const s2 = studyQualificationField(sim, 'Medicine', () => 0.5);
  assert.equal(s2.ok, true);
  assert.ok(s2.progressPct > s1.progressPct);
  sim = s2.state;

  assert.equal(sim.studySessionsUsedThisPeriod, MAX_STUDY_SESSIONS_PER_PERIOD);
  const s3 = studyQualificationField(sim, 'Medicine', () => 0.5);
  assert.equal(s3.ok, false);
  assert.equal(s3.tired, true);
  assert.match(s3.msg, /Tired/i);

  sim = ageUpLife(sim).state;
  assert.equal(sim.studySessionsUsedThisPeriod, 0);

  const s4 = studyQualificationField(sim, 'Medicine', () => 0.5);
  assert.equal(s4.ok, true);
  assert.ok(s4.progressPct > s2.progressPct);
});

test('Final exam at 100%: pass qualifies permanently, fail drops to 70% and retries', () => {
  let sim = makeAliveAt(26, 85);
  sim.studyProgressByField = { Medicine: 100 };

  const readyGate = checkJobGate(sim, doctorJob);
  assert.equal(readyGate.state, 'ready_exam');
  assert.match(readyGate.statusText, /Ready for Final Exam: Medicine/);

  // Force fail (roll = 0.99 -> 99 > passChance max 96)
  const failRes = writeQualificationExam(sim, 'Medicine', () => 0.99);
  assert.equal(failRes.passed, false);
  assert.equal(failRes.progressPct, 70);
  assert.equal(getFieldProgress(failRes.state, 'Medicine'), 70);
  assert.equal(isFieldQualified(failRes.state, 'Medicine'), false);

  // Bring back to 100% and force pass (roll = 0.05 -> 5 <= passChance)
  sim = { ...failRes.state, studyProgressByField: { Medicine: 100 } };
  const passRes = writeQualificationExam(sim, 'Medicine', () => 0.05);
  assert.equal(passRes.passed, true);
  assert.equal(isFieldQualified(passRes.state, 'Medicine'), true);
  assert.match(passRes.state.pendingQualificationToast ?? '', /Qualification Unlocked: Medicine/);

  const qualifiedGate = checkJobGate(passRes.state, doctorJob);
  assert.equal(qualifiedGate.state, 'qualified');
  assert.equal(qualifiedGate.statusText, '✅ Qualified - Apply');
});

test('Old save safety: existing Age 35 Medical Doctor is auto-qualified', () => {
  const legacy = makeAliveAt(35, 78);
  legacy.job = {
    id: doctorJob.id,
    title: 'Medical Doctor',
    sector: 'Healthcare',
    monthlySalary: 65000,
    workplace: 'Netcare Hospital',
    hoursPerWeek: 50,
    promotions: 1,
  };
  legacy.qualifiedFields = [];

  const migratedFields = ensureLegacyJobQualifiedOnState(legacy);
  assert.ok(migratedFields.includes('Medicine'));

  legacy.qualifiedFields = migratedFields;
  const docGate = checkJobGate(legacy, doctorJob);
  assert.equal(docGate.state, 'active');
  assert.equal(docGate.statusText, '⭐ Current Job');
});

test('Age-up milestone emits Level Unlocked log and toast once without auto-qualifying', () => {
  let sim = makeAliveAt(17, 70);
  sim.months = 6;
  sim.lastLevelUnlockLoggedAge = 16;

  sim = ageUpLife(sim).state;
  assert.equal(sim.age, 18);
  assert.ok(sim.pendingLevelUnlockToast);
  assert.equal(sim.pendingLevelUnlockToast?.age, 18);
  assert.ok(
    sim.logs.some((l) => /Level Unlocked: Age 18!/i.test(l.text)),
    'Expected Level Unlocked: Age 18! log line'
  );
  // Never auto-qualifies Finance or Learners on birthday
  assert.equal(isFieldQualified(sim, 'Finance'), false);
  assert.equal(isFieldQualified(sim, 'Learners'), false);
});
