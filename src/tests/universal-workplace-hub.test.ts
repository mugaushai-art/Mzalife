import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialLife } from '../game/mylife';
import {
  advanceHrCase,
  calculateMonthlyPayslip,
  hydrateWorkplaceForSim,
  openHrCase,
  performBossAction,
  performWorkmateAction,
  toggleUnionMembership,
} from '../game/devicesAndWorkplace';
import { ensureWorkplacePeople } from '../game/universalWorkplaceEngine';

function makeJobSim(id: string, title: string, workplace: string, sector: string, salary: number) {
  const sim = createInitialLife();
  sim.id = id;
  sim.age = 25;
  sim.money = 5000;
  sim.job = {
    id: `job_${id}`,
    title,
    workplace,
    sector: sector as NonNullable<typeof sim.job>['sector'],
    monthlySalary: salary,
    hoursPerWeek: 40,
    promotions: 0,
  };
  sim.bossName = undefined;
  sim.coworkers = [];
  sim.workplaceMeta = undefined;
  return sim;
}

test('3 different jobs (cashier, teacher, police) generate unique bosses, 3-6 workmates, and sector unions', () => {
  const cashier = ensureWorkplacePeople(
    makeJobSim('j1', 'Cashier', 'Shoprite Soweto', 'Retail', 5200)
  );
  const teacher = ensureWorkplacePeople(
    makeJobSim('j2', 'Teacher', 'Pretoria Boys High', 'Education', 22000)
  );
  const police = ensureWorkplacePeople(
    makeJobSim('j3', 'Police Constable', 'SAPS Sunnyside', 'Public Service', 18500)
  );

  for (const w of [cashier, teacher, police]) {
    assert.ok(w.bossName.length > 3);
    assert.ok(w.coworkers.length >= 3 && w.coworkers.length <= 6);
    assert.ok(w.coworkers.every((c) => c.traits.length >= 1 && c.mood));
  }
  assert.ok(cashier.meta.union.unionName.includes('SACCAWU'));
  assert.ok(teacher.meta.union.unionName.includes('SADTU'));
  assert.ok(police.meta.union.unionName.includes('POPCRU'));
  assert.notEqual(cashier.coworkers[0].name, teacher.coworkers[0].name);
});

test('Migrates Bokang at Auckland Park Sets preserving Mr Kruger, 100% perf, and R5,367 salary', () => {
  const bokang = makeJobSim('bokang_1', 'TV Background Extra', 'Auckland Park Sets', 'Entertainment', 5367);
  bokang.name = 'Bokang';
  bokang.bossName = 'Mr Kruger';
  bokang.workPerformance = 100;
  bokang.coworkers = [];

  const hydrated = hydrateWorkplaceForSim(bokang);
  assert.equal(hydrated.bossName, 'Mr Kruger');
  assert.equal(hydrated.workPerformance, 100);
  assert.equal(hydrated.job!.monthlySalary, 5367);
  assert.ok((hydrated.coworkers?.length ?? 0) >= 3);
});

test('Work Harder 5 times triggers at least 3 named-person incidents and tracks overtime on Payslip', () => {
  let sim = hydrateWorkplaceForSim(
    makeJobSim('wh_test', 'Cashier', 'Shoprite Sandton', 'Retail', 6000)
  );
  let incidentCount = 0;
  for (let i = 0; i < 5; i++) {
    const res = performBossAction(sim, 'work_harder', () => (i < 4 ? 0.2 : 0.95));
    assert.equal(res.ok, true);
    sim = res.state;
    if (res.incident) {
      incidentCount++;
      assert.ok(res.incident.chips.length > 0, 'Incident must show Rel change chips');
    }
  }
  assert.ok(incidentCount >= 3, `Expected >= 3 incidents out of 5 Work Harder actions, got ${incidentCount}`);
  const slip = calculateMonthlyPayslip(sim)!;
  assert.ok(slip.overtimeMonthly > 0, 'Work Harder should add overtime to Payslip');
});

test('Workmates reach Work Friend (80+) -> Contacts, or Work Enemy (<20), and Angry boss denies raise', () => {
  let sim = hydrateWorkplaceForSim(
    makeJobSim('wm_test', 'Nurse', 'Baragwanath Hospital', 'Health', 19000)
  );
  const mateName = sim.coworkers![0].name;
  sim.coworkers![0].relation = 72;
  const braai = performWorkmateAction(sim, mateName, 'invite_braai');
  assert.equal(braai.ok, true);
  assert.ok(braai.state.coworkers![0].relation >= 80);
  assert.equal(braai.state.coworkers![0].isWorkFriend, true);
  assert.ok((braai.state.contacts ?? []).some((c) => c.name === mateName));

  const rivalName = braai.state.coworkers![1].name;
  braai.state.coworkers![1].relation = 25;
  const rep = performWorkmateAction(braai.state, rivalName, 'report_boss');
  assert.ok(rep.state.coworkers![1].relation < 20);
  assert.equal(rep.state.coworkers![1].isWorkEnemy, true);

  rep.state.bossMood = 'Angry';
  const prevBossRel = rep.state.workplaceMeta!.bossRelation;
  const raise = performBossAction(rep.state, 'ask_raise', () => 0.1);
  assert.ok(raise.title.includes('Denied'));
  assert.equal(raise.state.workplaceMeta!.bossRelation, Math.max(0, prevBossRel - 10));
});

test('HR case chain progresses Complaint -> Meeting -> Outcome, and Union adds dues to Payslip', () => {
  let sim = hydrateWorkplaceForSim(
    makeJobSim('hr_test', 'Teacher', 'Soweto High', 'Education', 21000)
  );
  const uRes = toggleUnionMembership(sim);
  assert.equal(uRes.ok, true);
  sim = uRes.state;
  const slip = calculateMonthlyPayslip(sim)!;
  assert.ok(slip.unionDuesMonthly > 0, 'Union dues should appear on payslip');

  const opened = openHrCase(sim, 'dispute', 'Unpaid overtime shifts', sim.bossName);
  assert.equal(opened.ok, true);
  const caseId = opened.state.workplaceMeta!.hrCases[0].id;
  assert.equal(opened.state.workplaceMeta!.hrCases[0].stage, 'complaint');

  const step2 = advanceHrCase(opened.state, caseId);
  assert.equal(step2.state.workplaceMeta!.hrCases[0].stage, 'meeting');

  const step3 = advanceHrCase(step2.state, caseId);
  assert.equal(step3.state.workplaceMeta!.hrCases[0].stage, 'outcome');
  assert.ok(Boolean(step3.state.workplaceMeta!.hrCases[0].outcomeText));
});
