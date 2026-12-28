import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createEmptyPersistedAchievements,
  evaluateMzansiAchievements,
  MZANSI_ACHIEVEMENT_CATEGORIES,
  MZANSI_ACHIEVEMENTS,
} from '../game/mzansiAchievements';
import { createInitialLife } from '../game/mylife';

describe('Mzansi Life Achievements (120)', () => {
  it('defines exactly 120 unique achievements across all 8 required categories', () => {
    assert.equal(MZANSI_ACHIEVEMENTS.length, 120);
    const ids = new Set(MZANSI_ACHIEVEMENTS.map((a) => a.id));
    assert.equal(ids.size, 120);

    assert.deepEqual(MZANSI_ACHIEVEMENT_CATEGORIES, [
      'Longevity',
      'School',
      'Career',
      'Wealth',
      'Crime',
      'Family & Love',
      'Football & Street',
      'General Mzansi',
    ]);

    const usedCategories = new Set(MZANSI_ACHIEVEMENTS.map((a) => a.category));
    for (const cat of MZANSI_ACHIEVEMENT_CATEGORIES) {
      assert.ok(usedCategories.has(cat), `Missing category ${cat}`);
    }
  });

  it('contains no forbidden BitLife/Bitizen/Candywriter names', () => {
    const forbidden = /bitlife|bitizen|candywriter/i;
    for (const ach of MZANSI_ACHIEVEMENTS) {
      assert.equal(forbidden.test(ach.title), false, `Forbidden title: ${ach.title}`);
      assert.equal(forbidden.test(ach.description), false, `Forbidden desc: ${ach.description}`);
    }
  });

  it('unlocks achievements from real sim events and persists across new lives without resetting', () => {
    const sim = createInitialLife();
    sim.age = 82;
    sim.alive = true;
    sim.money = 1_500_000;
    sim.matricTier = 'BACHELOR';
    sim.universityDegree = 'BCom Accounting';
    sim.stats = { health: 100, happiness: 100, smarts: 100, looks: 100 };
    sim.job = {
      id: 'farmer',
      title: 'Farmer',
      sector: 'Agriculture',
      workplace: 'Own Farm',
      monthlySalary: 0,
      promotions: 0,
    };
    sim.jobMonthsWorked = 40 * 12;
    sim.hasCriminalRecord = false;
    sim.jailCount = 0;
    sim.ownedCars = [{ uid: '1' }, { uid: '2' }, { uid: '3' }, { uid: '4' }, { uid: '5' }] as any;
    sim.ownedHouses = [{ uid: 'h1', name: 'Luxury Mansion', price: 4_500_000 }] as any;

    const firstPass = evaluateMzansiAchievements(sim, createEmptyPersistedAchievements());
    const unlocked = new Set(firstPass.persisted.unlockedIds);

    assert.ok(unlocked.has('long_see_80'));
    assert.ok(unlocked.has('crm_clean_record_80'));
    assert.ok(unlocked.has('sch_matric_pass'));
    assert.ok(unlocked.has('sch_university_grad'));
    assert.ok(unlocked.has('car_farmer'));
    assert.ok(unlocked.has('car_work_40_years'));
    assert.ok(unlocked.has('wlt_1m'));
    assert.ok(unlocked.has('wlt_own_house'));
    assert.ok(unlocked.has('wlt_own_mansion'));
    assert.ok(unlocked.has('wlt_own_5_cars'));
    assert.ok(unlocked.has('gen_perfect_stats'));
    assert.equal(firstPass.persisted.counters.yearsWorked, 40);
    assert.equal(firstPass.persisted.counters.carsOwnedMax, 5);

    // Character dies -> Complete a Life unlocks
    sim.alive = false;
    const deathPass = evaluateMzansiAchievements(sim, firstPass.persisted);
    assert.ok(deathPass.persisted.unlockedIds.includes('long_complete_life'));

    // Brand new life starts -> previously unlocked achievements & counters MUST persist!
    const freshLife = createInitialLife();
    freshLife.age = 0;
    freshLife.money = 0;
    const newLifePass = evaluateMzansiAchievements(freshLife, deathPass.persisted);
    assert.equal(newLifePass.newlyUnlocked.length, 0);
    assert.ok(newLifePass.persisted.unlockedIds.includes('long_complete_life'));
    assert.ok(newLifePass.persisted.unlockedIds.includes('long_see_80'));
    assert.ok(newLifePass.persisted.unlockedIds.includes('wlt_1m'));
    assert.equal(newLifePass.persisted.counters.yearsWorked, 40);
    assert.equal(newLifePass.persisted.counters.carsOwnedMax, 5);
  });

  it('does not re-unlock an already unlocked achievement on repeat checks', () => {
    const sim = createInitialLife();
    sim.age = 18;
    sim.money = 12_000;
    const run1 = evaluateMzansiAchievements(sim, createEmptyPersistedAchievements());
    assert.ok(run1.newlyUnlocked.some((a) => a.id === 'wlt_10k'));

    const run2 = evaluateMzansiAchievements(sim, run1.persisted);
    assert.equal(run2.newlyUnlocked.length, 0);
  });
});
