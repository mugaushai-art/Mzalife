import type { SimState } from './mylife';
import type { EventCardChoice } from '../components/shared/EventCardModal';

export interface CommunityPerson {
  id: string;
  name: string;
  role: string;
  emoji: string;
  relationship: number; // 0..100
  lastInteraction: string;
  metAge: number;
}

export interface CommunityEncounterChoice {
  id: string;
  label: string;
  subtitle: string;
  riskTag?: 'SAFE' | 'RISKY' | 'BOLD';
  addsToCommunity: boolean;
  initialRelationship?: number;
  moneyDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  karmaDelta?: number;
  outcomeText: string;
  interactionSummary: string;
  tone: 'good' | 'bad' | 'normal' | 'milestone';
}

export interface CommunityEncounterDef {
  id: string;
  personId: string;
  personName: string;
  personRole: string;
  emoji: string;
  category: string;
  title: string;
  story: string;
  choices: CommunityEncounterChoice[];
}

export const COMMUNITY_ENCOUNTERS: CommunityEncounterDef[] = [
  {
    id: 'comm_mrs_dlamini',
    personId: 'mrs_dlamini',
    personName: 'Mrs Dlamini',
    personRole: 'Next-Door Neighbour',
    emoji: '👵',
    category: 'COMMUNITY · NEIGHBOUR',
    title: 'Mrs Dlamini Knocks At The Door',
    story: 'Your older neighbour stands at the gate with a warm smile holding an empty mug: "Sawubona! Do you have a cup of sugar to spare? And please turn the radio down slightly after 9."',
    choices: [
      {
        id: 'share_sugar',
        label: 'Give sugar & chat politely',
        subtitle: 'Add Mrs Dlamini to Community · Karma +8',
        riskTag: 'SAFE',
        addsToCommunity: true,
        initialRelationship: 68,
        happinessDelta: 6,
        karmaDelta: 8,
        outcomeText: 'Mrs Dlamini smiled warmly and promised to send warm scones later!',
        interactionSummary: 'Shared a cup of sugar and had a warm chat.',
        tone: 'good',
      },
      {
        id: 'brush_off',
        label: 'Say no & close the gate',
        subtitle: 'No new connection · Keep privacy',
        riskTag: 'SAFE',
        addsToCommunity: false,
        happinessDelta: -2,
        outcomeText: 'She nodded quietly and walked back home.',
        interactionSummary: 'Turned her away at the gate.',
        tone: 'normal',
      },
    ],
  },
  {
    id: 'comm_taxi_stranger',
    personId: 'taxi_commuter_sipho',
    personName: 'Sipho Nkosi',
    personRole: 'Regular Commuter',
    emoji: '🚐',
    category: 'COMMUNITY · TAXI RANK',
    title: 'Stranger At Taxi Rank Needs R10',
    story: 'A stressed guy in a work uniform taps his empty pocket: "Brother/sister, I dropped my wallet and I am R10 short for my fare home. Can you help?"',
    choices: [
      {
        id: 'lend_r10',
        label: 'Give him the R10 fare',
        subtitle: '-R10 · Add Sipho to Community · Karma +10',
        riskTag: 'SAFE',
        addsToCommunity: true,
        initialRelationship: 62,
        moneyDelta: -10,
        happinessDelta: 8,
        karmaDelta: 10,
        outcomeText: 'He shook your hand gratefully and exchanged numbers to pay you back!',
        interactionSummary: 'Helped him with R10 taxi fare.',
        tone: 'good',
      },
      {
        id: 'walk_past',
        label: 'Apologise & walk to your queue',
        subtitle: 'Save R10 · Neutral',
        riskTag: 'SAFE',
        addsToCommunity: false,
        outcomeText: 'You kept your fare safe and boarded the next Quantum.',
        interactionSummary: 'Walked past at the taxi rank.',
        tone: 'normal',
      },
    ],
  },
  {
    id: 'comm_spaza_oldman',
    personId: 'bra_solly_spaza',
    personName: 'Bra Solly',
    personRole: 'Spaza Elder',
    emoji: '👴',
    category: 'COMMUNITY · SPAZA SHOP',
    title: 'Old Man At Spaza Shares Wisdom',
    story: 'Waiting for bread outside the corner spaza, an old man smiles: "Save a little from every rand while you are young, my child. Flashy shoes do not buy peace."',
    choices: [
      {
        id: 'listen_chat',
        label: 'Listen & buy him a cool drink',
        subtitle: '-R15 · Smarts +6 · Add Bra Solly',
        riskTag: 'SAFE',
        addsToCommunity: true,
        initialRelationship: 70,
        moneyDelta: -15,
        smartsDelta: 6,
        happinessDelta: 6,
        karmaDelta: 8,
        outcomeText: 'Bra Solly shared sharp money wisdom and welcomed you anytime!',
        interactionSummary: 'Listened to life advice over a cool drink.',
        tone: 'milestone',
      },
      {
        id: 'nod_leave',
        label: 'Nod politely & head home',
        subtitle: 'Smarts +2 · Quick exit',
        riskTag: 'SAFE',
        addsToCommunity: false,
        smartsDelta: 2,
        outcomeText: 'You appreciated the quick tip and headed home.',
        interactionSummary: 'Quick nod outside the spaza.',
        tone: 'normal',
      },
    ],
  },
  {
    id: 'comm_kid_ball',
    personId: 'gugu_family',
    personName: 'Gugu & Little Tumi',
    personRole: 'Neighbourhood Family',
    emoji: '⚽',
    category: 'COMMUNITY · YARD',
    title: "Neighbour's Kid Kicks Ball Into Yard",
    story: 'Thump! A scuffed soccer ball lands right beside your pot plants. Little Tumi peeks nervously over the fence.',
    choices: [
      {
        id: 'kick_back',
        label: 'Pass the ball back with a smile',
        subtitle: 'Add Gugu & Tumi · Happiness +8',
        riskTag: 'SAFE',
        addsToCommunity: true,
        initialRelationship: 65,
        happinessDelta: 8,
        karmaDelta: 6,
        outcomeText: 'Little Tumi cheered and his mom Gugu waved thankfully from the porch!',
        interactionSummary: 'Kicked the soccer ball back happily.',
        tone: 'good',
      },
      {
        id: 'toss_grumpy',
        label: 'Toss it back with a stern warning',
        subtitle: 'Stay distant · Protect yard',
        riskTag: 'SAFE',
        addsToCommunity: false,
        happinessDelta: -2,
        outcomeText: 'Tumi grabbed the ball quickly and sprinted down the road.',
        interactionSummary: 'Warned them about the garden.',
        tone: 'normal',
      },
    ],
  },
  {
    id: 'comm_new_neighbour',
    personId: 'lerato_new_neighbour',
    personName: 'Nomsa Khumalo',
    personRole: 'New Neighbour',
    emoji: '🏡',
    category: 'COMMUNITY · NEW FACE',
    title: 'New Neighbour Moves In Next Door',
    story: 'Moving boxes line the driveway next door. Nomsa waves cheerfully: "Hey! Just moved into the street today — mind telling me which spaza has the freshest bread?"',
    choices: [
      {
        id: 'welcome_nomsa',
        label: 'Welcome her & share local tips',
        subtitle: 'Add Nomsa to Community · Happiness +10',
        riskTag: 'SAFE',
        addsToCommunity: true,
        initialRelationship: 72,
        happinessDelta: 10,
        karmaDelta: 8,
        outcomeText: 'You instantly hit it off and agreed to check in on each other!',
        interactionSummary: 'Welcomed her to the neighbourhood.',
        tone: 'milestone',
      },
      {
        id: 'short_wave',
        label: 'Give a quick wave & go inside',
        subtitle: 'Keep to yourself',
        riskTag: 'SAFE',
        addsToCommunity: false,
        outcomeText: 'Friendly enough, though you stayed strangers for now.',
        interactionSummary: 'Waved briefly from the driveway.',
        tone: 'normal',
      },
    ],
  },
];

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function pickCommunityEncounter(
  sim: Pick<SimState, 'lastCommunityEventId'>,
  rng: () => number = Math.random
): CommunityEncounterDef {
  const nonRepeat = COMMUNITY_ENCOUNTERS.filter((e) => e.id !== sim.lastCommunityEventId);
  const pool = nonRepeat.length > 0 ? nonRepeat : COMMUNITY_ENCOUNTERS;
  return pool[Math.floor(rng() * pool.length)] ?? pool[0];
}

