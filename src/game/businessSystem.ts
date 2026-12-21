import { formatAgeLabel } from './simEvents';

export type BusinessPriceTier = 'Cheap' | 'Normal' | 'Expensive';

export type BusinessUpgradeId =
  | 'fridge'
  | 'generator'
  | 'cctv'
  | 'signboard'
  | 'delivery_bike';

export type BusinessSupplierKind = 'wholesale' | 'local' | 'dodgy';

export interface BusinessListingDef {
  id: string;
  name: string;
  ownerTitle: string;
  subtitle: string;
  price: number; // Option A: Buy Existing (higher price, instant 50% stock & 1 staff)
  buildPrice: number; // Option B: Build Your Own (cheaper, 2x +5 MONTHS build time, 0 stock, 0 staff)
  monthlyIncome: number; // Baseline estimated monthly net profit
  baseMonthlySales: number;
  baseMonthlyStockCost: number;
  monthlyRentElec: number;
  wholesaleCost: number;
  localSupplierCost: number;
  dodgySupplierCost: number;
  happinessBoost: number;
}

export interface OwnedBusinessItem {
  uid: string;
  id: string;
  name: string; // Display name (e.g. "Moalosi's Spaza" or "Spaza Shop")
  businessType?: string; // Type label (e.g. "Spaza Shop")
  customName?: string;
  acquisitionMode?: 'buy' | 'build';
  isBuilt?: boolean;
  buildTurnsRemaining?: number; // 0 when operational, starts at 2 when built
  level?: number;
  price: number;
  monthlyIncome: number; // Synced to latest monthly profit (0 while building)
  stock?: number; // 0..100 %
  pendingWholesaleStock?: number; // arrives next +5 MONTHS
  expiredStock?: boolean;
  staffCount?: number;
  staffWagePerPerson?: number; // R3,500/mo
  reputation?: number; // 1.0..5.0 stars
  condition?: number; // 0..100 %
  tillCash?: number; // cash in till waiting to collect
  priceTier?: BusinessPriceTier;
  upgrades?: BusinessUpgradeId[];
  lastMonthlyProfit?: number;
  lastSales?: number;
  lastStockCost?: number;
  lastStaffCost?: number;
  lastRentCost?: number;
  turnsWithoutVisit?: number;
  nextStockInflationPct?: number; // e.g. +20 from supplier hike event
  boycottTurns?: number;
  totalCollectedCash?: number;
  distributor?: 'Local' | 'Regional' | 'National'; // legacy save field
  unitPrice?: number; // legacy save field
  // Business Drama metrics (0..100) & ongoing obligations
  securityLevel?: number;
  staffTrust?: number;
  communityRep?: number;
  supplierTrust?: number;
  ignoredTheftCount?: number;
  cctvTrapActive?: boolean;
  protectionFeeMonthly?: number;
  nightGuardMonthly?: number;
  hasBakkieGuard?: boolean;
  monthlyRentExtra?: number;
  mashonisaDebt?: number;
  dodgySupplierActive?: boolean;
  neighbourFavourOwed?: boolean;
  hasInvestor?: boolean;
  investorPullout?: boolean;
  thiefLabel?: boolean;
}

export interface BusinessUpgradeDef {
  id: BusinessUpgradeId;
  name: string;
  emoji: string;
  cost: number;
  effectText: string;
  salesBonusPct: number;
}

export const BUSINESS_UPGRADES: BusinessUpgradeDef[] = [
  {
    id: 'fridge',
    name: 'Commercial Fridge',
    emoji: '🧊',
    cost: 6500,
    effectText: 'Cuts stock spoilage -25% & boosts cold stock sales +12%',
    salesBonusPct: 12,
  },
  {
    id: 'generator',
    name: 'Silent Generator',
    emoji: '⚡',
    cost: 12000,
    effectText: 'Stage 6 load-shedding protection (stops spoiled stock) & +10% uptime sales',
    salesBonusPct: 10,
  },
  {
    id: 'cctv',
    name: 'CCTV & Panic Security',
    emoji: '📹',
    cost: 8500,
    effectText: 'Stops robbery till-cash losses & deters staff cash skimming',
    salesBonusPct: 4,
  },
  {
    id: 'signboard',
    name: 'Street Signboard & Branding',
    emoji: '🪧',
    cost: 4500,
    effectText: '+18% walk-in customers & +0.4★ Reputation',
    salesBonusPct: 18,
  },
  {
    id: 'delivery_bike',
    name: 'Delivery Bike',
    emoji: '🛵',
    cost: 15000,
    effectText: '+25% local delivery reach & accelerates shop Level-up',
    salesBonusPct: 25,
  },
];

