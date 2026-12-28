import type { SimState } from './mylife';

export type MzansiAchievementCategory =
  | 'Longevity'
  | 'School'
  | 'Career'
  | 'Wealth'
  | 'Crime'
  | 'Family & Love'
  | 'Football & Street'
  | 'General Mzansi';

export const MZANSI_ACHIEVEMENT_CATEGORIES: MzansiAchievementCategory[] = [
  'Longevity',
  'School',
  'Career',
  'Wealth',
  'Crime',
  'Family & Love',
  'Football & Street',
  'General Mzansi',
];

export interface MzansiAchievementDef {
  id: string;
  category: MzansiAchievementCategory;
  title: string;
  description: string;
  emoji: string;
}

export interface MzansiAchievementCounters {
  crimesCommitted: number;
  yearsWorked: number;
  childrenHad: number;
  carsOwnedMax: number;
  livesCompleted: number;
  loadsheddingSurvived: number;
  streetSoccerWins: number;
  hatTricksScored: number;
  shiboboWins: number;
  racingWins: number;
  lottoWins: number;
  livesSaved: number;
  braaisHosted: number;
  taxiRidesSurvived: number;
  marriedYears: number;
  provincesVisited: string[];
}

export interface PersistedMzansiAchievements {
  unlockedIds: string[];
  counters: MzansiAchievementCounters;
  updatedAt: number;
}

export const MZANSI_ACHIEVEMENTS_STORAGE_KEY = 'mzansi_life_achievements_v1';

