import { ensureLivingSocietyState, LIVING_SOCIETY_CATALOG } from './livingSocietyEngine';
import { formatAgeLabel, formatRand, type SimState } from './mylife';
import { createLedgerEntry, type LedgerCategory } from './worldLedgerAndPolitics';

export type FarmLandStatus = 'none' | 'leased' | 'owned';
export type FarmCropId = 'maize' | 'beans' | 'tomatoes' | 'spinach' | 'potatoes';

export interface FarmCropDef {
  id: FarmCropId;
  code: string;
  label: string;
  emoji: string;
  plantCostZar: number;
  baseHarvestZar: number;
  minAge: number;
}

export interface FarmActiveCrop {
  cropId: FarmCropId;
  label: string;
  emoji: string;
  plantedAge: number;
  plantedMonths: number;
  growthPct: number;
  harvested: boolean;
}

export interface FarmStoredHarvest {
  cropId: FarmCropId;
  label: string;
  emoji: string;
  yieldPct: number;
  estimatedValueZar: number;
  harvestedAge: number;
  harvestedMonths: number;
}

export interface FarmMachineryState {
  tractor: boolean;
  irrigation: boolean;
  tools: boolean;
}

export interface FarmingState {
  landStatus: FarmLandStatus;
  landSizeHa: number;
  leaseMonthsRemaining: number;
  soilQuality: number;
  soilTested: boolean;
  seedbedPrepared: boolean;
  currentCrop: FarmActiveCrop | null;
  storedHarvest: FarmStoredHarvest | null;
  workersCount: number;
  wagesPaidForCycle: boolean;
  machinery: FarmMachineryState;
  machineryCondition: number;
  totalHarvestIncome: number;
  harvestCount: number;
  lastSoilTestNote?: string;
}

export interface FarmActionResult {
  ok: boolean;
  state: SimState;
  msg: string;
}

function getCatalogCost(code: string, fallback: number): number {
  const found = LIVING_SOCIETY_CATALOG.find((a) => a.code === code);
  return typeof found?.costZar === 'number' ? found.costZar : fallback;
}

function getCatalogMinAge(code: string, fallback: number): number {
  const found = LIVING_SOCIETY_CATALOG.find((a) => a.code === code);
  return typeof found?.minAge === 'number' ? found.minAge : fallback;
}

export const FARM_LAND_PRICES = {
  leaseCode: '1281',
  leaseCostZar: getCatalogCost('1281', 2400),
  leaseMinAge: getCatalogMinAge('1281', 18),
  leaseMonths: 12,
  leaseSizeHa: 2,
  purchaseCode: '1282',
  purchaseCostZar: getCatalogCost('1282', 18000),
  purchaseMinAge: getCatalogMinAge('1282', 18),
  purchaseSizeHa: 5,
  sellOwnedLandZar: 14400,
} as const;

export const FARM_LAND_CARE = {
  testSoilCode: '1283',
  testSoilCostZar: getCatalogCost('1283', 180),
  seedbedCode: '1284',
  seedbedCostZar: getCatalogCost('1284', 0),
} as const;

export const FARM_WORKER_COSTS = {
  hireCode: '1315',
  hireCostZar: getCatalogCost('1315', 950),
  wagePerWorkerZar: 600,
  maxWorkers: 10,
} as const;

export const FARM_MACHINERY_COSTS = {
  tractor: getCatalogCost('1316', 5500),
  irrigation: getCatalogCost('1292', 2200),
  tools: 1200,
  repair: getCatalogCost('1317', 1200),
} as const;

export const FARM_CROPS: FarmCropDef[] = [
  {
    id: 'maize',
    code: '1285',
    label: 'Maize',
    emoji: '🌽',
    plantCostZar: getCatalogCost('1285', 350),
    baseHarvestZar: 1400,
    minAge: getCatalogMinAge('1285', 14),
  },
  {
    id: 'beans',
    code: '1286',
    label: 'Beans',
    emoji: '🫘',
    plantCostZar: getCatalogCost('1286', 140),
    baseHarvestZar: 750,
    minAge: getCatalogMinAge('1286', 12),
  },
  {
    id: 'tomatoes',
    code: '1287',
    label: 'Tomatoes',
    emoji: '🍅',
    plantCostZar: getCatalogCost('1287', 120),
    baseHarvestZar: 900,
    minAge: getCatalogMinAge('1287', 10),
  },
  {
    id: 'spinach',
    code: '1288',
    label: 'Spinach',
    emoji: '🥬',
    plantCostZar: getCatalogCost('1288', 90),
    baseHarvestZar: 600,
    minAge: getCatalogMinAge('1288', 10),
  },
  {
    id: 'potatoes',
    code: '1289',
    label: 'Potatoes',
    emoji: '🥔',
    plantCostZar: getCatalogCost('1289', 150),
    baseHarvestZar: 1050,
    minAge: getCatalogMinAge('1289', 12),
  },
];

