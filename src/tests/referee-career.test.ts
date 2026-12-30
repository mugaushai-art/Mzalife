import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createInitialLife } from '../game/mylife';
import { getSectionButtonMeta } from '../game/lifeSections';
import {
  advanceRefereeMatchAfterReaction,
  applyForRefereeCareer,
  applyRefereeSeasonReview,
  ensureRefereeYearSync,
  evaluateRefereeEligibility,
  finalizeRefereeMatch,
  generateRefereeFixtures,
  performRefereeHubAction,
  REFEREE_COURSE_COST,
  REFEREE_LEAGUES,
  REFEREE_MAX_MATCHES_PER_YEAR,
  REFEREE_SEASON_MATCHES,
  startRefereeMatch,
  submitMatchDecision,
} from '../game/refereeCareer';
import {
  REFEREE_INCIDENT_BANK,
  REQUIRED_CHAOS_IDS,
  TOTAL_BANK_INCIDENTS,
} from '../game/refereeMatchBank';

function makeSim(overrides: {
  age?: number;
  health?: number;
  smarts?: number;
  money?: number;
  hasCriminalRecord?: boolean;
}) {
  const sim = createInitialLife();
  sim.name = 'Bokang Mokoena';
  sim.age = overrides.age ?? 24;
  sim.months = 0;
  sim.stats.health = overrides.health ?? 85;
  sim.stats.smarts = overrides.smarts ?? 70;
  sim.money = overrides.money ?? 5000;
  sim.hasCriminalRecord = overrides.hasCriminalRecord ?? false;
  sim.job = null;
  return sim;
}

function playMatch(
  career: NonNullable<ReturnType<typeof makeSim>['refereeCareer']>,
  fixture: ReturnType<typeof generateRefereeFixtures>[number],
  correct: boolean
) {
  let match = startRefereeMatch(career, fixture);
  for (let i = 0; i < match.incidents.length; i++) {
    const inc = match.incidents[i];
    const choiceId = correct
      ? inc.correctChoiceId
      : inc.choices.find((c) => c.id !== inc.correctChoiceId && (c.spec?.accuracyCredit ?? 0) === 0)?.id ??
        inc.choices.find((c) => c.id !== inc.correctChoiceId)!.id;
    match = submitMatchDecision(match, choiceId);
    assert.equal(match.phase, 'reaction');
    match = advanceRefereeMatchAfterReaction(match);
  }
  assert.equal(match.phase, 'report');
  assert.ok(match.report);
  return match;
}

test('Exactly 3 leagues exist, NO Championship league, 8 decisions per match, and old 0920 removed', () => {
  const keys = Object.keys(REFEREE_LEAGUES).sort();
  assert.deepEqual(keys, ['motsepe', 'psl', 'regional']);
  for (const def of Object.values(REFEREE_LEAGUES)) {
    assert.equal(/championship/i.test(def.name), false);
    assert.equal(def.decisionsPerMatch, 8);
  }
  assert.equal(REFEREE_LEAGUES.regional.payPerMatch, 350);
  assert.equal(REFEREE_LEAGUES.regional.hasVar, false);
  assert.equal(REFEREE_LEAGUES.motsepe.payPerMatch, 1200);
  assert.equal(REFEREE_LEAGUES.motsepe.hasVar, false);
  assert.equal(REFEREE_LEAGUES.psl.payPerMatch, 18000);
  assert.equal(REFEREE_LEAGUES.psl.monthlyRetainer, 35000);
  assert.equal(REFEREE_LEAGUES.psl.hasVar, true);

  const catalog = fs.readFileSync(
    path.resolve('src/game/livingSocietyCatalogPart2.ts'),
    'utf8'
  );
  assert.equal(catalog.includes("code: '0920'"), false);
  assert.equal(/title:\s*'Referee match'/i.test(catalog), false);
});

