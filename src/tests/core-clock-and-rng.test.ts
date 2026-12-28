import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceAgeMonths,
  advanceCountdownMonths,
  advancePregnancyMonths,
  advanceSimulationClock,
  createSeededRng,
  formatDurationMonths,
  getDefaultStepMonths,
  hashStringToSeed,
  makeClockPosition,
  TURN_PROCESSING_ORDER,
} from '../core';

describe('RandomEngine (seeded deterministic PRNG)', () => {
  it('reproduces identical sequence for same seed', () => {
    const a = createSeededRng(12345);
    const b = createSeededRng(12345);
    for (let i = 0; i < 25; i++) {
      assert.equal(a.next(), b.next());
    }
  });

  it('produces different sequences for different seeds', () => {
    const a = createSeededRng(1);
    const b = createSeededRng(2);
    assert.notEqual(a.next(), b.next());
  });

  it('generates values strictly within [0, 1)', () => {
    const rng = createSeededRng(99);
    for (let i = 0; i < 200; i++) {
      const v = rng.next();
      assert.ok(v >= 0 && v < 1, `out of range: ${v}`);
    }
  });

  it('int() respects inclusive min and max bounds', () => {
    const rng = createSeededRng(77);
    for (let i = 0; i < 100; i++) {
      const v = rng.int(5, 9);
      assert.ok(Number.isInteger(v) && v >= 5 && v <= 9);
    }
  });

  it('chance() handles edge probabilities safely', () => {
    const rng = createSeededRng(7);
    assert.equal(rng.chance(0), false);
    assert.equal(rng.chance(-1), false);
    assert.equal(rng.chance(Number.NaN), false);
    assert.equal(rng.chance(1), true);
    assert.equal(rng.chance(2), true);
  });

  it('pick() selects elements and throws on empty array', () => {
    const rng = createSeededRng(42);
    const items = ['Soweto', 'Acornhoek', 'Mbombela', 'Polokwane'];
    assert.ok(items.includes(rng.pick(items)));
    assert.throws(() => rng.pick([]));
  });

  it('shuffle() preserves all elements without mutating input', () => {
    const rng = createSeededRng(100);
    const orig = [1, 2, 3, 4, 5, 6];
    const shuffled = rng.shuffle(orig);
    assert.deepEqual(orig, [1, 2, 3, 4, 5, 6]);
    assert.deepEqual([...shuffled].sort((a, b) => a - b), orig);
  });

  it('fork() produces deterministic independent child RNG', () => {
    const parent = createSeededRng(555);
    const c1 = parent.fork(10);
    const c2 = parent.fork(20);
    assert.notEqual(c1.next(), c2.next());
  });

  it('hashStringToSeed() is stable across calls', () => {
    assert.equal(hashStringToSeed('MzaLife'), hashStringToSeed('MzaLife'));
    assert.notEqual(hashStringToSeed('MzaLife'), hashStringToSeed('Other'));
  });
});

