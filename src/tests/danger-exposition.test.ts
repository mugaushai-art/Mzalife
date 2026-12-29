import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialLife } from '../game/mylife';
import { createDefaultDangerState, type PendingDangerEvent } from '../game/dangerAndThreatSystem';
import {
  advanceDangerExposition,
  commitDangerExposition,
  createDangerExpositionSession,
} from '../game/dangerExpositionEngine';
import { getSectionButtonMeta, resolveLogSectionId } from '../game/lifeSections';

function makeThreatSim() {
  const base = createInitialLife();
  const threatId = 'threat_viral_01';
  const ev: PendingDangerEvent = {
    id: 'ev_viral_01',
    kind: 'warning',
    threatId,
    title: 'Death Threat Viral Thread',
    description: 'A viral thread is posting threats against your name and calling people to find your street.',
    category: 'celebrity',
    enemyName: 'Unknown',
    severity: 'Medium',
    stage: 1,
    firedAtAge: 29,
    choices: [
      { id: 'stay_alert', label: 'Stay Alert & Lay Low', description: 'Lock down and watch your surroundings.', riskTag: 'Moderate Risk' },
      { id: 'report_saps', label: 'Report to SAPS', description: 'Open a formal police docket.', riskTag: 'Safe' },
      { id: 'ignore', label: 'Brush It Off', description: 'Pretend it is just online noise.', riskTag: 'High Risk' },
    ],
  };

  const sim = {
    ...base,
    age: 29,
    months: 3,
    alive: true,
    partner: 'Thandi',
    workPerformance: 80,
    job: {
      id: 'job_studio_assistant',
      title: 'Studio Assistant',
      workplace: 'Auckland Park Sets',
      monthlySalary: 18000,
      years: 2,
      promotions: 0,
    },
    contacts: [
      {
        id: 'c_partner',
        name: 'Thandi Mokoena',
        relation: 'Partner',
        group: 'Partner' as const,
        status: 70,
        age: 28,
        gender: 'Female' as const,
        alive: true,
      },
      {
        id: 'c_mama',
        name: 'Nomusa Dlamini',
        relation: 'Mama',
        group: 'Parents' as const,
        status: 85,
        age: 56,
        gender: 'Female' as const,
        alive: true,
      },
    ],
    dangerState: {
      ...createDefaultDangerState(),
      lastDangerLevel: 55,
      pendingEvent: ev,
      activeThreats: [
        {
          id: threatId,
          title: 'Death Threat Viral Thread',
          category: 'celebrity' as const,
          enemyName: 'Unknown',
          severity: 'Medium' as const,
          stage: 1 as const,
          yearsActive: 1,
          warningsIgnored: 0,
          lastWarningText: 'Anonymous thread calling people to find your street.',
          startedAge: 29,
          reportedToPolice: false,
        },
      ],
    },
  };
  return { sim, ev };
}

test('stay_alert plays 4-step exposition chain before writing Life Log', () => {
  const { sim, ev } = makeThreatSim();
  const initialLogLen = sim.logs.length;

  let session = createDangerExpositionSession(sim, ev, 'stay_alert');
  assert.equal(session.route, 'stay_alert');
  assert.equal(session.step, 1);
  assert.equal(session.totalSteps, 4);
  assert.match(session.currentView.timeStamp, /Night 1/i);
  assert.equal(session.currentView.isConclusion, undefined);

  // Step 1 -> Step 2 (Day 3)
  session = advanceDangerExposition(session, 'lie_wrong_number');
  assert.equal(session.step, 2);
  assert.equal(session.flags.liedToPartner, true);
  assert.match(session.currentView.timeStamp, /Day 3/i);

  // Step 2 -> Step 3 (Week later)
  session = advanceDangerExposition(session, 'skip_work');
  assert.equal(session.step, 3);
  assert.equal(session.flags.skippedWork, true);

  // Step 3 -> Step 4 (Conclusion)
  session = advanceDangerExposition(session, 'investigate_clue');
  assert.equal(session.step, 4);
  assert.equal(session.currentView.isConclusion, true);
  assert.ok(session.currentView.culpritReveal && session.currentView.culpritReveal.length > 0);
  assert.ok(session.currentView.chips && session.currentView.chips.length > 0);

  // Still untouched until committed
  assert.equal(sim.logs.length, initialLogLen);

  const committed = commitDangerExposition(sim, session);
  assert.equal(committed.state.logs.length, initialLogLen + 1);
  assert.equal(committed.state.dangerState?.pendingEvent, null);
  assert.equal(committed.state.workPerformance, 75); // -5 for skipping work
  const partner = committed.state.contacts?.find((c) => c.id === 'c_partner');
  assert.equal(partner?.status, 56); // 70 - 14 for lying to partner
  assert.ok(committed.state.dangerState?.mentalConditions.includes('Anxiety'));
  const addedLog = committed.state.logs[committed.state.logs.length - 1];
  assert.ok(addedLog.text.includes('[Threat: Death Threat Viral Thread]'));
  assert.ok(addedLog.text.length > 140, 'Should write a full-paragraph Life Log entry');
});

test('telling the truth raises partner trust instead of penalising it', () => {
  const { sim, ev } = makeThreatSim();
  let session = createDangerExpositionSession(sim, ev, 'stay_alert');
  session = advanceDangerExposition(session, 'tell_truth');
  session = advanceDangerExposition(session, 'move_mama');
  session = advanceDangerExposition(session, 'let_fade');
  assert.equal(session.currentView.isConclusion, true);

  const committed = commitDangerExposition(sim, session);
  const partner = committed.state.contacts?.find((c) => c.id === 'c_partner');
  assert.equal(partner?.status, 80); // 70 + 10
  assert.equal(committed.state.workPerformance, 80); // did not skip work
});

test('report_saps and brush_off follow distinct multi-step routes and brush_off escalates danger +20', () => {
  const { sim, ev } = makeThreatSim();

  let saps = createDangerExpositionSession(sim, ev, 'report_saps');
  assert.equal(saps.route, 'report_saps');
  saps = advanceDangerExposition(saps, saps.currentView.choices[0].id);
  saps = advanceDangerExposition(saps, saps.currentView.choices[0].id);
  saps = advanceDangerExposition(saps, 'press_charges');
  assert.equal(saps.currentView.isConclusion, true);

  let brush = createDangerExpositionSession(sim, ev, 'ignore');
  assert.equal(brush.route, 'brush_off');
  brush = advanceDangerExposition(brush, 'post_clapback');
  brush = advanceDangerExposition(brush, 'stay_stubborn');
  brush = advanceDangerExposition(brush, brush.currentView.choices[0].id);
  assert.equal(brush.currentView.isConclusion, true);
  assert.equal(brush.currentView.threatStillActive, true);

  const committedBrush = commitDangerExposition(sim, brush);
  assert.ok((committedBrush.state.dangerState?.lastDangerLevel ?? 0) >= 75);
});

test('danger logs resolve to threats pill (never home) and hide pill when threat is cleared', () => {
  const { sim } = makeThreatSim();
  const section = resolveLogSectionId({
    text: "Age 29: [Threat: Death Threat Viral Thread] You stayed at Mama's house and watched the gates carefully.",
  });
  assert.equal(section, 'threats');

  const metaActive = getSectionButtonMeta(sim, 'threats');
  assert.ok(metaActive);
  assert.equal(metaActive.label, 'Back to Threats');

  const clearedSim = {
    ...sim,
    dangerState: {
      ...sim.dangerState,
      activeThreats: [],
    },
  };
  const metaCleared = getSectionButtonMeta(clearedSim, 'threats');
  assert.equal(metaCleared, null);
});
