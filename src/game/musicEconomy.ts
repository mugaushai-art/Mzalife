export type MusicGenre = 'Amapiano' | 'Afropop' | 'Hip-Hop' | 'Gospel' | 'House' | 'Maskandi';

export type MusicArtistTierId =
  | 'open_mic'
  | 'local_tavern'
  | 'township_event'
  | 'club_booking'
  | 'regional_event'
  | 'major_festival';

export interface MusicReleaseItem {
  id: string;
  title: string;
  kind: 'single' | 'ep' | 'album';
  genre: MusicGenre;
  releasedAge: number;
  qualityScore: number; // 1-100
  streams: number;
  territorySplit: { saPct: number; africaPct: number; globalPct: number };
  masterOwnershipPct: number; // 100 indie, 20-50 label deal
  publishingSplitPct: number; // 0-100
  lifetimeRoyaltiesZar: number;
  chartPeak: number | null;
}

export interface MusicGigTierDef {
  id: MusicArtistTierId;
  name: string;
  minFame: number;
  minFee: number;
  maxFee: number;
  expenseBase: number;
  crowdLabel: string;
}

export interface MusicCareerState {
  tierId: MusicArtistTierId;
  genre: MusicGenre;
  labelName: string | null; // null = Independent (100% masters)
  masterOwnershipPct: number;
  monthlyListeners: number;
  totalStreams: number;
  releases: MusicReleaseItem[];
  lastPeriodBookingsZar: number;
  lastPeriodRoyaltiesZar: number;
  lastPeriodExpensesZar: number;
  awardsWon: string[];
  gigsPlayed: number;
}

export const MUSIC_BOOKING_TIERS: MusicGigTierDef[] = [
  { id: 'open_mic', name: 'Open Mic & Showcase', minFame: 0, minFee: 0, maxFee: 150, crowdLabel: '25–60 people', expenseBase: 120 },
  { id: 'local_tavern', name: 'Local Tavern & Chesanyama', minFame: 8, minFee: 300, maxFee: 1200, crowdLabel: '80–200 people', expenseBase: 350 },
  { id: 'township_event', name: 'Township Street Bash & Lifestyle', minFame: 22, minFee: 1500, maxFee: 5000, crowdLabel: '250–800 people', expenseBase: 900 },
  { id: 'club_booking', name: 'Metro Club Headline Set', minFame: 40, minFee: 4000, maxFee: 15000, crowdLabel: '500–1,500 people', expenseBase: 2200 },
  { id: 'regional_event', name: 'Provincial Concert & Campus Tour', minFame: 62, minFee: 15000, maxFee: 50000, crowdLabel: '2,000–6,000 fans', expenseBase: 8500 },
  { id: 'major_festival', name: 'Major Stadium / National Festival', minFame: 82, minFee: 50000, maxFee: 250000, crowdLabel: '12,000–45,000 fans', expenseBase: 24000 },
];

export const STREAMING_RATE_PER_1K_STREAMS = {
  Spotify: 48,      // ~R48 per 1k blended SA/global streams
  AppleMusic: 62,
  YouTube: 24,
  TikTokSounds: 14,
  RadioSAMRO: 95,
};

export function createInitialMusicCareer(genre: MusicGenre = 'Amapiano'): MusicCareerState {
  return {
    tierId: 'open_mic',
    genre,
    labelName: null,
    masterOwnershipPct: 100,
    monthlyListeners: 0,
    totalStreams: 0,
    releases: [],
    lastPeriodBookingsZar: 0,
    lastPeriodRoyaltiesZar: 0,
    lastPeriodExpensesZar: 0,
    awardsWon: [],
    gigsPlayed: 0,
  };
}

export function resolveTierForFame(fame: number): MusicGigTierDef {
  let chosen = MUSIC_BOOKING_TIERS[0];
  for (const t of MUSIC_BOOKING_TIERS) {
    if (fame >= t.minFame) chosen = t;
  }
  return chosen;
}

export function bookAndPerformGig(
  career: MusicCareerState,
  opts: { fame: number; genreDemandMult?: number; negotiationSkill?: number }
): {
  nextCareer: MusicCareerState;
  grossFee: number;
  expenses: number;
  netProfit: number;
  fameDelta: number;
  tier: MusicGigTierDef;
} {
  const tier = resolveTierForFame(opts.fame);
  const demandMult = opts.genreDemandMult ?? 1.0;
  const negBonus = 1 + Math.min(0.25, (opts.negotiationSkill ?? 40) / 400);
  const rawFee =
    tier.minFee + Math.random() * Math.max(0, tier.maxFee - tier.minFee);
  const grossFee = Math.round(rawFee * demandMult * negBonus);
  const expenses = Math.round(tier.expenseBase * (0.85 + Math.random() * 0.35));
  const netProfit = grossFee - expenses;
  const fameDelta = Math.max(1, Math.min(8, Math.round((grossFee / 8000) + (netProfit > 0 ? 2 : 1))));

  return {
    nextCareer: {
      ...career,
      tierId: tier.id,
      gigsPlayed: career.gigsPlayed + 1,
      lastPeriodBookingsZar: netProfit,
      lastPeriodExpensesZar: expenses,
    },
    grossFee,
    expenses,
    netProfit,
    fameDelta,
    tier,
  };
}

