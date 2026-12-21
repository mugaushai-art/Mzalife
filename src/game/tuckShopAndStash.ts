import { DrugDef, DrugId } from './streetWorld';
import { formatAgeLabel } from './simEvents';
import {
  computeAddictionGain,
  formatAddictionGainNote,
} from './traitsAndAddiction';

export type TuckCategory = 'food' | 'smoking' | 'daily';

export type TuckItemId =
  | 'coke_500ml'
  | 'fanta_orange'
  | 'stoney_ginger'
  | 'bread_loaf'
  | 'simba_chips'
  | 'sweets_lollipop'
  | 'noodles_2min'
  | 'russians_chips'
  | 'ice_cream'
  | 'airtime_20'
  | 'airtime_50'
  | 'airtime_100'
  | 'candles'
  | 'matches_lighter'
  | 'batteries_aa'
  | 'soap'
  | 'washing_powder'
  | 'paraffin'
  | 'rolling_papers'
  | 'filter_tips'
  | 'cigarettes_box'
  | 'single_cig'
  | 'grinder'
  | 'pipe';

export interface TuckShopItem {
  id: TuckItemId;
  name: string;
  emoji: string;
  category: TuckCategory;
  price: number;
  qtyPerBuy: number;
  oneTime?: boolean;
  instantConsume?: boolean;
  description: string;
  stock: number;
  effects?: {
    happiness?: number;
    health?: number;
    hunger?: number;
    hygiene?: number;
    airtime?: number;
    stress?: number;
    smokingAddiction?: number;
  };
}

