import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ageUpLife,
  awardDeathRibbons,
  claimDailyHeirloom,
  computePrimaryRibbon,
  createEyeExamState,
  createInitialLife,
  practiceMagicLesson,
  resolveEyeExam,
  resolveQueuedPopup,
  type SimState,
} from '../game/mylife';
import {
  formatLifeStoryForShare,
  getStatMoodEmoji,
  SA_HEIRLOOMS,
  SA_RIBBONS,
  sortPopupQueue,
  type QueuedPopupItem,
} from '../game/integrationSystems';

test('SA_RIBBONS has 40 ribbons and SA_HEIRLOOMS has 20 heirlooms', () => {
  assert.equal(SA_RIBBONS.length, 40);
  assert.equal(SA_HEIRLOOMS.length, 20);
  assert.equal(new Set(SA_RIBBONS.map((r) => r.id)).size, 40);
  assert.equal(new Set(SA_HEIRLOOMS.map((h) => h.id)).size, 20);
});

test('getStatMoodEmoji shows warning below 20% and distinct moods', () => {
  assert.equal(getStatMoodEmoji('Happiness', 10), '⚠️');
  assert.equal(getStatMoodEmoji('Health', 0), '⚠️');
  assert.equal(getStatMoodEmoji('Happiness', 90), '😊');
  assert.equal(getStatMoodEmoji('Happiness', 55), '😐');
  assert.equal(getStatMoodEmoji('Happiness', 30), '😢');
  assert.equal(getStatMoodEmoji('Smarts', 90), '🧠');
  assert.equal(getStatMoodEmoji('Looks', 90), '✨');
});

test('sortPopupQueue orders by priority ascending (age/bills -> health -> family -> school -> friend -> random)', () => {
  const items: QueuedPopupItem[] = [
    { id: 'r', type: 'choice', priority: 6, category: 'Random', title: 'R', emoji: '🎲', body: '', eventKey: 'movie_debate' },
    { id: 'b', type: 'info', priority: 1, category: 'Age', title: 'B', emoji: '🎂', body: '', eventKey: 'x' },
    { id: 'f', type: 'choice', priority: 3, category: 'Family', title: 'F', emoji: '🏠', body: '', eventKey: 'nap_time' },
    { id: 's', type: 'info', priority: 4, category: 'School', title: 'S', emoji: '🏫', body: '', eventKey: 'school_start_high' },
  ];
  const sorted = sortPopupQueue(items);
  assert.deepEqual(sorted.map((x) => x.id), ['b', 'f', 's', 'r']);
});

test('Fast Age 0 to 13 simulation keeps stats finite, logs clean, and queue priority-sorted', () => {
  let sim = createInitialLife();
  const seenLogIds = new Set<string>();
  for (let step = 0; step < 30 && sim.age < 13 && sim.alive; step++) {
    // Drain any queued popups first like the real UI lock enforces
    let guard = 0;
    while ((sim.pendingPopupQueue?.length ?? 0) > 0 && guard++ < 10) {
      const pop = sim.pendingPopupQueue![0];
      const res = resolveQueuedPopup(sim, pop, pop.allowSurprise ? '__surprise__' : undefined);
      sim = res.state;
    }
    if (sim.pendingEyeExam) {
      sim = resolveEyeExam(sim, 'pass').state;
    }
    const next = ageUpLife(sim);
    sim = next.state;
    assert.ok(Number.isFinite(sim.money), 'money must stay finite');
    assert.ok(sim.stats.happiness >= 0 && sim.stats.happiness <= 100);
    assert.ok(sim.stats.health >= 0 && sim.stats.health <= 100);
    assert.ok(sim.stats.smarts >= 0 && sim.stats.smarts <= 100);
    assert.ok(sim.stats.looks >= 0 && sim.stats.looks <= 100);
    if (sim.pendingPopupQueue && sim.pendingPopupQueue.length > 1) {
      for (let i = 1; i < sim.pendingPopupQueue.length; i++) {
        assert.ok(sim.pendingPopupQueue[i - 1].priority <= sim.pendingPopupQueue[i].priority);
      }
    }
  }
  assert.ok(sim.age >= 1, 'player should have aged forward');
  for (const log of sim.logs) {
    assert.ok(!seenLogIds.has(log.id), `duplicate log id ${log.id}`);
    seenLogIds.add(log.id);
  }
});

