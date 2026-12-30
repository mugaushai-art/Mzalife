import test from 'node:test';
import assert from 'node:assert/strict';
import { ageUpLife, createInitialLife } from '../game/mylife';
import {
  createInitialMusicCareer,
  releaseMusicProject,
  tickMusicCareerAgeUp,
} from '../game/musicEconomy';
import {
  evaluateGigTierLock,
  evaluateMusicEligibility,
  generateLabelOffer,
  releaseProMusicAction,
  resolveChoirScene,
  resolveDemoScene,
  resolveLabelOfferScene,
  resolveOpenMicScene,
  resolveTimeConflictAction,
  rollSingleOutcome,
  setMusicRouteAction,
} from '../game/musicCareerLadder';

test('53yo full-time extra with 0 history, 0 streams, 0 gigs is locked out of stadium and pro single', () => {
  const sim = createInitialLife({ firstName: 'Bokang', gender: 'Male' });
  sim.age = 53;
  sim.alive = true;
  sim.money = 250000;
  sim.musicFame = 0;
  sim.musicCareer = {
    ...createInitialMusicCareer('Amapiano'),
    vocalSkill: 12,
    productionSkill: 5,
    localFollowing: 0,
    totalStreams: 0,
    gigsPlayed: 0,
    history: [],
  };
  sim.job = {
    id: 'tv_extra',
    title: 'TV Extra',
    workplace: 'Auckland Park Sets',
    monthlySalary: 5367,
    hoursPerWeek: 40,
    promotions: 0,
  };

  const elig = evaluateMusicEligibility(sim, 'Amapiano');
  assert.equal(elig.overallStatus, 'locked');
  assert.equal(elig.canRecordProSingle, false);
  assert.equal(elig.canPlayLiveGigButton, false);
  assert.match(elig.lockedHeadline ?? '', /Labels not signing new 53yr Amapiano artists/i);
  assert.ok(elig.suggestedRoutes.some((r) => r.id === 'gospel_choir'));
  assert.ok(elig.suggestedRoutes.some((r) => r.id === 'producer'));
  assert.ok(elig.suggestedRoutes.some((r) => r.id === 'hobby'));

  const stadium = evaluateGigTierLock(sim, 'major_festival');
  assert.equal(stadium.unlocked, false);

  const tryPro = releaseProMusicAction(sim, {
    title: 'Late Piano Hit',
    kind: 'single',
    genre: 'Amapiano',
    studioBudget: 10000,
    marketingBudget: 5000,
  });
  assert.equal(tryPro.ok, false);

  // Switching to Gospel Choir route opens the elder path
  const gospel = setMusicRouteAction(sim, 'gospel_choir').state;
  const gospelElig = evaluateMusicEligibility(gospel, 'Gospel');
  assert.equal(gospelElig.isVeteranRoute, true);
  assert.equal(gospelElig.ageGateStatus, 'warn');
});

test('19yo unemployed with skill 55 and open mic history can record demo, play tavern gigs, and draw label interest', () => {
  const sim = createInitialLife({ firstName: 'Kamo', gender: 'Female' });
  sim.age = 19;
  sim.alive = true;
  sim.job = null;
  sim.money = 30000;
  sim.musicFame = 16;
  sim.musicCareer = {
    ...createInitialMusicCareer('Amapiano'),
    vocalSkill: 55,
    productionSkill: 40,
    localFollowing: 260,
    openMicCount: 3,
    gigsPlayed: 3,
    history: [{ id: 'h1', age: 18, label: 'First open mic showcase', kind: 'open_mic' }],
  };

  const elig = evaluateMusicEligibility(sim, 'Amapiano');
  assert.equal(elig.overallStatus, 'open');
  assert.equal(elig.canRecordDemo, true);
  assert.equal(elig.canRecordProSingle, true);
  assert.equal(elig.canRequestLabel, true);
  assert.equal(elig.canPlayLiveGigButton, true);

  const tavern = evaluateGigTierLock(sim, 'local_tavern');
  assert.equal(tavern.unlocked, true);

  const demo = resolveDemoScene(sim, 'demo_studio');
  assert.equal(demo.ok, true);
  assert.equal(demo.state.musicCareer?.releases.length, 1);
  assert.equal(demo.state.musicCareer?.releases[0].isDemo, true);

  const mic = resolveOpenMicScene(sim, 'cover', 'Lil Zee');
  assert.equal(mic.ok, true);
  assert.ok((mic.state.musicCareer?.localFollowing ?? 0) > 260);

  const choir = resolveChoirScene({ ...sim, age: 14, musicCareer: createInitialMusicCareer() }, 'join_lead');
  assert.equal(choir.ok, true);
  assert.equal(choir.state.musicCareer?.choirJoined, true);
});