export const TUCK_SHOP_ITEMS: TuckShopItem[] = [
  // FOOD & DRINKS
  { id: 'coke_500ml', name: 'Coke 500ml', emoji: '🥤', category: 'food', price: 22, qtyPerBuy: 1, instantConsume: true, stock: 24, description: 'Ice-cold fizzy drink · Happiness +5, Health -1', effects: { happiness: 5, health: -1 } },
  { id: 'fanta_orange', name: 'Fanta Orange', emoji: '🍊', category: 'food', price: 22, qtyPerBuy: 1, instantConsume: true, stock: 18, description: 'Sweet orange refreshment · Happiness +5', effects: { happiness: 5 } },
  { id: 'stoney_ginger', name: 'Stoney Ginger Beer', emoji: '🫚', category: 'food', price: 20, qtyPerBuy: 1, instantConsume: true, stock: 16, description: 'Sharp spicy kick · Happiness +5', effects: { happiness: 5 } },
  { id: 'bread_loaf', name: 'Bread Loaf', emoji: '🍞', category: 'food', price: 18, qtyPerBuy: 1, instantConsume: true, stock: 15, description: 'Fresh Albany/Sasko loaf · Hunger -20', effects: { hunger: -20 } },
  { id: 'simba_chips', name: 'Chips (Simba)', emoji: '🥔', category: 'food', price: 15, qtyPerBuy: 1, instantConsume: true, stock: 30, description: 'Smoked Beef flavour · Happiness +5, Hunger -10', effects: { happiness: 5, hunger: -10 } },
  { id: 'sweets_lollipop', name: 'Sweets / Lollipop', emoji: '🍭', category: 'food', price: 5, qtyPerBuy: 1, instantConsume: true, stock: 50, description: 'Quick sugar fix · Happiness +2', effects: { happiness: 2 } },
  { id: 'noodles_2min', name: 'Noodles (2min)', emoji: '🍜', category: 'food', price: 12, qtyPerBuy: 1, instantConsume: true, stock: 40, description: 'Hot Maggi/Indomie cup · Hunger -15', effects: { hunger: -15 } },
  { id: 'russians_chips', name: 'Russians / Vienna + Chips', emoji: '🌭', category: 'food', price: 35, qtyPerBuy: 1, instantConsume: true, stock: 14, description: 'Classic kasi slap chips combo · Happiness +10, Hunger -30', effects: { happiness: 10, hunger: -30 } },
  { id: 'ice_cream', name: 'Ice Cream', emoji: '🍦', category: 'food', price: 25, qtyPerBuy: 1, instantConsume: true, stock: 12, description: 'Cool treat on a hot day · Happiness +8', effects: { happiness: 8 } },

  // SMOKING STUFF
  { id: 'rolling_papers', name: 'Rolling Papers (Rizla)', emoji: '📄', category: 'smoking', price: 25, qtyPerBuy: 20, stock: 25, description: 'Pack of 20 papers · NEEDED to roll dagga/weed' },
  { id: 'filter_tips', name: 'Filter Tips', emoji: '🧻', category: 'smoking', price: 15, qtyPerBuy: 20, stock: 25, description: 'Pack of 20 roach cards · Improves roll (+8% chance)' },
  { id: 'matches_lighter', name: 'Lighter / Matches', emoji: '🔥', category: 'smoking', price: 15, qtyPerBuy: 1, stock: 40, description: 'NEEDED to light up joints & cigarettes' },
  { id: 'cigarettes_box', name: 'Cigarettes (Box of 20)', emoji: '🚬', category: 'smoking', price: 55, qtyPerBuy: 20, stock: 20, description: 'Box of 20 · Smoke directly at home (Stress -10, Health -3)' },
  { id: 'single_cig', name: 'Single Cigarette (Loose)', emoji: '🚬', category: 'smoking', price: 5, qtyPerBuy: 1, stock: 60, description: 'Buy 1 loose cig for R5' },
  { id: 'grinder', name: 'Grinder', emoji: '⚙️', category: 'smoking', price: 80, qtyPerBuy: 1, oneTime: true, stock: 6, description: 'One-time buy · +20% rolling success chance forever' },
  { id: 'pipe', name: 'Pipe', emoji: '🪈', category: 'smoking', price: 120, qtyPerBuy: 1, oneTime: true, stock: 5, description: 'One-time buy · Alternative to rolling papers' },

  // DAILY NEEDS
  { id: 'airtime_20', name: 'Airtime R20', emoji: '📱', category: 'daily', price: 20, qtyPerBuy: 20, instantConsume: true, stock: 99, description: 'Adds +R20 Airtime (needed for YouTube tutorials)', effects: { airtime: 20 } },
  { id: 'airtime_50', name: 'Airtime R50', emoji: '📱', category: 'daily', price: 50, qtyPerBuy: 50, instantConsume: true, stock: 99, description: 'Adds +R50 Airtime (data & calls)', effects: { airtime: 50 } },
  { id: 'airtime_100', name: 'Airtime R100', emoji: '📱', category: 'daily', price: 100, qtyPerBuy: 100, instantConsume: true, stock: 99, description: 'Adds +R100 Airtime bundle', effects: { airtime: 100 } },
  { id: 'candles', name: 'Candles', emoji: '🕯️', category: 'daily', price: 15, qtyPerBuy: 1, stock: 30, description: 'Needed if load shedding cuts your lights' },
  { id: 'batteries_aa', name: 'Batteries AA', emoji: '🔋', category: 'daily', price: 30, qtyPerBuy: 1, stock: 20, description: 'For remotes, torches & radios' },
  { id: 'soap', name: 'Soap', emoji: '🧼', category: 'daily', price: 25, qtyPerBuy: 1, instantConsume: true, stock: 22, description: 'Sunlight / Dettol bar · Hygiene +10', effects: { hygiene: 10 } },
  { id: 'washing_powder', name: 'Washing Powder', emoji: '🧺', category: 'daily', price: 40, qtyPerBuy: 1, instantConsume: true, stock: 16, description: 'Omo / Sunlight laundry pack · Hygiene +10', effects: { hygiene: 10 } },
  { id: 'paraffin', name: 'Paraffin', emoji: '⛽', category: 'daily', price: 35, qtyPerBuy: 1, stock: 15, description: 'For heater & stove backup' },
];

export interface HallucinationChoice {
  id: string;
  label: string;
  sublabel: string;
  happiness?: number;
  health?: number;
  addiction?: number;
  rep?: number;
  relationship?: number;
  outcomeText: string;
}

export interface HallucinationEvent {
  id: 'walls_talking' | 'flying_tv' | 'neighbours_watching';
  title: string;
  emoji: string;
  story: string;
  choices: HallucinationChoice[];
}

