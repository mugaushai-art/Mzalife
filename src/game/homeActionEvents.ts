import type { SimState } from './mylife';
import type { EventCardChoice, EventCardTheme } from '../components/shared/EventCardModal';

export type HomeActionKey = 'chill' | 'shower' | 'sleep' | 'cook' | 'clean';

export type HomeLocationKind = 'parents_suburbs' | 'backroom_township' | 'flat' | 'own_house';

export interface HomeActionEventChoice {
  id: string;
  label: string;
  subtitle: string;
  riskTag?: 'SAFE' | 'RISKY' | 'BOLD';
  statDelta?: {
    health?: number;
    happiness?: number;
    smarts?: number;
    looks?: number;
    money?: number;
    stress?: number;
    hygiene?: number;
    karma?: number;
  };
  relParentsDelta?: number;
  outcomeText: string;
  logTone: 'good' | 'bad' | 'normal' | 'milestone';
}

export interface HomeActionEventDef {
  id: string;
  action: HomeActionKey;
  emoji: string;
  category: string;
  title: string;
  tone: EventCardTheme;
  locations?: HomeLocationKind[];
  getStory: (kind: HomeLocationKind, homeLabel: string, sim: SimState) => string;
  choices: HomeActionEventChoice[];
}

export function isLivingWithParents(sim: Pick<SimState, 'livingPlaceId' | 'ownedHouses'>): boolean {
  const lid = sim.livingPlaceId ?? 'parents_free';
  if (lid === 'parents_free' || lid === 'parents_paid') {
    return true;
  }
  return false;
}

export function resolveHomeLocationKind(
  sim: Pick<SimState, 'livingPlaceId' | 'ownedHouses' | 'socialClass' | 'birthSocialClass'>
): HomeLocationKind {
  const lid = sim.livingPlaceId ?? 'parents_free';
  if (lid === 'backroom' || lid === 'homeless') return 'backroom_township';
  if (lid === 'shared_flat' || lid === 'one_bed_flat' || lid === 'two_bed_flat') return 'flat';
  if (lid === 'suburb_house' || lid === 'mansion') return 'own_house';
  if ((sim.ownedHouses?.length ?? 0) > 0 && lid !== 'parents_free' && lid !== 'parents_paid') {
    return 'own_house';
  }
  return 'parents_suburbs';
}

export function getHomeActionPeriodKey(sim: Pick<SimState, 'age' | 'months'>): string {
  return `${sim.age}_${sim.months ?? 0}`;
}

export function isHomeActionUsedThisPeriod(
  sim: Pick<SimState, 'age' | 'months' | 'homeActionCooldowns'>,
  action: HomeActionKey
): boolean {
  const key = getHomeActionPeriodKey(sim);
  if (!sim.homeActionCooldowns || sim.homeActionCooldowns.periodKey !== key) return false;
  return Boolean(sim.homeActionCooldowns.used[action]);
}

