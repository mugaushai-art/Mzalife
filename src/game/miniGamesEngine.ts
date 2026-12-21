export type MiniGameCategory =
  | 'Cognitive & School'
  | 'Driving & Career'
  | 'Business & Governance'
  | 'Sports & Athletics'
  | 'Music & Creative'
  | 'Adult Virtual Odds (18+)';

export interface MiniGameDef {
  id: string;
  title: string;
  category: MiniGameCategory;
  emoji: string;
  minAge: number;
  isAdultVirtualOdds?: boolean;
  entryCostZar: number;
  rewardDescription: string;
  skillFocus: 'smarts' | 'health' | 'happiness' | 'looks' | 'money' | 'fame';
}

export interface MiniGameChallenge {
  gameId: string;
  prompt: string;
  contextNote: string;
  options: { id: string; label: string; isOptimal: boolean; riskFactor: number }[];
  defaultStakeTokens?: number;
}

export interface PlayerMiniGameStats {
  gamesPlayed: number;
  gamesWon: number;
  playedIds: string[];
  highScores: Record<string, number>;
  adultVirtualTokens: number;
  adultDailyWageredTokens: number;
  adultDailyLimitTokens: number;
  adultSelfExcluded: boolean;
}

export function createInitialMiniGameStats(): PlayerMiniGameStats {
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    playedIds: [],
    highScores: {},
    adultVirtualTokens: 500,
    adultDailyWageredTokens: 0,
    adultDailyLimitTokens: 200,
    adultSelfExcluded: false,
  };
}

