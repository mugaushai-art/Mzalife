/**
 * MZANSI LIFE — Big Integration Update Engine
 * 100% original South African life sim systems, free & offline, zero external APIs.
 *
 * Covers:
 * - Single-at-a-time Popup Queue (Type A Choice / Type B Info / Type C Result Toast)
 * - Queued Family, Friend, Childhood, School, Health, Eye Exam, Magic & Random SA Events
 * - 40 Death Ribbons, 20 Daily Free Heirlooms, Cemetery Archive, Custom Cities/People/Teams
 * - Share Life Story formatter, User Theme & Settings Prefs
 */

import {
  FEVER_ILLNESS_COOLDOWN_KEY,
  hasLivingFriend,
  hasLivingSibling,
  isInPrimaryOrHighSchool,
  isMamaAlive,
  isPapaAlive,
} from './eventEligibility';

export type PopupQueueType = 'choice' | 'info' | 'toast';

export interface PopupChoiceDef {
  id: string;
  label: string;
  resultTitle?: string;
}

export interface QueuedPopupItem {
  id: string;
  type: PopupQueueType;
  /** 1=age/bills, 2=health, 3=family, 4=school/work, 5=friend/rel, 6=random, 7=achievement */
  priority: number;
  category: string;
  title: string;
  emoji: string;
  body: string;
  choices?: PopupChoiceDef[];
  allowSurprise?: boolean;
  /** Internal event identifier for resolver */
  eventKey: string;
  /** Optional metadata (e.g. friend stats, step-parent details, target npc) */
  meta?: Record<string, string | number | boolean | undefined>;
}

export interface StepParentRecord {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  age: number;
  occupation: string;
  kindness: number;
  money: number;
  honeymoonPlace: string;
  titleChosen?: string;
}

export interface StepSiblingRecord {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  age: number;
  relationship: number;
}

export interface PendingEyeExamState {
  id: string;
  targetChar: string;
  oddChar: string;
  oddIndex: number;
  gridSize: number;
  stage: 'GAME' | 'FAILED_CHOICE';
  adultCost: number;
}

export interface RibbonDef {
  id: string;
  name: string;
  emoji: string;
  desc: string;
}

export interface HeirloomDef {
  id: string;
  name: string;
  emoji: string;
  valueZar: number;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary';
  desc: string;
}

export interface CemeteryEntry {
  id: string;
  name: string;
  gender: string;
  age: number;
  city: string;
  jobTitle: string;
  netWorthZar: number;
  ribbonName: string;
  ribbonEmoji: string;
  diedAtIso: string;
}

export type MzansiThemeMode = 'light' | 'dark' | 'mzansi';

export interface MzansiUserPrefs {
  themeMode: MzansiThemeMode;
  vibration: boolean;
  autoScrollLog: boolean;
  showAchievementToasts: boolean;
  confirmBeforeGrowAge: boolean;
}

export interface CustomContentStore {
  cities: string[];
  people: string[];
  teams: string[];
  favoriteActivities: string[];
}

export const PREFS_STORAGE_KEY = 'mzansilife_user_prefs_v1';
export const CEMETERY_STORAGE_KEY = 'mzansilife_cemetery_v1';
export const CUSTOM_STORAGE_KEY = 'mzansilife_custom_v1';

export const DEFAULT_USER_PREFS: MzansiUserPrefs = {
  themeMode: 'light',
  vibration: true,
  autoScrollLog: true,
  showAchievementToasts: true,
  confirmBeforeGrowAge: false,
};

export const SA_NEW_LIFE_CITIES: string[] = [
  'Mbombela',
  'Johannesburg',
  'Cape Town',
  'Durban',
  'Polokwane',
  'Bloemfontein',
  'Gqeberha',
  'Kimberley',
  'Rustenburg',
  'Pretoria',
  'Soweto',
  'East London',
  'Pietermaritzburg',
  'Mahikeng',
  'Upington',
];

export const SA_RIBBONS: RibbonDef[] = [
  { id: 'rib_successful', name: 'Successful', emoji: '💼', desc: 'Lived a prosperous life with strong finances.' },
  { id: 'rib_academic', name: 'Academic', emoji: '🎓', desc: 'Dedicated to learning and high Smarts.' },
  { id: 'rib_loaded', name: 'Loaded', emoji: '💎', desc: 'Finished life as a multi-millionaire.' },
  { id: 'rib_family_first', name: 'Family First', emoji: '🏡', desc: 'Built deep bonds with family.' },
  { id: 'rib_kasi_legend', name: 'Kasi Legend', emoji: '🔥', desc: 'Streetwise and unforgettable.' },
  { id: 'rib_amapiano_star', name: 'Amapiano Star', emoji: '🔊', desc: 'Lit up the music scene.' },
  { id: 'rib_healthy', name: 'Healthy', emoji: '🫀', desc: 'Kept strong health into old age.' },
  { id: 'rib_geriatric', name: 'Long Life', emoji: '🧓', desc: 'Reached age 85 or older.' },
  { id: 'rib_hero', name: 'Ubuntu Hero', emoji: '🤝', desc: 'High karma and generous choices.' },
  { id: 'rib_rowdy', name: 'Rowdy', emoji: '🥊', desc: 'Fought through plenty of drama.' },
  { id: 'rib_fertile', name: 'Big Family', emoji: '👶', desc: 'Raised a large household.' },
  { id: 'rib_survivor', name: 'Survivor', emoji: '🛡️', desc: 'Overcame major life setbacks.' },
  { id: 'rib_magic_keeper', name: 'Magic Keeper', emoji: '🪄', desc: 'Unlocked the secret magic lessons.' },
  { id: 'rib_scandalous', name: 'Scandalous', emoji: '⚡', desc: 'Lived dangerously with a record.' },
  { id: 'rib_famous', name: 'Mzansi Star', emoji: '🌟', desc: 'Reached fame in acting, sport, or music.' },
  { id: 'rib_globetrotter', name: 'Globetrotter', emoji: '✈️', desc: 'Explored beyond home borders.' },
  { id: 'rib_entrepreneur', name: 'Hustler Boss', emoji: '🏪', desc: 'Built your own business.' },
  { id: 'rib_unlucky', name: 'Unlucky', emoji: '🌧️', desc: 'Passed away too soon.' },
  { id: 'rib_mediocre', name: 'Everyday Mzansi', emoji: '🇿🇦', desc: 'Lived an honest ordinary life.' },
  { id: 'rib_highroller', name: 'Highroller', emoji: '🎲', desc: 'Chased big wins and big risks.' },
  { id: 'rib_loyal', name: 'Loyal Friend', emoji: '💛', desc: 'Kept lifelong best friends.' },
  { id: 'rib_scholar', name: 'Bursary Brain', emoji: '📚', desc: 'Excelled in school and exams.' },
  { id: 'rib_doctor', name: 'Healer', emoji: '🩺', desc: 'Served in medicine or healthcare.' },
  { id: 'rib_teacher', name: 'Mentor', emoji: '📖', desc: 'Shared knowledge as an educator.' },
  { id: 'rib_protector', name: 'Protector', emoji: '🚓', desc: 'Defended the community.' },
  { id: 'rib_athlete', name: 'Mzansi Champ', emoji: '⚽', desc: 'Trained hard on the pitch.' },
  { id: 'rib_socialite', name: 'Socialite', emoji: '🎉', desc: 'Thrived at every jol and braai.' },
  { id: 'rib_peacekeeper', name: 'Peacekeeper', emoji: '🕊️', desc: 'Avoided fights and stayed calm.' },
  { id: 'rib_debt_free', name: 'Clean Slate', emoji: '🧾', desc: 'Finished life with zero debt.' },
  { id: 'rib_debt_king', name: 'In The Red', emoji: '📉', desc: 'Died owing the bank.' },
  { id: 'rib_early_bird', name: 'Early Starter', emoji: '🌅', desc: 'Started working young.' },
  { id: 'rib_collector', name: 'Collector', emoji: '🗝️', desc: 'Gathered treasured heirlooms.' },
  { id: 'rib_four_eyes', name: 'Sharp Mind', emoji: '👓', desc: 'Wore specs with pride.' },
  { id: 'rib_homeowner', name: 'Property Owner', emoji: '🏠', desc: 'Owned a home of your own.' },
  { id: 'rib_driver', name: 'Road Ready', emoji: '🚗', desc: 'Owned your own wheels.' },
  { id: 'rib_brave', name: 'Brave Heart', emoji: '🦁', desc: 'Stood up for a parent or friend.' },
  { id: 'rib_techie', name: 'Connected', emoji: '📱', desc: 'Always had the latest tech.' },
  { id: 'rib_happy', name: 'Joyful Soul', emoji: '😊', desc: 'Kept high happiness at the end.' },
  { id: 'rib_dynasty', name: 'Dynasty', emoji: '🌳', desc: 'Continued a multi-generation legacy.' },
  { id: 'rib_wasteful', name: 'Live Fast', emoji: '💸', desc: 'Spent freely and lived in the moment.' },
];