export const HALLUCINATION_EVENTS: HallucinationEvent[] = [
  {
    id: 'walls_talking',
    title: 'THE WALLS ARE TALKING',
    emoji: '🌀',
    story: 'The walls in your flat start breathing in and out. You swear you hear whispered voices calling your name from behind the paint.',
    choices: [
      { id: 'laugh_off', label: 'Laugh It Off', sublabel: 'Happiness +5, Addiction +5%', happiness: 5, addiction: 5, outcomeText: 'You crack up laughing at the ceiling until the room calms down.' },
      { id: 'panic_run', label: 'Panic & Run Outside', sublabel: 'Neighbours see you · Rep -5, Health -5', rep: -5, health: -5, outcomeText: 'You sprint into the street barefoot! Neighbours whisper and stare in shock.' },
      { id: 'call_friend', label: 'Call A Friend', sublabel: 'Friend calms you · Relationship +5', relationship: 5, happiness: 3, outcomeText: 'Your friend laughs, talks you through it, and tells you to drink water.' },
    ],
  },
  {
    id: 'flying_tv',
    title: 'THE FLYING TV',
    emoji: '📺',
    story: 'Your TV looks like it is floating off the stand. Through the static, you swear you see your late gogo waving warmly at you.',
    choices: [
      { id: 'talk_gogo', label: 'Talk To Gogo', sublabel: 'Emotional scene · Happiness +10, Health +5', happiness: 10, health: 5, outcomeText: 'You cry happy tears telling Gogo about your life. It feels deeply comforting.' },
      { id: 'turn_off_sleep', label: 'Turn Off TV & Sleep', sublabel: 'Trip ends · Health +10', health: 10, happiness: 4, outcomeText: 'You unplug the TV, drink water, and pass out peacefully. Trip ends.' },
      { id: 'smoke_more', label: 'Smoke More', sublabel: 'Addiction +15%, Health -15 (Trip worsens)', addiction: 15, health: -15, happiness: -5, outcomeText: 'You light another one and sink way too deep into the couch. Heart racing!' },
    ],
  },
  {
    id: 'neighbours_watching',
    title: 'THE NEIGHBOURS ARE WATCHING',
    emoji: '👀',
    story: 'You are convinced your neighbours are staring right through your window with binoculars taking notes on every move you make.',
    choices: [
      { id: 'hide_curtains', label: 'Close All Curtains & Hide', sublabel: 'Happiness -5, Addiction +5%', happiness: -5, addiction: 5, outcomeText: 'You peek through a tiny crack in the curtains for an hour in pure paranoia.' },
      { id: 'knock_door', label: "Go Knock On Neighbour's Door", sublabel: 'Rep -10 · Awkward scene', rep: -10, happiness: -6, outcomeText: 'Neighbour opens squinting: "Are you okay? You reek like weed!" Whole block talks.' },
      { id: 'loud_music', label: 'Blast Amapiano & Chill', sublabel: 'Stress -10, Happiness +6', happiness: 6, outcomeText: 'You turn up the volume, sip water, and forget all about the window.' },
    ],
  },
];

