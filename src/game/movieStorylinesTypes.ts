export type MovieGenre =
  | 'CRIME'
  | 'FAMILY'
  | 'TAXI / WORK'
  | 'HIGH SCHOOL'
  | 'HERO / FAME'
  | 'LOVE / LIFE';

export type MovieActNumber = 1 | 2 | 3;

export type MovieDailyLifeType = 'eat' | 'sleep' | 'work' | 'bills';

export interface MovieEpisodeBeat {
  episode: number; // 1..10
  act: MovieActNumber; // 1 (Ep 1-3), 2 (Ep 4-7), 3 (Ep 8-10)
  title: string;
  time: string;
  place: string;
  speaker: string;
  dialogue: string;
  dailyLifeFocus: MovieDailyLifeType;
  choices: [
    {
      label: string;
      outcomeText: string;
      moneyDelta: number;
      healthDelta: number;
      happinessDelta: number;
      smartsDelta: number;
      relationshipDelta?: number;
      stressDelta?: number;
      karmaDelta: number; // positive = good ending points, negative = dark ending points
    },
    {
      label: string;
      outcomeText: string;
      moneyDelta: number;
      healthDelta: number;
      happinessDelta: number;
      smartsDelta: number;
      relationshipDelta?: number;
      stressDelta?: number;
      karmaDelta: number;
    },
    {
      label: string;
      outcomeText: string;
      moneyDelta: number;
      healthDelta: number;
      happinessDelta: number;
      smartsDelta: number;
      relationshipDelta?: number;
      stressDelta?: number;
      karmaDelta: number;
    }
  ];
}

export interface MovieStorylineDef {
  number: number; // 1..50
  id: string;
  title: string;
  genre: MovieGenre;
  emoji: string;
  triggerRule: string;
  logline: string;
  achievementTitle?: string;
  endings: {
    goodTitle: string;
    goodSummary: string;
    badTitle: string;
    badSummary: string;
  };
  episodes: MovieEpisodeBeat[]; // 10 episodes -> 10 scenes each = 100 scenes
}

export interface MovieSceneChoice {
  id: string;
  label: string;
  outcomeText: string;
  moneyDelta: number;
  healthDelta: number;
  happinessDelta: number;
  smartsDelta: number;
  relationshipDelta: number;
  stressDelta: number;
  karmaDelta: number;
}

export interface MovieDailyLifeAction {
  type: MovieDailyLifeType;
  label: string;
  emoji: string;
  description: string;
  moneyDelta: number;
  healthDelta: number;
  happinessDelta: number;
}

export interface MovieSceneData {
  storylineId: string;
  storylineNumber: number;
  storylineTitle: string;
  genre: MovieGenre;
  achievementTitle: string;
  sceneNumber: number; // 1..100
  episodeNumber: number; // 1..10
  sceneInEpisode: number; // 1..10
  act: MovieActNumber;
  actLabel: string;
  episodeTitle: string;
  time: string;
  place: string;
  speaker: string;
  dialogue: string;
  isFiveYearsLater: boolean;
  dailyLife: MovieDailyLifeAction;
  choices: MovieSceneChoice[];
}

export interface ActiveMovieStoryState {
  storylineId: string;
  storylineNumber: number;
  title: string;
  currentScene: number; // 1..100
  karmaScore: number;
  dailyLifeDoneForScene: boolean;
  lastOutcomeText?: string;
  finished?: boolean;
  chosenEndingTitle?: string;
  chosenEndingSummary?: string;
  unlockedAchievementTitle?: string;
}

export interface CompletedMovieStory {
  id: string;
  number: number;
  title: string;
  genre: MovieGenre;
  endingTitle: string;
  achievementTitle?: string;
  isGoodEnding: boolean;
  completedAge: number;
  karmaScore: number;
}