export const SA_HEIRLOOMS: HeirloomDef[] = [
  { id: 'hl_madiba_coin', name: 'R5 Commemorative Coin', emoji: '🪙', valueZar: 450, rarity: 'Uncommon', desc: 'Shiny collector coin wrapped in velvet.' },
  { id: 'hl_potjie', name: "Gogo's Cast-Iron Potjie", emoji: '🍲', valueZar: 1200, rarity: 'Rare', desc: 'Seasoned over 40 years of Sunday lunches.' },
  { id: 'hl_rugby_jersey', name: 'Vintage 1995 Green Jersey', emoji: '🏉', valueZar: 6500, rarity: 'Legendary', desc: 'Classic collar, smells faintly of nostalgia.' },
  { id: 'hl_taxi_badge', name: 'Brass Taxi Association Badge', emoji: '🚐', valueZar: 320, rarity: 'Common', desc: 'A relic from the busiest rank in town.' },
  { id: 'hl_zulu_pot', name: 'Hand-Painted Clay Pot', emoji: '🏺', valueZar: 980, rarity: 'Uncommon', desc: 'Crafted by hand in KwaZulu-Natal.' },
  { id: 'hl_vinyl', name: 'Classic Jazz Vinyl LP', emoji: '💿', valueZar: 740, rarity: 'Uncommon', desc: 'Township jazz that still plays smoothly.' },
  { id: 'hl_pocket_watch', name: "Grandpa's Pocket Watch", emoji: '⌚', valueZar: 2100, rarity: 'Rare', desc: 'Ticking steady since 1962.' },
  { id: 'hl_beaded_necklace', name: 'Ndebele Beaded Collar', emoji: '📿', valueZar: 1450, rarity: 'Rare', desc: 'Vibrant geometric beadwork.' },
  { id: 'hl_kettle', name: 'Whistling Enamel Kettle', emoji: '🫖', valueZar: 260, rarity: 'Common', desc: 'Boiled rooibos for three generations.' },
  { id: 'hl_vuvuzela', name: '2010 Gold Vuvuzela', emoji: '🎺', valueZar: 890, rarity: 'Uncommon', desc: 'Still loud enough to wake the whole street.' },
  { id: 'hl_bible', name: 'Leather Family Keepsake Book', emoji: '📖', valueZar: 500, rarity: 'Common', desc: 'Filled with handwritten family dates.' },
  { id: 'hl_radio', name: 'Retro AM/FM Transistor Radio', emoji: '📻', valueZar: 610, rarity: 'Common', desc: 'Tuned forever to match-day commentary.' },
  { id: 'hl_chess', name: 'Carved Kiaat Chess Set', emoji: '♟️', valueZar: 3200, rarity: 'Rare', desc: 'Hand-carved wooden pieces.' },
  { id: 'hl_blanket', name: 'Heritage Wool Blanket', emoji: '🧣', valueZar: 1100, rarity: 'Uncommon', desc: 'Warm enough for Free State winters.' },
  { id: 'hl_lamp', name: 'Brass Paraffin Lamp', emoji: '🪔', valueZar: 420, rarity: 'Common', desc: 'Saved the family through countless blackouts.' },
  { id: 'hl_boots', name: 'Signed Classic Soccer Boots', emoji: '👟', valueZar: 4800, rarity: 'Legendary', desc: 'Autographed by a local derby icon.' },
  { id: 'hl_compass', name: 'Old Miner Brass Compass', emoji: '🧭', valueZar: 1750, rarity: 'Rare', desc: 'Found in an old tin box from Kimberley.' },
  { id: 'hl_teacup', name: 'Porcelain Rooibos Tea Set', emoji: '🍵', valueZar: 680, rarity: 'Common', desc: 'Only used when important guests visit.' },
  { id: 'hl_photo', name: 'Sepia Family Portrait', emoji: '🖼️', valueZar: 350, rarity: 'Common', desc: 'Framed outside the lounge since forever.' },
  { id: 'hl_gold_ring', name: 'Karoo Gold Signet Ring', emoji: '💍', valueZar: 8200, rarity: 'Legendary', desc: 'Heavy heirloom ring passed down silently.' },
];

export const SA_FREE_CHALLENGES = [
  { id: 'ch_first_job', title: 'First Payslip', desc: 'Land any paid job after turning 18.' },
  { id: 'ch_sharp_mind', title: 'Top Learner', desc: 'Reach 85%+ Smarts before finishing school.' },
  { id: 'ch_millionaire', title: 'Rand Millionaire', desc: 'Hold R1,000,000+ in your bank balance.' },
  { id: 'ch_ubuntu', title: 'True Ubuntu', desc: 'Support a parent during a hard moment.' },
  { id: 'ch_bestie', title: 'Day-One Bestie', desc: 'Become Best Friends with a classmate or peer.' },
  { id: 'ch_magic', title: 'Secret Apprentice', desc: 'Unlock and practice Magic Lessons.' },
];

export const SA_SCAVENGER_HUNTS = [
  { id: 'sc_specs', title: 'Eye Exam Survivor', hint: 'Complete an optometrist eye exam.' },
  { id: 'sc_heirloom', title: 'Treasure Hunter', hint: 'Claim your free daily heirloom from the Hub.' },
  { id: 'sc_clique', title: 'Crew Member', hint: 'Join any school clique or club.' },
  { id: 'sc_degree', title: 'Qualified Pro', hint: 'Pass a Study to Qualify final exam.' },
];

const SA_STEP_MALE_NAMES = ['Sipho', 'Kabelo', 'Thabang', 'Mandla', 'Rohan', 'Pieter', 'Bongani', 'Tshepo'];
const SA_STEP_FEMALE_NAMES = ['Naledi', 'Zanele', 'Annelize', 'Priya', 'Mpho', 'Lindiwe', 'Buhle', 'Kgomotso'];
const SA_FRIEND_NAMES_M = ['Lethabo', 'Jabu', 'Riaan', 'Yusuf', 'Kagiso', 'Lwazi', 'Darius', 'Sizwe'];
const SA_FRIEND_NAMES_F = ['Amahle', 'Tshiamo', 'Nadia', 'Chloe', 'Palesa', 'Aisha', 'Lerato', 'Mbali'];
const SA_STEP_OCCUPATIONS = ['unemployed man', 'teacher', 'taxi driver', 'nurse', 'electrician', 'accountant', 'mechanic', 'chef'];
const SA_HONEYMOONS = ['Durban', 'Cape Town', 'Kruger National Park', 'Sun City', 'Knysna', 'Drakensberg'];
const SA_PARENT_ILLNESSES = ['the flu', 'a stomach bug', 'mild depression', 'migraines', 'high blood pressure'];

const WORLD_NEWS_LINES = [
  'World News: A massive avalanche in the Alps closed three mountain passes.',
  'World News: Scientists revealed a faster solar battery designed for small towns.',
  'World News: An international youth robotics fair drew record teams this year.',
  'World News: Conservation rangers reported a steady rise in coastal whale sightings.',
  'World News: Heavy rainstorms delayed coastal shipping across the Indian Ocean.',
  'World News: A local township coding club won first place at a continental expo.',
  'World News: A rare meteor shower lit up clear Southern Hemisphere skies.',
  'World News: Global coffee prices surged after a dry harvest season.',
];

