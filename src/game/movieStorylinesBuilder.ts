import type {
  MovieActNumber,
  MovieDailyLifeType,
  MovieEpisodeBeat,
  MovieGenre,
  MovieStorylineDef,
} from './movieStorylinesTypes';

export interface CompactEpisodeSeed {
  title: string;
  time: string;
  place: string;
  speaker: string;
  dialogue: string;
  dailyLifeFocus: MovieDailyLifeType;
  choices: [
    { label: string; outcome: string; money?: number; health?: number; happy?: number; smarts?: number; karma: number },
    { label: string; outcome: string; money?: number; health?: number; happy?: number; smarts?: number; karma: number },
    { label: string; outcome: string; money?: number; health?: number; happy?: number; smarts?: number; karma: number }
  ];
}

export interface CompactMovieSeed {
  number: number;
  id: string;
  title: string;
  genre: MovieGenre;
  emoji: string;
  triggerRule: string;
  logline: string;
  goodTitle: string;
  goodSummary: string;
  badTitle: string;
  badSummary: string;
  episodes: CompactEpisodeSeed[]; // 10 episodes
}

function getActForEpisode(ep: number): MovieActNumber {
  if (ep <= 3) return 1;
  if (ep <= 7) return 2;
  return 3;
}

export function compileMovieSeed(seed: CompactMovieSeed): MovieStorylineDef {
  const episodes: MovieEpisodeBeat[] = seed.episodes.map((ep, idx) => {
    const epNum = idx + 1;
    const act = getActForEpisode(epNum);
    return {
      episode: epNum,
      act,
      title: ep.title,
      time: ep.time,
      place: ep.place,
      speaker: ep.speaker,
      dialogue: ep.dialogue,
      dailyLifeFocus: ep.dailyLifeFocus,
      choices: [
        {
          label: ep.choices[0].label,
          outcomeText: ep.choices[0].outcome,
          moneyDelta: ep.choices[0].money ?? 0,
          healthDelta: ep.choices[0].health ?? 0,
          happinessDelta: ep.choices[0].happy ?? 0,
          smartsDelta: ep.choices[0].smarts ?? 0,
          relationshipDelta: ep.choices[0].karma > 0 ? 4 : 1,
          stressDelta: ep.choices[0].karma > 0 ? -3 : 1,
          karmaDelta: ep.choices[0].karma,
        },
        {
          label: ep.choices[1].label,
          outcomeText: ep.choices[1].outcome,
          moneyDelta: ep.choices[1].money ?? 0,
          healthDelta: ep.choices[1].health ?? 0,
          happinessDelta: ep.choices[1].happy ?? 0,
          smartsDelta: ep.choices[1].smarts ?? 0,
          relationshipDelta: 1,
          stressDelta: 2,
          karmaDelta: ep.choices[1].karma,
        },
        {
          label: ep.choices[2].label,
          outcomeText: ep.choices[2].outcome,
          moneyDelta: ep.choices[2].money ?? 0,
          healthDelta: ep.choices[2].health ?? 0,
          happinessDelta: ep.choices[2].happy ?? 0,
          smartsDelta: ep.choices[2].smarts ?? 0,
          relationshipDelta: -5,
          stressDelta: 6,
          karmaDelta: ep.choices[2].karma,
        },
      ],
    };
  });

  return {
    number: seed.number,
    id: seed.id,
    title: seed.title,
    genre: seed.genre,
    emoji: seed.emoji,
    triggerRule: seed.triggerRule,
    logline: seed.logline,
    achievementTitle: `Storyline #${seed.number}: ${seed.title} (${seed.goodTitle})`,
    endings: {
      goodTitle: seed.goodTitle,
      goodSummary: seed.goodSummary,
      badTitle: seed.badTitle,
      badSummary: seed.badSummary,
    },
    episodes,
  };
}
