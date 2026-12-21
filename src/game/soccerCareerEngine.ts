export type SoccerPosition = 'Striker' | 'Winger' | 'Midfielder' | 'Defender' | 'Goalkeeper';

export type SoccerFormation = '4-4-2' | '4-3-3' | '3-5-2' | '4-2-3-1';
export type SoccerTacticStyle = 'Attacking' | 'Balanced' | 'Defensive' | 'Counter-Attack' | 'Possession';

export interface SoccerPlayerAttrs {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  fitness: number;
  skill: number;
}

export interface LeagueTeamRow {
  name: string;
  isUserClub: boolean;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: number;
  points: number;
  strength: number;
}

export interface ManagerSquadPlayer {
  id: string;
  name: string;
  age: number;
  position: SoccerPosition;
  rating: number;
  wage: number;
  value: number;
  morale: number;
  goalsSeason: number;
  isWonderkid?: boolean;
}

export interface SoccerClubManagerState {
  active: boolean;
  isPlayerManager: boolean;
  clubName: string;
  badgeEmoji: string;
  clubColour: string;
  homeGround: string;
  leagueTier: number; // 2=ABC Motsepe, 3=Regional, 4=NFD, 5=PSL
  clubCash: number;
  ticketPrice: number;
  stadiumLevel: number; // 1..4
  youthAcademyLevel: number; // 1..4
  boardConfidence: number; // 0..100
  boardTarget: string;
  sponsorMonthly: number;
  formation: SoccerFormation;
  tactics: SoccerTacticStyle;
  squad: ManagerSquadPlayer[];
  transferMarket: ManagerSquadPlayer[];
}

export interface PendingMatchDayMoment {
  step: 1 | 2 | 3;
  opponent: string;
  userGoals: number;
  oppGoals: number;
  userAssists: number;
  matchRating: number;
  teammateEventNote: string | null;
  prompt: string;
  choices: {
    id: string;
    label: string;
  }[];
}

export interface TransferOffer {
  clubName: string;
  leagueRank: number;
  monthlySalary: number;
  signingBonus: number;
  years: number;
}

export interface SoccerCareerState {
  unlocked: boolean;
  trialOffered: boolean;
  trialCompleted: boolean;
  pendingTrialMoment: boolean;
  active: boolean;
  retired: boolean;
  rank: number; // 1..8
  position: SoccerPosition;
  clubName: string;
  leagueName: string;
  contractSalary: number;
  contractYearsLeft: number;
  releaseClause: number;
  agentName: string;
  managerTrust: number; // 0..100
  teammateBond: number; // 0..100 (grows organically from matches)
  lastTeammateNote: string | null;
  injuryMonths: number;
  ruleStrikes: number;
  followers: number;
  sponsorName: string | null;
  sponsorMonthly: number;
  attrs: SoccerPlayerAttrs;
  seasonYear: number;
  matchesPlayed: number;
  matchesTotalInSeason: number;
  seasonGoals: number;
  seasonAssists: number;
  seasonCleanSheets: number;
  seasonCards: number;
  avgMatchRating: number;
  careerGoals: number;
  careerCapsBafana: number;
  leagueTable: LeagueTeamRow[];
  nextOpponent: string;
  pendingMatch: PendingMatchDayMoment | null;
  pendingTransferOffers: TransferOffer[];
  managerClub: SoccerClubManagerState | null;
}

export const SOCCER_RANK_NAMES: Record<number, string> = {
  1: 'Street Player (Dusty Field Team)',
  2: 'ABC Motsepe League (Amateur)',
  3: 'Hollywoodbets Regional League',
  4: 'Motsepe Foundation Championship (NFD)',
  5: 'Premier Soccer League (PSL)',
  6: 'Bafana Bafana International',
  7: 'Club Legend / Player-Manager',
  8: 'Club Owner / Football Manager',
};