const MAGIC_LESSON_LINES = [
  'I practiced levitation and managed to magically de-wrinkle my school shirt!',
  'I mixed herbs in a tin mug and turned lukewarm tap water into mint tea.',
  'The old woman taught me a focus chant. I felt calmer and sharper.',
  'I accidentally floated my pencil two centimetres above the desk before it dropped.',
  'I practiced illusion tricks and amazed a stray cat outside the gate.',
];

const clamp0100 = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const pick = <T,>(arr: T[], rng: () => number): T => arr[Math.floor(rng() * arr.length) % arr.length];

export function sortPopupQueue(queue: QueuedPopupItem[]): QueuedPopupItem[] {
  return [...queue].sort((a, b) => a.priority - b.priority);
}

export function enqueuePopups(existing: QueuedPopupItem[] | undefined, incoming: QueuedPopupItem[]): QueuedPopupItem[] {
  const map = new Map<string, QueuedPopupItem>();
  for (const item of existing ?? []) map.set(item.id, item);
  for (const item of incoming) map.set(item.id, item);
  return sortPopupQueue(Array.from(map.values()));
}

export function dequeuePopup(queue: QueuedPopupItem[] | undefined, popupId: string): QueuedPopupItem[] {
  return (queue ?? []).filter((q) => q.id !== popupId);
}

export function createEyeExamState(adult: boolean, rng: () => number = Math.random): PendingEyeExamState {
  const pairs: Array<[string, string]> = [
    ['M', 'W'],
    ['O', 'Q'],
    ['E', 'F'],
    ['P', 'R'],
    ['8', '3'],
    ['B', '8'],
    ['V', 'Y'],
  ];
  const [targetChar, oddChar] = pick(pairs, rng);
  const gridSize = 20;
  const oddIndex = Math.floor(rng() * gridSize);
  return {
    id: `eye_${Date.now()}_${Math.floor(rng() * 1000)}`,
    targetChar,
    oddChar,
    oddIndex,
    gridSize,
    stage: 'GAME',
    adultCost: adult ? 1800 : 0,
  };
}

export function getStatMoodEmoji(label: string, value: number): string {
  const v = clamp0100(value);
  if (v < 20) return '⚠️';
  const low = label.toLowerCase();
  if (low.includes('happiness')) return v >= 65 ? '😊' : v >= 35 ? '😐' : '😢';
  if (low.includes('health')) return v >= 65 ? '💚' : v >= 35 ? '🟡' : '🤒';
  if (low.includes('smarts')) return v >= 65 ? '🧠' : v >= 35 ? '📘' : '😵';
  if (low.includes('looks')) return v >= 65 ? '✨' : v >= 35 ? '🙂' : '😕';
  return v >= 60 ? '😊' : v >= 30 ? '😐' : '😢';
}

export function loadUserPrefs(): MzansiUserPrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_USER_PREFS };
    const parsed = JSON.parse(raw) as Partial<MzansiUserPrefs>;
    return {
      themeMode: parsed.themeMode === 'dark' || parsed.themeMode === 'mzansi' ? parsed.themeMode : 'light',
      vibration: parsed.vibration !== false,
      autoScrollLog: parsed.autoScrollLog !== false,
      showAchievementToasts: parsed.showAchievementToasts !== false,
      confirmBeforeGrowAge: Boolean(parsed.confirmBeforeGrowAge),
    };
  } catch {
    return { ...DEFAULT_USER_PREFS };
  }
}

export function saveUserPrefs(prefs: MzansiUserPrefs): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage quota errors
  }
}

export function loadCemetery(): CemeteryEntry[] {
  try {
    const raw = localStorage.getItem(CEMETERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 100) : [];
  } catch {
    return [];
  }
}