test('Popup Queue resolvers work for nap_time, divorce, step_parent_title, parent_true_colors, new_friend, magic_unlock, random SA events', () => {
  let sim = createInitialLife();

  // nap_time + Surprise me!
  const napPop: QueuedPopupItem = {
    id: 'p_nap',
    type: 'choice',
    priority: 3,
    category: 'Family',
    title: 'Nap Time',
    emoji: '😴',
    body: 'Time for a nap.',
    eventKey: 'nap_time',
    allowSurprise: true,
    choices: [
      { id: 'nap', label: 'Take a nap' },
      { id: 'compromise', label: 'Compromise' },
    ],
  };
  sim.pendingPopupQueue = [napPop];
  const napRes = resolveQueuedPopup(sim, napPop, '__surprise__', () => 0.1);
  assert.ok(napRes.resultToast, 'choice popup should return a Type C result toast');
  assert.equal((napRes.state.pendingPopupQueue ?? []).length, 0);

  // step_parent_title saves step-parent + step-sibling + title
  const wedPop: QueuedPopupItem = {
    id: 'p_wed',
    type: 'choice',
    priority: 3,
    category: 'Family',
    title: 'Mother Remarried!',
    emoji: '💍',
    body: 'Married.',
    eventKey: 'step_parent_title',
    meta: { spName: 'Sipho', spAge: 38, spOcc: 'Engineer', honeymoon: 'Durban', spKindness: 75, spMoney: 65, sibName: 'Thandi', sibAge: 10 },
    choices: [{ id: 'dad', label: 'Dad' }],
  };
  const wedRes = resolveQueuedPopup(napRes.state, wedPop, 'dad');
  assert.equal(wedRes.state.parentRemarried, true);
  assert.equal(wedRes.state.stepParentTitle, 'Dad');
  assert.equal(wedRes.state.stepParents?.length, 1);
  assert.equal(wedRes.state.stepSiblings?.length, 1);

  // parent_true_colors support unlocks achievement
  const tcPop: QueuedPopupItem = {
    id: 'p_tc',
    type: 'choice',
    priority: 3,
    category: 'Family',
    title: 'Honest Talk',
    emoji: '💬',
    body: 'Talk.',
    eventKey: 'parent_true_colors',
    choices: [{ id: 'support', label: 'Support' }],
  };
  const tcRes = resolveQueuedPopup(wedRes.state, tcPop, 'support');
  assert.ok(tcRes.state.unlockedAchievements?.includes('support_parent'));

  // new_friend adds contact and returns Friendo toast
  const frPop: QueuedPopupItem = {
    id: 'p_fr',
    type: 'choice',
    priority: 5,
    category: 'Friend',
    title: 'New Friend?',
    emoji: '👧',
    body: 'Friend.',
    eventKey: 'new_friend',
    meta: { fName: 'Naledi', isFemale: true, fLooks: 80, fSmarts: 70, fCrazy: 40 },
    choices: [{ id: 'accept', label: 'Become friends' }],
  };
  const prevContacts = tcRes.state.contacts?.length ?? 0;
  const frRes = resolveQueuedPopup(tcRes.state, frPop, 'accept');
  assert.equal(frRes.state.contacts?.length ?? 0, prevContacts + 1);
  assert.equal(frRes.resultToast?.title, 'Friendo');

  // magic_unlock unlocks magic lessons
  const magPop: QueuedPopupItem = {
    id: 'p_mag',
    type: 'choice',
    priority: 6,
    category: 'Mystery',
    title: 'Wooden Sign',
    emoji: '🪄',
    body: 'Sign.',
    eventKey: 'magic_unlock',
    choices: [{ id: 'go', label: 'Go' }],
  };
  const magRes = resolveQueuedPopup(frRes.state, magPop, 'go');
  assert.equal(magRes.state.magicLessonsUnlocked, true);

  // Random SA events do not crash
  const movPop: QueuedPopupItem = {
    id: 'p_mov',
    type: 'choice',
    priority: 6,
    category: 'Friends',
    title: 'Movie Debate',
    emoji: '🎬',
    body: 'Debate.',
    eventKey: 'movie_debate',
    choices: [{ id: 'action', label: 'Action' }],
  };
  const movRes = resolveQueuedPopup(magRes.state, movPop, 'action');
  assert.ok(movRes.state.logs.length > magRes.state.logs.length);
});

