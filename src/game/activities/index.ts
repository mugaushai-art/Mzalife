import {
  ActivityCategoryId,
  ActivityStorylineDef,
  STORY_ACTIVITIES,
} from './activityTypes';
import { CORNER_SHOP_STORIES } from './cornerShopStories';
import { STREET_SOCCER_STORIES } from './streetSoccerStories';
import { SCHOOL_STORIES } from './schoolStories';
import { HOME_BRAAI_STORIES } from './homeBraaiStories';
import { TAXI_RANK_STORIES } from './taxiRankStories';
import { PARTY_SHISANYAMA_STORIES } from './partyShisanyamaStories';

export * from './activityTypes';
export {
  CORNER_SHOP_STORIES,
  STREET_SOCCER_STORIES,
  SCHOOL_STORIES,
  HOME_BRAAI_STORIES,
  TAXI_RANK_STORIES,
  PARTY_SHISANYAMA_STORIES,
};

export const ACTIVITY_STORYLINES_BY_ID: Record<ActivityCategoryId, ActivityStorylineDef[]> = {
  corner_shop: CORNER_SHOP_STORIES,
  street_soccer: STREET_SOCCER_STORIES,
  school: SCHOOL_STORIES,
  home_braai: HOME_BRAAI_STORIES,
  taxi_rank: TAXI_RANK_STORIES,
  party_shisanyama: PARTY_SHISANYAMA_STORIES,
};

export const ALL_ACTIVITY_STORYLINES: ActivityStorylineDef[] = [
  ...CORNER_SHOP_STORIES,
  ...STREET_SOCCER_STORIES,
  ...SCHOOL_STORIES,
  ...HOME_BRAAI_STORIES,
  ...TAXI_RANK_STORIES,
  ...PARTY_SHISANYAMA_STORIES,
];

export const DROPOUT_COMEBACK_STORY: ActivityStorylineDef = {
  id: 'act_dropout_comeback',
  category: 'school',
  title: 'Dropped Out — Second Chance?',
  emoji: '📚',
  description: 'You dropped out of school earlier. Will you try ABET / Night School or keep hustling on the street? 📚',
  choices: [
    {
      id: 'go_back_school',
      label: 'Try go back & study hard 📚',
      apply: () => ({
        logText: 'Brave comeback!! You re-enrolled cleanly and boosted your Smarts right away 📚',
        tone: 'milestone',
        stats: { smarts: 12, happiness: 10 },
        schoolBonusDelta: 15,
      }),
    },
    {
      id: 'stay_hustle',
      label: 'Stay dropped out & hustle 💰',
      apply: () => ({
        logText: 'Skipped the classroom and ran car-wash & spaza errands for R250 cash 💰',
        tone: 'normal',
        stats: { happiness: 4, health: -2 },
        moneyDelta: 250,
      }),
    },
  ],
};

export function pickActivityStoryline(
  category: ActivityCategoryId,
  opts: {
    age: number;
    smokingAddiction: number;
    alcoholAddiction: number;
    schoolDroppedOut: boolean;
    seenIds: string[];
    lastEventId?: string;
  }
): { story: ActivityStorylineDef; resetPoolIds?: Set<string> } {
  if (category === 'school' && opts.schoolDroppedOut) {
    return { story: DROPOUT_COMEBACK_STORY };
  }

  const allInCat = ACTIVITY_STORYLINES_BY_ID[category] ?? [];
  const ageFiltered = allInCat.filter((s) => {
    if (s.minAge && opts.age < s.minAge) return false;
    if (s.maxAge && opts.age > s.maxAge) return false;
    if (s.requiresSmokingAddiction && opts.smokingAddiction <= 0) return false;
    if (s.requiresAlcoholAddiction && opts.alcoholAddiction <= 0) return false;
    return true;
  });

  const pool = ageFiltered.length > 0 ? ageFiltered : allInCat;

  // If smoking addicted at corner shop, 35% chance to trigger craving storyline directly
  if (category === 'corner_shop' && opts.smokingAddiction >= 15 && Math.random() < 0.35) {
    const craving = pool.find((s) => s.requiresSmokingAddiction);
    if (craving && craving.id !== opts.lastEventId) {
      return { story: craving };
    }
  }

  const nonRepeat = pool.filter((s) => s.id !== opts.lastEventId);
  const activePool = nonRepeat.length > 0 ? nonRepeat : pool;
  let unseen = activePool.filter((s) => !opts.seenIds.includes(s.id));
  let resetPoolIds: Set<string> | undefined;

  if (unseen.length === 0) {
    resetPoolIds = new Set(pool.map((s) => s.id));
    unseen = activePool;
  }

  const chosen = unseen[Math.floor(Math.random() * unseen.length)] ?? pool[0];
  return { story: chosen, resetPoolIds };
}

export function getActivityCategoryMeta(category: ActivityCategoryId) {
  return STORY_ACTIVITIES.find((a) => a.id === category);
}
