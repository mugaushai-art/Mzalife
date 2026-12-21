import {
  normalizeOwnedBusiness,
  type BusinessHostSim,
  type OwnedBusinessItem,
} from './businessSystem';
import { formatAgeLabel } from './simEvents';

export type StaffPersonality = 'loyal' | 'thief' | 'aggressive' | 'quiet';

export interface StaffMember {
  id: string;
  name: string;
  age: number;
  role: string;
  wage: number;
  trust: number; // 0..100
  vibe: string;
  personality: StaffPersonality;
  monthsWorked: number;
  avatarEmoji: string;
  accentBg: string;
  pronoun?: 'she' | 'he';
  isSpy?: boolean;
  spyMonthsLeft?: number;
  resentful?: boolean;
  warnings?: number;
  charm?: number; // 0..100 (for PG corporate dinner choice)
}

export interface BusinessIdentity {
  district: string;
  branchVibe: string;
  storyBlurb: string;
  accentColor: string;
  borderClass: string;
}

export interface HireCandidate extends StaffMember {
  interviewQuestion: string;
  experienceLabel: string;
  onboardingFee: number;
}

export interface BusinessWarChoice {
  id: string;
  label: string;
  sublabel: string;
  danger?: boolean;
  positive?: boolean;
  costCash?: number;
}

export interface PendingBusinessWarEvent {
  id: string;
  kind: 'staff_event' | 'rival_mama_d' | 'spy_applicant' | 'charm_meeting' | 'corporate_war' | 'blackmail';
  title: string;
  emoji: string;
  badge: string;
  story: string;
  shopUid: string;
  shopName: string;
  staffId?: string;
  staffName?: string;
  fadeToBlack?: boolean;
  choices: BusinessWarChoice[];
}

