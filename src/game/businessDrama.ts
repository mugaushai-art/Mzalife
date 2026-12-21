import {
  normalizeOwnedBusiness,
  type BusinessHostSim,
  type BusinessUpgradeId,
  type OwnedBusinessItem,
} from './businessSystem';
import { formatAgeLabel } from './simEvents';

export type BusinessDramaCategory =
  | 'supply'
  | 'crime'
  | 'embezzlement'
  | 'economy'
  | 'staff';

export interface BusinessDramaChoiceDef {
  id: string;
  label: string;
  costRewardText: string;
  costCash?: number;
  danger?: boolean;
  positive?: boolean;
}

export interface PendingBusinessDramaEvent {
  id: string;
  templateId: string;
  category: BusinessDramaCategory;
  emoji: string;
  title: string;
  story: string;
  shopUid: string;
  shopName: string;
  shopType: string;
  theftAmount?: number;
  escalatedTheft?: boolean;
  familyMemberName?: string;
  choices: BusinessDramaChoiceDef[];
}

export interface BusinessDramaContact {
  id: string;
  name: string;
  relation: string;
  group?: string;
  status: number;
  alive?: boolean;
  trust?: number;
  resentment?: number;
}

export interface BusinessDramaHostSim extends BusinessHostSim {
  contacts?: BusinessDramaContact[];
  pendingBusinessDrama?: PendingBusinessDramaEvent | null;
  businessDramaTurnsUntilNext?: number;
  lastBusinessDramaId?: string;
}