const RANK_LEAGUE_CLUBS: Record<number, string[]> = {
  1: ['Mamelodi Dusty Stars', 'Sunnyside Cosmos', 'Attridgeville United', 'Soshanguve Rovers', 'Tembisa Young Boys', 'Alexandra XI', 'Hammanskraal Chiefs', 'Pretoria West FC'],
  2: ['Pretoria Callies Dev', 'Dondol Stars', 'Mamelodi Tigers', 'Tshwane Tornadoes', 'Mpheni Defenders', 'Giyani Hotspurs', 'Vaal Professionals', 'JDR Stars Reserves'],
  3: ['City Sharks FC', 'Highveld Rockets', 'Mabopane Dynamos', 'Orlando All-Stars', 'Midrand Eagles', 'Ekurhuleni United', 'KwaThema Lions', 'Benoni Rovers'],
  4: ['University of Pretoria (AmaTuks)', 'Casric Stars', 'JDR Stars', 'Orbit College', 'Milford FC', 'Upington City', 'Black Leopards', 'Baroka FC'],
  5: ['Mamelodi Sundowns', 'Orlando Pirates', 'Kaizer Chiefs', 'Stellenbosch FC', 'Sekhukhune United', 'TS Galaxy', 'SuperSport United', 'Cape Town City'],
  6: ['Bafana Bafana XI', 'Nigeria Super Eagles', 'Morocco Atlas Lions', 'Egypt Pharaohs', 'Senegal Lions', 'Ivory Coast Elephants', 'Ghana Black Stars', 'Cameroon Indomitable'],
};

const SA_PLAYER_FIRST = ['Thabo', 'Sipho', 'Kabelo', 'Lyle', 'Percy', 'Themba', 'Teboho', 'Khuliso', 'Ronwen', 'Mpho', 'Tshegofatso', 'Evidence', 'Bongokuhle', 'Oswin', 'Iqraam', 'Relebohile'];
const SA_PLAYER_LAST = ['Mokoena', 'Zwane', 'Foster', 'Tau', 'Williams', 'Mudau', 'Makgopa', 'Appollis', 'Rayners', 'Mofokeng', 'Ndlovu', 'Dlamini', 'Kekana', 'Modiba', 'Shalulile', 'Khumalo'];