export const MINI_GAMES_CATALOG: MiniGameDef[] = [
  // 1-6: Cognitive & School
  { id: 'mg_snellen_eye', title: 'Snellen Eye Test (Entertainment Only)', category: 'Cognitive & School', emoji: '👁️', minAge: 6, entryCostZar: 0, rewardDescription: 'Visual focus check (+Smarts, simulated only)', skillFocus: 'smarts' },
  { id: 'mg_school_maths', title: 'School Maths Quiz', category: 'Cognitive & School', emoji: '🧮', minAge: 6, entryCostZar: 0, rewardDescription: '+3 Smarts & +2 School Grade boost', skillFocus: 'smarts' },
  { id: 'mg_general_knowledge', title: 'General Knowledge Quiz', category: 'Cognitive & School', emoji: '🌍', minAge: 6, entryCostZar: 0, rewardDescription: '+3 Smarts on Mzansi & world trivia', skillFocus: 'smarts' },
  { id: 'mg_memory_grid', title: 'Memory Pattern Grid', category: 'Cognitive & School', emoji: '🧩', minAge: 6, entryCostZar: 0, rewardDescription: '+4 Smarts & concentration sharpness', skillFocus: 'smarts' },
  { id: 'mg_chess_tactics', title: 'Chess Tactics Puzzle', category: 'Cognitive & School', emoji: '♟️', minAge: 7, entryCostZar: 0, rewardDescription: '+4 Smarts & tactical foresight', skillFocus: 'smarts' },
  { id: 'mg_logic_deduction', title: 'Logic Deduction', category: 'Cognitive & School', emoji: '🧠', minAge: 8, entryCostZar: 0, rewardDescription: '+4 Smarts analytical bonus', skillFocus: 'smarts' },

  // 7-13: Driving, Health, Practical & Career
  { id: 'mg_k53_learners', title: "Learner's Licence K53 Test", category: 'Driving & Career', emoji: '🚦', minAge: 17, entryCostZar: 108, rewardDescription: '+4 Smarts & K53 road code readiness', skillFocus: 'smarts' },
  { id: 'mg_driving_reaction', title: 'Driving Obstacle Reaction', category: 'Driving & Career', emoji: '🚗', minAge: 18, entryCostZar: 0, rewardDescription: 'Safe hazard avoidance (+Health/+Smarts)', skillFocus: 'health' },
  { id: 'mg_job_interview', title: 'Job Interview Challenge', category: 'Driving & Career', emoji: '💼', minAge: 16, entryCostZar: 0, rewardDescription: '+4 Work Performance & confidence', skillFocus: 'smarts' },
  { id: 'mg_typing_speed', title: 'Typing Speed Challenge', category: 'Driving & Career', emoji: '⌨️', minAge: 10, entryCostZar: 0, rewardDescription: '+3 Smarts & admin speed', skillFocus: 'smarts' },
  { id: 'mg_coding_logic', title: 'Coding Logic Puzzle', category: 'Driving & Career', emoji: '💻', minAge: 12, entryCostZar: 0, rewardDescription: '+4 Smarts & freelance dev payout', skillFocus: 'money' },
  { id: 'mg_first_aid_edu', title: 'First Aid Quiz (Educational)', category: 'Driving & Career', emoji: '🩹', minAge: 10, entryCostZar: 0, rewardDescription: '+3 Smarts (Educational sim, not medical advice)', skillFocus: 'smarts' },
  { id: 'mg_public_speaking', title: 'Public Speaking Confidence', category: 'Driving & Career', emoji: '🎤', minAge: 12, entryCostZar: 0, rewardDescription: '+3 Reputation & +3 Happiness', skillFocus: 'fame' },

  // 14-21: Business, Governance & Travel Practical
  { id: 'mg_business_negotiation', title: 'Business Negotiation', category: 'Business & Governance', emoji: '🤝', minAge: 18, entryCostZar: 0, rewardDescription: 'Bonus R2,500–R6,500 deal commission', skillFocus: 'money' },
  { id: 'mg_startup_pitch', title: 'Startup Pitch Defense', category: 'Business & Governance', emoji: '🚀', minAge: 18, entryCostZar: 0, rewardDescription: '+4 Smarts & investor credibility', skillFocus: 'smarts' },
  { id: 'mg_tender_scoring', title: 'Tender Bid Scoring', category: 'Business & Governance', emoji: '📑', minAge: 18, entryCostZar: 0, rewardDescription: '+4 Procurement & compliance skill', skillFocus: 'smarts' },
  { id: 'mg_political_debate', title: 'Political Debate', category: 'Business & Governance', emoji: '🏛️', minAge: 18, entryCostZar: 0, rewardDescription: '+3 Approval / Civic Reputation', skillFocus: 'fame' },
  { id: 'mg_campaign_speech', title: 'Campaign Speech Timing', category: 'Business & Governance', emoji: '📣', minAge: 18, entryCostZar: 0, rewardDescription: '+3 Happiness & Rally Energy', skillFocus: 'happiness' },
  { id: 'mg_election_strategy', title: 'Election District Strategy', category: 'Business & Governance', emoji: '🗳️', minAge: 18, entryCostZar: 0, rewardDescription: '+4 Smarts on voter turnout maps', skillFocus: 'smarts' },
  { id: 'mg_shopping_budget', title: 'Shopping Smart Budget', category: 'Business & Governance', emoji: '🛒', minAge: 12, entryCostZar: 0, rewardDescription: 'Save R450–R1,200 on groceries & utility bills', skillFocus: 'money' },
  { id: 'mg_airport_checklist', title: 'Airport Travel Checklist', category: 'Business & Governance', emoji: '🛫', minAge: 14, entryCostZar: 0, rewardDescription: '+2 Smarts & stress-free customs clearance', skillFocus: 'smarts' },
  { id: 'mg_inventory_stock', title: 'Inventory Stock Control', category: 'Business & Governance', emoji: '📦', minAge: 16, entryCostZar: 0, rewardDescription: 'Spaza/Retail efficiency (+R1,800 margin)', skillFocus: 'money' },

  // 23-29: Sports & Athletics
  { id: 'mg_football_penalty', title: 'Football Penalty Shootout', category: 'Sports & Athletics', emoji: '⚽', minAge: 7, entryCostZar: 0, rewardDescription: '+4 Happiness & +3 Health', skillFocus: 'health' },
  { id: 'mg_basketball_ft', title: 'Basketball Free Throws', category: 'Sports & Athletics', emoji: '🏀', minAge: 7, entryCostZar: 0, rewardDescription: '+4 Happiness & +2 Health', skillFocus: 'health' },
  { id: 'mg_cricket_batting', title: 'Cricket Batting Timing', category: 'Sports & Athletics', emoji: '🏏', minAge: 7, entryCostZar: 0, rewardDescription: '+4 Happiness & +3 Health', skillFocus: 'health' },
  { id: 'mg_track_sprint', title: 'Track Sprint Rhythm', category: 'Sports & Athletics', emoji: '🏃', minAge: 7, entryCostZar: 0, rewardDescription: '+4 Health & stamina conditioning', skillFocus: 'health' },
  { id: 'mg_boxing_guard', title: 'Boxing Timing & Guard', category: 'Sports & Athletics', emoji: '🥊', minAge: 13, entryCostZar: 0, rewardDescription: '+4 Health & +2 Looks', skillFocus: 'health' },
  { id: 'mg_gym_reps', title: 'Gym Rep Rhythm', category: 'Sports & Athletics', emoji: '🏋️', minAge: 14, entryCostZar: 100, rewardDescription: '+4 Health & +3 Looks', skillFocus: 'looks' },
  { id: 'mg_fishing_tension', title: 'Fishing Line Tension', category: 'Sports & Athletics', emoji: '🎣', minAge: 8, entryCostZar: 0, rewardDescription: '+5 Happiness & calm catch bonus', skillFocus: 'happiness' },

  // 30-36: Music, Farming, Culinary & Creative
  { id: 'mg_cooking_timing', title: 'Cooking Timing Challenge', category: 'Music & Creative', emoji: '🍲', minAge: 10, entryCostZar: 0, rewardDescription: '+3 Health & +4 Happiness', skillFocus: 'happiness' },
  { id: 'mg_farming_harvest', title: 'Farming Crop Harvest', category: 'Music & Creative', emoji: '🌽', minAge: 10, entryCostZar: 0, rewardDescription: '+R1,500 fresh produce market sale', skillFocus: 'money' },
  { id: 'mg_beat_producer', title: 'Beat Producer Rhythm', category: 'Music & Creative', emoji: '🎛️', minAge: 12, entryCostZar: 0, rewardDescription: '+4 Music Craft & +3 Happiness', skillFocus: 'fame' },
  { id: 'mg_dj_crossfade', title: 'DJ Crowd Crossfade', category: 'Music & Creative', emoji: '🎧', minAge: 15, entryCostZar: 0, rewardDescription: '+R2,200 club mix bonus & +3 Fame', skillFocus: 'fame' },
  { id: 'mg_singing_pitch', title: 'Singing Pitch Matcher', category: 'Music & Creative', emoji: '🎙️', minAge: 8, entryCostZar: 0, rewardDescription: '+4 Music Craft & +4 Happiness', skillFocus: 'fame' },
  { id: 'mg_photography_framing', title: 'Photography Framing', category: 'Music & Creative', emoji: '📷', minAge: 10, entryCostZar: 0, rewardDescription: '+3 Looks & +3 Happiness', skillFocus: 'looks' },
  { id: 'mg_dance_beat', title: 'Dance Beat Timing', category: 'Music & Creative', emoji: '🕺', minAge: 6, entryCostZar: 0, rewardDescription: '+4 Happiness & +2 Health', skillFocus: 'happiness' },

  // 37-40: Adult Virtual Odds (18+ STRICTLY VIRTUAL TOKENS, NO CASH-OUT, DAILY CAP & SELF-EXCLUSION)
  { id: 'mg_virtual_slots', title: 'Virtual Slot Machine (Adult 18+)', category: 'Adult Virtual Odds (18+)', emoji: '🎰', minAge: 18, isAdultVirtualOdds: true, entryCostZar: 0, rewardDescription: 'Virtual chips only — zero real-money cashout', skillFocus: 'happiness' },
  { id: 'mg_virtual_horses', title: 'Virtual Horse Race Odds (Adult 18+)', category: 'Adult Virtual Odds (18+)', emoji: '🏇', minAge: 18, isAdultVirtualOdds: true, entryCostZar: 0, rewardDescription: 'Virtual chips only — zero real-money cashout', skillFocus: 'happiness' },
  { id: 'mg_virtual_football', title: 'Virtual Football Predictor (Adult 18+)', category: 'Adult Virtual Odds (18+)', emoji: '🏟️', minAge: 18, isAdultVirtualOdds: true, entryCostZar: 0, rewardDescription: 'Virtual chips only — zero real-money cashout', skillFocus: 'happiness' },
  { id: 'mg_virtual_basketball', title: 'Virtual Basketball Predictor (Adult 18+)', category: 'Adult Virtual Odds (18+)', emoji: '🏀', minAge: 18, isAdultVirtualOdds: true, entryCostZar: 0, rewardDescription: 'Virtual chips only — zero real-money cashout', skillFocus: 'happiness' },
];

