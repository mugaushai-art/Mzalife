import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkEventEligibility,
  createAgeUpEventTracker,
  FEVER_ILLNESS_COOLDOWN_KEY,
  getSocietyActionEligibilityTags,
  getStorylineEligibilityTags,
  inferEventTagsFromText,
  isCurrentTeacherContact,
  KNOWN_EVENT_TAGS,
  markEventFired,
  matchesSandtonPrivateHospital,
  pickGenericFallbackEvent,
  type EligibilitySimLike,
} from '../game/eventEligibility';
import { generateQueuedLifeEvents } from '../game/integrationSystems';
import { ALL_200_STORYLINES, isStorylineEligible, type StorylineHostState } from '../game/storylineEngine';
import { evaluateActionEligibility, LIVING_SOCIETY_CATALOG } from '../game/livingSocietyEngine';
import { createInitialLife } from '../game/mylife';

function makeSim(overrides: Partial<EligibilitySimLike> = {}): EligibilitySimLike {
  return {
    alive: true,
    age: 38,
    months: 0,
    city: 'Pretoria',
    money: 5000,
    job: null,
    partner: null,
    kidsCount: 0,
    socialClass: 'MIDDLE',
    dynamicClass: 'MIDDLE',
    hasMedicalAid: false,
    livingPlaceId: 'one_bed_flat',
    livingAtHome: false,
    ownedHouses: [],
    schoolDroppedOut: false,
    schoolProgress: null,
    isStudying: false,
    contacts: [
      { id: 'c_mama', name: 'Mama Nomsa', relation: 'Mama', group: 'Parents', gender: 'Female', alive: true },
      { id: 'c_papa', name: 'Papa Sipho', relation: 'Papa', group: 'Parents', gender: 'Male', alive: true },
      { id: 'c_friend', name: 'Thabo', relation: 'Friend', group: 'Friends', gender: 'Male', alive: true },
      { id: 'c_teacher', name: 'Mr. Dlamini', relation: 'Teacher', group: 'Extended', gender: 'Male', alive: true },
    ],
    eventCooldowns: {},
    stats: { health: 80, happiness: 70, smarts: 60, looks: 60 },
    ...overrides,
  };
}

test('Age 38 Unemployed: Producer NO, Teacher NO, Climb tree NO, Job hunting YES, Mama braai follows alive state', () => {
  const sim = makeSim({ age: 38, job: null });

  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_producer_call, 'adult_producer_call').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_talent_agent, 'adult_talent_agent').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.tree_climb, 'tree_climb').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.bully_event, 'bully_event').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_boss_saturday, 'adult_boss_saturday').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_partner_visit, 'adult_partner_visit').eligible, false);

  const teacherContact = sim.contacts!.find((c) => c.id === 'c_teacher')!;
  assert.equal(isCurrentTeacherContact(sim, teacherContact), false);

  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.job_hunting_event, 'job_hunting_event').eligible, true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.mama_braai_invite, 'mama_braai_invite').eligible, true);

  const mamaDeceased = makeSim({
    age: 38,
    job: null,
    contacts: [{ id: 'c_mama', name: 'Mama Nomsa', relation: 'Mama', group: 'Parents', gender: 'Female', alive: false }],
  });
  assert.equal(checkEventEligibility(mamaDeceased, KNOWN_EVENT_TAGS.mama_braai_invite, 'mama_braai_invite').eligible, false);
  assert.equal(checkEventEligibility(mamaDeceased, KNOWN_EVENT_TAGS.parent_illness, 'parent_illness').eligible, false);
});

test('Age 12 School: Teacher YES, Producer NO, Boss NO', () => {
  const sim = makeSim({
    age: 12,
    job: null,
    livingPlaceId: 'parents_free',
    livingAtHome: true,
    schoolProgress: { currentGrade: 7 },
    schoolDroppedOut: false,
  });

  const teacherContact = sim.contacts!.find((c) => c.id === 'c_teacher')!;
  assert.equal(isCurrentTeacherContact(sim, teacherContact), true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.bully_event, 'bully_event').eligible, true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.tree_climb, 'tree_climb').eligible, true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_producer_call, 'adult_producer_call').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_boss_saturday, 'adult_boss_saturday').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.pension_checkin, 'pension_checkin').eligible, false);
});