export const SA_SHOPS: BusinessListingDef[] = [
  {
    id: 'spaza_shop',
    name: 'Spaza Shop',
    ownerTitle: 'Spaza Shop Owner',
    subtitle: 'Bread, airtime, cold drinks & daily township essentials',
    price: 50000,
    buildPrice: 25000,
    monthlyIncome: 3500,
    baseMonthlySales: 12000,
    baseMonthlyStockCost: 4200,
    monthlyRentElec: 1300,
    wholesaleCost: 3400,
    localSupplierCost: 4800,
    dodgySupplierCost: 1500,
    happinessBoost: 12,
  },
  {
    id: 'kota_shop',
    name: 'Kota Shop',
    ownerTitle: 'Kota Shop Owner',
    subtitle: 'Loaded kotas, chips, polony & spicy atchar queue',
    price: 80000,
    buildPrice: 42000,
    monthlyIncome: 6200,
    baseMonthlySales: 18500,
    baseMonthlyStockCost: 6600,
    monthlyRentElec: 2200,
    wholesaleCost: 4800,
    localSupplierCost: 6700,
    dodgySupplierCost: 2200,
    happinessBoost: 16,
  },
  {
    id: 'internet_cafe',
    name: 'Internet Cafe & Printing',
    ownerTitle: 'Internet Cafe Owner',
    subtitle: 'CV printing, SARS/SASSA forms, gaming & Wi-Fi vouchers',
    price: 70000,
    buildPrice: 38000,
    monthlyIncome: 5200,
    baseMonthlySales: 16500,
    baseMonthlyStockCost: 5200,
    monthlyRentElec: 2600,
    wholesaleCost: 4100,
    localSupplierCost: 5600,
    dodgySupplierCost: 1800,
    happinessBoost: 14,
  },
  {
    id: 'hair_salon',
    name: 'Hair & Beauty Salon',
    ownerTitle: 'Salon Owner',
    subtitle: 'Braids, fades, wigs & weekend grooming rush',
    price: 95000,
    buildPrice: 50000,
    monthlyIncome: 7400,
    baseMonthlySales: 21500,
    baseMonthlyStockCost: 6900,
    monthlyRentElec: 3200,
    wholesaleCost: 5400,
    localSupplierCost: 7500,
    dodgySupplierCost: 2500,
    happinessBoost: 18,
  },
  {
    id: 'car_wash',
    name: 'Car Wash',
    ownerTitle: 'Car Wash Owner',
    subtitle: 'Weekend spin-crowd washes, wax polish & cold drinks',
    price: 120000,
    buildPrice: 65000,
    monthlyIncome: 9500,
    baseMonthlySales: 25500,
    baseMonthlyStockCost: 8200,
    monthlyRentElec: 3800,
    wholesaleCost: 6200,
    localSupplierCost: 8600,
    dodgySupplierCost: 2900,
    happinessBoost: 20,
  },
  {
    id: 'shisanyama',
    name: 'Shisanyama Grill',
    ownerTitle: 'Shisanyama Owner',
    subtitle: 'Weekend braai platters, pap, chakalaka & packed courtyard',
    price: 160000,
    buildPrice: 85000,
    monthlyIncome: 12800,
    baseMonthlySales: 33500,
    baseMonthlyStockCost: 11800,
    monthlyRentElec: 4900,
    wholesaleCost: 8200,
    localSupplierCost: 11200,
    dodgySupplierCost: 3900,
    happinessBoost: 22,
  },
  {
    id: 'taxi_biz',
    name: 'Minibus Taxi',
    ownerTitle: 'Taxi Boss',
    subtitle: 'Quantum commuter route permit, morning peak & rank loads',
    price: 220000,
    buildPrice: 130000,
    monthlyIncome: 16500,
    baseMonthlySales: 40500,
    baseMonthlyStockCost: 14500,
    monthlyRentElec: 5500,
    wholesaleCost: 9800,
    localSupplierCost: 13500,
    dodgySupplierCost: 4600,
    happinessBoost: 24,
  },
  {
    id: 'hardware_store',
    name: 'Hardware & Building Yard',
    ownerTitle: 'Hardware Store Owner',
    subtitle: 'Cement, zinc sheets, paint & township contractor supply',
    price: 280000,
    buildPrice: 150000,
    monthlyIncome: 22000,
    baseMonthlySales: 53000,
    baseMonthlyStockCost: 19500,
    monthlyRentElec: 7500,
    wholesaleCost: 13000,
    localSupplierCost: 17500,
    dodgySupplierCost: 6000,
    happinessBoost: 25,
  },
];

export interface BusinessHostSim {
  alive: boolean;
  age: number;
  months: number;
  money: number;
  name: string;
  stats: {
    health: number;
    happiness: number;
    smarts: number;
    looks: number;
  };
  streetCred?: number;
  reputation?: number;
  workPerformance?: number;
  job?: { id: string; title: string; workplace: string; monthlySalary: number } | null;
  ownedShops?: OwnedBusinessItem[];
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
    effects?: { label: string; positive: boolean }[];
  }[];
  entrepreneurship?: {
    companies?: { name: string }[];
  };
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function clampRep(v: number): number {
  return Math.max(1, Math.min(5, Math.round(v * 10) / 10));
}

function fmtR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getBusinessDef(shopIdOrName?: string): BusinessListingDef {
  return (
    SA_SHOPS.find((s) => s.id === shopIdOrName || s.name === shopIdOrName) ?? SA_SHOPS[0]
  );
}

/**
 * Ensures old saves load cleanly with zero missing fields.
 */