test('50+ unique bank incidents including all 16 requested chaos events and grey dilemmas', () => {
  assert.ok(
    TOTAL_BANK_INCIDENTS >= 50,
    `Expected 50+ unique incidents, got ${TOTAL_BANK_INCIDENTS}`
  );
  const ids = new Set(REFEREE_INCIDENT_BANK.map((t) => t.id));
  assert.equal(ids.size, TOTAL_BANK_INCIDENTS, 'All incident IDs must be unique');

  for (const requiredId of REQUIRED_CHAOS_IDS) {
    assert.ok(ids.has(requiredId), `Missing required chaos incident: ${requiredId}`);
  }

  // Every incident has exactly 3 plausible choices
  for (const tpl of REFEREE_INCIDENT_BANK) {
    assert.equal(tpl.choices.length, 3, `${tpl.id} must have 3 choices`);
    for (const c of tpl.choices) {
      assert.ok(c.label.trim().length > 4);
      assert.ok(c.subtitle.trim().length > 4);
    }
  }

  // Verify grey dilemmas exist where all options carry trade-offs
  const greyIncidents = REFEREE_INCIDENT_BANK.filter((t) => t.isGrey);
  assert.ok(greyIncidents.length >= 10, 'Expected at least 10 grey dilemma incidents');
});

test('Acceptance #1: Age 56 Bokang cannot apply and exact reason is shown', () => {
  const oldBokang = makeSim({ age: 56, health: 80, smarts: 70, money: 50000 });
  const check = evaluateRefereeEligibility(oldBokang);
  assert.equal(check.eligible, false);
  assert.ok(check.reasons.some((r) => /56/.test(r) && /18–45/.test(r)));

  const res = applyForRefereeCareer(oldBokang);
  assert.equal(res.ok, false);
  assert.match(res.msg, /Locked:/);
  assert.match(res.msg, /56/);
  assert.equal(res.state.job, null);
  assert.equal(res.state.money, 50000);

  const recordSim = makeSim({ age: 24, hasCriminalRecord: true });
  assert.equal(evaluateRefereeEligibility(recordSim).eligible, false);
  assert.ok(evaluateRefereeEligibility(recordSim).reasons.some((r) => /criminal/i.test(r)));

  const brokeSim = makeSim({ age: 24, money: 500 });
  assert.equal(evaluateRefereeEligibility(brokeSim).eligible, false);
  assert.ok(evaluateRefereeEligibility(brokeSim).reasons.some((r) => /1[,.\s\u00a0]?500/.test(r)));
});

test('Acceptance #2: New 24yo applies, pays R1,500, becomes Regional Football Referee', () => {
  const young = makeSim({ age: 24, health: 85, smarts: 70, money: 5000 });
  const res = applyForRefereeCareer(young);
  assert.equal(res.ok, true);
  assert.equal(res.state.money, 5000 - REFEREE_COURSE_COST);
  assert.equal(res.state.job?.id, 'soccer_ref');
  assert.equal(res.state.job?.title, 'Football Referee');
  assert.equal(res.state.refereeCareer?.league, 'regional');
  assert.equal(res.state.refereeCareer?.active, true);
  assert.equal(res.state.refereeCareer?.matchesSeason, 0);

  const pill = getSectionButtonMeta(res.state, 'referee');
  assert.ok(pill);
  assert.equal(pill.emoji, '🏁');
  assert.equal(pill.label, 'Back to Referee');
});