export function createDefaultFarmingState(): FarmingState {
  return {
    landStatus: 'none',
    landSizeHa: 0,
    leaseMonthsRemaining: 0,
    soilQuality: 65,
    soilTested: false,
    seedbedPrepared: false,
    currentCrop: null,
    storedHarvest: null,
    workersCount: 0,
    wagesPaidForCycle: false,
    machinery: {
      tractor: false,
      irrigation: false,
      tools: false,
    },
    machineryCondition: 100,
    totalHarvestIncome: 0,
    harvestCount: 0,
  };
}

export function ensureFarmingState(sim: SimState): FarmingState {
  const existing = sim.farmingState;
  if (existing && typeof existing === 'object') {
    const landStatus: FarmLandStatus =
      existing.landStatus === 'owned' || existing.landStatus === 'leased'
        ? existing.landStatus
        : sim.societyState?.flags?.hasFarmland
          ? 'leased'
          : 'none';
    return {
      landStatus,
      landSizeHa:
        typeof existing.landSizeHa === 'number' && existing.landSizeHa >= 0
          ? existing.landSizeHa
          : landStatus === 'owned'
            ? FARM_LAND_PRICES.purchaseSizeHa
            : landStatus === 'leased'
              ? FARM_LAND_PRICES.leaseSizeHa
              : 0,
      leaseMonthsRemaining:
        typeof existing.leaseMonthsRemaining === 'number' && existing.leaseMonthsRemaining >= 0
          ? existing.leaseMonthsRemaining
          : landStatus === 'leased'
            ? FARM_LAND_PRICES.leaseMonths
            : 0,
      soilQuality:
        typeof existing.soilQuality === 'number'
          ? Math.max(0, Math.min(100, existing.soilQuality))
          : 65,
      soilTested: Boolean(existing.soilTested),
      seedbedPrepared: Boolean(existing.seedbedPrepared),
      currentCrop: existing.currentCrop ?? null,
      storedHarvest: existing.storedHarvest ?? null,
      workersCount:
        typeof existing.workersCount === 'number' && existing.workersCount >= 0
          ? Math.min(FARM_WORKER_COSTS.maxWorkers, Math.floor(existing.workersCount))
          : 0,
      wagesPaidForCycle: Boolean(existing.wagesPaidForCycle),
      machinery: {
        tractor: Boolean(existing.machinery?.tractor),
        irrigation: Boolean(existing.machinery?.irrigation),
        tools: Boolean(existing.machinery?.tools),
      },
      machineryCondition:
        typeof existing.machineryCondition === 'number'
          ? Math.max(0, Math.min(100, existing.machineryCondition))
          : 100,
      totalHarvestIncome:
        typeof existing.totalHarvestIncome === 'number' ? Math.max(0, existing.totalHarvestIncome) : 0,
      harvestCount:
        typeof existing.harvestCount === 'number' ? Math.max(0, Math.floor(existing.harvestCount)) : 0,
      lastSoilTestNote: typeof existing.lastSoilTestNote === 'string' ? existing.lastSoilTestNote : undefined,
    };
  }

  const base = createDefaultFarmingState();
  if (sim.societyState?.flags?.hasFarmland) {
    base.landStatus = 'leased';
    base.landSizeHa = FARM_LAND_PRICES.leaseSizeHa;
    base.leaseMonthsRemaining = FARM_LAND_PRICES.leaseMonths;
  }
  return base;
}

export function getOwnedMachineryList(farm: FarmingState): string[] {
  const list: string[] = [];
  if (farm.machinery.tractor) list.push('Tractor');
  if (farm.machinery.irrigation) list.push('Irrigation');
  if (farm.machinery.tools) list.push('Tools');
  return list;
}

