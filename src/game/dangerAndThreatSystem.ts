/**
 * Mzansi Life — Danger, Threat, Warning & Protection System.
 *
 * Calculates a dynamic 0-100 Danger Level from who the player actually is
 * (job, fame, political power, net worth, crime/underworld, location, enemies)
 * minus paid/active protection. Builds tension with 1-2 year warning signs
 * before any major attack, never kills players unfairly, and connects directly
 * to existing SimState fields without modifying existing job/fame systems.
 */

export type ThreatCategory =
  | 'politician'
  | 'celebrity'
  | 'footballer'
  | 'business_rich'
  | 'law_enforcement'
  | 'criminal'
  | 'farmer'
  | 'township_street'
  | 'normal';

export type ThreatSeverity = 'Low' | 'Medium' | 'High' | 'Critical';
export type BodyguardTier = 'none' | 'basic' | 'pro' | 'elite';

export type ProtectionItemId =
  | 'secureEstate'
  | 'armouredCar'
  | 'cctv'
  | 'panicButton'
  | 'guardDogs'
  | 'firearmLicence'
  | 'sapsProtection';

export interface BodyguardTierDef {
  id: BodyguardTier;
  label: string;
  count: number;
  monthlyCost: number;
  dangerReduction: number;
  summary: string;
}

export const BODYGUARD_TIERS: BodyguardTierDef[] = [
  {
    id: 'none',
    label: 'No Bodyguards',
    count: 0,
    monthlyCost: 0,
    dangerReduction: 0,
    summary: 'No personal close-protection detail.',
  },
  {
    id: 'basic',
    label: '1 Armed Guard',
    count: 1,
    monthlyCost: 15000,
    dangerReduction: 12,
    summary: 'Basic private guard for daily errands & events.',
  },
  {
    id: 'pro',
    label: '2 Bodyguards (Pro)',
    count: 2,
    monthlyCost: 40000,
    dangerReduction: 22,
    summary: '24/7 rotation, route sweeps & threat interception.',
  },
  {
    id: 'elite',
    label: '4 Elite Protection Team',
    count: 4,
    monthlyCost: 80000,
    dangerReduction: 30,
    summary: 'VIP tactical team with ex-special forces lead.',
  },
];

export interface ProtectionItemDef {
  id: ProtectionItemId;
  label: string;
  icon: string;
  oneTimeCost: number;
  monthlyCost: number;
  dangerReduction: number;
  summary: string;
  politicianOnly?: boolean;
}

export const PROTECTION_ITEMS: ProtectionItemDef[] = [
  {
    id: 'secureEstate',
    label: 'Secure Estate / Farm Security',
    icon: '🏰',
    oneTimeCost: 0,
    monthlyCost: 12000,
    dangerReduction: 20,
    summary: 'Gated perimeter, electric fence, 24h access control & patrols.',
  },
  {
    id: 'armouredCar',
    label: 'Armoured Vehicle',
    icon: '🚙',
    oneTimeCost: 450000,
    monthlyCost: 2500,
    dangerReduction: 10,
    summary: 'B6 ballistic glass & run-flat tyres against hijack/sniper.',
  },
  {
    id: 'firearmLicence',
    label: 'Legal Firearm Licence',
    icon: '🛡️',
    oneTimeCost: 12000,
    monthlyCost: 350,
    dangerReduction: 8,
    summary: 'SAPS competency, safe & legal self-defence sidearm.',
  },
  {
    id: 'guardDogs',
    label: 'Guard Dogs (Boerboels)',
    icon: '🐕',
    oneTimeCost: 8500,
    monthlyCost: 1200,
    dangerReduction: 7,
    summary: 'Deters home invasions, break-ins & night-time farm attacks.',
  },
  {
    id: 'cctv',
    label: 'CCTV & Perimeter Alarms',
    icon: '📷',
    oneTimeCost: 18000,
    monthlyCost: 650,
    dangerReduction: 6,
    summary: 'Live cameras & early alert before intruders breach.',
  },
  {
    id: 'panicButton',
    label: 'Armed Response Panic Button',
    icon: '🚨',
    oneTimeCost: 2500,
    monthlyCost: 550,
    dangerReduction: 6,
    summary: 'Rapid private response button linked to your phone.',
  },
  {
    id: 'sapsProtection',
    label: 'SAPS VIP Protection Unit',
    icon: '🚓',
    oneTimeCost: 0,
    monthlyCost: 0,
    dangerReduction: 18,
    summary: 'Free state detail for high office. Warning: can leak routes if approval is low.',
    politicianOnly: true,
  },
];

export interface DangerEnemy {
  id: string;
  name: string;
  role: string;
  reason: string;
  threatLevel: ThreatSeverity;
  category: ThreatCategory;
  createdAge: number;
  active: boolean;
}

export interface ActiveThreat {
  id: string;
  title: string;
  category: ThreatCategory;
  severity: ThreatSeverity;
  enemyName: string;
  stage: 1 | 2 | 3; // 1 = Year 1 warning, 2 = Year 2 escalation, 3 = Ready to strike
  yearsActive: number;
  warningsIgnored: number;
  reportedToPolice: boolean;
  lastWarningText: string;
  startedAge: number;
}

export interface ProtectionState {
  bodyguardTier: BodyguardTier;
  bodyguardsAlive: number;
  secureEstate: boolean;
  armouredCar: boolean;
  cctv: boolean;
  panicButton: boolean;
  guardDogs: boolean;
  firearmLicence: boolean;
  sapsProtection: boolean;
  layingLow: boolean;
  paidProtectionMonths: number;
}

export interface DangerEventChoice {
  id: string;
  label: string;
  description: string;
  costRand?: number;
  successPct?: number; // Explicitly shown on attack choices e.g. "Fight Back (35% success)"
  riskTag: 'Low Risk' | 'Moderate Risk' | 'High Risk' | 'Safe' | 'Extreme Risk';
  disabledReason?: string;
}

export interface PendingDangerEvent {
  id: string;
  kind: 'warning' | 'attack' | 'small_incident';
  category: ThreatCategory;
  severity: ThreatSeverity;
  title: string;
  description: string;
  enemyName: string;
  threatId?: string;
  stage?: 1 | 2 | 3;
  choices: DangerEventChoice[];
  firedAtAge: number;
}

export interface PoliceInvestigationState {
  id: string;
  title: string;
  suspect: string;
  progressPct: number;
  startedAge: number;
  resolved: boolean;
}

export interface DangerState {
  enemies: DangerEnemy[];
  activeThreats: ActiveThreat[];
  protection: ProtectionState;
  mentalConditions: string[]; // Trauma, Anxiety, Depression, PTSD
  pendingEvent: PendingDangerEvent | null;
  activeInvestigation: PoliceInvestigationState | null;
  partnerWantsMove: boolean;
  sympathyVotesBonus: number;
  lastSmallEventAge: number;
  lastBigAttackAge: number;
  totalAttacksSurvived: number;
  totalWarningsIgnored: number;
  lastDangerLevel: number;
}

export interface DangerBreakdownItem {
  label: string;
  delta: number;
  tone: 'danger' | 'safe' | 'neutral';
}

export interface DangerCalculation {
  totalDanger: number; // 0-100
  baseDanger: number;
  protectionReduction: number;
  monthlyProtectionCost: number;
  riskCategory: 'Peaceful' | 'Low' | 'Elevated' | 'High' | 'Critical';
  primaryCategory: ThreatCategory;
  breakdown: DangerBreakdownItem[];
}