export function recordLifeInCemetery(entry: CemeteryEntry): CemeteryEntry[] {
  const existing = loadCemetery();
  if (existing.some((e) => e.id === entry.id)) return existing;
  const updated = [entry, ...existing].slice(0, 100);
  try {
    localStorage.setItem(CEMETERY_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}

export function loadCustomContent(): CustomContentStore {
  try {
    const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
    if (!raw) return { cities: [], people: [], teams: [], favoriteActivities: [] };
    const p = JSON.parse(raw) as Partial<CustomContentStore>;
    return {
      cities: Array.isArray(p.cities) ? p.cities : [],
      people: Array.isArray(p.people) ? p.people : [],
      teams: Array.isArray(p.teams) ? p.teams : [],
      favoriteActivities: Array.isArray(p.favoriteActivities) ? p.favoriteActivities : [],
    };
  } catch {
    return { cities: [], people: [], teams: [], favoriteActivities: [] };
  }
}

export function saveCustomContent(store: CustomContentStore): void {
  try {
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage errors
  }
}

export interface IntegrationSimLike {
  id: string;
  name: string;
  gender: string;
  city: string;
  age: number;
  months?: number;
  money: number;
  alive: boolean;
  stats: { happiness: number; health: number; smarts: number; looks: number };
  karma?: number;
  job?: { id?: string; title: string } | null;
  jobsHeld?: string[];
  ownedCars?: unknown[];
  ownedHouses?: unknown[];
  ownedShops?: unknown[];
  generation?: number;
  hasCriminalRecord?: boolean;
  schoolDroppedOut?: boolean;
  universityDegree?: string | null;
  actorFame?: number;
  musicFame?: number;
  footballSkill?: number;
  logs: Array<{ id: string; age: number; months?: number; text: string; tone?: string }>;
  unlockedAchievements?: string[];
  contacts?: Array<{
    id: string;
    name: string;
    relation: string;
    status?: number;
    group?: string;
    age?: number;
    ageOffset?: number;
    gender?: string;
    closeness?: number;
    alive?: boolean;
  }>;
  pendingPopupQueue?: QueuedPopupItem[];
  pendingEyeExam?: PendingEyeExamState | null;
  eyeExamCooldownYears?: number;
  wearsGlasses?: boolean;
  magicLessonsUnlocked?: boolean;
  magicSkill?: number;
  stepParents?: StepParentRecord[];
  stepSiblings?: StepSiblingRecord[];
  stepParentTitle?: string;
  bestFriendIds?: string[];
  heirlooms?: string[];
  lastHeirloomClaimDate?: string | null;
  awardedRibbons?: string[];
  eventCooldowns?: Record<string, number>;
  parentIllnessActive?: string | null;
  parentsDivorced?: boolean;
  parentRemarried?: boolean;
}

export function computePrimaryRibbon(sim: IntegrationSimLike): RibbonDef {
  if (sim.magicLessonsUnlocked && (sim.magicSkill ?? 0) >= 25) return SA_RIBBONS.find((r) => r.id === 'rib_magic_keeper')!;
  if (sim.money >= 5_000_000) return SA_RIBBONS.find((r) => r.id === 'rib_loaded')!;
  if (sim.money >= 1_000_000) return SA_RIBBONS.find((r) => r.id === 'rib_successful')!;
  if (sim.age >= 85) return SA_RIBBONS.find((r) => r.id === 'rib_geriatric')!;
  if (sim.age < 30) return SA_RIBBONS.find((r) => r.id === 'rib_unlucky')!;
  if ((sim.musicFame ?? 0) >= 60) return SA_RIBBONS.find((r) => r.id === 'rib_amapiano_star')!;
  if ((sim.actorFame ?? 0) >= 60) return SA_RIBBONS.find((r) => r.id === 'rib_famous')!;
  if ((sim.footballSkill ?? 0) >= 75) return SA_RIBBONS.find((r) => r.id === 'rib_athlete')!;
  if (sim.hasCriminalRecord) return SA_RIBBONS.find((r) => r.id === 'rib_scandalous')!;
  if (sim.job?.title && /doctor/i.test(sim.job.title)) return SA_RIBBONS.find((r) => r.id === 'rib_doctor')!;
  if (sim.job?.title && /teacher/i.test(sim.job.title)) return SA_RIBBONS.find((r) => r.id === 'rib_teacher')!;
  if (sim.job?.title && /police|saps/i.test(sim.job.title)) return SA_RIBBONS.find((r) => r.id === 'rib_protector')!;
  if ((sim.ownedShops?.length ?? 0) > 0) return SA_RIBBONS.find((r) => r.id === 'rib_entrepreneur')!;
  if (sim.stats.smarts >= 85 || sim.universityDegree) return SA_RIBBONS.find((r) => r.id === 'rib_academic')!;
  if ((sim.karma ?? 50) >= 80) return SA_RIBBONS.find((r) => r.id === 'rib_hero')!;
  if (sim.stats.health >= 80) return SA_RIBBONS.find((r) => r.id === 'rib_healthy')!;
  if (sim.money < 0) return SA_RIBBONS.find((r) => r.id === 'rib_debt_king')!;
  return SA_RIBBONS.find((r) => r.id === 'rib_mediocre')!;
}

export function awardDeathRibbons(sim: IntegrationSimLike): string[] {
  const earned = new Set<string>(sim.awardedRibbons ?? []);
  earned.add(computePrimaryRibbon(sim).id);
  if (sim.age >= 85) earned.add('rib_geriatric');
  if (sim.money >= 1_000_000) earned.add('rib_successful');
  if (sim.money >= 5_000_000) earned.add('rib_loaded');
  if (sim.money >= 0) earned.add('rib_debt_free');
  if (sim.money < 0) earned.add('rib_debt_king');
  if (sim.stats.smarts >= 80) earned.add('rib_academic');
  if (sim.stats.health >= 80) earned.add('rib_healthy');
  if (sim.stats.happiness >= 80) earned.add('rib_happy');
  if ((sim.ownedHouses?.length ?? 0) > 0) earned.add('rib_homeowner');
  if ((sim.ownedCars?.length ?? 0) > 0) earned.add('rib_driver');
  if ((sim.ownedShops?.length ?? 0) > 0) earned.add('rib_entrepreneur');
  if ((sim.bestFriendIds?.length ?? 0) > 0) earned.add('rib_loyal');
  if ((sim.heirlooms?.length ?? 0) > 0) earned.add('rib_collector');
  if (sim.wearsGlasses) earned.add('rib_four_eyes');
  if (sim.magicLessonsUnlocked) earned.add('rib_magic_keeper');
  if ((sim.generation ?? 1) >= 2) earned.add('rib_dynasty');
  if (sim.hasCriminalRecord) earned.add('rib_scandalous');
  if ((sim.karma ?? 50) >= 75) earned.add('rib_hero');
  if (sim.parentsDivorced) earned.add('rib_survivor');
  return Array.from(earned);
}

export function claimDailyHeirloom<T extends IntegrationSimLike>(
  sim: T,
  todayKey: string = new Date().toISOString().slice(0, 10),
  rng: () => number = Math.random
): { state: T; ok: boolean; heirloom?: HeirloomDef; msg: string } {
  if (sim.lastHeirloomClaimDate === todayKey) {
    return { state: sim, ok: false, msg: "You already claimed today's free heirloom. Come back tomorrow!" };
  }
  const owned = new Set<string>(sim.heirlooms ?? []);
  const unowned = SA_HEIRLOOMS.filter((h) => !owned.has(h.id));
  const pool = unowned.length > 0 ? unowned : SA_HEIRLOOMS;
  const heirloom = pick(pool, rng);
  owned.add(heirloom.id);
  const next: T = {
    ...sim,
    heirlooms: Array.from(owned),
    lastHeirloomClaimDate: todayKey,
    logs: [
      ...sim.logs,
      {
        id: `log_hl_${Date.now()}_${Math.floor(rng() * 1000)}`,
        age: sim.age,
        months: sim.months ?? 0,
        text: `Age ${sim.age}: I found a free heirloom — ${heirloom.emoji} ${heirloom.name} (est. R${heirloom.valueZar.toLocaleString('en-ZA')}).`,
        tone: 'milestone',
      },
    ],
  };
  return {
    state: next,
    ok: true,
    heirloom,
    msg: `Claimed ${heirloom.emoji} ${heirloom.name}!`,
  };
}

export function formatLifeStoryForShare(sim: IntegrationSimLike): string {
  const header = `🇿🇦 Mzansi Life — ${sim.name} (Age ${sim.age}, ${sim.city})`;
  const summary = `Bank: R${Math.round(sim.money).toLocaleString('en-ZA')} | Career: ${sim.job?.title ?? 'Unemployed'} | Happiness ${sim.stats.happiness}% · Health ${sim.stats.health}% · Smarts ${sim.stats.smarts}% · Looks ${sim.stats.looks}%`;
  const lines = sim.logs.slice(-40).map((l) => `- ${l.text}`);
  return [header, summary, '', ...lines].join('\n');
}

function addCooldown(cd: Record<string, number>, key: string, untilAge: number) {
  cd[key] = untilAge;
}

function canFire(cd: Record<string, number>, key: string, age: number): boolean {
  return (cd[key] ?? -1) <= age;
}

export function generateQueuedLifeEvents(
  sim: IntegrationSimLike,
  crossedNewYear: boolean,
  rng: () => number = Math.random
): {
  popups: QueuedPopupItem[];
  logLines: Array<{ text: string; tone?: 'normal' | 'good' | 'bad' | 'milestone' }>;
  triggerEyeExam?: PendingEyeExamState | null;
  nextCooldowns: Record<string, number>;
  nextParentIllness?: string | null;
} {
  const popups: QueuedPopupItem[] = [];
  const logLines: Array<{ text: string; tone?: 'normal' | 'good' | 'bad' | 'milestone' }> = [];
  const cd: Record<string, number> = { ...(sim.eventCooldowns ?? {}) };
  let triggerEyeExam: PendingEyeExamState | null = null;
  let nextParentIllness = sim.parentIllnessActive ?? null;
  const age = sim.age;
  const stamp = `${age}_${Date.now()}_${Math.floor(rng() * 9999)}`;

  if (!crossedNewYear) {
    return { popups, logLines, triggerEyeExam, nextCooldowns: cd, nextParentIllness };
  }

  // Max 1 fictional world news line per year
  if (rng() < 0.35 && canFire(cd, 'world_news', age)) {
    logLines.push({ text: pick(WORLD_NEWS_LINES, rng), tone: 'normal' });
    addCooldown(cd, 'world_news', age + 1);
  }

  // Track per-Age-Up category limits (max 1 emergency, 1 family, 1 job, 1 random)
  const simForCheck = sim as unknown as Parameters<typeof isMamaAlive>[0];
  const mamaIsAlive = isMamaAlive(simForCheck);
  const papaIsAlive = isPapaAlive(simForCheck);
  const siblingIsAlive = hasLivingSibling(simForCheck);
  const enrolledInSchool = isInPrimaryOrHighSchool(simForCheck);
  const hasFriend = hasLivingFriend(simForCheck);
  let familyCount = 0;
  let emergencyCount = 0;
  let randomCount = 0;

  // Priority 2: Health — Parent Illness Cured / Diagnosed (only if Mama is alive)
  if (nextParentIllness && !mamaIsAlive) {
    nextParentIllness = null;
  } else if (nextParentIllness && mamaIsAlive && familyCount < 1) {
    const cured = nextParentIllness;
    nextParentIllness = null;
    familyCount += 1;
    popups.push({
      id: `pop_pcured_${stamp}`,
      type: 'info',
      priority: 2,
      category: 'Health',
      title: 'Good News!',
      emoji: '🩺',
      body: `My mother recovered completely from ${cured}.`,
      eventKey: 'parent_cured',
      meta: { illness: cured },
    });
  } else if (
    age >= 1 &&
    age <= 45 &&
    mamaIsAlive &&
    familyCount < 1 &&
    canFire(cd, 'parent_illness', age) &&
    canFire(cd, FEVER_ILLNESS_COOLDOWN_KEY, age) &&
    rng() < 0.14
  ) {
    const illness = pick(SA_PARENT_ILLNESSES, rng);
    nextParentIllness = illness;
    familyCount += 1;
    addCooldown(cd, 'parent_illness', age + 5);
    popups.push({
      id: `pop_pill_${stamp}`,
      type: 'info',
      priority: 2,
      category: 'Health',
      title: 'Family Health',
      emoji: '🤒',
      body: `My mother was diagnosed with ${illness}.`,
      eventKey: 'parent_illness',
      meta: { illness },
    });
  }

  // Priority 2: Eye Exam Mini-Game trigger (Age 6–65)
  const eyeCd = sim.eyeExamCooldownYears ?? 0;
  if (!sim.pendingEyeExam && eyeCd <= 0 && emergencyCount < 1 && age >= 6 && age <= 65 && rng() < 0.12) {
    triggerEyeExam = createEyeExamState(age >= 18, rng);
    emergencyCount += 1;
  }

  // Priority 3: Childhood milestones (Age 0–5)
  if (age === 1 && canFire(cd, 'walk_milestone', age)) {
    logLines.push({ text: 'I took my very first steps across the lounge floor.', tone: 'milestone' });
    addCooldown(cd, 'walk_milestone', 999);
  } else if (age === 2 && canFire(cd, 'talk_milestone', age)) {
    logLines.push({ text: 'I spoke my first full sentence today and my parents cheered.', tone: 'milestone' });
    addCooldown(cd, 'talk_milestone', 999);
  } else if (age >= 2 && age <= 5 && mamaIsAlive && randomCount < 1 && canFire(cd, 'nap_time', age) && rng() < 0.45) {
    addCooldown(cd, 'nap_time', age + 2);
    randomCount += 1;
    popups.push({
      id: `pop_nap_${stamp}`,
      type: 'choice',
      priority: 3,
      category: 'Childhood',
      title: 'Nap Time',
      emoji: '😴',
      body: 'Your mother says it is time for your afternoon nap.',
      eventKey: 'nap_time',
      allowSurprise: true,
      choices: [
        { id: 'nap', label: 'Take a nap', resultTitle: 'Well Rested' },
        { id: 'compromise', label: 'Compromise (15 mins)', resultTitle: 'Little Negotiator' },
        { id: 'cry', label: 'Cry loudly', resultTitle: 'Tears & Drama' },
        { id: 'scream', label: 'Kick and scream', resultTitle: 'Grounded!' },
      ],
    });
  }

  // Priority 3: Parents Divorce (Age 5–17, once, both parents alive)
  if (
    age >= 5 &&
    age <= 17 &&
    !sim.parentsDivorced &&
    mamaIsAlive &&
    papaIsAlive &&
    familyCount < 1 &&
    canFire(cd, 'parents_divorce', age) &&
    rng() < 0.08
  ) {
    addCooldown(cd, 'parents_divorce', 999);
    familyCount += 1;
    popups.push({
      id: `pop_div_${stamp}`,
      type: 'info',
      priority: 3,
      category: 'Family',
      title: 'Parents Divorced',
      emoji: '💔',
      body: 'My parents got divorced today. I will stay living with my mother.',
      eventKey: 'parents_divorce',
    });
  }

  // Priority 3: Parent Remarriage / Wedding (after divorce, Mama alive)
  if (
    sim.parentsDivorced &&
    !sim.parentRemarried &&
    mamaIsAlive &&
    familyCount < 1 &&
    age >= 6 &&
    age <= 25 &&
    canFire(cd, 'parent_remarry', age) &&
    rng() < 0.22
  ) {
    addCooldown(cd, 'parent_remarry', 999);
    familyCount += 1;
    const spName = pick(SA_STEP_MALE_NAMES, rng);
    const spAge = 29 + Math.floor(rng() * 16);
    const spOcc = pick(SA_STEP_OCCUPATIONS, rng);
    const honeymoon = pick(SA_HONEYMOONS, rng);
    const hasStepSib = rng() < 0.5;
    const sibName = hasStepSib ? pick(rng() < 0.5 ? SA_FRIEND_NAMES_M : SA_FRIEND_NAMES_F, rng) : '';
    const sibAge = Math.max(2, age + (rng() < 0.5 ? -2 : 2));
    popups.push({
      id: `pop_wed_${stamp}`,
      type: 'choice',
      priority: 3,
      category: 'Family',
      title: 'Mother Remarried!',
      emoji: '💍',
      body: `My mother married ${spName}, a ${spAge}-year-old ${spOcc}. They went on honeymoon to ${honeymoon}.${hasStepSib ? ` You now have a step-sibling named ${sibName} (Age ${sibAge}).` : ''} What will you call him?`,
      eventKey: 'step_parent_title',
      allowSurprise: true,
      meta: {
        spName,
        spAge,
        spOcc,
        honeymoon,
        spKindness: 30 + Math.floor(rng() * 65),
        spMoney: 15 + Math.floor(rng() * 75),
        sibName,
        sibAge,
      },
      choices: [
        { id: 'first', label: spName, resultTitle: 'First Name Basis' },
        { id: 'sir', label: 'Sir', resultTitle: 'Respectful' },
        { id: 'dude', label: 'Dude', resultTitle: 'Casual Vibes' },
        { id: 'dad', label: 'Dad', resultTitle: 'New Family Bond' },
      ],
    });
  }

  // Priority 3: Parent True Colors (Age 10–25, Papa alive)
  if (
    age >= 10 &&
    age <= 25 &&
    papaIsAlive &&
    familyCount < 1 &&
    canFire(cd, 'parent_true_colors', age) &&
    rng() < 0.06
  ) {
    addCooldown(cd, 'parent_true_colors', 999);
    familyCount += 1;
    popups.push({
      id: `pop_tc_${stamp}`,
      type: 'choice',
      priority: 3,
      category: 'Family',
      title: 'A Honest Talk',
      emoji: '💬',
      body: 'Your father sits down with you privately and opens up about who he truly is.',
      eventKey: 'parent_true_colors',
      allowSurprise: true,
      choices: [
        { id: 'support', label: 'Support unconditionally', resultTitle: 'Ubuntu Hero' },
        { id: 'pretend', label: "Pretend you didn't hear", resultTitle: 'Awkward Silence' },
        { id: 'argue', label: 'Argue with him', resultTitle: 'Tense Evening' },
      ],
    });
  }

  // Priority 3: Sibling Spat (Age 3–17, living sibling required)
  if (
    age >= 3 &&
    age <= 17 &&
    siblingIsAlive &&
    familyCount < 1 &&
    canFire(cd, 'sibling_spat', age) &&
    rng() < 0.14
  ) {
    addCooldown(cd, 'sibling_spat', age + 3);
    familyCount += 1;
    popups.push({
      id: `pop_sib_${stamp}`,
      type: 'choice',
      priority: 3,
      category: 'Family',
      title: 'Sibling Spat',
      emoji: '🧸',
      body: 'Your sibling grabbed your favourite birthday present and refuses to give it back.',
      eventKey: 'sibling_spat',
      allowSurprise: true,
      choices: [
        { id: 'attack', label: 'Grab it back by force', resultTitle: 'Big Scuffle' },
        { id: 'complain', label: 'Complain to mother', resultTitle: 'Mother Stepped In' },
        { id: 'apologize', label: 'Share it and apologize', resultTitle: 'Peacekeeper' },
        { id: 'insult', label: 'Insult them', resultTitle: 'Cold Shoulder' },
      ],
    });
  }

  // Priority 4: Primary / High School start & Bully event (enrolled only)
  if (age === 6 && canFire(cd, 'primary_start', age)) {
    addCooldown(cd, 'primary_start', 999);
    popups.push({
      id: `pop_prim_${stamp}`,
      type: 'info',
      priority: 4,
      category: 'School',
      title: 'Primary School!',
      emoji: '🎒',
      body: `Today I started Primary School in ${sim.city} (Public Co-ed · Grade 1 · 7 Years).`,
      eventKey: 'school_start_primary',
    });
  } else if (age === 13 && enrolledInSchool && canFire(cd, 'high_start', age)) {
    addCooldown(cd, 'high_start', 999);
    popups.push({
      id: `pop_high_${stamp}`,
      type: 'info',
      priority: 4,
      category: 'School',
      title: 'High School!',
      emoji: '🏫',
      body: `I started High School in ${sim.city} (Public Co-ed · Grade 8 · 5 Years).`,
      eventKey: 'school_start_high',
    });
  }

  if (
    age >= 6 &&
    age <= 17 &&
    enrolledInSchool &&
    randomCount < 1 &&
    canFire(cd, 'bully_event', age) &&
    rng() < 0.16
  ) {
    addCooldown(cd, 'bully_event', age + 3);
    randomCount += 1;
    const bully = pick(SA_FRIEND_NAMES_M, rng);
    popups.push({
      id: `pop_bully_${stamp}`,
      type: 'choice',
      priority: 4,
      category: 'School',
      title: 'Schoolyard Bully',
      emoji: '😤',
      body: `Your classmate ${bully} shoved your shoulder and teased you in front of everyone.`,
      eventKey: 'bully_event',
      allowSurprise: true,
      meta: { bully },
      choices: [
        { id: 'nothing', label: 'Do nothing', resultTitle: 'Walked Away' },
        { id: 'attack', label: 'Stand up and fight back', resultTitle: 'Detention Risk' },
        { id: 'report', label: 'Report to the principal', resultTitle: 'Reported' },
        { id: 'sibling', label: 'Tell your older sibling', resultTitle: 'Backup Called' },
      ],
    });
  }

  // Priority 5: Random New Friend (Age 2–18)
  if (age >= 2 && age <= 18 && randomCount < 1 && canFire(cd, 'new_friend', age) && rng() < 0.22) {
    addCooldown(cd, 'new_friend', age + 2);
    randomCount += 1;
    const isFemale = rng() < 0.5;
    const fName = pick(isFemale ? SA_FRIEND_NAMES_F : SA_FRIEND_NAMES_M, rng);
    const fLooks = 35 + Math.floor(rng() * 60);
    const fSmarts = 35 + Math.floor(rng() * 60);
    const fCrazy = 15 + Math.floor(rng() * 75);
    popups.push({
      id: `pop_fr_${stamp}`,
      type: 'choice',
      priority: 5,
      category: 'Friend',
      title: 'New Friend?',
      emoji: isFemale ? '👧' : '👦',
      body: `${fName} (${isFemale ? 'Female' : 'Male'}, Age ${age}) wants to hang out with you. Looks ${fLooks}% · Smarts ${fSmarts}% · Craziness ${fCrazy}%.`,
      eventKey: 'new_friend',
      allowSurprise: true,
      meta: { fName, isFemale, fLooks, fSmarts, fCrazy },
      choices: [
        { id: 'accept', label: 'Become friends', resultTitle: 'Friendo' },
        { id: 'reject', label: 'Reject', resultTitle: 'Not Happening' },
      ],
    });
  }

  // Priority 5: Best Friends Ask (Age 6+, living friend required)
  const existingFriends = (sim.contacts ?? []).filter(
    (c) => (c as { alive?: boolean }).alive !== false && /friend/i.test(c.relation)
  );
  const bestIds = new Set(sim.bestFriendIds ?? []);
  const bfCandidate = existingFriends.find((c) => !bestIds.has(c.id) && (c.closeness ?? c.status ?? 0) >= 65);
  if (age >= 6 && hasFriend && bfCandidate && randomCount < 1 && canFire(cd, 'best_friend_ask', age) && rng() < 0.2) {
    addCooldown(cd, 'best_friend_ask', age + 4);
    randomCount += 1;
    popups.push({
      id: `pop_bf_${stamp}`,
      type: 'choice',
      priority: 5,
      category: 'Friend',
      title: 'Best Friends?',
      emoji: '💛',
      body: `${bfCandidate.name} asks if you want to be Best Friends forever.`,
      eventKey: 'best_friend_ask',
      allowSurprise: true,
      meta: { targetId: bfCandidate.id, targetName: bfCandidate.name },
      choices: [
        { id: 'agree', label: 'Agree!', resultTitle: 'Besties!' },
        { id: 'status', label: 'Keep status quo', resultTitle: 'Just Friends' },
      ],
    });
  }

  // Priority 6: Magic Lessons Unlock Event (Age 10–17, rare)
  if (!sim.magicLessonsUnlocked && age >= 10 && age <= 17 && randomCount < 1 && canFire(cd, 'magic_unlock', age) && rng() < 0.08) {
    addCooldown(cd, 'magic_unlock', 999);
    randomCount += 1;
    popups.push({
      id: `pop_magic_${stamp}`,
      type: 'choice',
      priority: 6,
      category: 'Mystery',
      title: 'Strange Wooden Sign',
      emoji: '🪄',
      body: 'Walking past the old trees, you spot a hand-painted sign advertising secret Magic Lessons taught by an old woman.',
      eventKey: 'magic_unlock',
      allowSurprise: true,
      choices: [
        { id: 'go', label: 'Ask for permission to go', resultTitle: 'Magical Secrets' },
        { id: 'ignore', label: 'Ignore the sign', resultTitle: 'Walked Past' },
      ],
    });
  }

  // Priority 6: Mzansi Random Choice Event (max 1 per Age Up; tree_climb strictly age 5–17)
  if (age >= 5 && randomCount < 1 && canFire(cd, 'random_sa', age) && rng() < 0.35 && popups.length < 3) {
    addCooldown(cd, 'random_sa', age + 2);
    randomCount += 1;
    const allowedKinds: number[] = [1]; // load_shedding: all ages 5+
    if (hasFriend) allowedKinds.push(0); // movie_debate: requires living friend
    if (age >= 5 && age <= 17) allowedKinds.push(2); // tree_climb: strictly age 5–17
    const kind = pick(allowedKinds, rng);
    if (kind === 0) {
      popups.push({
        id: `pop_mov_${stamp}`,
        type: 'choice',
        priority: 6,
        category: 'Friends',
        title: 'Movie Debate',
        emoji: '🎬',
        body: 'Your friends are arguing over which movie genre is the best ever.',
        eventKey: 'movie_debate',
        allowSurprise: true,
        choices: [
          { id: 'action', label: 'Action', resultTitle: 'Bold Pick' },
          { id: 'comedy', label: 'Comedy', resultTitle: 'Crowd Pleaser' },
          { id: 'horror', label: 'Horror', resultTitle: 'Brave Soul' },
        ],
      });
    } else if (kind === 1) {
      popups.push({
        id: `pop_ls_${stamp}`,
        type: 'choice',
        priority: 6,
        category: 'Mzansi',
        title: 'Stage 4 Load Shedding',
        emoji: '🕯️',
        body: 'The power just cut out right as everyone sat down for the evening.',
        eventKey: 'load_shedding',
        allowSurprise: true,
        choices: [
          { id: 'braai', label: 'Light a braai outside', resultTitle: 'Kasi Classic' },
          { id: 'study', label: 'Study by candle light', resultTitle: 'Knowledge is Power' },
          { id: 'sleep', label: 'Go to sleep early', resultTitle: 'Power Nap' },
        ],
      });
    } else {
      popups.push({
        id: `pop_tree_${stamp}`,
        type: 'choice',
        priority: 6,
        category: 'Adventure',
        title: 'The Tall Marula Tree',
        emoji: '🌳',
        body: 'You discovered a massive tree behind the park fence. Dare to climb it?',
        eventKey: 'tree_climb',
        allowSurprise: true,
        choices: [
          { id: 'climb', label: 'Climb to the top', resultTitle: 'Sky High' },
          { id: 'watch', label: 'Stay safely on the ground', resultTitle: 'Safe Choice' },
        ],
      });
    }
  }

  return {
    popups: sortPopupQueue(popups),
    logLines,
    triggerEyeExam,
    nextCooldowns: cd,
    nextParentIllness,
  };
}

export function resolveQueuedPopup<T extends IntegrationSimLike>(
  sim: T,
  popup: QueuedPopupItem,
  chosenId?: string,
  rng: () => number = Math.random
): { state: T; resultToast?: QueuedPopupItem } {
  const next: T = structuredClone(sim);
  next.pendingPopupQueue = dequeuePopup(next.pendingPopupQueue, popup.id);
  const effectiveChoice =
    chosenId === '__surprise__' && popup.choices?.length
      ? pick(popup.choices, rng).id
      : chosenId ?? popup.choices?.[0]?.id ?? 'ok';

  const achSet = new Set<string>(next.unlockedAchievements ?? []);
  const pushLog = (text: string, tone: 'normal' | 'good' | 'bad' | 'milestone' = 'normal') => {
    next.logs.push({
      id: `log_q_${popup.eventKey}_${Date.now()}_${Math.floor(rng() * 1000)}`,
      age: next.age,
      months: next.months ?? 0,
      text: `Age ${next.age}: ${text}`,
      tone,
    });
  };
  const setStats = (dHap = 0, dHealth = 0, dSmart = 0, dLooks = 0) => {
    next.stats.happiness = clamp0100(next.stats.happiness + dHap);
    next.stats.health = clamp0100(next.stats.health + dHealth);
    next.stats.smarts = clamp0100(next.stats.smarts + dSmart);
    next.stats.looks = clamp0100(next.stats.looks + dLooks);
  };
  const makeToast = (title: string, emoji: string, body: string): QueuedPopupItem => ({
    id: `toast_${popup.id}_${Date.now()}`,
    type: 'toast',
    priority: 0,
    category: popup.category,
    title,
    emoji,
    body,
    eventKey: '__toast__',
  });

  if (popup.type === 'toast') {
    return { state: next };
  }

  let resultToast: QueuedPopupItem | undefined;

  switch (popup.eventKey) {
    case 'parent_cured':
      setStats(10, 0, 0, 0);
      pushLog(`My mother recovered from ${String(popup.meta?.illness ?? 'illness')}.`, 'good');
      break;
    case 'parent_illness':
      setStats(-5, 0, 0, 0);
      pushLog(`My mother was diagnosed with ${String(popup.meta?.illness ?? 'illness')}.`, 'bad');
      break;
    case 'parents_divorce':
      next.parentsDivorced = true;
      setStats(-18, 0, 0, 0);
      achSet.add('parents_divorce_survivor');
      pushLog('My parents divorced.', 'bad');
      break;
    case 'school_start_primary':
    case 'school_start_high':
      setStats(5, 0, 2, 0);
      pushLog(popup.body, 'milestone');
      break;
    case 'nap_time': {
      if (effectiveChoice === 'nap') {
        setStats(6, 4, 0, 0);
        pushLog('I took my afternoon nap like a good kid.', 'good');
        resultToast = makeToast('Well Rested', '😴', 'Happiness +6 · Health +4');
      } else if (effectiveChoice === 'compromise') {
        setStats(3, 2, 3, 0);
        pushLog('I negotiated a shorter nap with my mother.', 'good');
        resultToast = makeToast('Little Negotiator', '🤝', 'Smarts +3 · Happiness +3');
      } else if (effectiveChoice === 'cry') {
        setStats(-6, 0, 0, 0);
        pushLog('I cried loudly when asked to take a nap.', 'bad');
        resultToast = makeToast('Tears & Drama', '😢', 'Happiness -6');
      } else {
        setStats(-10, -2, 0, 0);
        pushLog('I kicked and screamed during nap time and got scolded.', 'bad');
        resultToast = makeToast('Grounded!', '⚠️', 'Happiness -10 · Health -2');
      }
      break;
    }
    case 'step_parent_title': {
      const spName = String(popup.meta?.spName ?? 'Sipho');
      const spAge = Number(popup.meta?.spAge ?? 35);
      const spOcc = String(popup.meta?.spOcc ?? 'unemployed man');
      const honeymoon = String(popup.meta?.honeymoon ?? 'Durban');
      const sibName = String(popup.meta?.sibName ?? '');
      const sibAge = Number(popup.meta?.sibAge ?? next.age);
      const chosenLabel = effectiveChoice === 'first' ? spName : effectiveChoice === 'sir' ? 'Sir' : effectiveChoice === 'dude' ? 'Dude' : 'Dad';
      next.parentRemarried = true;
      next.stepParentTitle = chosenLabel;
      next.stepParents = [
        ...(next.stepParents ?? []),
        {
          id: `sp_${Date.now()}`,
          name: spName,
          gender: 'Male',
          age: spAge,
          occupation: spOcc,
          kindness: Number(popup.meta?.spKindness ?? 60),
          money: Number(popup.meta?.spMoney ?? 45),
          honeymoonPlace: honeymoon,
          titleChosen: chosenLabel,
        },
      ];
      if (sibName) {
        next.stepSiblings = [
          ...(next.stepSiblings ?? []),
          { id: `ss_${Date.now()}`, name: sibName, gender: 'Female', age: sibAge, relationship: 50 },
        ];
      }
      setStats(effectiveChoice === 'dad' ? 8 : 3, 0, 0, 0);
      pushLog(`My mother married ${spName}, a ${spAge}-year-old ${spOcc}. I decided to call him "${chosenLabel}".`, 'milestone');
      resultToast = makeToast('New Family', '💍', `You now call ${spName} "${chosenLabel}".`);
      break;
    }
    case 'parent_true_colors': {
      if (effectiveChoice === 'support') {
        setStats(12, 0, 2, 0);
        next.karma = clamp0100((next.karma ?? 50) + 12);
        achSet.add('support_parent');
        pushLog('I supported my father unconditionally after our honest talk.', 'good');
        resultToast = makeToast('Ubuntu Hero', '❤️', 'Happiness +12 · Relationship boosted!');
      } else if (effectiveChoice === 'pretend') {
        setStats(-4, 0, 0, 0);
        pushLog("I pretended I didn't hear what my father shared.", 'normal');
        resultToast = makeToast('Awkward Silence', '😶', 'Happiness -4');
      } else {
        setStats(-12, 0, 0, 0);
        next.karma = clamp0100((next.karma ?? 50) - 8);
        pushLog('I argued with my father after our talk.', 'bad');
        resultToast = makeToast('Tense Evening', '⚠️', 'Happiness -12');
      }
      break;
    }
    case 'sibling_spat': {
      if (effectiveChoice === 'attack') {
        setStats(-5, -4, 0, 0);
        pushLog('I fought my sibling over a birthday present.', 'bad');
        resultToast = makeToast('Big Scuffle', '🥊', 'Health -4 · Happiness -5');
      } else if (effectiveChoice === 'complain') {
        setStats(2, 0, 1, 0);
        pushLog('I complained to my mother about my sibling taking my present.', 'normal');
        resultToast = makeToast('Mother Stepped In', '🗣️', 'Happiness +2');
      } else if (effectiveChoice === 'apologize') {
        setStats(7, 0, 2, 0);
        next.karma = clamp0100((next.karma ?? 50) + 5);
        pushLog('I shared my present with my sibling and apologized.', 'good');
        resultToast = makeToast('Peacekeeper', '🤝', 'Happiness +7 · Smarts +2');
      } else {
        setStats(-4, 0, 0, 0);
        pushLog('I insulted my sibling over a present.', 'bad');
        resultToast = makeToast('Cold Shoulder', '😒', 'Happiness -4');
      }
      break;
    }
    case 'bully_event': {
      const bully = String(popup.meta?.bully ?? 'a classmate');
      if (effectiveChoice === 'nothing') {
        setStats(-7, 0, 0, 0);
        pushLog(`I was bullied by my classmate, ${bully}. I decided not to do anything about it.`, 'bad');
        resultToast = makeToast('Walked Away', '😔', 'Happiness -7');
      } else if (effectiveChoice === 'attack') {
        const won = next.stats.health >= 60 && rng() < 0.6;
        setStats(won ? 6 : -8, won ? -2 : -10, 0, 0);
        pushLog(won ? `I stood up to ${bully} and won the scuffle.` : `I fought ${bully} and got hurt badly.`, won ? 'good' : 'bad');
        resultToast = makeToast(won ? 'Stood Tall!' : 'Rough Day', won ? '💪' : '🩹', won ? 'Happiness +6' : 'Health -10');
      } else if (effectiveChoice === 'report') {
        setStats(3, 0, 3, 0);
        pushLog(`I reported ${bully} to the principal.`, 'good');
        resultToast = makeToast('Reported', '📋', 'Smarts +3 · Happiness +3');
      } else {
        setStats(8, 0, 0, 0);
        pushLog(`I told my older sibling about ${bully} and they sorted it out.`, 'good');
        resultToast = makeToast('Backup Called', '🛡️', 'Happiness +8');
      }
      break;
    }
    case 'new_friend': {
      const fName = String(popup.meta?.fName ?? 'Lethabo');
      const isFemale = Boolean(popup.meta?.isFemale);
      if (effectiveChoice === 'accept') {
        next.contacts = [
          ...(next.contacts ?? []),
          {
            id: `fr_${Date.now()}_${Math.floor(rng() * 1000)}`,
            name: fName,
            relation: 'Friend',
            group: 'Friends',
            status: 60,
            alive: true,
            ageOffset: 0,
            age: next.age,
            gender: isFemale ? 'Female' : 'Male',
            closeness: 60,
          },
        ];
        setStats(9, 0, 0, 0);
        pushLog(`I became friends with ${fName}.`, 'good');
        resultToast = makeToast('Friendo', '🤝', `You and ${fName} are now friends! Happiness +9`);
      } else {
        setStats(-3, 0, 0, 0);
        pushLog(`I turned down ${fName}'s offer to be friends.`, 'normal');
        resultToast = makeToast('Not Happening', '🙅', `You rejected ${fName}.`);
      }
      break;
    }
    case 'best_friend_ask': {
      const targetId = String(popup.meta?.targetId ?? '');
      const targetName = String(popup.meta?.targetName ?? 'my friend');
      if (effectiveChoice === 'agree' && targetId) {
        next.bestFriendIds = Array.from(new Set([...(next.bestFriendIds ?? []), targetId]));
        achSet.add('best_friends_forever');
        setStats(12, 0, 0, 0);
        pushLog(`${targetName} and I became Best Friends!`, 'milestone');
        resultToast = makeToast('Besties!', '💛', `You and ${targetName} are now Best Friends!`);
      } else {
        setStats(-2, 0, 0, 0);
        pushLog(`I kept things normal with ${targetName}.`, 'normal');
        resultToast = makeToast('Just Friends', '🙂', 'Nothing changed.');
      }
      break;
    }
    case 'magic_unlock': {
      if (effectiveChoice === 'go') {
        next.magicLessonsUnlocked = true;
        next.magicSkill = Math.max(next.magicSkill ?? 0, 5);
        achSet.add('magic_unlocked');
        setStats(10, 0, 5, 0);
        pushLog('I discovered secret Magic Lessons! Now available under Activities → Mind & Body → Magic Lessons.', 'milestone');
        resultToast = makeToast('Magical Secrets', '🪄', 'Unlocked under Activities → Mind & Body!');
      } else {
        pushLog('I ignored the strange sign advertising magic lessons.', 'normal');
        resultToast = makeToast('Walked Past', '🌲', 'Maybe another lifetime...');
      }
      break;
    }
    case 'movie_debate': {
      const delta = effectiveChoice === 'comedy' ? 6 : effectiveChoice === 'action' ? 4 : 3;
      setStats(delta, 0, 2, 0);
      pushLog(`I argued with friends that ${effectiveChoice} movies are the best.`, 'good');
      resultToast = makeToast('Movie Debate', '🎬', `Happiness +${delta} · Smarts +2`);
      break;
    }
    case 'load_shedding': {
      if (effectiveChoice === 'braai') {
        setStats(9, 0, 0, 0);
        pushLog('During load shedding, my family had a braai under the stars.', 'good');
        resultToast = makeToast('Kasi Classic', '🔥', 'Happiness +9');
      } else if (effectiveChoice === 'study') {
        setStats(1, 0, 7, 0);
        pushLog('I studied by candlelight during load shedding.', 'good');
        resultToast = makeToast('Knowledge is Power', '🕯️', 'Smarts +7');
      } else {
        setStats(3, 5, 0, 0);
        pushLog('I went to sleep early during Stage 4 load shedding.', 'normal');
        resultToast = makeToast('Power Nap', '😴', 'Health +5 · Happiness +3');
      }
      break;
    }
    case 'tree_climb': {
      if (effectiveChoice === 'climb') {
        const fell = rng() < 0.35;
        if (fell) {
          setStats(-6, -12, 0, 0);
          pushLog('I climbed the marula tree and slipped off a branch.', 'bad');
          resultToast = makeToast('Ouch!', '🩹', 'Health -12 · Happiness -6');
        } else {
          setStats(10, 4, 0, 0);
          pushLog('I climbed to the top of the marula tree and saw the whole town!', 'good');
          resultToast = makeToast('Sky High', '🌳', 'Happiness +10 · Health +4');
        }
      } else {
        setStats(1, 0, 2, 0);
        pushLog('I stayed safely on the ground instead of climbing the tree.', 'normal');
        resultToast = makeToast('Safe Choice', '🙂', 'Smarts +2');
      }
      break;
    }
    default:
      pushLog(popup.body, 'normal');
      break;
  }

  next.unlockedAchievements = Array.from(achSet);
  return { state: next, resultToast };
}

export function resolveEyeExam<T extends IntegrationSimLike>(
  sim: T,
  outcome: 'pass' | 'contacts' | 'glasses'
): { state: T; msg: string } {
  const next: T = structuredClone(sim);
  const exam = next.pendingEyeExam;
  next.pendingEyeExam = null;
  next.eyeExamCooldownYears = 5;

  if (outcome === 'pass') {
    next.stats.happiness = clamp0100(next.stats.happiness + 4);
    next.logs.push({
      id: `log_eye_pass_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `Age ${next.age}: I passed my eye exam.`,
      tone: 'good',
    });
    return { state: next, msg: 'Passed your eye exam! Sharp eyes.' };
  }

  const achSet = new Set<string>(next.unlockedAchievements ?? []);
  achSet.add('fail_eye_exam');
  next.unlockedAchievements = Array.from(achSet);

  if (outcome === 'contacts') {
    const cost = exam?.adultCost ?? (next.age >= 18 ? 1800 : 0);
    if (cost > 0) {
      next.money = Math.round(next.money - cost);
    }
    next.logs.push({
      id: `log_eye_cont_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `Age ${next.age}: I failed my eye exam and got contact lenses${cost > 0 ? ` (-R${cost.toLocaleString('en-ZA')})` : ' (parents paid)'}.`,
      tone: 'normal',
    });
    return { state: next, msg: 'Got contact lenses — Looks unchanged.' };
  }

  next.wearsGlasses = true;
  next.stats.looks = clamp0100(next.stats.looks - 3);
  next.logs.push({
    id: `log_eye_glass_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `Age ${next.age}: I failed my eye exam and settled for glasses.`,
    tone: 'normal',
  });
  return { state: next, msg: 'Settled for glasses (Looks -3).' };
}

export function practiceMagicLesson<T extends IntegrationSimLike>(
  sim: T,
  rng: () => number = Math.random
): { state: T; ok: boolean; msg: string } {
  if (!sim.magicLessonsUnlocked) {
    return { state: sim, ok: false, msg: 'Magic Lessons are locked. Watch for a strange wooden sign as you grow up!' };
  }
  const cd = sim.eventCooldowns ?? {};
  if ((cd.magic_lesson_year ?? -1) > sim.age) {
    return { state: sim, ok: false, msg: 'You already attended a magic lesson this year. Grow Age to practice again.' };
  }
  const next: T = structuredClone(sim);
  next.eventCooldowns = { ...(next.eventCooldowns ?? {}), magic_lesson_year: next.age + 1 };
  const gain = 6 + Math.floor(rng() * 8);
  next.magicSkill = clamp0100((next.magicSkill ?? 0) + gain);
  next.stats.happiness = clamp0100(next.stats.happiness + 5);
  next.stats.smarts = clamp0100(next.stats.smarts + 2);
  const line = pick(MAGIC_LESSON_LINES, rng);
  next.logs.push({
    id: `log_magic_${Date.now()}_${Math.floor(rng() * 1000)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `Age ${next.age}: ${line} (Magic Skill: ${next.magicSkill}%)`,
    tone: 'good',
  });
  return { state: next, ok: true, msg: `${line} (Magic: ${next.magicSkill}%)` };
}