test('Eye exam mini-game pass, contacts (adult cost), and glasses (looks drop)', () => {
  const kid = createInitialLife();
  kid.age = 12;
  kid.money = 500;
  kid.pendingEyeExam = createEyeExamState(false, () => 0.2);
  const kidContacts = resolveEyeExam(kid, 'contacts');
  assert.equal(kidContacts.state.money, 500, 'parents pay for child contacts');
  assert.equal(kidContacts.state.pendingEyeExam, null);
  assert.equal(kidContacts.state.eyeExamCooldownYears, 5);

  const adult = createInitialLife();
  adult.age = 24;
  adult.money = 5000;
  adult.stats.looks = 60;
  adult.pendingEyeExam = createEyeExamState(true, () => 0.2);
  const adultCost = adult.pendingEyeExam.adultCost;
  const adultContacts = resolveEyeExam(adult, 'contacts');
  assert.equal(adultContacts.state.money, 5000 - adultCost);

  const adultGlass = resolveEyeExam(adult, 'glasses');
  assert.equal(adultGlass.state.wearsGlasses, true);
  assert.equal(adultGlass.state.stats.looks, 57);
  assert.ok(adultGlass.state.unlockedAchievements?.includes('fail_eye_exam'));

  const adultPass = resolveEyeExam(adult, 'pass');
  assert.equal(adultPass.state.pendingEyeExam, null);
  assert.ok(adultPass.state.stats.happiness >= adult.stats.happiness);
});

test('Magic lessons stay locked until unlocked, raise skill, and enforce 1/year cooldown', () => {
  const sim = createInitialLife();
  sim.age = 14;
  const locked = practiceMagicLesson(sim);
  assert.equal(locked.ok, false);

  sim.magicLessonsUnlocked = true;
  const first = practiceMagicLesson(sim, () => 0.5);
  assert.equal(first.ok, true);
  assert.ok((first.state.magicSkill ?? 0) > 0);
  assert.equal(first.state.money, sim.money, 'magic lessons should not grant free money');

  const second = practiceMagicLesson(first.state, () => 0.5);
  assert.equal(second.ok, false, 'should enforce 1 per year cooldown');
});

test('Daily heirloom claim enforces once per day and death ribbons + share story work', () => {
  const sim = createInitialLife();
  sim.age = 35;
  sim.money = 1_500_000;
  sim.job = { title: 'Medical Doctor', monthlySalary: 95000, sector: 'Healthcare', promotions: 1 } as SimState['job'];

  const claim1 = claimDailyHeirloom(sim, '2026-12-26', () => 0.1);
  assert.equal(claim1.ok, true);
  assert.equal(claim1.state.heirlooms?.length, 1);

  const claim2 = claimDailyHeirloom(claim1.state, '2026-12-26', () => 0.2);
  assert.equal(claim2.ok, false, 'cannot claim twice on same day');

  const primary = computePrimaryRibbon(claim1.state);
  assert.equal(primary.id, 'rib_successful');
  const ribbons = awardDeathRibbons(claim1.state);
  assert.ok(ribbons.includes('rib_successful'));
  assert.ok(ribbons.includes('rib_collector'));

  const shared = formatLifeStoryForShare(claim1.state);
  assert.ok(shared.includes('Mzansi Life'));
  assert.ok(shared.includes(claim1.state.name));
});

test('Legacy Age 35 Medical Doctor save fields remain intact alongside new defaults', () => {
  const base = createInitialLife();
  const legacy: SimState = {
    ...base,
    age: 35,
    money: 1_200_000,
    job: { title: 'Medical Doctor', monthlySalary: 95000, sector: 'Healthcare', promotions: 2 } as SimState['job'],
    pendingPopupQueue: undefined,
    pendingEyeExam: undefined,
    heirlooms: undefined,
    awardedRibbons: undefined,
    magicLessonsUnlocked: undefined,
    magicSkill: undefined,
  };
  const shared = formatLifeStoryForShare(legacy);
  assert.ok(shared.includes('Medical Doctor'));
  assert.equal(legacy.money, 1_200_000);
  assert.equal(legacy.age, 35);
  const ribbons = awardDeathRibbons(legacy);
  assert.ok(ribbons.length >= 1);
});