export interface DangerSimLike {
  age: number;
  money: number;
  stats: { health: number; happiness: number; smarts: number; looks: number };
  city?: string;
  birthplace?: string;
  livingPlaceId?: string;
  job?: { id?: string; title?: string; monthlySalary?: number } | null;
  actorFame?: number;
  musicFame?: number;
  tiktok?: { followers?: number } | null;
  politicalOffice?: {
    roleId: 'councillor' | 'mayor' | 'minister' | 'president';
    title: string;
    approvalRating: number;
    policiesEnacted?: number;
  } | null;
  gang?: { rank?: string; weeklyMoney?: number } | null;
  hasCriminalRecord?: boolean;
  murderCount?: number;
  wantedStars?: number;
  isFugitive?: boolean;
  heat?: number;
  streetCred?: number;
  karma?: number;
  stress?: number;
  stressLevel?: number;
  ownedHouses?: { value?: number; price?: number; name?: string; location?: string }[];
  ownedCars?: { value?: number; price?: number; name?: string }[];
  ownedShops?: { value?: number; monthlyProfit?: number; name?: string }[];
  farmingState?: { landStatus?: string } | null;
  ownedWeapons?: string[];
  equippedWeapon?: string;
  revengeThreats?: { avengerName?: string; reason?: string; meter?: number }[];
  prison?: { inPrison?: boolean } | null;
  luck?: number;
  willpower?: number;
  partner?: string | null;
  dangerState?: DangerState;
  alive?: boolean;
}

const SA_ENEMY_NAMES = [
  'Vusi Mkhize',
  'Kagiso Molefe',
  'Riaan Botha',
  'Thabo Dlamini',
  'Nadia Naidoo',
  'Mzwandile Zulu',
  'Derrick Hendricks',
  'Siphiwe Khumalo',
  'Lethabo Mokoena',
  'Jaco Pretorius',
  'Bongani Ndlovu',
  'Faisal Patel',
];

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

export function createDefaultProtectionState(): ProtectionState {
  return {
    bodyguardTier: 'none',
    bodyguardsAlive: 0,
    secureEstate: false,
    armouredCar: false,
    cctv: false,
    panicButton: false,
    guardDogs: false,
    firearmLicence: false,
    sapsProtection: false,
    layingLow: false,
    paidProtectionMonths: 0,
  };
}

export function createDefaultDangerState(): DangerState {
  return {
    enemies: [],
    activeThreats: [],
    protection: createDefaultProtectionState(),
    mentalConditions: [],
    pendingEvent: null,
    activeInvestigation: null,
    partnerWantsMove: false,
    sympathyVotesBonus: 0,
    lastSmallEventAge: -10,
    lastBigAttackAge: -20,
    totalAttacksSurvived: 0,
    totalWarningsIgnored: 0,
    lastDangerLevel: 0,
  };
}

export function ensureDangerState(sim: { dangerState?: DangerState }): DangerState {
  if (!sim.dangerState) {
    return createDefaultDangerState();
  }
  return {
    ...createDefaultDangerState(),
    ...sim.dangerState,
    protection: {
      ...createDefaultProtectionState(),
      ...(sim.dangerState.protection ?? {}),
    },
    enemies: Array.isArray(sim.dangerState.enemies) ? [...sim.dangerState.enemies] : [],
    activeThreats: Array.isArray(sim.dangerState.activeThreats)
      ? [...sim.dangerState.activeThreats]
      : [],
    mentalConditions: Array.isArray(sim.dangerState.mentalConditions)
      ? [...sim.dangerState.mentalConditions]
      : [],
  };
}

export function estimateSimNetWorth(sim: DangerSimLike): number {
  const houses = (sim.ownedHouses ?? []).reduce(
    (sum, h) => sum + Math.max(0, h.value ?? h.price ?? 0),
    0
  );
  const cars = (sim.ownedCars ?? []).reduce(
    (sum, c) => sum + Math.max(0, c.value ?? c.price ?? 0),
    0
  );
  const shops = (sim.ownedShops ?? []).reduce((sum, s) => sum + Math.max(0, s.value ?? 0), 0);
  return Math.max(0, Math.round((sim.money ?? 0) + houses + cars + shops));
}

export function getBodyguardTierDef(tier: BodyguardTier): BodyguardTierDef {
  return BODYGUARD_TIERS.find((t) => t.id === tier) ?? BODYGUARD_TIERS[0];
}

export function getMonthlyProtectionCost(
  protection: ProtectionState,
  isPoliticalOfficeHolder: boolean
): number {
  let cost = 0;
  const bg = getBodyguardTierDef(protection.bodyguardTier);
  if (protection.bodyguardTier !== 'none' && protection.bodyguardsAlive > 0) {
    cost += bg.monthlyCost;
  }
  for (const item of PROTECTION_ITEMS) {
    if (item.id === 'sapsProtection') {
      if (isPoliticalOfficeHolder && protection.sapsProtection) {
        cost += item.monthlyCost;
      }
      continue;
    }
    if (protection[item.id]) {
      cost += item.monthlyCost;
    }
  }
  return cost;
}

export function isPoliticianSim(sim: DangerSimLike): boolean {
  if (sim.politicalOffice) return true;
  const t = (sim.job?.title ?? '').toLowerCase();
  return /president|mayor|minister|politician|councillor|mp\b/.test(t);
}

export function isHighOfficeSim(sim: DangerSimLike): boolean {
  if (sim.politicalOffice) {
    return (
      sim.politicalOffice.roleId === 'president' ||
      sim.politicalOffice.roleId === 'minister' ||
      sim.politicalOffice.roleId === 'mayor'
    );
  }
  const t = (sim.job?.title ?? '').toLowerCase();
  return /president|mayor|minister/.test(t);
}

export function isCriminalSim(sim: DangerSimLike): boolean {
  const t = (sim.job?.title ?? '').toLowerCase();
  if (sim.isFugitive || (sim.murderCount ?? 0) > 0 || (sim.wantedStars ?? 0) >= 2) return true;
  if (sim.gang) return true;
  return /crime boss|kingpin|drug dealer|dealer|robber|hitman|gangster|hijacker|smuggler|underworld|scammer|cartel/.test(
    t
  );
}

export function isCelebritySim(sim: DangerSimLike): boolean {
  const t = (sim.job?.title ?? '').toLowerCase();
  const maxFame = Math.max(sim.actorFame ?? 0, sim.musicFame ?? 0);
  const followers = sim.tiktok?.followers ?? 0;
  if (maxFame >= 35 || followers >= 100_000) return true;
  return /actor|actress|musician|rapper|singer|dj|artist|influencer|celebrity|producer|amapiano/.test(
    t
  );
}

export function isFootballerSim(sim: DangerSimLike): boolean {
  const t = (sim.job?.title ?? '').toLowerCase();
  return /football|soccer|psl|striker|midfielder|goalkeeper|defender|athlete/.test(t);
}

export function isLawEnforcementSim(sim: DangerSimLike): boolean {
  const t = (sim.job?.title ?? '').toLowerCase();
  return /police|saps|officer|soldier|sandf|military|security guard|bodyguard|detective|cop\b/.test(
    t
  );
}

export function isFarmerSim(sim: DangerSimLike): boolean {
  const t = (sim.job?.title ?? '').toLowerCase();
  if (sim.farmingState?.landStatus && sim.farmingState.landStatus !== 'NONE') return true;
  return /farmer|agriculture|rancher|agri/.test(t);
}

export function detectPrimaryThreatCategory(sim: DangerSimLike, netWorth?: number): ThreatCategory {
  const nw = netWorth ?? estimateSimNetWorth(sim);
  if (isHighOfficeSim(sim) || isPoliticianSim(sim)) return 'politician';
  if (isCriminalSim(sim)) return 'criminal';
  if (isLawEnforcementSim(sim)) return 'law_enforcement';
  if (isFootballerSim(sim)) return 'footballer';
  if (isCelebritySim(sim)) return 'celebrity';
  if ((sim.ownedShops?.length ?? 0) > 0 && nw >= 2_500_000) return 'business_rich';
  if (isFarmerSim(sim)) return 'farmer';
  const loc = `${sim.livingPlaceId ?? ''} ${sim.city ?? ''} ${sim.birthplace ?? ''}`.toLowerCase();
  if (/township|backroom|shack|homeless|soweto|khayelitsha|alexandra|mitchells|umlazi|tembisa/.test(loc)) {
    return 'township_street';
  }
  return 'normal';
}