export const MZANSI_ACHIEVEMENTS: MzansiAchievementDef[] = [
  // 1. LONGEVITY (15)
  { id: 'long_complete_life', category: 'Longevity', title: 'Complete a Life', description: 'Live your full story from birth to passing.', emoji: '🕊️' },
  { id: 'long_see_18', category: 'Longevity', title: 'Coming of Age', description: 'Reach your 18th birthday in Mzansi.', emoji: '🎂' },
  { id: 'long_see_30', category: 'Longevity', title: 'Dirty Thirty', description: 'Celebrate turning 30 years old.', emoji: '🎉' },
  { id: 'long_see_40', category: 'Longevity', title: 'Forty & Wise', description: 'Reach your 40th birthday.', emoji: '🌟' },
  { id: 'long_see_50', category: 'Longevity', title: 'Golden Half-Century', description: 'Reach your 50th birthday.', emoji: '🏅' },
  { id: 'long_see_60', category: 'Longevity', title: 'Pension Ready', description: 'Celebrate turning 60 years old.', emoji: '☕' },
  { id: 'long_see_70', category: 'Longevity', title: 'Respected Elder', description: 'Reach your 70th birthday.', emoji: '🧓' },
  { id: 'long_see_80', category: 'Longevity', title: 'See 80th Birthday', description: 'Reach age 80 and still standing.', emoji: '🎈' },
  { id: 'long_see_90', category: 'Longevity', title: 'See 90th Birthday', description: 'Reach age 90 across decades of change.', emoji: '🎊' },
  { id: 'long_centenarian_100', category: 'Longevity', title: 'Centenarian 100th', description: 'Celebrate your 100th birthday.', emoji: '💯' },
  { id: 'long_see_105', category: 'Longevity', title: 'Living Archive', description: 'Reach age 105 years old.', emoji: '📜' },
  { id: 'long_see_110', category: 'Longevity', title: '110th Birthday', description: 'Reach the rare milestone of age 110.', emoji: '👑' },
  { id: 'long_healthy_elder', category: 'Longevity', title: 'Fit at 75', description: 'Reach age 75 with 75%+ Health.', emoji: '💪' },
  { id: 'long_three_lives', category: 'Longevity', title: 'Legacy Builder', description: 'Complete 3 full lives across generations.', emoji: '🌱' },
  { id: 'long_strong_genes_500', category: 'Longevity', title: 'Strong Genes', description: 'Keep one family line going for 500 years.', emoji: '🧬' },

  // 2. SCHOOL (15)
  { id: 'sch_first_day_primary', category: 'School', title: 'First Day Primary', description: 'Start your primary school journey.', emoji: '🎒' },
  { id: 'sch_high_school', category: 'School', title: 'High School', description: 'Advance into South African high school.', emoji: '🏫' },
  { id: 'sch_matric_pass', category: 'School', title: 'Matric Pass', description: 'Pass Matric and earn your certificate.', emoji: '📄' },
  { id: 'sch_matric_distinction', category: 'School', title: 'Matric Distinction', description: 'Earn Bachelor admission or top Matric honours.', emoji: '🏅' },
  { id: 'sch_university_grad', category: 'School', title: 'University Graduate', description: 'Graduate from university with a degree.', emoji: '🎓' },
  { id: 'sch_expelled', category: 'School', title: 'Expelled', description: 'Get expelled or drop out from school.', emoji: '🚫' },
  { id: 'sch_school_captain', category: 'School', title: 'School Captain', description: 'Serve as a school leader, prefect, or SRC executive.', emoji: '⭐' },
  { id: 'sch_top_of_class', category: 'School', title: 'Top of Class', description: 'Hold 90%+ Smarts while attending school.', emoji: '🧠' },
  { id: 'sch_college_diploma', category: 'School', title: 'TVET & Diploma Grad', description: 'Complete a college diploma or certificate.', emoji: '📘' },
  { id: 'sch_honours_masters', category: 'School', title: 'Postgrad Scholar', description: 'Earn an Honours or Masters qualification.', emoji: '🔬' },
  { id: 'sch_phd_doctor', category: 'School', title: 'PhD Conferral', description: 'Earn a doctoral qualification.', emoji: '🎖️' },
  { id: 'sch_bursary_winner', category: 'School', title: 'Bursary Recipient', description: 'Win a study bursary for tertiary education.', emoji: '💳' },
  { id: 'sch_five_short_courses', category: 'School', title: 'Course Collector', description: 'Finish 5 accredited short courses.', emoji: '📚' },
  { id: 'sch_perfect_smarts', category: 'School', title: 'Straight-A Mind', description: 'Reach 100 Smarts at any age.', emoji: '💡' },
  { id: 'sch_study_comeback', category: 'School', title: 'Second Chance Scholar', description: 'Earn a degree or diploma after age 25.', emoji: '📖' },

  // 3. CAREER (18)
  { id: 'car_first_part_time', category: 'Career', title: 'First Part-Time Job', description: 'Land your first teen or part-time job.', emoji: '🧾' },
  { id: 'car_9_to_5', category: 'Career', title: '9 to 5', description: 'Get hired into a full-time job.', emoji: '💼' },
  { id: 'car_teacher', category: 'Career', title: 'Teacher', description: 'Work as a Teacher or Lecturer.', emoji: '👩🏽‍🏫' },
  { id: 'car_nurse', category: 'Career', title: 'Nurse', description: 'Serve patients as a Nurse.', emoji: '🩺' },
  { id: 'car_doctor', category: 'Career', title: 'Doctor', description: 'Work as a Doctor or Surgeon.', emoji: '⚕️' },
  { id: 'car_lawyer', category: 'Career', title: 'Lawyer', description: 'Practice as a Lawyer, Advocate, or Magistrate.', emoji: '⚖️' },
  { id: 'car_police_officer', category: 'Career', title: 'Police Officer', description: 'Serve in SAPS as a Police Officer or Detective.', emoji: '👮' },
  { id: 'car_taxi_driver', category: 'Career', title: 'Taxi Driver', description: 'Drive commuters as a Taxi Driver.', emoji: '🚐' },
  { id: 'car_taxi_boss', category: 'Career', title: 'Taxi Boss', description: 'Rise to Taxi Boss running routes.', emoji: '🗝️' },
  { id: 'car_farmer', category: 'Career', title: 'Farmer', description: 'Become a Farmer on your own or leased land.', emoji: '🌾' },
  { id: 'car_ceo', category: 'Career', title: 'CEO', description: 'Reach the executive chair as CEO.', emoji: '👑' },
  { id: 'car_actor', category: 'Career', title: 'Actor', description: 'Act on screen or stage in Mzansi.', emoji: '🎬' },
  { id: 'car_musician', category: 'Career', title: 'Musician', description: 'Pursue a career as a Musician or Artist.', emoji: '🎤' },
  { id: 'car_footballer', category: 'Career', title: 'Footballer', description: 'Earn a living as a Footballer.', emoji: '⚽' },
  { id: 'car_10_careers', category: 'Career', title: '10 Careers in One Life', description: 'Hold 10 different jobs in a single life.', emoji: '🗂️' },
  { id: 'car_work_40_years', category: 'Career', title: 'Work 40 Years', description: 'Log 40 combined years on the job.', emoji: '🕰️' },
  { id: 'car_promotions_3', category: 'Career', title: 'Climbing the Ladder', description: 'Earn 3 or more promotions.', emoji: '📈' },
  { id: 'car_six_fig_monthly', category: 'Career', title: 'Executive Paycheck', description: 'Earn R100,000+ monthly salary.', emoji: '💸' },

  // 4. WEALTH (16)
  { id: 'wlt_10k', category: 'Wealth', title: 'First R10,000', description: 'Save R10,000 or more.', emoji: '💵' },
  { id: 'wlt_50k', category: 'Wealth', title: 'Stokvel Ready', description: 'Build your balance to R50,000.', emoji: '💰' },
  { id: 'wlt_100k', category: 'Wealth', title: 'R100,000', description: 'Reach six figures with R100,000.', emoji: '💳' },
  { id: 'wlt_500k', category: 'Wealth', title: 'Half-Million Club', description: 'Reach R500,000 in cash or savings.', emoji: '🏦' },
  { id: 'wlt_1m', category: 'Wealth', title: 'Millionaire R1m', description: 'Reach R1,000,000 in liquid wealth.', emoji: '💎' },
  { id: 'wlt_10m', category: 'Wealth', title: 'Multi-Millionaire R10m', description: 'Accumulate R10,000,000 or more.', emoji: '🦅' },
  { id: 'wlt_20m', category: 'Wealth', title: 'Rich R20m', description: 'Reach R20,000,000 in wealth.', emoji: '🏆' },
  { id: 'wlt_100m', category: 'Wealth', title: 'Rand Centi-Millionaire', description: 'Reach R100,000,000 in wealth.', emoji: '🌠' },
  { id: 'wlt_1b', category: 'Wealth', title: 'Billionaire R1b', description: 'Reach R1,000,000,000 in liquid wealth.', emoji: '🌍' },
  { id: 'wlt_own_house', category: 'Wealth', title: 'Own House', description: 'Buy your first house.', emoji: '🏠' },
  { id: 'wlt_own_mansion', category: 'Wealth', title: 'Own Mansion', description: 'Own a luxury estate or mansion worth R3m+.', emoji: '🏰' },
  { id: 'wlt_own_5_cars', category: 'Wealth', title: 'Own 5 Cars', description: 'Own 5 vehicles at once.', emoji: '🚗' },
  { id: 'wlt_debt_free', category: 'Wealth', title: 'Debt Free', description: 'Be an adult with positive cash and zero debt.', emoji: '✅' },
  { id: 'wlt_first_car', category: 'Wealth', title: 'First Set of Wheels', description: 'Purchase your very first car.', emoji: '🚙' },
  { id: 'wlt_business_owner', category: 'Wealth', title: 'Shop & Business Owner', description: 'Own a shop or registered company.', emoji: '🏪' },
  { id: 'wlt_market_investor', category: 'Wealth', title: 'Investor', description: 'Hold stocks or live market investments.', emoji: '📊' },

  // 5. CRIME (14)
  { id: 'crm_first_crime', category: 'Crime', title: 'First Crime', description: 'Commit your first crime.', emoji: '🕶️' },
  { id: 'crm_5_crimes', category: 'Crime', title: 'Commit 5 Crimes', description: 'Reach 5 total crimes committed.', emoji: '🔥' },
  { id: 'crm_20_crimes', category: 'Crime', title: 'Frequent Offender', description: 'Commit 20 total crimes.', emoji: '⚠️' },
  { id: 'crm_burglar', category: 'Crime', title: 'Burglar', description: 'Take the burglary or house-robber path.', emoji: '🦹' },
  { id: 'crm_bank_robber', category: 'Crime', title: 'Bank Robber', description: 'Pull off or attempt a bank robbery/heist.', emoji: '💰' },
  { id: 'crm_prison_time', category: 'Crime', title: 'Prison Time', description: 'Serve time behind bars.', emoji: '🔒' },
  { id: 'crm_repeat_prison', category: 'Crime', title: 'Back Behind Bars', description: 'Be jailed 3 or more times.', emoji: '⛓️' },
  { id: 'crm_escape_police', category: 'Crime', title: 'Escape Police', description: 'Escape custody or evade prison.', emoji: '🏃' },
  { id: 'crm_godfather', category: 'Crime', title: 'Godfather', description: 'Rise to Godfather of the underworld.', emoji: '🎩' },
  { id: 'crm_clean_record_80', category: 'Crime', title: 'Clean Record to Age 80', description: 'Reach age 80 with zero criminal record.', emoji: '😇' },
  { id: 'crm_bribe_master', category: 'Crime', title: 'Smooth Talker', description: 'Successfully bribe an officer.', emoji: '🤝' },
  { id: 'crm_syndicate_member', category: 'Crime', title: 'Crew Member', description: 'Join a gang or street syndicate.', emoji: '😈' },
  { id: 'crm_turned_new_leaf', category: 'Crime', title: 'Straight & Narrow', description: 'Hold a clean job after having a record.', emoji: '🌤️' },
  { id: 'crm_high_street_cred', category: 'Crime', title: 'Kasi Legend', description: 'Reach 80+ Street Cred.', emoji: '⚡' },

  // 6. FAMILY & LOVE (14)
  { id: 'fam_first_friend', category: 'Family & Love', title: 'First Friend', description: 'Make your first friend.', emoji: '🤝' },
  { id: 'fam_5_friends', category: 'Family & Love', title: 'Make 5 Friends', description: 'Build a circle of 5 or more friends.', emoji: '👥' },
  { id: 'fam_first_kiss', category: 'Family & Love', title: 'First Kiss', description: 'Experience your first romance or partner.', emoji: '💋' },
  { id: 'fam_married', category: 'Family & Love', title: 'Married', description: 'Tie the knot with your partner.', emoji: '💍' },
  { id: 'fam_first_child', category: 'Family & Love', title: 'New Parent', description: 'Welcome your first child.', emoji: '👶' },
  { id: 'fam_3_children', category: 'Family & Love', title: 'Big Household', description: 'Have 3 or more children.', emoji: '🏡' },
  { id: 'fam_5_children', category: 'Family & Love', title: '5 Children', description: 'Raise 5 or more children.', emoji: '👨‍👩‍👧‍👦' },
  { id: 'fam_grandparent', category: 'Family & Love', title: 'Grandparent', description: 'Become a proud grandparent.', emoji: '👵' },
  { id: 'fam_golden_anniversary', category: 'Family & Love', title: 'Golden Anniversary', description: 'Stay married for 50 years.', emoji: '💛' },
  { id: 'fam_silver_anniversary', category: 'Family & Love', title: 'Silver Anniversary', description: 'Stay married for 25 years.', emoji: '🤍' },
  { id: 'fam_loyal_circle', category: 'Family & Love', title: 'Inner Circle', description: 'Have 3+ contacts with 85%+ closeness.', emoji: '❤️' },
  { id: 'fam_support_parent', category: 'Family & Love', title: 'Respect Your Elders', description: 'Support a parent during tough times.', emoji: '🙏' },
  { id: 'fam_pet_parent', category: 'Family & Love', title: 'Pet Owner', description: 'Adopt or care for a pet.', emoji: '🐾' },
  { id: 'fam_large_extended', category: 'Family & Love', title: 'Big Family Tree', description: 'Have 10+ living relatives and friends.', emoji: '🌳' },

  // 7. FOOTBALL & STREET (14)
  { id: 'fbl_first_street_win', category: 'Football & Street', title: 'First Street Soccer Win', description: 'Win your first street soccer match.', emoji: '🥅' },
  { id: 'fbl_kasi_cup', category: 'Football & Street', title: 'Kasi Cup Winner', description: 'Lift the Kasi Cup trophy.', emoji: '🏆' },
  { id: 'fbl_hat_trick', category: 'Football & Street', title: 'Score Hat-Trick', description: 'Score 3 goals in a single match.', emoji: '⚽' },
  { id: 'fbl_shibobo_king', category: 'Football & Street', title: 'Shibobo King', description: 'Master nutmegs on the kasi pitch.', emoji: '🦶' },
  { id: 'fbl_pro_footballer', category: 'Football & Street', title: 'Professional Footballer', description: 'Sign a pro football contract.', emoji: '🏟️' },
  { id: 'fbl_racing_win', category: 'Football & Street', title: 'Racing Win', description: 'Win a street or track race.', emoji: '🏁' },
  { id: 'fbl_own_taxi', category: 'Football & Street', title: 'Own Taxi', description: 'Own a minibus taxi or become a taxi boss.', emoji: '🚐' },
  { id: 'fbl_loadshedding_100', category: 'Football & Street', title: 'Survive Loadshedding 100 Times', description: 'Live through 100 loadshedding events.', emoji: '🕯️' },
  { id: 'fbl_10_street_wins', category: 'Football & Street', title: 'Diski Star', description: 'Win 10 street soccer matches.', emoji: '✨' },
  { id: 'fbl_5_races', category: 'Football & Street', title: 'Asphalt Regular', description: 'Win 5 races.', emoji: '🏎️' },
  { id: 'fbl_first_goal', category: 'Football & Street', title: 'Back of the Net', description: 'Score a career football goal.', emoji: '🎯' },
  { id: 'fbl_club_captain', category: 'Football & Street', title: 'Pitch Leader', description: 'Gain strong fame on the football pitch.', emoji: '©️' },
  { id: 'fbl_arcade_player', category: 'Football & Street', title: 'Arcade Challenger', description: 'Play 10 mini-games.', emoji: '🎮' },
  { id: 'fbl_arcade_winner', category: 'Football & Street', title: 'Top Scorer', description: 'Win 5 mini-games.', emoji: '🥇' },

  // 8. GENERAL MZANSI (14)
  { id: 'gen_braai_master', category: 'General Mzansi', title: 'Braai Master', description: 'Host or enjoy a classic Mzansi braai.', emoji: '🔥' },
  { id: 'gen_loadshedding_survivor', category: 'General Mzansi', title: 'Loadshedding Survivor', description: 'Get through your first blackout.', emoji: '🔦' },
  { id: 'gen_taxi_rank_survivor', category: 'General Mzansi', title: 'Taxi Rank Survivor', description: 'Navigate busy taxi rank life.', emoji: '🚌' },
  { id: 'gen_win_lotto', category: 'General Mzansi', title: 'Win Lotto Jackpot', description: 'Win big on the lotto.', emoji: '🎰' },
  { id: 'gen_famous', category: 'General Mzansi', title: 'Famous', description: 'Become widely known in South Africa.', emoji: '🌟' },
  { id: 'gen_perfect_stats', category: 'General Mzansi', title: 'Perfect Stats', description: 'Reach 100 in Health, Happiness, Smarts, and Looks.', emoji: '💯' },
  { id: 'gen_hero_save_life', category: 'General Mzansi', title: 'Hero', description: 'Save a life in an emergency.', emoji: '🦸' },
  { id: 'gen_travel_9_provinces', category: 'General Mzansi', title: 'Travel 9 Provinces', description: 'Visit all 9 South African provinces.', emoji: '🗺️' },
  { id: 'gen_emigrate', category: 'General Mzansi', title: 'Emigrate', description: 'Get a passport or travel internationally.', emoji: '✈️' },
  { id: 'gen_smart_id', category: 'General Mzansi', title: 'Home Affairs Victory', description: 'Obtain your SA Smart ID card.', emoji: '🪪' },
  { id: 'gen_farm_harvest', category: 'General Mzansi', title: 'Harvest Day', description: 'Sell a harvest from your own farm.', emoji: '🌽' },
  { id: 'gen_good_karma', category: 'General Mzansi', title: 'Ubuntu Spirit', description: 'Reach 90+ Karma.', emoji: '🕊️' },
  { id: 'gen_social_star', category: 'General Mzansi', title: 'Mzansi Viral', description: 'Reach 10,000+ social media followers.', emoji: '📱' },
  { id: 'gen_global_traveller', category: 'General Mzansi', title: 'Mzansi Abroad', description: 'Visit 5 or more countries.', emoji: '🌐' },
];