export function buildCommunityCardChoices(encounter: CommunityEncounterDef): EventCardChoice[] {
  return encounter.choices.map((c) => ({
    id: c.id,
    label: c.label,
    subtitle: c.subtitle,
  }));
}

export function applyCommunityEncounterChoice(
  prev: SimState,
  encounter: CommunityEncounterDef,
  choiceId: string
): { state: SimState; outcomeText: string; addedPerson: CommunityPerson | null } {
  const choice = encounter.choices.find((c) => c.id === choiceId) ?? encounter.choices[0];
  const next: SimState = {
    ...prev,
    stats: { ...prev.stats },
    logs: [...prev.logs],
    lastCommunityEventId: encounter.id,
  };

  if (choice.moneyDelta) {
    next.money = Math.max(0, next.money + choice.moneyDelta);
  }
  if (choice.happinessDelta) {
    next.stats.happiness = clamp(next.stats.happiness + choice.happinessDelta);
  }
  if (choice.smartsDelta) {
    next.stats.smarts = clamp(next.stats.smarts + choice.smartsDelta);
  }
  if (choice.karmaDelta) {
    next.karma = clamp((next.karma ?? 50) + choice.karmaDelta);
  }

  let addedPerson: CommunityPerson | null = null;
  if (choice.addsToCommunity) {
    const existing = Array.isArray(next.communityPeople) ? [...next.communityPeople] : [];
    const idx = existing.findIndex((p) => p.id === encounter.personId);
    if (idx >= 0) {
      const updated: CommunityPerson = {
        ...existing[idx],
        relationship: clamp(existing[idx].relationship + 10),
        lastInteraction: choice.interactionSummary,
      };
      existing[idx] = updated;
      addedPerson = updated;
    } else {
      addedPerson = {
        id: encounter.personId,
        name: encounter.personName,
        role: encounter.personRole,
        emoji: encounter.emoji,
        relationship: choice.initialRelationship ?? 65,
        lastInteraction: choice.interactionSummary,
        metAge: next.age,
      };
      existing.push(addedPerson);
    }
    next.communityPeople = existing;
  }

  next.logs.push({
    id: `log_comm_${encounter.id}_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age ${next.age}: ${encounter.emoji} ${encounter.title} — ${choice.outcomeText}`,
    tone: choice.tone,
  });

  return { state: next, outcomeText: choice.outcomeText, addedPerson };
}