export interface BusinessDramaResolution<T extends BusinessDramaHostSim> {
  state: T;
  msg: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  businessLost?: boolean;
  effects: { label: string; positive: boolean }[];
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function clampRep(v: number): number {
  return Math.max(1, Math.min(5, Math.round(v * 10) / 10));
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fmtR(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

export function getCategoryMeta(category: BusinessDramaCategory): {
  label: string;
  badgeClass: string;
  borderClass: string;
} {
  switch (category) {
    case 'supply':
      return {
        label: 'SHIPMENT / SUPPLY',
        badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
        borderClass: 'border-sky-400/35',
      };
    case 'crime':
      return {
        label: 'HIJACKING / CRIME',
        badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
        borderClass: 'border-rose-500/40',
      };
    case 'embezzlement':
      return {
        label: 'EMBEZZLEMENT',
        badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
        borderClass: 'border-amber-400/40',
      };
    case 'economy':
      return {
        label: 'ECONOMY / TOWNSHIP',
        badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
        borderClass: 'border-purple-400/40',
      };
    case 'staff':
      return {
        label: 'STAFF DRAMA',
        badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
        borderClass: 'border-emerald-400/40',
      };
  }
}

interface DramaTemplate {
  id: string;
  category: BusinessDramaCategory;
  isEligible: (biz: OwnedBusinessItem, sim: BusinessDramaHostSim) => boolean;
  build: (biz: OwnedBusinessItem, sim: BusinessDramaHostSim) => PendingBusinessDramaEvent;
}

const makeId = (templateId: string) =>
  `bizdrama_${templateId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

const DRAMA_TEMPLATES: DramaTemplate[] = [
  // ========================
  // 1. SHIPMENT / SUPPLY
  // ========================
  {
    id: 'supplier_van_late',
    category: 'supply',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('supplier_van_late'),
      templateId: 'supplier_van_late',
      category: 'supply',
      emoji: '🚚',
      title: 'Supplier Van Late',
      story: `Your Coca-Cola and bread delivery for ${biz.customName} is 3 days late. Customers are walking in asking for cold drinks and loaves and leaving annoyed.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'wait',
          label: 'Wait for Supplier',
          costRewardText: 'Lose sales · Stock -15%, Community Rep -6',
        },
        {
          id: 'buy_local',
          label: 'Buy from Expensive Local Supplier',
          costRewardText: '-R2,000 · Stock +20%, Community Rep +5',
          costCash: 2000,
          positive: true,
        },
        {
          id: 'borrow_neighbour',
          label: 'Borrow from Neighbour Shop',
          costRewardText: 'R0 now · Owe favour, Stock +12%, Supplier Trust +4',
        },
      ],
    }),
  },
  {
    id: 'price_hike',
    category: 'supply',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('price_hike'),
      templateId: 'price_hike',
      category: 'supply',
      emoji: '⛽',
      title: 'Wholesale Price Hike',
      story: `Wholesale prices just jumped 25% because of petrol increases. ${biz.customName}'s margins are getting squeezed hard.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'raise_prices',
          label: 'Raise Your Prices',
          costRewardText: 'Keep margins · Lose customers, Community Rep -10, Rep -0.3★',
        },
        {
          id: 'absorb_cost',
          label: 'Absorb the Cost',
          costRewardText: '-R1,800 profit hit · Community Rep +10, Rep +0.2★',
          positive: true,
        },
        {
          id: 'new_supplier',
          label: 'Find New Cheaper Supplier',
          costRewardText: '50% dodgy risk · Save money or get rotten stock',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'expired_stock',
    category: 'supply',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('expired_stock'),
      templateId: 'expired_stock',
      category: 'supply',
      emoji: '🥛',
      title: 'Expired Stock Disaster',
      story: `Milk and meat at ${biz.customName} went off during overnight load shedding. The fridge smells rough and morning customers are lining up.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'throw_away',
          label: 'Throw It All Away',
          costRewardText: '-R3,000 stock loss · Community Rep +8, Safe',
          positive: true,
        },
        {
          id: 'sell_anyway',
          label: 'Sell It Anyway',
          costRewardText: '+R2,000 cash · 40% sick customers, Rep -2★ & Inspector fine',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'short_delivery',
    category: 'supply',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('short_delivery'),
      templateId: 'short_delivery',
      category: 'supply',
      emoji: '📦',
      title: 'Short Delivery Scam',
      story: `The delivery guy dropped off 20 cases at ${biz.customName}, even though your invoice says you paid for 30. He says "count again later, boss."`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'confront',
          label: 'Confront the Supplier',
          costRewardText: '50% get R2,500 back / fight & lose supplier trust',
          danger: true,
        },
        {
          id: 'let_it_go',
          label: 'Let It Go',
          costRewardText: '-R2,000 lost · He will short you again (Supplier Trust -12)',
        },
        {
          id: 'report_community',
          label: 'Report to Community Traders',
          costRewardText: 'Community Rep +12, Rep +0.3★, Supplier Trust +5',
          positive: true,
        },
      ],
    }),
  },

  // ========================
  // 2. HIJACKING / CRIME
  // ========================
  {
    id: 'cold_drink_hijacking',
    category: 'crime',
    isEligible: (biz) => !biz.hasBakkieGuard && (biz.protectionFeeMonthly ?? 0) === 0,
    build: (biz) => ({
      id: makeId('cold_drink_hijacking'),
      templateId: 'cold_drink_hijacking',
      category: 'crime',
      emoji: '🔫',
      title: 'Cold Drink Hijacking',
      story: `Your delivery van heading to ${biz.customName} was hijacked by armed tsotsis on the main road. Every crate of cold drinks was stripped and dumped into a kombi.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'police',
          label: 'Report to Police',
          costRewardText: '20% recover stock · Otherwise lose 2 months profit',
        },
        {
          id: 'pay_protection',
          label: 'Pay Protection to Local Guys',
          costRewardText: '-R1,500/mo · Stops hijackings, Street Cred -10, Security +15',
          danger: true,
        },
        {
          id: 'buy_bakkie_guard',
          label: 'Buy Your Own Bakkie + Guard',
          costRewardText: '-R15,000 once-off · Security +35, Hijack-proof',
          costCash: 15000,
          positive: true,
        },
      ],
    }),
  },
  {
    id: 'night_break_in',
    category: 'crime',
    isEligible: (biz) => (biz.securityLevel ?? 30) < 80,
    build: (biz) => ({
      id: makeId('night_break_in'),
      templateId: 'night_break_in',
      category: 'crime',
      emoji: '🚨',
      title: 'Break-In At Night',
      story: `${biz.customName} was broken into at 2 AM. The roller shutter was pried open and the till cash drawer was ripped right off the counter.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'install_cctv',
          label: 'Install CCTV System',
          costRewardText: '-R4,000 once-off · Security +30, Stops future break-ins',
          costCash: 4000,
          positive: true,
        },
        {
          id: 'hire_guard',
          label: 'Hire Night Guard',
          costRewardText: '-R2,500/mo · Security +35, Peace of mind',
          positive: true,
        },
        {
          id: 'do_nothing',
          label: 'Do Nothing',
          costRewardText: '-R2,200 stolen · Security -10, Will happen again',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'smash_and_grab',
    category: 'crime',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('smash_and_grab'),
      templateId: 'smash_and_grab',
      category: 'crime',
      emoji: '💥',
      title: 'Smash & Grab Outside Shop',
      story: `Two customers were robbed right outside ${biz.customName}'s dark entrance. Township WhatsApp groups are warning people to stay away at night.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'add_lights',
          label: 'Install Bright Security Lights',
          costRewardText: '-R2,800 · Security +22, Community Rep +12',
          costCash: 2800,
          positive: true,
        },
        {
          id: 'ignore_lighting',
          label: 'Leave It Dark',
          costRewardText: 'R0 · Community Rep -14, Rep -0.4★',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'gang_protection',
    category: 'crime',
    isEligible: (biz) => (biz.protectionFeeMonthly ?? 0) === 0,
    build: (biz) => ({
      id: makeId('gang_protection'),
      templateId: 'gang_protection',
      category: 'crime',
      emoji: '🕶️',
      title: 'Protection / Extortion Shakedown',
      story: `Four hard-faced guys from the local gang walked into ${biz.customName} and demanded R2,000/month "protection money" — or else "accidents happen."`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'pay_gang',
          label: 'Pay Them R2,000/mo',
          costRewardText: '-R2,000/mo · Safe for now, Street Cred -8',
          danger: true,
        },
        {
          id: 'refuse_gang',
          label: 'Refuse To Pay',
          costRewardText: '50% chance shop robbed/burned · Win = Street Cred +15',
          danger: true,
        },
        {
          id: 'community_forum',
          label: 'Go to Community Forum',
          costRewardText: 'Risk a fight · Win = Township Hero, Rep +0.6★ & Community Rep +20',
          positive: true,
        },
      ],
    }),
  },

  // ========================
  // 3. EMBEZZLEMENT (BOTH WAYS)
  // ========================
  {
    id: 'staff_till_short',
    category: 'embezzlement',
    isEligible: (biz) => (biz.staffCount ?? 0) > 0,
    build: (biz) => {
      const ignored = biz.ignoredTheftCount ?? 0;
      const escalated = ignored >= 2;
      const amt = escalated ? Math.min(10000, 4500 + ignored * 1500) : 1500;
      return {
        id: makeId('staff_till_short'),
        templateId: 'staff_till_short',
        category: 'embezzlement',
        emoji: '💸',
        title: escalated ? `BIG Theft! Till Short ${fmtR(amt)}` : `Till Short ${fmtR(amt)}`,
        story: escalated
          ? `Because theft at ${biz.customName} was ignored before, staff got bold! The till is ${fmtR(amt)} short tonight. The cashier avoids your eyes and says "I don't know, boss."`
          : `Closing count at ${biz.customName} shows the till is ${fmtR(amt)} short. Your cashier shrugs and says "I don't know what happened."`,
        shopUid: biz.uid,
        shopName: biz.customName ?? biz.name,
        shopType: biz.businessType ?? biz.name,
        theftAmount: amt,
        escalatedTheft: escalated,
        choices: [
          {
            id: 'install_camera',
            label: 'Install Hidden Camera',
            costRewardText: '-R3,500 · Security +22, Catches thief next time',
            costCash: 3500,
            positive: true,
          },
          {
            id: 'fire_cashier',
            label: 'Fire the Cashier',
            costRewardText: 'Lose 1 staff · Staff Trust +8, Stops leak',
          },
          {
            id: 'confront',
            label: 'Confront & Warn',
            costRewardText: `Lose ${fmtR(amt)} · Staff denies, Staff Trust -12, Theft escalates`,
            danger: true,
          },
          {
            id: 'mark_notes_trap',
            label: 'Set Trap: Mark the Notes',
            costRewardText: `Catch red-handed · Recover ${fmtR(amt)}, Fire thief, Staff Trust +15`,
            positive: true,
          },
        ],
      };
    },
  },
  {
    id: 'staff_missing_loaves',
    category: 'embezzlement',
    isEligible: (biz) => (biz.staffCount ?? 0) > 0,
    build: (biz) => {
      const ignored = biz.ignoredTheftCount ?? 0;
      const escalated = ignored >= 2;
      const amt = escalated ? Math.min(10000, 4000 + ignored * 1500) : 1200;
      return {
        id: makeId('staff_missing_loaves'),
        templateId: 'staff_missing_loaves',
        category: 'embezzlement',
        emoji: '🍞',
        title: escalated ? `Major Stock Theft (${fmtR(amt)})` : 'Stock Is Disappearing',
        story: escalated
          ? `After ignoring earlier warnings, entire crates vanished out the back door of ${biz.customName} — worth ${fmtR(amt)}!`
          : `10 loaves of bread, sugar bags, and airtime vouchers keep vanishing from ${biz.customName}'s storeroom.`,
        shopUid: biz.uid,
        shopName: biz.customName ?? biz.name,
        shopType: biz.businessType ?? biz.name,
        theftAmount: amt,
        escalatedTheft: escalated,
        choices: [
          {
            id: 'weekly_stock_count',
            label: 'Do Weekly Stock Count',
            costRewardText: 'Costs energy (Happiness -4) · Staff Trust +10, Stops leak',
          },
          {
            id: 'accuse_staff',
            label: 'Accuse Staff Openly',
            costRewardText: '50% wrong person quits · Staff Trust -18',
            danger: true,
          },
          {
            id: 'storeroom_cctv',
            label: 'Hide CCTV in Storeroom',
            costRewardText: '-R3,200 · Security +25, Theft trap active',
            costCash: 3200,
            positive: true,
          },
        ],
      };
    },
  },
  {
    id: 'uncle_investor_embezzle',
    category: 'embezzlement',
    isEligible: (biz) => !biz.investorPullout,
    build: (biz) => ({
      id: makeId('uncle_investor_embezzle'),
      templateId: 'uncle_investor_embezzle',
      category: 'embezzlement',
      emoji: '🤝',
      title: 'Investor Till Temptation',
      story: `Your uncle invested R20,000 to help back ${biz.customName}. Tonight the till has R8,000 in crisp cash and nobody is watching you count it.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'skim_cash',
          label: 'Take R3,000 For Yourself',
          costRewardText: '+R3,000 cash · 30% caught ("thief", Rep -2★, may lose shop)',
          danger: true,
        },
        {
          id: 'keep_honest',
          label: 'Keep Books Honest',
          costRewardText: 'Community Rep +12, Rep +0.3★ · Uncle invests +R5,000 later',
          positive: true,
        },
      ],
    }),
  },
  {
    id: 'sars_tax_uif',
    category: 'embezzlement',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('sars_tax_uif'),
      templateId: 'sars_tax_uif',
      category: 'embezzlement',
      emoji: '🏛️',
      title: 'SARS Wants Tax & UIF',
      story: `Your tax & UIF assessment arrived for ${biz.customName}. SARS expects R5,000 on the books this cycle.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'pay_full',
          label: 'Pay Full R5,000',
          costRewardText: '-R5,000 · Clean record, Community Rep +6, Supplier Trust +6',
          costCash: 5000,
          positive: true,
        },
        {
          id: 'under_report',
          label: 'Under-Report Revenue',
          costRewardText: 'Save R5,000 now · 25% audit + R20,000 fine & Rep -2★',
          danger: true,
        },
      ],
    }),
  },

  // ========================
  // 4. ECONOMY / LANDSCAPE
  // ========================
  {
    id: 'new_competitor',
    category: 'economy',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('new_competitor'),
      templateId: 'new_competitor',
      category: 'economy',
      emoji: '🏪',
      title: 'New Competitor Across Road',
      story: `A brand-new rival shop opened right across the road from ${biz.customName} with bright yellow banners and cheaper prices.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'price_war',
          label: 'Start a Price War',
          costRewardText: '-R2,500 short term · Switch to Cheap, Rep +0.3★',
        },
        {
          id: 'add_kota_airtime',
          label: 'Add Kota / Airtime Counter',
          costRewardText: '-R3,500 · Community Rep +14, Rep +0.4★, Stock +15%',
          costCash: 3500,
          positive: true,
        },
        {
          id: 'loyalty_credit',
          label: 'Give Credit to Regulars',
          costRewardText: 'Community Rep +18 · 35% unpaid debt risk (-R1,500)',
        },
      ],
    }),
  },
  {
    id: 'load_shedding_8h',
    category: 'economy',
    isEligible: (biz) => !(biz.upgrades ?? []).includes('generator'),
    build: (biz) => ({
      id: makeId('load_shedding_8h'),
      templateId: 'load_shedding_8h',
      category: 'economy',
      emoji: '🕯️',
      title: 'Load Shedding — 8 Hours Dark',
      story: `Power just cut for 8 straight hours across the kasi. ${biz.customName}'s fridges are warming up fast and meat is starting to spoil.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'buy_generator',
          label: 'Buy Silent Generator',
          costRewardText: '-R12,000 once-off · Permanent load-shedding shield',
          costCash: 12000,
          positive: true,
        },
        {
          id: 'sell_cheap',
          label: 'Sell Meat Cheap Right Now',
          costRewardText: '+R1,200 cash · Stock -18%, Community Rep +6',
        },
        {
          id: 'let_spoil',
          label: 'Let It Spoil',
          costRewardText: 'Lose 25% Stock · -R2,000, Community Rep -5',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'rent_increase',
    category: 'economy',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('rent_increase'),
      templateId: 'rent_increase',
      category: 'economy',
      emoji: '🏠',
      title: 'Landlord Rent Increase',
      story: `Your landlord stopped by ${biz.customName} and announced rent is jumping by +R1,000/month starting next cycle.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'pay_rent',
          label: 'Accept & Pay +R1,000/mo',
          costRewardText: '+R1,000/mo overhead · Keep location & regulars',
        },
        {
          id: 'negotiate',
          label: 'Negotiate (Charisma Check)',
          costRewardText: 'Uses Looks/Smarts · Win = R0 hike, Fail = +R1,000/mo',
          positive: true,
        },
        {
          id: 'move_shop',
          label: 'Move Shop Down the Road',
          costRewardText: '-R2,000 moving · Lose customers (Community Rep -12)',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'church_donation',
    category: 'economy',
    isEligible: () => true,
    build: (biz) => ({
      id: makeId('church_donation'),
      templateId: 'church_donation',
      category: 'economy',
      emoji: '⛪',
      title: 'Community Funeral Request',
      story: `Local church elders visited ${biz.customName} asking for a R1,000 donation to help a neighbourhood family bury their gogo.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'donate',
          label: 'Donate R1,000',
          costRewardText: '-R1,000 · Community Rep +20, Rep +0.5★, Community protects shop',
          costCash: 1000,
          positive: true,
        },
        {
          id: 'refuse',
          label: 'Refuse Donation',
          costRewardText: 'R0 · Community Rep -12, Rep -0.4★, Risk boycott',
          danger: true,
        },
      ],
    }),
  },
  {
    id: 'mashonisa_loan',
    category: 'economy',
    isEligible: (biz) => (biz.mashonisaDebt ?? 0) === 0,
    build: (biz) => ({
      id: makeId('mashonisa_loan'),
      templateId: 'mashonisa_loan',
      category: 'economy',
      emoji: '💰',
      title: 'Mashonisa Cash Offer',
      story: `A flash township mashonisa leans on ${biz.customName}'s counter: "Need quick stock cash? Take R10,000 today. Just bring me R15,000 back later."`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'take_loan',
          label: 'Take R10,000 Loan',
          costRewardText: '+R10,000 cash now · R15,000 debt trap (Street Cred -6)',
          danger: true,
        },
        {
          id: 'refuse_loan',
          label: 'Refuse Politely',
          costRewardText: 'No debt · Smarts +2, Safe finances',
          positive: true,
        },
      ],
    }),
  },

  // ========================
  // 5. STAFF DRAMA
  // ========================
  {
    id: 'staff_late_drunk',
    category: 'staff',
    isEligible: (biz) => (biz.staffCount ?? 0) > 0,
    build: (biz) => ({
      id: makeId('staff_late_drunk'),
      templateId: 'staff_late_drunk',
      category: 'staff',
      emoji: '🤬',
      title: 'Worker Late, Drunk & Fighting',
      story: `Your assistant rolled into ${biz.customName} 2 hours late smelling like beer and started shouting at a regular customer in the queue.`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'fire_now',
          label: 'Fire On The Spot',
          costRewardText: 'Lose 1 staff · Community Rep +10, Staff Trust +6',
        },
        {
          id: 'send_home_warn',
          label: 'Send Home & Final Warning',
          costRewardText: 'Keep staff · Community Rep -6, Staff Trust -8',
        },
        {
          id: 'apologise_customer',
          label: 'Apologise & Give Freebie',
          costRewardText: '-R500 · Community Rep +12, Staff Trust +4',
          positive: true,
        },
      ],
    }),
  },
  {
    id: 'staff_raise_demand',
    category: 'staff',
    isEligible: (biz) => (biz.staffCount ?? 0) > 0,
    build: (biz) => ({
      id: makeId('staff_raise_demand'),
      templateId: 'staff_raise_demand',
      category: 'staff',
      emoji: '✊',
      title: 'Staff Demands a Raise',
      story: `Your worker at ${biz.customName} says taxi fares went up again: "Boss, add R600/month to my wage or I'm walking next week."`,
      shopUid: biz.uid,
      shopName: biz.customName ?? biz.name,
      shopType: biz.businessType ?? biz.name,
      choices: [
        {
          id: 'give_raise',
          label: 'Give R600/mo Raise',
          costRewardText: '+R600/mo wage · Staff Trust +18, Rep +0.2★',
          positive: true,
        },
        {
          id: 'refuse_raise',
          label: 'Refuse Raise',
          costRewardText: '50% chance worker quits · Staff Trust -15',
          danger: true,
        },
        {
          id: 'pay_bonus',
          label: 'One-Time R1,200 Bonus',
          costRewardText: '-R1,200 once-off · Keeps wage steady, Staff Trust +10',
          costCash: 1200,
        },
      ],
    }),
  },
  {
    id: 'staff_family_drama',
    category: 'staff',
    isEligible: (biz) => (biz.staffCount ?? 0) > 0,
    build: (biz, sim) => {
      const fam = (sim.contacts ?? []).find(
        (c) =>
          c.alive !== false &&
          (c.group === 'Siblings' || c.group === 'Extended' || c.group === 'Parents')
      );
      const famName = fam?.name ?? 'Cousin';
      return {
        id: makeId('staff_family_drama'),
        templateId: 'staff_family_drama',
        category: 'staff',
        emoji: '👨‍👩‍👧',
        title: `Family Staff Drama (${famName})`,
        story: `You hired ${famName} to help at ${biz.customName}, but they keep giving free airtime and snacks to friends and arriving late.`,
        shopUid: biz.uid,
        shopName: biz.customName ?? biz.name,
        shopType: biz.businessType ?? biz.name,
        familyMemberName: famName,
        choices: [
          {
            id: 'fire_family',
            label: `Fire ${famName}`,
            costRewardText: 'Lose 1 staff · Family relationship -25, Staff Trust +12',
            danger: true,
          },
          {
            id: 'strict_rules',
            label: 'Set Strict Rules & Keep',
            costRewardText: 'Family relationship -6 · Staff Trust +6, Slight stock dip',
          },
          {
            id: 'cover_losses',
            label: 'Cover It Quietly',
            costRewardText: '-R1,500 · Family relationship +12, Staff Trust -8',
            positive: true,
          },
        ],
      };
    },
  },
];