test('Hub has 4 actions, EventCardModal, NO Reading/Quick glance hints, and NO forbidden actions', () => {
  const applied = applyForRefereeCareer(makeSim({ age: 24 })).state;
  const hubSrc = fs.readFileSync(path.resolve('src/components/RefereeHubModal.tsx'), 'utf8');
  assert.match(hubSrc, /Chat with Coaches/);
  assert.match(hubSrc, /Fitness Workout/);
  assert.match(hubSrc, /Watch Game Footage/);
  assert.match(hubSrc, /Laws Revision/);
  assert.match(hubSrc, /EventCardModal/);
  assert.match(hubSrc, /SAFA Assessment/);
  assert.match(hubSrc, /Controversial Calls/);
  assert.match(hubSrc, /Fans Reaction/);
  assert.match(hubSrc, /Media Reaction/);

  const hubCodeNoComments = hubSrc
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '');
  assert.equal(/Work Harder|Impress Boss|Ask Raise|Ask for Raise/i.test(hubCodeNoComments), false);
  assert.equal(/Surprise me/i.test(hubCodeNoComments), false);
  assert.equal(/Reading:|Quick glance:|clearHint|Hint Clarity/i.test(hubCodeNoComments), false);

  for (const id of ['chat_coaches', 'fitness_workout', 'watch_footage', 'laws_revision'] as const) {
    const first = performRefereeHubAction(applied, id);
    assert.equal(first.ok, true);
    const second = performRefereeHubAction(first.state, id);
    assert.equal(second.ok, false);
    assert.match(second.msg, /Already done this year/i);
  }
});

test('Answers are shuffled, minutes are strictly ascending, matches rotate fresh events, and report is complete', () => {
  let sim = applyForRefereeCareer(makeSim({ age: 24 })).state;

  // Check shuffling across 10 simulated match starts — best answer must NOT always be index 0
  let nonZeroIndexCount = 0;
  let totalDecisionsChecked = 0;
  for (let s = 0; s < 10; s++) {
    const f = generateRefereeFixtures('regional')[0];
    const m = startRefereeMatch(sim.refereeCareer!, f);
    assert.equal(m.incidents.length, 8);
    assert.equal(new Set(m.incidents.map((i) => i.templateId)).size, 8);
    for (let i = 1; i < m.incidents.length; i++) {
      assert.ok(
        m.incidents[i].minute > m.incidents[i - 1].minute,
        `Minutes must ascend strictly: ${m.incidents.map((x) => x.minute).join(',')}`
      );
    }
    for (const inc of m.incidents) {
      totalDecisionsChecked++;
      const idx = inc.choices.findIndex((c) => c.id === inc.correctChoiceId);
      if (idx > 0) nonZeroIndexCount++;
    }
  }
  assert.ok(
    nonZeroIndexCount > totalDecisionsChecked * 0.4,
    `Expected shuffled answers across positions, got nonZero=${nonZeroIndexCount}/${totalDecisionsChecked}`
  );

  // Full match + non-repeating next match
  const f1 = generateRefereeFixtures('regional')[0];
  const m1 = playMatch(sim.refereeCareer!, f1, true);
  assert.equal(m1.report!.totalCount, 8);
  assert.equal(m1.report!.payEarned, 350);
  assert.ok(m1.report!.safaRating.length > 0);
  assert.ok(m1.report!.fansReaction.length > 0);
  assert.ok(m1.report!.mediaReaction.length > 0);
  assert.ok(Array.isArray(m1.report!.controversialCalls));

  const preMoney = sim.money;
  sim = finalizeRefereeMatch(sim, m1).state;
  assert.equal(sim.money, preMoney + 350);
  assert.equal(sim.refereeCareer!.matchesSeason, 1);
  assert.equal(sim.refereeCareer!.matchesThisYear, 1);
  assert.equal(sim.logs[sim.logs.length - 1].sectionId, 'referee');

  const sig1 = m1.incidents.map((i) => i.templateId).join('|');
  const m2 = playMatch(sim.refereeCareer!, generateRefereeFixtures('regional')[0], true);
  const sig2 = m2.incidents.map((i) => i.templateId).join('|');
  assert.notEqual(sig1, sig2, 'Consecutive matches must not repeat the same 8 incidents');
});