export interface BusinessWarHostSim extends BusinessHostSim {
  pendingBusinessWar?: PendingBusinessWarEvent | null;
  businessWarTurnsUntilNext?: number;
  supplierDiscountTurns?: number;
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function clampRep(v: number): number {
  return Math.max(1, Math.min(5, Math.round(v * 10) / 10));
}

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const DISTRICTS = [
  { district: 'Orlando West, Soweto', vibe: 'Busy Corner Foot Traffic', blurb: 'School kids queue for chips at 3pm and taxis hoot right outside.', accent: '#FACC15', border: 'border-amber-400/35' },
  { district: 'Mamelodi East, Pretoria', vibe: 'Late-Night Groove Spot', blurb: 'Weekend crowds keep the till humming well past midnight.', accent: '#22D3EE', border: 'border-cyan-400/35' },
  { district: 'Khayelitsha, Cape Town', vibe: 'Family Neighbourhood Hub', blurb: 'Regular gogos know your name and expect fair prices.', accent: '#22C55E', border: 'border-emerald-400/35' },
  { district: 'Umlazi, Durban', vibe: 'High-Energy Taxi Rank', blurb: 'Fast-moving cash buyers every morning — zero time to sleep.', accent: '#F97316', border: 'border-orange-400/35' },
  { district: 'Alexandra, Joburg', vibe: 'Tight-Knit Kasi Strip', blurb: 'Rival Mama D watches your front door from across the road.', accent: '#A78BFA', border: 'border-purple-400/35' },
  { district: 'Tembisa, Ekurhuleni', vibe: 'Young Hustler District', blurb: 'Big airtime & kota turnover, occasional tsotsi pressure.', accent: '#FB7185', border: 'border-rose-400/35' },
];

export function getBusinessIdentity(
  biz: Pick<OwnedBusinessItem, 'uid' | 'name' | 'businessType'>,
  slotIndex?: number
): BusinessIdentity {
  const idx =
    slotIndex !== undefined && slotIndex >= 0
      ? slotIndex % DISTRICTS.length
      : hashStr(biz.uid || biz.name || 'shop') % DISTRICTS.length;
  const d = DISTRICTS[idx];
  return {
    district: d.district,
    branchVibe: d.vibe,
    storyBlurb: d.blurb,
    accentColor: d.accent,
    borderClass: d.border,
  };
}

const DEFAULT_STAFF_POOL: Omit<StaffMember, 'id' | 'monthsWorked'>[] = [
  { name: 'Thandi', age: 24, role: 'Cashier', wage: 3500, trust: 70, vibe: 'Loyal but lazy', personality: 'loyal', avatarEmoji: '👩🏾', accentBg: 'bg-amber-500/20', pronoun: 'she', charm: 78 },
  { name: 'Sipho', age: 22, role: 'Stock Runner', wage: 3000, trust: 90, vibe: 'Hard worker but slow', personality: 'quiet', avatarEmoji: '👨🏾', accentBg: 'bg-sky-500/20', pronoun: 'he', charm: 55 },
  { name: 'Naledi', age: 28, role: 'Senior Cashier', wage: 4500, trust: 60, vibe: 'Fast but might steal', personality: 'thief', avatarEmoji: '👩🏽', accentBg: 'bg-rose-500/20', pronoun: 'she', charm: 88 },
  { name: 'Bra Joe', age: 45, role: 'Assistant', wage: 3500, trust: 40, vibe: 'Knows suppliers, drinks on job', personality: 'aggressive', avatarEmoji: '🧔🏾', accentBg: 'bg-purple-500/20', pronoun: 'he', charm: 48 },
  { name: 'Kagiso', age: 26, role: 'Cashier', wage: 3400, trust: 75, vibe: 'Sharp with numbers', personality: 'loyal', avatarEmoji: '👨🏽', accentBg: 'bg-emerald-500/20', pronoun: 'he', charm: 65 },
  { name: 'Lerato', age: 29, role: 'Counter Lead', wage: 3900, trust: 66, vibe: 'Popular with regulars', personality: 'quiet', avatarEmoji: '👩🏿', accentBg: 'bg-cyan-500/20', pronoun: 'she', charm: 82 },
];

export function ensureStaffRoster(biz: OwnedBusinessItem): StaffMember[] {
  const existing = (biz as OwnedBusinessItem & { staffRoster?: StaffMember[] }).staffRoster;
  const targetCount = Math.max(0, biz.staffCount ?? 0);
  if (Array.isArray(existing) && existing.length === targetCount) {
    return existing;
  }
  const roster: StaffMember[] = Array.isArray(existing) ? existing.slice(0, targetCount) : [];
  const seed = hashStr(biz.uid || biz.name);
  let i = 0;
  while (roster.length < targetCount) {
    const tpl = DEFAULT_STAFF_POOL[(seed + roster.length + i) % DEFAULT_STAFF_POOL.length];
    i++;
    if (roster.some((r) => r.name === tpl.name) && i < 12) continue;
    roster.push({
      ...tpl,
      id: `staff_${biz.uid}_${roster.length}_${i}`,
      monthsWorked: 3 + ((seed + roster.length * 5) % 14),
    });
  }
  return roster;
}

export function getCrashOutOpeningLine(staff: StaffMember): string {
  switch (staff.personality) {
    case 'loyal':
      return `"WHAT?! After everything I did for this shop?! Please boss, my kids need this job! Don't throw me away like this!"`;
    case 'thief':
      return `"Hahaha, fire me? Go ahead! I already took what I needed from that dusty till anyway!"`;
    case 'aggressive':
      return `"You think you can disrespect ME in front of customers?! You don't know who my uncles are in this kasi!"`;
    case 'quiet':
      return `"..." (${staff.name} stares coldly without saying a single word, drops the apron on the floor, and walks out slowly.)`;
  }
}

export function generateHireCandidates(biz: OwnedBusinessItem): HireCandidate[] {
  const existingNames = new Set(ensureStaffRoster(biz).map((s) => s.name));
  const core: Omit<HireCandidate, 'id' | 'monthsWorked'>[] = [
    {
      name: existingNames.has('Sipho') ? 'Mpho' : 'Sipho',
      age: 22,
      role: 'Cashier',
      wage: 3000,
      trust: 90,
      vibe: 'Hard worker but slow',
      experienceLabel: 'No experience',
      personality: 'loyal',
      avatarEmoji: '👨🏾',
      accentBg: 'bg-emerald-500/20',
      pronoun: 'he',
      charm: 58,
      onboardingFee: 1500,
      interviewQuestion: `"I've never worked a till before, boss, so why should I choose your shop over the taxi rank?"`,
    },
    {
      name: existingNames.has('Naledi') ? 'Ayanda' : 'Naledi',
      age: 28,
      role: 'Senior Cashier',
      wage: 4500,
      trust: 60,
      vibe: 'Fast but might steal',
      experienceLabel: '5 years at Shoprite',
      personality: 'thief',
      avatarEmoji: '👩🏽',
      accentBg: 'bg-amber-500/20',
      pronoun: 'she',
      charm: 86,
      onboardingFee: 1500,
      interviewQuestion: `"I run rings around slow cashiers. Why should I work for you instead of Mama D across the road?"`,
    },
    {
      name: existingNames.has('Bra Joe') ? 'Uncle Kabelo' : 'Bra Joe',
      age: 45,
      role: 'Shop Assistant',
      wage: 3500,
      trust: 40,
      vibe: 'Knows suppliers, drinks on job',
      experienceLabel: 'Ex-spaza owner',
      personality: 'aggressive',
      avatarEmoji: '🧔🏾',
      accentBg: 'bg-purple-500/20',
      pronoun: 'he',
      charm: 50,
      onboardingFee: 1500,
      interviewQuestion: `"I know every supplier from Soweto to City Deep. How do you treat people who bring you business?"`,
    },
  ];
  return core.map((c, idx) => ({
    ...c,
    id: `cand_${Date.now()}_${idx}`,
    monthsWorked: 0,
  }));
}

export const INTERVIEW_ANSWERS: {
  id: 'respect' | 'strict' | 'money';
  label: string;
  effectText: string;
  trustDelta: number;
}[] = [
  {
    id: 'respect',
    label: '"We treat staff like family here — honest work gets respect."',
    effectText: 'Starting Trust +12%',
    trustDelta: 12,
  },
  {
    id: 'strict',
    label: '"Show up on time, don’t touch my till, and we’ll be fine."',
    effectText: 'Starting Trust +2%, deters theft',
    trustDelta: 2,
  },
  {
    id: 'money',
    label: '"I pay fast and might give bonuses when the till booms."',
    effectText: 'Starting Trust +6%',
    trustDelta: 6,
  },
];

export function hireCandidateToBusiness<T extends BusinessHostSim>(
  prev: T,
  shopUid: string,
  candidate: HireCandidate,
  answerId: 'respect' | 'strict' | 'money'
): { ok: boolean; state: T; msg: string; hiredStaff?: StaffMember } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { ok: false, state: prev, msg: 'Business not found.' };