export function normalizeOwnedBusiness(raw: Partial<OwnedBusinessItem>): OwnedBusinessItem {
  const def = getBusinessDef(raw.id ?? raw.businessType ?? raw.name);
  const price = typeof raw.price === 'number' && raw.price > 0 ? raw.price : def.price;
  const legacyStock = typeof raw.stock === 'number' ? raw.stock : 50;
  const clampedStock = Math.max(0, Math.min(100, Math.round(legacyStock)));
  const legacyPriceTier: BusinessPriceTier =
    raw.priceTier ??
    (typeof raw.unitPrice === 'number'
      ? raw.unitPrice <= 45
        ? 'Cheap'
        : raw.unitPrice >= 75
        ? 'Expensive'
        : 'Normal'
      : 'Normal');
  const upgrades = Array.isArray(raw.upgrades) ? [...raw.upgrades] : [];

  return {
    uid: raw.uid ?? `shop_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    id: raw.id ?? def.id,
    name: raw.customName ?? raw.name ?? def.name,
    businessType: raw.businessType ?? def.name,
    customName: raw.customName ?? raw.name ?? def.name,
    acquisitionMode: raw.acquisitionMode ?? 'buy',
    isBuilt: raw.isBuilt ?? true,
    buildTurnsRemaining: raw.buildTurnsRemaining ?? 0,
    level: raw.level ?? Math.max(1, 1 + Math.floor(upgrades.length / 2)),
    price,
    monthlyIncome: typeof raw.monthlyIncome === 'number' ? raw.monthlyIncome : def.monthlyIncome,
    stock: clampedStock,
    pendingWholesaleStock: raw.pendingWholesaleStock ?? 0,
    expiredStock: Boolean(raw.expiredStock),
    staffCount: typeof raw.staffCount === 'number' ? Math.max(0, raw.staffCount) : 1,
    staffWagePerPerson: raw.staffWagePerPerson ?? 3500,
    reputation: typeof raw.reputation === 'number' ? clampRep(raw.reputation) : 3.0,
    condition: typeof raw.condition === 'number' ? clamp(raw.condition) : 85,
    tillCash: typeof raw.tillCash === 'number' ? Math.max(0, Math.round(raw.tillCash)) : 0,
    priceTier: legacyPriceTier,
    upgrades,
    lastMonthlyProfit: raw.lastMonthlyProfit ?? 0,
    lastSales: raw.lastSales ?? 0,
    lastStockCost: raw.lastStockCost ?? 0,
    lastStaffCost: raw.lastStaffCost ?? 0,
    lastRentCost: raw.lastRentCost ?? 0,
    turnsWithoutVisit: raw.turnsWithoutVisit ?? 0,
    nextStockInflationPct: raw.nextStockInflationPct ?? 0,
    boycottTurns: raw.boycottTurns ?? 0,
    totalCollectedCash: raw.totalCollectedCash ?? 0,
    distributor: raw.distributor,
    unitPrice: raw.unitPrice,
    securityLevel:
      typeof raw.securityLevel === 'number'
        ? clamp(raw.securityLevel)
        : clamp((upgrades.includes('cctv') ? 65 : 30) + (raw.hasBakkieGuard ? 20 : 0)),
    staffTrust: typeof raw.staffTrust === 'number' ? clamp(raw.staffTrust) : 70,
    communityRep:
      typeof raw.communityRep === 'number'
        ? clamp(raw.communityRep)
        : clamp((typeof raw.reputation === 'number' ? raw.reputation : 3.0) * 20),
    supplierTrust: typeof raw.supplierTrust === 'number' ? clamp(raw.supplierTrust) : 70,
    ignoredTheftCount: typeof raw.ignoredTheftCount === 'number' ? Math.max(0, raw.ignoredTheftCount) : 0,
    cctvTrapActive: Boolean(raw.cctvTrapActive),
    protectionFeeMonthly:
      typeof raw.protectionFeeMonthly === 'number' ? Math.max(0, raw.protectionFeeMonthly) : 0,
    nightGuardMonthly:
      typeof raw.nightGuardMonthly === 'number' ? Math.max(0, raw.nightGuardMonthly) : 0,
    hasBakkieGuard: Boolean(raw.hasBakkieGuard),
    monthlyRentExtra:
      typeof raw.monthlyRentExtra === 'number' ? Math.max(0, raw.monthlyRentExtra) : 0,
    mashonisaDebt:
      typeof raw.mashonisaDebt === 'number' ? Math.max(0, raw.mashonisaDebt) : 0,
    dodgySupplierActive: Boolean(raw.dodgySupplierActive),
    neighbourFavourOwed: Boolean(raw.neighbourFavourOwed),
    hasInvestor: typeof raw.hasInvestor === 'boolean' ? raw.hasInvestor : false,
    investorPullout: Boolean(raw.investorPullout),
    thiefLabel: Boolean(raw.thiefLabel),
  };
}

/**
 * Push a business log entry ONLY ONCE per (age, months, exact text) to permanently prevent duplicates.
 */
function pushUniqueBusinessLog<T extends BusinessHostSim>(
  next: T,
  text: string,
  tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal',
  effects?: { label: string; positive: boolean }[]
): void {
  const m = next.months ?? 0;
  const dup = next.logs.some(
    (l) => l.age === next.age && (l.months ?? 0) === m && l.text === text
  );
  if (dup) return;
  next.logs.push({
    id: `log_biz_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age: next.age,
    months: m,
    text,
    tone,
    effects: effects && effects.length > 0 ? effects : undefined,
  });
}

/**
 * Header job title fallback when player owns a business instead of Unemployed.
 */
export function getBusinessOwnerHeaderTitle(sim: Pick<BusinessHostSim, 'ownedShops' | 'entrepreneurship'>): string | null {
  const shops = (sim.ownedShops ?? []).map(normalizeOwnedBusiness);
  if (shops.length > 0) {
    const primary = shops[0];
    const def = getBusinessDef(primary.id);
    let label: string;
    if (!primary.isBuilt && (primary.buildTurnsRemaining ?? 0) > 0) {
      label = `Building ${primary.customName || def.name}`;
    } else if (primary.customName && primary.customName !== def.name) {
      label = `${primary.customName} Owner`;
    } else {
      label = def.ownerTitle;
    }
    if (shops.length > 1) {
      return `${label} (+${shops.length - 1})`;
    }
    return label;
  }
  const comps = sim.entrepreneurship?.companies ?? [];
  if (comps.length > 0) {
    const c = comps[0];
    return comps.length > 1 ? `${c.name} Owner (+${comps.length - 1})` : `${c.name} Owner`;
  }
  return null;
}

export function getSuggestedBusinessName(simName: string, shop: BusinessListingDef): string {
  const parts = simName.trim().split(/\s+/);
  const surname = parts.length > 1 ? parts[parts.length - 1] : parts[0] || 'Mzansi';
  const shortMap: Record<string, string> = {
    spaza_shop: 'Spaza',
    kota_shop: 'Kota Spot',
    car_wash: 'Car Wash',
    hair_salon: 'Salon',
    taxi_biz: 'Shuttle',
    internet_cafe: 'Cyber Cafe',
    shisanyama: 'Shisanyama',
    hardware_store: 'Hardware',
  };
  const tail = shortMap[shop.id] ?? shop.name;
  return `${surname}'s ${tail}`;
}

/**
 * Option A: BUY Existing Business (higher price, instant 50% stock, 1 staff, existing customers, earns immediately).
 */
