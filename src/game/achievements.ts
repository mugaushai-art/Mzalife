export type AchievementCategory =
  | 'Education'
  | 'Career'
  | 'Finance'
  | 'Business'
  | 'Relationships'
  | 'Music & Entertainment'
  | 'Politics & Society'
  | 'Travel'
  | 'Digital Life'
  | 'Personal Development';

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'Education',
  'Career',
  'Finance',
  'Business',
  'Relationships',
  'Music & Entertainment',
  'Politics & Society',
  'Travel',
  'Digital Life',
  'Personal Development',
];

export interface AchievementDef {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  emoji: string;
}

export interface AchievementCheckInput {
  age?: number;
  money: number;
  matricTier?: string;
  hasBursary?: boolean;
  universityDegree?: string | null;
  completedCommunityCollege?: boolean;
  completedCourses?: string[];
  completedQualifications?: string[];
  completedShortCourses?: string[];
  stats?: { health: number; happiness: number; smarts: number; looks: number };
  job: { id: string; title: string; sector?: string; monthlySalary?: number; promotions?: number } | null;
  jobsHeld?: string[];
  jobMonthsWorked?: number;
  timesFired?: number;
  totalPromotions?: number;
  murderCount?: number;
  escapedPrisonCount?: number;
  policeBribeCount?: number;
  totalBribes?: number;
  kidsCount?: number;
  cheatedCaughtCount?: number;
  betrayedCount?: number;
  partnersCount?: number;
  partner?: string | null;
  contacts?: { group?: string; status?: number; trust?: number; affection?: number; isMarried?: boolean }[];
  bankAccounts?: { balance: number; tierId?: string }[];
  livePortfolio?: Record<string, { units: number }>;
  stockPortfolio?: Record<string, number>;
  ownedCars?: unknown[];
  ownedHouses?: unknown[];
  ownedShops?: unknown[];
  totalTaxesPaid?: number;
  actorFame?: number;
  musicFame?: number;
  reputation?: number;
  karma?: number;
  tiktok?: { followers: number; videosPosted: number; totalLikes: number } | null;
  socialApps?: {
    openedPlatforms?: Record<string, boolean>;
    followersIg?: number;
    friendsFb?: number;
  };
  politicalOffice?: { roleId: string; policiesEnacted: number } | null;
  hasCriminalRecord?: boolean;
  jailCount?: number;
  completedPrisonStorylines?: number[];
  backToCrimeUnlocked?: boolean;
  isGodfather?: boolean;
  unlockedAchievements?: string[];
  // Extended v1.0 subsystem snapshots (optional so simple checks still work)
  entrepreneurship?: {
    companies: { staffCount: number; valuationZar: number }[];
    tendersAwardedCount: number;
    investorDeals: { fundingZar: number }[];
  };
  travelState?: {
    hasSmartId: boolean;
    hasSaPassport: boolean;
    visitedCountryCodes: string[];
    approvedVisas: Record<string, unknown>;
    tripsTaken: unknown[];
  };
  musicCareer?: {
    releases: { streamsTotal: number }[];
    gigsPerformed: number;
    royaltiesEarnedZar: number;
    tourUnlocked: boolean;
  };
  miniGameStats?: {
    gamesPlayed: number;
    gamesWon: number;
    playedIds: string[];
    adultSelfExcluded: boolean;
  };
  expandedPolitics?: {
    foundedParty: unknown | null;
    judicialStrikesCount: number;
  };
  crimeSyndicateState?: {
    joinedSyndicateId: string | null;
    operationsCompleted: number;
  };
}