  const biz = { ...shops[idx] } as OwnedBusinessItem & { staffRoster?: StaffMember[] };
  const roster = ensureStaffRoster(biz);
  if (roster.length >= 5) {
    return { ok: false, state: prev, msg: 'Maximum 5 staff at this shop.' };
  }
  if (prev.money < candidate.onboardingFee) {
    return { ok: false, state: prev, msg: `Need R${candidate.onboardingFee.toLocaleString('en-ZA')} onboarding fee.` };
  }

  const ans = INTERVIEW_ANSWERS.find((a) => a.id === answerId) ?? INTERVIEW_ANSWERS[0];
  const newStaff: StaffMember = {
    id: `staff_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    name: candidate.name,
    age: candidate.age,
    role: candidate.role,
    wage: candidate.wage,
    trust: clamp(candidate.trust + ans.trustDelta),
    vibe: candidate.vibe,
    personality: candidate.personality,
    monthsWorked: 0,
    avatarEmoji: candidate.avatarEmoji,
    accentBg: candidate.accentBg,
    pronoun: candidate.pronoun,
    charm: candidate.charm,
  };

  const nextRoster = [...roster, newStaff];
  biz.staffRoster = nextRoster;
  biz.staffCount = nextRoster.length;
  biz.staffWagePerPerson = Math.round(
    nextRoster.reduce((acc, s) => acc + s.wage, 0) / nextRoster.length
  );
  biz.staffTrust = clamp(Math.round(nextRoster.reduce((acc, s) => acc + s.trust, 0) / nextRoster.length));
  shops[idx] = biz;

  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);
  const msg = `You hired ${newStaff.name} as ${newStaff.role} at ${biz.customName}! -R${candidate.onboardingFee.toLocaleString('en-ZA')} onboarding. Wage R${newStaff.wage.toLocaleString('en-ZA')}/mo (Trust ${newStaff.trust}%).`;

  const next: T = {
    ...prev,
    money: prev.money - candidate.onboardingFee,
    ownedShops: shops,
    logs: [
      ...prev.logs,
      {
        id: `log_hire_${Date.now()}`,
        age: prev.age,
        months: prev.months ?? 0,
        text: `${agePrefix}: 💼 ${msg}`,
        tone: 'good',
        effects: [
          { label: `-R${candidate.onboardingFee.toLocaleString('en-ZA')}`, positive: false },
          { label: `Staff ${nextRoster.length}`, positive: true },
        ],
      },
    ],
  };

  return { ok: true, state: next, msg, hiredStaff: newStaff };
}

export type FireChoiceId = 'business_is_business' | 'accuse_stealing' | 'severance_2000' | 'one_more_chance';

export function resolveFireStaffChoice<T extends BusinessHostSim>(
  prev: T,
  shopUid: string,
  staffId: string,
  choiceId: FireChoiceId
): {
  state: T;
  msg: string;
  tone: 'normal' | 'good' | 'bad';
  fired: boolean;
  effects: { label: string; positive: boolean }[];
} {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) {
    return { state: prev, msg: 'Business not found.', tone: 'normal', fired: false, effects: [] };
  }
  const biz = { ...shops[idx] } as OwnedBusinessItem & { staffRoster?: StaffMember[] };
  const roster = ensureStaffRoster(biz);
  const target = roster.find((s) => s.id === staffId) ?? roster[0];
  if (!target) {
    return { state: prev, msg: 'No staff member found.', tone: 'normal', fired: false, effects: [] };
  }

  let nextMoney = prev.money;
  let fired = true;
  let tone: 'normal' | 'good' | 'bad' = 'bad';
  let msg = '';
  const effects: { label: string; positive: boolean }[] = [];

  if (choiceId === 'business_is_business') {
    biz.communityRep = clamp((biz.communityRep ?? 60) - 5);
    msg =
      target.personality === 'quiet'
        ? `You fired ${target.name} with "business is business". ${target.name} walked out silently — watch your storeroom later.`
        : `You fired ${target.name} ("business is business"). ${target.pronoun === 'she' ? 'She cried' : 'He looked crushed'} and left quietly. Community Rep -5%.`;
    effects.push({ label: 'Community Rep -5%', positive: false });
  } else if (choiceId === 'accuse_stealing') {
    biz.communityRep = clamp((biz.communityRep ?? 60) - 15);
    biz.staffTrust = clamp((biz.staffTrust ?? 70) - 10);
    const snitch = Math.random() < 0.2;
    if (snitch) {
      nextMoney -= 2000;
      biz.reputation = clampRep((biz.reputation ?? 3) - 0.5);
      msg = `You accused ${target.name} of stealing! ${target.pronoun === 'she' ? 'She' : 'He'} CRASHED OUT, threw a bread crate, swore at you in front of customers, and tipped off Mama D & police (-R2,000, Community Rep -15%, Staff Trust -10%)!`;
      effects.push({ label: '-R2,000 Leak', positive: false });
    } else {
      msg = `You accused ${target.name} of stealing! ${target.pronoun === 'she' ? 'She' : 'He'} CRASHED OUT, threw a box, and yelled: "I'm telling everyone in the kasi you underpay us!" (Community Rep -15%, Staff Trust -10%)`;
    }
    effects.push({ label: 'Community Rep -15%', positive: false });
    effects.push({ label: 'Staff Trust -10%', positive: false });
  } else if (choiceId === 'severance_2000') {
    nextMoney -= 2000;
    tone = 'good';
    msg = `You paid ${target.name} R2,000 severance to go in peace. They calmed down, shook your hand, and left with zero drama.`;
    effects.push({ label: '-R2,000', positive: false });
    effects.push({ label: 'No Rep Loss', positive: true });
  } else {
    // one_more_chance
    fired = false;
    tone = 'normal';
    const updatedRoster = roster.map((s) =>
      s.id === target.id ? { ...s, trust: clamp(s.trust + 5), resentful: true } : s
    );
    biz.staffRoster = updatedRoster;
    biz.staffTrust = clamp((biz.staffTrust ?? 70) + 5);
    msg = `You backed down and gave ${target.name} one more chance. They stayed (Trust +5%), but they're resentful — watch the till!`;
    effects.push({ label: 'Staff Trust +5%', positive: true });
  }