function getLocationInfo(sim: DangerSimLike): { label: string; danger: number } {
  const id = (sim.livingPlaceId ?? '').toLowerCase();
  const city = `${sim.city ?? ''} ${sim.birthplace ?? ''}`.toLowerCase();
  const houseNames = (sim.ownedHouses ?? []).map((h) => (h.name ?? '') + ' ' + (h.location ?? '')).join(' ').toLowerCase();
  if (id === 'homeless') return { label: 'Homeless / Street', danger: 28 };
  if (/sandton|clifton|camps bay|waterfall|constantia|hydepark|bryanston|penthouse|mansion|villa/.test(city + ' ' + houseNames + ' ' + id)) {
    return { label: 'Wealthy Area (Sandton / Luxury)', danger: 20 };
  }
  if (/farm|rural|karoo|limpopo|freestate|free state|mpumalanga|plot|smallholding/.test(city + ' ' + houseNames + ' ' + id) || isFarmerSim(sim)) {
    return { label: 'Remote Farm Area', danger: 18 };
  }
  if (/shack|backroom|township|soweto|khayelitsha|alexandra|umlazi|tembisa|flat_cheap|rdp/.test(id + ' ' + city)) {
    return { label: 'Township / High-Crime Area', danger: 15 };
  }
  if (id === 'parents_free' || id === 'parents_paid') {
    return { label: 'Family Home', danger: sim.age < 18 ? 6 : 10 };
  }
  return { label: 'Suburban Area', danger: 8 };
}

export function calculateDangerBreakdown(
  sim: DangerSimLike,
  explicitNetWorth?: number
): DangerCalculation {
  const ds = ensureDangerState(sim);
  const netWorth = explicitNetWorth ?? estimateSimNetWorth(sim);
  const breakdown: DangerBreakdownItem[] = [];

  if (sim.age < 12) {
    return {
      totalDanger: 5,
      baseDanger: 5,
      protectionReduction: 0,
      monthlyProtectionCost: 0,
      riskCategory: 'Peaceful',
      primaryCategory: 'normal',
      breakdown: [{ label: 'Childhood (Protected by Family)', delta: 5, tone: 'safe' }],
    };
  }

  if (sim.prison?.inPrison) {
    return {
      totalDanger: 45,
      baseDanger: 45,
      protectionReduction: 0,
      monthlyProtectionCost: 0,
      riskCategory: 'Elevated',
      primaryCategory: 'criminal',
      breakdown: [{ label: 'Correctional Facility Risk', delta: 45, tone: 'danger' }],
    };
  }

  let base = 0;

  // 1. Area / Location
  const loc = getLocationInfo(sim);
  base += loc.danger;
  breakdown.push({ label: loc.label, delta: loc.danger, tone: loc.danger >= 15 ? 'danger' : 'neutral' });

  // 2. Political Power
  if (isPoliticianSim(sim)) {
    const role = sim.politicalOffice?.roleId;
    const polBase =
      role === 'president'
        ? 72
        : role === 'minister'
        ? 62
        : role === 'mayor'
        ? 56
        : role === 'councillor'
        ? 38
        : /president/.test((sim.job?.title ?? '').toLowerCase())
        ? 72
        : 52;
    const approval = sim.politicalOffice?.approvalRating ?? 55;
    const approvalPen = approval < 35 ? 16 : approval < 50 ? 8 : 0;
    const karmaPen = (sim.karma ?? 50) < 35 ? 8 : 0;
    const totalPol = polBase + approvalPen + karmaPen;
    base = Math.max(base, totalPol);
    breakdown.push({
      label: approvalPen > 0 ? 'High Office & Low Approval' : 'Political Power Target',
      delta: totalPol,
      tone: 'danger',
    });
  }

  // 3. Crime / Underworld
  if (isCriminalSim(sim)) {
    const jobTitle = (sim.job?.title ?? '').toLowerCase();
    const isBoss = /boss|kingpin|cartel|leader/.test(jobTitle) || (sim.streetCred ?? 0) >= 75;
    const crimeDanger =
      (isBoss ? 78 : 66) +
      Math.min(18, (sim.wantedStars ?? 0) * 5 + (sim.murderCount ?? 0) * 6) +
      (sim.isFugitive ? 20 : 0);
    base = Math.max(base, crimeDanger);
    breakdown.push({
      label: sim.isFugitive ? 'Fugitive / Most Wanted' : 'Underworld / Crime Exposure',
      delta: Math.min(95, crimeDanger),
      tone: 'danger',
    });
  } else if (sim.hasCriminalRecord) {
    base += 8;
    breakdown.push({ label: 'Criminal Record & Past Ties', delta: 8, tone: 'danger' });
  }

  // 4. Fame (Actor / Musician / Influencer)
  const maxFame = Math.max(sim.actorFame ?? 0, sim.musicFame ?? 0);
  const followers = sim.tiktok?.followers ?? 0;
  if (maxFame >= 20 || followers >= 50_000) {
    const followerScore =
      followers >= 1_000_000 ? 48 : followers >= 500_000 ? 42 : followers >= 100_000 ? 30 : followers >= 50_000 ? 18 : 0;
    const fameScore = Math.max(Math.round(maxFame * 0.55), followerScore);
    const totalFameDanger = Math.min(58, fameScore);
    base = Math.max(base + Math.round(totalFameDanger * 0.35), loc.danger + totalFameDanger - 7);
    breakdown.push({
      label: followers >= 500_000 ? 'Major Fame (500k+ Followers)' : 'Public Fame & Stalker Risk',
      delta: totalFameDanger,
      tone: totalFameDanger >= 28 ? 'danger' : 'neutral',
    });
  }

  // 5. Net Worth (Rich target with no security — e.g. R10m+ Sandton => ~60)
  if (netWorth >= 10_000_000) {
    const wealthScore = netWorth >= 50_000_000 ? 48 : 40;
    base = Math.max(base + 12, loc.danger + wealthScore);
    breakdown.push({ label: 'Ultra-Rich Target (R10m+)', delta: wealthScore, tone: 'danger' });
  } else if (netWorth >= 2_000_000) {
    base += 16;
    breakdown.push({ label: 'High Net Worth (R2m+)', delta: 16, tone: 'danger' });
  } else if (netWorth >= 750_000) {
    base += 8;
    breakdown.push({ label: 'Visible Wealth (R750k+)', delta: 8, tone: 'neutral' });
  }

  // 6. Dangerous Jobs (Police / Soldier / Footballer / Business / Farmer)
  const primaryCat = detectPrimaryThreatCategory(sim, netWorth);
  if (primaryCat === 'law_enforcement') {
    base = Math.max(base + 22, 46);
    breakdown.push({ label: 'Law Enforcement / Armed Duty', delta: 24, tone: 'danger' });
  } else if (primaryCat === 'footballer') {
    base = Math.max(base + 14, 38);
    breakdown.push({ label: 'Pro Football / Syndicate Risk', delta: 16, tone: 'danger' });
  } else if (primaryCat === 'business_rich') {
    base = Math.max(base + 10, 50);
    breakdown.push({ label: 'Rich Business Extortion Risk', delta: 14, tone: 'danger' });
  } else if (primaryCat === 'farmer') {
    base = Math.max(base + 14, 36);
    breakdown.push({ label: 'Isolated Farm Attack Risk', delta: 16, tone: 'danger' });
  }

  // 7. Enemies & Active Escalated Threats
  const activeEnemies = ds.enemies.filter((e) => e.active);
  const revengeCount = (sim.revengeThreats ?? []).filter((r) => (r.meter ?? 0) >= 35).length;
  const enemyPenalty = Math.min(28, activeEnemies.length * 7 + revengeCount * 6);
  if (enemyPenalty > 0) {
    base += enemyPenalty;
    breakdown.push({
      label: `Active Enemies (${activeEnemies.length + revengeCount})`,
      delta: enemyPenalty,
      tone: 'danger',
    });
  }

  const ignoredCount = ds.activeThreats.reduce((sum, t) => sum + t.warningsIgnored, 0);
  if (ignoredCount > 0) {
    const ignPen = Math.min(20, ignoredCount * 6);
    base += ignPen;
    breakdown.push({ label: `Ignored Warnings (${ignoredCount})`, delta: ignPen, tone: 'danger' });
  }

  const baseDanger = clamp(base, 0, 100);

  // Protection Reductions
  let protectionReduction = 0;
  const bg = getBodyguardTierDef(ds.protection.bodyguardTier);
  if (ds.protection.bodyguardTier !== 'none' && ds.protection.bodyguardsAlive > 0) {
    const ratio = Math.min(1, ds.protection.bodyguardsAlive / Math.max(1, bg.count));
    const red = Math.round(bg.dangerReduction * ratio);
    protectionReduction += red;
    breakdown.push({ label: bg.label, delta: -red, tone: 'safe' });
  }
  for (const item of PROTECTION_ITEMS) {
    if (item.id === 'sapsProtection') {
      if (isHighOfficeSim(sim) && ds.protection.sapsProtection) {
        protectionReduction += item.dangerReduction;
        breakdown.push({ label: item.label, delta: -item.dangerReduction, tone: 'safe' });
      }
      continue;
    }
    if (ds.protection[item.id]) {
      protectionReduction += item.dangerReduction;
      breakdown.push({ label: item.label, delta: -item.dangerReduction, tone: 'safe' });
    }
  }
  if (ds.protection.layingLow) {
    protectionReduction += 14;
    breakdown.push({ label: 'Laying Low (Low Profile)', delta: -14, tone: 'safe' });
  }
  if (ds.protection.paidProtectionMonths > 0) {
    protectionReduction += 8;
    breakdown.push({ label: 'Protection Fee Active', delta: -8, tone: 'safe' });
  }

  const totalDanger = clamp(baseDanger - protectionReduction, 0, 100);
  const riskCategory: DangerCalculation['riskCategory'] =
    totalDanger >= 80
      ? 'Critical'
      : totalDanger >= 60
      ? 'High'
      : totalDanger >= 40
      ? 'Elevated'
      : totalDanger >= 20
      ? 'Low'
      : 'Peaceful';

  const monthlyProtectionCost = getMonthlyProtectionCost(ds.protection, isHighOfficeSim(sim));

  return {
    totalDanger,
    baseDanger,
    protectionReduction,
    monthlyProtectionCost,
    riskCategory,
    primaryCategory: primaryCat,
    breakdown,
  };
}