export const SA_ACHIEVEMENTS: AchievementDef[] = [
  // 1. EDUCATION (10)
  { id: 'ed_first_short', category: 'Education', title: 'Skill Builder', description: 'Complete your first accredited Short Course', emoji: '📘' },
  { id: 'ed_five_short', category: 'Education', title: 'Lifelong Learner', description: 'Complete 5 Short Courses', emoji: '📚' },
  { id: 'ed_matric_bachelor', category: 'Education', title: 'Matric Exemption', description: 'Pass Matric with a Bachelor Admission', emoji: '🎓' },
  { id: 'ed_bursary_winner', category: 'Education', title: 'Merit Scholar', description: 'Win a Merit Matric Bursary', emoji: '🏅' },
  { id: 'ed_first_hc_dip', category: 'Education', title: 'Tertiary Starter', description: 'Earn a Higher Certificate or Diploma', emoji: '📜' },
  { id: 'ed_bachelor_deg', category: 'Education', title: 'University Graduate', description: 'Earn any Bachelor Degree', emoji: '🏛️' },
  { id: 'ed_honours', category: 'Education', title: 'Honours Scholar', description: 'Earn an NQF-8 Honours Degree', emoji: '🎗️' },
  { id: 'ed_masters', category: 'Education', title: 'Master of Discipline', description: 'Earn an NQF-9 Masters Degree', emoji: '🔬' },
  { id: 'ed_phd_doctorate', category: 'Education', title: 'Doctorate Conferral', description: 'Earn an NQF-10 PhD Qualification', emoji: '🎖️' },
  { id: 'ed_mbchb_physician', category: 'Education', title: 'Hippocratic Oath', description: 'Complete the full 6-Year MBChB Medicine Degree', emoji: '🩺' },

  // 2. CAREER (10 — includes 4 preserved legacy IDs)
  { id: 'car_first_job', category: 'Career', title: 'First Payslip', description: 'Get hired for your first job', emoji: '🪪' },
  { id: 'job_10_years', category: 'Career', title: 'Long Service Award', description: 'Worked 10 Years at Same Job', emoji: '💼' },
  { id: 'fired_5_times', category: 'Career', title: 'Pink Slip Collector', description: 'Got Fired 5 Times', emoji: '📦' },
  { id: 'became_ceo', category: 'Career', title: 'Became CEO', description: 'Reached the top executive chair as CEO', emoji: '👑' },
  { id: 'promoted_3', category: 'Career', title: 'Corporate Climber', description: 'Earned 3+ Job Promotions', emoji: '📈' },
  { id: 'car_five_roles', category: 'Career', title: 'Versatile CV', description: 'Hold 5 different career roles in one life', emoji: '🗂️' },
  { id: 'car_high_salary', category: 'Career', title: 'Six-Figure Earner', description: 'Earn R100,000+ monthly salary', emoji: '💳' },
  { id: 'car_medical_prac', category: 'Career', title: 'Theatre Scrubs', description: 'Practice as a licensed Doctor or Surgeon', emoji: '⚕️' },
  { id: 'car_legal_counsel', category: 'Career', title: 'Officer of the Court', description: 'Practice as an Attorney, Advocate or Judge', emoji: '⚖️' },
  { id: 'car_pilot_or_astro', category: 'Career', title: 'Captain of the Skies', description: 'Serve as Commercial Airline Pilot', emoji: '✈️' },

  // 3. FINANCE (10 — includes preserved millionaire ID)
  { id: 'fin_first_bank', category: 'Finance', title: 'Banked Citizen', description: 'Open your first SA bank account', emoji: '🏦' },
  { id: 'fin_100k_net', category: 'Finance', title: 'Six-Digit Cash', description: 'Hold R100,000+ liquid cash or bank savings', emoji: '💵' },
  { id: 'millionaire', category: 'Finance', title: 'Sandton Millionaire', description: 'Stacked R1,000,000+ Cash', emoji: '💎' },
  { id: 'fin_10m_tycoon', category: 'Finance', title: 'JSE Heavyweight', description: 'Reach R10,000,000+ total liquid wealth', emoji: '🦅' },
  { id: 'fin_first_asset_trade', category: 'Finance', title: 'Market Investor', description: 'Own JSE stocks or live market assets', emoji: '📊' },
  { id: 'fin_car_owner', category: 'Finance', title: 'Keys in Hand', description: 'Purchase your own vehicle', emoji: '🚗' },
  { id: 'fin_homeowner', category: 'Finance', title: 'Title Deed Holder', description: 'Buy your first residential property', emoji: '🏠' },
  { id: 'fin_property_mogul', category: 'Finance', title: 'Property Baron', description: 'Own 3 or more residential properties', emoji: '🏘️' },
  { id: 'fin_sars_compliant', category: 'Finance', title: 'Good Taxpayer', description: 'Contribute R50,000+ in lifetime SARS taxes', emoji: '🧾' },
  { id: 'fin_multi_bank', category: 'Finance', title: 'Diversified Banking', description: 'Maintain accounts across 2+ banks', emoji: '🏛️' },

  // 4. BUSINESS (10)
  { id: 'biz_first_shop', category: 'Business', title: 'Kasi Hustle Owner', description: 'Own a Spaza, Kota Shop, or Car Wash', emoji: '🏪' },
  { id: 'biz_founded_pty', category: 'Business', title: 'CIPC Registered', description: 'Found an enterprise in the 50-Venture Builder', emoji: '🏢' },
  { id: 'biz_multi_venture', category: 'Business', title: 'Portfolio Builder', description: 'Operate 2+ registered companies', emoji: '📈' },
  { id: 'biz_investor_backed', category: 'Business', title: 'Venture Backed', description: 'Secure funding from a SA Private Investor', emoji: '🤝' },
  { id: 'biz_10m_val', category: 'Business', title: 'Scale-Up Founder', description: 'Grow a company valuation above R1,000,000', emoji: '🚀' },
  { id: 'biz_employer_20', category: 'Business', title: 'Job Creator', description: 'Employ 20+ staff across your company', emoji: '👷' },
  { id: 'biz_first_tender', category: 'Business', title: 'CSD Compliant', description: 'Win your first 14-Stage Government Tender', emoji: '📑' },
  { id: 'biz_three_tenders', category: 'Business', title: 'Infrastructure Partner', description: 'Successfully execute 3 Public Tenders', emoji: '🏗️' },
  { id: 'biz_franchise_fleet', category: 'Business', title: 'Retail Group', description: 'Own 3 or more local trading stores', emoji: '🛒' },
  { id: 'biz_unicorn_val', category: 'Business', title: 'Mzansi Titan', description: 'Reach R10,000,000+ company valuation', emoji: '👑' },

  // 5. RELATIONSHIPS (10 — includes 3 preserved legacy IDs)
  { id: 'rel_first_date', category: 'Relationships', title: 'First Love', description: 'Start a romantic partnership', emoji: '💘' },
  { id: 'rel_married', category: 'Relationships', title: 'Lobola & Vows', description: 'Get legally married', emoji: '💍' },
  { id: 'had_5_kids', category: 'Relationships', title: 'Big Mzansi Family', description: 'Had 5 Kids', emoji: '👶' },
  { id: 'cheated_caught', category: 'Relationships', title: 'Caught Red-Handed', description: 'Cheated and Got Caught', emoji: '💔' },
  { id: 'betrayed_friend', category: 'Relationships', title: 'Snake Season', description: 'Betrayed a Friend or Faced Betrayal', emoji: '🐍' },
  { id: 'rel_deep_trust', category: 'Relationships', title: 'Unbreakable Bond', description: 'Reach 95%+ Trust & Relationship with someone', emoji: '🫂' },
  { id: 'rel_big_circle', category: 'Relationships', title: 'Community Connector', description: 'Maintain 12+ people in your social network', emoji: '🫶' },
  { id: 'rel_first_child', category: 'Relationships', title: 'Proud Parent', description: 'Welcome your first child', emoji: '🍼' },
  { id: 'rel_family_keeper', category: 'Relationships', title: 'Heart of Home', description: 'Keep a parent above 85% relationship', emoji: '🏡' },
  { id: 'rel_loyal_spouse', category: 'Relationships', title: 'Golden Marriage', description: 'Married spouse with 90%+ Affection', emoji: '💐' },

  // 6. MUSIC & ENTERTAINMENT (10)
  { id: 'mus_first_gig', category: 'Music & Entertainment', title: 'Open Mic Night', description: 'Perform your first paid booking or club gig', emoji: '🎤' },
  { id: 'mus_ten_gigs', category: 'Music & Entertainment', title: 'Live Circuit Regular', description: 'Perform 10 live bookings', emoji: '🎧' },
  { id: 'mus_first_release', category: 'Music & Entertainment', title: 'Master Recording', description: 'Release a Single, EP, or Studio Album', emoji: '💿' },
  { id: 'mus_million_streams', category: 'Music & Entertainment', title: 'Streaming Hit', description: 'Cross 1,000,000 total cumulative streams', emoji: '🔊' },
  { id: 'mus_royalty_100k', category: 'Music & Entertainment', title: 'SAMRO Payout', description: 'Earn R100,000+ in Music Royalties & Gigs', emoji: '🎶' },
  { id: 'mus_world_tour', category: 'Music & Entertainment', title: 'Global Headliner', description: 'Unlock World Arena Tour tier', emoji: '🌍' },
  { id: 'mus_actor_fame', category: 'Music & Entertainment', title: 'Screen Star', description: 'Reach 50+ Actor Fame', emoji: '🎬' },
  { id: 'mus_music_icon', category: 'Music & Entertainment', title: 'Amapiano Legend', description: 'Reach 80+ Music Fame', emoji: '🏆' },
  { id: 'mus_dual_threat', category: 'Music & Entertainment', title: 'Double Entertainer', description: 'Hold 40+ Fame in both Acting & Music', emoji: '⭐' },
  { id: 'mus_catalog_five', category: 'Music & Entertainment', title: 'Catalogue Builder', description: 'Release 5+ discography projects', emoji: '📀' },

  // 7. POLITICS & SOCIETY (10 — includes 4 preserved Crime/Civic legacy IDs)
  { id: 'pol_voter_18', category: 'Politics & Society', title: 'Democratic Voice', description: 'Reach voting age and participate in civic society', emoji: '🗳️' },
  { id: 'pol_custom_party', category: 'Politics & Society', title: 'Party Founder', description: 'Register your own IEC Political Party', emoji: '🏛️' },
  { id: 'pol_elected_office', category: 'Politics & Society', title: 'Public Servant', description: 'Win election as Councillor, Mayor, Minister or President', emoji: '🎖️' },
  { id: 'pol_reformer', category: 'Politics & Society', title: 'Policy Reformer', description: 'Enact 3 national or municipal policy reforms', emoji: '📜' },
  { id: 'pol_const_guard', category: 'Politics & Society', title: 'Rule of Law', description: 'Witness the Constitutional Court uphold institutional independence', emoji: '⚖️' },
  { id: 'pol_syndicate_join', category: 'Politics & Society', title: 'Underworld Ties', description: 'Join one of the 5 Organised Crime Syndicates', emoji: '🕶️' },
  { id: 'serial_killer', category: 'Politics & Society', title: 'Serial Killer', description: 'Killed 10 People', emoji: '💀' },
  { id: 'escaped_prison', category: 'Politics & Society', title: 'Prison Break Legend', description: 'Escaped Prison', emoji: '🏃' },
  { id: 'bribed_20', category: 'Politics & Society', title: 'Cold Drink King', description: 'Bribed 20 Cops', emoji: '💸' },
  { id: 'wanted_4', category: 'Politics & Society', title: 'Most Wanted', description: 'Became WANTED by SAPS (>3 Murders)', emoji: '⭐' },
  { id: 'prison_first_cell', category: 'Politics & Society', title: 'First Cell', description: 'Entered prison and completed your first cell storyline', emoji: '🔒' },
  { id: 'prison_back_to_crime', category: 'Politics & Society', title: 'Back To Crime', description: 'Chose to steal instead of starving as an ex-con', emoji: '🕶️' },
  { id: 'prison_godfather', category: 'Politics & Society', title: 'Godfather', description: 'Claimed the Godfather crown after surviving prison', emoji: '👑' },

  // 8. TRAVEL (10)
  { id: 'trv_smart_id', category: 'Travel', title: 'DHA Queue Survivor', description: 'Collect your South African Smart ID Card', emoji: '🪪' },
  { id: 'trv_passport', category: 'Travel', title: 'Green Mamba Ready', description: 'Obtain a valid South African Passport', emoji: '🛂' },
  { id: 'trv_first_flight', category: 'Travel', title: 'Stamped Passport', description: 'Complete your first international flight', emoji: '✈️' },
  { id: 'trv_embassy_visa', category: 'Travel', title: 'Consulate Approved', description: 'Secure a foreign Embassy or e-Visa', emoji: '🏛️' },
  { id: 'trv_5_countries', category: 'Travel', title: 'Regional Explorer', description: 'Visit 5+ distinct countries', emoji: '🧭' },
  { id: 'trv_15_countries', category: 'Travel', title: 'Frequent Flyer', description: 'Visit 15+ distinct countries', emoji: '🌍' },
  { id: 'trv_30_countries', category: 'Travel', title: 'Global Nomad', description: 'Visit 30+ countries worldwide', emoji: '🌐' },
  { id: 'trv_africa_tour', category: 'Travel', title: 'Pan-African Traveller', description: 'Visit 4+ African nations outside SA', emoji: '🦁' },
  { id: 'trv_five_trips', category: 'Travel', title: 'Jet-Setter', description: 'Log 5+ completed international trips', emoji: '🧳' },
  { id: 'trv_clean_record_travel', category: 'Travel', title: 'Smooth Customs', description: 'Travel internationally with a clean criminal record', emoji: '🛫' },

  // 9. DIGITAL LIFE (10)
  { id: 'dig_first_post', category: 'Digital Life', title: 'First Upload', description: 'Post your first TikTok or social update', emoji: '📱' },
  { id: 'dig_1k_followers', category: 'Digital Life', title: 'Rising Creator', description: 'Reach 1,000+ followers on TikTok', emoji: '✨' },
  { id: 'dig_50k_followers', category: 'Digital Life', title: 'Mzansi Verified', description: 'Reach 50,000+ followers on TikTok', emoji: '🔥' },
  { id: 'dig_100k_likes', category: 'Digital Life', title: 'FYP Darling', description: 'Collect 100,000+ total video likes', emoji: '❤️' },
  { id: 'dig_multi_app', category: 'Digital Life', title: 'Omnichannel Presence', description: 'Open 3+ distinct social platforms', emoji: '📲' },
  { id: 'dig_all_7_apps', category: 'Digital Life', title: 'Digital Ubiquity', description: 'Maintain active presence across major platforms', emoji: '🌐' },
  { id: 'dig_minigame_1', category: 'Digital Life', title: 'Arcade Starter', description: 'Complete your first interactive mini-game', emoji: '🎮' },
  { id: 'dig_minigame_10', category: 'Digital Life', title: 'Skill Master', description: 'Play 10+ distinct mini-games', emoji: '🕹️' },
  { id: 'dig_minigame_win_20', category: 'Digital Life', title: 'Arcade Champion', description: 'Win 20 interactive mini-game challenges', emoji: '🏆' },
  { id: 'dig_responsible_play', category: 'Digital Life', title: 'Control & Discipline', description: 'Activate responsible self-exclusion or skip gambling', emoji: '🛡️' },

  // 10. PERSONAL DEVELOPMENT (10)
  { id: 'pd_peak_health', category: 'Personal Development', title: 'Peak Conditioning', description: 'Reach 95%+ Health', emoji: '💪' },
  { id: 'pd_pure_joy', category: 'Personal Development', title: 'Inner Peace', description: 'Reach 95%+ Happiness', emoji: '☀️' },
  { id: 'pd_genius_mind', category: 'Personal Development', title: 'Sharp Intellect', description: 'Reach 95%+ Smarts', emoji: '🧠' },
  { id: 'pd_glow_up', category: 'Personal Development', title: 'Magazine Cover', description: 'Reach 90%+ Looks', emoji: '✨' },
  { id: 'pd_quad_80', category: 'Personal Development', title: 'Balanced Excellence', description: 'Hold 80%+ in Health, Happiness, Smarts & Looks together', emoji: '⚖️' },
  { id: 'pd_trusted_citizen', category: 'Personal Development', title: 'Pillar of Society', description: 'Reach 85%+ Civic Reputation', emoji: '🌟' },
  { id: 'pd_high_karma', category: 'Personal Development', title: 'Good Karma', description: 'Reach 85%+ Karma with a clean record', emoji: '🕊️' },
  { id: 'pd_age_40', category: 'Personal Development', title: 'Forty & Thriving', description: 'Reach Age 40 in good standing', emoji: '🎂' },
  { id: 'pd_age_65', category: 'Personal Development', title: 'Golden Years', description: 'Reach Age 65 retirement milestone', emoji: '🌅' },
  { id: 'pd_age_90', category: 'Personal Development', title: 'Living Legend', description: 'Reach Age 90+', emoji: '👑' },
];