export interface StashHostSim {
  alive: boolean;
  age: number;
  months?: number;
  money: number;
  stats: {
    happiness: number;
    health: number;
    smarts: number;
    looks: number;
  };
  streetCred?: number;
  drugStash?: Partial<Record<DrugId, number>>;
  drugAddiction?: number;
  weedAddiction?: number;
  smokingAddiction?: number;
  addictionProneness?: number;
  completedRehabCount?: number;
  rehabMonthsRemaining?: number;
  usedSubstanceThisTurn?: boolean;
  tuckInventory?: Partial<Record<TuckItemId, number>>;
  readyJoints?: number;
  readyJointsWeak?: number; // crooked rolls (-20% effect)
  rollingSkill?: number;
  airtime?: number;
  hygiene?: number;
  hunger?: number;
  stress?: number;
  consecutiveSmokes?: number;
  pendingHallucination?: HallucinationEvent | null;
  deathCause?: string | null;
  logs: {
    id: string;
    age: number;
    months?: number;
    text: string;
    tone: 'normal' | 'good' | 'bad' | 'milestone';
  }[];
  contacts?: {
    id: string;
    name: string;
    relation: string;
    group?: string;
    status: number;
    alive?: boolean;
  }[];
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function getRollingSkillTier(skill: number): { label: string; color: string; desc: string } {
  if (skill >= 80) return { label: 'Master Roller', color: 'text-amber-300', desc: 'Everyone asks you to roll for them' };
  if (skill >= 50) return { label: 'Good', color: 'text-emerald-300', desc: 'You roll clean' };
  if (skill >= 20) return { label: 'Okay', color: 'text-sky-300', desc: 'You can roll but it is loose' };
  if (skill > 0) return { label: 'Beginner', color: 'text-orange-300', desc: 'You waste a lot' };
  return { label: 'Clueless', color: 'text-rose-400', desc: "You can't roll at all" };
}

export function getTuckQty(sim: StashHostSim, itemId: TuckItemId): number {
  return sim.tuckInventory?.[itemId] ?? 0;
}

export function buyTuckItem<T extends StashHostSim>(
  prev: T,
  itemId: TuckItemId
): { ok: boolean; state: T; msg: string } {
  const def = TUCK_SHOP_ITEMS.find((i) => i.id === itemId);
  if (!def) return { ok: false, state: prev, msg: 'Item not found.' };
  const inv = { ...(prev.tuckInventory ?? {}) };
  if (def.oneTime && (inv[itemId] ?? 0) >= 1) {
    return { ok: false, state: prev, msg: `You already own a ${def.name}.` };
  }
  if (prev.money < def.price) {
    return { ok: false, state: prev, msg: `Not enough cash! Need R${def.price} for ${def.name}.` };
  }

  const next: T = {
    ...prev,
    money: prev.money - def.price,
    stats: { ...prev.stats },
    tuckInventory: { ...inv },
    logs: [...prev.logs],
  };

  if (def.instantConsume && def.effects) {
    if (def.effects.happiness) next.stats.happiness = clamp(next.stats.happiness + def.effects.happiness);
    if (def.effects.health) next.stats.health = clamp(next.stats.health + def.effects.health);
    if (def.effects.hunger) next.hunger = clamp((next.hunger ?? 40) + def.effects.hunger);
    if (def.effects.hygiene) next.hygiene = clamp((next.hygiene ?? 75) + def.effects.hygiene);
    if (def.effects.airtime) next.airtime = (next.airtime ?? 0) + def.effects.airtime;
  } else {
    next.tuckInventory![itemId] = (next.tuckInventory![itemId] ?? 0) + def.qtyPerBuy;
  }

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const extra =
    itemId === 'rolling_papers'
      ? ` (+20 papers added to Home Inventory)`
      : itemId === 'cigarettes_box'
      ? ` (+20 cigarettes added to Home Inventory)`
      : itemId === 'filter_tips'
      ? ` (+20 filter tips added to Home Inventory)`
      : itemId === 'matches_lighter'
      ? ` (Ready to light up at Home!)`
      : itemId === 'grinder'
      ? ` (+20% Rolling Skill success bonus!)`
      : itemId === 'pipe'
      ? ` (Alternative to rolling papers!)`
      : def.effects?.airtime
      ? ` (Airtime now R${next.airtime})`
      : '';

  const logMsg = `Bought ${def.name} (R${def.price}) from Tuck Shop.${extra}`;
  next.logs.push({
    id: `log_tuck_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${def.emoji} ${logMsg}`,
    tone: 'normal',
  });

  return { ok: true, state: next, msg: logMsg };
}

export interface RollOutcomeResult<T> {
  ok: boolean;
  outcome: 'blocked' | 'perfect' | 'okay' | 'fail' | 'critical_fail';
  state: T;
  title: string;
  msg: string;
  skillBefore: number;
  skillAfter: number;
}

export function rollJointAttempt<T extends StashHostSim>(
  prev: T,
  useFilter = false,
  rng: () => number = Math.random
): RollOutcomeResult<T> {
  const skillBefore = clamp(prev.rollingSkill ?? 0);
  const weedQty = Number((prev.drugStash?.weed ?? 0).toFixed(2));
  const papers = getTuckQty(prev, 'rolling_papers');
  const pipes = getTuckQty(prev, 'pipe');
  const filters = getTuckQty(prev, 'filter_tips');
  const hasGrinder = getTuckQty(prev, 'grinder') >= 1;

  if (weedQty < 0.5) {
    return {
      ok: false,
      outcome: 'blocked',
      state: prev,
      title: 'Need Dagga/Weed',
      msg: 'You do not have enough Dagga/Weed in your Home Stash. Go to Street Plug to buy some.',
      skillBefore,
      skillAfter: skillBefore,
    };
  }
  if (papers < 1 && pipes < 1) {
    return {
      ok: false,
      outcome: 'blocked',
      state: prev,
      title: 'Missing Rolling Papers!',
      msg: '❌ You have no Rolling Papers! Go to Tuck Shop and buy some. You cannot smoke weed without papers.',
      skillBefore,
      skillAfter: skillBefore,
    };
  }

  const next: T = {
    ...prev,
    drugStash: { ...(prev.drugStash ?? {}) },
    tuckInventory: { ...(prev.tuckInventory ?? {}) },
    logs: [...prev.logs],
  };

  // Using a pipe skips paper consumption!
  const usingPipe = papers < 1 && pipes >= 1;
  if (!usingPipe) {
    next.tuckInventory!.rolling_papers = Math.max(0, papers - 1);
  }
  let filterBonus = 0;
  if (useFilter && filters > 0) {
    next.tuckInventory!.filter_tips = filters - 1;
    filterBonus = 8;
  }

  const grinderBonus = hasGrinder ? 20 : 0;
  const roll = rng() * 100;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);

