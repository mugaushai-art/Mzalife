import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialLife } from '../game/mylife';
import {
  createOfficeInterviewSession,
  isWorkplaceCooldownActive,
  resolveInterviewDecision,
  submitInterviewPitch,
} from '../game/officeInterviewEngine';
import { performBossAction } from '../game/devicesAndWorkplace';

function makeBokangAucklandSim(bossPersonality: 'Strict' | 'Kind' | 'Corrupt' = 'Strict') {
  const sim = createInitialLife();
  sim.id = 'bokang_office';
  sim.name = 'Bokang Mokoena';
  sim.age = 29;
  sim.money = 12000;
  sim.stats.happiness = 70;
  sim.job = {
    id: 'job_actor_ap',
    title: 'TV Extra',
    workplace: 'Auckland Park Sets',
    sector: 'Entertainment' as NonNullable<typeof sim.job>['sector'],
    monthlySalary: 5367,
    hoursPerWeek: 40,
    promotions: 0,
  };
  sim.jobMonthsWorked = 96; // 8 years service
  sim.jobWarnings = 0;
  sim.workPerformance = 100;
  sim.bossName = 'Mr Kruger';
  sim.bossMood = 'Strict';
  sim.coworkers = [
    {
      id: 'cw_lerato',
      name: 'Lerato Mokoena',
      role: 'Co-Star',
      race: 'Black',
      gender: 'Female',
      personality: 'Ambitious, Jealous',
      traits: ['Ambitious', 'Jealous'],
      mood: 'Neutral',
      relation: 42,
      isRival: true,
    },
    {
      id: 'cw_naledi',
      name: 'Naledi Khumalo',
      role: 'Script Assistant',
      race: 'Black',
      gender: 'Female',
      personality: 'Kind, Loyal',
      traits: ['Kind', 'Loyal'],
      mood: 'Happy',
      relation: 78,
    },
    {
      id: 'cw_sipho',
      name: 'Sipho Dlamini',
      role: 'Sound Technician',
      race: 'Black',
      gender: 'Male',
      personality: 'Funny, Gossipy',
      traits: ['Funny', 'Gossipy'],
      mood: 'Calm',
      relation: 55,
    },
  ];
  sim.workplaceMeta = {
    jobKey: 'auckland park sets::tv extra',
    companyName: 'Auckland Park Sets',
    bossPersonality,
    bossRelation: 88,
    overtimeHoursThisPeriod: 12,
    overtimePayThisPeriod: 600,
    unpaidSickDaysThisPeriod: 0,
    sickDeductionThisPeriod: 0,
    sickDaysTakenThisYear: 0,
    actionCount: 3,
    nickname: null,
    hrCases: [],
    union: {
      joined: false,
      unionName: 'SAG-Mzansi (Performers Guild)',
      monthlyDues: 110,
      stewardName: 'Thabo Nkosi',
      supportLevel: 55,
    },
  };
  return sim;
}

test('Strict Mr Kruger promotion interview opens office scene, mentions Bokang and Lerato, and reacts to bad pitches by denying', () => {
  const sim = makeBokangAucklandSim('Strict');
  const started = createOfficeInterviewSession(sim, 'promotion');
  assert.equal(started.ok, true);
  if (!started.ok) return;

  assert.match(started.session.bossOpeningLine, /Mr Kruger/);
  assert.match(started.session.bossOpeningLine, /Bokang/);
  assert.match(started.session.bossOpeningLine, /Lerato/);
  assert.equal(started.session.maxRounds, 2);

  // Pick two risky/bad pitches for Strict boss
  const r1 = submitInterviewPitch(started.session, 'threaten_leave', () => 0.9);
  assert.equal(r1.bossFace, 'Annoyed');
  assert.equal(r1.step, 'pitch');

  const r2 = submitInterviewPitch(r1, 'personal_plea', () => 0.9);
  assert.equal(r2.step, 'decision');
  assert.ok(
    r2.outcome?.kind === 'denied_budget' || r2.outcome?.kind === 'denied_rival',
    `Expected denial from strict boss after bad pitches, got ${r2.outcome?.kind}`
  );

  const resolved = resolveInterviewDecision(sim, r2, 'denied_accept', () => 0.5);
  assert.equal(resolved.state.stats.happiness, 55); // -15 Mood
  assert.equal(resolved.state.workplaceMeta?.bossRelation, 93); // +5 Rel
  assert.equal(isWorkplaceCooldownActive(resolved.state, 'ask_promo'), true);
  const lastLog = resolved.state.logs[resolved.state.logs.length - 1];
  assert.equal(lastLog.workplaceTag, 'Auckland Park Sets');
});