test('Age 30 Producer job: Midnight Script YES', () => {
  const sim = makeSim({
    age: 30,
    job: { id: 'scriptwriter', title: 'TV Producer / Scriptwriter', sector: 'Entertainment' },
  });

  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_producer_call, 'adult_producer_call').eligible, true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_talent_agent, 'adult_talent_agent').eligible, true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_boss_saturday, 'adult_boss_saturday').eligible, true);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.job_hunting_event, 'job_hunting_event').eligible, false);
});

test('Age 70 Retired: Boss NO, Principal NO, Pension YES', () => {
  const sim = makeSim({
    age: 70,
    job: null,
    livingSociety: { flags: { isRetired: true } },
  });

  const teacherContact = sim.contacts!.find((c) => c.id === 'c_teacher')!;
  assert.equal(isCurrentTeacherContact(sim, teacherContact), false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.adult_boss_saturday, 'adult_boss_saturday').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.bully_event, 'bully_event').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.tree_climb, 'tree_climb').eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.pension_checkin, 'pension_checkin').eligible, true);
});

test('Fever/illness shares 3-year cooldown across clinic_vs_discovery, cls_shared_sick, and bl_sickness', () => {
  const tracker = createAgeUpEventTracker();
  const sim = makeSim({ age: 30 });

  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.clinic_vs_discovery, 'clinic_vs_discovery', tracker).eligible, true);
  sim.eventCooldowns = markEventFired(sim.eventCooldowns, KNOWN_EVENT_TAGS.clinic_vs_discovery, 'clinic_vs_discovery', 30, tracker);

  assert.equal((sim.eventCooldowns[FEVER_ILLNESS_COOLDOWN_KEY] ?? 0) >= 33, true);
  // Same Age Up blocked
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.cls_shared_sick, 'cls_shared_sick', tracker).eligible, false);
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.bl_sickness, 'bl_sickness', tracker).eligible, false);

  // Next 2 years still blocked by 3-year cooldown
  sim.age = 31;
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.cls_shared_sick, 'cls_shared_sick').eligible, false);
  sim.age = 32;
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.bl_sickness, 'bl_sickness').eligible, false);

  // Year 33 allowed again
  sim.age = 33;
  assert.equal(checkEventEligibility(sim, KNOWN_EVENT_TAGS.cls_shared_sick, 'cls_shared_sick').eligible, true);
});

test('Per-Age-Up caps allow max 1 emergency, 1 family, 1 job, 1 random', () => {
  const tracker = createAgeUpEventTracker();
  const sim = makeSim({ age: 28, job: { id: 'producer', title: 'Producer', sector: 'Entertainment' } });

  sim.eventCooldowns = markEventFired(sim.eventCooldowns, { eventCategory: 'family' }, 'fam_1', 28, tracker);
  assert.equal(checkEventEligibility(sim, { eventCategory: 'family' }, 'fam_2', tracker).eligible, false);

  sim.eventCooldowns = markEventFired(sim.eventCooldowns, { eventCategory: 'job' }, 'job_1', 28, tracker);
  assert.equal(checkEventEligibility(sim, { eventCategory: 'job' }, 'job_2', tracker).eligible, false);

  sim.eventCooldowns = markEventFired(sim.eventCooldowns, { eventCategory: 'random' }, 'rand_1', 28, tracker);
  assert.equal(checkEventEligibility(sim, { eventCategory: 'random' }, 'rand_2', tracker).eligible, false);

  sim.eventCooldowns = markEventFired(sim.eventCooldowns, { eventCategory: 'emergency' }, 'em_1', 28, tracker);
  assert.equal(checkEventEligibility(sim, { eventCategory: 'emergency' }, 'em_2', tracker).eligible, false);
});

test('Location & asset gating: Sandton private hospital and landlord match actual life', () => {
  const townshipMiddle = makeSim({ age: 30, city: 'Soweto', socialClass: 'MIDDLE', hasMedicalAid: false });
  assert.equal(matchesSandtonPrivateHospital(townshipMiddle), false);

  const sandtonResident = makeSim({ age: 30, city: 'Sandton', socialClass: 'MIDDLE' });
  assert.equal(matchesSandtonPrivateHospital(sandtonResident), true);

  const homeowner = makeSim({ age: 35, ownedHouses: [{ name: 'Phoenix Corner Duplex', location: 'Phoenix' }] });
  assert.equal(checkEventEligibility(homeowner, KNOWN_EVENT_TAGS.adult_landlord_visit, 'adult_landlord_visit').eligible, false);

  const renter = makeSim({ age: 35, ownedHouses: [], livingPlaceId: 'one_bed_flat', livingAtHome: false });
  assert.equal(checkEventEligibility(renter, KNOWN_EVENT_TAGS.adult_landlord_visit, 'adult_landlord_visit').eligible, true);
});