function clamp100(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function buildLeagueTable(rank: number, userClub: string): LeagueTeamRow[] {
  const tier = Math.min(6, Math.max(1, rank));
  const pool = [...(RANK_LEAGUE_CLUBS[tier] ?? RANK_LEAGUE_CLUBS[2])];
  if (!pool.includes(userClub)) {
    pool[0] = userClub;
  }
  const baseStrength = 48 + tier * 7;
  return pool.map((name, idx) => ({
    name,
    isUserClub: name === userClub,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gd: 0,
    points: 0,
    strength: baseStrength + (idx % 3) * 3,
  }));
}

export function generateClubPlayer(minRating: number, maxRating: number, pos?: SoccerPosition, isWonderkid = false): ManagerSquadPlayer {
  const positions: SoccerPosition[] = ['Goalkeeper', 'Defender', 'Midfielder', 'Winger', 'Striker'];
  const first = SA_PLAYER_FIRST[Math.floor(Math.random() * SA_PLAYER_FIRST.length)];
  const last = SA_PLAYER_LAST[Math.floor(Math.random() * SA_PLAYER_LAST.length)];
  const rating = Math.round(minRating + Math.random() * (maxRating - minRating));
  const age = isWonderkid ? 16 + Math.floor(Math.random() * 3) : 18 + Math.floor(Math.random() * 14);
  const wage = Math.round(Math.max(1200, (rating - 40) * 450));
  const value = Math.round(wage * (isWonderkid ? 26 : 16));
  return {
    id: `sq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: `${first} ${last}`,
    age,
    position: pos ?? positions[Math.floor(Math.random() * positions.length)],
    rating,
    wage,
    value,
    morale: 75,
    goalsSeason: 0,
    isWonderkid,
  };
}

export function generateSquad22(tier: number): ManagerSquadPlayer[] {
  const minR = 46 + tier * 5;
  const maxR = 60 + tier * 5;
  const slots: SoccerPosition[] = [
    'Goalkeeper', 'Goalkeeper',
    'Defender', 'Defender', 'Defender', 'Defender', 'Defender', 'Defender', 'Defender',
    'Midfielder', 'Midfielder', 'Midfielder', 'Midfielder', 'Midfielder', 'Midfielder',
    'Winger', 'Winger', 'Winger',
    'Striker', 'Striker', 'Striker', 'Striker',
  ];
  return slots.map((p) => generateClubPlayer(minR, maxR, p, false));
}

export function createInitialSoccerCareerState(): SoccerCareerState {
  const club = 'Mamelodi Dusty Stars';
  const table = buildLeagueTable(1, club);
  return {
    unlocked: false,
    trialOffered: false,
    trialCompleted: false,
    pendingTrialMoment: false,
    active: false,
    retired: false,
    rank: 1,
    position: 'Striker',
    clubName: club,
    leagueName: SOCCER_RANK_NAMES[1],
    contractSalary: 600,
    contractYearsLeft: 1,
    releaseClause: 5000,
    agentName: 'Thandi Maseko',
    managerTrust: 65,
    teammateBond: 55,
    lastTeammateNote: null,
    injuryMonths: 0,
    ruleStrikes: 0,
    followers: 45,
    sponsorName: null,
    sponsorMonthly: 0,
    attrs: {
      pace: 62,
      shooting: 60,
      passing: 56,
      dribbling: 61,
      defending: 42,
      fitness: 64,
      skill: 58,
    },
    seasonYear: 1,
    matchesPlayed: 0,
    matchesTotalInSeason: 14,
    seasonGoals: 0,
    seasonAssists: 0,
    seasonCleanSheets: 0,
    seasonCards: 0,
    avgMatchRating: 6.5,
    careerGoals: 0,
    careerCapsBafana: 0,
    leagueTable: table,
    nextOpponent: table.find((r) => !r.isUserClub)?.name ?? 'Sunnyside Cosmos',
    pendingMatch: null,
    pendingTransferOffers: [],
    managerClub: null,
  };
}

export function ensureSoccerCareerState(existing?: Partial<SoccerCareerState> | null): SoccerCareerState {
  const base = createInitialSoccerCareerState();
  if (!existing) return base;
  return {
    ...base,
    ...existing,
    attrs: { ...base.attrs, ...(existing.attrs ?? {}) },
    leagueTable: existing.leagueTable?.length ? existing.leagueTable : base.leagueTable,
    pendingTransferOffers: existing.pendingTransferOffers ?? [],
  };
}

export function getClubSalaryForRank(rank: number): number {
  switch (rank) {
    case 1: return 650;
    case 2: return 2800;
    case 3: return 6500;
    case 4: return 18500;
    case 5: return 62000;
    case 6: return 135000;
    case 7: return 175000;
    default: return 120000;
  }
}

export function startInteractiveMatch(prev: SoccerCareerState): { next: SoccerCareerState; ok: boolean; msg: string } {
  if (!prev.active || prev.retired) return { next: prev, ok: false, msg: 'No active playing contract.' };
  if (prev.injuryMonths > 0) return { next: prev, ok: false, msg: `Injured for ${prev.injuryMonths} more months — complete rehab first.` };
  if (prev.matchesPlayed >= prev.matchesTotalInSeason) return { next: prev, ok: false, msg: 'Season complete! Wrap up the season and inspect transfer offers.' };

  const next = structuredClone(prev);
  const opp = next.nextOpponent;
  next.pendingMatch = {
    step: 1,
    opponent: opp,
    userGoals: 0,
    oppGoals: 0,
    userAssists: 0,
    matchRating: 6.4,
    teammateEventNote: null,
    prompt: `Minute 18 vs ${opp}: You get the ball wide near the box with defenders closing fast!`,
    choices: [
      { id: 'dribble_box', label: '⚡ Dribble past defender & whip cross/shot' },
      { id: 'pass_teammate', label: '🎯 Thread clean through-pass to teammate' },
      { id: 'shoot_early', label: '🚀 Hit an early curler toward top corner' },
    ],
  };
  return { next, ok: true, msg: `Matchday kicked off vs ${opp}!` };
}

export function resolveInteractiveMatchStep(
  prev: SoccerCareerState,
  choiceId: string
): { next: SoccerCareerState; finished: boolean; summaryLog: string; tone: 'good' | 'bad' | 'milestone' } {
  const pm = prev.pendingMatch;
  if (!pm) {
    return { next: prev, finished: false, summaryLog: 'No active match.', tone: 'good' };
  }

  const next = structuredClone(prev);
  const cur = next.pendingMatch!;
  const skillEdge = (next.attrs.skill + next.attrs.fitness) / 200; // 0..1
  let logLine = '';

  if (cur.step === 1) {
    const roll = Math.random() + skillEdge * 0.28;
    if (choiceId === 'dribble_box' && roll > 0.62) {
      cur.userGoals += 1;
      cur.matchRating = Math.min(10, Number((cur.matchRating + 1.1).toFixed(1)));
      logLine = `18' — Electric dribble past two defenders and clinical finish! GOAL!`;
    } else if (choiceId === 'pass_teammate' && roll > 0.52) {
      cur.userGoals += 1;
      cur.userAssists += 1;
      cur.matchRating = Math.min(10, Number((cur.matchRating + 0.9).toFixed(1)));
      logLine = `21' — Razor-sharp assist! Teammate buried it cleanly.`;
    } else if (choiceId === 'shoot_early' && roll > 0.66) {
      cur.userGoals += 1;
      cur.matchRating = Math.min(10, Number((cur.matchRating + 1.2).toFixed(1)));
      logLine = `24' — SCREAMER from 25 yards into the top bins!`;
    } else {
      cur.oppGoals += Math.random() < 0.45 ? 1 : 0;
      logLine = `27' — Shot blocked cleanly; ${cur.opponent} countered hard.`;
    }
    cur.step = 2;
    cur.prompt = `${logLine} Now Minute 58 (Score ${cur.userGoals}-${cur.oppGoals}): Huge penalty/set-piece moment!`;
    cur.choices = [
      { id: 'step_up_pen', label: '⚽ Demand the ball & take responsibility' },
      { id: 'press_high', label: '🏃 Lead high press & win ball back cleanly' },
      { id: 'defend_shape', label: '🛡️ Hold tactical shape & track runners' },
    ];
    return { next, finished: false, summaryLog: logLine, tone: 'good' };
  }

  if (cur.step === 2) {
    const roll = Math.random() + skillEdge * 0.25;
    if (choiceId === 'step_up_pen' && roll > 0.54) {
      cur.userGoals += 1;
      cur.matchRating = Math.min(10, Number((cur.matchRating + 1.0).toFixed(1)));
      logLine = `61' — Ice-cold strike sent the keeper the wrong way!`;
    } else if (choiceId === 'press_high' && roll > 0.5) {
      cur.userAssists += 1;
      cur.matchRating = Math.min(10, Number((cur.matchRating + 0.7).toFixed(1)));
      logLine = `63' — Won possession in danger zone & set up a huge chance!`;
    } else if (choiceId === 'defend_shape' && roll > 0.42) {
      cur.matchRating = Math.min(10, Number((cur.matchRating + 0.5).toFixed(1)));
      logLine = `66' — Crucial sliding interception kept the backline solid.`;
    } else {
      cur.oppGoals += 1;
      cur.matchRating = Math.max(4.5, Number((cur.matchRating - 0.5).toFixed(1)));
      logLine = `68' — ${cur.opponent} capitalized on a lapse and scored!`;
    }
    cur.step = 3;
    cur.prompt = `${logLine} Minute 89 (${cur.userGoals}-${cur.oppGoals}): Final decisive play of the match!`;
    cur.choices = [
      { id: 'all_out_winner', label: '🔥 Sprint into the box for the 89th-min winner' },
      { id: 'calm_control', label: '🧠 Dictate tempo & lock down midfield' },
      { id: 'smart_foul', label: '🟨 Cynical tactical foul to stop breakaway' },
    ];
    return { next, finished: false, summaryLog: logLine, tone: 'good' };
  }

  // Step 3 -> Finish match, update table, season stats, & organic teammate event
  const roll = Math.random() + skillEdge * 0.28;
  if (choiceId === 'all_out_winner' && roll > 0.58) {
    cur.userGoals += 1;
    cur.matchRating = Math.min(10, Number((cur.matchRating + 1.1).toFixed(1)));
  } else if (choiceId === 'calm_control' && roll > 0.48) {
    cur.matchRating = Math.min(10, Number((cur.matchRating + 0.6).toFixed(1)));
  } else if (choiceId === 'smart_foul') {
    next.seasonCards += 1;
    cur.matchRating = Math.max(5.0, Number((cur.matchRating - 0.3).toFixed(1)));
  } else if (Math.random() < 0.42) {
    cur.oppGoals += 1;
  }

  const won = cur.userGoals > cur.oppGoals;
  const drew = cur.userGoals === cur.oppGoals;
  const playerGoalsScored = Math.max(0, cur.userGoals - (cur.userAssists > 0 ? 1 : 0));

  next.matchesPlayed += 1;
  next.seasonGoals += playerGoalsScored;
  next.careerGoals += playerGoalsScored;
  next.seasonAssists += cur.userAssists;
  if (cur.oppGoals === 0) next.seasonCleanSheets += 1;
  next.avgMatchRating = Number(
    ((next.avgMatchRating * (next.matchesPlayed - 1) + cur.matchRating) / next.matchesPlayed).toFixed(1)
  );
  next.managerTrust = clamp100(next.managerTrust + (won ? 5 : drew ? 1 : -3) + (cur.matchRating >= 8 ? 3 : 0));
  next.attrs.fitness = Math.max(30, next.attrs.fitness - 6);

  // Organic once-per-match teammate event (no farm buttons!)
  let teammateNote = '';
  if (cur.userAssists > 0) {
    next.teammateBond = clamp100(next.teammateBond + 4);
    teammateNote = 'Teammate Mfundo praised your vision in the dressing room (+4% Bond).';
  } else if (won) {
    next.teammateBond = clamp100(next.teammateBond + 3);
    teammateNote = 'Squad sang victory songs on the team bus (+3% Bond).';
  } else {
    teammateNote = 'Tense dressing room debrief after full-time.';
  }
  next.lastTeammateNote = teammateNote;

  // Update League Table (simulate user fixture + rest of fixtures cleanly)
  next.leagueTable = next.leagueTable.map((row) => {
    const r = { ...row };
    if (r.isUserClub) {
      r.played += 1;
      r.gd += cur.userGoals - cur.oppGoals;
      if (won) { r.won += 1; r.points += 3; }
      else if (drew) { r.drawn += 1; r.points += 1; }
      else { r.lost += 1; }
    } else if (r.name === cur.opponent) {
      r.played += 1;
      r.gd += cur.oppGoals - cur.userGoals;
      if (!won && !drew) { r.won += 1; r.points += 3; }
      else if (drew) { r.drawn += 1; r.points += 1; }
      else { r.lost += 1; }
    } else {
      r.played += 1;
      const simRoll = Math.random() + (r.strength - 60) * 0.01;
      if (simRoll > 0.65) { r.won += 1; r.points += 3; r.gd += 1; }
      else if (simRoll > 0.35) { r.drawn += 1; r.points += 1; }
      else { r.lost += 1; r.gd -= 1; }
    }
    return r;
  });

  const others = next.leagueTable.filter((r) => !r.isUserClub);
  next.nextOpponent = others[next.matchesPlayed % others.length]?.name ?? 'Orlando Pirates';
  next.pendingMatch = null;

  // Rank check / Bafana / Sponsors
  if (next.rank === 5 && !next.sponsorName && next.seasonGoals + next.seasonAssists >= 8) {
    next.sponsorName = 'Mzansi Boot & Energy Drink Deal';
    next.sponsorMonthly = 18000;
    next.followers += 12000;
  } else {
    next.followers += won ? 450 : 120;
  }

  // End-of-season transfer offers generated once season matches complete
  if (next.matchesPlayed >= next.matchesTotalInSeason) {
    const nextRank = Math.min(7, next.rank + (next.avgMatchRating >= 7.2 || next.seasonGoals >= 6 ? 1 : 0));
    const clubPool = RANK_LEAGUE_CLUBS[Math.min(6, nextRank)] ?? RANK_LEAGUE_CLUBS[5];
    const offerClubs = clubPool.filter((c) => c !== next.clubName).slice(0, 2);
    next.pendingTransferOffers = offerClubs.map((clubName, idx) => ({
      clubName,
      leagueRank: nextRank,
      monthlySalary: Math.round(getClubSalaryForRank(nextRank) * (idx === 0 ? 1.05 : 1.2)),
      signingBonus: Math.round(getClubSalaryForRank(nextRank) * 1.5),
      years: 2,
    }));
  }

  const summaryLog = `⚽ FT: ${next.clubName} ${cur.userGoals} - ${cur.oppGoals} ${cur.opponent} (Rating ${cur.matchRating}/10 · ${playerGoalsScored}G ${cur.userAssists}A). ${teammateNote}`;
  return {
    next,
    finished: true,
    summaryLog,
    tone: won ? 'milestone' : drew ? 'good' : 'bad',
  };
}