test('Carryover consequences: booking captain triggers 2nd yellow = red drama & angry crowd escalates', () => {
  const sim = applyForRefereeCareer(makeSim({ age: 24 })).state;
  sim.refereeCareer!.league = 'psl';
  const fixture = {
    id: 'fix_test_carryover',
    homeTeam: 'Kaizer Chiefs',
    awayTeam: 'Orlando Pirates',
    stadium: 'FNB Stadium',
    heat: 'Derby' as const,
    difficultyTier: 'chaos_max' as const,
    pay: 18000,
    hasAssessor: true,
  };

  // Start match and inject captain dissent + second yellow templates directly for deterministic carryover verification
  const match = startRefereeMatch(sim.refereeCareer!, fixture);
  const cap1 = REFEREE_INCIDENT_BANK.find((t) => t.id === 'beg_captain_dissent')!;
  const cap2 = REFEREE_INCIDENT_BANK.find((t) => t.id === 'nfd_captain_second_yellow')!;

  const patched = {
    ...match,
    crowdAnger: 50,
    templates: [cap1, cap2, ...match.templates.slice(2)],
    incidents: [
      {
        id: 'inc_0_cap1',
        templateId: cap1.id,
        type: cap1.type,
        minute: 12,
        emoji: cap1.emoji,
        story: 'Test 1',
        choices: cap1.choices.map((c) => ({ id: c.id, label: c.label, subtitle: c.subtitle, tone: c.tone, spec: c })),
        correctChoiceId: 'book_captain',
      },
      {
        id: 'inc_1_cap2',
        templateId: cap2.id,
        type: cap2.type,
        minute: 67,
        emoji: cap2.emoji,
        story: 'Test 2',
        choices: cap2.choices.map((c) => ({ id: c.id, label: c.label, subtitle: c.subtitle, tone: c.tone, spec: c })),
        correctChoiceId: 'send_second_yellow',
      },
      ...match.incidents.slice(2),
    ],
  };

  // First decision books captain AND escalates already-angry crowd
  const after1 = submitMatchDecision(patched, 'book_captain');
  assert.equal(after1.captainBooked, true);
  assert.equal(after1.captainSentOff, false);
  assert.ok(after1.crowdAnger > 50 + 12, 'Angry crowd carryover must amplify crowdAnger');
  assert.match(after1.lastReaction!.text, /already furious/i);

  // Advance re-renders next incident with booked captain drama!
  const step2 = advanceRefereeMatchAfterReaction(after1);
  assert.match(step2.incidents[1].story, /SECOND YELLOW DRAMA/i);

  // Second booking sends captain OFF with 2nd yellow = RED!
  const after2 = submitMatchDecision(step2, 'send_second_yellow');
  assert.equal(after2.captainSentOff, true);
  assert.equal(after2.lastReaction!.secondYellowRed, true);
  assert.match(after2.lastReaction!.title, /SECOND YELLOW = RED/i);
  assert.ok(after2.controversialCalls.length >= 1);
});

test('Acceptance #6: Max 2 matches per year cooldown resets on Grow Age', () => {
  let sim = applyForRefereeCareer(makeSim({ age: 24 })).state;
  for (let k = 0; k < REFEREE_MAX_MATCHES_PER_YEAR; k++) {
    const f = generateRefereeFixtures('regional')[0];
    const m = playMatch(sim.refereeCareer!, f, true);
    sim = finalizeRefereeMatch(sim, m).state;
  }
  assert.equal(sim.refereeCareer!.matchesThisYear, 2);

  sim.age += 1;
  const synced = ensureRefereeYearSync(sim)!;
  assert.equal(synced.matchesThisYear, 0);
  assert.equal(synced.actionsDoneThisYear.chat_coaches, false);
});