export function markHomeActionUsed<T extends Pick<SimState, 'age' | 'months' | 'homeActionCooldowns'>>(
  sim: T,
  action: HomeActionKey
): T {
  const key = getHomeActionPeriodKey(sim);
  const existing =
    sim.homeActionCooldowns && sim.homeActionCooldowns.periodKey === key
      ? sim.homeActionCooldowns.used
      : {};
  return {
    ...sim,
    homeActionCooldowns: {
      periodKey: key,
      used: {
        ...existing,
        [action]: true,
      },
    },
  };
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export const HOME_ACTION_EVENTS: HomeActionEventDef[] = [
  // -------------------- SLEEP --------------------
  {
    id: 'ha_sleep_amapiano',
    action: 'sleep',
    emoji: '🔊',
    category: 'HOME · 2AM NOISE',
    title: 'Neighbour Playing Amapiano At 2am',
    tone: 'money',
    getStory: (kind) =>
      kind === 'backroom_township'
        ? 'Heavy bass shakes your shack walls at 2am. Next door is blasting amapiano like it is December.'
        : kind === 'flat'
        ? 'Upstairs neighbours turned the balcony into a groove at 2am. Your bed is literally vibrating.'
        : 'Bass echoes right over the garden wall at 2am. Nobody in the house can catch a wink.',
    choices: [
      {
        id: 'knock_complain',
        label: 'Knock & complain firmly',
        subtitle: 'Risk awkwardness · Stop the noise',
        riskTag: 'RISKY',
        statDelta: { happiness: 6, stress: -10 },
        outcomeText: 'They turned the speaker down with a grumble. You finally got some sleep.',
        logTone: 'good',
      },
      {
        id: 'earplugs_sleep',
        label: 'Put earplugs in & force sleep',
        subtitle: 'Avoid drama · Rest slightly worse',
        riskTag: 'SAFE',
        statDelta: { health: 4, happiness: -2, stress: -4 },
        outcomeText: 'Muffled bass lullaby. Not ideal, but you kept the peace.',
        logTone: 'normal',
      },
      {
        id: 'join_groove',
        label: 'Go join them for a quick dance',
        subtitle: 'Happiness +12 · Health -4 tired',
        riskTag: 'BOLD',
        statDelta: { happiness: 12, health: -4, stress: -8 },
        outcomeText: 'You went over in your slops and danced till 3:30am. Best vibes, heavy morning.',
        logTone: 'milestone',
      },
    ],
  },
  {
    id: 'ha_sleep_loud_bang',
    action: 'sleep',
    emoji: '💥',
    category: 'HOME · NIGHT SOUND',
    title: 'Loud Bang Outside!',
    tone: 'danger',
    getStory: (kind) =>
      kind === 'backroom_township'
        ? 'A sharp crack echoes down the street outside your backroom door. Dogs bark furiously across the yard.'
        : 'A loud bang rings out near the driveway wall. Motion lights flick on outside your window.',
    choices: [
      {
        id: 'check_window',
        label: 'Peek through the curtain',
        subtitle: 'See what happened · Slight tension',
        riskTag: 'RISKY',
        statDelta: { smarts: 3, stress: 6 },
        outcomeText:
          'You carefully checked the gap in the curtain and noted the street looked quiet again.',
        logTone: 'normal',
      },
      {
        id: 'stay_in_bed',
        label: 'Stay in bed & lock doors',
        subtitle: 'Play it safe · Stress +4',
        riskTag: 'SAFE',
        statDelta: { health: 2, stress: 4 },
        outcomeText: 'You kept the lights off and stayed safe under the blanket until morning.',
        logTone: 'normal',
      },
      {
        id: 'call_help',
        label: 'Call parents / security / police',
        subtitle: 'Smarts +5 · Peace of mind',
        riskTag: 'SAFE',
        statDelta: { smarts: 5, stress: -6, happiness: 3 },
        outcomeText: 'A patrol swung past 10 minutes later and confirmed all was clear.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_sleep_mosquito',
    action: 'sleep',
    emoji: '🦟',
    category: 'HOME · BEDTIME',
    title: 'Mosquito Buzzing In Your Ear',
    tone: 'neutral',
    getStory: () =>
      'Bzzzzzz! Right next to your left ear every time you drift off. Switch the light on and it vanishes.',
    choices: [
      {
        id: 'slap_yourself',
        label: 'Slap yourself in the dark',
        subtitle: 'Health -2 · Happiness -8',
        riskTag: 'BOLD',
        statDelta: { health: -2, happiness: -8, stress: 5 },
        outcomeText: 'You smacked your own ear hard and the mosquito just kept laughing.',
        logTone: 'bad',
      },
      {
        id: 'spray_doom',
        label: 'Get up & spray coil / Doom',
        subtitle: 'Smarts +3 · Peaceful sleep',
        riskTag: 'SAFE',
        statDelta: { health: 5, happiness: 4, stress: -8 },
        outcomeText: 'Victory! The room smells slightly chemical, but you slept like a baby.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_sleep_derby_dream',
    action: 'sleep',
    emoji: '💭',
    category: 'HOME · NIGHTMARE',
    title: 'Soweto Derby Red Card Dream',
    tone: 'money',
    getStory: () =>
      'You dream of flashing a wrong red card in the 90th minute at FNB Stadium. 85,000 fans chase you through your pillow!',
    choices: [
      {
        id: 'wake_water',
        label: 'Wake up, drink cold water',
        subtitle: 'Stress +10 -> calmed',
        riskTag: 'SAFE',
        statDelta: { stress: 10, health: 2, happiness: -3 },
        outcomeText: 'Heart racing in the dark! At least it was only a dream. (Stress +10)',
        logTone: 'normal',
      },
      {
        id: 'laugh_it_off',
        label: 'Laugh & go back to sleep',
        subtitle: 'Happiness +4 · Stress +4',
        riskTag: 'SAFE',
        statDelta: { happiness: 4, stress: 4 },
        outcomeText: 'You shook it off and rolled over into a much calmer dream.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_sleep_loadshedding_alarm',
    action: 'sleep',
    emoji: '🔌',
    category: 'HOME · ESKOM',
    title: 'Load Shedding Killed Your Alarm',
    tone: 'money',
    getStory: () =>
      'Power cut hit overnight while your phone was at 3%. You wake up staring at sunlight blazing through the window!',
    choices: [
      {
        id: 'rush_ready',
        label: 'Jump up & sprint to get ready',
        subtitle: 'Stress +8 · Barely made it',
        riskTag: 'RISKY',
        statDelta: { stress: 8, health: -2, smarts: 2 },
        outcomeText: 'Cold face wash, mismatched socks, made it just in time.',
        logTone: 'normal',
      },
      {
        id: 'accept_late',
        label: 'Accept the late morning calmly',
        subtitle: 'Happiness +5 · Low stress',
        riskTag: 'SAFE',
        statDelta: { happiness: 5, stress: -4 },
        outcomeText: 'Blamed Eskom cleanly and arrived with your sanity intact.',
        logTone: 'good',
      },
    ],
  },

  // -------------------- CLEAN --------------------
  {
    id: 'ha_clean_cockroach',
    action: 'clean',
    emoji: '🪳',
    category: 'HOME · CHORES',
    title: 'Giant Cockroach Under The Fridge!',
    tone: 'money',
    getStory: () =>
      'You shift the fridge to sweep underneath and a massive flying cockroach shoots straight toward your toes!',
    choices: [
      {
        id: 'spray_doom',
        label: 'Blast it with Doom',
        subtitle: 'Happiness +8 · Clean victory',
        riskTag: 'SAFE',
        statDelta: { happiness: 8, hygiene: 10 },
        outcomeText: 'Direct hit! Kitchen spotless and safe again.',
        logTone: 'good',
      },
      {
        id: 'step_on_it',
        label: 'Brave it & step on it',
        subtitle: 'Happiness +10 · Fearless',
        riskTag: 'BOLD',
        statDelta: { happiness: 10, hygiene: 6 },
        outcomeText: 'Crunch! Champion of the house. +10 Happiness!',
        logTone: 'milestone',
      },
      {
        id: 'run_call_mom',
        label: 'Scream, run & call mom',
        subtitle: 'Happiness -5 · Scared stiff',
        riskTag: 'SAFE',
        statDelta: { happiness: -5, stress: 8 },
        outcomeText: 'Everyone laughed at you standing on the dining chair. (Happiness -5)',
        logTone: 'bad',
      },
    ],
  },
  {
    id: 'ha_clean_slip',
    action: 'clean',
    emoji: '🧽',
    category: 'HOME · ACCIDENT',
    title: 'Slipped On The Wet Floor!',
    tone: 'danger',
    getStory: () =>
      'Freshly mopped tiles looked harmless until your left foot hit maximum velocity. Feet in the air, dignity on the floor.',
    choices: [
      {
        id: 'ice_up',
        label: 'Rub your back & lay down',
        subtitle: 'Health -8 · Happiness -5',
        riskTag: 'SAFE',
        statDelta: { health: -8, happiness: -5 },
        outcomeText: 'Oof! Your hip is bruised, but the tiles shine like glass.',
        logTone: 'bad',
      },
      {
        id: 'laugh_clean',
        label: 'Laugh it off & finish mopping',
        subtitle: 'Health -6 · Hygiene +8',
        riskTag: 'BOLD',
        statDelta: { health: -6, happiness: -2, hygiene: 8 },
        outcomeText: 'Sore knee, zero quit. Even wiped the spot you skidded on.',
        logTone: 'normal',
      },
    ],
  },
  {
    id: 'ha_clean_found_r50',
    action: 'clean',
    emoji: '💵',
    category: 'HOME · LUCKY FIND',
    title: 'Found R50 Under The Couch!',
    tone: 'family',
    getStory: () =>
      'Reaching deep behind the cushions for crumbs, your fingers hit a crisp R50 note and an old family photo!',
    choices: [
      {
        id: 'keep_smile',
        label: 'Pocket the R50 & smile at photo',
        subtitle: '+R50 · Happiness +12',
        riskTag: 'SAFE',
        statDelta: { money: 50, happiness: 12 },
        outcomeText: 'Best cleaning day ever! +R50 found and warm memories unlocked.',
        logTone: 'milestone',
      },
      {
        id: 'share_snack',
        label: 'Buy bread & treats for house',
        subtitle: '+R50 · Karma +8 · Happy +10',
        riskTag: 'SAFE',
        statDelta: { money: 50, karma: 8, happiness: 10 },
        outcomeText: 'Turned couch treasure into good energy for the whole home.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_clean_vase',
    action: 'clean',
    emoji: '🏺',
    category: 'HOME · OOPS',
    title: "Broke Mom's Favourite Vase!",
    tone: 'danger',
    locations: ['parents_suburbs'],
    getStory: () =>
      'Your elbow clipped the side table while dusting. Shattered ceramic everywhere — the exact vase Mom loves most.',
    choices: [
      {
        id: 'tell_truth',
        label: 'Tell the truth immediately',
        subtitle: 'Parents Rel +10 honesty · Smart move',
        riskTag: 'SAFE',
        statDelta: { karma: 10, happiness: 3 },
        relParentsDelta: 10,
        outcomeText: 'Mom sighed, hugged you, and respected your honesty (+10 Parents Rel).',
        logTone: 'good',
      },
      {
        id: 'hide_it',
        label: 'Sweep pieces & hide it',
        subtitle: 'Parents Rel -15 if caught',
        riskTag: 'RISKY',
        statDelta: { stress: 12, happiness: -6 },
        relParentsDelta: -15,
        outcomeText: 'She noticed the empty table within an hour. Serious lecture (-15 Parents Rel).',
        logTone: 'bad',
      },
    ],
  },
  {
    id: 'ha_clean_spider',
    action: 'clean',
    emoji: '🕷️',
    category: 'HOME · CHORES',
    title: 'Massive Spider In The Corner!',
    tone: 'money',
    getStory: () =>
      'You look up at the ceiling corner and freeze. A palm-sized rain spider is staring right back at you.',
    choices: [
      {
        id: 'cup_outside',
        label: 'Trap in cup & release outside',
        subtitle: 'Karma +8 · Happiness +6',
        riskTag: 'BOLD',
        statDelta: { karma: 8, happiness: 6 },
        outcomeText: 'Steady hands! You escorted your 8-legged tenant gently out the door.',
        logTone: 'good',
      },
      {
        id: 'broom_battle',
        label: 'Use the long broom nervously',
        subtitle: 'Stress +6 · Room clear',
        riskTag: 'SAFE',
        statDelta: { stress: 6, hygiene: 6 },
        outcomeText: 'Wild swinging ensued, ceiling dusted, spider retreated forever.',
        logTone: 'normal',
      },
    ],
  },

  // -------------------- COOK --------------------
  {
    id: 'ha_cook_pap_burns',
    action: 'cook',
    emoji: '🔥',
    category: 'HOME · KITCHEN',
    title: 'Pap Burns & Smoke Alarm Screams!',
    tone: 'danger',
    getStory: () =>
      'You checked your phone for two minutes and black smoke poured out the pot. The smoke alarm is going crazy!',
    choices: [
      {
        id: 'fan_windows',
        label: 'Fan smoke & scrape burnt bottom',
        subtitle: 'Save dinner · Slight stress',
        riskTag: 'SAFE',
        statDelta: { health: 2, stress: 6, happiness: -2 },
        outcomeText: 'Top half was still edible, though the kitchen smelled like charcoal.',
        logTone: 'normal',
      },
      {
        id: 'order_kota',
        label: 'Toss it & order a R55 kota',
        subtitle: '-R55 · Happiness +10',
        riskTag: 'SAFE',
        statDelta: { money: -55, happiness: 10, health: 3 },
        outcomeText: 'Crisis solved with chips, polony, and atchar. Zero regrets.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_cook_neighbour_wors',
    action: 'cook',
    emoji: '🌭',
    category: 'HOME · NEIGHBOURS',
    title: 'Neighbour Smells Wors & Asks For Plate',
    tone: 'family',
    getStory: () =>
      'The smell of boerewors frying floated right across the yard. Your neighbour leans over grinning: "Eish, that smells lekker!"',
    choices: [
      {
        id: 'share_plate',
        label: 'Dish up a generous plate',
        subtitle: 'Karma +12 · Happiness +10',
        riskTag: 'SAFE',
        statDelta: { karma: 12, happiness: 10 },
        outcomeText: 'Pure ubuntu vibes! They promised to return the favour with cake next week.',
        logTone: 'milestone',
      },
      {
        id: 'polite_excuse',
        label: 'Smile & say it is just enough',
        subtitle: 'Keep full meal · Neutral',
        riskTag: 'SAFE',
        statDelta: { health: 5 },
        outcomeText: 'Awkward wave, full stomach.',
        logTone: 'normal',
      },
    ],
  },
  {
    id: 'ha_cook_loadshedding',
    action: 'cook',
    emoji: '💡',
    category: 'HOME · ESKOM',
    title: 'Load Shedding Mid-Cooking!',
    tone: 'money',
    getStory: () =>
      'Stove died dead halfway through your chicken stew. Stage 4 just dropped without warning.',
    choices: [
      {
        id: 'make_bread',
        label: 'Make peanut butter sandwiches',
        subtitle: 'Practical · Calm',
        riskTag: 'SAFE',
        statDelta: { health: 2, happiness: -2, smarts: 3 },
        outcomeText: 'Candlelit bread meal. Classic South African survival skills.',
        logTone: 'normal',
      },
      {
        id: 'braai_outside',
        label: 'Light coals & finish on braai',
        subtitle: 'Happiness +12 · Pro move',
        riskTag: 'BOLD',
        statDelta: { happiness: 12, health: 4 },
        outcomeText: 'Smoky stew over hot coals turned a power cut into a feast!',
        logTone: 'milestone',
      },
    ],
  },
  {
    id: 'ha_cook_salt',
    action: 'cook',
    emoji: '🧂',
    category: 'HOME · KITCHEN',
    title: 'Salt Lid Fell Straight In!',
    tone: 'money',
    getStory: () =>
      'One shake too hard and half the salt shaker dumped into your pot like snowfall in Sutherland.',
    choices: [
      {
        id: 'potato_trick',
        label: 'Drop raw potatoes to absorb salt',
        subtitle: 'Smarts +6 · Save meal',
        riskTag: 'SAFE',
        statDelta: { smarts: 6, health: 4, happiness: 5 },
        outcomeText: 'Kitchen wisdom worked! Meal tasted surprisingly decent.',
        logTone: 'good',
      },
      {
        id: 'eat_salty',
        label: 'Eat it anyway with 2L water',
        subtitle: 'Health -3 · Happiness -6',
        riskTag: 'BOLD',
        statDelta: { health: -3, happiness: -6 },
        outcomeText: 'Instant thirst. Your tongue is filing a complaint.',
        logTone: 'bad',
      },
    ],
  },

  // -------------------- SHOWER --------------------
  {
    id: 'ha_shower_cold',
    action: 'shower',
    emoji: '🥶',
    category: 'HOME · BATHROOM',
    title: 'Water Went Ice Cold Suddenly!',
    tone: 'danger',
    getStory: () =>
      'Mid-soap, the warm water vanished and arctic glacier water slammed your shoulders. Breath completely gone.',
    choices: [
      {
        id: 'speed_rinse',
        label: 'Scream & rinse in 15 seconds',
        subtitle: 'Health -3 · Happiness -10',
        riskTag: 'BOLD',
        statDelta: { health: -3, happiness: -10, hygiene: 15 },
        outcomeText: 'Clean, wide awake, and shivering violently! (Health -3, Happiness -10)',
        logTone: 'bad',
      },
      {
        id: 'towel_off',
        label: 'Jump out & wipe with warm towel',
        subtitle: 'Happiness -5 · Less shock',
        riskTag: 'SAFE',
        statDelta: { happiness: -5, hygiene: 8 },
        outcomeText: 'Escaped the cold trap fast, wrapped in a thick towel.',
        logTone: 'normal',
      },
    ],
  },
  {
    id: 'ha_shower_flush',
    action: 'shower',
    emoji: '🚽',
    category: 'HOME · BATHROOM',
    title: 'Someone Flushed — Pressure Dropped!',
    tone: 'money',
    getStory: () =>
      'You hear the toilet flush down the passage. Suddenly the shower turns into a weak boiling trickle.',
    choices: [
      {
        id: 'yell_house',
        label: 'Shout down the hallway!',
        subtitle: 'Classic home energy · Stress -4',
        riskTag: 'BOLD',
        statDelta: { happiness: 3, stress: -4 },
        outcomeText: '"WHO FLUSHED?!" Silence echoed back, then giggles.',
        logTone: 'normal',
      },
      {
        id: 'wait_calmly',
        label: 'Step back & wait calmly',
        subtitle: 'Hygiene +12 · Zero drama',
        riskTag: 'SAFE',
        statDelta: { hygiene: 12, stress: -6 },
        outcomeText: 'Water returned to normal and you finished your shower peacefully.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_shower_singing',
    action: 'shower',
    emoji: '🎤',
    category: 'HOME · FUNNY',
    title: 'Whole House Heard You Singing!',
    tone: 'family',
    getStory: () =>
      'You hit every high note of a Brenda Fassie classic behind the curtain. You step out to slow clapping from the hallway.',
    choices: [
      {
        id: 'bow_proudly',
        label: 'Take a dramatic bow',
        subtitle: 'Happiness +8 · Looks -2 shy blush',
        riskTag: 'BOLD',
        statDelta: { happiness: 8, looks: -2, stress: -8 },
        outcomeText: 'Zero shame, pure concert energy! (Happiness +8, Looks -2)',
        logTone: 'milestone',
      },
      {
        id: 'pretend_radio',
        label: 'Pretend it was the phone speaker',
        subtitle: 'Nobody believed you',
        riskTag: 'SAFE',
        statDelta: { happiness: 4 },
        outcomeText: 'Everyone laughed even harder, but the mood stayed great.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_shower_water_cut',
    action: 'shower',
    emoji: '🚱',
    category: 'HOME · MUNICIPALITY',
    title: 'No Water — Municipal Cut!',
    tone: 'money',
    getStory: () =>
      'You twist both taps wide open. Dry cough, one drop, then total silence. The municipality cut the line for repairs.',
    choices: [
      {
        id: 'bucket_wash',
        label: 'Use backup bucket & kettle water',
        subtitle: 'Smarts +4 · Hygiene +10',
        riskTag: 'SAFE',
        statDelta: { smarts: 4, hygiene: 10 },
        outcomeText: 'Bucket bath saved the day. Smart South African prep pays off!',
        logTone: 'good',
      },
      {
        id: 'skip_complain',
        label: 'Skip wash & complain on WhatsApp',
        subtitle: 'Happiness -6 · Stress +5',
        riskTag: 'SAFE',
        statDelta: { happiness: -6, stress: 5 },
        outcomeText: 'The neighbourhood group chat exploded with 400 angry messages.',
        logTone: 'bad',
      },
    ],
  },

  // -------------------- CHILL / WATCH TV --------------------
  {
    id: 'ha_chill_psl_loss',
    action: 'chill',
    emoji: '⚽',
    category: 'HOME · PSL NIGHT',
    title: 'Your Team Lost In The 94th Minute!',
    tone: 'danger',
    getStory: () =>
      'Penalty miss, sloppy defence, and a last-second winner for the rivals. You stare silently at the TV screen.',
    choices: [
      {
        id: 'sulking_quiet',
        label: 'Switch TV off & sulk',
        subtitle: 'Happiness -15 · Heartbreak',
        riskTag: 'SAFE',
        statDelta: { happiness: -15, stress: 8 },
        outcomeText: 'Ruined the whole evening. Football really hurts sometimes. (Happiness -15)',
        logTone: 'bad',
      },
      {
        id: 'vent_friends',
        label: 'Call a mate to vent tactics',
        subtitle: 'Happiness -6 · Feels better',
        riskTag: 'SAFE',
        statDelta: { happiness: -6, stress: -4 },
        outcomeText: 'Both of you fired the coach ten times over the phone. Slightly lighter mood.',
        logTone: 'normal',
      },
    ],
  },
  {
    id: 'ha_chill_uzalo',
    action: 'chill',
    emoji: '📺',
    category: 'HOME · SOAPIES',
    title: 'Uzalo Plot Twist — Whole House Shouting!',
    tone: 'family',
    getStory: () =>
      'The villain walked back into the wedding alive! Everyone in the lounge jumped up screaming at the screen.',
    choices: [
      {
        id: 'join_screaming',
        label: 'Argue theories with everyone',
        subtitle: 'Happiness +10 · Peak SA TV',
        riskTag: 'SAFE',
        statDelta: { happiness: 10, stress: -10 },
        outcomeText: 'Pure couch entertainment! Forgot every bill for a full hour.',
        logTone: 'milestone',
      },
      {
        id: 'pretend_above_it',
        label: 'Pretend you are not watching',
        subtitle: 'Secretly glued to screen',
        riskTag: 'SAFE',
        statDelta: { happiness: 5 },
        outcomeText: 'You said "this show is unrealistic" while leaning forward on the couch.',
        logTone: 'good',
      },
    ],
  },
  {
    id: 'ha_chill_petrol_news',
    action: 'chill',
    emoji: '⛽',
    category: 'HOME · BREAKING NEWS',
    title: 'Petrol Price Up & Taxi Strike Tomorrow!',
    tone: 'money',
    getStory: () =>
      'Evening news announces another fuel hike AND a possible taxi strike starting at 5am tomorrow morning.',
    choices: [
      {
        id: 'plan_early',
        label: 'Plan backup transport early',
        subtitle: 'Smarts +6 · Calm tomorrow',
        riskTag: 'SAFE',
        statDelta: { smarts: 6, stress: -4 },
        outcomeText: 'Set a lift-club message early and stayed ahead of the rush.',
        logTone: 'good',
      },
      {
        id: 'stress_scroll',
        label: 'Stress-scroll doom comments',
        subtitle: 'Stress +8 · Happiness -5',
        riskTag: 'SAFE',
        statDelta: { stress: 8, happiness: -5 },
        outcomeText: 'Your chest feels tight just looking at fuel prices.',
        logTone: 'bad',
      },
    ],
  },
  {
    id: 'ha_chill_cousin',
    action: 'chill',
    emoji: '🍿',
    category: 'HOME · VISITOR',
    title: 'Cousin Arrived Unannounced!',
    tone: 'money',
    getStory: () =>
      'Knock knock — your cousin walks straight in without texting, grabs the remote, and empties your last packet of chips.',
    choices: [
      {
        id: 'welcome_chill',
        label: 'Laugh & catch up on gossip',
        subtitle: 'Happiness +8 · Family love',
        riskTag: 'SAFE',
        statDelta: { happiness: 8, stress: -6 },
        outcomeText: 'Zero snacks left, three hours of nonstop laughter.',
        logTone: 'good',
      },
      {
        id: 'hide_snacks',
        label: 'Guard the fridge playfully',
        subtitle: 'Save groceries · Slight tease',
        riskTag: 'BOLD',
        statDelta: { smarts: 3, happiness: 3 },
        outcomeText: 'Locked down the leftover stew just in time.',
        logTone: 'normal',
      },
    ],
  },
];

export function rollHomeActionEvent(
  sim: Pick<SimState, 'livingPlaceId' | 'ownedHouses' | 'socialClass' | 'birthSocialClass' | 'lastHomeEventId'>,
  action: HomeActionKey,
  rng: () => number = Math.random
): HomeActionEventDef | null {
  // 70% normal outcome, 30% random interaction event
  if (rng() >= 0.3) return null;

  const loc = resolveHomeLocationKind(sim);
  const pool = HOME_ACTION_EVENTS.filter(
    (e) => e.action === action && (!e.locations || e.locations.includes(loc))
  );
  if (pool.length === 0) return null;

  const nonRepeat = pool.filter((e) => e.id !== sim.lastHomeEventId);
  const candidates = nonRepeat.length > 0 ? nonRepeat : pool;
  const picked = candidates[Math.floor(rng() * candidates.length)];
  return picked ?? candidates[0];
}

export function buildHomeEventCardChoices(event: HomeActionEventDef): EventCardChoice[] {
  return event.choices.map((c) => ({
    id: c.id,
    label: c.label,
    subtitle: c.subtitle,
  }));
}

export function applyHomeActionEventChoice(
  prev: SimState,
  event: HomeActionEventDef,
  choiceId: string
): { state: SimState; outcomeText: string; ok: boolean } {
  const choice = event.choices.find((c) => c.id === choiceId) ?? event.choices[0];
  const next: SimState = {
    ...prev,
    stats: { ...prev.stats },
    logs: [...prev.logs],
    lastHomeEventId: event.id,
  };

  if (choice.statDelta) {
    if (typeof choice.statDelta.health === 'number') {
      next.stats.health = clamp(next.stats.health + choice.statDelta.health);
    }
    if (typeof choice.statDelta.happiness === 'number') {
      next.stats.happiness = clamp(next.stats.happiness + choice.statDelta.happiness);
    }
    if (typeof choice.statDelta.smarts === 'number') {
      next.stats.smarts = clamp(next.stats.smarts + choice.statDelta.smarts);
    }
    if (typeof choice.statDelta.looks === 'number') {
      next.stats.looks = clamp(next.stats.looks + choice.statDelta.looks);
    }
    if (typeof choice.statDelta.money === 'number') {
      next.money = Math.max(0, next.money + choice.statDelta.money);
    }
    if (typeof choice.statDelta.stress === 'number') {
      next.stress = clamp((next.stress ?? 40) + choice.statDelta.stress);
    }
    if (typeof choice.statDelta.hygiene === 'number') {
      next.hygiene = clamp((next.hygiene ?? 70) + choice.statDelta.hygiene);
    }
    if (typeof choice.statDelta.karma === 'number') {
      next.karma = clamp((next.karma ?? 50) + choice.statDelta.karma);
    }
  }

  if (typeof choice.relParentsDelta === 'number' && Array.isArray(next.contacts)) {
    next.contacts = next.contacts.map((c) =>
      c.group === 'Parents'
        ? { ...c, status: clamp(c.status + choice.relParentsDelta!) }
        : c
    );
  }

  next.logs.push({
    id: `log_home_evt_${event.id}_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age ${next.age}: ${event.emoji} ${event.title} — ${choice.outcomeText}`,
    tone: choice.logTone,
  });

  return {
    state: next,
    outcomeText: choice.outcomeText,
    ok: choice.logTone !== 'bad',
  };
}