export function buyExistingBusiness<T extends BusinessHostSim>(
  prev: T,
  shop: BusinessListingDef
): { state: T; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (prev.money < shop.price) {
    return { state: prev, ok: false, msg: `Need ${fmtR(shop.price)} to buy ${shop.name}.` };
  }

  const next = structuredClone(prev);
  next.money -= shop.price;
  const created = normalizeOwnedBusiness({
    uid: `shop_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    id: shop.id,
    name: shop.name,
    businessType: shop.name,
    customName: shop.name,
    acquisitionMode: 'buy',
    isBuilt: true,
    buildTurnsRemaining: 0,
    level: 1,
    price: shop.price,
    monthlyIncome: shop.monthlyIncome,
    stock: 50,
    staffCount: 1,
    staffWagePerPerson: 3500,
    reputation: 3.0,
    condition: 82,
    tillCash: 0,
    priceTier: 'Normal',
    upgrades: [],
  });

  next.ownedShops = [...(next.ownedShops ?? []).map(normalizeOwnedBusiness), created];
  next.stats.happiness = clamp(next.stats.happiness + shop.happinessBoost);

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const logText = `${agePrefix}: I bought an existing ${shop.name} for ${fmtR(shop.price)} (50% Stock, 1 Cashier, existing customers ready). 🏪`;
  pushUniqueBusinessLog(next, logText, 'milestone', [
    { label: `-${fmtR(shop.price)}`, positive: false },
    { label: `Happiness +${shop.happinessBoost}`, positive: true },
  ]);

  return {
    state: next,
    ok: true,
    msg: `Bought existing ${shop.name}! Ready with 50% stock and 1 staff member.`,
  };
}

/**
 * Option B: BUILD Your Own Business (cheaper, player names it, 2x +5 MONTHS build time, 0 stock, 0 staff, +Happiness +Street Cred).
 */
export function buildNewBusiness<T extends BusinessHostSim>(
  prev: T,
  shop: BusinessListingDef,
  customNameRaw: string
): { state: T; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  const cleanName = customNameRaw.trim().slice(0, 40);
  if (cleanName.length < 2) {
    return { state: prev, ok: false, msg: 'Please name your business (at least 2 characters).' };
  }
  if (prev.money < shop.buildPrice) {
    return { state: prev, ok: false, msg: `Need ${fmtR(shop.buildPrice)} to build ${cleanName}.` };
  }

  const next = structuredClone(prev);
  next.money -= shop.buildPrice;
  const happyBoost = shop.happinessBoost + 4;
  const credBoost = 8;
  next.stats.happiness = clamp(next.stats.happiness + happyBoost);
  next.streetCred = clamp((next.streetCred ?? 10) + credBoost);

  const created = normalizeOwnedBusiness({
    uid: `shop_b_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    id: shop.id,
    name: cleanName,
    businessType: shop.name,
    customName: cleanName,
    acquisitionMode: 'build',
    isBuilt: false,
    buildTurnsRemaining: 2,
    level: 1,
    price: shop.price, // Built structure valuation matches standard retail value once complete
    monthlyIncome: 0,
    stock: 0,
    staffCount: 0,
    staffWagePerPerson: 3500,
    reputation: 2.5,
    condition: 100,
    tillCash: 0,
    priceTier: 'Normal',
    upgrades: [],
  });

  next.ownedShops = [...(next.ownedShops ?? []).map(normalizeOwnedBusiness), created];
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const logText = `${agePrefix}: I started building my own ${shop.name} called "${cleanName}" for ${fmtR(shop.buildPrice)} (ready in 2 × +5 Months). 🧱`;
  pushUniqueBusinessLog(next, logText, 'milestone', [
    { label: `-${fmtR(shop.buildPrice)}`, positive: false },
    { label: `Happiness +${happyBoost}`, positive: true },
    { label: `Street Cred +${credBoost}`, positive: true },
  ]);

  return {
    state: next,
    ok: true,
    msg: `Started building "${cleanName}"! Takes 2 × +5 MONTHS presses to finish.`,
  };
}

export function getSupplierQuote(
  biz: OwnedBusinessItem,
  supplier: BusinessSupplierKind
): { cost: number; stockGain: number; arrivalLabel: string; note: string } {
  const def = getBusinessDef(biz.id);
  const inflationMult = 1 + (biz.nextStockInflationPct ?? 0) / 100;
  if (supplier === 'wholesale') {
    return {
      cost: Math.round(def.wholesaleCost * inflationMult),
      stockGain: 60,
      arrivalLabel: 'Arrives next +5 MONTHS',
      note: 'Cheap bulk rate · +60% stock next turn',
    };
  }
  if (supplier === 'local') {
    return {
      cost: Math.round(def.localSupplierCost * inflationMult),
      stockGain: 40,
      arrivalLabel: 'Immediate (+40%)',
      note: 'Higher cost, safe & stocked on shelves right now',
    };
  }
  return {
    cost: Math.round(def.dodgySupplierCost * inflationMult),
    stockGain: 45,
    arrivalLabel: 'Immediate (+45%)',
    note: 'Very cheap · 30% chance stock is expired (-1★ Rep, sick customers)',
  };
}

export function orderBusinessStock<T extends BusinessHostSim>(
  prev: T,
  shopUid: string,
  supplier: BusinessSupplierKind
): { state: T; ok: boolean; msg: string; tone: 'good' | 'bad' | 'normal' | 'milestone' } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.', tone: 'bad' };
  const target = shops[idx];
  if (!target.isBuilt) {
    return { state: prev, ok: false, msg: `Finish building ${target.customName} before ordering stock.`, tone: 'bad' };
  }

  const quote = getSupplierQuote(target, supplier);
  if (prev.money < quote.cost) {
    return { state: prev, ok: false, msg: `Need ${fmtR(quote.cost)} for ${supplier} stock.`, tone: 'bad' };
  }

  const next = structuredClone(prev);
  next.money -= quote.cost;
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  biz.nextStockInflationPct = 0;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  let msg = '';
  let tone: 'good' | 'bad' | 'normal' | 'milestone' = 'good';

  if (supplier === 'wholesale') {
    biz.pendingWholesaleStock = Math.min(100, (biz.pendingWholesaleStock ?? 0) + quote.stockGain);
    msg = `I placed a wholesale stock order for ${biz.customName} (-${fmtR(quote.cost)} · +${quote.stockGain}% stock arrives next +5 Months). 📦`;
  } else if (supplier === 'local') {
    biz.stock = clamp((biz.stock ?? 0) + quote.stockGain);
    biz.expiredStock = false;
    msg = `I restocked ${biz.customName} from the local supplier (-${fmtR(quote.cost)} · Stock now ${biz.stock}%). 🚚`;
  } else {
    biz.stock = clamp((biz.stock ?? 0) + quote.stockGain);
    const isExpired = Math.random() < 0.3;
    if (isExpired) {
      biz.expiredStock = true;
      biz.reputation = clampRep((biz.reputation ?? 3) - 1.0);
      next.reputation = clamp((next.reputation ?? 50) - 5);
      tone = 'bad';
      msg = `Dodgy stock backfired at ${biz.customName}! Goods were expired (-1.0★ Rep, customers got sick!). 🤢`;
    } else {
      msg = `Scored cheap stock for ${biz.customName} from a dodgy supplier (-${fmtR(quote.cost)} · Stock ${biz.stock}%). 🤫`;
      tone = 'normal';
    }
  }

  next.ownedShops![idx] = biz;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, tone, [
    { label: `-${fmtR(quote.cost)}`, positive: false },
    ...(tone === 'bad' ? [{ label: '-1.0★ Biz Rep', positive: false }] : []),
  ]);
  return { state: next, ok: true, msg, tone };
}

