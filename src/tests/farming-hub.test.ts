import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  advanceFarmingOnAgeUp,
  buyFarmMachinery,
  calculateExpectedHarvestIncome,
  ensureFarmingState,
  extendFarmLease,
  FARM_CROPS,
  FARM_LAND_CARE,
  FARM_LAND_PRICES,
  fireFarmWorker,
  getFarmSpeedMultiplier,
  harvestFarmCrop,
  hireFarmWorker,
  leaseFarmland,
  payFarmWorkerWages,
  plantFarmCrop,
  prepareFarmSeedbed,
  purchaseFarmland,
  repairFarmMachinery,
  sellFarmHarvest,
  sellOrLeaveFarmland,
  testFarmSoil,
} from '../game/farmingHub';
import { LIVING_SOCIETY_CATALOG } from '../game/livingSocietyEngine';
import { createInitialLife } from '../game/mylife';

function makeAdultSim(money = 50000) {
  const sim = createInitialLife();
  sim.age = 24;
  sim.months = 0;
  sim.alive = true;
  sim.money = money;
  sim.job = null;
  return sim;
}

describe('Farming Hub', () => {
  it('uses exact catalog codes and prices for land, land care, and crops', () => {
    const byCode = new Map(LIVING_SOCIETY_CATALOG.map((a) => [a.code, a]));
    assert.equal(FARM_LAND_PRICES.leaseCostZar, byCode.get('1281')?.costZar);
    assert.equal(FARM_LAND_PRICES.leaseCostZar, 2400);
    assert.equal(FARM_LAND_PRICES.purchaseCostZar, byCode.get('1282')?.costZar);
    assert.equal(FARM_LAND_PRICES.purchaseCostZar, 18000);
    assert.equal(FARM_LAND_CARE.testSoilCostZar, byCode.get('1283')?.costZar);
    assert.equal(FARM_LAND_CARE.testSoilCostZar, 180);
    assert.equal(FARM_LAND_CARE.seedbedCostZar, 0);

    for (const crop of FARM_CROPS) {
      assert.equal(crop.plantCostZar, byCode.get(crop.code)?.costZar);
    }
    assert.deepEqual(
      FARM_CROPS.map((c) => c.code),
      ['1285', '1286', '1287', '1288', '1289']
    );
  });

  it('starts with no land and blocks planting/soil care before acquiring land', () => {
    const sim = makeAdultSim(5000);
    const farm = ensureFarmingState(sim);
    assert.equal(farm.landStatus, 'none');
    assert.equal(plantFarmCrop(sim, 'maize').ok, false);
    assert.equal(testFarmSoil(sim).ok, false);
    assert.equal(prepareFarmSeedbed(sim).ok, false);
  });

  it('leases farmland, sets Farmer job if unemployed, and removes Farmer on leaving land', () => {
    const sim = makeAdultSim(10000);
    const leased = leaseFarmland(sim);
    assert.equal(leased.ok, true);
    assert.equal(leased.state.money, 10000 - 2400);
    assert.equal(leased.state.farmingState?.landStatus, 'leased');
    assert.equal(leased.state.societyState?.flags.hasFarmland, true);
    assert.equal(leased.state.job?.id, 'farmer');
    assert.equal(leased.state.job?.title, 'Farmer');
    assert.equal(leased.state.job?.monthlySalary, 0);

    const extended = extendFarmLease(leased.state);
    assert.equal(extended.ok, true);
    assert.equal(extended.state.farmingState?.leaseMonthsRemaining, 24);

    const left = sellOrLeaveFarmland(extended.state);
    assert.equal(left.ok, true);
    assert.equal(left.state.farmingState?.landStatus, 'none');
    assert.equal(left.state.societyState?.flags.hasFarmland, false);
    assert.equal(left.state.job, null);
  });

  it('preserves an existing non-Farmer job when buying or selling farmland', () => {
    const sim = makeAdultSim(30000);
    sim.job = {
      id: 'teacher',
      title: 'Teacher',
      sector: 'Education',
      workplace: 'Local High School',
      monthlySalary: 18000,
      promotions: 0,
    };

    const bought = purchaseFarmland(sim);
    assert.equal(bought.ok, true);
    assert.equal(bought.state.farmingState?.landStatus, 'owned');
    assert.equal(bought.state.job?.id, 'teacher');

    const sold = sellOrLeaveFarmland(bought.state);
    assert.equal(sold.ok, true);
    assert.equal(sold.state.farmingState?.landStatus, 'none');
    assert.equal(sold.state.money, 30000 - 18000 + FARM_LAND_PRICES.sellOwnedLandZar);
    assert.equal(sold.state.job?.id, 'teacher');
  });

  it('runs the full crop, workers, wages, machinery, harvest, sell, and repair cycle', () => {
    let sim = makeAdultSim(40000);
    sim = purchaseFarmland(sim).state;
    sim = testFarmSoil(sim).state;
    sim = prepareFarmSeedbed(sim).state;

    const baseExpected = calculateExpectedHarvestIncome(ensureFarmingState(sim), 'maize');

    const hired = hireFarmWorker(sim);
    assert.equal(hired.ok, true);
    sim = hired.state;
    const paid = payFarmWorkerWages(sim);
    assert.equal(paid.ok, true);
    sim = paid.state;

    const speedBefore = getFarmSpeedMultiplier(ensureFarmingState(sim));
    sim = buyFarmMachinery(sim, 'tractor').state;
    sim = buyFarmMachinery(sim, 'irrigation').state;
    sim = buyFarmMachinery(sim, 'tools').state;
    const speedAfter = getFarmSpeedMultiplier(ensureFarmingState(sim));
    assert.ok(speedAfter > speedBefore);

    const boostedExpected = calculateExpectedHarvestIncome(ensureFarmingState(sim), 'maize');
    assert.ok(boostedExpected > baseExpected);

    const planted = plantFarmCrop(sim, 'maize');
    assert.equal(planted.ok, true);
    sim = planted.state;

    const harvested = harvestFarmCrop(sim);
    assert.equal(harvested.ok, true);
    sim = harvested.state;
    assert.ok(sim.farmingState?.storedHarvest);
    assert.ok((sim.farmingState?.machineryCondition ?? 100) < 100);

    const moneyBeforeSell = sim.money;
    const profit = sim.farmingState!.storedHarvest!.estimatedValueZar;
    const sold = sellFarmHarvest(sim);
    assert.equal(sold.ok, true);
    sim = sold.state;
    assert.equal(sim.money, moneyBeforeSell + profit);
    assert.equal(sim.farmingState?.totalHarvestIncome, profit);

    const repaired = repairFarmMachinery(sim);
    assert.equal(repaired.ok, true);
    assert.equal(repaired.state.farmingState?.machineryCondition, 100);

    const fired = fireFarmWorker(repaired.state);
    assert.equal(fired.ok, true);
    assert.equal(fired.state.farmingState?.workersCount, 0);
  });

  it('advances crop growth and decrements lease months on age up', () => {
    let sim = makeAdultSim(10000);
    sim = leaseFarmland(sim).state;
    sim = plantFarmCrop(sim, 'spinach').state;
    assert.equal(sim.farmingState?.currentCrop?.growthPct, 50);
    assert.equal(sim.farmingState?.leaseMonthsRemaining, 12);

    advanceFarmingOnAgeUp(sim, 6);
    assert.equal(sim.farmingState?.currentCrop?.growthPct, 100);
    assert.equal(sim.farmingState?.leaseMonthsRemaining, 6);
  });
});