export function pickBusinessDramaEvent(
  sim: BusinessDramaHostSim,
  opts?: { forcedCategory?: BusinessDramaCategory; forcedTemplateId?: string }
): PendingBusinessDramaEvent | null {
  const operationalShops = (sim.ownedShops ?? [])
    .map(normalizeOwnedBusiness)
    .filter((b) => b.isBuilt !== false);

  if (operationalShops.length === 0) return null;

  const shop = operationalShops[randInt(0, operationalShops.length - 1)];

  let candidates = DRAMA_TEMPLATES.filter((t) => {
    if (opts?.forcedTemplateId) return t.id === opts.forcedTemplateId;
    if (opts?.forcedCategory && t.category !== opts.forcedCategory) return false;
    return t.isEligible(shop, sim);
  });

  if (candidates.length === 0) {
    candidates = DRAMA_TEMPLATES.filter((t) => t.isEligible(shop, sim));
  }

  // Avoid repeating exact same drama back-to-back
  if (candidates.length > 1 && sim.lastBusinessDramaId) {
    const filtered = candidates.filter((t) => t.id !== sim.lastBusinessDramaId);
    if (filtered.length > 0) candidates = filtered;
  }

  const chosen = candidates[randInt(0, candidates.length - 1)];
  return chosen ? chosen.build(shop, sim) : null;
}