const SPECIFIC_CHALLENGES: Record<string, MiniGameChallenge> = {
  mg_snellen_eye: {
    gameId: 'mg_snellen_eye',
    prompt: 'Row 6 on the Snellen Chart reads: "E D F C Z P". Which letter sits 4th?',
    contextNote: 'Entertainment visual-focus challenge only (not clinical eye diagnostics).',
    options: [
      { id: 'a', label: 'Letter C', isOptimal: true, riskFactor: 0 },
      { id: 'b', label: 'Letter Z', isOptimal: false, riskFactor: 0.8 },
      { id: 'c', label: 'Letter F', isOptimal: false, riskFactor: 0.7 },
    ],
  },
  mg_school_maths: {
    gameId: 'mg_school_maths',
    prompt: 'Quick Algebra Check: If 3x + 15 = 42, what is x?',
    contextNote: 'CAPS Mathematics speed check.',
    options: [
      { id: 'a', label: 'x = 9', isOptimal: true, riskFactor: 0 },
      { id: 'b', label: 'x = 7', isOptimal: false, riskFactor: 0.9 },
      { id: 'c', label: 'x = 12', isOptimal: false, riskFactor: 0.9 },
    ],
  },
  mg_k53_learners: {
    gameId: 'mg_k53_learners',
    prompt: 'K53 Rule: At an uncontrolled 4-way intersection, who has right of way?',
    contextNote: 'South African Road Traffic Act simulation.',
    options: [
      { id: 'a', label: 'Vehicle that stopped first; yield to right if simultaneous', isOptimal: true, riskFactor: 0 },
      { id: 'b', label: 'Fastest taxi flashing brights', isOptimal: false, riskFactor: 1 },
      { id: 'c', label: 'Whoever turns left without indicating', isOptimal: false, riskFactor: 0.95 },
    ],
  },
  mg_first_aid_edu: {
    gameId: 'mg_first_aid_edu',
    prompt: 'Educational Check: Someone is choking silently and cannot cough. Best immediate step?',
    contextNote: 'Simulated educational drill — consult certified paramedics in real life.',
    options: [
      { id: 'a', label: 'Call emergency services & perform 5 back blows / abdominal thrusts', isOptimal: true, riskFactor: 0 },
      { id: 'b', label: 'Pour cold water over their shoes', isOptimal: false, riskFactor: 1 },
      { id: 'c', label: 'Tell them to lie flat immediately', isOptimal: false, riskFactor: 0.9 },
    ],
  },
  mg_tender_scoring: {
    gameId: 'mg_tender_scoring',
    prompt: '80/20 PPPFA Evaluation: A tender asks for Tax Clearance PIN & CSD MAAA number. Which bid qualifies?',
    contextNote: 'Public procurement compliance evaluation.',
    options: [
      { id: 'a', label: 'Verified CSD MAAA + Active SARS PIN + B-BBEE Affidavit', isOptimal: true, riskFactor: 0 },
      { id: 'b', label: 'Handwritten quote promising CSD later next year', isOptimal: false, riskFactor: 1 },
      { id: 'c', label: 'Unsigned PDF without director ID copies', isOptimal: false, riskFactor: 1 },
    ],
  },
};