function buildEnemyForCategory(
  category: ThreatCategory,
  age: number,
  rng: () => number
): DangerEnemy {
  const name = pick(SA_ENEMY_NAMES, rng);
  const map: Record<ThreatCategory, { role: string; reason: string; level: ThreatSeverity }> = {
    politician: {
      role: 'Rival Politician',
      reason: 'Plotting to remove you from office over power & tenders.',
      level: 'Critical',
    },
    celebrity: {
      role: 'Obsessed Stalker Fan',
      reason: 'Fixated on your fame and following your movements.',
      level: 'High',
    },
    footballer: {
      role: 'Betting Syndicate Fixer',
      reason: 'Angry you refused to throw a match for their syndicate.',
      level: 'High',
    },
    business_rich: {
      role: 'Extortion Gang Leader',
      reason: 'Demanding monthly protection fees from your business.',
      level: 'High',
    },
    law_enforcement: {
      role: 'Syndicate Gunman',
      reason: 'Revenge for a bust or operation you were involved in.',
      level: 'High',
    },
    criminal: {
      role: 'Rival Gang Boss',
      reason: 'Retaliating for territory, stolen product, or betrayal.',
      level: 'Critical',
    },
    farmer: {
      role: 'Armed Farm Raiders',
      reason: 'Targeting your remote property & livestock.',
      level: 'High',
    },
    township_street: {
      role: 'Local Hijacking Crew',
      reason: 'Spotted your cash flow & routine around the area.',
      level: 'Medium',
    },
    normal: {
      role: 'Disgruntled Rival',
      reason: 'Ongoing workplace or personal grudge.',
      level: 'Low',
    },
  };
  const info = map[category];
  return {
    id: `en_${Date.now()}_${Math.floor(rng() * 1e6)}`,
    name,
    role: info.role,
    reason: info.reason,
    threatLevel: info.level,
    category,
    createdAge: age,
    active: true,
  };
}

const WARNING_STAGE_1_BY_CAT: Record<ThreatCategory, { title: string; text: string }> = {
  politician: {
    title: 'Suspicious Vehicle Outside Residence',
    text: 'An unmarked tinted sedan was parked outside your gate for 3 nights in a row. Your driver spotted someone photographing your exit times.',
  },
  celebrity: {
    title: 'Obsessed Stalker DM & Sighting',
    text: 'A fan account posted photos of your driveway online with the caption "See you soon, legend." They know your regular coffee spot.',
  },
  footballer: {
    title: 'Match-Fixing Whisper',
    text: 'A stranger approached you after training saying a betting syndicate expects you to miss penalties this weekend.',
  },
  business_rich: {
    title: 'Protection Fee Envelope',
    text: 'An envelope with no stamp landed on your office desk: "Big businesses pay the street tax. Expect a visit."',
  },
  law_enforcement: {
    title: 'Marked Man Warning',
    text: 'An informant tipped you off that a gang you arrested put a street bounty on your badge number.',
  },
  criminal: {
    title: 'Rival Territory Sighting',
    text: 'Two cars with covered plates drove slowly past your hangout twice tonight. Word is a hit has been talked about.',
  },
  farmer: {
    title: 'Cut Fence & Scout Marks',
    text: 'You found part of your farm perimeter fence cleanly snipped and strange chalk markings near the kraal gate.',
  },
  township_street: {
    title: 'Unknown Men Watching Your Gate',
    text: 'Neighbours noticed two unfamiliar guys asking around about when you come home and whether you live alone.',
  },
  normal: {
    title: 'Tense Workplace Warning',
    text: 'A colleague quietly warned you that someone is trying to sabotage your reputation or catch you off guard.',
  },
};

const WARNING_STAGE_2_BY_CAT: Record<ThreatCategory, { title: string; text: string }> = {
  politician: {
    title: 'FINAL WARNING: Poison / Sniper Rumour',
    text: 'A leaked voice note says rivals hired a hitman for your next rally. "We know your route and your convoy order."',
  },
  celebrity: {
    title: 'FINAL WARNING: Stalker Breached Your Gate',
    text: 'Threatening WhatsApp: "We know where your family lives and which school the kids go to." Someone rattled your backyard gate at 2AM.',
  },
  footballer: {
    title: 'FINAL WARNING: Syndicate Threatens Your Family',
    text: 'Encrypted text received: "You ignored us. After the next match, don’t drive home alone."',
  },
  business_rich: {
    title: 'FINAL WARNING: Shots Fired Near Gate',
    text: 'Two warning shots rang out near your driveway at midnight. A message followed: "Pay or someone gets kidnapped."',
  },
  law_enforcement: {
    title: 'FINAL WARNING: Ambush Intel',
    text: 'Your captain pulled you aside: credible intel says suspects plan to ambush your patrol car on the night shift.',
  },
  criminal: {
    title: 'FINAL WARNING: Contract Confirmed',
    text: 'Your closest lookout just flipped nervous: "Rivals put real money on your head. It’s happening soon if you stay visible."',
  },
  farmer: {
    title: 'FINAL WARNING: Lights Cut & Dogs Poisoned Risk',
    text: 'Stray tracks right up to your stoep window and anonymous missed calls all week. Your farm is being cased for an attack.',
  },
  township_street: {
    title: 'FINAL WARNING: Direct Threat Message',
    text: 'Threatening WhatsApp: "Next time you pull up late, leave the keys and phone on the dash."',
  },
  normal: {
    title: 'Escalated Threat / Harassment',
    text: 'The tension has turned hostile. You are receiving aggressive late-night messages warning you to back off.',
  },
};