export function createDefaultCounters(): MzansiAchievementCounters {
  return {
    crimesCommitted: 0,
    yearsWorked: 0,
    childrenHad: 0,
    carsOwnedMax: 0,
    livesCompleted: 0,
    loadsheddingSurvived: 0,
    streetSoccerWins: 0,
    hatTricksScored: 0,
    shiboboWins: 0,
    racingWins: 0,
    lottoWins: 0,
    livesSaved: 0,
    braaisHosted: 0,
    taxiRidesSurvived: 0,
    marriedYears: 0,
    provincesVisited: [],
  };
}

export function createEmptyPersistedAchievements(): PersistedMzansiAchievements {
  return {
    unlockedIds: [],
    counters: createDefaultCounters(),
    updatedAt: Date.now(),
  };
}

function hasLocalStorage(): boolean {
  try {
    return typeof localStorage !== 'undefined' && localStorage !== null;
  } catch {
    return false;
  }
}

export function loadPersistedMzansiAchievements(): PersistedMzansiAchievements {
  if (!hasLocalStorage()) return createEmptyPersistedAchievements();
  try {
    const raw = localStorage.getItem(MZANSI_ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return createEmptyPersistedAchievements();
    const parsed = JSON.parse(raw) as Partial<PersistedMzansiAchievements>;
    const defaults = createDefaultCounters();
    const c = parsed.counters ?? defaults;
    return {
      unlockedIds: Array.isArray(parsed.unlockedIds)
        ? Array.from(new Set(parsed.unlockedIds.filter((id): id is string => typeof id === 'string')))
        : [],
      counters: {
        crimesCommitted: typeof c.crimesCommitted === 'number' ? c.crimesCommitted : 0,
        yearsWorked: typeof c.yearsWorked === 'number' ? c.yearsWorked : 0,
        childrenHad: typeof c.childrenHad === 'number' ? c.childrenHad : 0,
        carsOwnedMax: typeof c.carsOwnedMax === 'number' ? c.carsOwnedMax : 0,
        livesCompleted: typeof c.livesCompleted === 'number' ? c.livesCompleted : 0,
        loadsheddingSurvived: typeof c.loadsheddingSurvived === 'number' ? c.loadsheddingSurvived : 0,
        streetSoccerWins: typeof c.streetSoccerWins === 'number' ? c.streetSoccerWins : 0,
        hatTricksScored: typeof c.hatTricksScored === 'number' ? c.hatTricksScored : 0,
        shiboboWins: typeof c.shiboboWins === 'number' ? c.shiboboWins : 0,
        racingWins: typeof c.racingWins === 'number' ? c.racingWins : 0,
        lottoWins: typeof c.lottoWins === 'number' ? c.lottoWins : 0,
        livesSaved: typeof c.livesSaved === 'number' ? c.livesSaved : 0,
        braaisHosted: typeof c.braaisHosted === 'number' ? c.braaisHosted : 0,
        taxiRidesSurvived: typeof c.taxiRidesSurvived === 'number' ? c.taxiRidesSurvived : 0,
        marriedYears: typeof c.marriedYears === 'number' ? c.marriedYears : 0,
        provincesVisited: Array.isArray(c.provincesVisited)
          ? Array.from(new Set(c.provincesVisited.filter((p): p is string => typeof p === 'string')))
          : [],
      },
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return createEmptyPersistedAchievements();
  }
}

export function savePersistedMzansiAchievements(data: PersistedMzansiAchievements): void {
  if (!hasLocalStorage()) return;
  try {
    localStorage.setItem(MZANSI_ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function countLogMatches(logs: { text?: string }[] | undefined, rx: RegExp): number {
  if (!Array.isArray(logs)) return 0;
  let count = 0;
  for (const entry of logs) {
    if (entry?.text && rx.test(entry.text)) count += 1;
  }
  return count;
}

export function evaluateMzansiAchievements(
  sim: SimState,
  persistedInput?: PersistedMzansiAchievements
): {
  persisted: PersistedMzansiAchievements;
  newlyUnlocked: MzansiAchievementDef[];
} {
  const base = persistedInput ?? loadPersistedMzansiAchievements();
  const unlocked = new Set<string>(base.unlockedIds);
  const c: MzansiAchievementCounters = {
    ...base.counters,
    provincesVisited: [...base.counters.provincesVisited],
  };

  // Sync repeat-action counters monotonically (never decrease across lives!)
  const simCrimes =
    (sim.actionCounters?.crimesCommittedCount ?? 0) +
    (sim.murderCount ?? 0) +
    countLogMatches(sim.logs, /committed a crime|stole|robbed|burgled|hijacked/i);
  c.crimesCommitted = Math.max(c.crimesCommitted, simCrimes);

  const simYearsWorked = Math.floor((sim.jobMonthsWorked ?? 0) / 12);
  c.yearsWorked = Math.max(c.yearsWorked, simYearsWorked);

  const simChildren = Math.max(
    sim.kidsCount ?? 0,
    (sim.contacts ?? []).filter((p) => p.group === 'Kids').length
  );
  c.childrenHad = Math.max(c.childrenHad, simChildren);

  const carsCount = (sim.ownedCars ?? []).length;
  c.carsOwnedMax = Math.max(c.carsOwnedMax, carsCount);

  const logLoadshedding = countLogMatches(sim.logs, /loadshedding|load shedding|blackout/i);
  c.loadsheddingSurvived = Math.max(c.loadsheddingSurvived, logLoadshedding);

  const logStreetWins = countLogMatches(sim.logs, /street soccer.*won|won.*street soccer|kasi cup.*won/i);
  c.streetSoccerWins = Math.max(c.streetSoccerWins, logStreetWins);

  const logHatTricks = countLogMatches(sim.logs, /hat[- ]?trick|3 goals/i);
  c.hatTricksScored = Math.max(c.hatTricksScored, logHatTricks);

  const logShibobo = countLogMatches(sim.logs, /shibobo|nutmeg/i);
  c.shiboboWins = Math.max(c.shiboboWins, logShibobo);

  const logRacingWins = countLogMatches(sim.logs, /won.*race|race.*victory|1st place.*race/i);
  c.racingWins = Math.max(c.racingWins, logRacingWins);

  const logLottoWins = countLogMatches(sim.logs, /lotto.*jackpot|won.*lotto|jackpot.*won/i);
  c.lottoWins = Math.max(c.lottoWins, logLottoWins);

  const logLivesSaved = countLogMatches(sim.logs, /saved a life|rescued.*life|pulled.*to safety/i);
  c.livesSaved = Math.max(c.livesSaved, logLivesSaved);

  const logBraais = countLogMatches(sim.logs, /braai|shisanyama/i);
  c.braaisHosted = Math.max(c.braaisHosted, logBraais);

  const logTaxi = countLogMatches(sim.logs, /taxi rank|minibus taxi|quantum/i);
  c.taxiRidesSurvived = Math.max(c.taxiRidesSurvived, logTaxi);

  const provinces = new Set(c.provincesVisited);
  if (sim.worldState?.playerProvinceId) provinces.add(sim.worldState.playerProvinceId);
  if (sim.livingEconomy?.periodsVisitedProvinces) {
    for (const p of sim.livingEconomy.periodsVisitedProvinces) {
      if (p) provinces.add(p);
    }
  }
  c.provincesVisited = Array.from(provinces);

  if (!sim.alive && base.counters.livesCompleted === 0 && c.livesCompleted === 0) {
    c.livesCompleted = 1;
  }

  const jobTitle = (sim.job?.title ?? '').toLowerCase();
  const jobsHeldTitles = new Set(
    [...(sim.jobsHeld ?? []), sim.job?.title ?? ''].filter(Boolean).map((t) => t.toLowerCase())
  );
  const allJobText = Array.from(jobsHeldTitles).join(' | ');
  const contacts = sim.contacts ?? [];
  const friendsCount = contacts.filter((p) => p.group === 'Friends').length;
  const isMarried = Boolean(
    contacts.some(
      (p) => p.group === 'Partner' && (p.isMarried || /husband|wife|spouse/i.test(p.relation ?? ''))
    )
  );
  const hasPartner = Boolean(sim.partner || contacts.some((p) => p.group === 'Partner') || (sim.partnersCount ?? 0) > 0);
  const bankTotal = (sim.bankAccounts ?? []).reduce((sum, a) => sum + (a.balance ?? 0), 0);
  const totalCash = Math.max(sim.money ?? 0, (sim.money ?? 0) + bankTotal);
  const debtTotal =
    (sim.bankLoans ?? []).reduce((sum, l) => sum + (l.principalRemaining ?? 0), 0) +
    (sim.officeBankDebt ?? 0);
  const hasMansion = (sim.ownedHouses ?? []).some((h: any) => (h?.price ?? 0) >= 3_000_000 || /mansion|estate|penthouse/i.test(String(h?.name ?? '')));
  const hasTaxiCar = (sim.ownedCars ?? []).some((car: any) => /taxi|quantum|hiace/i.test(String(car?.name ?? '')));
  const stats = sim.stats ?? { health: 0, happiness: 0, smarts: 0, looks: 0 };
  const generation = sim.generation ?? 1;
  const legacyYears = generation * 55;
  const quals = sim.completedQualifications ?? [];
  const shortCourses = sim.completedShortCourses ?? [];
  const existingLegacyIds = new Set(sim.unlockedAchievements ?? []);
  const tripsTaken = sim.travelState?.tripsTaken ?? [];
  const visitedCountries = sim.travelState?.visitedCountryCodes ?? [];
  const famePeak = Math.max(sim.actorFame ?? 0, sim.musicFame ?? 0, (sim.tiktok?.followers ?? 0) >= 50000 ? 80 : 0);

  const checks: Record<string, boolean> = {
    // 1. Longevity
    long_complete_life: !sim.alive || c.livesCompleted >= 1,
    long_see_18: sim.age >= 18,
    long_see_30: sim.age >= 30,
    long_see_40: sim.age >= 40,
    long_see_50: sim.age >= 50,
    long_see_60: sim.age >= 60,
    long_see_70: sim.age >= 70,
    long_see_80: sim.age >= 80,
    long_see_90: sim.age >= 90,
    long_centenarian_100: sim.age >= 100,
    long_see_105: sim.age >= 105,
    long_see_110: sim.age >= 110,
    long_healthy_elder: sim.age >= 75 && stats.health >= 75,
    long_three_lives: c.livesCompleted >= 3 || (sim.legacyHistory?.length ?? 0) >= 3,
    long_strong_genes_500: legacyYears >= 500 || (sim.legacyHistory?.length ?? 0) >= 10,

    // 2. School
    sch_first_day_primary: sim.age >= 6,
    sch_high_school: sim.age >= 13 && !sim.schoolDroppedOut,
    sch_matric_pass: sim.matricTier === 'DIPLOMA' || sim.matricTier === 'BACHELOR' || Boolean(sim.universityDegree),
    sch_matric_distinction: sim.matricTier === 'BACHELOR' || Boolean(sim.hasBursary),
    sch_university_grad: Boolean(sim.universityDegree) || quals.some((q) => q.startsWith('bach_')),
    sch_expelled: Boolean(sim.schoolDroppedOut || (sim.droppedOutHigherEd?.length ?? 0) > 0),
    sch_school_captain: Boolean(sim.srcRole) || countLogMatches(sim.logs, /prefect|school captain|src /i) > 0,
    sch_top_of_class: sim.age >= 6 && sim.age <= 18 && !sim.schoolDroppedOut && stats.smarts >= 90,
    sch_college_diploma: Boolean(sim.collegeDiploma || sim.completedCommunityCollege) || quals.some((q) => q.startsWith('dip_') || q.startsWith('hc_')),
    sch_honours_masters: quals.some((q) => q.startsWith('hons_') || q.startsWith('msc_') || q.startsWith('ma_') || q.startsWith('llm_')),
    sch_phd_doctor: quals.some((q) => q.startsWith('phd_')),
    sch_bursary_winner: Boolean(sim.hasBursary || sim.awardedBursary),
    sch_five_short_courses: shortCourses.length >= 5,
    sch_perfect_smarts: stats.smarts >= 100,
    sch_study_comeback: sim.age >= 25 && Boolean(sim.universityDegree || sim.collegeDiploma),

    // 3. Career
    car_first_part_time: Boolean(sim.job && (sim.job.sector === 'Teen & Youth' || sim.age < 18)),
    car_9_to_5: Boolean(sim.job && sim.job.id !== 'farmer'),
    car_teacher: /teacher|lecturer|principal/.test(allJobText),
    car_nurse: /nurse/.test(allJobText),
    car_doctor: /doctor|surgeon|physician/.test(allJobText),
    car_lawyer: /lawyer|attorney|advocate|magistrate|judge|prosecutor/.test(allJobText),
    car_police_officer: /police|detective|saps/.test(allJobText),
    car_taxi_driver: /taxi driver/.test(allJobText),
    car_taxi_boss: /taxi boss/.test(allJobText),
    car_farmer: jobTitle.includes('farmer') || /farmer/.test(allJobText) || (sim.farmingState?.landStatus !== undefined && sim.farmingState.landStatus !== 'none'),
    car_ceo: /\bceo\b|chief executive/.test(allJobText),
    car_actor: /actor|actress/.test(allJobText) || (sim.actorFame ?? 0) >= 20,
    car_musician: /musician|artist|singer|rapper|dj|amapiano/.test(allJobText) || (sim.musicFame ?? 0) >= 20,
    car_footballer: /football|soccer/.test(allJobText) || Boolean(sim.soccerCareer?.active),
    car_10_careers: jobsHeldTitles.size >= 10,
    car_work_40_years: c.yearsWorked >= 40,
    car_promotions_3: (sim.totalPromotions ?? 0) >= 3 || (sim.job?.promotions ?? 0) >= 3,
    car_six_fig_monthly: (sim.job?.monthlySalary ?? 0) >= 100_000,

    // 4. Wealth
    wlt_10k: totalCash >= 10_000,
    wlt_50k: totalCash >= 50_000,
    wlt_100k: totalCash >= 100_000,
    wlt_500k: totalCash >= 500_000,
    wlt_1m: totalCash >= 1_000_000,
    wlt_10m: totalCash >= 10_000_000,
    wlt_20m: totalCash >= 20_000_000,
    wlt_100m: totalCash >= 100_000_000,
    wlt_1b: totalCash >= 1_000_000_000,
    wlt_own_house: (sim.ownedHouses ?? []).length >= 1,
    wlt_own_mansion: hasMansion,
    wlt_own_5_cars: c.carsOwnedMax >= 5 || carsCount >= 5,
    wlt_debt_free: sim.age >= 18 && totalCash > 0 && debtTotal <= 0,
    wlt_first_car: c.carsOwnedMax >= 1 || carsCount >= 1,
    wlt_business_owner: (sim.ownedShops ?? []).length >= 1 || (sim.entrepreneurship?.companies?.length ?? 0) >= 1,
    wlt_market_investor: Object.values(sim.stockPortfolio ?? {}).some((q) => q > 0) || Object.values(sim.livePortfolio ?? {}).some((h) => (h?.units ?? 0) > 0),

    // 5. Crime
    crm_first_crime: c.crimesCommitted >= 1 || Boolean(sim.hasCriminalRecord),
    crm_5_crimes: c.crimesCommitted >= 5,
    crm_20_crimes: c.crimesCommitted >= 20,
    crm_burglar: /burglar|house robber/.test(allJobText) || countLogMatches(sim.logs, /burglar|broke into/i) > 0,
    crm_bank_robber: /bank robber|atm bomber|heist/.test(allJobText) || countLogMatches(sim.logs, /bank robbery|heist|atm bomb/i) > 0,
    crm_prison_time: (sim.jailCount ?? 0) >= 1 || Boolean(sim.prison?.inPrison),
    crm_repeat_prison: (sim.jailCount ?? 0) >= 3,
    crm_escape_police: (sim.escapedPrisonCount ?? 0) >= 1 || countLogMatches(sim.logs, /escaped (prison|police|custody)/i) > 0,
    crm_godfather: Boolean(sim.isGodfather),
    crm_clean_record_80: sim.age >= 80 && !sim.hasCriminalRecord && (sim.jailCount ?? 0) === 0,
    crm_bribe_master: (sim.policeBribeCount ?? 0) >= 1,
    crm_syndicate_member: Boolean(sim.gang || sim.crimeSyndicateState?.joinedSyndicateId),
    crm_turned_new_leaf: Boolean(sim.hasCriminalRecord && sim.job && sim.job.sector !== 'Criminal'),
    crm_high_street_cred: (sim.streetCred ?? 0) >= 80,

    // 6. Family & Love
    fam_first_friend: friendsCount >= 1,
    fam_5_friends: friendsCount >= 5,
    fam_first_kiss: hasPartner,
    fam_married: isMarried,
    fam_first_child: c.childrenHad >= 1,
    fam_3_children: c.childrenHad >= 3,
    fam_5_children: c.childrenHad >= 5,
    fam_grandparent: countLogMatches(sim.logs, /grandchild|grandparent/i) > 0,
    fam_golden_anniversary: c.marriedYears >= 50 || countLogMatches(sim.logs, /50th.*anniversary|golden anniversary/i) > 0,
    fam_silver_anniversary: c.marriedYears >= 25 || countLogMatches(sim.logs, /25th.*anniversary|silver anniversary/i) > 0,
    fam_loyal_circle: contacts.filter((p) => (p.status ?? 0) >= 85).length >= 3,
    fam_support_parent: existingLegacyIds.has('support_parent') || countLogMatches(sim.logs, /support.*parent|helped.*mom|helped.*dad/i) > 0,
    fam_pet_parent: (sim.societyState?.pets?.length ?? 0) >= 1,
    fam_large_extended: contacts.length >= 10,

    // 7. Football & Street
    fbl_first_street_win: c.streetSoccerWins >= 1 || (sim.soccerCareer?.matchesPlayed ?? 0) >= 1,
    fbl_kasi_cup: countLogMatches(sim.logs, /kasi cup/i) > 0 || (sim.soccerCareer?.careerCapsBafana ?? 0) >= 1,
    fbl_hat_trick: c.hatTricksScored >= 1,
    fbl_shibobo_king: c.shiboboWins >= 1,
    fbl_pro_footballer: Boolean(sim.soccerCareer?.active) || /pro soccer|footballer/.test(allJobText),
    fbl_racing_win: c.racingWins >= 1,
    fbl_own_taxi: hasTaxiCar || /taxi boss/.test(allJobText),
    fbl_loadshedding_100: c.loadsheddingSurvived >= 100,
    fbl_10_street_wins: c.streetSoccerWins >= 10,
    fbl_5_races: c.racingWins >= 5,
    fbl_first_goal: (sim.soccerCareer?.careerGoals ?? 0) >= 1,
    fbl_club_captain: (sim.soccerCareer?.followers ?? 0) >= 50_000,
    fbl_arcade_player: (sim.miniGameStats?.gamesPlayed ?? 0) >= 10,
    fbl_arcade_winner: (sim.miniGameStats?.gamesWon ?? 0) >= 5,

    // 8. General Mzansi
    gen_braai_master: c.braaisHosted >= 1,
    gen_loadshedding_survivor: c.loadsheddingSurvived >= 1,
    gen_taxi_rank_survivor: c.taxiRidesSurvived >= 1,
    gen_win_lotto: c.lottoWins >= 1,
    gen_famous: famePeak >= 50,
    gen_perfect_stats: stats.health >= 100 && stats.happiness >= 100 && stats.smarts >= 100 && stats.looks >= 100,
    gen_hero_save_life: c.livesSaved >= 1,
    gen_travel_9_provinces: c.provincesVisited.length >= 9,
    gen_emigrate: tripsTaken.length >= 1 || visitedCountries.length >= 1,
    gen_smart_id: Boolean(sim.travelState?.hasSmartId),
    gen_farm_harvest: (sim.farmingState?.harvestCount ?? 0) >= 1,
    gen_good_karma: (sim.karma ?? 0) >= 90,
    gen_social_star: (sim.tiktok?.followers ?? 0) >= 10_000 || (sim.socialApps?.followersIg ?? 0) >= 10_000,
    gen_global_traveller: visitedCountries.length >= 5,
  };

  const newlyUnlocked: MzansiAchievementDef[] = [];
  for (const ach of MZANSI_ACHIEVEMENTS) {
    if (!unlocked.has(ach.id) && checks[ach.id]) {
      unlocked.add(ach.id);
      newlyUnlocked.push(ach);
    }
  }

  const nextPersisted: PersistedMzansiAchievements = {
    unlockedIds: Array.from(unlocked),
    counters: c,
    updatedAt: Date.now(),
  };

  if (
    newlyUnlocked.length > 0 ||
    !persistedInput ||
    JSON.stringify(nextPersisted.counters) !== JSON.stringify(base.counters)
  ) {
    savePersistedMzansiAchievements(nextPersisted);
  }

  return { persisted: nextPersisted, newlyUnlocked };
}