describe('SimulationClock (unified integer-month progression)', () => {
  it('defines canonical turn processing order', () => {
    assert.equal(TURN_PROCESSING_ORDER[0], 'clock_advance');
    assert.ok(TURN_PROCESSING_ORDER.includes('household_and_living_bills'));
    assert.ok(TURN_PROCESSING_ORDER.includes('employment_and_salary'));
  });

  it('ages 0-11 advance by exactly 12 months', () => {
    for (let age = 0; age <= 11; age++) {
      assert.equal(getDefaultStepMonths(age), 12);
      const step = advanceSimulationClock(age, 0);
      assert.equal(step.elapsedMonths, 12);
      assert.equal(step.next.ageYears, age + 1);
      assert.equal(step.next.monthsRemainder, 0);
      assert.equal(step.crossedNewYear, true);
    }
  });

  it('ages 12+ advance by exactly 6 months', () => {
    for (const age of [12, 16, 18, 25, 45, 70]) {
      assert.equal(getDefaultStepMonths(age), 6);
      const s1 = advanceSimulationClock(age, 0);
      assert.equal(s1.elapsedMonths, 6);
      assert.equal(s1.next.ageYears, age);
      assert.equal(s1.next.monthsRemainder, 6);
      assert.equal(s1.crossedNewYear, false);

      const s2 = advanceSimulationClock(s1.next.ageYears, s1.next.monthsRemainder);
      assert.equal(s2.elapsedMonths, 6);
      assert.equal(s2.next.ageYears, age + 1);
      assert.equal(s2.next.monthsRemainder, 0);
      assert.equal(s2.crossedNewYear, true);
    }
  });

  it('ACCEPTANCE: 25yo player with newborn advances 12 adult turns -> player 31, child 6', () => {
    let player = makeClockPosition(25, 0);
    let childMonths = 0;
    for (let turn = 0; turn < 12; turn++) {
      const step = advanceSimulationClock(player.ageYears, player.monthsRemainder);
      player = step.next;
      childMonths = advanceAgeMonths(childMonths, step.elapsedMonths);
    }
    assert.equal(player.ageYears, 31);
    assert.equal(player.monthsRemainder, 0);
    assert.equal(childMonths, 72);
    assert.equal(childMonths / 12, 6);
  });

  it('supports custom shorter activity durations accurately', () => {
    const s = advanceSimulationClock(20, 0, 2);
    assert.equal(s.elapsedMonths, 2);
    assert.equal(s.next.ageYears, 20);
    assert.equal(s.next.monthsRemainder, 2);
    assert.equal(s.next.periodKey, 'Y20M2');
  });

  it('snaps legacy 5-month remainder safely to clean 6-month grid', () => {
    const s = advanceSimulationClock(19, 5);
    assert.equal(s.next.ageYears, 20);
    assert.equal(s.next.monthsRemainder, 0);
    assert.ok(s.elapsedMonths > 0);
  });

  it('handles negative/NaN inputs safely in makeClockPosition', () => {
    const p = makeClockPosition(Number.NaN, -5);
    assert.equal(p.ageYears, 0);
    assert.equal(p.monthsRemainder, 0);
    assert.equal(p.totalMonths, 0);
  });

  it('tracks pregnancy progression and partial post-birth months', () => {
    const mid = advancePregnancyMonths(0, 6);
    assert.equal(mid.gaveBirth, false);
    assert.equal(mid.nextMonths, 6);

    const birth = advancePregnancyMonths(6, 6);
    assert.equal(birth.gaveBirth, true);
    assert.equal(birth.monthsPostBirth, 3);
    assert.equal(birth.nextMonths, 0);
  });

  it('tracks pregnancy exact 9-month birth', () => {
    const b = advancePregnancyMonths(3, 6);
    assert.equal(b.gaveBirth, true);
    assert.equal(b.monthsPostBirth, 0);
  });

  it('tracks partial countdown completion (prison/rehab/courses)', () => {
    const mid = advanceCountdownMonths(18, 6);
    assert.equal(mid.completed, false);
    assert.equal(mid.remaining, 12);
    assert.equal(mid.served, 6);
    assert.equal(mid.overflowMonths, 0);

    const done = advanceCountdownMonths(4, 6);
    assert.equal(done.completed, true);
    assert.equal(done.remaining, 0);
    assert.equal(done.served, 4);
    assert.equal(done.overflowMonths, 2);
  });

  it('formats durations cleanly', () => {
    assert.equal(formatDurationMonths(0), '0 months');
    assert.equal(formatDurationMonths(1), '1 month');
    assert.equal(formatDurationMonths(6), '6 months');
    assert.equal(formatDurationMonths(12), '1 year');
    assert.equal(formatDurationMonths(24), '2 years');
    assert.equal(formatDurationMonths(13), '1 year, 1 month');
    assert.equal(formatDurationMonths(30), '2 years, 6 months');
  });

  it('npc and player aging stay synchronized over 100 years (0 -> 100)', () => {
    let player = makeClockPosition(0, 0);
    let siblingMonths = 24; // 2 years older
    let turns = 0;
    while (player.ageYears < 100) {
      const step = advanceSimulationClock(player.ageYears, player.monthsRemainder);
      player = step.next;
      siblingMonths = advanceAgeMonths(siblingMonths, step.elapsedMonths);
      turns++;
    }
    assert.equal(player.ageYears, 100);
    assert.equal(siblingMonths, 102 * 12);
    assert.equal(turns, 12 + 88 * 2);
  });
});
