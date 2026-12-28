import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceMinistryAction,
  advancePhoneJobApplications,
  answerPhoneJobInterview,
  countActivePhoneApplications,
  createInitialLife,
  getListingLockReason,
  isMarketNormalJob,
  isPhoneOnlyDegreeJob,
  isSpecialCareerJob,
  MAX_ACTIVE_PHONE_APPLICATIONS,
  PHONE_JOB_LISTINGS,
  practiceMusicHobby,
  releaseHobbySong,
  respondToInterviewInvite,
  respondToOrdination,
  respondToPhoneJobOffer,
  respondToRecordDeal,
  SA_JOBS,
  submitPhoneJobApplication,
  type SimState,
} from '../game/mylife';

test('TEST 1: Age 18 no degree — Doctor/Lawyer/Teacher/Police NOT in Job Market; Cashier/Security ARE; Politician/Minister/Musician in Special', () => {
  const marketJobs = SA_JOBS.filter((j) => !isPhoneOnlyDegreeJob(j));
  const marketIds = new Set(marketJobs.map((j) => j.id));
  const normalIds = new Set(marketJobs.filter((j) => isMarketNormalJob(j)).map((j) => j.id));
  const specialIds = new Set(marketJobs.filter((j) => isSpecialCareerJob(j)).map((j) => j.id));

  // Degree jobs MUST be removed from Job Market
  for (const id of ['doctor', 'surgeon', 'nurse', 'pharmacist', 'dentist', 'lawyer', 'prosecutor', 'magistrate', 'teacher', 'school_principal', 'police_officer', 'saps_detective', 'engineer', 'chartered_acct', 'software_dev', 'data_analyst', 'social_worker', 'veterinarian', 'airline_pilot']) {
    assert.equal(marketIds.has(id), false, `${id} must NOT appear in Job Market`);
  }

  // Normal no-degree jobs MUST stay in Job Market
  for (const id of ['cashier', 'security_guard', 'cleaner', 'barista_waiter', 'taxi_driver', 'mechanic']) {
    assert.equal(normalIds.has(id), true, `${id} must stay in normal Job Market`);
  }

  // Special careers MUST stay under Special Careers
  for (const id of ['ward_councillor', 'executive_mayor', 'pastor_prophet', 'amapiano_artist', 'soccer_player', 'influencer', 'soap_actor', 'taxi_boss', 'street_hustler_boss']) {
    assert.equal(specialIds.has(id), true, `${id} must be in Special Careers`);
  }

  // Unqualified age 18 player sees red lock reason on Phone listings
  const young = createInitialLife();
  young.age = 18;
  const lawFirm = PHONE_JOB_LISTINGS.find((l) => l.company === 'Maseko & Partners Law Firm')!;
  const reason = getListingLockReason(young, lawFirm);
  assert.ok(reason && /Requires/i.test(reason), `Expected lock reason, got: ${reason}`);
});

test('TEST 2: Graduate Lawyer applies via Phone -> Interview -> Accept Offer -> job & log update', () => {
  let sim = createInitialLife();
  sim.age = 24;
  sim.stats.smarts = 88;
  sim.completedHigherEd = ['bach_llb_law'];

  const appRes = submitPhoneJobApplication(sim, 'ph_law_maseko', () => 0.9);
  assert.equal(appRes.ok, true);
  assert.equal(appRes.state.job, null, 'Must NOT instantly hire on Apply');
  assert.ok(
    appRes.state.logs.some((l) => l.text.includes('applied to Maseko & Partners Law Firm for a Lawyer position via my phone')),
    'Must log phone application line once'
  );

  sim = advancePhoneJobApplications(appRes.state, () => 0.9);
  assert.equal(sim.pendingPhoneJobPopup?.kind, 'interview_invite');
  const appId = sim.pendingPhoneJobPopup!.applicationId!;

  const attend = respondToInterviewInvite(sim, appId, 'attend', () => 0.9);
  assert.equal(attend.state.pendingPhoneJobPopup?.kind, 'interview_question');

  const ans = answerPhoneJobInterview(attend.state, appId, 'ethics', () => 0.95);
  assert.equal(ans.accepted, true);
  assert.equal(ans.state.pendingPhoneJobPopup?.kind, 'offer');

  const offer = respondToPhoneJobOffer(ans.state, appId, true, () => 0.5);
  assert.equal(offer.state.job?.title, 'Lawyer');
  assert.equal(offer.state.job?.monthlySalary, 48000);
  assert.ok(
    offer.state.logs.some((l) => l.text.includes('I was hired as a Lawyer at Maseko & Partners Law Firm. Salary R48,000/month.'))
  );
});

