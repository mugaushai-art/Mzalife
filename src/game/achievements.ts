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
  // Extended v4.0 Living Nation snapshots
  generation?: number;
  livingEconomy?: {
    creditScore?: number;
    retirementFundZar?: number;
    recessionsSurvived?: number;
    periodsVisitedProvinces?: string[];
  };
  legacyHistory?: unknown[];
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

  // === MEGA UPDATE 4.0 — 154 NEW UNIQUE ACHIEVEMENTS (Total: 260) ===
  // Education (15)
  { id: 'edu4_age_6', category: 'Education', title: 'First Bell', description: 'Begin primary school at age 6', emoji: '🔔' },
  { id: 'edu4_age_13', category: 'Education', title: 'High School Fresh', description: 'Reach high school years', emoji: '🎒' },
  { id: 'edu4_age_18', category: 'Education', title: 'Matric Threshold', description: 'Reach matriculation age 18', emoji: '📜' },
  { id: 'edu4_short_2', category: 'Education', title: 'Double Upskill', description: 'Complete 2 short courses', emoji: '📚' },
  { id: 'edu4_short_4', category: 'Education', title: 'Lifelong Student', description: 'Complete 4 short courses', emoji: '🧑‍🎓' },
  { id: 'edu4_short_6', category: 'Education', title: 'Certificate Collector', description: 'Complete 6 short courses', emoji: '🗂️' },
  { id: 'edu4_qual_2', category: 'Education', title: 'Dual Qualified', description: 'Hold 2 formal qualifications', emoji: '🎓' },
  { id: 'edu4_qual_3', category: 'Education', title: 'Academic Triple', description: 'Hold 3 formal qualifications', emoji: '🏛️' },
  { id: 'edu4_qual_4', category: 'Education', title: 'Scholarly Force', description: 'Hold 4 formal qualifications', emoji: '📖' },
  { id: 'edu4_smart_60', category: 'Education', title: 'Steady Mind', description: 'Build Smarts to 60+', emoji: '💡' },
  { id: 'edu4_smart_75', category: 'Education', title: 'Dean’s List Ready', description: 'Build Smarts to 75+', emoji: '🧪' },
  { id: 'edu4_smart_85', category: 'Education', title: 'Cum Laude Brain', description: 'Build Smarts to 85+', emoji: '🌟' },
  { id: 'edu4_smart_99', category: 'Education', title: 'National Top Achiever', description: 'Reach 99+ Smarts', emoji: '🏅' },
  { id: 'edu4_bursary_grad', category: 'Education', title: 'Funded Success', description: 'Hold a bursary and university degree', emoji: '🎖️' },
  { id: 'edu4_phd_genius', category: 'Education', title: 'Doctorate Mind', description: 'Combine 3+ qualifications with 90+ Smarts', emoji: '👩‍🔬' },

  // Career (15)
  { id: 'car4_mo_6', category: 'Career', title: 'Probation Passed', description: 'Work 6 months in employment', emoji: '📅' },
  { id: 'car4_mo_12', category: 'Career', title: 'One Year Service', description: 'Work 12 months in employment', emoji: '🗓️' },
  { id: 'car4_mo_24', category: 'Career', title: 'Two Year Veteran', description: 'Work 24 months in employment', emoji: '💼' },
  { id: 'car4_mo_60', category: 'Career', title: 'Five Year Badge', description: 'Work 60 months in employment', emoji: '🏅' },
  { id: 'car4_mo_120', category: 'Career', title: 'Decade Dedicated', description: 'Work 120 months in employment', emoji: '🎖️' },
  { id: 'car4_mo_240', category: 'Career', title: 'Long Service Award', description: 'Work 240 months in employment', emoji: '🏆' },
  { id: 'car4_jobs_2', category: 'Career', title: 'Career Switcher', description: 'Hold 2 different jobs', emoji: '🔄' },
  { id: 'car4_jobs_4', category: 'Career', title: 'Multi-Sector CV', description: 'Hold 4 different jobs', emoji: '📄' },
  { id: 'car4_jobs_6', category: 'Career', title: 'Job Market Explorer', description: 'Hold 6 different jobs', emoji: '🧭' },
  { id: 'car4_pay_15k', category: 'Career', title: 'Fifteen Grand Month', description: 'Earn R15,000+ monthly salary', emoji: '💵' },
  { id: 'car4_pay_30k', category: 'Career', title: 'Middle Income Climber', description: 'Earn R30,000+ monthly salary', emoji: '💳' },
  { id: 'car4_pay_60k', category: 'Career', title: 'Executive Bracket', description: 'Earn R60,000+ monthly salary', emoji: '👔' },
  { id: 'car4_pay_120k', category: 'Career', title: 'Corner Office Pay', description: 'Earn R120,000+ monthly salary', emoji: '🏢' },
  { id: 'car4_promo_5', category: 'Career', title: 'Fast Track', description: 'Earn 5 career promotions', emoji: '📈' },
  { id: 'car4_bounce_back', category: 'Career', title: 'Unbreakable CV', description: 'Get fired once and bounce back with a job', emoji: '🔥' },

  // Finance (18)
  { id: 'fin4_cash_1k', category: 'Finance', title: 'First Thousand', description: 'Hold R1,000+', emoji: '🪙' },
  { id: 'fin4_cash_10k', category: 'Finance', title: 'Emergency Cushion', description: 'Hold R10,000+', emoji: '💰' },
  { id: 'fin4_cash_50k', category: 'Finance', title: 'Fifty Kay Club', description: 'Hold R50,000+', emoji: '💵' },
  { id: 'fin4_cash_250k', category: 'Finance', title: 'Quarter Million', description: 'Hold R250,000+', emoji: '🏦' },
  { id: 'fin4_cash_500k', category: 'Finance', title: 'Half a Bar', description: 'Hold R500,000+', emoji: '💎' },
  { id: 'fin4_cash_2m', category: 'Finance', title: 'Two Bar Status', description: 'Hold R2,000,000+', emoji: '🤑' },
  { id: 'fin4_cash_10m', category: 'Finance', title: 'Deca-Millionaire', description: 'Hold R10,000,000+', emoji: '👑' },
  { id: 'fin4_cash_50m', category: 'Finance', title: 'Sandton Whale', description: 'Hold R50,000,000+', emoji: '🐋' },
  { id: 'fin4_credit_650', category: 'Finance', title: 'Fair Credit Builder', description: 'Reach 650+ credit score', emoji: '📊' },
  { id: 'fin4_credit_700', category: 'Finance', title: 'Good Credit Standing', description: 'Reach 700+ credit score', emoji: '✅' },
  { id: 'fin4_credit_760', category: 'Finance', title: 'Prime Borrower', description: 'Reach 760+ credit score', emoji: '⭐' },
  { id: 'fin4_credit_820', category: 'Finance', title: 'Credit Perfection', description: 'Reach 820+ credit score', emoji: '🏆' },
  { id: 'fin4_ra_25k', category: 'Finance', title: 'RA Starter', description: 'Build R25,000+ in retirement funds', emoji: '🌱' },
  { id: 'fin4_ra_250k', category: 'Finance', title: 'Pension Nest Egg', description: 'Build R250,000+ in retirement funds', emoji: '🪺' },
  { id: 'fin4_ra_1m', category: 'Finance', title: 'Retire Rich', description: 'Build R1,000,000+ in retirement funds', emoji: '🌅' },
  { id: 'fin4_recession_1', category: 'Finance', title: 'Storm Survivor', description: 'Survive 1 economic recession', emoji: '⛈️' },
  { id: 'fin4_recession_3', category: 'Finance', title: 'Recession Proof', description: 'Survive 3 economic recessions', emoji: '🛡️' },
  { id: 'fin4_tax_100k', category: 'Finance', title: 'Major Taxpayer', description: 'Pay R100,000+ in cumulative taxes', emoji: '🧾' },

  // Business (16)
  { id: 'biz4_car_1', category: 'Business', title: 'First Wheels', description: 'Own your first vehicle', emoji: '🚗' },
  { id: 'biz4_car_3', category: 'Business', title: 'Private Garage', description: 'Own 3+ vehicles', emoji: '🚙' },
  { id: 'biz4_car_5', category: 'Business', title: 'Fleet Owner', description: 'Own 5+ vehicles', emoji: '🚘' },
  { id: 'biz4_house_1', category: 'Business', title: 'Title Deed Holder', description: 'Own your first property', emoji: '🏠' },
  { id: 'biz4_house_3', category: 'Business', title: 'Portfolio Landlord', description: 'Own 3+ properties', emoji: '🏘️' },
  { id: 'biz4_house_5', category: 'Business', title: 'Real Estate Mogul', description: 'Own 5+ properties', emoji: '🏙️' },
  { id: 'biz4_shop_1', category: 'Business', title: 'Kasi Entrepreneur', description: 'Own a shop or business', emoji: '🏪' },
  { id: 'biz4_shop_3', category: 'Business', title: 'Franchise Builder', description: 'Own 3+ shops or businesses', emoji: '🏬' },
  { id: 'biz4_co_1', category: 'Business', title: 'CIPC Registered', description: 'Found a formal company', emoji: '📋' },
  { id: 'biz4_co_3', category: 'Business', title: 'Holding Group', description: 'Found 3+ companies', emoji: '🏗️' },
  { id: 'biz4_staff_5', category: 'Business', title: 'Job Creator', description: 'Employ 5+ staff in a company', emoji: '👥' },
  { id: 'biz4_staff_25', category: 'Business', title: 'Major Employer', description: 'Employ 25+ staff in a company', emoji: '🏭' },
  { id: 'biz4_tender_1', category: 'Business', title: 'Tender Winner', description: 'Win your first government tender', emoji: '📑' },
  { id: 'biz4_tender_3', category: 'Business', title: 'Preferred Supplier', description: 'Win 3+ government tenders', emoji: '🤝' },
  { id: 'biz4_investor_1', category: 'Business', title: 'Backed Founder', description: 'Secure private investor funding', emoji: '📈' },
  { id: 'biz4_val_10m', category: 'Business', title: 'Ten-Bar Valuation', description: 'Build a R10M+ valued company', emoji: '🚀' },

  // Relationships & Legacy (18)
  { id: 'rel4_contacts_5', category: 'Relationships', title: 'Tight Circle', description: 'Know 5+ people in your life', emoji: '👥' },
  { id: 'rel4_contacts_12', category: 'Relationships', title: 'Social Connector', description: 'Know 12+ people in your life', emoji: '🫂' },
  { id: 'rel4_contacts_25', category: 'Relationships', title: 'Known Everywhere', description: 'Know 25+ people in your life', emoji: '🌐' },
  { id: 'rel4_kid_1', category: 'Relationships', title: 'Firstborn Joy', description: 'Have 1 child', emoji: '👶' },
  { id: 'rel4_kid_2', category: 'Relationships', title: 'Growing Home', description: 'Have 2 children', emoji: '👨‍👩‍👧‍👦' },
  { id: 'rel4_kid_4', category: 'Relationships', title: 'Big Family Table', description: 'Have 4+ children', emoji: '🏡' },
  { id: 'rel4_married', category: 'Relationships', title: 'Lobola & Vows', description: 'Be married to a spouse', emoji: '💍' },
  { id: 'rel4_partnered', category: 'Relationships', title: 'Love & Loyalty', description: 'Build a romantic partnership', emoji: '❤️' },
  { id: 'rel4_gen_2', category: 'Relationships', title: 'Second Generation', description: 'Continue a dynasty to Generation 2', emoji: '🌳' },
  { id: 'rel4_gen_3', category: 'Relationships', title: 'Third Generation', description: 'Continue a dynasty to Generation 3', emoji: '🏛️' },
  { id: 'rel4_gen_5', category: 'Relationships', title: 'South African Dynasty', description: 'Continue a dynasty to Generation 5+', emoji: '👑' },
  { id: 'rel4_loyal_5', category: 'Relationships', title: 'Trusted by Five', description: 'Have 5+ contacts at 75+ status', emoji: '🤝' },
  { id: 'rel4_loyal_10', category: 'Relationships', title: 'Community Favourite', description: 'Have 10+ contacts at 75+ status', emoji: '🌟' },
  { id: 'rel4_legacy_1', category: 'Relationships', title: 'Ancestral Record', description: 'Record 1 completed ancestor in legacy history', emoji: '📜' },
  { id: 'rel4_legacy_3', category: 'Relationships', title: 'Family Archive', description: 'Record 3 completed ancestors in legacy history', emoji: '📚' },
  { id: 'rel4_wealthy_parent', category: 'Relationships', title: 'Trust Fund Roots', description: 'Have children and R1M+ in assets', emoji: '💼' },
  { id: 'rel4_clean_love', category: 'Relationships', title: 'Faithful Heart', description: 'Be partnered with zero caught cheating', emoji: '🕊️' },
  { id: 'rel4_elder_parent', category: 'Relationships', title: 'Family Elder', description: 'Reach age 60+ with children', emoji: '👵' },

  // Music & Entertainment (16)
  { id: 'mus4_fame_10', category: 'Music & Entertainment', title: 'Local Buzz', description: 'Reach 10+ music or acting fame', emoji: '🎵' },
  { id: 'mus4_fame_25', category: 'Music & Entertainment', title: 'Club Favourite', description: 'Reach 25+ music or acting fame', emoji: '🎧' },
  { id: 'mus4_fame_50', category: 'Music & Entertainment', title: 'Radio Rotation', description: 'Reach 50+ music or acting fame', emoji: '📻' },
  { id: 'mus4_fame_75', category: 'Music & Entertainment', title: 'Headline Star', description: 'Reach 75+ music or acting fame', emoji: '⭐' },
  { id: 'mus4_fame_95', category: 'Music & Entertainment', title: 'Mzansi Icon', description: 'Reach 95+ music or acting fame', emoji: '👑' },
  { id: 'mus4_rel_1', category: 'Music & Entertainment', title: 'Debut Single', description: 'Drop your first music release', emoji: '💿' },
  { id: 'mus4_rel_5', category: 'Music & Entertainment', title: 'Hit Discography', description: 'Drop 5+ music releases', emoji: '📀' },
  { id: 'mus4_rel_10', category: 'Music & Entertainment', title: 'Studio Workhorse', description: 'Drop 10+ music releases', emoji: '🎚️' },
  { id: 'mus4_gig_1', category: 'Music & Entertainment', title: 'First Booking', description: 'Perform 1 live music gig', emoji: '🎤' },
  { id: 'mus4_gig_10', category: 'Music & Entertainment', title: 'Stage Regular', description: 'Perform 10 live music gigs', emoji: '🎪' },
  { id: 'mus4_gig_25', category: 'Music & Entertainment', title: 'Festival Headliner', description: 'Perform 25 live music gigs', emoji: '🔥' },
  { id: 'mus4_roy_5k', category: 'Music & Entertainment', title: 'First Royalty Cheque', description: 'Earn R5,000+ in music royalties', emoji: '💵' },
  { id: 'mus4_roy_100k', category: 'Music & Entertainment', title: 'Platinum Earner', description: 'Earn R100,000+ in music royalties', emoji: '💎' },
  { id: 'mus4_roy_1m', category: 'Music & Entertainment', title: 'Streaming Titan', description: 'Earn R1,000,000+ in music royalties', emoji: '🚀' },
  { id: 'mus4_streams_50k', category: 'Music & Entertainment', title: 'Fifty Kay Streams', description: 'Hit 50,000+ total music streams', emoji: '📲' },
  { id: 'mus4_tour', category: 'Music & Entertainment', title: 'On Tour', description: 'Unlock national/global touring', emoji: '✈️' },

  // Politics & Society (16)
  { id: 'pol4_office', category: 'Politics & Society', title: 'Sworn Into Office', description: 'Hold an elected political office', emoji: '🏛️' },
  { id: 'pol4_pol_1', category: 'Politics & Society', title: 'First Policy Bill', description: 'Enact 1 political policy', emoji: '📜' },
  { id: 'pol4_pol_5', category: 'Politics & Society', title: 'Active Legislator', description: 'Enact 5 political policies', emoji: '⚖️' },
  { id: 'pol4_pol_12', category: 'Politics & Society', title: 'Nation Shaper', description: 'Enact 12 political policies', emoji: '🇿🇦' },
  { id: 'pol4_party', category: 'Politics & Society', title: 'Party Founder', description: 'Found your own political party', emoji: '🗳️' },
  { id: 'pol4_rep_65', category: 'Politics & Society', title: 'Respected Voice', description: 'Reach 65+ reputation', emoji: '🗣️' },
  { id: 'pol4_rep_95', category: 'Politics & Society', title: 'National Treasure', description: 'Reach 95+ reputation', emoji: '🌟' },
  { id: 'pol4_karma_100', category: 'Politics & Society', title: 'Saint of Mzansi', description: 'Reach 95+ karma', emoji: '😇' },
  { id: 'pol4_jail_1', category: 'Politics & Society', title: 'Behind Bars', description: 'Experience your first prison term', emoji: '🔒' },
  { id: 'pol4_jail_3', category: 'Politics & Society', title: 'Repeat Offender', description: 'Survive 3 prison sentences', emoji: '⛓️' },
  { id: 'pol4_bribe_1', category: 'Politics & Society', title: 'Brown Envelope', description: 'Attempt your first bribe', emoji: '💼' },
  { id: 'pol4_bribe_5', category: 'Politics & Society', title: 'Under the Table', description: 'Pay 5 bribes', emoji: '🤫' },
  { id: 'pol4_syn_join', category: 'Politics & Society', title: 'Underworld Tie', description: 'Join a criminal syndicate', emoji: '🕵️' },
  { id: 'pol4_syn_ops', category: 'Politics & Society', title: 'Syndicate Operator', description: 'Complete 5 syndicate operations', emoji: '🎯' },
  { id: 'pol4_clean_50', category: 'Politics & Society', title: 'Law-Abiding Citizen', description: 'Reach age 50 with a clean record', emoji: '✅' },
  { id: 'pol4_judicial', category: 'Politics & Society', title: 'Constitutional Friction', description: 'Trigger a judicial strike in politics', emoji: '⚖️' },

  // Travel & Provinces (12)
  { id: 'trv4_prov_2', category: 'Travel', title: 'Cross-Border', description: 'Live in or visit 2 SA provinces', emoji: '🗺️' },
  { id: 'trv4_prov_5', category: 'Travel', title: 'Mzansi Roadtripper', description: 'Live in or visit 5 SA provinces', emoji: '🚙' },
  { id: 'trv4_prov_9', category: 'Travel', title: 'All Nine Provinces', description: 'Live in or visit all 9 SA provinces', emoji: '🇿🇦' },
  { id: 'trv4_trips_2', category: 'Travel', title: 'Return Flyer', description: 'Take 2 international trips', emoji: '✈️' },
  { id: 'trv4_trips_10', category: 'Travel', title: 'Frequent Flyer', description: 'Take 10 international trips', emoji: '🛫' },
  { id: 'trv4_countries_2', category: 'Travel', title: 'Two Stamps', description: 'Visit 2 foreign countries', emoji: '🛂' },
  { id: 'trv4_countries_10', category: 'Travel', title: 'Global Explorer', description: 'Visit 10 foreign countries', emoji: '🌍' },
  { id: 'trv4_countries_20', category: 'Travel', title: 'World Citizen', description: 'Visit 20 foreign countries', emoji: '🌐' },
  { id: 'trv4_visas_3', category: 'Travel', title: 'Visa Collector', description: 'Hold 3 approved international visas', emoji: '📑' },
  { id: 'trv4_docs_full', category: 'Travel', title: 'Home Affairs Ready', description: 'Hold both Smart ID and SA Passport', emoji: '🪪' },
  { id: 'trv4_rich_flyer', category: 'Travel', title: 'First Class Life', description: 'Fly abroad while holding R1M+', emoji: '🥂' },
  { id: 'trv4_id_early', category: 'Travel', title: 'Prepared Youth', description: 'Get Smart ID before age 21', emoji: '🆔' },

  // Digital Life & Mini-Games (14)
  { id: 'dig4_vid_5', category: 'Digital Life', title: 'Content Creator', description: 'Post 5 videos online', emoji: '🎬' },
  { id: 'dig4_vid_20', category: 'Digital Life', title: 'Daily Uploader', description: 'Post 20 videos online', emoji: '📹' },
  { id: 'dig4_foll_10k', category: 'Digital Life', title: 'Ten Kay Tribe', description: 'Reach 10,000 followers', emoji: '📲' },
  { id: 'dig4_foll_100k', category: 'Digital Life', title: 'Silver Play Energy', description: 'Reach 100,000 followers', emoji: '🥈' },
  { id: 'dig4_foll_1m', category: 'Digital Life', title: 'Mega Influencer', description: 'Reach 1,000,000 followers', emoji: '🌟' },
  { id: 'dig4_likes_10k', category: 'Digital Life', title: 'Double Tap Hit', description: 'Reach 10,000 likes', emoji: '❤️' },
  { id: 'dig4_ig_5k', category: 'Digital Life', title: 'Gram Popularity', description: 'Reach 5,000 Instagram followers', emoji: '📸' },
  { id: 'dig4_fb_500', category: 'Digital Life', title: 'Town Square', description: 'Have 500+ Facebook friends', emoji: '👥' },
  { id: 'dig4_mg_5', category: 'Digital Life', title: 'Warm-Up Player', description: 'Play 5 mini-games', emoji: '🎮' },
  { id: 'dig4_mg_25', category: 'Digital Life', title: 'Arcade Enthusiast', description: 'Play 25 mini-games', emoji: '🕹️' },
  { id: 'dig4_mg_50', category: 'Digital Life', title: 'Arcade Legend', description: 'Play 50 mini-games', emoji: '👾' },
  { id: 'dig4_mg_win_5', category: 'Digital Life', title: 'Five Wins', description: 'Win 5 mini-game challenges', emoji: '✅' },
  { id: 'dig4_mg_win_10', category: 'Digital Life', title: 'Ten Wins', description: 'Win 10 mini-game challenges', emoji: '🏅' },
  { id: 'dig4_mg_all_20', category: 'Digital Life', title: 'Variety Gamer', description: 'Try 20 distinct mini-games', emoji: '🧩' },

  // Personal Development (14)
  { id: 'pd4_health_70', category: 'Personal Development', title: 'Active Body', description: 'Hold 70%+ Health', emoji: '🏃' },
  { id: 'pd4_happy_70', category: 'Personal Development', title: 'Good Vibes', description: 'Hold 70%+ Happiness', emoji: '😄' },
  { id: 'pd4_looks_70', category: 'Personal Development', title: 'Fresh Drip', description: 'Hold 70%+ Looks', emoji: '😎' },
  { id: 'pd4_quad_65', category: 'Personal Development', title: 'Well Rounded', description: 'Hold 65%+ in all 4 core stats', emoji: '⚖️' },
  { id: 'pd4_quad_90', category: 'Personal Development', title: 'Peak Human', description: 'Hold 90%+ in all 4 core stats', emoji: '🏆' },
  { id: 'pd4_age_21', category: 'Personal Development', title: 'Twenty-One Key', description: 'Reach Age 21', emoji: '🔑' },
  { id: 'pd4_age_25', category: 'Personal Development', title: 'Quarter Century', description: 'Reach Age 25', emoji: '🎉' },
  { id: 'pd4_age_30', category: 'Personal Development', title: 'Dirty Thirty', description: 'Reach Age 30', emoji: '🥂' },
  { id: 'pd4_age_50', category: 'Personal Development', title: 'Half Century', description: 'Reach Age 50', emoji: '🌟' },
  { id: 'pd4_age_75', category: 'Personal Development', title: 'Diamond Elder', description: 'Reach Age 75', emoji: '💎' },
  { id: 'pd4_age_80', category: 'Personal Development', title: 'Octogenarian', description: 'Reach Age 80', emoji: '👑' },
  { id: 'pd4_age_100', category: 'Personal Development', title: 'Centenarian', description: 'Reach Age 100!', emoji: '🎂' },
  { id: 'pd4_fit_senior', category: 'Personal Development', title: 'Fit At Sixty', description: 'Reach Age 60+ with 70%+ Health', emoji: '💪' },
  { id: 'pd4_joy_senior', category: 'Personal Development', title: 'Peaceful Sunset', description: 'Reach Age 65+ with 80%+ Happiness', emoji: '🌅' },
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

    // === MEGA UPDATE 4.0 CHECKS ===
    // Education
    edu4_age_6: (state.age ?? 0) >= 6,
    edu4_age_13: (state.age ?? 0) >= 13,
    edu4_age_18: (state.age ?? 0) >= 18,
    edu4_short_2: shortCount >= 2,
    edu4_short_4: shortCount >= 4,
    edu4_short_6: shortCount >= 6,
    edu4_qual_2: quals.length >= 2,
    edu4_qual_3: quals.length >= 3,
    edu4_qual_4: quals.length >= 4,
    edu4_smart_60: s.smarts >= 60,
    edu4_smart_75: s.smarts >= 75,
    edu4_smart_85: s.smarts >= 85,
    edu4_smart_99: s.smarts >= 99,
    edu4_bursary_grad: Boolean(state.hasBursary && state.universityDegree),
    edu4_phd_genius: quals.length >= 3 && s.smarts >= 90,

    // Career
    car4_mo_6: (state.jobMonthsWorked ?? 0) >= 6,
    car4_mo_12: (state.jobMonthsWorked ?? 0) >= 12,
    car4_mo_24: (state.jobMonthsWorked ?? 0) >= 24,
    car4_mo_60: (state.jobMonthsWorked ?? 0) >= 60,
    car4_mo_120: (state.jobMonthsWorked ?? 0) >= 120,
    car4_mo_240: (state.jobMonthsWorked ?? 0) >= 240,
    car4_jobs_2: (state.jobsHeld?.length ?? 0) >= 2,
    car4_jobs_4: (state.jobsHeld?.length ?? 0) >= 4,
    car4_jobs_6: (state.jobsHeld?.length ?? 0) >= 6,
    car4_pay_15k: (state.job?.monthlySalary ?? 0) >= 15000,
    car4_pay_30k: (state.job?.monthlySalary ?? 0) >= 30000,
    car4_pay_60k: (state.job?.monthlySalary ?? 0) >= 60000,
    car4_pay_120k: (state.job?.monthlySalary ?? 0) >= 120000,
    car4_promo_5: promosTotal >= 5,
    car4_bounce_back: (state.timesFired ?? 0) >= 1 && Boolean(state.job),

    // Finance
    fin4_cash_1k: totalCash >= 1000,
    fin4_cash_10k: totalCash >= 10000,
    fin4_cash_50k: totalCash >= 50000,
    fin4_cash_250k: totalCash >= 250000,
    fin4_cash_500k: totalCash >= 500000,
    fin4_cash_2m: totalCash >= 2000000,
    fin4_cash_10m: totalCash >= 10000000,
    fin4_cash_50m: totalCash >= 50000000,
    fin4_credit_650: (state.livingEconomy?.creditScore ?? 0) >= 650,
    fin4_credit_700: (state.livingEconomy?.creditScore ?? 0) >= 700,
    fin4_credit_760: (state.livingEconomy?.creditScore ?? 0) >= 760,
    fin4_credit_820: (state.livingEconomy?.creditScore ?? 0) >= 820,
    fin4_ra_25k: (state.livingEconomy?.retirementFundZar ?? 0) >= 25000,
    fin4_ra_250k: (state.livingEconomy?.retirementFundZar ?? 0) >= 250000,
    fin4_ra_1m: (state.livingEconomy?.retirementFundZar ?? 0) >= 1000000,
    fin4_recession_1: (state.livingEconomy?.recessionsSurvived ?? 0) >= 1,
    fin4_recession_3: (state.livingEconomy?.recessionsSurvived ?? 0) >= 3,
    fin4_tax_100k: (state.totalTaxesPaid ?? 0) >= 100000,

    // Business
    biz4_car_1: (state.ownedCars?.length ?? 0) >= 1,
    biz4_car_3: (state.ownedCars?.length ?? 0) >= 3,
    biz4_car_5: (state.ownedCars?.length ?? 0) >= 5,
    biz4_house_1: (state.ownedHouses?.length ?? 0) >= 1,
    biz4_house_3: (state.ownedHouses?.length ?? 0) >= 3,
    biz4_house_5: (state.ownedHouses?.length ?? 0) >= 5,
    biz4_shop_1: (state.ownedShops?.length ?? 0) >= 1,
    biz4_shop_3: (state.ownedShops?.length ?? 0) >= 3,
    biz4_co_1: (ent?.companies.length ?? 0) >= 1,
    biz4_co_3: (ent?.companies.length ?? 0) >= 3,
    biz4_staff_5: Boolean(ent?.companies.some((c) => c.staffCount >= 5)),
    biz4_staff_25: Boolean(ent?.companies.some((c) => c.staffCount >= 25)),
    biz4_tender_1: (ent?.tendersAwardedCount ?? 0) >= 1,
    biz4_tender_3: (ent?.tendersAwardedCount ?? 0) >= 3,
    biz4_investor_1: (ent?.investorDeals.length ?? 0) >= 1,
    biz4_val_10m: Boolean(ent?.companies.some((c) => c.valuationZar >= 10000000)),

    // Relationships & Legacy
    rel4_contacts_5: contacts.length >= 5,
    rel4_contacts_12: contacts.length >= 12,
    rel4_contacts_25: contacts.length >= 25,
    rel4_kid_1: kidsTotal >= 1,
    rel4_kid_2: kidsTotal >= 2,
    rel4_kid_4: kidsTotal >= 4,
    rel4_married: contacts.some((c) => Boolean(c.isMarried)),
    rel4_partnered: Boolean(state.partner),
    rel4_gen_2: (state.generation ?? 1) >= 2,
    rel4_gen_3: (state.generation ?? 1) >= 3,
    rel4_gen_5: (state.generation ?? 1) >= 5,
    rel4_loyal_5: contacts.filter((c) => (c.status ?? 0) >= 75).length >= 5,
    rel4_loyal_10: contacts.filter((c) => (c.status ?? 0) >= 75).length >= 10,
    rel4_legacy_1: (state.legacyHistory?.length ?? 0) >= 1,
    rel4_legacy_3: (state.legacyHistory?.length ?? 0) >= 3,
    rel4_wealthy_parent: kidsTotal >= 1 && totalCash >= 1000000,
    rel4_clean_love: Boolean(state.partner) && (state.cheatedCaughtCount ?? 0) === 0,
    rel4_elder_parent: (state.age ?? 0) >= 60 && kidsTotal >= 1,

    // Music & Entertainment
    mus4_fame_10: Math.max(state.musicFame ?? 0, state.actorFame ?? 0) >= 10,
    mus4_fame_25: Math.max(state.musicFame ?? 0, state.actorFame ?? 0) >= 25,
    mus4_fame_50: Math.max(state.musicFame ?? 0, state.actorFame ?? 0) >= 50,
    mus4_fame_75: Math.max(state.musicFame ?? 0, state.actorFame ?? 0) >= 75,
    mus4_fame_95: Math.max(state.musicFame ?? 0, state.actorFame ?? 0) >= 95,
    mus4_rel_1: (state.musicCareer?.releases.length ?? 0) >= 1,
    mus4_rel_5: (state.musicCareer?.releases.length ?? 0) >= 5,
    mus4_rel_10: (state.musicCareer?.releases.length ?? 0) >= 10,
    mus4_gig_1: (state.musicCareer?.gigsPerformed ?? 0) >= 1,
    mus4_gig_10: (state.musicCareer?.gigsPerformed ?? 0) >= 10,
    mus4_gig_25: (state.musicCareer?.gigsPerformed ?? 0) >= 25,
    mus4_roy_5k: (state.musicCareer?.royaltiesEarnedZar ?? 0) >= 5000,
    mus4_roy_100k: (state.musicCareer?.royaltiesEarnedZar ?? 0) >= 100000,
    mus4_roy_1m: (state.musicCareer?.royaltiesEarnedZar ?? 0) >= 1000000,
    mus4_streams_50k: (state.musicCareer?.releases ?? []).reduce((acc, r) => acc + (r.streamsTotal ?? 0), 0) >= 50000,
    mus4_tour: Boolean(state.musicCareer?.tourUnlocked),

    // Politics & Society
    pol4_office: Boolean(state.politicalOffice),
    pol4_pol_1: (state.politicalOffice?.policiesEnacted ?? 0) >= 1,
    pol4_pol_5: (state.politicalOffice?.policiesEnacted ?? 0) >= 5,
    pol4_pol_12: (state.politicalOffice?.policiesEnacted ?? 0) >= 12,
    pol4_party: Boolean(state.expandedPolitics?.foundedParty),
    pol4_rep_65: (state.reputation ?? 50) >= 65,
    pol4_rep_95: (state.reputation ?? 50) >= 95,
    pol4_karma_100: (state.karma ?? 50) >= 95,
    pol4_jail_1: (state.jailCount ?? 0) >= 1,
    pol4_jail_3: (state.jailCount ?? 0) >= 3,
    pol4_bribe_1: bribesTotal >= 1,
    pol4_bribe_5: bribesTotal >= 5,
    pol4_syn_join: Boolean(state.crimeSyndicateState?.joinedSyndicateId),
    pol4_syn_ops: (state.crimeSyndicateState?.operationsCompleted ?? 0) >= 5,
    pol4_clean_50: (state.age ?? 0) >= 50 && !state.hasCriminalRecord,
    pol4_judicial: (state.expandedPolitics?.judicialStrikesCount ?? 0) >= 1,

    // Travel & Provinces
    trv4_prov_2: (state.livingEconomy?.periodsVisitedProvinces?.length ?? 0) >= 2,
    trv4_prov_5: (state.livingEconomy?.periodsVisitedProvinces?.length ?? 0) >= 5,
    trv4_prov_9: (state.livingEconomy?.periodsVisitedProvinces?.length ?? 0) >= 9,
    trv4_trips_2: (trv?.tripsTaken.length ?? 0) >= 2,
    trv4_trips_10: (trv?.tripsTaken.length ?? 0) >= 10,
    trv4_countries_2: (trv?.visitedCountryCodes.filter((c) => c !== 'ZA').length ?? 0) >= 2,
    trv4_countries_10: (trv?.visitedCountryCodes.filter((c) => c !== 'ZA').length ?? 0) >= 10,
    trv4_countries_20: (trv?.visitedCountryCodes.filter((c) => c !== 'ZA').length ?? 0) >= 20,
    trv4_visas_3: Object.keys(trv?.approvedVisas ?? {}).length >= 3,
    trv4_docs_full: Boolean(trv?.hasSmartId && trv?.hasSaPassport),
    trv4_rich_flyer: (trv?.tripsTaken.length ?? 0) >= 1 && totalCash >= 1000000,
    trv4_id_early: Boolean(trv?.hasSmartId) && (state.age ?? 99) < 21,

    // Digital Life & Mini-Games
    dig4_vid_5: (state.tiktok?.videosPosted ?? 0) >= 5,
    dig4_vid_20: (state.tiktok?.videosPosted ?? 0) >= 20,
    dig4_foll_10k: (state.tiktok?.followers ?? 0) >= 10000,
    dig4_foll_100k: (state.tiktok?.followers ?? 0) >= 100000,
    dig4_foll_1m: (state.tiktok?.followers ?? 0) >= 1000000,
    dig4_likes_10k: (state.tiktok?.totalLikes ?? 0) >= 10000,
    dig4_ig_5k: (state.socialApps?.followersIg ?? 0) >= 5000,
    dig4_fb_500: (state.socialApps?.friendsFb ?? 0) >= 500,
    dig4_mg_5: (mg?.gamesPlayed ?? 0) >= 5,
    dig4_mg_25: (mg?.gamesPlayed ?? 0) >= 25,
    dig4_mg_50: (mg?.gamesPlayed ?? 0) >= 50,
    dig4_mg_win_5: (mg?.gamesWon ?? 0) >= 5,
    dig4_mg_win_10: (mg?.gamesWon ?? 0) >= 10,
    dig4_mg_all_20: (mg?.playedIds.length ?? 0) >= 20,

    // Personal Development
    pd4_health_70: s.health >= 70,
    pd4_happy_70: s.happiness >= 70,
    pd4_looks_70: s.looks >= 70,
    pd4_quad_65: s.health >= 65 && s.happiness >= 65 && s.smarts >= 65 && s.looks >= 65,
    pd4_quad_90: s.health >= 90 && s.happiness >= 90 && s.smarts >= 90 && s.looks >= 90,
    pd4_age_21: (state.age ?? 0) >= 21,
    pd4_age_25: (state.age ?? 0) >= 25,
    pd4_age_30: (state.age ?? 0) >= 30,
    pd4_age_50: (state.age ?? 0) >= 50,
    pd4_age_75: (state.age ?? 0) >= 75,
    pd4_age_80: (state.age ?? 0) >= 80,
    pd4_age_100: (state.age ?? 0) >= 100,
    pd4_fit_senior: (state.age ?? 0) >= 60 && s.health >= 70,
    pd4_joy_senior: (state.age ?? 0) >= 65 && s.happiness >= 80,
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
