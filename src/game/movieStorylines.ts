import { MOVIE_STORYLINES_PART_1 } from './movieStorylinesPart1';
import { MOVIE_STORYLINES_PART_2 } from './movieStorylinesPart2';
import { MOVIE_STORYLINES_PART_3 } from './movieStorylinesPart3';
import { MOVIE_STORYLINES_PART_4 } from './movieStorylinesPart4';
import type {
  ActiveMovieStoryState,
  MovieDailyLifeAction,
  MovieDailyLifeType,
  MovieSceneData,
  MovieStorylineDef,
} from './movieStorylinesTypes';

export * from './movieStorylinesTypes';

export const MOVIE_STORYLINES_50: MovieStorylineDef[] = [
  ...MOVIE_STORYLINES_PART_1,
  ...MOVIE_STORYLINES_PART_2,
  ...MOVIE_STORYLINES_PART_3,
  ...MOVIE_STORYLINES_PART_4,
].sort((a, b) => a.number - b.number);

export interface MovieEligibilityState {
  age: number;
  gender: 'Male' | 'Female';
  money: number;
  hasCriminalRecord?: boolean;
  isExCon?: boolean;
  schoolDroppedOut?: boolean;
  matric?: string;
  job?: { id: string; title: string; sector?: string } | null;
  prison?: { inPrison?: boolean } | null;
  collegeState?: object | null;
  livingPlaceId?: string;
  stats: { health: number; happiness: number; smarts: number; looks: number };
  contacts?: {
    group?: string;
    relation?: string;
    gender?: string;
    isMarried?: boolean;
    isSick?: boolean;
  }[];
  smokingAddiction?: number;
  alcoholAddiction?: number;
  drugAddiction?: number;
  gamblingAddiction?: number;
  actorFame?: number;
  musicFame?: number;
  footballSkill?: number;
  completedMovieStories?: { id: string }[];
}

export function getMovieStorylineById(id: string): MovieStorylineDef | undefined {
  return MOVIE_STORYLINES_50.find((s) => s.id === id);
}

export function hasWifeAndTwoKids(sim: MovieEligibilityState): boolean {
  const kidsCount = (sim.contacts ?? []).filter((c) => c.group === 'Kids').length;
  const partner = (sim.contacts ?? []).find((c) => c.group === 'Partner');
  const hasWife =
    Boolean(partner) &&
    (Boolean(partner?.isMarried) ||
      (partner?.relation ?? '').toLowerCase().includes('wife')) &&
    (partner?.gender === 'Female' || (partner?.relation ?? '').toLowerCase().includes('wife'));
  return hasWife && kidsCount >= 2;
}