test('Acceptance #7: After 10 matches Season Review promotes (8.0+), stays (6.5-7.9), fires (<6.5)', () => {
  // --- PROMOTION Regional -> Motsepe -> PSL ---
  let promoSim = applyForRefereeCareer(makeSim({ age: 24 })).state;
  let lastReview = null;
  for (let i = 0; i < REFEREE_SEASON_MATCHES; i++) {
    promoSim.age += 1;
    const synced = ensureRefereeYearSync(promoSim)!;
    const f = generateRefereeFixtures(synced.league)[0];
    const m = playMatch(synced, f, true);
    const fin = finalizeRefereeMatch(promoSim, m);
    promoSim = fin.state;
    lastReview = fin.seasonReview;
  }
  assert.ok(lastReview);
  assert.equal(lastReview.outcome, 'promoted');
  assert.equal(lastReview.nextLeague, 'motsepe');
  promoSim = applyRefereeSeasonReview(promoSim, lastReview);
  assert.equal(promoSim.refereeCareer!.league, 'motsepe');
  assert.equal(promoSim.refereeCareer!.matchesSeason, 0);

  // Motsepe -> PSL (still 8 decisions/match)
  let mReview = null;
  for (let i = 0; i < REFEREE_SEASON_MATCHES; i++) {
    promoSim.age += 1;
    const synced = ensureRefereeYearSync(promoSim)!;
    const f = generateRefereeFixtures('motsepe')[0];
    const m = playMatch(synced, f, true);
    assert.equal(m.incidents.length, 8);
    const fin = finalizeRefereeMatch(promoSim, m);
    promoSim = fin.state;
    mReview = fin.seasonReview;
  }
  assert.ok(mReview);
  assert.equal(mReview.outcome, 'promoted');
  assert.equal(mReview.nextLeague, 'psl');
  promoSim = applyRefereeSeasonReview(promoSim, mReview);
  assert.equal(promoSim.refereeCareer!.league, 'psl');
  assert.equal(promoSim.job!.monthlySalary, 35000);

  const pslFixtures = generateRefereeFixtures('psl');
  assert.ok(pslFixtures.some((f) => f.difficultyTier === 'chaos_max'));
  const pslMatch = startRefereeMatch(promoSim.refereeCareer!, pslFixtures[0]);
  assert.equal(pslMatch.incidents.length, 8);

  // --- STAY (6.5–7.9) ---
  let staySim = applyForRefereeCareer(makeSim({ age: 24 })).state;
  staySim.refereeCareer!.matchesSeason = 9;
  staySim.refereeCareer!.seasonRatingsSum = 63;
  const stayMatch = playMatch(staySim.refereeCareer!, generateRefereeFixtures('regional')[0], true);
  stayMatch.report!.rating = 7.2;
  const stayFin = finalizeRefereeMatch(staySim, stayMatch);
  assert.ok(stayFin.seasonReview);
  assert.equal(stayFin.seasonReview.outcome, 'stayed');
  assert.equal(stayFin.seasonReview.nextLeague, 'regional');
  const stayed = applyRefereeSeasonReview(stayFin.state, stayFin.seasonReview);
  assert.equal(stayed.refereeCareer!.matchesSeason, 0);
  assert.equal(stayed.refereeCareer!.league, 'regional');

  // --- FIRED in Regional (<6.5) ---
  let fireSim = applyForRefereeCareer(makeSim({ age: 24 })).state;
  let fireReview = null;
  for (let i = 0; i < REFEREE_SEASON_MATCHES; i++) {
    fireSim.age += 1;
    const synced = ensureRefereeYearSync(fireSim)!;
    const f = generateRefereeFixtures('regional')[0];
    const m = playMatch(synced, f, false);
    const fin = finalizeRefereeMatch(fireSim, m);
    fireSim = fin.state;
    fireReview = fin.seasonReview;
  }
  assert.ok(fireReview);
  assert.equal(fireReview.outcome, 'fired');
  assert.equal(fireReview.nextLeague, null);
  fireSim = applyRefereeSeasonReview(fireSim, fireReview);
  assert.equal(fireSim.job, null);
  assert.equal(fireSim.refereeCareer!.active, false);
  assert.equal(getSectionButtonMeta(fireSim, 'referee'), null);
});