const SMALL_INCIDENTS_BY_CAT: Record<ThreatCategory, { title: string; text: string }[]> = {
  politician: [
    {
      title: 'Protestors Storm Your Event',
      text: 'Angry crowds broke through the barricade throwing bottles before your convoy could pull out.',
    },
  ],
  celebrity: [
    {
      title: 'Paparazzi Chase Scare',
      text: 'Reckless photographers boxed your car in on the highway, forcing a dangerous swerve.',
    },
    {
      title: 'Death Threat Viral Thread',
      text: 'A hateful thread calling for your downfall trended overnight with thousands of shares.',
    },
  ],
  footballer: [
    {
      title: 'Hooligan Ambush Outside Stadium',
      text: 'Rival fans hurled bricks at the team bus after a heated derby win.',
    },
  ],
  business_rich: [
    {
      title: 'Employee Sabotage Caught',
      text: 'You uncovered a trusted worker leaking supplier codes and cash drop schedules.',
    },
  ],
  law_enforcement: [
    {
      title: 'Close Call on Night Patrol',
      text: 'A routine stop turned heated when a suspect reached for a hidden blade before backup arrived.',
    },
  ],
  criminal: [
    {
      title: 'SAPS Close-Call Raid',
      text: 'Sirens swept your block minutes after you moved the stash. Someone almost snitched.',
    },
  ],
  farmer: [
    {
      title: 'Stock Theft Attempt',
      text: 'Thieves cut the back fence trying to herd cattle into a waiting trailer under cover of darkness.',
    },
  ],
  township_street: [
    {
      title: 'Taxi Violence Crossfire',
      text: 'Shots rang out near the rank during peak hour, forcing commuters to dive for cover.',
    },
    {
      title: 'House Break-In Attempt',
      text: 'Someone tried to jimmy open your kitchen burglar bars while the lights were out.',
    },
  ],
  normal: [
    {
      title: 'Workplace Accident Scare',
      text: 'A safety lapse at work nearly caused a serious injury before you stepped back in time.',
    },
  ],
};

const ATTACK_TITLES_BY_CAT: Record<ThreatCategory, { title: string; text: string }> = {
  politician: {
    title: 'ASSASSINATION ATTEMPT',
    text: 'As your convoy slowed at a red robot, glass shattered and armed attackers opened fire on your vehicle!',
  },
  celebrity: {
    title: 'OBSESSIVE FAN ATTACK',
    text: 'A figure lunged out of the shadows outside your event clutching a knife and screaming your name!',
  },
  footballer: {
    title: 'SYNDICATE AMBUSH',
    text: 'Two dark vehicles boxed in your car outside the stadium. Armed men stepped out demanding answers!',
  },
  business_rich: {
    title: 'HOME INVASION & KIDNAPPING ATTEMPT',
    text: 'Armed intruders forced your driveway gate open and rushed the entrance shouting for the safe & keys!',
  },
  law_enforcement: {
    title: 'ARMED AMBUSH ON DUTY',
    text: 'Gunfire erupted from an alleyway as you responded to a false callout. Bullets tore through your bonnet!',
  },
  criminal: {
    title: 'RIVAL HITMAN STRIKE',
    text: 'A motorbike pulled alongside your car with a pistol raised — the hit you were warned about has arrived!',
  },
  farmer: {
    title: 'ARMED FARM ATTACK',
    text: 'Load-shedding hit and armed attackers cut the veranda lights, storming the farmhouse door!',
  },
  township_street: {
    title: 'ARMED HIJACKING ATTEMPT',
    text: 'Three armed men blocked your gate as you pulled in, tapping a gun barrel against your window!',
  },
  normal: {
    title: 'MUGGING & ASSAULT',
    text: 'On a quiet street after dark, two aggressive strangers cornered you demanding your phone and wallet!',
  },
};

export function buildWarningChoices(sim: DangerSimLike): DangerEventChoice[] {
  const ds = ensureDangerState(sim);
  const choices: DangerEventChoice[] = [
    {
      id: 'hire_bg',
      label: 'Hire Bodyguards (Pro)',
      description: 'R40k/mo for 2 trained guards · -22 Danger',
      costRand: 40000,
      riskTag: 'Safe',
      disabledReason:
        ds.protection.bodyguardTier === 'pro' || ds.protection.bodyguardTier === 'elite'
          ? 'Already protected by Pro/Elite guards'
          : sim.money < 40000
          ? 'Need R40,000 upfront'
          : undefined,
    },
    {
      id: 'move_secure',
      label: 'Upgrade to Secure Estate',
      description: 'R12k/mo gated security · -20 Danger',
      costRand: 12000,
      riskTag: 'Safe',
      disabledReason: ds.protection.secureEstate
        ? 'Already in secure estate/security'
        : sim.money < 12000
        ? 'Need R12,000'
        : undefined,
    },
    {
      id: 'report_saps',
      label: 'Report Threat to SAPS',
      description: 'Free · Opens investigation & slightly lowers threat',
      costRand: 0,
      riskTag: 'Low Risk',
    },
    {
      id: 'firearm_licence',
      label: 'Get Legal Firearm Licence',
      description: 'R12,000 one-time · -8 Danger & better defence odds',
      costRand: 12000,
      riskTag: 'Low Risk',
      disabledReason: ds.protection.firearmLicence
        ? 'Already licensed'
        : sim.money < 12000
        ? 'Need R12,000'
        : undefined,
    },
    {
      id: 'pay_protection',
      label: 'Pay Protection Fee',
      description: 'R25,000 · Buys 1 year of quiet (risky long term)',
      costRand: 25000,
      riskTag: 'Moderate Risk',
      disabledReason: sim.money < 25000 ? 'Need R25,000' : undefined,
    },
    {
      id: 'lay_low',
      label: 'Lay Low & Quit Spotlight',
      description: 'Free · Slows fame/income, drops Danger steadily',
      costRand: 0,
      riskTag: 'Safe',
    },
    {
      id: 'ignore',
      label: 'Ignore It',
      description: 'Free · Escalates threat closer to an attack!',
      costRand: 0,
      riskTag: 'High Risk',
    },
  ];
  return choices;
}

export function buildAttackChoices(sim: DangerSimLike, dangerLevel: number): DangerEventChoice[] {
  const ds = ensureDangerState(sim);
  const health = sim.stats.health ?? 60;
  const energy = Math.max(0, 100 - (sim.stressLevel ?? sim.stress ?? 30));
  const luck = sim.luck ?? 50;
  const hasWeapon =
    ds.protection.firearmLicence ||
    Boolean(sim.equippedWeapon) ||
    (sim.ownedWeapons?.length ?? 0) > 0;
  const hasBodyguards = ds.protection.bodyguardsAlive > 0 && ds.protection.bodyguardTier !== 'none';
  const hasSaps = isHighOfficeSim(sim) && ds.protection.sapsProtection;

  const runPct = clamp(32 + health * 0.25 + energy * 0.18 + (luck - 50) * 0.15 - dangerLevel * 0.16, 18, 88);
  const fightPct = clamp(
    18 + health * 0.2 + (hasWeapon ? 26 : 0) + (luck - 50) * 0.12 - dangerLevel * 0.22,
    10,
    82
  );
  const bgPct = clamp(
    hasBodyguards
      ? 68 + ds.protection.bodyguardsAlive * 6 + (ds.protection.armouredCar ? 10 : 0) - dangerLevel * 0.1
      : hasSaps
      ? 60 - dangerLevel * 0.08
      : 0,
    0,
    95
  );
  const payCost = Math.min(Math.max(15000, Math.round(Math.max(0, sim.money) * 0.15)), 250000);
  const negPct = clamp(62 + (sim.stats.smarts - 50) * 0.2 + (sim.money >= payCost ? 16 : -25), 25, 92);
  const freezePct = clamp(24 + (luck - 50) * 0.2 - dangerLevel * 0.18, 8, 55);

  const choices: DangerEventChoice[] = [
    {
      id: 'run',
      label: `Run / Evade (${runPct}% success)`,
      description: 'Use Health, Fitness & Luck to escape the ambush.',
      successPct: runPct,
      riskTag: runPct >= 65 ? 'Low Risk' : runPct >= 40 ? 'Moderate Risk' : 'High Risk',
    },
    {
      id: 'fight_back',
      label: `Fight Back (${fightPct}% success)`,
      description: hasWeapon
        ? 'Armed self-defence using your weapon/licence.'
        : 'Unarmed struggle — risky against armed attackers.',
      successPct: fightPct,
      riskTag: fightPct >= 60 ? 'Moderate Risk' : 'High Risk',
    },
  ];

  if (hasBodyguards || hasSaps) {
    choices.push({
      id: 'bodyguard',
      label: `${hasBodyguards ? 'Bodyguards Intervene' : 'SAPS Unit Intervenes'} (${bgPct}% success)`,
      description: hasBodyguards
        ? 'Your security team steps into the line of fire for you.'
        : 'State VIP unit returns fire (small leak risk if approval is low).',
      successPct: bgPct,
      riskTag: 'Low Risk',
    });
  }

  choices.push({
    id: 'negotiate',
    label: `Negotiate / Pay (${negPct}% success)`,
    description: `Offer up to R${payCost.toLocaleString('en-ZA')} to walk away alive.`,
    costRand: payCost,
    successPct: negPct,
    riskTag: 'Moderate Risk',
  });

  choices.push({
    id: 'freeze',
    label: `Freeze (${freezePct}% success)`,
    description: 'Panic and hope they leave you unharmed.',
    successPct: freezePct,
    riskTag: 'Extreme Risk',
  });

  return choices;
}