export function isMovieStorylineEligible(
  story: MovieStorylineDef,
  sim: MovieEligibilityState
): boolean {
  const num = story.number;
  const kids = (sim.contacts ?? []).filter((c) => c.group === 'Kids');
  const partner = (sim.contacts ?? []).find((c) => c.group === 'Partner');
  const sector = (sim.job?.sector ?? '').toLowerCase();
  const title = (sim.job?.title ?? '').toLowerCase();

  // #11 Caregiver: ONLY triggers when player has Wife + 2 Kids
  if (num === 11) return hasWifeAndTwoKids(sim);

  // Prison storylines
  if (num === 1) return Boolean(sim.prison?.inPrison);
  if (num === 10) return Boolean(sim.isExCon || sim.hasCriminalRecord) && !sim.prison?.inPrison;

  // High School & Youth (24-31)
  if (num >= 24 && num <= 27) return sim.age >= 13 && sim.age <= 19;
  if (num === 28) return Boolean(sim.schoolDroppedOut) || (sim.age >= 16 && sim.age <= 24);
  if (num === 29) return sim.matric === 'FAILED' || (sim.age >= 18 && sim.age <= 24);
  if (num === 30) return Boolean(sim.collegeState) || (sim.age >= 18 && sim.age <= 26);
  if (num === 31) return sim.age >= 14 && sim.age <= 26;

  // Teen blockers for adult stories
  if (sim.age < 18) return false;

  // Crime 2-9
  if (num === 2) return sim.money < 600;
  if (num === 3 || num === 4 || num === 5 || num === 6 || num === 8 || num === 9) {
    return sector === 'criminal' || Boolean(sim.hasCriminalRecord) || title.includes('gang') || title.includes('dealer');
  }
  if (num === 7) return title.includes('police') || title.includes('cop') || sector === 'public service';

  // Family 12-17
  if (num === 12) return sim.gender === 'Male' && kids.length >= 1 && !partner;
  if (num === 13) return sim.gender === 'Female' && kids.length >= 1 && !partner;
  if (num === 14 || num === 15) return Boolean(partner?.isMarried);
  if (num === 16) return sim.age >= 45 && Boolean(partner);
  if (num === 17) return sim.age >= 25;

  // Taxi / Work 18-23
  if (num === 18) return sector === 'transport' || title.includes('taxi') || sim.age >= 20;
  if (num === 19) return title.includes('security') || sim.age >= 20;
  if (num === 20) return sector === 'trades' || sim.age >= 20;
  if (num === 21 || num === 22) return sector === 'business' || sim.age >= 20;
  if (num === 23) return sector === 'agriculture' || sim.age >= 20;

  // Hero / Fame 32-39
  if (num === 32 || num === 35) return sector === 'music' || (sim.musicFame ?? 0) > 10 || sim.age >= 19;
  if (num === 33) return sector === 'sport' || (sim.footballSkill ?? 0) >= 35 || sim.age >= 19;
  if (num === 34) return sim.age >= 18;
  if (num === 36 || num === 37) return sector === 'entertainment' || (sim.actorFame ?? 0) > 10 || sim.age >= 19;
  if (num === 38) return sector === 'business' || sim.money >= 5000;
  if (num === 39) return sector === 'community' || sim.age >= 22;

  // Love / Life 40-50
  if (num === 41) return Boolean(partner);
  if (num === 43) return sim.livingPlaceId === 'homeless' || sim.money < 0;
  if (num === 44) {
    return (
      (sim.smokingAddiction ?? 0) >= 40 ||
      (sim.alcoholAddiction ?? 0) >= 40 ||
      (sim.drugAddiction ?? 0) >= 40 ||
      (sim.gamblingAddiction ?? 0) >= 40
    );
  }
  if (num === 45) return kids.length >= 1;
  if (num === 48) return sim.money >= 100000;
  if (num === 49) return sim.money < 500 && sim.age >= 25;
  if (num === 50) return sim.age >= 60;

  return true;
}

export function pickEligibleMovieStoryline(
  sim: MovieEligibilityState
): MovieStorylineDef | null {
  const doneIds = new Set((sim.completedMovieStories ?? []).map((c) => c.id));
  const eligible = MOVIE_STORYLINES_50.filter(
    (s) => !doneIds.has(s.id) && isMovieStorylineEligible(s, sim)
  );
  if (eligible.length === 0) return null;

  // Prioritize #11 Caregiver right when Wife + 2 Kids condition is met!
  const caregiver = eligible.find((s) => s.number === 11);
  if (caregiver) return caregiver;

  // Prioritize Prison Inside when inside prison
  const prisonInside = eligible.find((s) => s.number === 1);
  if (prisonInside) return prisonInside;

  return eligible[Math.floor(Math.random() * eligible.length)];
}

const DAILY_LIFE_TEMPLATES: Record<
  MovieDailyLifeType,
  Omit<MovieDailyLifeAction, 'type'>
> = {
  eat: {
    emoji: '🍲',
    label: 'Eat Meal (Pap & Stew)',
    description: 'Take a warm meal break to keep body and mind steady (+Health, +Mood).',
    moneyDelta: -45,
    healthDelta: 3,
    happinessDelta: 2,
  },
  sleep: {
    emoji: '🛏️',
    label: 'Rest & Sleep',
    description: 'Catch real sleep before the next storm hits (+Health, +Energy).',
    moneyDelta: 0,
    healthDelta: 4,
    happinessDelta: 3,
  },
  work: {
    emoji: '💼',
    label: 'Work / Hustle Shift',
    description: 'Put in an honest shift to keep cash flowing during the story (+Cash).',
    moneyDelta: 280,
    healthDelta: -1,
    happinessDelta: 1,
  },
  bills: {
    emoji: '🧾',
    label: 'Pay Bills & Electricity',
    description: 'Top up prepaid Eskom meter, rent, and groceries (-R180, +Peace).',
    moneyDelta: -180,
    healthDelta: 0,
    happinessDelta: 4,
  },
};

const SCENE_TIME_SHIFTS = [
  'Dawn',
  'Early Morning',
  'Mid-Morning',
  'Lunchtime',
  'Afternoon',
  'Rush Hour',
  'Sunset',
  'Evening',
  'Late Night',
  'Midnight',
];

