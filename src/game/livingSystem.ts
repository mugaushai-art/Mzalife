export type LivingPlaceId =
  | 'parents_free'
  | 'parents_paid'
  | 'backroom'
  | 'shared_flat'
  | 'one_bed_flat'
  | 'two_bed_flat'
  | 'suburb_house'
  | 'mansion'
  | 'homeless';

export interface LivingPlaceDef {
  id: LivingPlaceId;
  name: string;
  emoji: string;
  monthlyRent: number;
  deposit: number;
  isOwnPlace?: boolean;
  happinessDelta: number;
  healthDelta: number;
  streetDelta: number;
  reputationDelta: number;
  fameDelta: number;
  tagline: string;
  canHostParties?: boolean;
  noFreedom?: boolean;
  richOnly?: boolean;
  selectable: boolean;
}

export const LIVING_PLACES: LivingPlaceDef[] = [
  {
    id: 'parents_free',
    name: 'Living with Parents - Free',
    emoji: '🏡',
    monthlyRent: 0,
    deposit: 0,
    isOwnPlace: false,
    happinessDelta: 4,
    healthDelta: 2,
    streetDelta: 0,
    reputationDelta: 0,
    fameDelta: 0,
    tagline: 'Age 0–18 childhood home · Parents cover rent & food.',
    noFreedom: true,
    selectable: false,
  },
  {
    id: 'parents_paid',
    name: 'Living with Parents',
    emoji: '🏠',
    monthlyRent: 500,
    deposit: 0,
    isOwnPlace: false,
    happinessDelta: 5,
    healthDelta: 0,
    streetDelta: 0,
    reputationDelta: 0,
    fameDelta: 0,
    tagline: 'R500/mo contribution · +5 Happiness · No freedom (parents walk into your room).',
    noFreedom: true,
    selectable: true,
  },
  {
    id: 'backroom',
    name: 'Backroom / Shack',
    emoji: '🏚️',
    monthlyRent: 800,
    deposit: 800,
    isOwnPlace: true,
    happinessDelta: -5,
    healthDelta: -5,
    streetDelta: 5,
    reputationDelta: -2,
    fameDelta: 0,
    tagline: 'R800/mo (R800 deposit) · Own Place · +5 Street Cred.',
    selectable: true,
  },
  {
    id: 'shared_flat',
    name: 'Sharing Flat with Friends',
    emoji: '🛋️',
    monthlyRent: 1500,
    deposit: 1500,
    isOwnPlace: true,
    happinessDelta: 15,
    healthDelta: 0,
    streetDelta: 2,
    reputationDelta: 3,
    fameDelta: 0,
    tagline: 'R1,500/mo (R1,500 deposit) · Own Place · Can host weekend parties!',
    canHostParties: true,
    selectable: true,
  },
  {
    id: 'one_bed_flat',
    name: '1-Bed Flat (Township / Town)',
    emoji: '🏢',
    monthlyRent: 3500,
    deposit: 3500,
    isOwnPlace: true,
    happinessDelta: 10,
    healthDelta: 5,
    streetDelta: 0,
    reputationDelta: 5,
    fameDelta: 0,
    tagline: 'R3,500/mo (R3,500 deposit) · Own Place · Peaceful independent home.',
    selectable: true,
  },
  {
    id: 'two_bed_flat',
    name: '2-Bed Flat (City)',
    emoji: '🏙️',
    monthlyRent: 6000,
    deposit: 6000,
    isOwnPlace: true,
    happinessDelta: 15,
    healthDelta: 10,
    streetDelta: 0,
    reputationDelta: 10,
    fameDelta: 0,
    tagline: 'R6,000/mo (R6,000 deposit) · Own Place · Modern city lifestyle.',
    selectable: true,
  },
  {
    id: 'suburb_house',
    name: 'House in Suburbs',
    emoji: '🏡',
    monthlyRent: 12000,
    deposit: 12000,
    isOwnPlace: true,
    happinessDelta: 25,
    healthDelta: 15,
    streetDelta: 0,
    reputationDelta: 20,
    fameDelta: 0,
    tagline: 'R12,000/mo (R12,000 deposit) · Own Place · +25 Happiness, +20 Reputation.',
    selectable: true,
  },
  {
    id: 'mansion',
    name: 'Mansion',
    emoji: '🏰',
    monthlyRent: 30000,
    deposit: 30000,
    isOwnPlace: true,
    happinessDelta: 40,
    healthDelta: 15,
    streetDelta: 0,
    reputationDelta: 40,
    fameDelta: 20,
    tagline: 'Rich Only · R30,000/mo (R30,000 deposit) · +40 Happiness, +20 Fame.',
    richOnly: true,
    selectable: true,
  },
  {
    id: 'homeless',
    name: 'Homeless',
    emoji: '⛺',
    monthlyRent: 0,
    deposit: 0,
    isOwnPlace: false,
    happinessDelta: -30,
    healthDelta: -20,
    streetDelta: 10,
    reputationDelta: -10,
    fameDelta: 0,
    tagline: 'R0/mo · -20 Health & -30 Happiness each Age Up · 50% robbed/sick risk.',
    selectable: true,
  },
];

