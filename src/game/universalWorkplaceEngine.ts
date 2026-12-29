/**
 * Universal Workplace Hub Engine
 *
 * Ensures EVERY employed character (Shoprite cashier, teacher, nurse, police,
 * miner, footballer, actor, office, farm, restaurant, government, etc.) has:
 * - A persistent Boss with Mood, Personality, and Relation %
 * - 3–6 named Workmates with traits, mood, relation %, Work Friend (80+) /
 *   Work Enemy (<20) / Rival status
 * - Person-driven incident popups (~60% after workplace actions) with
 *   relation change chips (e.g. "Thandi +12 ❤️", "Sipho -15 😡 Rival")
 * - Multi-stage HR Desk case chains: complaint -> meeting -> outcome
 * - Union membership matched to SA job sector
 * - Overtime & unpaid sick-day tracking for the Payslip tab
 *
 * Preserves existing saves (e.g. Bokang at Auckland Park Sets keeping Mr. Kruger,
 * 100% performance, and R5,367 salary) by only filling missing people/metadata.
 */

import type { Gender, RaceBackground, SimState } from './mylife';

export type BossPersonality = 'Strict' | 'Kind' | 'Corrupt' | 'Biased' | 'Fair';
export type WorkmateTrait =
  | 'Kind'
  | 'Jealous'
  | 'Ambitious'
  | 'Lazy'
  | 'Loyal'
  | 'Gossipy'
  | 'Funny'
  | 'Shy';

export type WorkplaceMood = 'Happy' | 'Calm' | 'Neutral' | 'Stressed' | 'Angry';

export interface EnrichedCoworker {
  id: string;
  name: string;
  role: string;
  race: RaceBackground;
  gender: Gender;
  personality: string;
  traits: WorkmateTrait[];
  mood: WorkplaceMood;
  relation: number;
  isRival?: boolean;
  isWorkFriend?: boolean;
  isWorkEnemy?: boolean;
  lastIncidentTurn?: number;
  addedToContacts?: boolean;
}

export interface HRCaseChain {
  id: string;
  kind: 'report_person' | 'dispute' | 'harassment' | 'injury' | 'transfer';
  subject: string;
  targetName?: string;
  stage: 'complaint' | 'meeting' | 'outcome';
  outcomeText?: string;
  outcomeType?: 'warning_other' | 'compensation' | 'transfer_approved' | 'dismissed_warning' | 'fired' | 'rejected';
  compensationZar?: number;
  openedAge: number;
}

export interface UnionState {
  joined: boolean;
  unionName: string;
  monthlyDues: number;
  stewardName: string;
  supportLevel: number; // 0-100
  lastWageDemandAge?: number;
}

export interface WorkplaceMetaState {
  jobKey: string; // tracks workplace + title base to detect job changes vs promotions
  companyName: string;
  bossPersonality: BossPersonality;
  bossRelation: number;
  overtimeHoursThisPeriod: number;
  overtimePayThisPeriod: number;
  unpaidSickDaysThisPeriod: number;
  sickDeductionThisPeriod: number;
  sickDaysTakenThisYear: number;
  actionCount: number;
  nickname?: string | null;
  hrCases: HRCaseChain[];
  union: UnionState;
  actionCooldowns?: Record<string, number>;
  promoPendingNextYear?: boolean;
}

export interface RelChangeChip {
  name: string;
  delta: number;
  emoji: string;
  tag?: 'Work Friend' | 'Rival' | 'Enemy' | 'Boss';
}

export interface WorkplaceIncident {
  title: string;
  message: string;
  chips: RelChangeChip[];
  bossMoodChanged?: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
}

const FIRST_NAMES_F = [
  'Thandi', 'Nomsa', 'Lerato', 'Ayanda', 'Zanele', 'Naledi', 'Priya', 'Smita',
  'Annelize', 'Kgomotso', 'Mbali', 'Busi', 'Refilwe', 'Palesa', 'Dineo', 'Megan',
];
const FIRST_NAMES_M = [
  'Sipho', 'Kabelo', 'Bongani', 'Tshepo', 'Mpho', 'Jaco', 'Riaan', 'Rajesh',
  'Lunga', 'Sello', 'Nkosi', 'Thabiso', 'Kagiso', 'Derrick', 'Faisal', 'Sizwe',
];
const SURNAMES = [
  'Mokoena', 'Dlamini', 'Naidoo', 'Kruger', 'Khumalo', 'Ndlovu', 'Botha', 'Zulu',
  'Molefe', 'Patel', 'Van Wyk', 'Mkhize', 'Nkosi', 'Mahlangu', 'Sithole', 'Pretorius',
];
const RACES: RaceBackground[] = ['Black', 'Coloured', 'Indian', 'White'];

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