/**
 * Evaluate Danger on Age Up (called once per age-up period).
 * Balanced frequency:
 * - Danger < 40: Peaceful life (no spam)
 * - Danger >= 40: Small danger incident every 2-4 years
 * - Active warning: Escalates Stage 1 -> Stage 2 -> Stage 3 attack
 * - Danger >= 70 & warnings ignored: Big attack every 5-10 years
 */
export function evaluateDangerOnAgeUp(
  sim: DangerSimLike,
  yearsElapsed = 1,
  rng: () => number = Math.random
): {
  dangerState: DangerState;
  calculation: DangerCalculation;
  newLogs: string[];
  monthlyCostApplied: number;
} {
  const ds = ensureDangerState(sim);
  const newLogs: string[] = [];

  if (sim.alive === false || sim.age < 13 || sim.prison?.inPrison) {
    const calc = calculateDangerBreakdown(sim);
    ds.lastDangerLevel = calc.totalDanger;
    return { dangerState: ds, calculation: calc, newLogs, monthlyCostApplied: 0 };
  }

  // Decay protection fee months
  if (ds.protection.paidProtectionMonths > 0) {
    ds.protection.paidProtectionMonths = Math.max(
      0,
      ds.protection.paidProtectionMonths - Math.round(yearsElapsed * 12)
    );
  }

  // Advance police investigation if active
  if (ds.activeInvestigation && !ds.activeInvestigation.resolved) {
    ds.activeInvestigation.progressPct = Math.min(
      100,
      ds.activeInvestigation.progressPct + 35 + Math.floor(rng() * 25)
    );
    if (ds.activeInvestigation.progressPct >= 100) {
      ds.activeInvestigation.resolved = true;
      const targetEnemy = ds.enemies.find(
        (e) => e.active && e.name === ds.activeInvestigation!.suspect
      );
      if (targetEnemy) {
        targetEnemy.active = false;
        newLogs.push(
          `🚓 SAPS Investigation complete: ${targetEnemy.name} was arrested and neutralised as a threat!`
        );
      } else {
        newLogs.push(`🚓 SAPS Investigation concluded: patrols increased around your residence.`);
      }
      ds.activeThreats = ds.activeThreats.filter((t) => t.enemyName !== ds.activeInvestigation!.suspect);
    }
  }

  // Calculate live danger
  const calc = calculateDangerBreakdown({ ...sim, dangerState: ds });
  ds.lastDangerLevel = calc.totalDanger;

  // Age active threats
  for (const t of ds.activeThreats) {
    t.yearsActive += yearsElapsed;
  }

  // If a modal event is already pending, do not overwrite it
  if (ds.pendingEvent) {
    return {
      dangerState: ds,
      calculation: calc,
      newLogs,
      monthlyCostApplied: calc.monthlyProtectionCost,
    };
  }

  const yearsSinceSmall = sim.age - ds.lastSmallEventAge;
  const yearsSinceBig = sim.age - ds.lastBigAttackAge;

  // 1. Check active escalating threats (Warning -> Warning 2 -> Attack)
  const stage3Threat = ds.activeThreats.find((t) => t.stage === 3);
  if (stage3Threat && yearsSinceBig >= 5) {
    const atk = ATTACK_TITLES_BY_CAT[stage3Threat.category] ?? ATTACK_TITLES_BY_CAT.normal;
    ds.pendingEvent = {
      id: `d_atk_${Date.now()}_${Math.floor(rng() * 1e5)}`,
      kind: 'attack',
      category: stage3Threat.category,
      severity: 'Critical',
      title: atk.title,
      description: `${atk.text} (Behind it: ${stage3Threat.enemyName})`,
      enemyName: stage3Threat.enemyName,
      threatId: stage3Threat.id,
      stage: 3,
      choices: buildAttackChoices({ ...sim, dangerState: ds }, calc.totalDanger),
      firedAtAge: sim.age,
    };
    ds.lastBigAttackAge = sim.age;
    return {
      dangerState: ds,
      calculation: calc,
      newLogs,
      monthlyCostApplied: calc.monthlyProtectionCost,
    };
  }

  const stage2Threat = ds.activeThreats.find((t) => t.stage === 2 && t.yearsActive >= 2);
  if (stage2Threat) {
    stage2Threat.stage = 3;
    const atk = ATTACK_TITLES_BY_CAT[stage2Threat.category] ?? ATTACK_TITLES_BY_CAT.normal;
    if (yearsSinceBig >= 5 && calc.totalDanger >= 45) {
      ds.pendingEvent = {
        id: `d_atk_${Date.now()}_${Math.floor(rng() * 1e5)}`,
        kind: 'attack',
        category: stage2Threat.category,
        severity: 'Critical',
        title: atk.title,
        description: `${atk.text} (You ignored the earlier warnings from ${stage2Threat.enemyName}.)`,
        enemyName: stage2Threat.enemyName,
        threatId: stage2Threat.id,
        stage: 3,
        choices: buildAttackChoices({ ...sim, dangerState: ds }, calc.totalDanger),
        firedAtAge: sim.age,
      };
      ds.lastBigAttackAge = sim.age;
      return {
        dangerState: ds,
        calculation: calc,
        newLogs,
        monthlyCostApplied: calc.monthlyProtectionCost,
      };
    }
  }

  const stage1Threat = ds.activeThreats.find((t) => t.stage === 1 && t.yearsActive >= 1);
  if (stage1Threat && yearsSinceSmall >= 1 && rng() < 0.72) {
    stage1Threat.stage = 2;
    const w2 = WARNING_STAGE_2_BY_CAT[stage1Threat.category] ?? WARNING_STAGE_2_BY_CAT.normal;
    stage1Threat.lastWarningText = w2.text;
    stage1Threat.severity = 'Critical';
    ds.pendingEvent = {
      id: `d_w2_${Date.now()}_${Math.floor(rng() * 1e5)}`,
      kind: 'warning',
      category: stage1Threat.category,
      severity: 'Critical',
      title: w2.title,
      description: `${w2.text} (Suspect: ${stage1Threat.enemyName})`,
      enemyName: stage1Threat.enemyName,
      threatId: stage1Threat.id,
      stage: 2,
      choices: buildWarningChoices({ ...sim, dangerState: ds }),
      firedAtAge: sim.age,
    };
    ds.lastSmallEventAge = sim.age;
    return {
      dangerState: ds,
      calculation: calc,
      newLogs,
      monthlyCostApplied: calc.monthlyProtectionCost,
    };
  }

  // 2. SAPS leak risk if high office with low approval
  if (
    isHighOfficeSim(sim) &&
    ds.protection.sapsProtection &&
    (sim.politicalOffice?.approvalRating ?? 60) < 40 &&
    rng() < 0.14
  ) {
    newLogs.push(
      `⚠️ Leak Warning: Sources whisper a corrupt officer in your SAPS VIP detail may be leaking your travel routes.`
    );
  }

  // 3. Start a new Warning Sign if Danger >= 55 (no spam — respects cooldowns)
  if (
    calc.totalDanger >= 55 &&
    ds.activeThreats.length < 2 &&
    yearsSinceSmall >= 2 &&
    yearsSinceBig >= 4 &&
    rng() < (calc.totalDanger >= 75 ? 0.42 : 0.25)
  ) {
    const enemy = buildEnemyForCategory(calc.primaryCategory, sim.age, rng);
    ds.enemies.push(enemy);
    const w1 = WARNING_STAGE_1_BY_CAT[calc.primaryCategory] ?? WARNING_STAGE_1_BY_CAT.normal;
    const threat: ActiveThreat = {
      id: `th_${Date.now()}_${Math.floor(rng() * 1e5)}`,
      title: w1.title,
      category: calc.primaryCategory,
      severity: calc.totalDanger >= 75 ? 'High' : 'Medium',
      enemyName: enemy.name,
      stage: 1,
      yearsActive: 0,
      warningsIgnored: 0,
      reportedToPolice: false,
      lastWarningText: w1.text,
      startedAge: sim.age,
    };
    ds.activeThreats.push(threat);
    ds.pendingEvent = {
      id: `d_w1_${Date.now()}_${Math.floor(rng() * 1e5)}`,
      kind: 'warning',
      category: calc.primaryCategory,
      severity: threat.severity,
      title: w1.title,
      description: `${w1.text} (Linked enemy: ${enemy.name} · ${enemy.role})`,
      enemyName: enemy.name,
      threatId: threat.id,
      stage: 1,
      choices: buildWarningChoices({ ...sim, dangerState: ds }),
      firedAtAge: sim.age,
    };
    ds.lastSmallEventAge = sim.age;
    return {
      dangerState: ds,
      calculation: calc,
      newLogs,
      monthlyCostApplied: calc.monthlyProtectionCost,
    };
  }

  // 4. Small danger incident every 2-4 years if Danger 40+
  if (calc.totalDanger >= 40 && yearsSinceSmall >= 2 && rng() < (yearsSinceSmall >= 4 ? 0.55 : 0.3)) {
    const pool = SMALL_INCIDENTS_BY_CAT[calc.primaryCategory] ?? SMALL_INCIDENTS_BY_CAT.normal;
    const inc = pick(pool, rng);
    ds.pendingEvent = {
      id: `d_sm_${Date.now()}_${Math.floor(rng() * 1e5)}`,
      kind: 'small_incident',
      category: calc.primaryCategory,
      severity: calc.totalDanger >= 65 ? 'High' : 'Medium',
      title: inc.title,
      description: inc.text,
      enemyName: 'Unknown',
      choices: [
        {
          id: 'stay_alert',
          label: 'Stay Alert & Lay Low',
          description: 'Free · Take precautions, minor stress (+Anxiety risk)',
          riskTag: 'Safe',
        },
        {
          id: 'report_saps',
          label: 'Report to SAPS',
          description: 'Free · Builds record & deters repeat incidents',
          riskTag: 'Low Risk',
        },
        {
          id: 'ignore',
          label: 'Brush It Off',
          description: 'Free · Saves pride, slightly raises danger exposure',
          riskTag: 'Moderate Risk',
        },
      ],
      firedAtAge: sim.age,
    };
    ds.lastSmallEventAge = sim.age;
  }

  return {
    dangerState: ds,
    calculation: calc,
    newLogs,
    monthlyCostApplied: calc.monthlyProtectionCost,
  };
}