export function dumpExpiredStock<T extends BusinessHostSim>(
  prev: T,
  shopUid: string
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.' };
  const next = structuredClone(prev);
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  if (!biz.expiredStock) return { state: prev, ok: false, msg: 'No expired stock on shelves.' };

  biz.expiredStock = false;
  biz.stock = clamp((biz.stock ?? 0) - 25);
  next.ownedShops![idx] = biz;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `I cleared all expired goods out of ${biz.customName} (Stock ${biz.stock}% · Health risk cleared). 🧹`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, 'normal');
  return { state: next, ok: true, msg };
}

export function setBusinessPriceTier<T extends BusinessHostSim>(
  prev: T,
  shopUid: string,
  tier: BusinessPriceTier
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.' };
  const next = structuredClone(prev);
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  biz.priceTier = tier;
  next.ownedShops![idx] = biz;

  const desc =
    tier === 'Cheap'
      ? 'Cheap prices (more customers, thinner profit)'
      : tier === 'Expensive'
      ? 'Expensive prices (higher margins, reputation & boycott risk)'
      : 'Normal fair pricing';
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `I set ${biz.customName} pricing to ${tier} — ${desc}. 🏷️`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, tier === 'Expensive' ? 'normal' : 'good');
  return { state: next, ok: true, msg };
}

export function hireBusinessStaff<T extends BusinessHostSim>(
  prev: T,
  shopUid: string
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.' };
  const target = shops[idx];
  if ((target.staffCount ?? 0) >= 3) {
    return { state: prev, ok: false, msg: `${target.customName} already has a full team of 3 staff.` };
  }
  const signupCost = 1500;
  if (prev.money < signupCost) {
    return { state: prev, ok: false, msg: `Need ${fmtR(signupCost)} hiring & uniform fee.` };
  }

  const next = structuredClone(prev);
  next.money -= signupCost;
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  biz.staffCount = (biz.staffCount ?? 0) + 1;
  next.ownedShops![idx] = biz;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `I hired a cashier/worker at ${biz.customName} (-${fmtR(signupCost)} onboarding · Wage ${fmtR(biz.staffWagePerPerson ?? 3500)}/mo · Staff: ${biz.staffCount}). 👥`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, 'good');
  return { state: next, ok: true, msg };
}

export function fireBusinessStaff<T extends BusinessHostSim>(
  prev: T,
  shopUid: string
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.' };
  const target = shops[idx];
  if ((target.staffCount ?? 0) <= 0) {
    return { state: prev, ok: false, msg: `${target.customName} has 0 staff — you are running shifts yourself.` };
  }

  const next = structuredClone(prev);
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
  next.ownedShops![idx] = biz;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg =
    biz.staffCount === 0
      ? `I let my last worker go at ${biz.customName} to cut R3,500/mo wages — now I must work shifts there myself.`
      : `I reduced staff at ${biz.customName} to ${biz.staffCount} (-R3,500/mo wages).`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, 'normal');
  return { state: next, ok: true, msg };
}

export function visitOwnedBusiness<T extends BusinessHostSim>(
  prev: T,
  shopUid: string
): { state: T; ok: boolean; msg: string; tone: 'good' | 'bad' | 'normal' | 'milestone'; collected: number } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.', tone: 'bad', collected: 0 };
  const target = shops[idx];
  if (!target.isBuilt) {
    return { state: prev, ok: false, msg: `${target.customName} is still under construction (${target.buildTurnsRemaining} turns left).`, tone: 'normal', collected: 0 };
  }

  const next = structuredClone(prev);
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  const till = biz.tillCash ?? 0;
  next.money += till;
  biz.tillCash = 0;
  biz.totalCollectedCash = (biz.totalCollectedCash ?? 0) + till;
  biz.turnsWithoutVisit = 0;
  biz.reputation = clampRep((biz.reputation ?? 3) + 0.25);

  const shiftEvents: { text: string; cashBonus: number; condDelta: number; repDelta: number; tone: 'good' | 'bad' | 'normal' }[] = [
    {
      text: 'I worked the counter myself, greeted regulars by name, and kept queues moving fast.',
      cashBonus: 450,
      condDelta: 2,
      repDelta: 0.2,
      tone: 'good',
    },
    {
      text: 'I checked stock invoices, swept the floor, and tightened up shelf display.',
      cashBonus: 200,
      condDelta: 4,
      repDelta: 0.1,
      tone: 'good',
    },
    {
      text:
        (biz.staffCount ?? 0) > 0
          ? 'I ran a surprise till audit on my staff — everything balanced cleanly.'
          : 'Handled an intense afternoon rush solo — customers appreciated the personal service.',
      cashBonus: 350,
      condDelta: 0,
      repDelta: 0.15,
      tone: 'good',
    },
    {
      text: 'A regular customer complained about small change delays, so I smoothed things over with loyalty care.',
      cashBonus: 0,
      condDelta: 1,
      repDelta: 0.1,
      tone: 'normal',
    },
  ];
  const ev = shiftEvents[randInt(0, shiftEvents.length - 1)];
  next.money += ev.cashBonus;
  biz.condition = clamp((biz.condition ?? 80) + ev.condDelta);
  biz.reputation = clampRep((biz.reputation ?? 3) + ev.repDelta);
  next.ownedShops![idx] = biz;

  const totalReceived = till + ev.cashBonus;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Worked a shift at ${biz.customName}: collected ${fmtR(till)} from till${
    ev.cashBonus > 0 ? ` + ${fmtR(ev.cashBonus)} shift takings` : ''
  }. ${ev.text} (+★ Rep)`;

  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, till > 0 ? 'milestone' : ev.tone, [
    ...(totalReceived > 0 ? [{ label: `+${fmtR(totalReceived)}`, positive: true }] : []),
    { label: `Rep ${biz.reputation}★`, positive: true },
  ]);

  return { state: next, ok: true, msg, tone: till > 0 ? 'milestone' : ev.tone, collected: totalReceived };
}

export function buyBusinessUpgrade<T extends BusinessHostSim>(
  prev: T,
  shopUid: string,
  upgradeId: BusinessUpgradeId
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.' };
  const target = shops[idx];
  const upg = BUSINESS_UPGRADES.find((u) => u.id === upgradeId);
  if (!upg) return { state: prev, ok: false, msg: 'Upgrade not found.' };
  if ((target.upgrades ?? []).includes(upgradeId)) {
    return { state: prev, ok: false, msg: `${target.customName} already has ${upg.name}.` };
  }
  if (prev.money < upg.cost) {
    return { state: prev, ok: false, msg: `Need ${fmtR(upg.cost)} for ${upg.name}.` };
  }

  const next = structuredClone(prev);
  next.money -= upg.cost;
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  biz.upgrades = [...(biz.upgrades ?? []), upgradeId];
  biz.level = Math.min(5, 1 + Math.floor(biz.upgrades.length / 2) + (biz.upgrades.length >= 4 ? 1 : 0));
  if (upgradeId === 'signboard') {
    biz.reputation = clampRep((biz.reputation ?? 3) + 0.4);
  }
  biz.condition = clamp((biz.condition ?? 80) + 6);
  next.ownedShops![idx] = biz;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Upgraded ${biz.customName} with ${upg.emoji} ${upg.name} (-${fmtR(upg.cost)}) — ${upg.effectText}.`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, 'milestone', [
    { label: `-${fmtR(upg.cost)}`, positive: false },
    { label: `Level ${biz.level}`, positive: true },
  ]);
  return { state: next, ok: true, msg };
}

