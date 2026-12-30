export type MusicGenre =
  | 'Amapiano'
  | 'Afropop'
  | 'Hip-Hop'
  | 'Gospel'
  | 'House'
  | 'Maskandi'
  | 'Jazz';

export type MusicArtistTierId =
  | 'open_mic'
  | 'local_tavern'
  | 'township_event'
  | 'club_booking'
  | 'regional_event'
  | 'major_festival';

export type MusicRouteMode =
  | 'none'
  | 'artist'
  | 'hobby'
  | 'gospel_choir'
  | 'producer'
  | 'legend';

export type MusicHistoryKind =
  | 'choir'
  | 'lesson'
  | 'practice'
  | 'open_mic'
  | 'demo'
  | 'producer'
  | 'single'
  | 'label'
  | 'dropped'
  | 'gig'
  | 'album'
  | 'award'
  | 'comeback'
  | 'hobby';

export interface MusicHistoryEvent {
  id: string;
  age: number;
  label: string;
  kind: MusicHistoryKind;
}

export interface MusicProducerDeal {
  producerName: string;
  studioName: string;
  ownershipCutPct: number; // 15-35%
  signedAge: number;
}

export interface MusicLabelContract {
  labelName: string;
  advanceZar: number; // R50k-R500k
  recoupedZar: number;
  royaltyPct: number; // 10-25%
  masterOwnershipPct: number; // 0-50%
  albumsOwed: number; // 2-3
  albumsDelivered: number;
  is360Deal: boolean; // 360 deal trap
  signedAge: number;
  hasTourManager: boolean;
  usedLawyer: boolean;
}