export function interactWithCommunityPerson(
  prev: SimState,
  personId: string,
  action: 'greet' | 'chat' | 'help'
): { state: SimState; ok: boolean; msg: string } {
  const list = Array.isArray(prev.communityPeople) ? [...prev.communityPeople] : [];
  const idx = list.findIndex((p) => p.id === personId);
  if (idx < 0) return { state: prev, ok: false, msg: 'Person not found in your community.' };

  const person = list[idx];
  const next: SimState = {
    ...prev,
    stats: { ...prev.stats },
    logs: [...prev.logs],
  };

  let relDelta = 5;
  let summary = '';
  if (action === 'greet') {
    relDelta = 4;
    next.stats.happiness = clamp(next.stats.happiness + 3);
    summary = 'Exchanged friendly greetings in passing.';
  } else if (action === 'chat') {
    relDelta = 8;
    next.stats.happiness = clamp(next.stats.happiness + 5);
    next.stats.smarts = clamp(next.stats.smarts + 1);
    summary = 'Caught up on neighbourhood news.';
  } else {
    if (next.money < 20) {
      return { state: prev, ok: false, msg: 'Need R20 to lend a small helping hand.' };
    }
    next.money -= 20;
    relDelta = 14;
    next.stats.happiness = clamp(next.stats.happiness + 8);
    next.karma = clamp((next.karma ?? 50) + 6);
    summary = 'Lent a helping hand around the neighbourhood.';
  }

  list[idx] = {
    ...person,
    relationship: clamp(person.relationship + relDelta),
    lastInteraction: summary,
  };
  next.communityPeople = list;

  const msg = `${person.emoji} ${person.name}: ${summary} (+${relDelta}% bond)`;
  next.logs.push({
    id: `log_comm_int_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `Age ${next.age}: ${msg}`,
    tone: 'good',
  });

  return { state: next, ok: true, msg };
}