  // Determine outcome from Rolling Skill
  let outcome: 'perfect' | 'okay' | 'fail' | 'critical_fail';
  if (skillBefore === 0 && roll < 30) {
    outcome = 'critical_fail';
  } else if (skillBefore < 20) {
    const failThreshold = Math.max(15, 60 - grinderBonus - filterBonus);
    if (roll < failThreshold) outcome = 'fail';
    else if (roll < failThreshold + 25) outcome = 'okay';
    else outcome = 'perfect';
  } else if (skillBefore < 50) {
    const failThreshold = Math.max(5, 22 - grinderBonus - filterBonus);
    if (roll < failThreshold) outcome = 'fail';
    else if (roll < 70 - grinderBonus * 0.5) outcome = 'okay';
    else outcome = 'perfect';
  } else {
    const okayThreshold = Math.max(5, 18 - grinderBonus * 0.4);
    outcome = roll < okayThreshold ? 'okay' : 'perfect';
  }

  let skillGain = 2;
  let title = '';
  let msg = '';

  if (outcome === 'perfect') {
    next.drugStash!.weed = Math.max(0, Number((weedQty - 1).toFixed(2)));
    next.readyJoints = (next.readyJoints ?? 0) + 1;
    title = usingPipe ? 'Packed A Clean Pipe! 🔥' : 'Clean Roll! 🔥';
    msg = usingPipe
      ? 'You packed a clean bowl with your pipe! Ready to light up.'
      : 'You rolled a clean joint! 🔥 Perfect roll. No waste.';
  } else if (outcome === 'okay') {
    next.drugStash!.weed = Math.max(0, Number((weedQty - 1).toFixed(2)));
    next.readyJoints = (next.readyJoints ?? 0) + 1;
    next.readyJointsWeak = (next.readyJointsWeak ?? 0) + 1;
    title = 'Loose & Crooked Roll';
    msg = "It's a bit loose and crooked, but it will work. You wasted a little (-20% effect).";
  } else if (outcome === 'fail') {
    next.drugStash!.weed = Math.max(0, Number((weedQty - 0.5).toFixed(2)));
    title = 'Paper Tore! 💔';
    msg = 'You messed it up! The paper tore, weed fell everywhere. You wasted 0.5g. Practice makes perfect. Rolling Skill +2. Try again.';
  } else {
    skillGain = 5;
    next.drugStash!.weed = Math.max(0, Number((weedQty - 1).toFixed(2)));
    next.streetCred = clamp((next.streetCred ?? 10) - 2);
    title = 'CRITICAL FAIL — Canoe Roll! 😂';
    msg = 'You rolled a canoe! It burns on one side. Your friends laugh at you. Rep -2, Rolling Skill +5.';
  }

  const skillAfter = clamp(skillBefore + skillGain);
  next.rollingSkill = skillAfter;