export function launchFootballManagerClub(
  prev: SoccerCareerState,
  opts: { clubName: string; badgeEmoji: string; clubColour: string; homeGround: string; startCash: number; isPlayerManager?: boolean }
): SoccerCareerState {
  const next = structuredClone(prev);
  const tier = 2; // Starts in ABC Motsepe League
  next.rank = opts.isPlayerManager ? 7 : 8;
  next.clubName = opts.clubName;
  next.leagueName = SOCCER_RANK_NAMES[next.rank];
  next.leagueTable = buildLeagueTable(tier, opts.clubName);
  next.matchesPlayed = 0;
  next.nextOpponent = next.leagueTable.find((r) => !r.isUserClub)?.name ?? 'Dondol Stars';
  next.managerClub = {
    active: true,
    isPlayerManager: Boolean(opts.isPlayerManager),
    clubName: opts.clubName,
    badgeEmoji: opts.badgeEmoji || '⚽',
    clubColour: opts.clubColour || '#10B981',
    homeGround: opts.homeGround || 'Pretoria Community Stadium',
    leagueTier: tier,
    clubCash: opts.startCash,
    ticketPrice: 60,
    stadiumLevel: 1,
    youthAcademyLevel: 1,
    boardConfidence: 72,
    boardTarget: 'Finish Top 3 in ABC Motsepe League & stay solvent',
    sponsorMonthly: 18000,
    formation: '4-3-3',
    tactics: 'Balanced',
    squad: generateSquad22(tier),
    transferMarket: [
      generateClubPlayer(56, 66, 'Striker', true),
      generateClubPlayer(62, 74, 'Midfielder', false),
      generateClubPlayer(60, 72, 'Winger', false),
      generateClubPlayer(58, 70, 'Defender', false),
      generateClubPlayer(59, 69, 'Goalkeeper', false),
    ],
  };
  return next;
}