/**
 * Trigger 1 business drama every 2–3 × +5 MONTHS presses when player owns an operational business.
 */
export function maybeTriggerBusinessDrama<T extends BusinessDramaHostSim>(
  next: T
): PendingBusinessDramaEvent | null {
  const operationalShops = (next.ownedShops ?? [])
    .map(normalizeOwnedBusiness)
    .filter((b) => b.isBuilt !== false);

  if (operationalShops.length === 0) {
    return null;
  }
  if (next.pendingBusinessDrama) {
    return null;
  }

  if (typeof next.businessDramaTurnsUntilNext !== 'number') {
    // Initialize pacing at 2..3 turns so first drama comes smoothly on turn 2 or 3
    next.businessDramaTurnsUntilNext = randInt(2, 3);
  }

  next.businessDramaTurnsUntilNext -= 1;

  if (next.businessDramaTurnsUntilNext > 0) {
    return null;
  }

  // Reset cooldown to 2..3 turns for next drama event
  next.businessDramaTurnsUntilNext = randInt(2, 3);

  const ev = pickBusinessDramaEvent(next);
  if (ev) {
    next.pendingBusinessDrama = ev;
    next.lastBusinessDramaId = ev.templateId;
  }
  return ev;
}

export function resolveBusinessDramaChoice<T extends BusinessDramaHostSim>(
  prev: T,
  event: PendingBusinessDramaEvent,
  choiceId: string
): BusinessDramaResolution<T> {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === event.shopUid);
  const next: T = {
    ...prev,
    stats: { ...prev.stats },
    ownedShops: shops,
    contacts: prev.contacts ? prev.contacts.map((c) => ({ ...c })) : undefined,
    logs: [...prev.logs],
    pendingBusinessDrama: null,
  };

  if (idx === -1) {
    return {
      state: next,
      msg: `That business is no longer owned.`,
      tone: 'normal',
      effects: [],
    };
  }

  const biz = { ...shops[idx], upgrades: [...(shops[idx].upgrades ?? [])] };
  const effects: { label: string; positive: boolean }[] = [];
  let tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal';
  let msg = '';
  let businessLost = false;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const pushEffect = (label: string, positive: boolean) => {
    effects.push({ label, positive });
  };
  const addUpgrade = (u: BusinessUpgradeId) => {
    if (!biz.upgrades.includes(u)) biz.upgrades.push(u);
  };
  const dropFamilyRel = (delta: number) => {
    if (!next.contacts) return;
    let touched = false;
    next.contacts = next.contacts.map((c) => {
      if (
        c.alive !== false &&
        (c.group === 'Parents' || c.group === 'Siblings' || c.group === 'Extended')
      ) {
        if (!event.familyMemberName || c.name === event.familyMemberName || !touched) {
          touched = true;
          return {
            ...c,
            status: clamp(c.status + delta),
            trust: typeof c.trust === 'number' ? clamp(c.trust + delta) : undefined,
            resentment:
              delta < 0 && typeof c.resentment === 'number'
                ? clamp(c.resentment + Math.abs(delta))
                : c.resentment,
          };
        }
      }
      return c;
    });
  };

  // Validate cash affordability if a choice explicitly requires upfront payment
  const choiceDef = event.choices.find((c) => c.id === choiceId);
  if (choiceDef?.costCash && next.money < choiceDef.costCash && choiceDef.costCash >= 3000) {
    // Allow minor shortfall for emergency costs, block major upfront purchases cleanly
    return {
      state: { ...prev, pendingBusinessDrama: event },
      msg: `You need ${fmtR(choiceDef.costCash)} cash for "${choiceDef.label}". Pick another option.`,
      tone: 'bad',
      effects: [],
    };
  }

  switch (event.templateId) {
    // --- SUPPLY ---
    case 'supplier_van_late':
      if (choiceId === 'wait') {
        biz.stock = clamp((biz.stock ?? 50) - 15);
        biz.communityRep = clamp((biz.communityRep ?? 60) - 6);
        biz.reputation = clampRep((biz.reputation ?? 3) - 0.2);
        msg = `I waited out the late delivery at ${biz.customName}. Shelves ran low and angry customers walked out.`;
        tone = 'bad';
        pushEffect('Stock -15%', false);
        pushEffect('Community Rep -6', false);
      } else if (choiceId === 'buy_local') {
        next.money -= 2000;
        biz.stock = clamp((biz.stock ?? 50) + 20);
        biz.communityRep = clamp((biz.communityRep ?? 60) + 5);
        msg = `I paid R2,000 to a pricey local supplier so ${biz.customName} never ran dry. Regulars stayed happy.`;
        tone = 'good';
        pushEffect('-R2,000', false);
        pushEffect('Stock +20%', true);
        pushEffect('Community Rep +5', true);
      } else {
        biz.stock = clamp((biz.stock ?? 50) + 12);
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 4);
        biz.neighbourFavourOwed = true;
        msg = `I borrowed bread and cold drinks from the neighbour shop for ${biz.customName}. Saved today, now I owe them a favour.`;
        tone = 'normal';
        pushEffect('Stock +12%', true);
        pushEffect('Owe Neighbour Favour', false);
      }
      break;

    case 'price_hike':
      if (choiceId === 'raise_prices') {
        biz.priceTier = 'Expensive';
        biz.communityRep = clamp((biz.communityRep ?? 60) - 10);
        biz.reputation = clampRep((biz.reputation ?? 3) - 0.3);
        msg = `I hiked prices at ${biz.customName} after the petrol surge. Margins held up, but customers are grumbling.`;
        tone = 'bad';
        pushEffect('Community Rep -10', false);
        pushEffect('Rep -0.3★', false);
      } else if (choiceId === 'absorb_cost') {
        next.money -= 1800;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 10);
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.2);
        msg = `I swallowed the 25% wholesale hike myself (-R1,800). The township thanked me for keeping prices fair at ${biz.customName}.`;
        tone = 'good';
        pushEffect('-R1,800', false);
        pushEffect('Community Rep +10', true);
      } else {
        const dodgy = Math.random() < 0.5;
        if (dodgy) {
          biz.expiredStock = true;
          biz.dodgySupplierActive = true;
          biz.supplierTrust = clamp((biz.supplierTrust ?? 70) - 16);
          msg = `I switched to a cheaper supplier for ${biz.customName} — turns out they're dodgy! Half the stock looks near expiry.`;
          tone = 'bad';
          pushEffect('Dodgy Stock!', false);
          pushEffect('Supplier Trust -16', false);
        } else {
          biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 12);
          biz.stock = clamp((biz.stock ?? 50) + 15);
          msg = `Lucky find! My new supplier for ${biz.customName} is legit and delivered cheaper stock (+15% Stock).`;
          tone = 'good';
          pushEffect('Supplier Trust +12', true);
          pushEffect('Stock +15%', true);
        }
      }
      break;

    case 'expired_stock':
      if (choiceId === 'throw_away') {
        next.money -= 3000;
        biz.expiredStock = false;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 8);
        msg = `I dumped the spoiled milk and meat from ${biz.customName} (-R3,000). Hurts the pocket, keeps customers safe.`;
        tone = 'normal';
        pushEffect('-R3,000', false);
        pushEffect('Community Rep +8', true);
      } else {
        next.money += 2000;
        const caught = Math.random() < 0.4;
        if (caught) {
          next.money -= 4500;
          biz.reputation = clampRep((biz.reputation ?? 3) - 2);
          biz.communityRep = clamp((biz.communityRep ?? 60) - 22);
          biz.expiredStock = false;
          msg = `I sold the expired stock at ${biz.customName} (+R2,000), and customers got sick! Health inspector fined me R4,500 and Reputation plunged -2★!`;
          tone = 'bad';
          pushEffect('+R2,000 / -R4,500 fine', false);
          pushEffect('Rep -2.0★', false);
        } else {
          msg = `I pushed the sketchy stock at ${biz.customName} and pocketed +R2,000 without getting caught. Risky business.`;
          tone = 'normal';
          pushEffect('+R2,000', true);
        }
      }
      break;

    case 'short_delivery':
      if (choiceId === 'confront') {
        const won = Math.random() < 0.5;
        if (won) {
          next.money += 2500;
          biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 8);
          next.streetCred = clamp((next.streetCred ?? 10) + 4);
          msg = `I confronted the delivery crew outside ${biz.customName} — they folded and refunded R2,500 on the spot!`;
          tone = 'good';
          pushEffect('+R2,500', true);
          pushEffect('Street Cred +4', true);
        } else {
          biz.supplierTrust = clamp((biz.supplierTrust ?? 70) - 20);
          next.stats.health = clamp(next.stats.health - 6);
          msg = `The confrontation at ${biz.customName} turned ugly — shoving match broke out and the supplier cut us off!`;
          tone = 'bad';
          pushEffect('Health -6', false);
          pushEffect('Supplier Trust -20', false);
        }
      } else if (choiceId === 'let_it_go') {
        next.money -= 2000;
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) - 12);
        msg = `I let the short delivery slide (-R2,000). The driver grinned — you know he'll try it again.`;
        tone = 'bad';
        pushEffect('-R2,000', false);
        pushEffect('Supplier Trust -12', false);
      } else {
        biz.communityRep = clamp((biz.communityRep ?? 60) + 12);
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.3);
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 5);
        msg = `I exposed the shady driver to the township traders group. The community praised me for protecting everyone!`;
        tone = 'good';
        pushEffect('Community Rep +12', true);
        pushEffect('Rep +0.3★', true);
      }
      break;

    // --- CRIME ---
    case 'cold_drink_hijacking':
      if (choiceId === 'police') {
        const recover = Math.random() < 0.2;
        if (recover) {
          biz.stock = clamp((biz.stock ?? 50) + 25);
          biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 8);
          msg = `Miracle! SAPS actually intercepted the hijacked van and recovered ${biz.customName}'s cold drinks!`;
          tone = 'milestone';
          pushEffect('Stock +25%', true);
        } else {
          const loss = Math.max(4000, Math.abs(biz.lastMonthlyProfit ?? 3500) * 2);
          next.money -= loss;
          biz.stock = clamp((biz.stock ?? 50) - 20);
          msg = `I reported the hijacking to SAPS and got a case number, nothing else. Lost ${fmtR(loss)} (2 months profit).`;
          tone = 'bad';
          pushEffect(`-${fmtR(loss)}`, false);
        }
      } else if (choiceId === 'pay_protection') {
        biz.protectionFeeMonthly = (biz.protectionFeeMonthly ?? 0) + 1500;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 15);
        next.streetCred = clamp((next.streetCred ?? 10) - 10);
        msg = `I started paying local guys R1,500/mo so ${biz.customName}'s vans travel untouched. My pocket hurts and Street Cred dipped.`;
        tone = 'bad';
        pushEffect('-R1,500/mo', false);
        pushEffect('Street Cred -10', false);
        pushEffect('Security +15', true);
      } else {
        next.money -= 15000;
        biz.hasBakkieGuard = true;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 35);
        msg = `I bought my own armoured delivery bakkie with a guard (-R15,000). ${biz.customName}'s shipments are locked down!`;
        tone = 'milestone';
        pushEffect('-R15,000', false);
        pushEffect('Security +35', true);
      }
      break;

    case 'night_break_in':
      if (choiceId === 'install_cctv') {
        next.money -= 4000;
        addUpgrade('cctv');
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 30);
        biz.cctvTrapActive = true;
        msg = `I installed HD CCTV and motion alarms at ${biz.customName} (-R4,000). No more easy night break-ins.`;
        tone = 'good';
        pushEffect('-R4,000', false);
        pushEffect('Security +30', true);
      } else if (choiceId === 'hire_guard') {
        biz.nightGuardMonthly = (biz.nightGuardMonthly ?? 0) + 2500;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 35);
        msg = `I hired a tough night guard for ${biz.customName} (R2,500/mo). Thieves steer clear now.`;
        tone = 'good';
        pushEffect('-R2,500/mo', false);
        pushEffect('Security +35', true);
      } else {
        const stolen = 2200;
        next.money -= stolen;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) - 10);
        biz.tillCash = Math.max(0, (biz.tillCash ?? 0) - stolen);
        msg = `I patched the door with plywood and hoped for the best. Lost R2,200 — and thieves will definitely test ${biz.customName} again.`;
        tone = 'bad';
        pushEffect('-R2,200', false);
        pushEffect('Security -10', false);
      }
      break;

    case 'smash_and_grab':
      if (choiceId === 'add_lights') {
        next.money -= 2800;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 22);
        biz.communityRep = clamp((biz.communityRep ?? 60) + 12);
        msg = `I put up bright floodlights outside ${biz.customName} (-R2,800). Customers feel safe coming after sunset again!`;
        tone = 'good';
        pushEffect('-R2,800', false);
        pushEffect('Security +22', true);
        pushEffect('Community Rep +12', true);
      } else {
        biz.communityRep = clamp((biz.communityRep ?? 60) - 14);
        biz.reputation = clampRep((biz.reputation ?? 3) - 0.4);
        msg = `I left the outside of ${biz.customName} pitch dark. People are warning their neighbours to avoid shopping there at night.`;
        tone = 'bad';
        pushEffect('Community Rep -14', false);
        pushEffect('Rep -0.4★', false);
      }
      break;

    case 'gang_protection':
      if (choiceId === 'pay_gang') {
        biz.protectionFeeMonthly = (biz.protectionFeeMonthly ?? 0) + 2000;
        next.streetCred = clamp((next.streetCred ?? 10) - 8);
        msg = `I started paying the gang R2,000/mo to leave ${biz.customName} alone. I hate it, my profit hates it, and the street noticed.`;
        tone = 'bad';
        pushEffect('-R2,000/mo', false);
        pushEffect('Street Cred -8', false);
      } else if (choiceId === 'refuse_gang') {
        const hit = Math.random() < 0.5;
        if (hit) {
          next.money -= 4500;
          biz.condition = clamp((biz.condition ?? 80) - 25);
          biz.securityLevel = clamp((biz.securityLevel ?? 30) - 10);
          msg = `I told the gang to get lost — and they hit ${biz.customName} hard that night! R4,500 damage & stolen stock.`;
          tone = 'bad';
          pushEffect('-R4,500', false);
          pushEffect('Condition -25%', false);
        } else {
          next.streetCred = clamp((next.streetCred ?? 10) + 15);
          biz.communityRep = clamp((biz.communityRep ?? 60) + 10);
          msg = `I stared the gang down and refused to pay a cent. They backed off — word spread fast that ${biz.customName} isn't soft!`;
          tone = 'milestone';
          pushEffect('Street Cred +15', true);
          pushEffect('Community Rep +10', true);
        }
      } else {
        const win = Math.random() < 0.6;
        if (win) {
          biz.communityRep = clamp((biz.communityRep ?? 60) + 20);
          biz.reputation = clampRep((biz.reputation ?? 3) + 0.6);
          biz.securityLevel = clamp((biz.securityLevel ?? 30) + 20);
          msg = `I rallied the Community Policing Forum against the extortionists. The whole kasi showed up — I'm a township hero!`;
          tone = 'milestone';
          pushEffect('Community Rep +20', true);
          pushEffect('Rep +0.6★', true);
        } else {
          next.stats.health = clamp(next.stats.health - 12);
          biz.communityRep = clamp((biz.communityRep ?? 60) + 8);
          msg = `The gang ambushed me walking out of the forum meeting (-12 Health), but the neighbourhood respects my guts.`;
          tone = 'bad';
          pushEffect('Health -12', false);
          pushEffect('Community Rep +8', true);
        }
      }
      break;

    // --- EMBEZZLEMENT ---
    case 'staff_till_short': {
      const amt = event.theftAmount ?? 1500;
      if (choiceId === 'install_camera') {
        next.money -= 3500;
        addUpgrade('cctv');
        biz.cctvTrapActive = true;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 22);
        biz.ignoredTheftCount = 0;
        msg = `I installed a hidden camera over ${biz.customName}'s till (-R3,500). Next hand in the cash drawer gets caught in 4K.`;
        tone = 'good';
        pushEffect('-R3,500', false);
        pushEffect('CCTV Trap Active', true);
      } else if (choiceId === 'fire_cashier') {
        biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 8);
        biz.ignoredTheftCount = 0;
        msg = `I fired the cashier on the spot at ${biz.customName}. One less thief behind the counter.`;
        tone = 'normal';
        pushEffect('Staff -1', false);
        pushEffect('Staff Trust +8', true);
      } else if (choiceId === 'confront') {
        next.money -= amt;
        biz.staffTrust = clamp((biz.staffTrust ?? 70) - 12);
        biz.ignoredTheftCount = (biz.ignoredTheftCount ?? 0) + 1;
        msg = `I confronted the cashier, they denied everything, and ${fmtR(amt)} stayed missing. (${biz.ignoredTheftCount}× theft unchecked — bigger theft coming!)`;
        tone = 'bad';
        pushEffect(`-${fmtR(amt)}`, false);
        pushEffect('Staff Trust -12', false);
      } else {
        // mark notes trap
        next.money += amt;
        biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 15);
        biz.ignoredTheftCount = 0;
        msg = `I secretly marked the R100 notes and caught the cashier red-handed! Got back ${fmtR(amt)} and fired them immediately!`;
        tone = 'milestone';
        pushEffect(`+${fmtR(amt)} recovered`, true);
        pushEffect('Staff Trust +15', true);
      }
      break;
    }

    case 'staff_missing_loaves': {
      const amt = event.theftAmount ?? 1200;
      if (choiceId === 'weekly_stock_count') {
        next.stats.happiness = clamp(next.stats.happiness - 4);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 10);
        biz.ignoredTheftCount = 0;
        msg = `I started doing tiring weekly stock counts at ${biz.customName}. The vanishing bread stopped immediately.`;
        tone = 'good';
        pushEffect('Happiness -4', false);
        pushEffect('Staff Trust +10', true);
      } else if (choiceId === 'accuse_staff') {
        const wrong = Math.random() < 0.5;
        biz.staffTrust = clamp((biz.staffTrust ?? 70) - 18);
        if (wrong) {
          biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
          biz.ignoredTheftCount = (biz.ignoredTheftCount ?? 0) + 1;
          next.money -= amt;
          msg = `I accused the wrong worker at ${biz.customName} — they quit angry, and the real thief stayed (-${fmtR(amt)})!`;
          tone = 'bad';
          pushEffect(`-${fmtR(amt)}`, false);
          pushEffect('Staff Trust -18', false);
        } else {
          biz.ignoredTheftCount = 0;
          msg = `I called out the storeroom thief in front of everyone — they confessed and stopped!`;
          tone = 'normal';
          pushEffect('Theft Stopped', true);
        }
      } else {
        next.money -= 3200;
        addUpgrade('cctv');
        biz.cctvTrapActive = true;
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 25);
        biz.ignoredTheftCount = 0;
        msg = `I hid a tiny camera in ${biz.customName}'s storeroom (-R3,200). Back-door looting is officially over.`;
        tone = 'good';
        pushEffect('-R3,200', false);
        pushEffect('Security +25', true);
      }
      break;
    }

    case 'uncle_investor_embezzle':
      if (choiceId === 'skim_cash') {
        next.money += 3000;
        const caught = Math.random() < 0.3;
        if (caught) {
          biz.investorPullout = true;
          biz.hasInvestor = false;
          biz.thiefLabel = true;
          biz.reputation = clampRep((biz.reputation ?? 3) - 2);
          biz.communityRep = clamp((biz.communityRep ?? 60) - 25);
          dropFamilyRel(-20);
          pushEffect('+R3,000', true);
          pushEffect('CAUGHT! "Thief"', false);
          pushEffect('Rep -2.0★', false);
          // 30% chance of losing the business when investor pulls out
          if (Math.random() < 0.3) {
            businessLost = true;
            msg = `I pocketed R3,000 from the investor till — and my uncle caught me! The whole kasi called me a thief, he pulled out his R20,000, and I LOST ${biz.customName}!`;
          } else {
            msg = `I skimmed R3,000 from the till and my uncle caught me! He pulled out, family is furious, and people are calling me a "thief" (-2★ Rep).`;
          }
          tone = 'bad';
        } else {
          msg = `I slipped R3,000 out of ${biz.customName}'s investor till and nobody noticed. Easy cash... for now.`;
          tone = 'normal';
          pushEffect('+R3,000', true);
        }
      } else {
        biz.communityRep = clamp((biz.communityRep ?? 60) + 12);
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.3);
        biz.hasInvestor = true;
        next.money += 5000;
        msg = `I kept every cent honest at ${biz.customName}. My uncle smiled and topped up +R5,000 extra capital because he trusts me!`;
        tone = 'milestone';
        pushEffect('+R5,000 bonus', true);
        pushEffect('Community Rep +12', true);
      }
      break;

    case 'sars_tax_uif':
      if (choiceId === 'pay_full') {
        next.money -= 5000;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 6);
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 6);
        msg = `I paid SARS R5,000 in full for ${biz.customName}. Clean books, zero stress.`;
        tone = 'good';
        pushEffect('-R5,000', false);
        pushEffect('Supplier Trust +6', true);
      } else {
        const audited = Math.random() < 0.25;
        if (audited) {
          next.money -= 20000;
          biz.reputation = clampRep((biz.reputation ?? 3) - 2);
          biz.communityRep = clamp((biz.communityRep ?? 60) - 20);
          biz.thiefLabel = true;
          msg = `SARS audited ${biz.customName}! They slammed me with a R20,000 penalty fine and the papers called me a tax cheat (-2★ Rep)!`;
          tone = 'bad';
          pushEffect('-R20,000 fine', false);
          pushEffect('Rep -2.0★', false);
        } else {
          msg = `I under-reported ${biz.customName}'s tax return and dodged the R5,000 bill. Got away with it this time.`;
          tone = 'normal';
          pushEffect('Saved R5,000', true);
        }
      }
      break;

    // --- ECONOMY ---
    case 'new_competitor':
      if (choiceId === 'price_war') {
        next.money -= 2500;
        biz.priceTier = 'Cheap';
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.3);
        msg = `I launched a ruthless price war at ${biz.customName} (-R2,500) to match the rival across the road. Customers flooded back!`;
        tone = 'normal';
        pushEffect('-R2,500', false);
        pushEffect('Rep +0.3★', true);
      } else if (choiceId === 'add_kota_airtime') {
        next.money -= 3500;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 14);
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.4);
        biz.stock = clamp((biz.stock ?? 50) + 15);
        msg = `I added a Kota & Airtime counter to ${biz.customName} (-R3,500). Nobody crosses the road anymore!`;
        tone = 'milestone';
        pushEffect('-R3,500', false);
        pushEffect('Community Rep +14', true);
      } else {
        biz.communityRep = clamp((biz.communityRep ?? 60) + 18);
        const unpaid = Math.random() < 0.35;
        if (unpaid) {
          next.money -= 1500;
          msg = `I put regulars on "book credit" at ${biz.customName}. The community loves me, though R1,500 wasn't paid back.`;
          tone = 'normal';
          pushEffect('-R1,500 unpaid', false);
          pushEffect('Community Rep +18', true);
        } else {
          msg = `I gave loyal regulars fair credit at ${biz.customName} — every single person paid back on payday!`;
          tone = 'good';
          pushEffect('Community Rep +18', true);
        }
      }
      break;

    case 'load_shedding_8h':
      if (choiceId === 'buy_generator') {
        next.money -= 12000;
        addUpgrade('generator');
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 8);
        msg = `I bought a silent generator for ${biz.customName} (-R12,000). Lights stay bright through Stage 6 forever!`;
        tone = 'milestone';
        pushEffect('-R12,000', false);
        pushEffect('Generator Installed', true);
      } else if (choiceId === 'sell_cheap') {
        next.money += 1200;
        biz.stock = clamp((biz.stock ?? 50) - 18);
        biz.communityRep = clamp((biz.communityRep ?? 60) + 6);
        msg = `I ran a flash braai-meat sale before the fridge warmed up (+R1,200). Neighbours loved the bargain!`;
        tone = 'good';
        pushEffect('+R1,200', true);
        pushEffect('Community Rep +6', true);
      } else {
        next.money -= 2000;
        biz.stock = clamp((biz.stock ?? 50) - 25);
        biz.communityRep = clamp((biz.communityRep ?? 60) - 5);
        msg = `The 8-hour blackout spoiled R2,000 of chilled stock at ${biz.customName}.`;
        tone = 'bad';
        pushEffect('-R2,000', false);
        pushEffect('Stock -25%', false);
      }
      break;

    case 'rent_increase':
      if (choiceId === 'pay_rent') {
        biz.monthlyRentExtra = (biz.monthlyRentExtra ?? 0) + 1000;
        msg = `I swallowed the landlord's +R1,000/mo rent hike to keep ${biz.customName}'s prime spot.`;
        tone = 'bad';
        pushEffect('+R1,000/mo Rent', false);
      } else if (choiceId === 'negotiate') {
        const charismaScore = (next.stats.smarts + next.stats.looks) / 2;
        const win = charismaScore >= 52 || Math.random() < 0.45;
        if (win) {
          msg = `I talked smooth with the landlord and kept ${biz.customName}'s rent frozen! Zero increase!`;
          tone = 'milestone';
          pushEffect('Rent Hike Blocked', true);
        } else {
          biz.monthlyRentExtra = (biz.monthlyRentExtra ?? 0) + 1000;
          msg = `My negotiation didn't move the landlord. ${biz.customName}'s rent went up +R1,000/mo anyway.`;
          tone = 'bad';
          pushEffect('+R1,000/mo Rent', false);
        }
      } else {
        next.money -= 2000;
        biz.communityRep = clamp((biz.communityRep ?? 60) - 12);
        msg = `I packed up and moved ${biz.customName} down the street (-R2,000). Saved on rent, lost some regulars.`;
        tone = 'normal';
        pushEffect('-R2,000', false);
        pushEffect('Community Rep -12', false);
      }
      break;

    case 'church_donation':
      if (choiceId === 'donate') {
        next.money -= 1000;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 20);
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.5);
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 10);
        msg = `I donated R1,000 to the church funeral fund. The elders blessed ${biz.customName} — the whole community watches over my shop now!`;
        tone = 'milestone';
        pushEffect('-R1,000', false);
        pushEffect('Community Rep +20', true);
        pushEffect('Rep +0.5★', true);
      } else {
        biz.communityRep = clamp((biz.communityRep ?? 60) - 12);
        biz.reputation = clampRep((biz.reputation ?? 3) - 0.4);
        if (Math.random() < 0.3) biz.boycottTurns = 1;
        msg = `I turned away the church elders asking for R1,000. Word spread fast around ${biz.customName} and people are annoyed.`;
        tone = 'bad';
        pushEffect('Community Rep -12', false);
        pushEffect('Rep -0.4★', false);
      }
      break;

    case 'mashonisa_loan':
      if (choiceId === 'take_loan') {
        next.money += 10000;
        biz.mashonisaDebt = (biz.mashonisaDebt ?? 0) + 15000;
        next.streetCred = clamp((next.streetCred ?? 10) - 6);
        msg = `I took the mashonisa's R10,000 fast cash for ${biz.customName}. Now I owe R15,000 with heavy street pressure!`;
        tone = 'bad';
        pushEffect('+R10,000 cash', true);
        pushEffect('R15,000 Debt Trap', false);
      } else {
        next.stats.smarts = clamp(next.stats.smarts + 2);
        msg = `I politely declined the mashonisa's debt trap. Smart move for ${biz.customName}.`;
        tone = 'good';
        pushEffect('Smarts +2', true);
      }
      break;

    // --- STAFF ---
    case 'staff_late_drunk':
      if (choiceId === 'fire_now') {
        biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
        biz.communityRep = clamp((biz.communityRep ?? 60) + 10);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 6);
        msg = `I fired the drunk worker right in front of ${biz.customName}'s customers. Tough call, respected by everyone.`;
        tone = 'normal';
        pushEffect('Staff -1', false);
        pushEffect('Community Rep +10', true);
      } else if (choiceId === 'send_home_warn') {
        biz.communityRep = clamp((biz.communityRep ?? 60) - 6);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) - 8);
        msg = `I sent the worker home to sober up with a final written warning. Kept the headcount, lost a bit of trust.`;
        tone = 'bad';
        pushEffect('Staff Trust -8', false);
      } else {
        next.money -= 500;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 12);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 4);
        msg = `I stepped in, apologised to the customer, and gave them R500 in free groceries. Turned a disaster into loyalty!`;
        tone = 'good';
        pushEffect('-R500', false);
        pushEffect('Community Rep +12', true);
      }
      break;

    case 'staff_raise_demand':
      if (choiceId === 'give_raise') {
        biz.staffWagePerPerson = (biz.staffWagePerPerson ?? 3500) + 600;
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 18);
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.2);
        msg = `I gave my worker at ${biz.customName} a +R600/mo raise. Service instantly sharpened up!`;
        tone = 'good';
        pushEffect('+R600/mo wage', false);
        pushEffect('Staff Trust +18', true);
      } else if (choiceId === 'refuse_raise') {
        biz.staffTrust = clamp((biz.staffTrust ?? 70) - 15);
        if (Math.random() < 0.5) {
          biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
          msg = `I refused the raise at ${biz.customName} — my worker handed in their apron and walked out!`;
          tone = 'bad';
          pushEffect('Worker Quit', false);
          pushEffect('Staff Trust -15', false);
        } else {
          msg = `I refused the raise. My worker stayed on, but they're clearly unhappy.`;
          tone = 'bad';
          pushEffect('Staff Trust -15', false);
        }
      } else {
        next.money -= 1200;
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 10);
        msg = `I paid a R1,200 once-off bonus to my worker at ${biz.customName}. Kept monthly wages steady and morale high!`;
        tone = 'good';
        pushEffect('-R1,200', false);
        pushEffect('Staff Trust +10', true);
      }
      break;

    case 'staff_family_drama': {
      const famName = event.familyMemberName ?? 'my cousin';
      if (choiceId === 'fire_family') {
        biz.staffCount = Math.max(0, (biz.staffCount ?? 1) - 1);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 12);
        dropFamilyRel(-25);
        msg = `I fired ${famName} from ${biz.customName}. Business got cleaner, though the family WhatsApp group went dead silent (-25 Family).`;
        tone = 'bad';
        pushEffect('Family Rel -25', false);
        pushEffect('Staff Trust +12', true);
      } else if (choiceId === 'strict_rules') {
        dropFamilyRel(-6);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) + 6);
        biz.stock = clamp((biz.stock ?? 50) - 6);
        msg = `I sat ${famName} down with strict rules at ${biz.customName}. A little awkward at Sunday lunch, but they listened.`;
        tone = 'normal';
        pushEffect('Family Rel -6', false);
        pushEffect('Staff Trust +6', true);
      } else {
        next.money -= 1500;
        dropFamilyRel(12);
        biz.staffTrust = clamp((biz.staffTrust ?? 70) - 8);
        msg = `I covered ${famName}'s freebies quietly (-R1,500) to keep family peace. Mama smiled, other staff rolled their eyes.`;
        tone = 'normal';
        pushEffect('-R1,500', false);
        pushEffect('Family Rel +12', true);
      }
      break;
    }
  }

  // Sync shops array (or remove if business lost!)
  if (businessLost) {
    next.ownedShops = shops.filter((_, i) => i !== idx);
  } else {
    shops[idx] = biz;
    next.ownedShops = shops;
  }

  next.logs.push({
    id: `log_bizdrama_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${event.emoji} ${msg}`,
    tone,
    effects: effects.length > 0 ? effects : undefined,
  });

  return {
    state: next,
    msg,
    tone,
    businessLost,
    effects,
  };
}