function makeRng(seed: string): () => number {
  let s = hashSeed(seed) || 1337;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

export function getBaseJobKey(workplace: string, title: string): string {
  const cleanTitle = title.replace(/^(Senior|Lead|Chief|Head|Junior)\s+/i, '').trim().toLowerCase();
  const cleanPlace = (workplace || 'workplace').trim().toLowerCase();
  return `${cleanPlace}::${cleanTitle}`;
}

export function getSectorCompanyRoles(sector: string, title: string, workplace: string): {
  roles: string[];
  unionName: string;
  defaultDues: number;
} {
  const blob = `${sector} ${title} ${workplace}`.toLowerCase();
  if (/shoprite|checkers|pick n pay|retail|cashier|store|woolworths|spar/.test(blob)) {
    return {
      roles: ['Till Operator', 'Floor Supervisor', 'Stock Clerk', 'Receiving Clerk', 'Deli Assistant', 'Bakery Lead'],
      unionName: 'SACCAWU (Retail & Catering Union)',
      defaultDues: 95,
    };
  }
  if (/teacher|school|lecturer|education|principal|varsity|tutor/.test(blob)) {
    return {
      roles: ['Grade Teacher', 'HOD Maths', 'Sports Coach', 'School Admin', 'Deputy Head', 'Relief Teacher'],
      unionName: 'SADTU (SA Democratic Teachers Union)',
      defaultDues: 135,
    };
  }
  if (/nurse|doctor|hospital|clinic|health|paramedic|pharmac/.test(blob)) {
    return {
      roles: ['Senior Nurse', 'Ward Clerk', 'Nursing Assistant', 'Theatre Tech', 'Lab Analyst', 'Clinic Sister'],
      unionName: 'NEHAWU (Health & Allied Workers)',
      defaultDues: 140,
    };
  }
  if (/police|saps|officer|detective|security|soldier|sandf/.test(blob)) {
    return {
      roles: ['Constable', 'Sergeant', 'Charge Office Clerk', 'Patrol Partner', 'Detective', 'Shift Captain'],
      unionName: 'POPCRU (Police & Prisons Union)',
      defaultDues: 145,
    };
  }
  if (/miner|mine|shaft|engineer|construction|artisan|mechanic|electrician/.test(blob)) {
    return {
      roles: ['Rock Drill Operator', 'Shift Boss', 'Safety Rep', 'Artisan Helper', 'Winch Driver', 'Survey Tech'],
      unionName: 'NUM (National Union of Mineworkers)',
      defaultDues: 130,
    };
  }
  if (/actor|tv|film|auckland|studio|extra|writer|producer|music|dj|entertainment|media/.test(blob)) {
    return {
      roles: ['Co-Star', 'Set Runner', 'Sound Technician', 'Script Assistant', 'Makeup Artist', 'Casting Coord'],
      unionName: 'SAG-Mzansi (Performers Guild)',
      defaultDues: 110,
    };
  }
  if (/football|soccer|psl|athlete|coach|sport/.test(blob)) {
    return {
      roles: ['Team Captain', 'Backup Striker', 'Winger', 'Goalkeeper', 'Team Physio', 'Kit Manager'],
      unionName: 'SAFPU (SA Football Players Union)',
      defaultDues: 150,
    };
  }
  if (/farm|agri|ranch|harvest/.test(blob)) {
    return {
      roles: ['Farm Foreman', 'Tractor Driver', 'Irrigation Hand', 'Livestock Keeper', 'Packhouse Lead', 'Field Worker'],
      unionName: 'FAWU (Food & Allied Workers)',
      defaultDues: 90,
    };
  }
  if (/restaurant|chef|waiter|barista|hotel|catering|kitchen|hospitality/.test(blob)) {
    return {
      roles: ['Line Cook', 'Head Waiter', 'Barista', 'Sous Chef', 'Host', 'Runner'],
      unionName: 'SACCAWU (Hospitality Wing)',
      defaultDues: 95,
    };
  }
  if (/gov|municipality|department|public|clerk|minister|mayor|council/.test(blob)) {
    return {
      roles: ['Admin Officer', 'Records Clerk', 'Deputy Director', 'Field Inspector', 'Receptionist', 'Finance Officer'],
      unionName: 'PSA (Public Servants Association)',
      defaultDues: 125,
    };
  }
  return {
    roles: ['Team Associate', 'Senior Analyst', 'Project Coord', 'Operations Officer', 'Office Admin', 'Tech Specialist'],
    unionName: 'COSATU Affiliated Union',
    defaultDues: 120,
  };
}

function generateCoworkersForJob(
  sim: SimState,
  count: number,
  seedSuffix: string
): EnrichedCoworker[] {
  if (!sim.job) return [];
  const rng = makeRng(`${sim.id}_${sim.job.workplace}_${sim.job.title}_${seedSuffix}`);
  const cfg = getSectorCompanyRoles(sim.job.sector ?? '', sim.job.title, sim.job.workplace);
  const usedNames = new Set<string>();
  const traitPool: WorkmateTrait[] = [
    'Kind', 'Jealous', 'Ambitious', 'Lazy', 'Loyal', 'Gossipy', 'Funny', 'Shy',
  ];
  const moods: WorkplaceMood[] = ['Happy', 'Calm', 'Neutral', 'Stressed'];

  const list: EnrichedCoworker[] = [];
  for (let i = 0; i < count; i++) {
    const isFemale = rng() < 0.5;
    let first = isFemale ? pick(FIRST_NAMES_F, rng) : pick(FIRST_NAMES_M, rng);
    let surname = pick(SURNAMES, rng);
    let full = `${first} ${surname}`;
    let guard = 0;
    while (usedNames.has(full) && guard < 10) {
      first = isFemale ? pick(FIRST_NAMES_F, rng) : pick(FIRST_NAMES_M, rng);
      surname = pick(SURNAMES, rng);
      full = `${first} ${surname}`;
      guard++;
    }
    usedNames.add(full);

    // Pick 2 distinct non-contradicting traits
    const t1 = pick(traitPool, rng);
    let t2 = pick(traitPool, rng);
    if (t2 === t1 || (t1 === 'Kind' && t2 === 'Jealous')) {
      t2 = t1 === 'Kind' ? 'Loyal' : 'Ambitious';
    }
    const baseRel = clamp(42 + Math.floor(rng() * 32));
    list.push({
      id: `cw_${hashSeed(full + i).toString(36)}`,
      name: full,
      role: cfg.roles[i % cfg.roles.length],
      race: pick(RACES, rng),
      gender: isFemale ? 'Female' : 'Male',
      personality: `${t1}, ${t2}`,
      traits: [t1, t2],
      mood: pick(moods, rng),
      relation: baseRel,
      isRival: t1 === 'Ambitious' || (i === 1 && rng() < 0.65),
      isWorkFriend: baseRel >= 80,
      isWorkEnemy: baseRel < 20,
    });
  }
  return list;
}

function generateBossName(seed: string): string {
  const rng = makeRng(seed);
  const title = rng() < 0.45 ? 'Mrs.' : 'Mr.';
  return `${title} ${pick(SURNAMES, rng)}`;
}

/**
 * Ensures any employed SimState (including legacy saves like Bokang at Auckland Park Sets
 * with Mr. Kruger, 100% performance, and R5,367 salary) has full Boss metadata,
 * 3-6 enriched Workmates with traits/mood/relation, HR cases array, and Union state.
 * Never overwrites existing bossName, salary, or workPerformance.
 */
export function ensureWorkplacePeople(sim: SimState): {
  changed: boolean;
  bossName: string;
  bossMood: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  coworkers: EnrichedCoworker[];
  meta: WorkplaceMetaState;
} {
  if (!sim.job) {
    const emptyCfg = getSectorCompanyRoles('', '', '');
    return {
      changed: false,
      bossName: 'Manager',
      bossMood: 'Happy',
      coworkers: [],
      meta: {
        jobKey: '',
        companyName: '',
        bossPersonality: 'Fair',
        bossRelation: 55,
        overtimeHoursThisPeriod: 0,
        overtimePayThisPeriod: 0,
        unpaidSickDaysThisPeriod: 0,
        sickDeductionThisPeriod: 0,
        sickDaysTakenThisYear: 0,
        actionCount: 0,
        hrCases: [],
        union: {
          joined: false,
          unionName: emptyCfg.unionName,
          monthlyDues: emptyCfg.defaultDues,
          stewardName: 'Thabo Nkosi',
          supportLevel: 50,
        },
      },
    };
  }

  let changed = false;
  const company = sim.job.workplace || sim.job.sector || 'South African Employer';
  const currentKey = getBaseJobKey(company, sim.job.title);
  const existingMeta = sim.workplaceMeta;
  const companyChanged = Boolean(
    existingMeta?.companyName && existingMeta.companyName.toLowerCase() !== company.toLowerCase()
  );
  const jobChanged = Boolean(existingMeta?.jobKey && existingMeta.jobKey !== currentKey && companyChanged);

  const rng = makeRng(`${sim.id}_${company}_${sim.job.title}`);
  const cfg = getSectorCompanyRoles(sim.job.sector ?? '', sim.job.title, company);

  // Keep existing bossName on legacy saves (e.g. Mr. Kruger at Auckland Park Sets)
  let bossName = sim.bossName;
  if (!bossName || jobChanged) {
    bossName = generateBossName(`${sim.id}_${company}_boss_${sim.age}`);
    changed = true;
  }
  const bossMood = sim.bossMood ?? 'Happy';

  const personalities: BossPersonality[] = ['Strict', 'Kind', 'Corrupt', 'Biased', 'Fair'];
  const meta: WorkplaceMetaState = existingMeta && !jobChanged
    ? {
        ...existingMeta,
        jobKey: currentKey,
        companyName: company,
        hrCases: Array.isArray(existingMeta.hrCases) ? [...existingMeta.hrCases] : [],
        union: existingMeta.union ?? {
          joined: false,
          unionName: cfg.unionName,
          monthlyDues: cfg.defaultDues,
          stewardName: `${pick(FIRST_NAMES_M, rng)} ${pick(SURNAMES, rng)}`,
          supportLevel: 55,
        },
      }
    : {
        jobKey: currentKey,
        companyName: company,
        bossPersonality: pick(personalities, rng),
        bossRelation: clamp(50 + Math.floor(rng() * 18)),
        overtimeHoursThisPeriod: 0,
        overtimePayThisPeriod: 0,
        unpaidSickDaysThisPeriod: 0,
        sickDeductionThisPeriod: 0,
        sickDaysTakenThisYear: 0,
        actionCount: 0,
        nickname: null,
        hrCases: [],
        union: {
          joined: false,
          unionName: cfg.unionName,
          monthlyDues: cfg.defaultDues,
          stewardName: `${pick(FIRST_NAMES_M, rng)} ${pick(SURNAMES, rng)}`,
          supportLevel: 55,
        },
      };
  if (!existingMeta || jobChanged) changed = true;

  // Preserve & enrich existing coworkers, or generate 4–5 if missing/empty
  let coworkers: EnrichedCoworker[];
  if (!jobChanged && Array.isArray(sim.coworkers) && sim.coworkers.length >= 3) {
    coworkers = sim.coworkers.map((cw, idx) => {
      const enriched = cw as Partial<EnrichedCoworker>;
      const traits =
        Array.isArray(enriched.traits) && enriched.traits.length > 0
          ? enriched.traits
          : deriveTraitsFromText(cw.personality, idx);
      const mood: WorkplaceMood = enriched.mood ?? (cw.relation >= 70 ? 'Happy' : cw.relation < 30 ? 'Angry' : 'Neutral');
      return {
        id: enriched.id ?? `cw_legacy_${idx}_${cw.name.replace(/\s+/g, '_')}`,
        name: cw.name,
        role: cw.role,
        race: cw.race,
        gender: cw.gender,
        personality: cw.personality || traits.join(', '),
        traits,
        mood,
        relation: cw.relation,
        isRival: enriched.isRival ?? traits.includes('Ambitious'),
        isWorkFriend: cw.relation >= 80,
        isWorkEnemy: cw.relation < 20,
        lastIncidentTurn: enriched.lastIncidentTurn,
        addedToContacts: enriched.addedToContacts,
      };
    });
  } else {
    const desired = 3 + Math.floor(rng() * 4); // 3-6 workmates
    coworkers = generateCoworkersForJob(sim, desired, jobChanged ? `new_${sim.age}` : 'init');
    changed = true;
  }

  return { changed, bossName, bossMood, coworkers, meta };
}

function deriveTraitsFromText(personality: string, idx: number): WorkmateTrait[] {
  const low = (personality || '').toLowerCase();
  const out: WorkmateTrait[] = [];
  if (low.includes('kind') || low.includes('warm') || low.includes('help')) out.push('Kind');
  if (low.includes('jealous') || low.includes('bitter') || low.includes('envy')) out.push('Jealous');
  if (low.includes('ambit') || low.includes('driven') || low.includes('rival')) out.push('Ambitious');
  if (low.includes('lazy') || low.includes('chill')) out.push('Lazy');
  if (low.includes('loyal') || low.includes('trust')) out.push('Loyal');
  if (low.includes('gossip') || low.includes('loud')) out.push('Gossipy');
  if (low.includes('funny') || low.includes('jok')) out.push('Funny');
  if (out.length === 0) {
    const defaults: WorkmateTrait[][] = [
      ['Kind', 'Loyal'],
      ['Ambitious', 'Jealous'],
      ['Funny', 'Gossipy'],
      ['Lazy', 'Shy'],
    ];
    return defaults[idx % defaults.length];
  }
  return out.slice(0, 2);
}

/**
 * Generates a named, personality-driven workplace incident (~60% chance, max 1 per action,
 * respecting same-person cooldown). Modifies coworker relations & boss mood in place.
 */
export function maybeTriggerWorkplaceIncident(
  action: 'work_harder' | 'suck_up' | 'ask_raise' | 'ask_promo' | 'sick_leave' | 'annual_leave',
  outcome: 'approved' | 'denied' | 'neutral',
  bossName: string,
  meta: WorkplaceMetaState,
  coworkers: EnrichedCoworker[],
  rng: () => number = Math.random
): WorkplaceIncident | null {
  if (coworkers.length === 0) return null;
  // ~65% chance on work_harder / suck_up / raise / promo / sick_leave so 3+ of 5 trigger!
  const chance =
    action === 'work_harder'
      ? 0.72
      : action === 'suck_up'
      ? 0.68
      : action === 'ask_raise' || action === 'ask_promo'
      ? 0.65
      : action === 'sick_leave'
      ? 0.65
      : 0.45;

  if (rng() > chance) return null;

  const turn = meta.actionCount;
  // Respect cooldown for same person where possible
  const ready = coworkers.filter((c) => c.lastIncidentTurn == null || turn - c.lastIncidentTurn >= 2);
  const pool = ready.length > 0 ? ready : coworkers;

  const pickByTrait = (traits: WorkmateTrait[], excludeId?: string) =>
    pool.find((c) => c.id !== excludeId && c.traits.some((t) => traits.includes(t))) ??
    pool.find((c) => c.id !== excludeId) ??
    coworkers[0];

  const chips: RelChangeChip[] = [];

  if (action === 'work_harder') {
    const supporter = pickByTrait(['Kind', 'Loyal', 'Funny']);
    const hater = pickByTrait(['Jealous', 'Ambitious', 'Lazy'], supporter.id);
    const sFirst = supporter.name.split(' ')[0];
    const hFirst = hater.name.split(' ')[0];

    supporter.relation = clamp(supporter.relation + 12);
    supporter.isWorkFriend = supporter.relation >= 80;
    supporter.lastIncidentTurn = turn;
    chips.push({
      name: sFirst,
      delta: 12,
      emoji: '❤️',
      tag: supporter.isWorkFriend ? 'Work Friend' : undefined,
    });

    if (hater.id !== supporter.id) {
      hater.relation = clamp(hater.relation - 15);
      hater.isRival = true;
      hater.isWorkEnemy = hater.relation < 20;
      hater.mood = 'Angry';
      hater.lastIncidentTurn = turn;
      chips.push({
        name: hFirst,
        delta: -15,
        emoji: '😡',
        tag: hater.isWorkEnemy ? 'Enemy' : 'Rival',
      });
      return {
        title: 'People Noticed Your Hustle',
        message: `You stayed late finishing extra work. ${sFirst} noticed and respects your grind (+12 Rel). ${hFirst} thinks you're showing off to ${bossName} — jealous (-15 Rel, now Rival).`,
        chips,
      };
    }

    return {
      title: `${sFirst} Appreciated You`,
      message: `${sFirst} pulled you aside after your shift: "Respect for carrying the team today!" (+12 Rel).`,
      chips,
    };
  }

  if (action === 'suck_up') {
    const targets = pool.slice(0, 2);
    for (const t of targets) {
      t.relation = clamp(t.relation - 8);
      t.isWorkEnemy = t.relation < 20;
      t.lastIncidentTurn = turn;
      chips.push({
        name: t.name.split(' ')[0],
        delta: -8,
        emoji: '🙄',
        tag: t.isWorkEnemy ? 'Enemy' : undefined,
      });
    }
    if (outcome === 'approved') {
      meta.bossRelation = clamp(meta.bossRelation + 10);
      chips.unshift({ name: bossName, delta: 10, emoji: '😊', tag: 'Boss' });
    }
    meta.nickname = 'Brown-noser';
    const names = targets.map((t) => t.name.split(' ')[0]).join(' & ');
    return {
      title: 'Office Gossip Spread',
      message: `${names} saw you buttering up ${bossName}. In the breakroom they started calling you "Brown-noser" (-8 Rel each).`,
      chips,
    };
  }

  if (action === 'ask_raise' && outcome === 'approved') {
    const rival = pickByTrait(['Jealous', 'Ambitious', 'Gossipy']);
    const rFirst = rival.name.split(' ')[0];
    rival.relation = clamp(rival.relation - 14);
    rival.isRival = true;
    rival.lastIncidentTurn = turn;
    chips.push({ name: rFirst, delta: -14, emoji: '😤', tag: 'Rival' });
    return {
      title: 'Word Leaked About Your Raise',
      message: `${rFirst}, who earns less than you, confronted you near the kettle: "Must be nice being ${bossName}'s favourite!" (-14 Rel).`,
      chips,
    };
  }

  if (action === 'ask_promo' && outcome === 'denied') {
    const rival = pickByTrait(['Ambitious', 'Jealous']);
    const rFirst = rival.name.split(' ')[0];
    rival.relation = clamp(rival.relation - 10);
    rival.isRival = true;
    rival.lastIncidentTurn = turn;
    chips.push({ name: rFirst, delta: -10, emoji: '😏', tag: 'Rival' });
    return {
      title: 'Rival Mocked You',
      message: `${rFirst} smirked when you walked out of ${bossName}'s office: "Keep trying, maybe next decade!" (-10 Rel).`,
      chips,
    };
  }

  if (action === 'sick_leave') {
    if (meta.sickDaysTakenThisYear >= 2) {
      const grumpy = pickByTrait(['Lazy', 'Jealous', 'Gossipy']);
      const gFirst = grumpy.name.split(' ')[0];
      grumpy.relation = clamp(grumpy.relation - 12);
      grumpy.mood = 'Angry';
      grumpy.lastIncidentTurn = turn;
      chips.push({ name: gFirst, delta: -12, emoji: '😡' });
      return {
        title: 'Shift Coverage Drama',
        message: `${gFirst} had to cover your shift again while you were off sick and is furious about it (-12 Rel).`,
        chips,
      };
    }
    const kindCw = pickByTrait(['Kind', 'Loyal']);
    const kFirst = kindCw.name.split(' ')[0];
    kindCw.relation = clamp(kindCw.relation + 8);
    kindCw.lastIncidentTurn = turn;
    chips.push({ name: kFirst, delta: 8, emoji: '💚' });
    return {
      title: `WhatsApp from ${kFirst}`,
      message: `${kFirst} sent a message: "Hope you feel better soon! Don't stress about work, I covered your station." (+8 Rel).`,
      chips,
    };
  }

  const mate = pick(pool, rng);
  const mFirst = mate.name.split(' ')[0];
  mate.relation = clamp(mate.relation + 5);
  mate.lastIncidentTurn = turn;
  chips.push({ name: mFirst, delta: 5, emoji: '😄' });
  return {
    title: 'Leave Send-Off',
    message: `${mFirst} wished you a great break: "Bring us back something nice from your leave!" (+5 Rel).`,
    chips,
  };
}