  next.logs.push({
    id: `log_roll_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🌿 Rolling attempt — ${title} (Rolling Skill: ${skillBefore} → ${skillAfter})`,
    tone: outcome === 'perfect' ? 'good' : outcome === 'okay' ? 'normal' : 'bad',
  });

  return { ok: true, outcome, state: next, title, msg, skillBefore, skillAfter };
}

export interface SmokeOutcome<T> {
  ok: boolean;
  state: T;
  effectTitle: string;
  effectText: string;
  hallucination: HallucinationEvent | null;
}

export function smokeReadyJoint<T extends StashHostSim>(
  prev: T,
  rng: () => number = Math.random
): SmokeOutcome<T> {
  if ((prev.rehabMonthsRemaining ?? 0) > 0) {
    return {
      ok: false,
      state: prev,
      effectTitle: 'In Rehab Recovery',
      effectText: `🏥 You are in rehab (${prev.rehabMonthsRemaining} month(s) left). Smoking is blocked while recovering.`,
      hallucination: null,
    };
  }
  const joints = prev.readyJoints ?? 0;
  const lighters = getTuckQty(prev, 'matches_lighter');
  if (joints <= 0) {
    return {
      ok: false,
      state: prev,
      effectTitle: 'No Ready Joint',
      effectText: 'Roll a joint first using Dagga + Rolling Papers!',
      hallucination: null,
    };
  }
  if (lighters <= 0) {
    return {
      ok: false,
      state: prev,
      effectTitle: 'No Lighter!',
      effectText: '❌ You have no lighter! Go to Tuck Shop and buy one for R15.',
      hallucination: null,
    };
  }

  const next: T = {
    ...prev,
    stats: { ...prev.stats },
    logs: [...prev.logs],
  };

  const weakLeft = next.readyJointsWeak ?? 0;
  const isWeak = weakLeft > 0;
  next.readyJoints = joints - 1;
  if (isWeak) next.readyJointsWeak = weakLeft - 1;

  const mult = isWeak ? 0.8 : 1;
  const proneness = next.addictionProneness ?? 50;
  const relapsed = (next.completedRehabCount ?? 0) > 0;
  const weedGain = computeAddictionGain(proneness, 'weed', { relapsedAfterRehab: relapsed });
  const prevWeed = next.weedAddiction ?? next.drugAddiction ?? 0;
  next.weedAddiction = clamp(prevWeed + weedGain);
  next.drugAddiction = clamp(Math.max(next.weedAddiction, next.drugAddiction ?? 0));
  next.usedSubstanceThisTurn = true;
  next.consecutiveSmokes = (next.consecutiveSmokes ?? 0) + 1;
  const addNote = formatAddictionGainNote('Weed', weedGain, proneness, relapsed);

  const pick = rng();
  let effectTitle = '';
  let effectText = '';

  if (pick < 0.45) {
    const happy = Math.round(15 * mult);
    next.stats.happiness = clamp(next.stats.happiness + happy);
    next.stats.health = clamp(next.stats.health - 5);
    next.stress = clamp((next.stress ?? 40) - 20);
    effectTitle = 'Pure Chill 🛋️';
    effectText = `You feel relaxed. Happiness +${happy}, Health -5, Stress -20. The world feels slow.`;
  } else if (pick < 0.78) {
    const happy = Math.round(10 * mult);
    const spend = Math.min(Math.max(0, next.money), 150);
    next.money -= spend;
    next.stats.happiness = clamp(next.stats.happiness + happy);
    next.stats.health = clamp(next.stats.health - 2);
    next.hunger = clamp((next.hunger ?? 40) - 25);
    effectTitle = 'The Munchies! 🍟';
    effectText = `You get the munchies. You eat everything in the fridge. Happiness +${happy}, Money -R${spend} (snacks), Health -2.`;
  } else {
    next.stats.happiness = clamp(next.stats.happiness - 10);
    next.stats.smarts = clamp(next.stats.smarts - 2);
    next.stats.health = clamp(next.stats.health - 4);
    effectTitle = 'Paranoia Hit 👀';
    effectText = 'You get paranoid. You keep checking the window. Happiness -10, Smarts -2.';
  }

  let hallucination: HallucinationEvent | null = null;
  if (
    ((next.consecutiveSmokes ?? 0) >= 2 || (next.drugAddiction ?? 0) > 40) &&
    rng() < 0.65
  ) {
    hallucination = HALLUCINATION_EVENTS[Math.floor(rng() * HALLUCINATION_EVENTS.length)];
    next.pendingHallucination = hallucination;
  }

  effectText = `${effectText} ${addNote}`;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_smoke_joint_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🚬 You smoked Dagga/Weed at home. ${effectText} (Weed Addiction: ${next.weedAddiction}%)`,
    tone: pick < 0.78 ? 'normal' : 'bad',
  });

  return { ok: true, state: next, effectTitle, effectText, hallucination };
}

export function smokeCigaretteAtHome<T extends StashHostSim>(
  prev: T
): { ok: boolean; state: T; msg: string } {
  if ((prev.rehabMonthsRemaining ?? 0) > 0) {
    return {
      ok: false,
      state: prev,
      msg: `🏥 You are in rehab (${prev.rehabMonthsRemaining} month(s) left). Smoking is blocked while recovering.`,
    };
  }
  const lighters = getTuckQty(prev, 'matches_lighter');
  const boxCigs = getTuckQty(prev, 'cigarettes_box');
  const looseCigs = getTuckQty(prev, 'single_cig');
  if (boxCigs <= 0 && looseCigs <= 0) {
    return { ok: false, state: prev, msg: 'No cigarettes left! Go to Tuck Shop to buy a box (R55) or loose cig (R5).' };
  }
  if (lighters <= 0) {
    return { ok: false, state: prev, msg: '❌ You have no lighter! Go to Tuck Shop and buy one for R15.' };
  }

  const next: T = {
    ...prev,
    stats: { ...prev.stats },
    tuckInventory: { ...(prev.tuckInventory ?? {}) },
    logs: [...prev.logs],
  };

  if (looseCigs > 0) {
    next.tuckInventory!.single_cig = looseCigs - 1;
  } else {
    next.tuckInventory!.cigarettes_box = boxCigs - 1;
  }
  const proneness = next.addictionProneness ?? 50;
  const relapsed = (next.completedRehabCount ?? 0) > 0;
  const cigGain = computeAddictionGain(proneness, 'cigarette', { relapsedAfterRehab: relapsed });
  next.stress = clamp((next.stress ?? 40) - 10);
  next.stats.health = clamp(next.stats.health - 3);
  next.stats.happiness = clamp(next.stats.happiness + 4);
  next.smokingAddiction = clamp((next.smokingAddiction ?? 0) + cigGain);
  next.usedSubstanceThisTurn = true;

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Smoked 1 cigarette at home. Stress -10, Health -3, Happiness +4. ${formatAddictionGainNote('Cigarette', cigGain, proneness, relapsed)} (Now ${next.smokingAddiction}%).`;
  next.logs.push({
    id: `log_cig_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🚬 ${msg}`,
    tone: 'normal',
  });
  return { ok: true, state: next, msg };
}