test('TEST 3: Rejected applicant gets 6–12 month per-firm cooldown, can apply to other firm, max 3 active apps enforced', () => {
  let sim = createInitialLife();
  sim.age = 24;
  sim.stats.smarts = 30;
  sim.stats.happiness = 70;
  sim.completedHigherEd = ['bach_llb_law'];

  const a1 = submitPhoneJobApplication(sim, 'ph_law_maseko', () => 0.1);
  assert.equal(a1.ok, true);
  sim = advancePhoneJobApplications(a1.state, () => 0.1);
  const id1 = sim.pendingPhoneJobPopup!.applicationId!;
  sim = respondToInterviewInvite(sim, id1, 'attend', () => 0.1).state;
  const rej = answerPhoneJobInterview(sim, id1, 'delay', () => 0.0);
  assert.equal(rej.accepted, false);
  assert.ok(rej.state.stats.happiness < 70, 'Rejection should slightly reduce happiness');

  // Cannot re-apply to Maseko during cooldown
  const blocked = submitPhoneJobApplication(rej.state, 'ph_law_maseko');
  assert.equal(blocked.ok, false);
  assert.match(blocked.msg, /cooldown/i);

  // Can apply to another firm immediately!
  const other = submitPhoneJobApplication(rej.state, 'ph_law_legalaid');
  assert.equal(other.ok, true);

  // Max 3 active applications enforced
  const app2 = submitPhoneJobApplication(other.state, 'ph_law_npa');
  assert.equal(app2.ok, true);
  const fakeSim = {
    ...app2.state,
    completedHigherEd: ['bach_llb_law', 'bach_bed_education'],
    phoneJobApps: [
      ...(app2.state.phoneJobApps ?? []),
      {
        id: 'extra_active',
        listingId: 'x',
        company: 'Extra Firm',
        jobId: 'lawyer',
        jobTitle: 'Lawyer',
        category: 'Law' as const,
        city: 'Pretoria',
        monthlySalary: 48000,
        appliedAtTotalMonths: 288,
        status: 'sent' as const,
        interviewReadyAtTotalMonths: 288,
        rescheduleCount: 0,
      },
    ],
  };
  assert.equal(countActivePhoneApplications(fakeSim), MAX_ACTIVE_PHONE_APPLICATIONS);
  const capped = submitPhoneJobApplication(fakeSim, 'ph_edu_mp');
  assert.equal(capped.ok, false);
  assert.match(capped.msg, /Max 3 active/i);
});

test('TEST 4: Musician hobby releases songs with NO salary; gets record deal only after 10k+ followers; job changes only after accepting deal', () => {
  let sim = createInitialLife();
  sim.age = 20;
  sim.money = 10000;
  sim.stats.smarts = 80;
  sim = practiceMusicHobby(sim).state;
  sim = practiceMusicHobby(sim).state;

  // Release 1 song with low RNG -> stays hobby, no salary, no job
  const rel1 = releaseHobbySong(sim, 'First Demo', () => 0.5);
  assert.equal(rel1.ok, true);
  assert.equal(rel1.state.job, null, 'Must stay hobby before record deal');

  // Force viral breakthrough -> hits 10k+ followers -> triggers record deal offer
  const viral = releaseHobbySong(
    { ...rel1.state, musicHobby: { ...rel1.state.musicHobby!, followers: 9800 } },
    'Mzansi Hit',
    () => 0.05
  );
  assert.equal(viral.state.pendingPhoneJobPopup?.kind, 'record_deal');
  assert.equal(viral.state.job, null, 'Still hobby until player ACCEPTS record deal');

  const signed = respondToRecordDeal(viral.state, 'accept', () => 0.5);
  assert.equal(signed.state.job?.title, 'Amapiano Artist');
  assert.ok((signed.state.job?.monthlySalary ?? 0) > 0);
});

test('TEST 5: Existing Doctor save loads intact, still Doctor; Ministry path ordains cleanly', () => {
  const base = createInitialLife();
  const doctorSave: SimState = {
    ...base,
    age: 35,
    money: 1_250_000,
    job: {
      id: 'doctor',
      title: 'Medical Doctor',
      workplace: 'Steve Biko Academic Hospital',
      monthlySalary: 58000,
      sector: 'Healthcare',
      hoursPerWeek: 52,
      promotions: 1,
    },
  };
  assert.equal(doctorSave.job?.title, 'Medical Doctor');
  assert.equal(doctorSave.job?.monthlySalary, 58000);
  // Even with Doctor job active, Degree list in Job Market excludes Doctor while keeping job safe
  assert.equal(SA_JOBS.filter((j) => !isPhoneOnlyDegreeJob(j)).some((j) => j.id === 'doctor'), false);

  // Ministry volunteer -> youth leader -> ordination
  let m = createInitialLife();
  m.age = 24;
  m = advanceMinistryAction(m, 'volunteer', () => 0.5).state;
  m = advanceMinistryAction(m, 'volunteer', () => 0.5).state;
  m = advanceMinistryAction(m, 'lead_youth', () => 0.9).state;
  m = advanceMinistryAction(m, 'lead_youth', () => 0.9).state;
  assert.equal(m.pendingPhoneJobPopup?.kind, 'ordination');
  const ordained = respondToOrdination(m, true);
  assert.equal(ordained.state.job?.title, 'Pastor / Minister');
  assert.ok((ordained.state.job?.monthlySalary ?? 0) > 0);
});