  if (fired) {
    const remaining = roster.filter((s) => s.id !== target.id);
    biz.staffRoster = remaining;
    biz.staffCount = remaining.length;
    biz.staffWagePerPerson =
      remaining.length > 0
        ? Math.round(remaining.reduce((acc, s) => acc + s.wage, 0) / remaining.length)
        : 3500;
  }

  shops[idx] = biz;
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);

  return {
    state: {
      ...prev,
      money: nextMoney,
      ownedShops: shops,
      logs: [
        ...prev.logs,
        {
          id: `log_fire_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: 💼 ${msg}`,
          tone,
          effects,
        },
      ],
    },
    msg,
    tone,
    fired,
    effects,
  };
}

export function giveStaffWarning<T extends BusinessHostSim>(
  prev: T,
  shopUid: string,
  staffId: string
): { state: T; msg: string } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === shopUid);
  if (idx === -1) return { state: prev, msg: 'Business not found.' };
  const biz = { ...shops[idx] } as OwnedBusinessItem & { staffRoster?: StaffMember[] };
  const roster = ensureStaffRoster(biz);
  const target = roster.find((s) => s.id === staffId);
  if (!target) return { state: prev, msg: 'Staff not found.' };
  biz.staffRoster = roster.map((s) =>
    s.id === staffId ? { ...s, warnings: (s.warnings ?? 0) + 1, trust: clamp(s.trust - 5) } : s
  );
  shops[idx] = biz;
  const agePrefix = formatAgeLabel(prev.age, prev.months ?? 0);
  const msg = `You gave ${target.name} a formal written warning instead of firing them. (Trust -5%)`;
  return {
    state: {
      ...prev,
      ownedShops: shops,
      logs: [
        ...prev.logs,
        {
          id: `log_warn_${Date.now()}`,
          age: prev.age,
          months: prev.months ?? 0,
          text: `${agePrefix}: ⚠️ ${msg}`,
          tone: 'normal',
        },
      ],
    },
    msg,
  };
}