test('generateQueuedLifeEvents never fires tree_climb for age 38 or parent_illness when Mama is dead', () => {
  const baseSim = createInitialLife();
  const sim38 = {
    ...baseSim,
    age: 38,
    schoolDroppedOut: false,
    schoolProgress: null,
    contacts: [
      { id: 'c_mama', name: 'Mama Nomsa', relation: 'Mama', group: 'Parents', gender: 'Female', status: 80, health: 0, alive: false },
      { id: 'c_papa', name: 'Papa Sipho', relation: 'Papa', group: 'Parents', gender: 'Male', status: 80, health: 0, alive: false },
    ],
    eventCooldowns: {},
  };

  for (let i = 0; i < 40; i++) {
    const batch = generateQueuedLifeEvents(sim38, true, () => 0.01);
    for (const p of batch.popups) {
      assert.notEqual(p.eventKey, 'tree_climb', 'tree_climb must never fire at age 38');
      assert.notEqual(p.eventKey, 'parent_illness', 'parent_illness must never fire when Mama is deceased');
      assert.notEqual(p.eventKey, 'parent_cured', 'parent_cured must never fire when Mama is deceased');
      assert.notEqual(p.eventKey, 'parent_true_colors', 'parent_true_colors must never fire when Papa is deceased');
      assert.notEqual(p.eventKey, 'bully_event', 'bully_event must never fire at age 38');
    }
  }
});

test('Untagged events default to age 18–65 generic', () => {
  const inferred = inferEventTagsFromText('generic_sunday_tea', 'Quiet Sunday afternoon tea.');
  assert.equal(inferred.requiredAgeMin, 18);
  assert.equal(inferred.requiredAgeMax, 65);
  assert.equal(inferred.requiredJob, undefined);

  const fallback = pickGenericFallbackEvent(makeSim({ age: 38, job: null }));
  assert.ok(fallback.eventKey.startsWith('fallback_'));
});

test('Audit ALL 200+ storylines and ALL 1,640 Living Society actions resolve valid eligibility tags', () => {
  assert.ok(ALL_200_STORYLINES.length >= 200, `Expected 200+ storylines, found ${ALL_200_STORYLINES.length}`);
  for (const def of ALL_200_STORYLINES) {
    const tags = getStorylineEligibilityTags(def);
    assert.equal(typeof tags.requiredAgeMin, 'number', `Storyline ${def.id} missing minAge`);
  }

  const unemployed38 = {
    ...createInitialLife(),
    age: 38,
    alive: true,
    job: null,
    partner: null,
    kidsCount: 0,
    musicFame: 0,
    actorFame: 0,
    actionCounters: {},
  } as unknown as StorylineHostState;

  for (const def of ALL_200_STORYLINES) {
    if (def.trigger.kind === 'school_rebel' || def.trigger.kind === 'school_nerd') {
      assert.equal(isStorylineEligible(def, unemployed38).eligible, false, `School storyline ${def.id} must not fire at age 38`);
    }
    if (def.trigger.kind === 'fame_music' || def.trigger.kind === 'fame_acting' || def.trigger.kind === 'fame_comedy' || def.trigger.kind === 'fame_social') {
      assert.equal(isStorylineEligible(def, unemployed38).eligible, false, `Entertainment storyline ${def.id} must not fire when unemployed`);
    }
  }

  assert.ok(LIVING_SOCIETY_CATALOG.length >= 1600, `Expected 1600+ actions, found ${LIVING_SOCIETY_CATALOG.length}`);
  const sim38 = createInitialLife();
  sim38.age = 38;
  sim38.job = null;
  sim38.schoolProgress = null;
  sim38.isStudying = false;
  sim38.societyState = undefined;

  for (const action of LIVING_SOCIETY_CATALOG) {
    const tags = getSocietyActionEligibilityTags(action);
    assert.equal(typeof tags.requiredAgeMin, 'number', `Action ${action.id} missing minAge`);
    if (action.category === 'RETIREMENT_AND_LEGACY') {
      assert.ok((tags.requiredAgeMin ?? 0) >= 60, `Retirement action ${action.id} must require age 60+`);
      assert.equal(evaluateActionEligibility(sim38, action).eligible, false);
    }
    if (action.category === 'SCHOOL' || action.category === 'CHILDHOOD') {
      assert.equal(evaluateActionEligibility(sim38, action).eligible, false, `Youth/school action ${action.id} must not be eligible at age 38`);
    }
  }
});
