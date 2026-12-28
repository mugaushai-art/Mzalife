import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getVisibleActivityOffices } from '../game/personalityAndOffices';

function keysOf(offices: ReturnType<typeof getVisibleActivityOffices>) {
  return offices.map((o) => o.key);
}

describe('Office age and life-stage gating', () => {
  it('Age 12 in school: Principal YES, Boss NO, Bank NO, Clinic YES, Police YES', () => {
    const keys = keysOf(
      getVisibleActivityOffices({
        age: 12,
        job: null,
        matricTier: 'NONE',
        schoolDroppedOut: false,
      })
    );
    assert.ok(keys.includes('office_principal'));
    assert.ok(!keys.includes('office_boss'));
    assert.ok(!keys.includes('office_bank'));
    assert.ok(keys.includes('office_clinic'));
    assert.ok(keys.includes('office_police'));
  });

  it('School kid with a part-time job still cannot see Boss Office', () => {
    const keys = keysOf(
      getVisibleActivityOffices({
        age: 15,
        job: { id: 'paper_route', title: 'Paper Route' },
        matricTier: 'NONE',
        schoolDroppedOut: false,
      })
    );
    assert.ok(keys.includes('office_principal'));
    assert.ok(!keys.includes('office_boss'));
    assert.ok(!keys.includes('office_bank'));
  });

  it('Age 25 with job, finished school: Principal NO, Boss YES, Bank YES, Clinic YES, Police YES', () => {
    const keys = keysOf(
      getVisibleActivityOffices({
        age: 25,
        job: { id: 'accountant', title: 'Accountant' },
        matricTier: 'BACHELOR',
        schoolDroppedOut: false,
      })
    );
    assert.ok(!keys.includes('office_principal'));
    assert.ok(keys.includes('office_boss'));
    assert.ok(keys.includes('office_bank'));
    assert.ok(keys.includes('office_clinic'));
    assert.ok(keys.includes('office_police'));
  });

  it('Age 40 grown woman: Principal NO forever (with or without job)', () => {
    const withJob = keysOf(
      getVisibleActivityOffices({
        age: 40,
        job: { id: 'teacher', title: 'Teacher' },
        matricTier: 'BACHELOR',
      })
    );
    const noJob = keysOf(
      getVisibleActivityOffices({
        age: 40,
        job: null,
        matricTier: 'BACHELOR',
      })
    );
    assert.ok(!withJob.includes('office_principal'));
    assert.ok(withJob.includes('office_boss'));
    assert.ok(!noJob.includes('office_principal'));
    assert.ok(!noJob.includes('office_boss'));
  });

  it('Age 70 retired: Principal NO, Boss NO, Clinic YES, Bank YES, Police YES', () => {
    const keys = keysOf(
      getVisibleActivityOffices({
        age: 70,
        job: null,
        matricTier: 'DIPLOMA',
      })
    );
    assert.ok(!keys.includes('office_principal'));
    assert.ok(!keys.includes('office_boss'));
    assert.ok(keys.includes('office_clinic'));
    assert.ok(keys.includes('office_bank'));
    assert.ok(keys.includes('office_police'));
  });

  it('University student replaces Principal with Dean / Lecturer Office', () => {
    const offices = getVisibleActivityOffices({
      age: 19,
      job: null,
      matricTier: 'BACHELOR',
      isStudying: true,
      enrolledSchool: 'University of Cape Town',
    });
    const keys = keysOf(offices);
    assert.ok(!keys.includes('office_principal'));
    assert.ok(keys.includes('office_dean'));
    const dean = offices.find((o) => o.key === 'office_dean');
    assert.equal(dean?.title, "Enter Dean's Office / Lecturer Office");
  });

  it('Dropout and post-matric 18-year-old do not see Principal Office', () => {
    const dropout = keysOf(
      getVisibleActivityOffices({
        age: 16,
        job: null,
        matricTier: 'NONE',
        schoolDroppedOut: true,
      })
    );
    const postMatric = keysOf(
      getVisibleActivityOffices({
        age: 18,
        job: null,
        matricTier: 'DIPLOMA',
        schoolDroppedOut: false,
      })
    );
    assert.ok(!dropout.includes('office_principal'));
    assert.ok(!postMatric.includes('office_principal'));
    assert.ok(dropout.includes('office_bank'));
    assert.ok(postMatric.includes('office_bank'));
  });

  it('Under age 12 sees only Clinic Office (no Principal under 6, no Police, no Bank, no Boss)', () => {
    const toddler = keysOf(getVisibleActivityOffices({ age: 4, job: null }));
    assert.deepEqual(toddler, ['office_clinic']);

    const child9 = keysOf(getVisibleActivityOffices({ age: 9, job: null, matricTier: 'NONE' }));
    assert.deepEqual(child9, ['office_principal', 'office_clinic']);
  });
});