export interface DangerChoiceResolution {
  dangerState: DangerState;
  moneyDelta: number;
  healthDelta: number;
  happinessDelta: number;
  fameDelta: number;
  sympathyApprovalDelta: number;
  summary: string;
  died: boolean;
  deathCause?: string;
}

export function resolveDangerEventChoice(
  sim: DangerSimLike,
  choiceId: string,
  rng: () => number = Math.random
): DangerChoiceResolution {
  const ds = ensureDangerState(sim);
  const ev = ds.pendingEvent;
  if (!ev) {
    return {
      dangerState: ds,
      moneyDelta: 0,
      healthDelta: 0,
      happinessDelta: 0,
      fameDelta: 0,
      sympathyApprovalDelta: 0,
      summary: 'No active threat event.',
      died: false,
    };
  }

  let moneyDelta = 0;
  let healthDelta = 0;
  let happinessDelta = 0;
  let fameDelta = 0;
  let sympathyApprovalDelta = 0;
  let summary = '';
  let died = false;
  let deathCause: string | undefined;

  const threat = ev.threatId ? ds.activeThreats.find((t) => t.id === ev.threatId) : undefined;
  const calc = calculateDangerBreakdown({ ...sim, dangerState: ds });

  if (ev.kind === 'warning' || ev.kind === 'small_incident') {
    if (choiceId === 'hire_bg' && sim.money >= 40000) {
      moneyDelta = -40000;
      ds.protection.bodyguardTier = 'pro';
      ds.protection.bodyguardsAlive = 2;
      if (threat) threat.warningsIgnored = 0;
      summary = 'Hired 2 Pro Bodyguards (-R40,000, R40k/mo ongoing). Danger dropped sharply!';
    } else if (choiceId === 'move_secure' && sim.money >= 12000) {
      moneyDelta = -12000;
      ds.protection.secureEstate = true;
      if (threat) threat.warningsIgnored = 0;
      summary = 'Upgraded to Secure Estate security (-R12,000, R12k/mo). Danger dropped by 20!';
    } else if (choiceId === 'firearm_licence' && sim.money >= 12000) {
      moneyDelta = -12000;
      ds.protection.firearmLicence = true;
      summary = 'Obtained a legal firearm licence (-R12,000). Self-defence odds boosted!';
    } else if (choiceId === 'pay_protection' && sim.money >= 25000) {
      moneyDelta = -25000;
      ds.protection.paidProtectionMonths = 12;
      if (threat) {
        threat.stage = 1;
        threat.yearsActive = 0;
      }
      summary = 'Paid R25,000 protection money. Things should stay quiet for a year — but they know you pay.';
    } else if (choiceId === 'report_saps') {
      if (threat) threat.reportedToPolice = true;
      ds.activeInvestigation = {
        id: `inv_${Date.now()}`,
        title: `SAPS Threat Case: ${ev.title}`,
        suspect: ev.enemyName,
        progressPct: 25,
        startedAge: sim.age,
        resolved: false,
      };
      summary = `Reported threat to SAPS. Case opened against ${ev.enemyName}.`;
    } else if (choiceId === 'lay_low') {
      ds.protection.layingLow = true;
      if (threat) threat.stage = 1;
      summary = 'You laid low, muted socials, and kept a low profile. Danger is dropping.';
    } else if (choiceId === 'stay_alert') {
      happinessDelta = -5;
      if (!ds.mentalConditions.includes('Anxiety') && rng() < 0.35) {
        ds.mentalConditions.push('Anxiety');
      }
      summary = 'You stayed alert and tightened your routine. Minor stress, no physical harm.';
    } else {
      // Ignore it!
      ds.totalWarningsIgnored += 1;
      if (threat) {
        threat.warningsIgnored += 1;
        threat.stage = threat.stage === 1 ? 2 : 3;
        threat.severity = threat.stage === 3 ? 'Critical' : 'High';
      }
      summary = 'You ignored the warning. The threat grew bolder — danger escalated!';
    }
    ds.pendingEvent = null;
    ds.lastDangerLevel = calculateDangerBreakdown({ ...sim, dangerState: ds }).totalDanger;
    return {
      dangerState: ds,
      moneyDelta,
      healthDelta,
      happinessDelta,
      fameDelta,
      sympathyApprovalDelta,
      summary,
      died,
    };
  }

  // ATTACK EVENT RESOLUTION
  const choice = ev.choices.find((c) => c.id === choiceId);
  const successPct = choice?.successPct ?? 40;
  const roll = rng() * 100;
  const succeeded = roll < successPct;
  const hasAnyProtection =
    ds.protection.bodyguardsAlive > 0 ||
    ds.protection.secureEstate ||
    ds.protection.armouredCar ||
    ds.protection.firearmLicence ||
    (isHighOfficeSim(sim) && ds.protection.sapsProtection);
  const warningsIgnored = Math.max(threat?.warningsIgnored ?? 0, ds.totalWarningsIgnored);

  if (choiceId === 'negotiate') {
    const paid = Math.min(Math.max(0, sim.money), choice?.costRand ?? 20000);
    moneyDelta = -paid;
    if (succeeded) {
      happinessDelta = -18;
      summary = `You paid R${paid.toLocaleString('en-ZA')} to escape with your life. Traumatized (-18 Happiness).`;
      if (!ds.mentalConditions.includes('Trauma')) ds.mentalConditions.push('Trauma');
    } else {
      healthDelta = -22;
      happinessDelta = -25;
      summary = `Negotiation went sideways! Lost R${paid.toLocaleString('en-ZA')} and took a beating (-22 Health).`;
      if (!ds.mentalConditions.includes('PTSD')) ds.mentalConditions.push('PTSD');
    }
  } else if (succeeded) {
    // Escaped unharmed!
    happinessDelta = -24; // Mood -30 feel
    ds.totalAttacksSurvived += 1;
    if (ev.category === 'politician') {
      fameDelta = 12;
      sympathyApprovalDelta = 10;
    } else if (ev.category === 'celebrity') {
      fameDelta = 8;
    }
    if (choiceId === 'bodyguard' && ds.protection.bodyguardsAlive > 0 && rng() < 0.28) {
      ds.protection.bodyguardsAlive = Math.max(0, ds.protection.bodyguardsAlive - 1);
      if (ds.protection.bodyguardsAlive === 0) ds.protection.bodyguardTier = 'none';
      summary = `Your bodyguard sacrificed themselves taking the shot so you escaped unharmed! RIP.`;
      if (!ds.mentalConditions.includes('PTSD')) ds.mentalConditions.push('PTSD');
    } else {
      summary = `You survived ${ev.title} unharmed — shaken and traumatized (Mood -30).`;
      if (!ds.mentalConditions.includes('Trauma')) ds.mentalConditions.push('Trauma');
    }
    if (sim.partner) {
      ds.partnerWantsMove = true;
    }
    // Insurance payout if secured/armoured
    if (ds.protection.armouredCar || ds.protection.secureEstate) {
      const payout = 35000 + Math.floor(rng() * 65000);
      moneyDelta += payout;
      summary += ` Insurance paid out +R${payout.toLocaleString('en-ZA')} for damages.`;
    }
    // Open SAPS investigation
    ds.activeInvestigation = {
      id: `inv_${Date.now()}`,
      title: `SAPS Investigation: ${ev.title}`,
      suspect: ev.enemyName,
      progressPct: 30,
      startedAge: sim.age,
      resolved: false,
    };
  } else {
    // Failed attack choice!
    // Fair Death Rule: ONLY if Danger 80+, warnings ignored, NO protection, AND bad choice (freeze or critical fail)
    const eligibleForDeath =
      calc.totalDanger >= 80 &&
      warningsIgnored >= 1 &&
      !hasAnyProtection &&
      (choiceId === 'freeze' || roll > successPct + 35);

    if (eligibleForDeath) {
      died = true;
      deathCause = `Killed in ${ev.title.toLowerCase()} by ${ev.enemyName} (ignored warnings with no protection).`;
      healthDelta = -100;
      summary = deathCause;
    } else {
      const dmg = 20 + Math.floor(rng() * 40); // Health -20 to -60
      const hospitalBill = 8000 + Math.floor(rng() * 27000);
      healthDelta = -dmg;
      moneyDelta = -hospitalBill;
      happinessDelta = -28;
      if (ev.category === 'politician') {
        fameDelta = 15;
        sympathyApprovalDelta = 12;
      }
      if (!ds.mentalConditions.includes('PTSD')) ds.mentalConditions.push('PTSD');
      if (!ds.mentalConditions.includes('Anxiety')) ds.mentalConditions.push('Anxiety');
      if (sim.partner) ds.partnerWantsMove = true;
      ds.totalAttacksSurvived += 1;
      summary = `Injured in ${ev.title}! -${dmg} Health, Hospital bill -R${hospitalBill.toLocaleString('en-ZA')}. Developed PTSD.`;
    }
  }

  // Clear resolved attack threat so it doesn't loop next turn
  if (threat) {
    ds.activeThreats = ds.activeThreats.filter((t) => t.id !== threat.id);
  }
  ds.pendingEvent = null;
  ds.lastDangerLevel = calculateDangerBreakdown({ ...sim, dangerState: ds }).totalDanger;

  return {
    dangerState: ds,
    moneyDelta,
    healthDelta,
    happinessDelta,
    fameDelta,
    sympathyApprovalDelta,
    summary,
    died,
    deathCause,
  };
}