export function repairOwnedBusiness<T extends BusinessHostSim>(
  prev: T,
  shopUid: string
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, ok: false, msg: 'Business not found.' };
  const target = shops[idx];
  const cost = Math.max(1200, Math.round(target.price * 0.04));
  if (prev.money < cost) {
    return { state: prev, ok: false, msg: `Need ${fmtR(cost)} for maintenance & deep clean.` };
  }
  const next = structuredClone(prev);
  next.money -= cost;
  const biz = normalizeOwnedBusiness(next.ownedShops![idx]);
  biz.condition = clamp((biz.condition ?? 70) + 30);
  next.ownedShops![idx] = biz;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Cleaned and repaired ${biz.customName} (-${fmtR(cost)} · Condition now ${biz.condition}%). 🛠️`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, 'good');
  return { state: next, ok: true, msg };
}

export function getBusinessSellQuote(bizRaw: OwnedBusinessItem): {
  baseResale: number;
  stockValue: number;
  tillCash: number;
  totalPayout: number;
} {
  const biz = normalizeOwnedBusiness(bizRaw);
  const baseResale = Math.round(biz.price * 0.7);
  const stockValue = Math.round(((biz.stock ?? 0) / 100) * biz.price * 0.25);
  const tillCash = biz.tillCash ?? 0;
  return {
    baseResale,
    stockValue,
    tillCash,
    totalPayout: baseResale + stockValue + tillCash,
  };
}

export function sellOwnedBusiness<T extends BusinessHostSim>(
  prev: T,
  shopUid: string
): { state: T; ok: boolean; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const target = shops.find((s) => s.uid === shopUid);
  if (!target) return { state: prev, ok: false, msg: 'Business not found.' };

  const quote = getBusinessSellQuote(target);
  const next = structuredClone(prev);
  next.ownedShops = (next.ownedShops ?? []).filter((s) => s.uid !== shopUid);
  next.money += quote.totalPayout;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Sold ${target.customName} (${target.businessType}) for ${fmtR(quote.totalPayout)} (70% value ${fmtR(
    quote.baseResale
  )} + Stock ${fmtR(quote.stockValue)}${quote.tillCash > 0 ? ` + Till ${fmtR(quote.tillCash)}` : ''}). 🏪`;
  pushUniqueBusinessLog(next, `${agePrefix}: ${msg}`, 'milestone', [
    { label: `+${fmtR(quote.totalPayout)}`, positive: true },
  ]);
  return { state: next, ok: true, msg };
}

/**
 * Processes all owned businesses on every +5 MONTHS press:
 * - Advances construction if building (2 turns)
 * - Delivers pending Wholesale orders
 * - Computes monthly Sales - Stock Cost - Staff Wages - Rent/Elec breakdown & Life feed entry
 * - Decays stock & updates reputation / boycotts / condition
 * - Triggers authentic Random Shop Events (Load shedding, Robbery, Health Inspector, Community Love, Supplier Hike, Staff Theft, Competitor)
 */