// ========================================================
// STAFF DAILY DRAMA + RIVALS (MAMA D) + SPIES + PG CHARM + FRESHSAVE CORPORATE WAR
// ========================================================
export function maybeTriggerBusinessWarEvent<T extends BusinessWarHostSim>(
  next: T
): PendingBusinessWarEvent | null {
  const operational = (next.ownedShops ?? [])
    .map(normalizeOwnedBusiness)
    .filter((b) => b.isBuilt !== false);
  if (operational.length === 0 || next.pendingBusinessWar) return null;

  if (typeof next.businessWarTurnsUntilNext !== 'number') {
    next.businessWarTurnsUntilNext = 2;
  }
  next.businessWarTurnsUntilNext -= 1;
  if (next.businessWarTurnsUntilNext > 0) return null;

  next.businessWarTurnsUntilNext = Math.random() < 0.5 ? 2 : 3;

  const shop = operational[Math.floor(Math.random() * operational.length)];
  const roster = ensureStaffRoster(shop);
  const pickStaff = roster.length > 0 ? roster[Math.floor(Math.random() * roster.length)] : null;

  // CEO / Corporate War unlocked at 3+ businesses
  if (operational.length >= 3 && Math.random() < 0.35) {
    const ev: PendingBusinessWarEvent = {
      id: `war_corp_${Date.now()}`,
      kind: 'corporate_war',
      badge: 'CORPORATE WAR · 3+ BUSINESSES',
      emoji: '🏛️',
      title: 'FreshSave Holdings Buyout Offer!',
      story: `Suit-wearing executives from giant retailer FreshSave Holdings marched into ${shop.customName}: "Take R200,000 for your shops, or we open a mega-store next door and drown you in lawyers."`,
      shopUid: shop.uid,
      shopName: shop.customName ?? shop.name,
      choices: [
        { id: 'sell_200k', label: 'Sell Shop For R200,000', sublabel: '+R200,000 cash · Lose this business', positive: true },
        { id: 'fight_court', label: 'Fight Them In Court', sublabel: '-R15,000 legal fees · 55% win R80,000 + Rep', danger: true, costCash: 15000 },
        { id: 'expose_social', label: 'Expose Them On Social Media', sublabel: 'Community Rep +25% · Viral kasi support', positive: true },
        { id: 'merge', label: 'Merge With FreshSave', sublabel: '+R60,000 cash + +0.8★ Rep · Keep shop', positive: true },
      ],
    };
    next.pendingBusinessWar = ev;
    return ev;
  }

  const roll = Math.random();
  if (roll < 0.3 && pickStaff) {
    const templates: PendingBusinessWarEvent[] = [
      {
        id: `war_sick_${Date.now()}`,
        kind: 'staff_event',
        badge: 'STAFF EVENT',
        emoji: '🤒',
        title: `${pickStaff.name} Called In Sick`,
        story: `${pickStaff.name} didn't show up at ${shop.customName} today and sent a WhatsApp saying they have flu.`,
        shopUid: shop.uid,
        shopName: shop.customName ?? shop.name,
        staffId: pickStaff.id,
        staffName: pickStaff.name,
        choices: [
          { id: 'believe', label: 'Believe Them', sublabel: 'Staff Trust +10% · Stock -5%', positive: true },
          { id: 'dock_pay', label: 'Dock Pay (-R500)', sublabel: '+R500 saved · Staff Trust -12%', danger: true },
          { id: 'visit', label: 'Visit Them With Soup', sublabel: '-R300 · Staff Trust +18%, Community Rep +5%', positive: true },
        ],
      },
      {
        id: `war_loan_${Date.now()}`,
        kind: 'staff_event',
        badge: 'STAFF EVENT',
        emoji: '🚕',
        title: `${pickStaff.name} Asks For Taxi Loan`,
        story: `${pickStaff.name} pulled you aside quietly: "Boss, please lend me R1,000 for taxi fare until payday."`,
        shopUid: shop.uid,
        shopName: shop.customName ?? shop.name,
        staffId: pickStaff.id,
        staffName: pickStaff.name,
        choices: [
          { id: 'give_loan', label: 'Give R1,000 Loan', sublabel: '-R1,000 · Staff Trust +20%', positive: true },
          { id: 'refuse_loan', label: 'Refuse Loan', sublabel: 'R0 · Staff Trust -15%', danger: true },
        ],
      },
      {
        id: `war_thief_catch_${Date.now()}`,
        kind: 'staff_event',
        badge: 'STAFF EVENT',
        emoji: '🦸',
        title: `${pickStaff.name} Caught A Shoplifter!`,
        story: `${pickStaff.name} grabbed a tsotsi sneaking out of ${shop.customName} with stolen meat and is hinting at a bonus.`,
        shopUid: shop.uid,
        shopName: shop.customName ?? shop.name,
        staffId: pickStaff.id,
        staffName: pickStaff.name,
        choices: [
          { id: 'give_bonus', label: 'Give R500 Bonus', sublabel: '-R500 · Staff Trust +18%, Security +8%', positive: true },
          { id: 'no_bonus', label: 'Say "That’s Your Job"', sublabel: 'R0 · Staff Trust -12%', danger: true },
        ],
      },
    ];
    const ev = templates[Math.floor(Math.random() * templates.length)];
    next.pendingBusinessWar = ev;
    return ev;
  }

  if (roll < 0.55) {
    const ev: PendingBusinessWarEvent = {
      id: `war_mamad_${Date.now()}`,
      kind: 'rival_mama_d',
      badge: 'RIVAL SHOP · MAMA D',
      emoji: '⚔️',
      title: 'Mama D Is Undercutting You!',
      story: `Rival owner Mama D across the road from ${shop.customName} slashed bread prices and started gossiping: "That shop sells expired bread!"`,
      shopUid: shop.uid,
      shopName: shop.customName ?? shop.name,
      choices: [
        { id: 'lower_prices', label: 'Lower Your Prices', sublabel: '-R1,800 promo · Keep regulars, Rep +0.2★' },
        { id: 'confront_mamad', label: 'Confront Mama D', sublabel: '50% chance she backs off / fight (-Health)', danger: true },
        { id: 'ignore', label: 'Ignore The Gossip', sublabel: 'Community Rep -10%, Stock stays full' },
        { id: 'sabotage', label: 'Sabotage Back (Risky)', sublabel: '50% Mama D loses customers / 50% police fine R4,000', danger: true },
      ],
    };
    next.pendingBusinessWar = ev;
    return ev;
  }

  if (roll < 0.8) {
    const ev: PendingBusinessWarEvent = {
      id: `war_spy_${Date.now()}`,
      kind: 'spy_applicant',
      badge: 'SUSPICIOUS APPLICANT · SPY?',
      emoji: '🕵️',
      title: 'Too-Perfect Job Applicant!',
      story: `A sharp, clean stranger wants to work at ${shop.customName} for cheap. They keep asking weird questions about your suppliers and your safe code.`,
      shopUid: shop.uid,
      shopName: shop.customName ?? shop.name,
      choices: [
        { id: 'hire_spy', label: 'Hire Them Anyway', sublabel: 'Spy risk! Could leak secrets & lose R10,000 later', danger: true },
        { id: 'investigate', label: 'Investigate (-R1,000)', sublabel: 'Background check reveals if they work for Mama D', costCash: 1000, positive: true },
        { id: 'reject', label: 'Reject Them', sublabel: 'Safe · No leak, lose a possible worker' },
        { id: 'fake_info', label: 'Feed Them FAKE Info', sublabel: 'High risk/reward · Trap Mama D into wrong stock order!', positive: true },
      ],
    };
    next.pendingBusinessWar = ev;
    return ev;
  }

  // PG Charm / Business Dinner Meeting (Mr. Khumalo supplier contract)
  const charmingName = pickStaff?.name ?? 'your top rep';
  const ev: PendingBusinessWarEvent = {
    id: `war_charm_${Date.now()}`,
    kind: 'charm_meeting',
    badge: 'SUPPLIER CONTRACT · PG',
    emoji: '🍷',
    title: 'Mr. Khumalo’s Supplier Deal',
    story: `Rival manager Mr. Khumalo holds a golden wholesale contract that could cut ${shop.customName}'s costs by 20%. How do you approach him?`,
    shopUid: shop.uid,
    shopName: shop.customName ?? shop.name,
    staffName: charmingName,
    fadeToBlack: true,
    choices: [
      { id: 'charm_dinner', label: `Charm / Dinner Meeting (PG)`, sublabel: `Send ${charmingName} to dine & charm · Fade to black result`, positive: true },
      { id: 'negotiate_normal', label: 'Negotiate Normally', sublabel: 'Safe · 50% small discount, no scandal' },
      { id: 'bribe_2k', label: 'Bribe Mr. Khumalo (-R2,000)', sublabel: 'Fast contract · Risk supplier scandal', costCash: 2000, danger: true },
    ],
  };
  next.pendingBusinessWar = ev;
  return ev;
}