export function setBodyguardTier(
  sim: DangerSimLike,
  tier: BodyguardTier
): { ok: boolean; dangerState: DangerState; costPaid: number; msg: string } {
  const ds = ensureDangerState(sim);
  const def = getBodyguardTierDef(tier);
  if (tier === 'none') {
    ds.protection.bodyguardTier = 'none';
    ds.protection.bodyguardsAlive = 0;
    return { ok: true, dangerState: ds, costPaid: 0, msg: 'Dismissed bodyguard detail.' };
  }
  if (sim.money < def.monthlyCost) {
    return {
      ok: false,
      dangerState: ds,
      costPaid: 0,
      msg: `Need R${def.monthlyCost.toLocaleString('en-ZA')} for first month of ${def.label}.`,
    };
  }
  ds.protection.bodyguardTier = tier;
  ds.protection.bodyguardsAlive = def.count;
  return {
    ok: true,
    dangerState: ds,
    costPaid: def.monthlyCost,
    msg: `Hired ${def.label} (-R${def.monthlyCost.toLocaleString('en-ZA')}/mo, -${def.dangerReduction} Danger).`,
  };
}

export function toggleProtectionItem(
  sim: DangerSimLike,
  itemId: ProtectionItemId
): { ok: boolean; dangerState: DangerState; costPaid: number; msg: string } {
  const ds = ensureDangerState(sim);
  const item = PROTECTION_ITEMS.find((i) => i.id === itemId);
  if (!item) return { ok: false, dangerState: ds, costPaid: 0, msg: 'Unknown security item.' };

  if (item.politicianOnly && !isHighOfficeSim(sim)) {
    return {
      ok: false,
      dangerState: ds,
      costPaid: 0,
      msg: 'SAPS VIP Protection is only available to Mayors, Ministers & Presidents.',
    };
  }

  const currentlyOn = ds.protection[itemId];
  if (currentlyOn) {
    ds.protection[itemId] = false;
    return { ok: true, dangerState: ds, costPaid: 0, msg: `Disabled ${item.label}.` };
  }

  const upfront = item.oneTimeCost > 0 ? item.oneTimeCost : item.monthlyCost;
  if (sim.money < upfront) {
    return {
      ok: false,
      dangerState: ds,
      costPaid: 0,
      msg: `Need R${upfront.toLocaleString('en-ZA')} for ${item.label}.`,
    };
  }

  ds.protection[itemId] = true;
  return {
    ok: true,
    dangerState: ds,
    costPaid: upfront,
    msg: `Activated ${item.label} (-${item.dangerReduction} Danger).`,
  };
}