export function throwAwayDrugFromStash<T extends StashHostSim>(
  prev: T,
  drug: DrugDef
): { ok: boolean; state: T; msg: string } {
  const count = prev.drugStash?.[drug.id] ?? 0;
  if (count <= 0) return { ok: false, state: prev, msg: `No ${drug.name} to throw away.` };
  const next: T = {
    ...prev,
    drugStash: { ...(prev.drugStash ?? {}), [drug.id]: count - 1 },
    stats: { ...prev.stats, happiness: clamp(prev.stats.happiness + 3) },
    logs: [...prev.logs],
  };
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Flushed 1 ${drug.name} down the toilet at home. (+3 Happiness)`;
  next.logs.push({
    id: `log_trash_drug_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🗑️ ${msg}`,
    tone: 'good',
  });
  return { ok: true, state: next, msg };
}

export function resolveHallucinationChoice<T extends StashHostSim>(
  prev: T,
  ev: HallucinationEvent,
  choiceId: string
): { state: T; msg: string } {
  const choice = ev.choices.find((c) => c.id === choiceId) ?? ev.choices[0];
  const next: T = {
    ...prev,
    pendingHallucination: null,
    stats: { ...prev.stats },
    logs: [...prev.logs],
  };
  if (choice.happiness) next.stats.happiness = clamp(next.stats.happiness + choice.happiness);
  if (choice.health) next.stats.health = clamp(next.stats.health + choice.health);
  if (choice.addiction) next.drugAddiction = clamp((next.drugAddiction ?? 0) + choice.addiction);
  if (choice.rep) next.streetCred = clamp((next.streetCred ?? 10) + choice.rep);
  if (choice.relationship && next.contacts && next.contacts.length > 0) {
    next.contacts = next.contacts.map((c, i) =>
      i === 0 ? { ...c, status: clamp(c.status + choice.relationship!) } : c
    );
  }
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_hall_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${ev.emoji} ${ev.title} — ${choice.outcomeText}`,
    tone: (choice.health ?? 0) >= 0 && (choice.rep ?? 0) >= 0 ? 'good' : 'bad',
  });
  return { state: next, msg: choice.outcomeText };
}