export function generateMiniGameChallenge(gameId: string): MiniGameChallenge {
  if (SPECIFIC_CHALLENGES[gameId]) return SPECIFIC_CHALLENGES[gameId];
  const def = MINI_GAMES_CATALOG.find((g) => g.id === gameId);
  if (!def) {
    return {
      gameId,
      prompt: 'Focus and pick the disciplined move:',
      contextNote: 'Simulated interactive mini-game.',
      options: [
        { id: 'a', label: 'Execute clean strategy', isOptimal: true, riskFactor: 0.1 },
        { id: 'b', label: 'Rush blindly', isOptimal: false, riskFactor: 0.7 },
      ],
    };
  }

  if (def.isAdultVirtualOdds) {
    return {
      gameId,
      prompt: `${def.title} — Pick your virtual wager tier (Virtual Tokens ONLY, zero cashout):`,
      contextNote: 'Adult 18+ Entertainment Mode. Daily token caps & self-exclusion strictly enforced.',
      defaultStakeTokens: 25,
      options: [
        { id: 'safe', label: 'Balanced Virtual Pick (1.8x odds, 25 Tokens)', isOptimal: true, riskFactor: 0.42 },
        { id: 'bold', label: 'Long-Shot Virtual Pick (3.5x odds, 40 Tokens)', isOptimal: false, riskFactor: 0.72 },
        { id: 'conserv', label: 'Conservative Virtual Pick (1.3x odds, 15 Tokens)', isOptimal: true, riskFactor: 0.28 },
      ],
    };
  }

  return {
    gameId,
    prompt: `${def.emoji} ${def.title}: Choose your execution technique:`,
    contextNote: def.rewardDescription,
    options: [
      { id: 'focus', label: 'Timed Precision & Preparation (High Success)', isOptimal: true, riskFactor: 0.12 },
      { id: 'flashy', label: 'High-Risk Freestyle Improvisation', isOptimal: false, riskFactor: 0.48 },
      { id: 'rush', label: 'Shortcut & Rush Finish', isOptimal: false, riskFactor: 0.78 },
    ],
  };
}

