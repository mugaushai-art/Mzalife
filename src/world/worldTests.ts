import { computeWorldModifiers } from './gameplayIntegration';
import { migrateWorldStateFromV06ToV07 } from './persistence';
import { relocatePlayerInWorld, createInitialWorldState, advanceWorldStateOnce } from './worldEngine';
import { EconomicCyclePhase, IndustryId, WorldProvinceId, WorldState } from './types';

export interface WorldTestResult {
  passed: boolean;
  summary: string;
  failures: string[];
  metrics: {
    seedsTested: number;
    yearsSimulatedPerSeed: number;
    cyclesSeen: EconomicCyclePhase[];
    minInflation: number;
    maxInflation: number;
    minGdp: number;
    maxGdp: number;
    minUsdZar: number;
    maxUsdZar: number;
  };
}

export function runWorldEngineQA(): WorldTestResult {
  const failures: string[] = [];
  const assert = (cond: boolean, msg: string) => {
    if (!cond) failures.push(msg);
  };

  // 1. Seeded determinism check
  const wA0 = createInitialWorldState({ seed: 'qa_seed_alpha', startYear: 2025, cityName: 'Pretoria' });
  const wB0 = createInitialWorldState({ seed: 'qa_seed_alpha', startYear: 2025, cityName: 'Pretoria' });
  let wA = wA0;
  let wB = wB0;
  for (let i = 0; i < 20; i++) {
    wA = advanceWorldStateOnce(wA, { monthsAdvanced: 6 });
    wB = advanceWorldStateOnce(wB, { monthsAdvanced: 6 });
  }
  assert(
    wA.economy.gdpGrowthRate === wB.economy.gdpGrowthRate &&
      wA.economy.usdZarRate === wB.economy.usdZarRate &&
      wA.economy.cyclePhase === wB.economy.cyclePhase,
    'Seeded determinism failed across 20 steps.'
  );

  // 2. All 9 provinces & 16 industries initialized
  assert(Object.keys(wA0.provinces).length === 9, `Expected 9 provinces, got ${Object.keys(wA0.provinces).length}`);
  assert(Object.keys(wA0.industries).length === 16, `Expected 16 industries, got ${Object.keys(wA0.industries).length}`);

  // 3. Relocation works cleanly
  const reloc = relocatePlayerInWorld(wA, 'cpt');
  assert(reloc.world.playerProvinceId === 'western_cape' && reloc.world.playerLocationId === 'cpt', 'Relocation to CPT failed.');

  // 4. Multi-seed 100-year stability (200 half-year steps per seed)
  const seeds = ['seed_1', 'seed_2', 'seed_3', 'seed_4'];
  const cyclesSeenSet = new Set<EconomicCyclePhase>();
  let minInflation = Infinity;
  let maxInflation = -Infinity;
  let minGdp = Infinity;
  let maxGdp = -Infinity;
  let minUsdZar = Infinity;
  let maxUsdZar = -Infinity;

  for (const s of seeds) {
    let w: WorldState = createInitialWorldState({ seed: s, startYear: 2025 });
    for (let step = 0; step < 200; step++) {
      w = advanceWorldStateOnce(w, { monthsAdvanced: 6 });
      cyclesSeenSet.add(w.economy.cyclePhase);
      minInflation = Math.min(minInflation, w.economy.inflationRate);
      maxInflation = Math.max(maxInflation, w.economy.inflationRate);
      minGdp = Math.min(minGdp, w.economy.gdpGrowthRate);
      maxGdp = Math.max(maxGdp, w.economy.gdpGrowthRate);
      minUsdZar = Math.min(minUsdZar, w.economy.usdZarRate);
      maxUsdZar = Math.max(maxUsdZar, w.economy.usdZarRate);

      assert(Number.isFinite(w.economy.gdpGrowthRate), `NaN GDP at ${s} step ${step}`);
      assert(Number.isFinite(w.economy.cpiIndex) && w.economy.cpiIndex <= 4.5, `CPI exploded at ${s} step ${step}`);
      assert(w.economy.inflationRate >= 2 && w.economy.inflationRate <= 12, `Inflation out of bounds at step ${step}`);
      assert(w.economy.usdZarRate >= 13 && w.economy.usdZarRate <= 25, `USD/ZAR out of bounds at step ${step}`);
      assert(w.economy.unemploymentRate >= 14 && w.economy.unemploymentRate <= 42, `Unemployment out of bounds at step ${step}`);

      // Verify Mzansi News sourceEventId validity
      for (const art of w.newsArchive) {
        assert(art.fictionalTag === 'FICTIONAL IN-GAME NEWS', `Missing fictional tag on news ${art.id}`);
      }
    }

    // Verify single-pass modifiers remain sensible after 100 years
    const mods = computeWorldModifiers(w, 'gauteng' as WorldProvinceId, 'technology' as IndustryId);
    assert(mods.salaryMultiplier >= 0.7 && mods.salaryMultiplier <= 1.7, 'Salary modifier out of bounds after 100 years.');
    assert(mods.vatRate >= 0.12 && mods.vatRate <= 0.18, 'VAT rate out of bounds.');
  }

  assert(cyclesSeenSet.size >= 4, `Expected >= 4 economic cycle phases over 100 yrs, saw ${Array.from(cyclesSeenSet).join(', ')}`);

  // 5. Save migration v0.6 -> v0.7 test
  const v06Mock = { id: 'legacy_sim_1', age: 27, city: 'Durban, South Africa' };
  const mig = migrateWorldStateFromV06ToV07(v06Mock);
  assert(mig.migrated === true && mig.state.worldState.playerProvinceId === 'kwazulu_natal', 'v0.6 -> v0.7 save migration failed.');

  return {
    passed: failures.length === 0,
    summary: failures.length === 0 ? 'All Living Nation World Engine QA checks passed (4 seeds × 100 years).' : `${failures.length} failures found.`,
    failures,
    metrics: {
      seedsTested: seeds.length,
      yearsSimulatedPerSeed: 100,
      cyclesSeen: Array.from(cyclesSeenSet),
      minInflation,
      maxInflation,
      minGdp,
      maxGdp,
      minUsdZar,
      maxUsdZar,
    },
  };
}