export function processOwnedBusinessesTurn<T extends BusinessHostSim>(
  next: T,
  opts: {
    periodMonths: number;
    worldRevenueMult: number;
    corpTaxRate: number;
    agePrefix: string;
    suppressRandomEvents?: boolean;
  }
): { grossBizProfit: number; bizTaxDeducted: number; netBizProfit: number } {
  const rawShops = next.ownedShops ?? [];
  if (rawShops.length === 0) {
    return { grossBizProfit: 0, bizTaxDeducted: 0, netBizProfit: 0 };
  }

  let grossBizProfit = 0;
  let bizTaxDeducted = 0;
  let netBizProfit = 0;

  const updatedShops: OwnedBusinessItem[] = rawShops.map((raw) => {
    const biz = normalizeOwnedBusiness(raw);
    const def = getBusinessDef(biz.id);

    // Case 1: Still Under Construction
    if (!biz.isBuilt && (biz.buildTurnsRemaining ?? 0) > 0) {
      biz.buildTurnsRemaining = Math.max(0, (biz.buildTurnsRemaining ?? 1) - 1);
      biz.lastSales = 0;
      biz.lastStockCost = 0;
      biz.lastStaffCost = 0;
      biz.lastRentCost = 0;
      biz.lastMonthlyProfit = 0;
      biz.monthlyIncome = 0;

      if (biz.buildTurnsRemaining === 0) {
        biz.isBuilt = true;
        pushUniqueBusinessLog(
          next,
          `${opts.agePrefix}: 🏗️ Construction complete! ${biz.customName} (${biz.businessType}) is open — order stock in Assets > My Businesses to start earning!`,
          'milestone',
          [{ label: 'Ready to Open', positive: true }]
        );
      } else {
        pushUniqueBusinessLog(
          next,
          `${opts.agePrefix}: 🧱 ${biz.customName} is still under construction (${biz.buildTurnsRemaining} × +5 Months left · R0 earned while building).`,
          'normal'
        );
      }
      return biz;
    }

    biz.isBuilt = true;
    biz.turnsWithoutVisit = (biz.turnsWithoutVisit ?? 0) + 1;

    // Deliver Wholesale shipment ordered last turn
    if ((biz.pendingWholesaleStock ?? 0) > 0) {
      const gained = biz.pendingWholesaleStock!;
      biz.stock = clamp((biz.stock ?? 0) + gained);
      biz.pendingWholesaleStock = 0;
      biz.expiredStock = false;
      pushUniqueBusinessLog(
        next,
        `${opts.agePrefix}: 📦 Wholesale delivery arrived at ${biz.customName} (+${gained}% Stock · now ${biz.stock}%).`,
        'good'
      );
    }

    const staffCount = biz.staffCount ?? 0;
    const staffWage = biz.staffWagePerPerson ?? 3500;
    const staffCost = staffCount * staffWage;
    const extraObligations =
      (biz.monthlyRentExtra ?? 0) +
      (biz.protectionFeeMonthly ?? 0) +
      (biz.nightGuardMonthly ?? 0);
    const rentCost = def.monthlyRentElec + extraObligations;
    const upgrades = biz.upgrades ?? [];

    // Zero-staff owner time pressure if holding a full-time job simultaneously
    if (staffCount === 0 && next.job) {
      next.workPerformance = clamp((next.workPerformance ?? 70) - 2);
    }

    // Check if stock is 0
    if ((biz.stock ?? 0) <= 0) {
      biz.stock = 0;
      const loss = -(staffCost + rentCost);
      biz.lastSales = 0;
      biz.lastStockCost = 0;
      biz.lastStaffCost = staffCost;
      biz.lastRentCost = rentCost;
      biz.lastMonthlyProfit = loss;
      biz.monthlyIncome = loss;
      biz.reputation = clampRep((biz.reputation ?? 3) - 0.3);

      const periodLoss = Math.abs(loss * Math.min(2, Math.ceil(opts.periodMonths / 3)));
      const fromTill = Math.min(biz.tillCash ?? 0, periodLoss);
      biz.tillCash = Math.max(0, (biz.tillCash ?? 0) - fromTill);
      next.money -= periodLoss - fromTill;

      pushUniqueBusinessLog(
        next,
        `${opts.agePrefix}: ⚠️ ${biz.customName}: Out of Stock (0%)! Sales R0, Staff -${fmtR(staffCost)}, Rent/Elec -${fmtR(rentCost)}, Profit ${fmtR(loss)} (-0.3★ Rep)`,
        'bad',
        [{ label: `-${fmtR(periodLoss)}`, positive: false }]
      );
      return biz;
    }

    // Compute Monthly Sales & Costs
    const repMult = 0.65 + ((biz.reputation ?? 3) - 1) * 0.2; // 1★ -> 0.65, 3★ -> 1.05, 5★ -> 1.45
    const priceTrafficMult =
      biz.priceTier === 'Cheap' ? 1.15 : biz.priceTier === 'Expensive' ? 0.85 : 1.0;
    const priceMarginMult =
      biz.priceTier === 'Cheap' ? 0.72 : biz.priceTier === 'Expensive' ? 1.38 : 1.0;
    const staffMult = staffCount === 0 ? 0.78 : staffCount === 1 ? 1.0 : staffCount === 2 ? 1.2 : 1.38;
    const conditionMult = (biz.condition ?? 80) < 40 ? 0.75 : (biz.condition ?? 80) >= 80 ? 1.05 : 1.0;
    const upgradeBonusPct = upgrades.reduce((acc, uId) => {
      const defU = BUSINESS_UPGRADES.find((u) => u.id === uId);
      return acc + (defU?.salesBonusPct ?? 0);
    }, 0);
    const upgradeMult = 1 + upgradeBonusPct / 100;
    const boycottMult = (biz.boycottTurns ?? 0) > 0 ? 0.35 : 1.0;
    if ((biz.boycottTurns ?? 0) > 0) {
      biz.boycottTurns = Math.max(0, (biz.boycottTurns ?? 0) - 1);
    }

    const monthlySales = Math.round(
      def.baseMonthlySales *
        repMult *
        priceTrafficMult *
        priceMarginMult *
        staffMult *
        conditionMult *
        upgradeMult *
        boycottMult *
        opts.worldRevenueMult
    );

    const spoilageReduction = upgrades.includes('fridge') ? 0.75 : 1.0;
    const monthlyStockCost = Math.round(
      def.baseMonthlyStockCost * priceTrafficMult * staffMult * spoilageReduction
    );
    const monthlyProfit = monthlySales - monthlyStockCost - staffCost - rentCost;

    // Update metrics
    biz.lastSales = monthlySales;
    biz.lastStockCost = monthlyStockCost;
    biz.lastStaffCost = staffCost;
    biz.lastRentCost = rentCost;
    biz.lastMonthlyProfit = monthlyProfit;
    biz.monthlyIncome = monthlyProfit;

    // Stock burn per +5 MONTHS turn (faster when Cheap or busy, slower with Fridge/Staff)
    const staffPreserve = Math.min(12, staffCount * 4);
    const baseBurn = Math.round(28 * priceTrafficMult * spoilageReduction) - staffPreserve;
    const stockBurn = Math.max(12, Math.min(48, baseBurn));
    biz.stock = clamp((biz.stock ?? 0) - stockBurn);
    biz.condition = clamp((biz.condition ?? 80) - randInt(3, 6));

    // Pricing consequences
    if (biz.priceTier === 'Expensive') {
      biz.reputation = clampRep((biz.reputation ?? 3) - 0.25);
      if (Math.random() < 0.18) {
        biz.boycottTurns = 1;
        pushUniqueBusinessLog(
          next,
          `${opts.agePrefix}: 🪧 Community Boycott hit ${biz.customName} over high prices! Customers are staying away (-65% sales next turn).`,
          'bad'
        );
      }
    } else if (biz.priceTier === 'Cheap') {
      biz.reputation = clampRep((biz.reputation ?? 3) + 0.15);
    }

    // Period settlement into Shop Till (so robbery/CCTV/Visit Shop matter) minus SARS corp tax
    const periodGross = monthlyProfit * opts.periodMonths;
    if (periodGross > 0) {
      const tax = Math.round(periodGross * opts.corpTaxRate * 0.5);
      const netCash = Math.max(0, periodGross - tax);
      grossBizProfit += periodGross;
      bizTaxDeducted += tax;
      netBizProfit += netCash;
      biz.tillCash = (biz.tillCash ?? 0) + netCash;
    } else if (periodGross < 0) {
      const absLoss = Math.abs(periodGross);
      const fromTill = Math.min(biz.tillCash ?? 0, absLoss);
      biz.tillCash = Math.max(0, (biz.tillCash ?? 0) - fromTill);
      next.money -= absLoss - fromTill;
    }

    pushUniqueBusinessLog(
      next,
      `${opts.agePrefix}: ${biz.customName}: Sales +${fmtR(monthlySales)}, Stock -${fmtR(
        monthlyStockCost
      )}, Staff -${fmtR(staffCost)}, Rent/Elec -${fmtR(rentCost)}, Profit ${
        monthlyProfit >= 0 ? '+' : ''
      }${fmtR(monthlyProfit)}/mo${periodGross > 0 ? ` (Till +${fmtR(periodGross - Math.round(periodGross * opts.corpTaxRate * 0.5))})` : ''} 🏪`,
      monthlyProfit >= 0 ? 'good' : 'bad'
    );

    // Random Shop Event (~55% chance per turn on built shop, skipped if interactive Drama popup fires)
    if (!opts.suppressRandomEvents && Math.random() < 0.55) {
      const pool: (
        | 'loadshedding'
        | 'robbery'
        | 'health'
        | 'community'
        | 'supplier_hike'
        | 'staff_issue'
        | 'competitor'
      )[] = [
        'loadshedding',
        'robbery',
        'health',
        'community',
        'supplier_hike',
        'competitor',
        ...(staffCount > 0 ? (['staff_issue'] as const) : []),
      ];
      const pickEv = pool[randInt(0, pool.length - 1)];

      if (pickEv === 'loadshedding') {
        if (upgrades.includes('generator')) {
          biz.reputation = clampRep((biz.reputation ?? 3) + 0.15);
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: ⚡ Stage 6 Load Shedding hit — ${biz.customName}'s Generator kept fridges & tills running smoothly!`,
            'good'
          );
        } else {
          const lossAmt = 900;
          biz.stock = clamp((biz.stock ?? 0) - 22);
          next.money -= lossAmt;
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: 🕯️ Stage 6 Load Shedding spoiled milk & meat at ${biz.customName}! Lost 22% Stock & -R900 (buy a Generator to stop this).`,
            'bad'
          );
        }
      } else if (pickEv === 'robbery') {
        if (upgrades.includes('cctv') || (biz.securityLevel ?? 30) >= 75 || (biz.nightGuardMonthly ?? 0) > 0) {
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: 📹 Thieves scoped ${biz.customName}, saw your CCTV & security, and fled empty-handed!`,
            'good'
          );
        } else {
          const stolen = Math.min(biz.tillCash ?? 0, Math.max(1200, Math.round((biz.tillCash ?? 0) * 0.55)));
          if (stolen > 0) {
            biz.tillCash = Math.max(0, (biz.tillCash ?? 0) - stolen);
          } else {
            next.money -= 1200;
          }
          next.stats.happiness = clamp(next.stats.happiness - 6);
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: 🚨 Robbery at ${biz.customName}! Lost ${fmtR(stolen > 0 ? stolen : 1200)} from the till (install CCTV to protect till cash).`,
            'bad'
          );
        }
      } else if (pickEv === 'health') {
        if (biz.expiredStock || (biz.condition ?? 80) < 60) {
          const fine = biz.expiredStock ? 4500 : 2500;
          next.money -= fine;
          biz.reputation = clampRep((biz.reputation ?? 3) - 0.5);
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: 🩺 Health Inspector fined ${biz.customName} ${fmtR(fine)} for ${
              biz.expiredStock ? 'expired stock' : `low cleanliness (${biz.condition}%)`
            }!`,
            'bad'
          );
        } else {
          biz.reputation = clampRep((biz.reputation ?? 3) + 0.25);
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: 🩺 Health Inspector praised ${biz.customName}'s clean shelves & passed inspection (+0.25★ Rep)!`,
            'good'
          );
        }
      } else if (pickEv === 'community') {
        biz.reputation = clampRep((biz.reputation ?? 3) + 1.0);
        const boom = 2800;
        biz.tillCash = (biz.tillCash ?? 0) + boom;
        pushUniqueBusinessLog(
          next,
          `${opts.agePrefix}: 🎉 The community loves ${biz.customName}'s service! Reputation +1.0★ & Sales boom (+${fmtR(boom)} till)!`,
          'milestone'
        );
      } else if (pickEv === 'supplier_hike') {
        biz.nextStockInflationPct = 20;
        pushUniqueBusinessLog(
          next,
          `${opts.agePrefix}: 📈 Suppliers hiked prices across the township — ${biz.customName}'s next stock order will cost +20%.`,
          'normal'
        );
      } else if (pickEv === 'staff_issue') {
        const neglect = (biz.turnsWithoutVisit ?? 0) >= 2;
        if (neglect && !upgrades.includes('cctv')) {
          const skimmed = Math.min(biz.tillCash ?? 0, randInt(1200, 3200));
          biz.tillCash = Math.max(0, (biz.tillCash ?? 0) - skimmed);
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: 😒 Because you haven't visited ${biz.customName}, staff skimmed ${fmtR(
              skimmed > 0 ? skimmed : 1500
            )} from the till! Visit your shop regularly.`,
            'bad'
          );
        } else {
          biz.reputation = clampRep((biz.reputation ?? 3) - 0.2);
          pushUniqueBusinessLog(
            next,
            `${opts.agePrefix}: ⏰ A worker at ${biz.customName} didn't show up on Monday morning — queues backed up (-0.2★ Rep).`,
            'bad'
          );
        }
      } else if (pickEv === 'competitor') {
        biz.reputation = clampRep((biz.reputation ?? 3) - 0.2);
        pushUniqueBusinessLog(
          next,
          `${opts.agePrefix}: 🏪 A rival shop opened right across the road from ${biz.customName}! Watch your prices & upgrades.`,
          'normal'
        );
      }
    }

    return biz;
  });

  next.ownedShops = updatedShops;
  return { grossBizProfit, bizTaxDeducted, netBizProfit };
}