export function playInteractiveMiniGame(
  stats: PlayerMiniGameStats,
  opts: {
    gameId: string;
    optionId: string;
    playerAge: number;
    playerMoney: number;
    seed?: number;
  }
): {
  nextStats: PlayerMiniGameStats;
  ok: boolean;
  won: boolean;
  score: number;
  moneyDelta: number;
  statDeltas: { smarts: number; health: number; happiness: number; looks: number; fame: number };
  msg: string;
} {
  const def = MINI_GAMES_CATALOG.find((g) => g.id === opts.gameId);
  if (!def) {
    return {
      nextStats: stats,
      ok: false,
      won: false,
      score: 0,
      moneyDelta: 0,
      statDeltas: { smarts: 0, health: 0, happiness: 0, looks: 0, fame: 0 },
      msg: 'Mini-game not found.',
    };
  }
  if (opts.playerAge < def.minAge) {
    return {
      nextStats: stats,
      ok: false,
      won: false,
      score: 0,
      moneyDelta: 0,
      statDeltas: { smarts: 0, health: 0, happiness: 0, looks: 0, fame: 0 },
      msg: `${def.title} requires Age ${def.minAge}+.`,
    };
  }
  if (def.isAdultVirtualOdds && stats.adultSelfExcluded) {
    return {
      nextStats: stats,
      ok: false,
      won: false,
      score: 0,
      moneyDelta: 0,
      statDeltas: { smarts: 0, health: 0, happiness: 0, looks: 0, fame: 0 },
      msg: 'Self-Exclusion Active: Adult virtual odds games are locked for responsible play protection.',
    };
  }
  if (opts.playerMoney < def.entryCostZar) {
    return {
      nextStats: stats,
      ok: false,
      won: false,
      score: 0,
      moneyDelta: 0,
      statDeltas: { smarts: 0, health: 0, happiness: 0, looks: 0, fame: 0 },
      msg: `Need R${def.entryCostZar} entry fee for ${def.title}.`,
    };
  }

  const next = structuredClone(stats);
  const challenge = generateMiniGameChallenge(opts.gameId);
  const chosen = challenge.options.find((o) => o.id === opts.optionId) ?? challenge.options[0];
  const roll = typeof opts.seed === 'number' ? Math.abs(Math.sin(opts.seed)) % 1 : Math.random();

  if (def.isAdultVirtualOdds) {
    const stake = chosen.id === 'bold' ? 40 : chosen.id === 'conserv' ? 15 : 25;
    if (next.adultDailyWageredTokens + stake > next.adultDailyLimitTokens) {
      return {
        nextStats: stats,
        ok: false,
        won: false,
        score: 0,
        moneyDelta: 0,
        statDeltas: { smarts: 0, health: 0, happiness: 0, looks: 0, fame: 0 },
        msg: `Daily Responsible Play Limit Reached (${next.adultDailyLimitTokens} virtual tokens/period). Come back next cycle.`,
      };
    }
    if (next.adultVirtualTokens < stake) {
      next.adultVirtualTokens += 100; // Free virtual daily top-up, never costs or pays real cash
    }
    next.adultDailyWageredTokens += stake;
    next.gamesPlayed += 1;
    if (!next.playedIds.includes(def.id)) next.playedIds.push(def.id);

    const won = roll > chosen.riskFactor;
    const payoutTokens = won ? Math.round(stake * (chosen.id === 'bold' ? 3.5 : chosen.id === 'conserv' ? 1.3 : 1.8)) : 0;
    next.adultVirtualTokens = Math.max(0, next.adultVirtualTokens - stake + payoutTokens);
    if (won) next.gamesWon += 1;
    const score = won ? payoutTokens : 0;
    next.highScores[def.id] = Math.max(next.highScores[def.id] ?? 0, score);

    return {
      nextStats: next,
      ok: true,
      won,
      score,
      moneyDelta: 0, // Strictly zero ZAR payout/cashout!
      statDeltas: { smarts: 0, health: 0, happiness: won ? 3 : -2, looks: 0, fame: 0 },
      msg: won
        ? `${def.emoji} Won ${payoutTokens} Virtual Tokens in ${def.title}! (Virtual currency only — no real-money cashout)`
        : `${def.emoji} Virtual wager missed (${stake} Virtual Tokens). Remaining: ${next.adultVirtualTokens} Tokens.`,
    };
  }

  const won = chosen.isOptimal && roll >= chosen.riskFactor * 0.6;
  const score = won ? Math.round(75 + roll * 25) : Math.round(30 + roll * 35);
  next.gamesPlayed += 1;
  if (won) next.gamesWon += 1;
  if (!next.playedIds.includes(def.id)) next.playedIds.push(def.id);
  next.highScores[def.id] = Math.max(next.highScores[def.id] ?? 0, score);

  let moneyDelta = -def.entryCostZar;
  const statDeltas = { smarts: 0, health: 0, happiness: won ? 3 : -1, looks: 0, fame: 0 };

  if (won) {
    if (def.skillFocus === 'smarts') statDeltas.smarts = 3;
    if (def.skillFocus === 'health') statDeltas.health = 3;
    if (def.skillFocus === 'looks') {
      statDeltas.looks = 3;
      statDeltas.health = 2;
    }
    if (def.skillFocus === 'fame') statDeltas.fame = 2;
    if (def.skillFocus === 'money') {
      moneyDelta += def.id === 'mg_business_negotiation' ? 3800 : def.id === 'mg_inventory_stock' ? 1800 : 1400;
    }
  } else {
    if (def.skillFocus === 'smarts') statDeltas.smarts = 1;
  }

  return {
    nextStats: next,
    ok: true,
    won,
    score,
    moneyDelta,
    statDeltas,
    msg: won
      ? `${def.emoji} ${def.title} Cleared! Score ${score}/100.${moneyDelta > 0 ? ` Earned R${moneyDelta.toLocaleString('en-ZA')}.` : ''}`
      : `${def.emoji} ${def.title} Completed (${score}/100) — keep practising your precision!`,
  };
}