export function getFarmSpeedMultiplier(farm: FarmingState): number {
  const condFactor = Math.max(0.35, farm.machineryCondition / 100);
  let bonus = 0;
  if (farm.machinery.tractor) bonus += 0.35;
  if (farm.machinery.irrigation) bonus += 0.4;
  if (farm.machinery.tools) bonus += 0.2;
  return Number((1 + bonus * condFactor).toFixed(2));
}

export function calculateExpectedHarvestIncome(
  farm: FarmingState,
  cropId?: FarmCropId | null
): number {
  const targetCropId = cropId ?? farm.currentCrop?.cropId;
  if (!targetCropId) {
    if (farm.storedHarvest) return farm.storedHarvest.estimatedValueZar;
    return 0;
  }
  const def = FARM_CROPS.find((c) => c.id === targetCropId);
  if (!def) return 0;

  const landMult = farm.landStatus === 'owned' ? 1.35 : farm.landStatus === 'leased' ? 1.0 : 0;
  const workerBonusEach = farm.wagesPaidForCycle ? 0.3 : 0.22;
  const workerMult = 1 + farm.workersCount * workerBonusEach;

  const condFactor = Math.max(0.35, farm.machineryCondition / 100);
  let machineryBonus = 0;
  if (farm.machinery.tractor) machineryBonus += 0.3;
  if (farm.machinery.irrigation) machineryBonus += 0.25;
  if (farm.machinery.tools) machineryBonus += 0.15;
  const machineryMult = 1 + machineryBonus * condFactor;

  const soilMult = 1 + (farm.soilQuality - 50) * 0.004;
  const seedbedMult = farm.seedbedPrepared ? 1.15 : 1.0;

  return Math.max(
    0,
    Math.round(def.baseHarvestZar * landMult * workerMult * machineryMult * soilMult * seedbedMult)
  );
}

function appendFarmLog(
  next: SimState,
  text: string,
  tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal'
) {
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs = [
    ...next.logs,
    {
      id: `log_farm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${text}`,
      tone,
    },
  ];
}

function assignFarmerJobIfUnemployed(next: SimState, status: 'leased' | 'owned') {
  const workplace = status === 'owned' ? 'Own Farm' : 'Leased Farmland';
  if (!next.job) {
    next.job = {
      id: 'farmer',
      title: 'Farmer',
      sector: 'Agriculture',
      workplace,
      monthlySalary: 0,
      isRandomPay: true,
      hoursPerWeek: 40,
      promotions: 0,
    };
  } else if (next.job.id === 'farmer') {
    next.job = { ...next.job, workplace };
  }
}

function removeFarmerJobIfActive(next: SimState): boolean {
  if (next.job?.id === 'farmer') {
    next.job = null;
    next.workedHardThisYear = false;
    next.workHardCooldown = 0;
    return true;
  }
  return false;
}

function setFarmlandFlag(next: SimState, hasFarmland: boolean) {
  const society = ensureLivingSocietyState(next);
  next.societyState = {
    ...society,
    flags: {
      ...society.flags,
      hasFarmland,
    },
  };
}

function recordFarmLedger(
  next: SimState,
  label: string,
  amountZar: number,
  category: LedgerCategory = 'General'
) {
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, category, label, amountZar, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
}