export function watchRollingTutorial<T extends StashHostSim>(
  prev: T
): { ok: boolean; state: T; msg: string } {
  const airtime = prev.airtime ?? 0;
  if (airtime < 5) {
    return {
      ok: false,
      state: prev,
      msg: 'Need at least R5 Airtime to stream the YouTube rolling tutorial! Buy Airtime at the Tuck Shop.',
    };
  }
  const before = clamp(prev.rollingSkill ?? 0);
  const after = clamp(before + 10);
  const next: T = {
    ...prev,
    airtime: airtime - 5,
    rollingSkill: after,
    logs: [...prev.logs],
  };
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `Watched YouTube Rolling Tutorial (30 mins). Used R5 Airtime. Rolling Skill: ${before} → ${after}!`;
  next.logs.push({
    id: `log_tut_roll_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 📱 ${msg}`,
    tone: 'good',
  });
  return { ok: true, state: next, msg };
}

export function askFriendToTeachRolling<T extends StashHostSim>(
  prev: T,
  friendName: string
): { ok: boolean; state: T; msg: string } {
  const before = clamp(prev.rollingSkill ?? 0);
  const after = clamp(before + 15);
  const next: T = {
    ...prev,
    rollingSkill: after,
    contacts: prev.contacts?.map((c) =>
      c.name === friendName ? { ...c, status: clamp(c.status + 5) } : c
    ),
    logs: [...prev.logs],
  };
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  const msg = `${friendName} sat down and taught you how to tuck & roll clean! Rolling Skill: ${before} → ${after}, Relationship +5.`;
  next.logs.push({
    id: `log_friend_roll_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🤝 ${msg}`,
    tone: 'good',
  });
  return { ok: true, state: next, msg };
}

export function performExtraHomeAction<T extends StashHostSim>(
  prev: T,
  action: 'shower' | 'sleep' | 'clean'
): { state: T; msg: string; tone: 'good' | 'normal' } {
  const next: T = {
    ...prev,
    stats: { ...prev.stats },
    logs: [...prev.logs],
  };
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  let msg = '';
  if (action === 'shower') {
    next.hygiene = clamp((next.hygiene ?? 70) + 25);
    next.stats.health = clamp(next.stats.health + 4);
    next.stats.happiness = clamp(next.stats.happiness + 5);
    next.stress = clamp((next.stress ?? 40) - 10);
    msg = 'Took a hot shower at home. Hygiene +25, Stress -10, Health +4.';
  } else if (action === 'sleep') {
    next.stats.health = clamp(next.stats.health + 12);
    next.stress = clamp((next.stress ?? 40) - 18);
    next.consecutiveSmokes = 0;
    msg = 'Slept deeply at home. Health +12, Stress -18, head cleared.';
  } else {
    next.hygiene = clamp((next.hygiene ?? 70) + 10);
    next.stats.happiness = clamp(next.stats.happiness + 6);
    next.stress = clamp((next.stress ?? 40) - 8);
    msg = 'Cleaned the whole house till it shined! Happiness +6, Hygiene +10.';
  }
  next.logs.push({
    id: `log_home_${action}_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🏠 ${msg}`,
    tone: 'good',
  });
  return { state: next, msg, tone: 'good' };
}