export function evaluateAchievements(state: AchievementCheckInput): {
  nextUnlocked: string[];
  newlyUnlocked: AchievementDef[];
} {
  const existing = new Set(state.unlockedAchievements ?? []);
  const newlyUnlocked: AchievementDef[] = [];

  const contacts = state.contacts ?? [];
  const kidsFromContacts = contacts.filter((c) => c.group === 'Kids').length;
  const kidsTotal = Math.max(state.kidsCount ?? 0, kidsFromContacts);
  const bribesTotal = Math.max(state.totalBribes ?? 0, state.policeBribeCount ?? 0);
  const promosTotal = Math.max(state.totalPromotions ?? 0, state.job?.promotions ?? 0);
  const quals = state.completedQualifications ?? [];
  const qualSet = new Set(quals);
  const shortCount = (state.completedShortCourses ?? []).length;
  const isCeo = Boolean(state.job && (state.job.id === 'ceo' || /\bceo\b|chief executive/i.test(state.job.title)));
  const s = state.stats ?? { health: 50, happiness: 50, smarts: 50, looks: 50 };
  const bankTotal = (state.bankAccounts ?? []).reduce((sum, a) => sum + (a.balance || 0), 0);
  const totalCash = Math.max(state.money, bankTotal, state.money + bankTotal);
  const liveUnits = Object.values(state.livePortfolio ?? {}).some((h) => (h?.units ?? 0) > 0);
  const stockUnits = Object.values(state.stockPortfolio ?? {}).some((q) => (q ?? 0) > 0);
  const ent = state.entrepreneurship;
  const trv = state.travelState;
  const mus = state.musicCareer;
  const mg = state.miniGameStats;
  const pol = state.expandedPolitics;
  const syn = state.crimeSyndicateState;
  const openPlatforms = Object.values(state.socialApps?.openedPlatforms ?? {}).filter(Boolean).length;
  const hasAnyAdultMarriage = contacts.some((c) => c.isMarried);
  const totalStreams = (mus?.releases ?? []).reduce((sum, r) => sum + (r.streamsTotal || 0), 0);

  const checks: Record<string, boolean> = {
    // 1. Education
    ed_first_short: shortCount >= 1,
    ed_five_short: shortCount >= 5,
    ed_matric_bachelor: state.matricTier === 'BACHELOR',
    ed_bursary_winner: Boolean(state.hasBursary),
    ed_first_hc_dip: Boolean(state.completedCommunityCollege) || quals.some((id) => id.startsWith('hc_') || id.startsWith('dip_')),
    ed_bachelor_deg: Boolean(state.universityDegree) || quals.some((id) => id.startsWith('bach_')),
    ed_honours: quals.some((id) => id.startsWith('hon_')),
    ed_masters: quals.some((id) => id.startsWith('mast_')),
    ed_phd_doctorate: quals.some((id) => id.startsWith('phd_')),
    ed_mbchb_physician: qualSet.has('bach_mbchb_medicine'),

    // 2. Career
    car_first_job: Boolean(state.job) || (state.jobsHeld?.length ?? 0) >= 1,
    job_10_years: (state.jobMonthsWorked ?? 0) >= 120,
    fired_5_times: (state.timesFired ?? 0) >= 5,
    became_ceo: isCeo,
    promoted_3: promosTotal >= 3,
    car_five_roles: (state.jobsHeld?.length ?? 0) >= 5,
    car_high_salary: (state.job?.monthlySalary ?? 0) >= 100000,
    car_medical_prac: Boolean(state.job && ['doctor', 'surgeon', 'dentist', 'psychiatrist'].includes(state.job.id)),
    car_legal_counsel: Boolean(state.job && ['lawyer', 'advocate', 'judge', 'state_prosecutor', 'magistrate'].includes(state.job.id)),
    car_pilot_or_astro: Boolean(state.job && ['pilot', 'airline_pilot', 'commercial_pilot'].includes(state.job.id)),

    // 3. Finance
    fin_first_bank: (state.bankAccounts?.length ?? 0) >= 1,
    fin_100k_net: totalCash >= 100000,
    millionaire: state.money >= 1_000_000,
    fin_10m_tycoon: totalCash >= 10_000_000,
    fin_first_asset_trade: liveUnits || stockUnits,
    fin_car_owner: (state.ownedCars?.length ?? 0) >= 1,
    fin_homeowner: (state.ownedHouses?.length ?? 0) >= 1,
    fin_property_mogul: (state.ownedHouses?.length ?? 0) >= 3,
    fin_sars_compliant: (state.totalTaxesPaid ?? 0) >= 50000,
    fin_multi_bank: (state.bankAccounts?.length ?? 0) >= 2,

    // 4. Business
    biz_first_shop: (state.ownedShops?.length ?? 0) >= 1,
    biz_founded_pty: (ent?.companies?.length ?? 0) >= 1,
    biz_multi_venture: (ent?.companies?.length ?? 0) >= 2,
    biz_investor_backed: (ent?.investorDeals?.length ?? 0) >= 1,
    biz_10m_val: Boolean(ent?.companies?.some((c) => c.valuationZar >= 1_000_000)),
    biz_employer_20: Boolean(ent?.companies?.some((c) => c.staffCount >= 20)),
    biz_first_tender: (ent?.tendersAwardedCount ?? 0) >= 1,
    biz_three_tenders: (ent?.tendersAwardedCount ?? 0) >= 3,
    biz_franchise_fleet: (state.ownedShops?.length ?? 0) >= 3,
    biz_unicorn_val: Boolean(ent?.companies?.some((c) => c.valuationZar >= 10_000_000)),

    // 5. Relationships
    rel_first_date: Boolean(state.partner) || (state.partnersCount ?? 0) >= 1,
    rel_married: hasAnyAdultMarriage,
    had_5_kids: kidsTotal >= 5,
    cheated_caught: (state.cheatedCaughtCount ?? 0) >= 1,
    betrayed_friend: (state.betrayedCount ?? 0) >= 1,
    rel_deep_trust: contacts.some((c) => (c.status ?? 0) >= 95 && (c.trust ?? 0) >= 95),
    rel_big_circle: contacts.length >= 12,
    rel_first_child: kidsTotal >= 1,
    rel_family_keeper: contacts.some((c) => c.group === 'Parents' && (c.status ?? 0) >= 85),
    rel_loyal_spouse: contacts.some((c) => c.isMarried && (c.affection ?? c.status ?? 0) >= 90),

    // 6. Music & Entertainment
    mus_first_gig: (mus?.gigsPerformed ?? 0) >= 1,
    mus_ten_gigs: (mus?.gigsPerformed ?? 0) >= 10,
    mus_first_release: (mus?.releases?.length ?? 0) >= 1,
    mus_million_streams: totalStreams >= 1_000_000,
    mus_royalty_100k: (mus?.royaltiesEarnedZar ?? 0) >= 100000,
    mus_world_tour: Boolean(mus?.tourUnlocked),
    mus_actor_fame: (state.actorFame ?? 0) >= 50,
    mus_music_icon: (state.musicFame ?? 0) >= 80,
    mus_dual_threat: (state.actorFame ?? 0) >= 40 && (state.musicFame ?? 0) >= 40,
    mus_catalog_five: (mus?.releases.length ?? 0) >= 5,

    // 7. Politics & Society
    pol_voter_18: (state.age ?? 0) >= 18,
    pol_custom_party: Boolean(pol?.foundedParty),
    pol_elected_office: Boolean(state.politicalOffice),
    pol_reformer: (state.politicalOffice?.policiesEnacted ?? 0) >= 3,
    pol_const_guard: (pol?.judicialStrikesCount ?? 0) >= 1,
    pol_syndicate_join: Boolean(syn?.joinedSyndicateId),
    serial_killer: (state.murderCount ?? 0) >= 10,
    escaped_prison: (state.escapedPrisonCount ?? 0) >= 1,
    bribed_20: bribesTotal >= 20,
    wanted_4: (state.murderCount ?? 0) > 3,
    prison_first_cell:
      (state.jailCount ?? 0) >= 1 && (state.completedPrisonStorylines ?? []).includes(1),
    prison_back_to_crime:
      Boolean(state.backToCrimeUnlocked) || (state.completedPrisonStorylines ?? []).includes(21),
    prison_godfather:
      Boolean(state.isGodfather),

    // 8. Travel
    trv_smart_id: Boolean(trv?.hasSmartId),
    trv_passport: Boolean(trv?.hasSaPassport),
    trv_first_flight: (trv?.tripsTaken.length ?? 0) >= 1,
    trv_embassy_visa: Object.keys(trv?.approvedVisas ?? {}).length >= 1,
    trv_5_countries: (trv?.visitedCountryCodes.filter((c) => c !== 'ZA').length ?? 0) >= 5,
    trv_15_countries: (trv?.visitedCountryCodes.filter((c) => c !== 'ZA').length ?? 0) >= 15,
    trv_30_countries: (trv?.visitedCountryCodes.filter((c) => c !== 'ZA').length ?? 0) >= 30,
    trv_africa_tour: (trv?.visitedCountryCodes.filter((c) => ['NA', 'BW', 'SZ', 'LS', 'MZ', 'ZW', 'ZM', 'MW', 'TZ', 'KE', 'MU', 'SC', 'MG', 'AO', 'GH', 'NG', 'EG', 'MA', 'ET', 'RW'].includes(c)).length ?? 0) >= 4,
    trv_five_trips: (trv?.tripsTaken.length ?? 0) >= 5,
    trv_clean_record_travel: (trv?.tripsTaken.length ?? 0) >= 1 && !state.hasCriminalRecord,

    // 9. Digital Life
    dig_first_post: (state.tiktok?.videosPosted ?? 0) >= 1 || openPlatforms >= 1,
    dig_1k_followers: (state.tiktok?.followers ?? 0) >= 1000,
    dig_50k_followers: (state.tiktok?.followers ?? 0) >= 50000,
    dig_100k_likes: (state.tiktok?.totalLikes ?? 0) >= 100000,
    dig_multi_app: openPlatforms >= 3,
    dig_all_7_apps: openPlatforms >= 5,
    dig_minigame_1: (mg?.gamesPlayed ?? 0) >= 1,
    dig_minigame_10: (mg?.playedIds.length ?? 0) >= 10,
    dig_minigame_win_20: (mg?.gamesWon ?? 0) >= 20,
    dig_responsible_play: Boolean(mg?.adultSelfExcluded) || ((state.age ?? 0) >= 30 && (mg?.gamesPlayed ?? 0) >= 3),

    // 10. Personal Development
    pd_peak_health: s.health >= 95,
    pd_pure_joy: s.happiness >= 95,
    pd_genius_mind: s.smarts >= 95,
    pd_glow_up: s.looks >= 90,
    pd_quad_80: s.health >= 80 && s.happiness >= 80 && s.smarts >= 80 && s.looks >= 80,
    pd_trusted_citizen: (state.reputation ?? 50) >= 85,
    pd_high_karma: (state.karma ?? 50) >= 85 && !state.hasCriminalRecord,
    pd_age_40: (state.age ?? 0) >= 40,
    pd_age_65: (state.age ?? 0) >= 65,
    pd_age_90: (state.age ?? 0) >= 90,
  };

  for (const ach of SA_ACHIEVEMENTS) {
    if (!existing.has(ach.id) && checks[ach.id]) {
      existing.add(ach.id);
      newlyUnlocked.push(ach);
    }
  }

  return {
    nextUnlocked: Array.from(existing),
    newlyUnlocked,
  };
}