export function leaseFarmland(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus !== 'none') {
    return { ok: false, state: prev, msg: 'You already have farmland.' };
  }
  if (prev.age < FARM_LAND_PRICES.leaseMinAge) {
    return {
      ok: false,
      state: prev,
      msg: `You must be at least Age ${FARM_LAND_PRICES.leaseMinAge} to lease farmland.`,
    };
  }
  if (prev.money < FARM_LAND_PRICES.leaseCostZar) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(FARM_LAND_PRICES.leaseCostZar)} to lease farmland.`,
    };
  }

  const next: SimState = structuredClone(prev);
  next.money -= FARM_LAND_PRICES.leaseCostZar;
  next.farmingState = {
    ...farm,
    landStatus: 'leased',
    landSizeHa: FARM_LAND_PRICES.leaseSizeHa,
    leaseMonthsRemaining: FARM_LAND_PRICES.leaseMonths,
  };
  setFarmlandFlag(next, true);
  const wasUnemployed = !next.job;
  assignFarmerJobIfUnemployed(next, 'leased');
  recordFarmLedger(next, 'Lease farmland (#1281)', -FARM_LAND_PRICES.leaseCostZar);
  const jobNote = wasUnemployed ? ' Your job is now Farmer.' : '';
  const msg = `Leased ${FARM_LAND_PRICES.leaseSizeHa} ha farmland for ${formatRand(FARM_LAND_PRICES.leaseCostZar)} (${FARM_LAND_PRICES.leaseMonths} months).${jobNote}`;
  appendFarmLog(next, `🌾 ${msg}`, 'milestone');
  return { ok: true, state: next, msg };
}

export function purchaseFarmland(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'owned') {
    return { ok: false, state: prev, msg: 'You already own your farmland.' };
  }
  if (prev.age < FARM_LAND_PRICES.purchaseMinAge) {
    return {
      ok: false,
      state: prev,
      msg: `You must be at least Age ${FARM_LAND_PRICES.purchaseMinAge} to purchase farmland.`,
    };
  }
  if (prev.money < FARM_LAND_PRICES.purchaseCostZar) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(FARM_LAND_PRICES.purchaseCostZar)} to purchase farmland.`,
    };
  }

  const next: SimState = structuredClone(prev);
  next.money -= FARM_LAND_PRICES.purchaseCostZar;
  next.farmingState = {
    ...farm,
    landStatus: 'owned',
    landSizeHa: FARM_LAND_PRICES.purchaseSizeHa,
    leaseMonthsRemaining: 0,
  };
  setFarmlandFlag(next, true);
  const wasUnemployed = !next.job;
  assignFarmerJobIfUnemployed(next, 'owned');
  recordFarmLedger(next, 'Purchase farmland (#1282)', -FARM_LAND_PRICES.purchaseCostZar);
  const jobNote = wasUnemployed ? ' Your job is now Farmer.' : '';
  const msg =
    farm.landStatus === 'leased'
      ? `Bought your leased farmland for ${formatRand(FARM_LAND_PRICES.purchaseCostZar)}! Expanded to ${FARM_LAND_PRICES.purchaseSizeHa} ha owned.${jobNote}`
      : `Purchased ${FARM_LAND_PRICES.purchaseSizeHa} ha farmland for ${formatRand(FARM_LAND_PRICES.purchaseCostZar)}.${jobNote}`;
  appendFarmLog(next, `🚜 ${msg}`, 'milestone');
  return { ok: true, state: next, msg };
}

export function extendFarmLease(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus !== 'leased') {
    return { ok: false, state: prev, msg: 'Lease extension is only for leased farmland.' };
  }
  if (prev.money < FARM_LAND_PRICES.leaseCostZar) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(FARM_LAND_PRICES.leaseCostZar)} to extend lease.`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= FARM_LAND_PRICES.leaseCostZar;
  next.farmingState = {
    ...farm,
    leaseMonthsRemaining: farm.leaseMonthsRemaining + FARM_LAND_PRICES.leaseMonths,
  };
  recordFarmLedger(next, 'Extend farm lease', -FARM_LAND_PRICES.leaseCostZar);
  const msg = `Extended lease by ${FARM_LAND_PRICES.leaseMonths} months (${next.farmingState.leaseMonthsRemaining} months left).`;
  appendFarmLog(next, `📜 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function sellOrLeaveFarmland(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'No farmland to sell or leave.' };
  }
  const next: SimState = structuredClone(prev);
  const wasOwned = farm.landStatus === 'owned';
  const payout = wasOwned ? FARM_LAND_PRICES.sellOwnedLandZar : 0;
  if (payout > 0) {
    next.money += payout;
    recordFarmLedger(next, 'Sold owned farmland', payout);
  }
  next.farmingState = createDefaultFarmingState();
  setFarmlandFlag(next, false);
  const removedFarmer = removeFarmerJobIfActive(next);
  const jobNote = removedFarmer ? ' Farmer job removed.' : '';
  const msg = wasOwned
    ? `Sold your ${farm.landSizeHa} ha farmland for ${formatRand(payout)}.${jobNote}`
    : `Ended your farmland lease and left the land.${jobNote}`;
  appendFarmLog(next, `🚪 ${msg}`, 'normal');
  return { ok: true, state: next, msg };
}