test('53yo legend with hits at 25 can still tour stadiums and earn royalties on age up', () => {
  const sim = createInitialLife({ firstName: 'Sibusiso', gender: 'Male' });
  sim.age = 53;
  sim.months = 0;
  sim.alive = true;
  sim.job = null;
  sim.money = 100000;
  sim.musicFame = 88;
  sim.musicCareer = releaseMusicProject(
    {
      ...createInitialMusicCareer('Jazz'),
      vocalSkill: 82,
      localFollowing: 18000,
      hasPeakLegendHistory: true,
      gigsPlayed: 45,
      history: [
        { id: 'l1', age: 22, label: 'Signed Jozi Crown Records', kind: 'label' },
        { id: 'l2', age: 25, label: 'Platinum Hit Single', kind: 'single' },
      ],
    },
    {
      title: 'Soweto Moonlight',
      kind: 'album',
      genre: 'Jazz',
      age: 25,
      studioBudget: 120000,
      marketingBudget: 50000,
      playerSmarts: 80,
      outcomeOverride: 'hit',
    }
  ).nextCareer;

  const elig = evaluateMusicEligibility(sim, 'Jazz');
  assert.equal(elig.isLegend, true);
  assert.equal(elig.ageGateStatus, 'pass');
  assert.equal(elig.canPlayLiveGigButton, true);

  const stadium = evaluateGigTierLock(sim, 'major_festival');
  assert.equal(stadium.unlocked, true);

  const aged = ageUpLife(sim).state;
  assert.ok(aged.money > 100000, 'Legend should continue earning streaming royalties even at 53 without a job');
});

test('label contract lawyer removes 360 trap, time conflict actions work, and fame decays after 2 years', () => {
  const sim = createInitialLife({ firstName: 'Tshepo', gender: 'Male' });
  sim.age = 24;
  sim.money = 100000;
  sim.musicFame = 30;
  sim.job = {
    id: 'office_clerk',
    title: 'Admin Clerk',
    workplace: 'Sandton Office',
    monthlySalary: 16000,
    hoursPerWeek: 40,
    promotions: 0,
  };
  sim.leaveDaysRemaining = 12;

  const pt = resolveTimeConflictAction(sim, 'part_time');
  assert.equal(pt.state.job?.hoursPerWeek, 20);
  assert.equal(pt.state.job?.monthlySalary, 8000);

  const lv = resolveTimeConflictAction(sim, 'use_leave');
  assert.equal(lv.state.musicCareer?.activeSingleLeaveUsed, true);
  assert.equal(lv.state.leaveDaysRemaining, 7);

  const offer = { ...generateLabelOffer({ ...sim, job: null }), is360Deal: true };
  const signedWithLawyer = resolveLabelOfferScene({ ...sim, job: null }, 'lawyer', offer);
  assert.equal(signedWithLawyer.ok, true);
  assert.equal(signedWithLawyer.state.musicCareer?.labelContract?.is360Deal, false);
  assert.equal(signedWithLawyer.state.musicCareer?.labelContract?.usedLawyer, true);
  assert.ok((signedWithLawyer.state.musicCareer?.masterOwnershipPct ?? 100) <= 50);

  // Realistic flop odds at rng 0.90 = flop
  assert.equal(
    rollSingleOutcome({
      skill: 40,
      marketingBudget: 2500,
      looks: 50,
      smarts: 50,
      hasLabelPush: false,
      hasProducer: false,
      genre: 'Amapiano',
      age: 24,
      rng: 0.90,
    }),
    'flop'
  );

  // Fame decays faster in Amapiano than Gospel after 2+ years inactive
  const amaDecay = tickMusicCareerAgeUp(
    { ...createInitialMusicCareer('Amapiano'), yearsInactive: 2.5 },
    { age: 30, musicFame: 60, money: 5000, monthsElapsed: 12 }
  );
  const gosDecay = tickMusicCareerAgeUp(
    { ...createInitialMusicCareer('Gospel'), yearsInactive: 2.5 },
    { age: 30, musicFame: 60, money: 5000, monthsElapsed: 12 }
  );
  assert.ok(amaDecay.nextFame < gosDecay.nextFame, 'Amapiano fame should decay faster than Gospel');
});
