import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ageUpLife,
  cleanAchievementSpamFromLogs,
  createInitialLife,
  seedRetroactiveAchievementsSilently,
} from '../game/mylife';

describe('Mega Fix — Bug 1: Achievement Spam Protection', () => {
  it('silently seeds retroactive achievements on old Age 33 save with zero log lines and zero toasts', () => {
    const sim = createInitialLife({ firstName: 'Naledi', gender: 'Female' });
    sim.age = 33;
    sim.months = 0;
    sim.money = 3_000_000;
    sim.universityDegree = 'MBChB Medicine';
    sim.job = {
      id: 'doctor',
      title: 'Medical Doctor',
      sector: 'Health',
      monthlySalary: 95_000,
      promotions: 3,
    } as any;
    sim.achievementsSilentSeedDone = false;
    sim.unlockedAchievements = [];
    const logsBefore = sim.logs.length;

    seedRetroactiveAchievementsSilently(sim);

    assert.equal(sim.achievementsSilentSeedDone, true);
    assert.ok((sim.unlockedAchievements ?? []).length > 5, 'Should silently unlock qualified achievements');
    assert.equal(new Set(sim.unlockedAchievements).size, (sim.unlockedAchievements ?? []).length, 'Must be unique');
    assert.equal(sim.logs.length, logsBefore, 'Must NOT dump retroactive achievements into Life Log');
    assert.equal(sim.pendingAchievementToast, null, 'Must NOT toast retroactive achievements');
  });

  it('adds MAX 1 achievement line per age-up even when many achievements qualify at once', () => {
    let sim = createInitialLife({ firstName: 'Sipho', gender: 'Male' });
    sim.age = 33;
    sim.months = 0;
    sim.money = 5_000_000;
    sim.stats = { health: 95, happiness: 95, smarts: 95, looks: 95 };
    sim.universityDegree = 'MBChB Medicine';
    sim.job = {
      id: 'doctor',
      title: 'Medical Doctor',
      sector: 'Health',
      monthlySalary: 120_000,
      promotions: 4,
    } as any;
    sim.ownedHouses = [{ uid: 'h1', name: 'Estate', price: 2_500_000 } as any];
    sim.ownedCars = [{ uid: 'c1', name: 'SUV', price: 900_000 } as any];
    sim.unlockedAchievements = [];
    sim.achievementsSilentSeedDone = true;
    sim.pendingChildLunch = null;
    sim.pendingReportCard = null;
    sim.pendingHighSchoolSelection = null;
    sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));

    const prevLogLen = sim.logs.length;
    const stepped = ageUpLife(sim).state;
    const added = stepped.logs.slice(prevLogLen);
    const achLines = added.filter((l) => /🏆\s*Achievement:/i.test(l.text));

    assert.ok((stepped.unlockedAchievements ?? []).length > 3, 'Multiple achievements should be counted in set');
    assert.equal(achLines.length, 1, `Expected max 1 achievement log line, got ${achLines.length}`);
    assert.ok(stepped.pendingAchievementToast, 'Primary toast should be queued');
    assert.ok((stepped.pendingAchievementToastQueue ?? []).length >= 1, 'Extra achievements should go to toast queue only');

    // Second age-up with same achievements must NEVER duplicate them
    const prevUnlocked = new Set(stepped.unlockedAchievements);
    const prevLen2 = stepped.logs.length;
    const stepped2 = ageUpLife(stepped).state;
    const added2 = stepped2.logs.slice(prevLen2);
    const dupAchLines = added2.filter((l) => {
      if (!/🏆\s*Achievement:/i.test(l.text)) return false;
      return Array.from(prevUnlocked).some((id) => l.id.includes(`log_ach_${id}_`));
    });
    assert.equal(dupAchLines.length, 0, 'Already-unlocked achievements must never log twice');
  });

  it('cleanAchievementSpamFromLogs trims >3 achievement lines under same age to 1 and deduplicates IDs', () => {
    const sample = [
      { id: 'real_1', age: 33, months: 0, text: 'Started residency at Bara.', tone: 'good' as const },
      { id: 'real_1', age: 33, months: 0, text: 'Started residency at Bara.', tone: 'good' as const },
      { id: 'ach_1', age: 33, months: 0, text: '🏆 Achievement: One - desc', tone: 'milestone' as const },
      { id: 'ach_2', age: 33, months: 0, text: '🏆 Achievement: Two - desc', tone: 'milestone' as const },
      { id: 'ach_3', age: 33, months: 0, text: '🏆 Achievement: Three - desc', tone: 'milestone' as const },
      { id: 'ach_4', age: 33, months: 0, text: '🏆 Achievement: Four - desc', tone: 'milestone' as const },
      { id: 'real_2', age: 33, months: 0, text: 'Bought a car.', tone: 'normal' as const },
    ];
    const cleaned = cleanAchievementSpamFromLogs(sample);
    assert.equal(cleaned.filter((l) => l.id === 'real_1').length, 1, 'Duplicate IDs removed');
    assert.equal(cleaned.filter((l) => /🏆\s*Achievement:/i.test(l.text)).length, 1, 'Only 1 achievement kept');
    assert.ok(cleaned.some((l) => l.id === 'real_2'), 'Real events preserved');
  });
});

describe('Mega Fix — Bug 3: Single Source of Truth Age Parity (Bills vs Log)', () => {
  it('keeps bill receipt age and new-year Life Log headers strictly synced across age-ups', () => {
    let sim = createInitialLife({ firstName: 'Thabo', gender: 'Male' });
    sim.age = 33;
    sim.months = 0;
    sim.money = 250_000;
    sim.livingPlaceId = 'one_bed_flat';
    sim.hasActiveRentalLease = true;
    sim.achievementsSilentSeedDone = true;
    sim.pendingChildLunch = null;
    sim.pendingReportCard = null;
    sim.pendingHighSchoolSelection = null;
    sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));

    const seenAges = new Set<number>();
    for (let i = 0; i < 4; i++) {
      sim = ageUpLife(sim).state;
      // Clear any blocking choice so next turn advances cleanly
      sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
      sim.pendingLifePathOffer = null;
      sim.pendingPathMovieEvent = null;
      seenAges.add(sim.age);
      if (sim.lastBillReceipt) {
        assert.equal(sim.lastBillReceipt.age, sim.age, 'Bill age years must equal sim.age');
        assert.equal(sim.lastBillReceipt.months, sim.months, 'Bill age months must equal sim.months');
      }
      assert.ok(
        sim.logs.some((l) => l.age === sim.age),
        `Life Log must contain header entry for exact age ${sim.age}`
      );
    }
    assert.ok(seenAges.has(34) && seenAges.has(35), 'Should advance through ages 34 and 35 sequentially');
  });
});