export interface MusicReleaseItem {
  id: string;
  title: string;
  kind: 'single' | 'ep' | 'album';
  genre: MusicGenre;
  releasedAge: number;
  qualityScore: number; // 1-100
  streams: number;
  territorySplit: { saPct: number; africaPct: number; globalPct: number };
  masterOwnershipPct: number; // 100 indie, 0-50 label deal
  publishingSplitPct: number; // 0-100
  lifetimeRoyaltiesZar: number;
  chartPeak: number | null;
  outcome?: 'flop' | 'moderate' | 'hit';
  isDemo?: boolean;
  producerName?: string;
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
  // Progression, eligibility & realism extensions (all optional for save compatibility)
  vocalSkill?: number; // 0-100 singing/rapping
  productionSkill?: number; // 0-100 beats/mixing
  localFollowing?: number; // 0-500+ grassroots local fans
  history?: MusicHistoryEvent[];
  lessonEnrolled?: boolean; // R500/mo vocal/instrument lessons
  choirJoined?: boolean;
  musicMode?: MusicRouteMode;
  producerDeal?: MusicProducerDeal | null;
  labelContract?: MusicLabelContract | null;
  pendingLabelOffer?: MusicLabelContract | null;
  labelDebtZar?: number;
  lastActiveAge?: number;
  yearsInactive?: number;
  hasPeakLegendHistory?: boolean;
  activeSingleLeaveUsed?: boolean;
  consecutiveFlops?: number;
  openMicCount?: number;
  demoCount?: number;
  practiceCount?: number;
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
    vocalSkill: 8,
    productionSkill: 5,
    localFollowing: 0,
    history: [],
    lessonEnrolled: false,
    choirJoined: false,
    musicMode: 'none',
    producerDeal: null,
    labelContract: null,
    pendingLabelOffer: null,
    labelDebtZar: 0,
    yearsInactive: 0,
    hasPeakLegendHistory: false,
    activeSingleLeaveUsed: false,
    consecutiveFlops: 0,
    openMicCount: 0,
    demoCount: 0,
    practiceCount: 0,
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
  opts: { fame: number; genreDemandMult?: number; negotiationSkill?: number; forcedTierId?: MusicArtistTierId }
): {
  nextCareer: MusicCareerState;
  grossFee: number;
  expenses: number;
  netProfit: number;
  fameDelta: number;
  tier: MusicGigTierDef;
} {
  const tier = opts.forcedTierId
    ? MUSIC_BOOKING_TIERS.find((t) => t.id === opts.forcedTierId) ?? resolveTierForFame(opts.fame)
    : resolveTierForFame(opts.fame);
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
      tierId: resolveTierForFame(opts.fame).id,
      gigsPlayed: career.gigsPlayed + 1,
      lastPeriodBookingsZar: netProfit,
      lastPeriodExpensesZar: expenses,
      yearsInactive: 0,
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
    const outcomeMult = rel.outcome === 'hit' ? 2.4 : rel.outcome === 'flop' ? 0.35 : 1.0;
    const streamsThisPeriod = Math.round(
      (rel.qualityScore * 35 + opts.fame * 220) * recencyWeight * outcomeMult * (opts.months / 6) * (0.7 + Math.random() * 0.8)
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

  // Recoup label debt if under contract
  let remainingDebt = career.labelDebtZar ?? 0;
  let payoutAfterRecoup = royaltiesZar;
  let updatedContract = career.labelContract ?? null;
  if (updatedContract && remainingDebt > 0) {
    const recoupAmt = Math.min(remainingDebt, Math.round(royaltiesZar * 0.65));
    remainingDebt -= recoupAmt;
    payoutAfterRecoup = Math.max(0, royaltiesZar - recoupAmt);
    updatedContract = {
      ...updatedContract,
      recoupedZar: updatedContract.recoupedZar + recoupAmt,
    };
  }

  return {
    nextCareer: {
      ...career,
      tierId: resolveTierForFame(opts.fame).id,
      releases: updatedReleases,
      totalStreams: career.totalStreams + periodStreams,
      monthlyListeners: nextListeners,
      lastPeriodRoyaltiesZar: payoutAfterRecoup,
      labelDebtZar: remainingDebt,
      labelContract: updatedContract,
    },
    royaltiesZar: payoutAfterRecoup,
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
    outcomeOverride?: 'flop' | 'moderate' | 'hit';
    isDemo?: boolean;
    producerName?: string;
    effectiveOwnershipPct?: number;
  }
): { nextCareer: MusicCareerState; release: MusicReleaseItem; totalCost: number; fameGain: number } {
  const totalCost = opts.studioBudget + opts.marketingBudget;
  const ownershipPct = opts.effectiveOwnershipPct ?? career.masterOwnershipPct;
  const outcome = opts.outcomeOverride;
  const baseQuality = Math.max(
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
  const qualityScore =
    outcome === 'hit'
      ? Math.max(82, baseQuality)
      : outcome === 'flop'
      ? Math.min(48, baseQuality)
      : baseQuality;

  const outcomeMult = outcome === 'hit' ? 4.5 : outcome === 'flop' ? 0.22 : 1.0;
  const initialStreams = Math.round(
    (qualityScore * 120 + opts.marketingBudget * 4.5) *
      (opts.kind === 'album' ? 3.2 : opts.kind === 'ep' ? 1.8 : 1) *
      outcomeMult
  );
  const chartPeak =
    outcome === 'hit'
      ? Math.max(1, Math.round(1 + Math.random() * 14))
      : outcome === 'flop'
      ? null
      : qualityScore >= 80 && opts.marketingBudget >= 4000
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
    masterOwnershipPct: ownershipPct,
    publishingSplitPct: 100,
    lifetimeRoyaltiesZar: Math.round((initialStreams / 1000) * 38 * (ownershipPct / 100)),
    chartPeak,
    outcome,
    isDemo: opts.isDemo,
    producerName: opts.producerName,
  };

  const fameGain =
    outcome === 'hit'
      ? Math.max(10, Math.round(qualityScore / 6))
      : outcome === 'flop'
      ? (opts.isDemo ? 1 : 0)
      : Math.max(2, Math.round(qualityScore / 14 + (opts.marketingBudget >= 5000 ? 4 : 1)));

  return {
    nextCareer: {
      ...career,
      genre: opts.genre,
      releases: [release, ...career.releases],
      totalStreams: career.totalStreams + initialStreams,
      monthlyListeners: Math.max(career.monthlyListeners, Math.round(initialStreams * 0.35)),
      lastPeriodExpensesZar: totalCost,
      yearsInactive: 0,
      lastActiveAge: opts.age,
    },
    release,
    totalCost,
    fameGain,
  };
}

export function tickMusicCareerAgeUp(
  career: MusicCareerState,
  opts: { age: number; musicFame: number; money: number; monthsElapsed: number }
): {
  nextCareer: MusicCareerState;
  nextFame: number;
  moneyDelta: number;
  logLines: string[];
} {
  const m: MusicCareerState = { ...career };
  let nextFame = opts.musicFame;
  let moneyDelta = 0;
  const logLines: string[] = [];

  if (m.lessonEnrolled && opts.monthsElapsed > 0) {
    const fee = 500 * opts.monthsElapsed;
    if (opts.money >= fee) {
      moneyDelta -= fee;
      m.vocalSkill = Math.min(100, (m.vocalSkill ?? 0) + Math.max(3, Math.round(opts.monthsElapsed * 0.7)));
    } else {
      m.lessonEnrolled = false;
      logLines.push('Music lessons paused (insufficient funds).');
    }
  }

  const yearsDelta = opts.monthsElapsed / 12;
  m.yearsInactive = (m.yearsInactive ?? 0) + yearsDelta;
  if (m.yearsInactive >= 2 && nextFame > 0) {
    const isEnduring = m.genre === 'Gospel' || m.genre === 'Jazz';
    const decay = isEnduring
      ? Math.round(2 * yearsDelta)
      : Math.round((opts.age > 35 ? 12 : 8) * yearsDelta);
    if (decay > 0) {
      nextFame = Math.max(0, nextFame - decay);
      if (decay >= 4) {
        logLines.push(
          `Music Fame faded -${decay}% (${isEnduring ? 'slow enduring decay' : '2+ yrs inactive in fast-moving genre'}).`
        );
      }
    }
  }

  m.activeSingleLeaveUsed = false;
  return { nextCareer: m, nextFame, moneyDelta, logLines };
}