export function getLivingPlace(id?: LivingPlaceId | null): LivingPlaceDef {
  return LIVING_PLACES.find((p) => p.id === id) ?? LIVING_PLACES[0];
}

export function getMoveOutCost(place: LivingPlaceDef): number {
  if (!place.isOwnPlace) return place.monthlyRent;
  return place.deposit + place.monthlyRent;
}

export function getPlayerHousingCategory(
  livingPlaceId?: LivingPlaceId | null,
  ownedHousesCount = 0
): 'Parents House' | 'Own Place' | 'Homeless' {
  if (livingPlaceId === 'homeless') return 'Homeless';
  if (!livingPlaceId || livingPlaceId === 'parents_free' || livingPlaceId === 'parents_paid') {
    return ownedHousesCount > 0 ? 'Own Place' : 'Parents House';
  }
  return 'Own Place';
}

export interface BillReceipt {
  id: string;
  age: number;
  months: number;
  periodIncome: number;
  monthlyIncome: number;
  livingName: string;
  rent: number;
  groceries: number;
  transport: number;
  protection?: number;
  totalBills: number;
  moneyAfter: number;
  wentIntoDebt: boolean;
  jobCoversRent: boolean;
  landlordWarning?: string;
}

export type DynamicClassId =
  | 'BROKE'
  | 'POOR'
  | 'WORKING_CLASS'
  | 'MIDDLE_CLASS'
  | 'UPPER_MIDDLE'
  | 'RICH'
  | 'MILLIONAIRE';

export interface DynamicClassMeta {
  id: DynamicClassId;
  label: string;
  shortLabel: string;
  emoji: string;
  rank: number;
  colorDark: string;
  colorLight: string;
}

export const DYNAMIC_CLASSES: Record<DynamicClassId, DynamicClassMeta> = {
  BROKE: {
    id: 'BROKE',
    label: 'Broke',
    shortLabel: 'BROKE',
    emoji: '🏚️',
    rank: 0,
    colorDark: 'text-[#F87171]',
    colorLight: 'text-[#DC2626]',
  },
  POOR: {
    id: 'POOR',
    label: 'Poor',
    shortLabel: 'POOR',
    emoji: '🪙',
    rank: 1,
    colorDark: 'text-[#FB923C]',
    colorLight: 'text-[#EA580C]',
  },
  WORKING_CLASS: {
    id: 'WORKING_CLASS',
    label: 'Working Class',
    shortLabel: 'WORKING CLASS',
    emoji: '🛠️',
    rank: 2,
    colorDark: 'text-[#FBBF24]',
    colorLight: 'text-[#B45309]',
  },
  MIDDLE_CLASS: {
    id: 'MIDDLE_CLASS',
    label: 'Middle Class',
    shortLabel: 'MIDDLE CLASS',
    emoji: '🏡',
    rank: 3,
    colorDark: 'text-[#60A5FA]',
    colorLight: 'text-[#2563EB]',
  },
  UPPER_MIDDLE: {
    id: 'UPPER_MIDDLE',
    label: 'Upper Middle',
    shortLabel: 'UPPER MIDDLE',
    emoji: '🚘',
    rank: 4,
    colorDark: 'text-[#A78BFA]',
    colorLight: 'text-[#7C3AED]',
  },
  RICH: {
    id: 'RICH',
    label: 'Rich',
    shortLabel: 'RICH',
    emoji: '💎',
    rank: 5,
    colorDark: 'text-[#4ADE80]',
    colorLight: 'text-[#16A34A]',
  },
  MILLIONAIRE: {
    id: 'MILLIONAIRE',
    label: 'Millionaire',
    shortLabel: 'MILLIONAIRE',
    emoji: '👑',
    rank: 6,
    colorDark: 'text-[#FDE047]',
    colorLight: 'text-[#CA8A04]',
  },
};

export function getDynamicClassMeta(id?: DynamicClassId | null): DynamicClassMeta {
  return DYNAMIC_CLASSES[id ?? 'MIDDLE_CLASS'];
}

export function computeDynamicClassId(opts: {
  money: number;
  livingPlaceId?: LivingPlaceId | null;
  monthlySalary?: number;
  ownedHousesCount?: number;
}): DynamicClassId {
  const { money, livingPlaceId, monthlySalary = 0, ownedHousesCount = 0 } = opts;

  if (money < 0 || livingPlaceId === 'homeless') {
    return 'BROKE';
  }
  if (money >= 1_000_000) {
    return 'MILLIONAIRE';
  }
  if (money >= 200_000 || (livingPlaceId === 'mansion' && money >= 60_000)) {
    return 'RICH';
  }
  if (money >= 50_000 || livingPlaceId === 'suburb_house' || ownedHousesCount > 0) {
    return 'UPPER_MIDDLE';
  }
  if (
    money >= 10_000 ||
    livingPlaceId === 'one_bed_flat' ||
    livingPlaceId === 'two_bed_flat'
  ) {
    return 'MIDDLE_CLASS';
  }
  if (money >= 2_000 || livingPlaceId === 'shared_flat' || monthlySalary >= 3000) {
    return 'WORKING_CLASS';
  }
  return 'POOR';
}