export function testFarmSoil(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'Lease or purchase farmland first.' };
  }
  if (prev.money < FARM_LAND_CARE.testSoilCostZar) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(FARM_LAND_CARE.testSoilCostZar)} to test soil.`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= FARM_LAND_CARE.testSoilCostZar;
  const newQuality = Math.min(100, farm.soilQuality + 8);
  const grade =
    newQuality >= 85 ? 'Rich & fertile' : newQuality >= 70 ? 'Balanced & healthy' : 'Needs compost';
  next.stats.smarts = Math.min(100, next.stats.smarts + 3);
  next.farmingState = {
    ...farm,
    soilQuality: newQuality,
    soilTested: true,
    lastSoilTestNote: `${grade} (${newQuality}%)`,
  };
  recordFarmLedger(next, 'Test soil (#1283)', -FARM_LAND_CARE.testSoilCostZar);
  const msg = `Soil tested (#1283): ${grade} (${newQuality}%). Smarts +3.`;
  appendFarmLog(next, `🧪 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function prepareFarmSeedbed(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'Lease or purchase farmland first.' };
  }
  if (farm.seedbedPrepared) {
    return { ok: false, state: prev, msg: 'Seedbed is already prepared for planting.' };
  }
  const next: SimState = structuredClone(prev);
  next.stats.health = Math.min(100, next.stats.health + 3);
  next.stats.smarts = Math.min(100, next.stats.smarts + 1);
  next.farmingState = {
    ...farm,
    seedbedPrepared: true,
  };
  const msg = 'Prepared seedbed (#1284) for free. Next crop gets +15% yield & faster growth.';
  appendFarmLog(next, `⛏️ ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function plantFarmCrop(prev: SimState, cropId: FarmCropId): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'Lease or purchase farmland first.' };
  }
  const def = FARM_CROPS.find((c) => c.id === cropId);
  if (!def) return { ok: false, state: prev, msg: 'Unknown crop.' };
  if (farm.currentCrop && !farm.currentCrop.harvested) {
    return {
      ok: false,
      state: prev,
      msg: `${farm.currentCrop.label} is already growing. Harvest it first.`,
    };
  }
  if (prev.money < def.plantCostZar) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(def.plantCostZar)} to plant ${def.label}.`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= def.plantCostZar;
  let initialGrowth = 50;
  if (farm.seedbedPrepared) initialGrowth += 20;
  if (farm.machinery.irrigation) initialGrowth += 15;
  if (farm.machinery.tractor) initialGrowth += 10;
  if (farm.machinery.tools) initialGrowth += 5;
  initialGrowth = Math.min(100, initialGrowth);

  next.farmingState = {
    ...farm,
    currentCrop: {
      cropId: def.id,
      label: def.label,
      emoji: def.emoji,
      plantedAge: next.age,
      plantedMonths: next.months,
      growthPct: initialGrowth,
      harvested: false,
    },
  };
  recordFarmLedger(next, `Plant ${def.label} (#${def.code})`, -def.plantCostZar);
  const society = ensureLivingSocietyState(next);
  next.societyState = {
    ...society,
    counters: {
      ...society.counters,
      cropsPlanted: (society.counters.cropsPlanted ?? 0) + 1,
    },
  };
  const expected = calculateExpectedHarvestIncome(next.farmingState, def.id);
  const msg = `Planted ${def.label} (#${def.code}) for ${formatRand(def.plantCostZar)}. Growth ${initialGrowth}% · Expected harvest ${formatRand(expected)}.`;
  appendFarmLog(next, `${def.emoji} ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function hireFarmWorker(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'Lease or purchase farmland first.' };
  }
  if (farm.workersCount >= FARM_WORKER_COSTS.maxWorkers) {
    return {
      ok: false,
      state: prev,
      msg: `Maximum of ${FARM_WORKER_COSTS.maxWorkers} farm workers reached.`,
    };
  }
  if (prev.money < FARM_WORKER_COSTS.hireCostZar) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(FARM_WORKER_COSTS.hireCostZar)} to hire a farm worker.`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= FARM_WORKER_COSTS.hireCostZar;
  next.farmingState = {
    ...farm,
    workersCount: farm.workersCount + 1,
    wagesPaidForCycle: false,
  };
  recordFarmLedger(next, 'Hire farm worker', -FARM_WORKER_COSTS.hireCostZar);
  const msg = `Hired farm worker (${next.farmingState.workersCount}/${FARM_WORKER_COSTS.maxWorkers}). Harvest yield increased!`;
  appendFarmLog(next, `👷 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function fireFarmWorker(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.workersCount <= 0) {
    return { ok: false, state: prev, msg: 'No farm workers employed to fire.' };
  }
  const next: SimState = structuredClone(prev);
  next.farmingState = {
    ...farm,
    workersCount: farm.workersCount - 1,
    wagesPaidForCycle: farm.workersCount - 1 === 0 ? false : farm.wagesPaidForCycle,
  };
  const msg = `Let go of 1 farm worker (${next.farmingState.workersCount} remaining).`;
  appendFarmLog(next, `👋 ${msg}`, 'normal');
  return { ok: true, state: next, msg };
}

export function payFarmWorkerWages(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.workersCount <= 0) {
    return { ok: false, state: prev, msg: 'Hire a farm worker first.' };
  }
  if (farm.wagesPaidForCycle) {
    return { ok: false, state: prev, msg: 'Wages are already paid for this harvest cycle.' };
  }
  const totalWages = farm.workersCount * FARM_WORKER_COSTS.wagePerWorkerZar;
  if (prev.money < totalWages) {
    return {
      ok: false,
      state: prev,
      msg: `Need ${formatRand(totalWages)} to pay wages for ${farm.workersCount} worker(s).`,
    };
  }
  const next: SimState = structuredClone(prev);
  next.money -= totalWages;
  next.farmingState = {
    ...farm,
    wagesPaidForCycle: true,
  };
  recordFarmLedger(next, `Pay farm worker wages (${farm.workersCount})`, -totalWages);
  const msg = `Paid ${formatRand(totalWages)} wages. Workers boosted (+30% yield per worker this cycle)!`;
  appendFarmLog(next, `💸 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function buyFarmMachinery(
  prev: SimState,
  kind: keyof FarmMachineryState
): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'Lease or purchase farmland first.' };
  }
  if (farm.machinery[kind]) {
    return { ok: false, state: prev, msg: `You already own ${kind}.` };
  }
  const cost = FARM_MACHINERY_COSTS[kind];
  const label = kind === 'tractor' ? 'Tractor' : kind === 'irrigation' ? 'Irrigation' : 'Tools';
  if (prev.money < cost) {
    return { ok: false, state: prev, msg: `Need ${formatRand(cost)} to buy ${label}.` };
  }
  const next: SimState = structuredClone(prev);
  next.money -= cost;
  const updatedMachinery = { ...farm.machinery, [kind]: true };
  let updatedCrop = farm.currentCrop;
  if (updatedCrop && !updatedCrop.harvested && updatedCrop.growthPct < 100) {
    const boost = kind === 'irrigation' ? 15 : kind === 'tractor' ? 10 : 5;
    updatedCrop = { ...updatedCrop, growthPct: Math.min(100, updatedCrop.growthPct + boost) };
  }
  next.farmingState = {
    ...farm,
    machinery: updatedMachinery,
    currentCrop: updatedCrop,
  };
  recordFarmLedger(next, `Buy ${label.toLowerCase()}`, -cost);
  const msg = `Bought ${label} for ${formatRand(cost)}. Harvest income & growth speed increased!`;
  appendFarmLog(next, `🚜 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function repairFarmMachinery(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  const owned = getOwnedMachineryList(farm);
  if (owned.length === 0) {
    return { ok: false, state: prev, msg: 'Buy machinery first before repairing.' };
  }
  if (farm.machineryCondition >= 100) {
    return { ok: false, state: prev, msg: 'Machinery is already in top condition (100%).' };
  }
  const cost = FARM_MACHINERY_COSTS.repair;
  if (prev.money < cost) {
    return { ok: false, state: prev, msg: `Need ${formatRand(cost)} to repair machinery.` };
  }
  const next: SimState = structuredClone(prev);
  next.money -= cost;
  next.farmingState = {
    ...farm,
    machineryCondition: 100,
  };
  recordFarmLedger(next, 'Repair farm machinery', -cost);
  const msg = `Repaired machinery for ${formatRand(cost)}. Condition restored to 100%.`;
  appendFarmLog(next, `🔧 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function harvestFarmCrop(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (farm.landStatus === 'none') {
    return { ok: false, state: prev, msg: 'Lease or purchase farmland first.' };
  }
  if (!farm.currentCrop || farm.currentCrop.harvested) {
    return { ok: false, state: prev, msg: 'Plant a crop first before harvesting.' };
  }
  if (farm.storedHarvest) {
    return {
      ok: false,
      state: prev,
      msg: `Sell your stored ${farm.storedHarvest.label} harvest first.`,
    };
  }
  const next: SimState = structuredClone(prev);
  const fullValue = calculateExpectedHarvestIncome(farm, farm.currentCrop.cropId);
  const yieldFactor = Math.max(0.5, farm.currentCrop.growthPct / 100);
  const estimatedValueZar = Math.round(fullValue * yieldFactor);
  const hasMachinery = getOwnedMachineryList(farm).length > 0;
  const nextCondition = hasMachinery ? Math.max(25, farm.machineryCondition - 12) : farm.machineryCondition;

  next.farmingState = {
    ...farm,
    currentCrop: null,
    seedbedPrepared: false,
    wagesPaidForCycle: false,
    soilQuality: Math.max(40, farm.soilQuality - 4),
    machineryCondition: nextCondition,
    storedHarvest: {
      cropId: farm.currentCrop.cropId,
      label: farm.currentCrop.label,
      emoji: farm.currentCrop.emoji,
      yieldPct: farm.currentCrop.growthPct,
      estimatedValueZar,
      harvestedAge: next.age,
      harvestedMonths: next.months,
    },
  };
  const note = farm.currentCrop.growthPct < 100 ? ' (early harvest)' : ' (full harvest)';
  const msg = `Harvested ${farm.currentCrop.label}${note} worth ${formatRand(estimatedValueZar)}. Ready to sell!`;
  appendFarmLog(next, `🧺 ${msg}`, 'good');
  return { ok: true, state: next, msg };
}

export function sellFarmHarvest(prev: SimState): FarmActionResult {
  if (!prev.alive) return { ok: false, state: prev, msg: 'Start a new life first.' };
  const farm = ensureFarmingState(prev);
  if (!farm.storedHarvest) {
    return { ok: false, state: prev, msg: 'No harvested crop to sell yet.' };
  }
  const next: SimState = structuredClone(prev);
  const profit = farm.storedHarvest.estimatedValueZar;
  const label = farm.storedHarvest.label;
  next.money += profit;
  next.lifetimeEarningsCents = (next.lifetimeEarningsCents ?? 0) + profit * 100;
  next.farmingState = {
    ...farm,
    storedHarvest: null,
    totalHarvestIncome: farm.totalHarvestIncome + profit,
    harvestCount: farm.harvestCount + 1,
  };
  const asFarmer = next.job?.id === 'farmer';
  if (asFarmer && next.job) {
    next.job = { ...next.job };
  }
  recordFarmLedger(
    next,
    asFarmer ? `Farmer salary — Sold ${label} harvest` : `Sold ${label} harvest`,
    profit,
    asFarmer ? 'Salary' : 'Business & Tenders'
  );
  const msg = asFarmer
    ? `Sold ${label} harvest for ${formatRand(profit)} (Farmer harvest income)!`
    : `Sold ${label} harvest for ${formatRand(profit)}!`;
  appendFarmLog(next, `💰 ${msg}`, 'milestone');
  return { ok: true, state: next, msg };
}

export function advanceFarmingOnAgeUp(next: SimState, monthsElapsed: number): void {
  if (!next.farmingState && !next.societyState?.flags?.hasFarmland) return;
  const farm = ensureFarmingState(next);
  if (farm.landStatus === 'none') return;

  let changed = false;
  let updatedCrop = farm.currentCrop;
  if (updatedCrop && !updatedCrop.harvested && updatedCrop.growthPct < 100) {
    const speed = getFarmSpeedMultiplier(farm);
    const gain = Math.round(Math.max(1, monthsElapsed / 6) * 50 * speed);
    updatedCrop = {
      ...updatedCrop,
      growthPct: Math.min(100, updatedCrop.growthPct + gain),
    };
    changed = true;
  }

  let leaseMonthsRemaining = farm.leaseMonthsRemaining;
  if (farm.landStatus === 'leased' && leaseMonthsRemaining > 0) {
    leaseMonthsRemaining = Math.max(0, leaseMonthsRemaining - Math.max(0, monthsElapsed));
    changed = true;
  }

  if (changed) {
    next.farmingState = {
      ...farm,
      currentCrop: updatedCrop,
      leaseMonthsRemaining,
    };
  }
}