const SCENE_ARC_FRAMING = [
  'Opening beat — tension settles into the room.',
  'Small details surface as eyes meet.',
  'Voices soften or sharpen while the clock ticks.',
  'Daily routine pulls at your sleeves right in the middle of the storm.',
  'Pressure rises as neighbours and family wait on your move.',
  'A quiet pause reveals what is truly at stake.',
  'Halfway through the chapter — no easy exits left.',
  'Voices rise across the room as truth demands an answer.',
  'Everything narrows down to this decisive moment.',
  'Chapter climax — one choice echoes straight into the next episode.',
];

export function getActLabel(act: 1 | 2 | 3): string {
  if (act === 1) return 'ACT 1 · SETUP (Warm Life & Early Cracks)';
  if (act === 2) return 'ACT 2 · EVERYTHING FALLS APART';
  return 'ACT 3 · CLIMAX & 5 YEARS LATER';
}

export function getMovieScene(
  storyline: MovieStorylineDef,
  rawSceneNumber: number
): MovieSceneData {
  const sceneNumber = Math.max(1, Math.min(100, Math.round(rawSceneNumber)));
  const episodeIndex = Math.floor((sceneNumber - 1) / 10); // 0..9
  const sceneInEpisode = ((sceneNumber - 1) % 10) + 1; // 1..10
  const episode = storyline.episodes[episodeIndex] ?? storyline.episodes[0];

  const isFiveYearsLater = sceneNumber >= 95;
  const dailyType: MovieDailyLifeType =
    sceneInEpisode % 4 === 1
      ? episode.dailyLifeFocus
      : sceneInEpisode % 4 === 2
      ? 'eat'
      : sceneInEpisode % 4 === 3
      ? 'work'
      : sceneInEpisode % 4 === 0 && episodeIndex % 2 === 1
      ? 'bills'
      : 'sleep';

  const dailyTemplate = DAILY_LIFE_TEMPLATES[dailyType];
  const sceneTimeLabel =
    sceneInEpisode === 1
      ? episode.time
      : `${episode.time} · ${SCENE_TIME_SHIFTS[sceneInEpisode - 1]}`;

  const subArcNote = isFiveYearsLater
    ? '⏳ 5 YEARS LATER — Every choice across 94 scenes catches up right here.'
    : SCENE_ARC_FRAMING[sceneInEpisode - 1];

  const dialogue =
    sceneInEpisode === 1
      ? episode.dialogue
      : sceneInEpisode === 10
      ? `${episode.dialogue} [End of Episode ${episode.episode} Climax — ${subArcNote}]`
      : `${episode.dialogue} (${subArcNote})`;

  return {
    storylineId: storyline.id,
    storylineNumber: storyline.number,
    storylineTitle: storyline.title,
    genre: storyline.genre,
    achievementTitle: storyline.achievementTitle ?? `Storyline #${storyline.number}: ${storyline.title}`,
    sceneNumber,
    episodeNumber: episode.episode,
    sceneInEpisode,
    act: episode.act,
    actLabel: getActLabel(episode.act),
    episodeTitle: episode.title,
    time: sceneTimeLabel,
    place: episode.place,
    speaker: episode.speaker,
    dialogue,
    isFiveYearsLater,
    dailyLife: {
      type: dailyType,
      ...dailyTemplate,
    },
    choices: episode.choices.map((c, idx) => ({
      id: `ep${episode.episode}_sc${sceneInEpisode}_c${idx}`,
      label: c.label,
      outcomeText: c.outcomeText,
      moneyDelta: c.moneyDelta,
      healthDelta: c.healthDelta,
      happinessDelta: c.happinessDelta,
      smartsDelta: c.smartsDelta,
      relationshipDelta: c.relationshipDelta ?? (c.karmaDelta > 0 ? 4 : c.karmaDelta < 0 ? -5 : 1),
      stressDelta: c.stressDelta ?? (c.karmaDelta > 0 ? -3 : c.karmaDelta < 0 ? 6 : 2),
      karmaDelta: c.karmaDelta,
    })),
  };
}

export function createActiveMovieState(story: MovieStorylineDef): ActiveMovieStoryState {
  return {
    storylineId: story.id,
    storylineNumber: story.number,
    title: story.title,
    currentScene: 1,
    karmaScore: 0,
    dailyLifeDoneForScene: false,
    finished: false,
  };
}