export function settleMusicPeriodRoyalties(
  career: MusicCareerState,
  opts: { fame: number; months: number }
): { nextCareer: MusicCareerState; royaltiesZar: number; newStreams: number } {
  if (career.releases.length === 0) {
    return { nextCareer: career, royaltiesZar: 0, newStreams: 0 };
  }
  let periodStreams = 0;
  let royaltiesZar = 0;
  const updatedReleases = career.releases.map((rel, idx) => {
    const recencyWeight = idx === 0 ? 1.0 : Math.max(0.18, 0.75 - idx * 0.14);
    const streamsThisPeriod = Math.round(
      (rel.qualityScore * 35 + opts.fame * 220) * recencyWeight * (opts.months / 6) * (0.7 + Math.random() * 0.8)
    );
    const blendedRatePer1k =
      rel.territorySplit.globalPct * 0.65 + rel.territorySplit.africaPct * 0.42 + rel.territorySplit.saPct * 0.34;
    const grossRoyalty = (streamsThisPeriod / 1000) * Math.max(22, blendedRatePer1k);
    const artistShare = grossRoyalty * (rel.masterOwnershipPct / 100) * (rel.publishingSplitPct / 100);
    const earned = Math.round(artistShare);
    periodStreams += streamsThisPeriod;
    royaltiesZar += earned;
    return {
      ...rel,
      streams: rel.streams + streamsThisPeriod,
      lifetimeRoyaltiesZar: rel.lifetimeRoyaltiesZar + earned,
    };
  });

  const nextListeners = Math.max(
    120,
    Math.round(opts.fame * 1850 + periodStreams * 0.22)
  );

  return {
    nextCareer: {
      ...career,
      tierId: resolveTierForFame(opts.fame).id,
      releases: updatedReleases,
      totalStreams: career.totalStreams + periodStreams,
      monthlyListeners: nextListeners,
      lastPeriodRoyaltiesZar: royaltiesZar,
    },
    royaltiesZar,
    newStreams: periodStreams,
  };
}

export function releaseMusicProject(
  career: MusicCareerState,
  opts: {
    title: string;
    kind: 'single' | 'ep' | 'album';
    genre: MusicGenre;
    age: number;
    studioBudget: number;
    marketingBudget: number;
    playerSmarts: number;
  }
): { nextCareer: MusicCareerState; release: MusicReleaseItem; totalCost: number; fameGain: number } {
  const totalCost = opts.studioBudget + opts.marketingBudget;
  const qualityScore = Math.max(
    25,
    Math.min(
      99,
      Math.round(
        38 +
          opts.playerSmarts * 0.28 +
          Math.min(28, opts.studioBudget / 600) +
          Math.random() * 18
      )
    )
  );
  const initialStreams = Math.round(
    (qualityScore * 120 + opts.marketingBudget * 4.5) *
      (opts.kind === 'album' ? 3.2 : opts.kind === 'ep' ? 1.8 : 1)
  );
  const chartPeak =
    qualityScore >= 80 && opts.marketingBudget >= 4000
      ? Math.max(1, Math.round(25 - (qualityScore - 75)))
      : qualityScore >= 65
      ? Math.round(40 + Math.random() * 50)
      : null;

  const release: MusicReleaseItem = {
    id: `rel_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    title: opts.title.trim() || `${opts.genre} Anthem`,
    kind: opts.kind,
    genre: opts.genre,
    releasedAge: opts.age,
    qualityScore,
    streams: initialStreams,
    territorySplit: { saPct: 68, africaPct: 20, globalPct: 12 },
    masterOwnershipPct: career.masterOwnershipPct,
    publishingSplitPct: 100,
    lifetimeRoyaltiesZar: Math.round((initialStreams / 1000) * 38 * (career.masterOwnershipPct / 100)),
    chartPeak,
  };

  const fameGain = Math.max(2, Math.round(qualityScore / 14 + (opts.marketingBudget >= 5000 ? 4 : 1)));

  return {
    nextCareer: {
      ...career,
      genre: opts.genre,
      releases: [release, ...career.releases],
      totalStreams: career.totalStreams + initialStreams,
      monthlyListeners: Math.max(career.monthlyListeners, Math.round(initialStreams * 0.35)),
      lastPeriodExpensesZar: totalCost,
    },
    release,
    totalCost,
    fameGain,
  };
}