export function resolveBusinessWarChoice<T extends BusinessWarHostSim>(
  prev: T,
  ev: PendingBusinessWarEvent,
  choiceId: string
): { state: T; msg: string; tone: 'normal' | 'good' | 'bad' | 'milestone'; nextPending?: PendingBusinessWarEvent | null } {
  const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
  const idx = shops.findIndex((s) => s.uid === ev.shopUid);
  const next: T = {
    ...prev,
    stats: { ...prev.stats },
    ownedShops: shops,
    logs: [...prev.logs],
    pendingBusinessWar: null,
  };
  if (idx === -1) return { state: next, msg: 'Business not found.', tone: 'normal' };

  const biz = { ...shops[idx] } as OwnedBusinessItem & { staffRoster?: StaffMember[] };
  let msg = '';
  let tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal';
  let nextPending: PendingBusinessWarEvent | null = null;
  let removed = false;

  if (ev.kind === 'staff_event') {
    if (choiceId === 'believe') {
      biz.staffTrust = clamp((biz.staffTrust ?? 70) + 10);
      biz.stock = clamp((biz.stock ?? 50) - 5);
      msg = `You trusted ${ev.staffName} to rest up. Team morale rose (+10% Staff Trust).`;
      tone = 'good';
    } else if (choiceId === 'dock_pay') {
      next.money += 500;
      biz.staffTrust = clamp((biz.staffTrust ?? 70) - 12);
      msg = `You docked R500 from ${ev.staffName}'s pay. Saved cash, hurt Trust (-12%).`;
      tone = 'bad';
    } else if (choiceId === 'visit') {
      next.money -= 300;
      biz.staffTrust = clamp((biz.staffTrust ?? 70) + 18);
      biz.communityRep = clamp((biz.communityRep ?? 60) + 5);
      msg = `You visited ${ev.staffName} with hot soup (-R300). Huge loyalty boost (+18% Trust)!`;
      tone = 'milestone';
    } else if (choiceId === 'give_loan') {
      next.money -= 1000;
      biz.staffTrust = clamp((biz.staffTrust ?? 70) + 20);
      msg = `You lent ${ev.staffName} R1,000 for taxi fare. They promised loyalty (+20% Staff Trust).`;
      tone = 'good';
    } else if (choiceId === 'refuse_loan') {
      biz.staffTrust = clamp((biz.staffTrust ?? 70) - 15);
      msg = `You refused ${ev.staffName}'s loan request. Atmosphere turned cold (-15% Trust).`;
      tone = 'bad';
    } else if (choiceId === 'give_bonus') {
      next.money -= 500;
      biz.staffTrust = clamp((biz.staffTrust ?? 70) + 18);
      biz.securityLevel = clamp((biz.securityLevel ?? 30) + 8);
      msg = `You rewarded ${ev.staffName} with a R500 bonus for stopping the shoplifter! (+18% Trust, +8% Security)`;
      tone = 'milestone';
    } else {
      biz.staffTrust = clamp((biz.staffTrust ?? 70) - 12);
      msg = `You told ${ev.staffName} "that's your job". They rolled their eyes (-12% Trust).`;
      tone = 'bad';
    }
  } else if (ev.kind === 'rival_mama_d') {
    if (choiceId === 'lower_prices') {
      next.money -= 1800;
      biz.priceTier = 'Cheap';
      biz.reputation = clampRep((biz.reputation ?? 3) + 0.2);
      msg = `You slashed prices (-R1,800 promo) to fight Mama D. Customers rushed back!`;
      tone = 'good';
    } else if (choiceId === 'confront_mamad') {
      if (Math.random() < 0.5) {
        biz.communityRep = clamp((biz.communityRep ?? 60) + 12);
        msg = `You confronted Mama D across the road — she backed down in front of the crowd!`;
        tone = 'milestone';
      } else {
        next.stats.health = clamp(next.stats.health - 8);
        msg = `Your argument with Mama D turned messy — her nephew shoved you (-8 Health).`;
        tone = 'bad';
      }
    } else if (choiceId === 'ignore') {
      biz.communityRep = clamp((biz.communityRep ?? 60) - 10);
      msg = `You ignored Mama D's gossip. Some regulars drifted over to her shop (-10% Community Rep).`;
      tone = 'bad';
    } else {
      if (Math.random() < 0.5) {
        biz.communityRep = clamp((biz.communityRep ?? 60) + 10);
        next.money += 3500;
        msg = `Your counter-move hit Mama D's trade hard — +R3,500 extra customers came to ${biz.customName}!`;
        tone = 'milestone';
      } else {
        next.money -= 4000;
        msg = `Your sabotage against Mama D backfired! SAPS slapped you with a R4,000 fine.`;
        tone = 'bad';
      }
    }
  } else if (ev.kind === 'spy_applicant') {
    if (choiceId === 'hire_spy') {
      next.money -= 10000;
      biz.securityLevel = clamp((biz.securityLevel ?? 30) - 15);
      msg = `DISASTER! They WERE a spy sent by Mama D — stole your supplier list & safe code (-R10,000, Security -15%)!`;
      tone = 'bad';
    } else if (choiceId === 'investigate') {
      next.money -= 1000;
      if (Math.random() < 0.5) {
        biz.securityLevel = clamp((biz.securityLevel ?? 30) + 15);
        msg = `Background check paid off (-R1,000)! She was working directly for Mama D! Kicked her out (+15% Security).`;
        tone = 'milestone';
      } else {
        msg = `Check (-R1,000) came back inconclusive, so you told them to try next month.`;
        tone = 'normal';
      }
    } else if (choiceId === 'reject') {
      msg = `You turned down the suspicious applicant. Safe move.`;
      tone = 'normal';
    } else {
      if (Math.random() < 0.6) {
        next.money += 4500;
        biz.communityRep = clamp((biz.communityRep ?? 60) + 12);
        msg = `GENIUS! You fed the spy FAKE info — Mama D ordered the wrong stock and lost customers (+R4,500 swing)!`;
        tone = 'milestone';
      } else {
        biz.communityRep = clamp((biz.communityRep ?? 60) - 10);
        msg = `The spy realized you fed them fake info and blasted your name across the kasi (-10% Community Rep).`;
        tone = 'bad';
      }
    }
  } else if (ev.kind === 'charm_meeting') {
    if (choiceId === 'charm_dinner') {
      const r = Math.random();
      if (r < 0.5) {
        next.supplierDiscountTurns = (next.supplierDiscountTurns ?? 0) + 3;
        next.money += 3500;
        msg = `[Fade to black → Next morning] The PG dinner meeting worked! ${ev.staffName} secured Mr. Khumalo's supplier list (-20% stock costs for 3 turns, +R3,500)!`;
        tone = 'milestone';
      } else if (r < 0.8) {
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) - 20);
        msg = `[Fade to black → Next morning] Mr. Khumalo saw right through the charm play and reported it to his boss. Supplier Trust -20%.`;
        tone = 'bad';
      } else {
        msg = `[Fade to black → Next morning] Mr. Khumalo secretly recorded the dinner meeting and is demanding R5,000 blackmail!`;
        tone = 'bad';
        nextPending = {
          id: `war_blackmail_${Date.now()}`,
          kind: 'blackmail',
          badge: 'BLACKMAIL',
          emoji: '📵',
          title: 'Mr. Khumalo Is Blackmailing You!',
          story: `He sent a voice clip from the dinner meeting and demands R5,000 to stay quiet.`,
          shopUid: ev.shopUid,
          shopName: ev.shopName,
          choices: [
            { id: 'pay_blackmail', label: 'Pay R5,000 Quietly', sublabel: '-R5,000 · Story buried', costCash: 5000, danger: true },
            { id: 'refuse_blackmail', label: 'Refuse To Pay', sublabel: 'Community Rep -18%, Rep -0.6★', danger: true },
          ],
        };
      }
    } else if (choiceId === 'negotiate_normal') {
      if (Math.random() < 0.5) {
        next.supplierDiscountTurns = (next.supplierDiscountTurns ?? 0) + 1;
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) + 10);
        msg = `Clean professional negotiation! Mr. Khumalo respected you and knocked down your next supplier order (+10% Supplier Trust).`;
        tone = 'good';
      } else {
        msg = `Mr. Khumalo smiled politely and kept prices standard. At least your reputation is spotless.`;
        tone = 'normal';
      }
    } else {
      next.money -= 2000;
      if (Math.random() < 0.65) {
        next.supplierDiscountTurns = (next.supplierDiscountTurns ?? 0) + 2;
        msg = `You slipped Mr. Khumalo R2,000 under the table — supplier costs dropped for 2 turns!`;
        tone = 'good';
      } else {
        biz.supplierTrust = clamp((biz.supplierTrust ?? 70) - 20);
        msg = `Mr. Khumalo kept the bribe warning? No — he rejected it loudly and flagged your account (-20% Supplier Trust)!`;
        tone = 'bad';
      }
    }
  } else if (ev.kind === 'blackmail') {
    if (choiceId === 'pay_blackmail') {
      next.money -= 5000;
      msg = `You paid Mr. Khumalo R5,000 to delete the dinner recording. Expensive lesson.`;
      tone = 'bad';
    } else {
      biz.communityRep = clamp((biz.communityRep ?? 60) - 18);
      biz.reputation = clampRep((biz.reputation ?? 3) - 0.6);
      msg = `You refused the blackmail! Gossip leaked across town (Community Rep -18%, Rep -0.6★).`;
      tone = 'bad';
    }
  } else if (ev.kind === 'corporate_war') {
    if (choiceId === 'sell_200k') {
      next.money += 200000;
      removed = true;
      msg = `You sold ${biz.customName} to FreshSave Holdings for R200,000 cash! Huge payday!`;
      tone = 'milestone';
    } else if (choiceId === 'fight_court') {
      next.money -= 15000;
      if (Math.random() < 0.55) {
        next.money += 80000;
        biz.reputation = clampRep((biz.reputation ?? 3) + 0.8);
        msg = `VICTORY! You beat FreshSave Holdings in court (-R15k fees, +R80,000 damages & +0.8★ Rep)!`;
        tone = 'milestone';
      } else {
        msg = `FreshSave's army of lawyers dragged you out (-R15,000 fees). The war continues.`;
        tone = 'bad';
      }
    } else if (choiceId === 'expose_social') {
      biz.communityRep = clamp((biz.communityRep ?? 60) + 25);
      biz.reputation = clampRep((biz.reputation ?? 3) + 0.6);
      msg = `You exposed FreshSave Holdings trying to crush kasi shops! Your video went viral (+25% Community Rep)!`;
      tone = 'milestone';
    } else {
      next.money += 60000;
      biz.reputation = clampRep((biz.reputation ?? 3) + 0.8);
      msg = `You struck a strategic merger with FreshSave Holdings (+R60,000 signing bonus & +0.8★ Rep)!`;
      tone = 'milestone';
    }
  }

  if (removed) {
    next.ownedShops = shops.filter((_, i) => i !== idx);
  } else {
    shops[idx] = biz;
    next.ownedShops = shops;
  }
  next.pendingBusinessWar = nextPending;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_war_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${ev.emoji} ${msg}`,
    tone,
  });

  return { state: next, msg, tone, nextPending };
}
