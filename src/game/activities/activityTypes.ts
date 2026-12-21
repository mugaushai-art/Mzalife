import { EventChoiceOutcome } from '../saLifestyleEvents';

export type ActivityCategoryId =
  | 'corner_shop'
  | 'street_soccer'
  | 'school'
  | 'home_braai'
  | 'taxi_rank'
  | 'party_shisanyama';

export interface ActivityChoiceContext {
  age: number;
  money: number;
  health: number;
  smarts: number;
  looks: number;
  happiness: number;
  smokingAddiction: number;
  alcoholAddiction: number;
  drugAddiction: number;
  violenceLevel: number;
  schoolDroppedOut: boolean;
}

export interface ActivityOutcome extends EventChoiceOutcome {
  smokingDelta?: number;
  alcoholDelta?: number;
  drugDelta?: number;
  schoolBonusDelta?: number;
  violenceDelta?: number;
  deathRisk?: number; // 0-100 (only lethal at Age 15+)
  jailRisk?: number; // 0-100 (Age 15+)
  deathCause?: string;
  deathLogText?: string;
  jailLogText?: string;
  triggerBursary?: boolean;
  triggerSuspension?: boolean;
}

export interface ActivityChoiceDef {
  id: string;
  label: string;
  deathRisk?: number;
  jailRisk?: number;
  apply: (ctx: ActivityChoiceContext) => ActivityOutcome;
}

export interface ActivityStorylineDef {
  id: string;
  category: ActivityCategoryId;
  title: string;
  emoji: string;
  description: string;
  minAge?: number;
  maxAge?: number;
  requiresSmokingAddiction?: boolean;
  requiresAlcoholAddiction?: boolean;
  choices: ActivityChoiceDef[];
}

export interface ActivityCategoryMeta {
  id: ActivityCategoryId;
  name: string;
  shortLabel: string;
  emoji: string;
  minAge: number;
  subtitle: string;
}

export const STORY_ACTIVITIES: ActivityCategoryMeta[] = [
  {
    id: 'corner_shop',
    name: 'Chill at Corner Shop / Spaza',
    shortLabel: 'Corner Shop',
    emoji: '🏪',
    minAge: 5,
    subtitle: 'Smokes, dagga offers, gossip, hustle & spaza drama',
  },
  {
    id: 'street_soccer',
    name: 'Play Soccer in the Street',
    shortLabel: 'Street Soccer',
    emoji: '⚽',
    minAge: 5,
    subtitle: 'Diski skills, scouts, street bets, fouls & glory',
  },
  {
    id: 'school',
    name: 'Go to School',
    shortLabel: 'School',
    emoji: '🏫',
    minAge: 5,
    subtitle: 'Tests, crushes, detention, bursaries & drop-out risk',
  },
  {
    id: 'home_braai',
    name: 'Chill at Home / Braai',
    shortLabel: 'Home / Braai',
    emoji: '🔥',
    minAge: 5,
    subtitle: 'Gogo stories, load shedding, family drama & pap',
  },
  {
    id: 'taxi_rank',
    name: 'Go to Taxi Rank / Ride Taxi',
    shortLabel: 'Taxi Rank',
    emoji: '🚐',
    minAge: 5,
    subtitle: 'Amapiano rides, breakdowns, robberies & fare wars',
  },
  {
    id: 'party_shisanyama',
    name: 'Go to Party / Shisanyama',
    shortLabel: 'Shisanyama',
    emoji: '🎉',
    minAge: 13,
    subtitle: 'Groove, drinks, fights, crushes, raids & high risks',
  },
];