test('Strong pitches with 100% performance and 8 yrs service earn promotion and trigger team reactions', () => {
  const sim = makeBokangAucklandSim('Strict');
  const started = createOfficeInterviewSession(sim, 'promotion');
  assert.equal(started.ok, true);
  if (!started.ok) return;

  const r1 = submitInterviewPitch(started.session, 'results', () => 0.1);
  assert.equal(r1.bossFace, 'Impressed');
  const r2 = submitInterviewPitch(r1, 'loyalty', () => 0.1);
  assert.equal(r2.step, 'decision');
  assert.equal(r2.outcome?.kind, 'approved_now');

  const res = resolveInterviewDecision(sim, r2, 'accept_promo', () => 0.1);
  assert.equal(res.state.job?.title, 'Senior TV Extra');
  assert.ok((res.state.job?.monthlySalary ?? 0) > 5367);
  assert.equal(res.session.step, 'aftermath');
  assert.ok((res.session.aftermath?.workmateReactions.length ?? 0) >= 2);
  assert.ok(res.state.workplaceMeta?.nickname);
  const lastLog = res.state.logs[res.state.logs.length - 1];
  assert.equal(lastLog.workplaceTag, 'Auckland Park Sets');
});

test('Corrupt boss offers bribe option when performance is borderline', () => {
  const sim = makeBokangAucklandSim('Corrupt');
  sim.workPerformance = 70;
  sim.workplaceMeta!.bossRelation = 45;
  const started = createOfficeInterviewSession(sim, 'promotion');
  assert.equal(started.ok, true);
  if (!started.ok) return;

  const r1 = submitInterviewPitch(started.session, 'personal_plea', () => 0.5);
  const r2 = submitInterviewPitch(r1, 'results', () => 0.5);
  assert.equal(r2.outcome?.kind, 'corrupt_bribe');
  assert.ok((r2.outcome?.bribeCost ?? 0) > 0);
});

test('Raise interview counters percentage and yearly cooldown prevents repeat farming', () => {
  const sim = makeBokangAucklandSim('Kind');
  const started = createOfficeInterviewSession(sim, 'raise');
  assert.equal(started.ok, true);
  if (!started.ok) return;

  const r1 = submitInterviewPitch(started.session, 'results', () => 0.1);
  assert.equal(r1.step, 'decision');
  assert.equal(r1.outcome?.kind, 'raise_offer');
  assert.ok([5, 12, 15].includes(r1.outcome?.offerPct ?? 0));

  const accepted = resolveInterviewDecision(sim, r1, 'raise_accept', () => 0.1);
  assert.ok((accepted.state.job?.monthlySalary ?? 0) > 5367);
  assert.equal(isWorkplaceCooldownActive(accepted.state, 'ask_raise'), true);

  // Repeat raise interview in same year is blocked
  const blocked = createOfficeInterviewSession(accepted.state, 'raise');
  assert.equal(blocked.ok, false);

  // Work harder cooldown works when enforceCooldown = true, resets next age
  const wh1 = performBossAction(sim, 'work_harder', () => 0.9, true);
  assert.equal(wh1.ok, true);
  assert.equal(wh1.state.logs[wh1.state.logs.length - 1].workplaceTag, 'Auckland Park Sets');
  const wh2 = performBossAction(wh1.state, 'work_harder', () => 0.9, true);
  assert.equal(wh2.ok, false);
  const nextYear = { ...wh1.state, age: wh1.state.age + 1 };
  const wh3 = performBossAction(nextYear, 'work_harder', () => 0.9, true);
  assert.equal(wh3.ok, true);
});
