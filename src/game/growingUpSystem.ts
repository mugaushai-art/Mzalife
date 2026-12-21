import { CharacterAppearance, Gender } from './types';
import { CharacterMood, getCharacterVoiceLine } from './personalityAndOffices';
import { FiftyPersonality, FiftyRace, SituationCharacter } from './saFiftySituations';

export interface StartingAgeOption {
  id: string;
  label: string;
  age: number;
  months: number;
  subtitle: string;
}

export const STARTING_AGE_OPTIONS: StartingAgeOption[] = [
  { id: '3m', label: '3 Months Old', age: 0, months: 3, subtitle: 'Tiny Baby · Crawling 15%' },
  { id: '6m', label: '6 Months Old', age: 0, months: 6, subtitle: 'Sitting Up · Crawling 45%' },
  { id: '1y', label: '1 Year Old', age: 1, months: 0, subtitle: 'First Steps · Walking 35%' },
  { id: '1y3m', label: '1 Year 3 Months', age: 1, months: 3, subtitle: 'Busy Toddler · Talking 35%' },
  { id: '2y', label: '2 Years', age: 2, months: 0, subtitle: 'Playful Kid · Walking 90%' },
];

export interface ToddlerSkills {
  crawling: number;
  walking: number;
  talking: number;
  unlockedMilestones: string[];
}

export type HighSchoolOptionId =
  | 'pretoria_high'
  | 'soweto_high'
  | 'sandton_private'
  | 'centurion_high'
  | 'technical_high';

export interface HighSchoolOptionDef {
  id: HighSchoolOptionId;
  shortName: string;
  nameForGender: (gender: Gender) => string;
  minAverage: number;
  feeZar: number;
  schoolType: 'Public' | 'Private';
  badge: string;
  lifestyleTag: string;
  description: string;
  perksSummary: string;
}

export const HIGH_SCHOOL_OPTIONS: HighSchoolOptionDef[] = [
  {
    id: 'pretoria_high',
    shortName: 'Pretoria Boys / Girls High',
    nameForGender: (g) => (g === 'Female' ? 'Pretoria High School for Girls' : 'Pretoria Boys High School'),
    minAverage: 80,
    feeZar: 0,
    schoolType: 'Public',
    badge: '🏛️',
    lifestyleTag: 'Elite Academic · Strict · Best Teachers',
    description: 'Rich historic school with blazer discipline, top teachers, and high university scholarship rates.',
    perksSummary: '+6% Academic boost · Strict rules · Highest Bachelor Pass odds',
  },
  {
    id: 'soweto_high',
    shortName: 'Soweto High',
    nameForGender: () => 'Soweto High School',
    minAverage: 60,
    feeZar: 0,
    schoolType: 'Public',
    badge: '⚽',
    lifestyleTag: 'Township Vibes · High Drama · Strong Soccer',
    description: 'Lively township high school packed with drama, Amapiano breaks, and a powerhouse soccer team.',
    perksSummary: '+Football Skill · PSL Scout attention · Street & Social drama',
  },
  {
    id: 'sandton_private',
    shortName: 'Sandton Private School',
    nameForGender: () => 'Sandton Private School',
    minAverage: 70,
    feeZar: 5000,
    schoolType: 'Private',
    badge: '💎',
    lifestyleTag: 'Rich Kids · Peer Pressure · Parties',
    description: 'Ultra-modern private campus with wealthy classmates, weekend yacht parties, and intense status pressure.',
    perksSummary: 'Rich network · +Looks & Social clout · R5,000 upfront fees',
  },
  {
    id: 'centurion_high',
    shortName: 'Centurion High',
    nameForGender: () => 'Centurion High School',
    minAverage: 50,
    feeZar: 0,
    schoolType: 'Public',
    badge: '🏫',
    lifestyleTag: 'Balanced · Normal Mixed Suburban Life',
    description: 'Friendly mixed suburban high school with solid academics, sports clubs, and chill weekend hangouts.',
    perksSummary: 'Balanced Smarts & Happiness · Low pressure',
  },
  {
    id: 'technical_high',
    shortName: 'Technical High School',
    nameForGender: () => 'Technical High School',
    minAverage: 40,
    feeZar: 0,
    schoolType: 'Public',
    badge: '🔧',
    lifestyleTag: 'Practical Trades · Plumbing · Electrician · Mechanic',
    description: 'Hands-on workshops where you master real Plumbing, Electrician, and Mechanic skills before Matric.',
    perksSummary: 'Builds Trade Skills · Unlocks Artisan & Engineering paths',
  },
];

export interface SchoolTeacherProfile {
  id: string;
  name: string;
  personalityTraits: string;
  personality: FiftyPersonality;
  mood: CharacterMood;
  remembersNaughty: boolean;
  naughtyCount: number;
  emoji: string;
  gender: Gender;
  race: FiftyRace;
  appearance: CharacterAppearance;
}

export interface SchoolReportCard {
  grade: number;
  schoolName: string;
  maths: number;
  english: number;
  lifeSkills: number;
  extraSubjectName?: string;
  extraSubjectMark?: number;
  average: number;
  passed: boolean;
  topAchiever: boolean;
  repeated: boolean;
  teacherName: string;
  teacherComment: string;
}

export interface SchoolProgressState {
  currentGrade: number; // 0 = Grade R, 1..7 = Primary, 8..12 = High School, 13 = Completed Matric
  classroom: string;
  gradeEventsSeen: string[];
  repeatsInCurrentGrade: number;
  naughtyActionsThisGrade: number;
  studyBoostThisGrade: number;
  chosenHighSchoolId?: HighSchoolOptionId | null;
  teacher: SchoolTeacherProfile;
  lastReportCard?: SchoolReportCard | null;
  reportHistory: SchoolReportCard[];
  tradeSkills?: {
    plumbing: number;
    electrician: number;
    mechanic: number;
  };
}

export interface GrowingUpOutcome {
  logText: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  stats?: {
    health?: number;
    happiness?: number;
    smarts?: number;
    looks?: number;
  };
  moneyDelta?: number;
  studyDelta?: number;
  naughtyDelta?: number;
  setSickMonths?: number;
  setSickName?: string;
  toddlerSkillDelta?: {
    crawling?: number;
    walking?: number;
    talking?: number;
  };
  teacherMood?: CharacterMood;
  rememberNaughty?: boolean;
  footballDelta?: number;
  tradeDelta?: {
    plumbing?: number;
    electrician?: number;
    mechanic?: number;
  };
}

export interface GrowingUpChoiceDef {
  id: string;
  label: string;
  apply: (ctx: {
    age: number;
    months: number;
    smarts: number;
    health: number;
    money: number;
    schoolProgress?: SchoolProgressState;
    toddlerSkills?: ToddlerSkills;
  }) => GrowingUpOutcome;
}

export interface GrowingUpScenario {
  id: string;
  stage: 'toddler' | 'primary' | 'highschool';
  grade?: number;
  minGrade?: number;
  maxGrade?: number;
  highSchoolId?: HighSchoolOptionId;
  title: string;
  emoji: string;
  description: string;
  usesTeacher?: boolean;
  choices: GrowingUpChoiceDef[];
}

function clamp(v: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export function createInitialToddlerSkills(age: number, months: number): ToddlerSkills {
  const totalMonths = Math.max(0, age * 12 + months);
  const crawling =
    totalMonths <= 3 ? 15 : totalMonths <= 6 ? 45 : totalMonths <= 11 ? 75 : 100;
  const walking =
    totalMonths <= 6 ? 5 : totalMonths < 12 ? 20 : totalMonths < 15 ? 35 : totalMonths < 20 ? 60 : totalMonths < 24 ? 80 : 100;
  const talking =
    totalMonths <= 6 ? 5 : totalMonths < 12 ? 15 : totalMonths < 15 ? 25 : totalMonths < 20 ? 40 : totalMonths < 30 ? 68 : 100;
  const unlockedMilestones: string[] = [];
  if (crawling >= 100) unlockedMilestones.push('crawling');
  if (walking >= 100) unlockedMilestones.push('walking');
  if (talking >= 100) unlockedMilestones.push('talking');
  return { crawling, walking, talking, unlockedMilestones };
}

export function advanceToddlerSkills(
  skills: ToddlerSkills,
  delta: { crawling?: number; walking?: number; talking?: number }
): { skills: ToddlerSkills; newlyUnlocked: string[] } {
  const next: ToddlerSkills = {
    crawling: clamp(skills.crawling + (delta.crawling ?? 0)),
    walking: clamp(skills.walking + (delta.walking ?? 0)),
    talking: clamp(skills.talking + (delta.talking ?? 0)),
    unlockedMilestones: [...(skills.unlockedMilestones ?? [])],
  };
  const newlyUnlocked: string[] = [];
  if (next.crawling >= 100 && !next.unlockedMilestones.includes('crawling')) {
    next.unlockedMilestones.push('crawling');
    newlyUnlocked.push('Crawling Unlocked! 🍼');
  }
  if (next.walking >= 100 && !next.unlockedMilestones.includes('walking')) {
    next.unlockedMilestones.push('walking');
    newlyUnlocked.push('Walking Unlocked! 👣');
  }
  if (next.talking >= 100 && !next.unlockedMilestones.includes('talking')) {
    next.unlockedMilestones.push('talking');
    newlyUnlocked.push('Talking Unlocked! 🗣️');
  }
  return { skills: next, newlyUnlocked };
}

const TEACHER_TEMPLATES: Record<number, Omit<SchoolTeacherProfile, 'mood' | 'remembersNaughty' | 'naughtyCount'>> = {
  0: {
    id: 'teacher_gr_r',
    name: 'Auntie Zanele',
    personalityTraits: 'Warm + Patient',
    personality: 'Kind',
    emoji: '👩‍🏫',
    gender: 'Female',
    race: 'Black',
    appearance: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'braids', hasGlasses: false },
  },
  1: {
    id: 'teacher_gr_1',
    name: 'Mrs. Khumalo',
    personalityTraits: 'Strict + Kind',
    personality: 'Kind',
    emoji: '👩‍🏫',
    gender: 'Female',
    race: 'Black',
    appearance: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'bob', hasGlasses: true },
  },
  2: {
    id: 'teacher_gr_2',
    name: 'Mr. Smith',
    personalityTraits: 'Funny + Lazy',
    personality: 'Foolish',
    emoji: '👨‍🏫',
    gender: 'Male',
    race: 'White',
    appearance: { skinTone: '#F1C27D', hairColor: '#784F2A', hairStyle: 'short', hasGlasses: false },
  },
  3: {
    id: 'teacher_gr_3',
    name: 'Ms. Ndlovu',
    personalityTraits: 'Kind + Creative',
    personality: 'Kind',
    emoji: '👩‍🎨',
    gender: 'Female',
    race: 'Black',
    appearance: { skinTone: '#7B4B2E', hairColor: '#1C1917', hairStyle: 'afro', hasGlasses: false },
  },
  4: {
    id: 'teacher_gr_4',
    name: 'Mr. van der Merwe',
    personalityTraits: 'Strict + Fair',
    personality: 'Smart',
    emoji: '👨‍🏫',
    gender: 'Male',
    race: 'White',
    appearance: { skinTone: '#F1C27D', hairColor: '#442C1D', hairStyle: 'short', hasGlasses: true },
  },
  5: {
    id: 'teacher_gr_5',
    name: 'Mrs. Naidoo',
    personalityTraits: 'Smart + Strict',
    personality: 'Smart',
    emoji: '👩‍🔬',
    gender: 'Female',
    race: 'Indian',
    appearance: { skinTone: '#9C6644', hairColor: '#1C1917', hairStyle: 'long', hasGlasses: true },
  },
  6: {
    id: 'teacher_gr_6',
    name: 'Mr. Mokoena',
    personalityTraits: 'Calm + Inspiring',
    personality: 'Normal',
    emoji: '👨‍🏫',
    gender: 'Male',
    race: 'Black',
    appearance: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'fade', hasGlasses: false },
  },
  7: {
    id: 'teacher_gr_7',
    name: 'Mrs. Botha',
    personalityTraits: 'Strict + Proud',
    personality: 'Feminist',
    emoji: '👩‍🏫',
    gender: 'Female',
    race: 'White',
    appearance: { skinTone: '#E0AC69', hairColor: '#442C1D', hairStyle: 'bob', hasGlasses: true },
  },
};

export function getTeacherForGrade(
  grade: number,
  highSchoolId?: HighSchoolOptionId | null
): SchoolTeacherProfile {
  if (grade <= 7) {
    const base = TEACHER_TEMPLATES[Math.max(0, Math.min(7, grade))] ?? TEACHER_TEMPLATES[1];
    return {
      ...base,
      mood: grade === 2 ? 'Happy' : grade === 1 || grade === 4 || grade === 7 ? 'Neutral' : 'Happy',
      remembersNaughty: false,
      naughtyCount: 0,
    };
  }

  if (highSchoolId === 'pretoria_high') {
    return {
      id: `teacher_hs_${grade}`,
      name: grade >= 11 ? 'Dr. Pretorius' : 'Mrs. van Wyk',
      personalityTraits: 'Strict + Academic',
      personality: 'Smart',
      mood: 'Neutral',
      remembersNaughty: false,
      naughtyCount: 0,
      emoji: '👨‍🎓',
      gender: grade >= 11 ? 'Male' : 'Female',
      race: 'White',
      appearance: { skinTone: '#F1C27D', hairColor: '#292524', hairStyle: 'short', hasGlasses: true },
    };
  }
  if (highSchoolId === 'soweto_high') {
    return {
      id: `teacher_hs_${grade}`,
      name: grade % 2 === 0 ? 'Mr. Sithole' : 'Ms. Mabena',
      personalityTraits: 'Street Smart + Passionate',
      personality: 'Popular',
      mood: 'Happy',
      remembersNaughty: false,
      naughtyCount: 0,
      emoji: '🏫',
      gender: grade % 2 === 0 ? 'Male' : 'Female',
      race: 'Black',
      appearance: { skinTone: '#5C3824', hairColor: '#1C1917', hairStyle: 'fade', hasGlasses: false },
    };
  }
  if (highSchoolId === 'sandton_private') {
    return {
      id: `teacher_hs_${grade}`,
      name: 'Ms. Kensington',
      personalityTraits: 'Polished + High Pressure',
      personality: 'Feminist',
      mood: 'Stressed',
      remembersNaughty: false,
      naughtyCount: 0,
      emoji: '💼',
      gender: 'Female',
      race: 'White',
      appearance: { skinTone: '#F1C27D', hairColor: '#784F2A', hairStyle: 'long', hasGlasses: true },
    };
  }
  if (highSchoolId === 'technical_high') {
    return {
      id: `teacher_hs_${grade}`,
      name: 'Bra Piet (Workshop Master)',
      personalityTraits: 'Practical + Tough',
      personality: 'Aggressive',
      mood: 'Neutral',
      remembersNaughty: false,
      naughtyCount: 0,
      emoji: '🔧',
      gender: 'Male',
      race: 'Coloured',
      appearance: { skinTone: '#C68B59', hairColor: '#1C1917', hairStyle: 'short', hasGlasses: false },
    };
  }
  return {
    id: `teacher_hs_${grade}`,
    name: grade >= 11 ? 'Mr. Nkosi' : 'Mrs. Jacobs',
    personalityTraits: 'Calm + Fair',
    personality: 'Kind',
    mood: 'Happy',
    remembersNaughty: false,
    naughtyCount: 0,
    emoji: '📚',
    gender: grade >= 11 ? 'Male' : 'Female',
    race: grade >= 11 ? 'Black' : 'Coloured',
    appearance: { skinTone: '#7B4B2E', hairColor: '#1C1917', hairStyle: 'short', hasGlasses: true },
  };
}

export function getClassroomName(grade: number, highSchoolId?: HighSchoolOptionId | null): string {
  const primaryRooms: Record<number, string> = {
    0: 'Room R — Little Cubbies Class',
    1: 'Room 1A — Rainbow Alphabet Class',
    2: 'Room 2B — Sunbird Numeracy Class',
    3: 'Room 3A — Protea Reading Room',
    4: 'Room 4C — Impala Science Room',
    5: 'Room 5A — Acacia Exam Wing',
    6: 'Room 6B — Baobab Senior Primary',
    7: 'Room 7A — Prefect & Farewell Wing',
  };
  if (grade <= 7) return primaryRooms[Math.max(0, grade)] ?? 'Primary Classroom';
  if (highSchoolId === 'technical_high') return `Workshop Bay ${grade - 7} (Grade ${grade})`;
  if (highSchoolId === 'sandton_private') return `Sandton Upper Suite ${grade}A`;
  if (highSchoolId === 'pretoria_high') return `Honours Hall ${grade}A`;
  if (highSchoolId === 'soweto_high') return `Block ${grade} Township Wing`;
  return `Room ${grade}B — High School Block`;
}

export function createSchoolProgressForAge(
  age: number,
  highSchoolId?: HighSchoolOptionId | null
): SchoolProgressState {
  const grade = age <= 5 ? 0 : Math.min(12, Math.max(1, age - 5));
  return {
    currentGrade: grade,
    classroom: getClassroomName(grade, highSchoolId),
    gradeEventsSeen: [],
    repeatsInCurrentGrade: 0,
    naughtyActionsThisGrade: 0,
    studyBoostThisGrade: 0,
    chosenHighSchoolId: grade >= 8 ? highSchoolId ?? 'centurion_high' : null,
    teacher: getTeacherForGrade(grade, highSchoolId),
    lastReportCard: null,
    reportHistory: [],
    tradeSkills: { plumbing: 0, electrician: 0, mechanic: 0 },
  };
}

export function evaluateGradeReportCard(opts: {
  grade: number;
  schoolName: string;
  smarts: number;
  studyBoost: number;
  naughtyCount: number;
  teacher: SchoolTeacherProfile;
  highSchoolId?: HighSchoolOptionId | null;
  repeatedBefore: number;
}): SchoolReportCard {
  const hsBonus =
    opts.highSchoolId === 'pretoria_high'
      ? 6
      : opts.highSchoolId === 'sandton_private'
      ? 4
      : opts.highSchoolId === 'centurion_high'
      ? 1
      : 0;
  const naughtyPenalty =
    opts.naughtyCount * 4 + (opts.teacher.remembersNaughty ? 5 : 0);
  const repeatRecoveryBoost = opts.repeatedBefore > 0 ? 12 : 0;

  const baseTarget = clamp(
    opts.smarts + opts.studyBoost + hsBonus + repeatRecoveryBoost - naughtyPenalty,
    18,
    98
  );

  const jitter = (offset: number) =>
    clamp(baseTarget + Math.floor(Math.random() * 11) - 5 + offset, 15, 99);

  const maths = jitter(-2);
  const english = jitter(1);
  const lifeSkills = jitter(4);

  let extraSubjectName: string | undefined;
  let extraSubjectMark: number | undefined;
  if (opts.grade >= 8) {
    extraSubjectName =
      opts.highSchoolId === 'technical_high'
        ? 'Workshop Trades'
        : opts.highSchoolId === 'soweto_high'
        ? 'Life & Sports'
        : 'Physical Sciences';
    extraSubjectMark = jitter(opts.highSchoolId === 'pretoria_high' ? 3 : 0);
  }

  const average = extraSubjectMark !== undefined
    ? Math.round((maths + english + lifeSkills + extraSubjectMark) / 4)
    : Math.round((maths + english + lifeSkills) / 3);

  const passed = average >= 40;
  const topAchiever = average >= 80;

  let teacherComment = `${opts.teacher.name}: Solid effort this year.`;
  if (!passed) {
    teacherComment = `${opts.teacher.name}: Average below 40% — must repeat Grade ${opts.grade}.`;
  } else if (topAchiever) {
    teacherComment = `${opts.teacher.name}: Top Achiever! Outstanding results across every subject!`;
  } else if (opts.teacher.remembersNaughty) {
    teacherComment = `${opts.teacher.name}: Passed, though I still remember your naughty behaviour in class!`;
  }

  return {
    grade: opts.grade,
    schoolName: opts.schoolName,
    maths,
    english,
    lifeSkills,
    extraSubjectName,
    extraSubjectMark,
    average,
    passed,
    topAchiever,
    repeated: !passed,
    teacherName: opts.teacher.name,
    teacherComment,
  };
}

export function getHighSchoolOptions(
  grade7Average: number,
  playerMoney: number,
  gender: Gender
): Array<
  HighSchoolOptionDef & {
    displayName: string;
    eligible: boolean;
    lockReason?: string;
  }
> {
  return HIGH_SCHOOL_OPTIONS.map((hs) => {
    const displayName = hs.nameForGender(gender);
    const meetsMarks = grade7Average >= hs.minAverage;
    const meetsFee = hs.feeZar === 0 || playerMoney >= hs.feeZar;
    const eligible = meetsMarks && meetsFee;
    let lockReason: string | undefined;
    if (!meetsMarks && !meetsFee) {
      lockReason = `Needs ${hs.minAverage}%+ & R${hs.feeZar.toLocaleString('en-ZA')}`;
    } else if (!meetsMarks) {
      lockReason = `Needs ${hs.minAverage}%+ Grade 7 Average (You got ${grade7Average}%)`;
    } else if (!meetsFee) {
      lockReason = `Needs R${hs.feeZar.toLocaleString('en-ZA')} Fees`;
    }
    return {
      ...hs,
      displayName,
      eligible,
      lockReason,
    };
  });
}

export function buildTeacherSituationCharacter(
  teacher: SchoolTeacherProfile,
  playerAge: number
): SituationCharacter {
  const mood = teacher.mood;
  const baseLine = getCharacterVoiceLine(teacher.name, teacher.personality, mood);
  const naughtyLine = teacher.remembersNaughty
    ? `Don't try anything funny — I still remember how naughty you were earlier!`
    : baseLine;
  return {
    name: `${teacher.name} (${teacher.personalityTraits})`,
    gender: teacher.gender,
    age: Math.max(26, Math.min(62, playerAge + 24)),
    race: teacher.race,
    personality: teacher.personality,
    traitsLabel: `${teacher.personalityTraits}${teacher.remembersNaughty ? ' · Remembers Naughty' : ''}`,
    mood,
    speechLine: naughtyLine,
    appearance: teacher.appearance,
  };
}

/* ============================================================================
   TODDLER STAGE SCENARIOS (Ages 0-4 — Realistic Baby & Toddler Life)
   ============================================================================ */
export const TODDLER_STAGE_SCENARIOS: GrowingUpScenario[] = [
  {
    id: 'tot_real_hungry',
    stage: 'toddler',
    title: 'Tummy Is Grumbling!',
    emoji: '🍼',
    description: 'You are hungry and lunch has not arrived yet.',
    choices: [
      {
        id: 'cry_food',
        label: 'Cry for food 😭',
        apply: () => ({
          logText: 'You cried loudly for food until Mama warmed up your bottle! (+3 Health, -2 Happiness)',
          tone: 'normal',
          stats: { health: 3, happiness: -2 },
          toddlerSkillDelta: { talking: 6 },
        }),
      },
      {
        id: 'crawl_kitchen',
        label: 'Crawl to kitchen 👶',
        apply: () => ({
          logText: 'You crawled all the way to the kitchen and Gogo laughed and fed you! (+4 Health, +3 Smarts)',
          tone: 'good',
          stats: { health: 4, happiness: 3, smarts: 3 },
          toddlerSkillDelta: { crawling: 20 },
        }),
      },
      {
        id: 'wait_mama',
        label: 'Wait for Mama 🤱',
        apply: () => ({
          logText: 'You sat patiently waiting for Mama and got warm Purity purée! (+3 Health, +4 Happiness)',
          tone: 'good',
          stats: { health: 3, happiness: 4 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_shiny',
    stage: 'toddler',
    title: 'Shiny Thing on the Floor!',
    emoji: '🪙',
    description: 'You see a shiny coin and dusty pebble sparkling near the doorway.',
    choices: [
      {
        id: 'put_in_mouth',
        label: 'Put it in mouth 🤢',
        apply: () => ({
          logText: 'Eish! You put the dirty shiny thing in your mouth — Health -10, Sick for 1 month!',
          tone: 'bad',
          stats: { health: -10, happiness: -6 },
          setSickMonths: 1,
          setSickName: 'Tummy Bug',
        }),
      },
      {
        id: 'show_mama',
        label: 'Show Mama 🙋',
        apply: () => ({
          logText: 'Smart baby! You showed Mama the coin and she clapped proudly! (+4 Smarts, +4 Happiness)',
          tone: 'good',
          stats: { smarts: 4, happiness: 4 },
          toddlerSkillDelta: { talking: 12, crawling: 10 },
        }),
      },
      {
        id: 'leave_it',
        label: 'Leave it ✋',
        apply: () => ({
          logText: 'You stared at it, tapped the floor, and crawled away safely! (+2 Smarts)',
          tone: 'normal',
          stats: { smarts: 2, health: 1 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_walk',
    stage: 'toddler',
    title: 'Time to Try Walking!',
    emoji: '👣',
    description: 'You want to walk across the lounge carpet just like the big kids!',
    choices: [
      {
        id: 'try_stand',
        label: 'Try to stand 🧍',
        apply: () => ({
          logText: 'Wobbly knees, big smile! You stood up on your own for 5 whole seconds! (+3 Health, +5 Happiness)',
          tone: 'good',
          stats: { health: 3, happiness: 5, smarts: 2 },
          toddlerSkillDelta: { walking: 25 },
        }),
      },
      {
        id: 'crawl_faster',
        label: 'Crawl faster 💨',
        apply: () => ({
          logText: 'Turbo baby mode! You zoomed across the carpet on hands and knees! (+3 Health, +4 Happiness)',
          tone: 'good',
          stats: { health: 3, happiness: 4 },
          toddlerSkillDelta: { crawling: 25 },
        }),
      },
      {
        id: 'hold_chair',
        label: 'Hold onto chair 🪑',
        apply: () => ({
          logText: 'Clever move! You held onto the dining chair and shuffled 4 steps! (+4 Smarts, +4 Happiness)',
          tone: 'good',
          stats: { smarts: 4, happiness: 4, health: 2 },
          toddlerSkillDelta: { walking: 30 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_sleepy',
    stage: 'toddler',
    title: 'Heavy Eyes at Nap Time',
    emoji: '😴',
    description: 'You are getting very sleepy after afternoon cartoons.',
    choices: [
      {
        id: 'sleep',
        label: 'Sleep 😴',
        apply: () => ({
          logText: 'You curled up with your blanket and had a peaceful 2-hour nap! (+5 Health, +4 Happiness)',
          tone: 'good',
          stats: { health: 5, happiness: 4 },
        }),
      },
      {
        id: 'keep_playing',
        label: 'Keep playing 🧸',
        apply: () => ({
          logText: 'You fought sleep to bang plastic pots together — tired cranky eyes! (+3 Happiness, -3 Health)',
          tone: 'normal',
          stats: { happiness: 3, health: -3 },
        }),
      },
      {
        id: 'cry',
        label: 'Cry 😢',
        apply: () => ({
          logText: 'Overtired meltdown! You cried until Papa rocked you to sleep (-4 Happiness)',
          tone: 'bad',
          stats: { happiness: -4 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_gogo_pap',
    stage: 'toddler',
    title: 'Gogo Gives You Warm Pap',
    emoji: '🥣',
    description: 'Gogo sits beside you with a bowl of soft warm mieliepap and butter.',
    choices: [
      {
        id: 'eat_it',
        label: 'Eat it 😋',
        apply: () => ({
          logText: 'Mmm! You ate every spoonful of Gogo’s warm pap! (Health +5, Happiness +4)',
          tone: 'good',
          stats: { health: 5, happiness: 4 },
        }),
      },
      {
        id: 'throw_floor',
        label: 'Throw it on floor 🥣',
        apply: () => ({
          logText: 'Splatt! Pap flew onto the tiles and Gogo shook her head "Hau!" (+2 Happiness, -2 Smarts)',
          tone: 'bad',
          stats: { happiness: 2, smarts: -2 },
        }),
      },
      {
        id: 'share_dog',
        label: 'Share with dog 🐶',
        apply: () => ({
          logText: 'You giggled feeding spoonfuls to the family dog under the table! (+5 Happiness, +2 Smarts)',
          tone: 'good',
          stats: { happiness: 5, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_talk',
    stage: 'toddler',
    title: 'Learning First Words',
    emoji: '🗣️',
    description: 'Mama points at herself smiling: "Say Mama! Can you talk?"',
    choices: [
      {
        id: 'say_mama',
        label: 'Try say "Mama" 🗣️',
        apply: () => ({
          logText: '"Ma-ma!" Everyone in the house cheered and took photos! (+4 Smarts, +6 Happiness)',
          tone: 'milestone',
          stats: { smarts: 4, happiness: 6 },
          toddlerSkillDelta: { talking: 30 },
        }),
      },
      {
        id: 'babble_point',
        label: 'Babble & point 👉',
        apply: () => ({
          logText: 'You pointed at the TV and babbled a whole toddler speech! (+2 Smarts, +4 Happiness)',
          tone: 'good',
          stats: { smarts: 2, happiness: 4 },
          toddlerSkillDelta: { talking: 20 },
        }),
      },
      {
        id: 'giggle_clap',
        label: 'Giggle & clap 👏',
        apply: () => ({
          logText: 'You clapped your tiny hands and melted everyone’s heart! (+5 Happiness)',
          tone: 'good',
          stats: { happiness: 5 },
          toddlerSkillDelta: { talking: 12 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_bath',
    stage: 'toddler',
    title: 'Bubble Bath Time',
    emoji: '🛁',
    description: 'Warm bubbly bath water fills the basin with a yellow duck floating inside.',
    choices: [
      {
        id: 'splash_water',
        label: 'Splash water everywhere 💦',
        apply: () => ({
          logText: 'Splash splash! Mama got soaked while you laughed non-stop! (+5 Happiness, +2 Health)',
          tone: 'good',
          stats: { happiness: 5, health: 2 },
        }),
      },
      {
        id: 'hold_duck',
        label: 'Squeeze rubber duck 🐥',
        apply: () => ({
          logText: 'Squeak squeak! You learned cause-and-effect squeezing your duck! (+3 Smarts, +4 Health)',
          tone: 'good',
          stats: { smarts: 3, health: 4 },
        }),
      },
      {
        id: 'cry_soap',
        label: 'Cry about soap 😭',
        apply: () => ({
          logText: 'A tiny bubble touched your eye and you wailed until dry towel time (-3 Happiness)',
          tone: 'bad',
          stats: { happiness: -3, health: 1 },
        }),
      },
    ],
  },
  {
    id: 'tot_real_blocks',
    stage: 'toddler',
    title: 'Wooden Colour Blocks',
    emoji: '🧱',
    description: 'Colourful ABC blocks are spread across the playmat.',
    choices: [
      {
        id: 'stack_tower',
        label: 'Stack a tall tower 🏗️',
        apply: () => ({
          logText: 'You stacked 5 blocks high without knocking them over! (+4 Smarts, +3 Happiness)',
          tone: 'good',
          stats: { smarts: 4, happiness: 3 },
          toddlerSkillDelta: { talking: 8, walking: 8 },
        }),
      },
      {
        id: 'knock_down',
        label: 'Knock tower down 💥',
        apply: () => ({
          logText: 'CRASH! You knocked the blocks flying and belly-laughed! (+5 Happiness)',
          tone: 'good',
          stats: { happiness: 5 },
        }),
      },
      {
        id: 'chew_block',
        label: 'Chew on soft block 😬',
        apply: () => ({
          logText: 'Teething relief! Mama gently swapped the block for a clean teether (+1 Health)',
          tone: 'normal',
          stats: { health: 1 },
        }),
      },
    ],
  },
];

/* ============================================================================
   PRIMARY SCHOOL GRADE 1–7 SCENARIOS (Classroom, Teacher, Exact Grade Problems)
   ============================================================================ */
export const PRIMARY_GRADE_SCENARIOS: GrowingUpScenario[] = [
  // GRADE 1
  {
    id: 'g1_read_write',
    stage: 'primary',
    grade: 1,
    usesTeacher: true,
    title: 'Grade 1: Learn to Read & Write',
    emoji: '📖',
    description: 'Mrs. Khumalo writes big alphabet letters on the chalkboard for your first reading & writing lesson.',
    choices: [
      {
        id: 'read_carefully',
        label: 'Sound out words & trace neatly ✏️',
        apply: () => ({
          logText: 'You read "cat" and "dog" out loud! Mrs. Khumalo stuck a shiny gold star in your book!',
          tone: 'good',
          stats: { smarts: 6, happiness: 4 },
          studyDelta: 8,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'doodle_book',
        label: 'Draw aeroplanes in your workbook ✈️',
        apply: () => ({
          logText: 'Mrs. Khumalo tapped your desk gently: "Focus first, draw later!"',
          tone: 'normal',
          stats: { happiness: 3, smarts: -2 },
          studyDelta: -3,
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Stressed',
        }),
      },
      {
        id: 'ask_help',
        label: 'Ask Mrs. Khumalo for help 🙋',
        apply: () => ({
          logText: 'Mrs. Khumalo smiled kindly and guided your pencil hand until your writing looked crisp!',
          tone: 'good',
          stats: { smarts: 5, happiness: 3 },
          studyDelta: 6,
          teacherMood: 'Happy',
        }),
      },
    ],
  },
  {
    id: 'g1_first_friend_story',
    stage: 'primary',
    grade: 1,
    usesTeacher: true,
    title: 'Grade 1: Story Circle & First Friend',
    emoji: '🤝',
    description: 'Mrs. Khumalo reads a story on the mat while a shy classmate sits next to you.',
    choices: [
      {
        id: 'make_friend',
        label: 'Listen & make your first friend 😊',
        apply: () => ({
          logText: 'You shared your juice box after story time and made your very first Grade 1 friend!',
          tone: 'good',
          stats: { happiness: 7, smarts: 3 },
          studyDelta: 4,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'interrupt_story',
        label: 'Make loud dinosaur noises 🦖',
        apply: () => ({
          logText: 'Mrs. Khumalo gave you the strict eye and sat you next to her desk for interrupting!',
          tone: 'bad',
          stats: { happiness: -4, smarts: -2 },
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },

  // GRADE 2
  {
    id: 'g2_times_tables',
    stage: 'primary',
    grade: 2,
    usesTeacher: true,
    title: 'Grade 2: Times Tables & Mr. Smith',
    emoji: '✖️',
    description: 'Mr. Smith yawns at the whiteboard: "Alright class, recite your 2x and 5x times tables!"',
    choices: [
      {
        id: 'memorise_tables',
        label: 'Chant & master the times tables 🧮',
        apply: () => ({
          logText: 'You nailed 5 x 7 = 35 in front of everyone! Even Mr. Smith sat up impressed!',
          tone: 'good',
          stats: { smarts: 6, happiness: 4 },
          studyDelta: 8,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'joke_smith',
        label: 'Crack a funny joke with Mr. Smith 😂',
        apply: () => ({
          logText: 'Mr. Smith burst out laughing and forgot to check the rest of the homework!',
          tone: 'normal',
          stats: { happiness: 7, smarts: -2 },
          studyDelta: -2,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'paper_plane',
        label: 'Throw a paper plane while he naps 🛩️',
        apply: () => ({
          logText: 'The paper plane hit Mr. Smith’s coffee mug! He stopped laughing immediately!',
          tone: 'bad',
          stats: { happiness: -5, smarts: -3 },
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },
  {
    id: 'g2_lunch_lost',
    stage: 'primary',
    grade: 2,
    title: 'Grade 2: Stolen Lunch & Lost Hallway',
    emoji: '🥪',
    description: 'Someone stole your peanut butter sandwich at break AND you got lost near the Grade 7 block!',
    choices: [
      {
        id: 'ask_prefect',
        label: 'Report theft & ask prefect for directions 🧭',
        apply: () => ({
          logText: 'A kind Grade 7 prefect walked you back to Room 2B and got your lunch replaced!',
          tone: 'good',
          stats: { smarts: 4, happiness: 3 },
          studyDelta: 3,
        }),
      },
      {
        id: 'cry_corridor',
        label: 'Sit by the stairs & cry 😭',
        apply: () => ({
          logText: 'Mr. Smith eventually found you hungry and tearful by the tuckshop (-6 Happiness)',
          tone: 'bad',
          stats: { happiness: -6, health: -2 },
        }),
      },
    ],
  },

  // GRADE 3
  {
    id: 'g3_first_test_crush',
    stage: 'primary',
    grade: 3,
    usesTeacher: true,
    title: 'Grade 3: First Big Test & First Crush',
    emoji: '📝',
    description: 'Today is your first proper Grade 3 test—and your crush smiled at you right before Ms. Ndlovu handed out papers!',
    choices: [
      {
        id: 'focus_test',
        label: 'Focus & ace your first test 📚',
        apply: () => ({
          logText: 'You stayed laser-focused and scored 85% on your first big test, then smiled back!',
          tone: 'good',
          stats: { smarts: 7, happiness: 6 },
          studyDelta: 9,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'pass_crush_note',
        label: 'Pass a cute note during the test 💌',
        apply: () => ({
          logText: 'Ms. Ndlovu intercepted the heart note and read "I like u" silently—awkward!!',
          tone: 'bad',
          stats: { happiness: -4, smarts: -3 },
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },
  {
    id: 'g3_first_bully',
    stage: 'primary',
    grade: 3,
    title: 'Grade 3: First School Bully',
    emoji: '😠',
    description: 'A bigger Grade 3 kid blocked the water fountain and demanded your tuckshop coins.',
    choices: [
      {
        id: 'stand_tall',
        label: 'Stand tall & tell them NO ✋',
        apply: () => ({
          logText: 'You stood your ground firmly and nearby kids backed you up—the bully walked off!',
          tone: 'good',
          stats: { happiness: 6, health: 2 },
        }),
      },
      {
        id: 'tell_ndlovu',
        label: 'Tell Ms. Ndlovu immediately 👩‍🏫',
        apply: () => ({
          logText: 'Ms. Ndlovu marched out and banned the bully from soccer for a whole week!',
          tone: 'good',
          stats: { smarts: 3, happiness: 4 },
        }),
      },
    ],
  },

  // GRADE 4
  {
    id: 'g4_fail_cheat_soccer',
    stage: 'primary',
    grade: 4,
    usesTeacher: true,
    title: 'Grade 4: Failed Test vs Cheating',
    emoji: '📉',
    description: 'You bombed a surprise Maths quiz (34%) and Mr. van der Merwe threatens to tell your parents before the re-test!',
    choices: [
      {
        id: 'honest_study',
        label: 'Accept the fail & study hard for re-test 📚',
        apply: () => ({
          logText: 'Mr. van der Merwe respected your honesty and tutored you—you bounced back on the re-test!',
          tone: 'good',
          stats: { smarts: 7, happiness: 2 },
          studyDelta: 8,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'cheat_paper',
        label: 'Hide answers on your ruler & cheat 👀',
        apply: () =>
          Math.random() < 0.55
            ? {
                logText: 'BUSTED! Mr. van der Merwe spotted the ruler notes and tore your paper up!',
                tone: 'bad',
                stats: { smarts: -6, happiness: -10 },
                studyDelta: -10,
                naughtyDelta: 2,
                rememberNaughty: true,
                teacherMood: 'Angry',
              }
            : {
                logText: 'You barely got away with peeking, though you didn’t learn the Maths (-2 Smarts)',
                tone: 'normal',
                stats: { smarts: -2, happiness: 3 },
                studyDelta: 2,
              },
      },
    ],
  },
  {
    id: 'g4_soccer_team',
    stage: 'primary',
    grade: 4,
    title: 'Grade 4: Chosen for Soccer Team!',
    emoji: '⚽',
    description: 'The PE coach picked you for the primary school U10 soccer squad!',
    choices: [
      {
        id: 'train_team',
        label: 'Train hard & score for the team ⚽',
        apply: () => ({
          logText: 'Goal!! You scored a screamer in the inter-schools match and boosted fitness!',
          tone: 'milestone',
          stats: { health: 6, happiness: 8, looks: 2 },
          footballDelta: 12,
        }),
      },
      {
        id: 'skip_practice',
        label: 'Skip practice for video games 🎮',
        apply: () => ({
          logText: 'Coach dropped you to the bench for skipping training (-4 Happiness)',
          tone: 'bad',
          stats: { happiness: -4 },
        }),
      },
    ],
  },

  // GRADE 5
  {
    id: 'g5_big_exam',
    stage: 'primary',
    grade: 5,
    usesTeacher: true,
    title: 'Grade 5: Big Exam & Detention Risk',
    emoji: '📚',
    description: 'Big Grade 5 mid-year exams start Monday, and your noisy row got threatened with afternoon detention!',
    choices: [
      {
        id: 'prepare_exam',
        label: 'Study quietly & ignore row troublemakers 📖',
        apply: () => ({
          logText: 'Mrs. Naidoo spared you from detention and praised your Grade 5 exam results!',
          tone: 'good',
          stats: { smarts: 7, happiness: 5 },
          studyDelta: 10,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'join_chaos',
        label: 'Join the paper-plane chaos 😈',
        apply: () => ({
          logText: 'Detention!! Mrs. Naidoo kept you cleaning blackboards until 4pm and remembers this!',
          tone: 'bad',
          stats: { smarts: -5, happiness: -7 },
          studyDelta: -6,
          naughtyDelta: 2,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },
  {
    id: 'g5_friend_moves',
    stage: 'primary',
    grade: 5,
    title: 'Grade 5: Best Friend Moves Away',
    emoji: '📦',
    description: 'Your closest Grade 5 friend tells you their family is moving to Cape Town next term.',
    choices: [
      {
        id: 'swap_numbers',
        label: 'Write a goodbye card & swap numbers ❤️',
        apply: () => ({
          logText: 'Bittersweet hug by the school gate—you promised to stay friends forever (-2 Happiness, +3 Smarts)',
          tone: 'normal',
          stats: { happiness: -2, smarts: 3 },
        }),
      },
      {
        id: 'shut_down',
        label: 'Storm off upset & skip break 😢',
        apply: () => ({
          logText: 'You felt lonely all week watching them pack their locker (-7 Happiness)',
          tone: 'bad',
          stats: { happiness: -7 },
        }),
      },
    ],
  },

  // GRADE 6
  {
    id: 'g6_puberty_lead',
    stage: 'primary',
    grade: 6,
    usesTeacher: true,
    title: 'Grade 6: Puberty & Leading Class',
    emoji: '🌟',
    description: 'Puberty hit suddenly with awkward growth spurts—and Mr. Mokoena just asked you to lead the Grade 6 class!',
    choices: [
      {
        id: 'lead_confidently',
        label: 'Step up as Class Leader confidently 👑',
        apply: () => ({
          logText: 'You owned the moment, organised the Grade 6 assembly, and gained huge respect!',
          tone: 'milestone',
          stats: { smarts: 6, happiness: 7, looks: 3 },
          studyDelta: 8,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'hide_awkward',
        label: 'Hide at the back embarrassed 😳',
        apply: () => ({
          logText: 'Mr. Mokoena gently encouraged you, though you felt awkward all week (-3 Happiness)',
          tone: 'normal',
          stats: { happiness: -3, smarts: 2 },
        }),
      },
    ],
  },
  {
    id: 'g6_friend_fight',
    stage: 'primary',
    grade: 6,
    title: 'Grade 6: Fight With Best Friend',
    emoji: '💢',
    description: 'You and your best friend had a heated argument over a soccer match at break!',
    choices: [
      {
        id: 'make_peace',
        label: 'Cool down & shake hands 🤝',
        apply: () => ({
          logText: 'True friendship! You talked it out at the tuckshop and stayed tight (+5 Happiness)',
          tone: 'good',
          stats: { happiness: 5, smarts: 3 },
        }),
      },
      {
        id: 'shove_them',
        label: 'Shove them & stay mad 👊',
        apply: () => ({
          logText: 'Mr. Mokoena broke up the scuffle and put a black mark on your Grade 6 conduct!',
          tone: 'bad',
          stats: { happiness: -7, health: -3 },
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },

  // GRADE 7
  {
    id: 'g7_final_exam',
    stage: 'primary',
    grade: 7,
    usesTeacher: true,
    title: 'Grade 7: Final Primary Exam!',
    emoji: '📝',
    description: 'Mrs. Botha reminds everyone: "Your Grade 7 marks decide which High Schools accept you!"',
    choices: [
      {
        id: 'grind_80',
        label: 'Grind hard for 80%+ High School entry 📚',
        apply: () => ({
          logText: 'You smashed past papers late at night—Mrs. Botha nodded proudly at your Grade 7 exam work!',
          tone: 'good',
          stats: { smarts: 9, happiness: -2 },
          studyDelta: 12,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'steady_revision',
        label: 'Do balanced revision & sleep early 😌',
        apply: () => ({
          logText: 'Steady, calm, and confident across Maths, English, and Life Skills!',
          tone: 'good',
          stats: { smarts: 5, happiness: 3, health: 2 },
          studyDelta: 6,
        }),
      },
      {
        id: 'chill_games',
        label: 'Ignore books & play games instead 🎮',
        apply: () => ({
          logText: 'Mrs. Botha frowned at your half-empty Grade 7 script! (-5 Smarts)',
          tone: 'bad',
          stats: { smarts: -5, happiness: 4 },
          studyDelta: -8,
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },
  {
    id: 'g7_farewell_party',
    stage: 'primary',
    grade: 7,
    title: 'Grade 7: Farewell Party',
    emoji: '🎉',
    description: 'The school hall is decorated for your Grade 7 Farewell before High School!',
    choices: [
      {
        id: 'dance_celebrate',
        label: 'Dance & sign everyone’s shirts ✍️',
        apply: () => ({
          logText: 'Unforgettable Grade 7 Farewell! You signed shirts and danced to Amapiano with your whole class!',
          tone: 'milestone',
          stats: { happiness: 10, looks: 2 },
        }),
      },
      {
        id: 'speech',
        label: 'Give a heartfelt thank-you speech 🎤',
        apply: () => ({
          logText: 'Parents and teachers clapped loudly for your speech! (+5 Smarts, +7 Happiness)',
          tone: 'good',
          stats: { smarts: 5, happiness: 7 },
          studyDelta: 4,
        }),
      },
    ],
  },
];

/* ============================================================================
   HIGH SCHOOL LIFESTYLE SCENARIOS (Grades 8–12 tailored by Chosen School)
   ============================================================================ */
export const HIGH_SCHOOL_SCENARIOS: GrowingUpScenario[] = [
  {
    id: 'hs_pretoria_academics',
    stage: 'highschool',
    highSchoolId: 'pretoria_high',
    usesTeacher: true,
    title: 'Pretoria High: Academic Honours Challenge',
    emoji: '🏛️',
    description: 'Your strict Pretoria High teacher expects 80%+ on the term Olympiad and uniform checks at assembly!',
    choices: [
      {
        id: 'crush_olympiad',
        label: 'Compete in Maths & Science Olympiad 🏆',
        apply: () => ({
          logText: 'Top 3 in Gauteng! Your Pretoria High teachers praised your sharp discipline (+8 Smarts)',
          tone: 'milestone',
          stats: { smarts: 8, happiness: 5 },
          studyDelta: 10,
          teacherMood: 'Happy',
        }),
      },
      {
        id: 'blazer_detention',
        label: 'Skip tie & argue uniform rules 👔',
        apply: () => ({
          logText: 'Friday afternoon detention! Pretoria High staff take blazers very seriously!',
          tone: 'bad',
          stats: { happiness: -5, smarts: -2 },
          naughtyDelta: 1,
          rememberNaughty: true,
          teacherMood: 'Angry',
        }),
      },
    ],
  },
  {
    id: 'hs_soweto_soccer_drama',
    stage: 'highschool',
    highSchoolId: 'soweto_high',
    title: 'Soweto High: Derby Soccer & Township Drama',
    emoji: '⚽',
    description: 'Soweto High’s famous soccer team faces your biggest township rivals while gossip spreads in the courtyard!',
    choices: [
      {
        id: 'play_derby',
        label: 'Play First Team Soccer Derby ⚽',
        apply: () => ({
          logText: 'Crowd went wild!! You assisted the winning goal for Soweto High! (+Football Skill, +8 Happiness)',
          tone: 'milestone',
          stats: { health: 6, happiness: 8, looks: 2 },
          footballDelta: 15,
        }),
      },
      {
        id: 'ignore_drama_study',
        label: 'Stay out of courtyard drama & revise 📚',
        apply: () => ({
          logText: 'Smart choice! You avoided the suspension drama and kept your Matric track clean (+6 Smarts)',
          tone: 'good',
          stats: { smarts: 6, happiness: 2 },
          studyDelta: 7,
        }),
      },
    ],
  },
  {
    id: 'hs_sandton_party',
    stage: 'highschool',
    highSchoolId: 'sandton_private',
    title: 'Sandton Private: Rooftop Party & Status Pressure',
    emoji: '💎',
    description: 'Rich classmates invite you to a wild Sandton mansion party right before term exams.',
    choices: [
      {
        id: 'attend_party',
        label: 'Flex at the Sandton party (-R300 Uber/fit) 🍾',
        apply: ({ money }) =>
          money >= 300
            ? {
                logText: 'You arrived fresh in Sandton and networked with future CEOs (+9 Happiness, +3 Looks, -R300)',
                tone: 'good',
                stats: { happiness: 9, looks: 3, smarts: -2 },
                moneyDelta: -300,
              }
            : {
                logText: 'You arrived on foot and felt the rich-kid peer pressure hard (-5 Happiness)',
                tone: 'bad',
                stats: { happiness: -5 },
              },
      },
      {
        id: 'stay_study',
        label: 'Skip party & grind past papers 📚',
        apply: () => ({
          logText: 'While everyone recovered on Sunday, you mastered Calculus (+7 Smarts)',
          tone: 'good',
          stats: { smarts: 7, happiness: 1 },
          studyDelta: 9,
        }),
      },
    ],
  },
  {
    id: 'hs_centurion_balanced',
    stage: 'highschool',
    highSchoolId: 'centurion_high',
    title: 'Centurion High: Mall Hangout vs Study Club',
    emoji: '🏫',
    description: 'After the afternoon bell, your Centurion crew is heading to Centurion Mall while study club meets in Room 10.',
    choices: [
      {
        id: 'study_club',
        label: 'Hit the afternoon study club 📚',
        apply: () => ({
          logText: 'Balanced win! You finished all your weekly notes before heading home (+6 Smarts)',
          tone: 'good',
          stats: { smarts: 6, happiness: 3 },
          studyDelta: 7,
        }),
      },
      {
        id: 'mall_hangout',
        label: 'Chill at Centurion Mall with friends 🍟',
        apply: () => ({
          logText: 'Lekker afternoon sharing chips and laughing by the lake (+7 Happiness)',
          tone: 'good',
          stats: { happiness: 7 },
        }),
      },
    ],
  },
  {
    id: 'hs_technical_workshop',
    stage: 'highschool',
    highSchoolId: 'technical_high',
    usesTeacher: true,
    title: 'Technical High: Practical Workshop Exam',
    emoji: '🔧',
    description: 'Bra Piet fires up the workshop bays: pick today’s hands-on practical module!',
    choices: [
      {
        id: 'plumbing_lab',
        label: 'Master Copper Pipe Plumbing 🚿',
        apply: () => ({
          logText: 'Zero leaks under pressure! Bra Piet gave you top marks in Plumbing (+5 Smarts, +Plumbing Skill)',
          tone: 'good',
          stats: { smarts: 5, happiness: 4 },
          studyDelta: 6,
          tradeDelta: { plumbing: 25 },
        }),
      },
      {
        id: 'electrician_lab',
        label: 'Wire DB Boards (Electrician) ⚡',
        apply: () => ({
          logText: 'Clean circuit wiring! You passed the safety inspection (+6 Smarts, +Electrician Skill)',
          tone: 'good',
          stats: { smarts: 6, happiness: 4 },
          studyDelta: 7,
          tradeDelta: { electrician: 25 },
        }),
      },
      {
        id: 'mechanic_lab',
        label: 'Rebuild Polo Engine (Mechanic) 🚗',
        apply: () => ({
          logText: 'Engine purred on first turn! Real workshop skill gained (+5 Smarts, +Mechanic Skill)',
          tone: 'good',
          stats: { smarts: 5, happiness: 6 },
          studyDelta: 6,
          tradeDelta: { mechanic: 25 },
        }),
      },
    ],
  },
];

export const ALL_GROWING_UP_SCENARIOS: GrowingUpScenario[] = [
  ...TODDLER_STAGE_SCENARIOS,
  ...PRIMARY_GRADE_SCENARIOS,
  ...HIGH_SCHOOL_SCENARIOS,
];

export function findGrowingUpScenarioById(id: string): GrowingUpScenario | undefined {
  return ALL_GROWING_UP_SCENARIOS.find((s) => s.id === id);
}

export function pickGrowingUpScenario(opts: {
  age: number;
  months: number;
  schoolProgress?: SchoolProgressState;
  seenIds: string[];
  lastEventId?: string;
}): GrowingUpScenario | null {
  if (opts.age < 5) {
    const nonRepeat = TODDLER_STAGE_SCENARIOS.filter((s) => s.id !== opts.lastEventId);
    let unseen = nonRepeat.filter((s) => !opts.seenIds.includes(s.id));
    if (unseen.length === 0) unseen = nonRepeat;
    if (unseen.length === 0) return null;
    return unseen[Math.floor(Math.random() * unseen.length)];
  }

  const grade = opts.schoolProgress?.currentGrade ?? (opts.age <= 5 ? 0 : Math.min(12, opts.age - 5));
  if (grade >= 1 && grade <= 7) {
    const gradePool = PRIMARY_GRADE_SCENARIOS.filter(
      (s) => s.grade === grade && s.id !== opts.lastEventId
    );
    const unseenGrade = gradePool.filter((s) => !opts.seenIds.includes(s.id));
    const pool = unseenGrade.length > 0 ? unseenGrade : gradePool;
    if (pool.length > 0) {
      return pool[Math.floor(Math.random() * pool.length)];
    }
  }

  if (grade >= 8 && grade <= 12) {
    const hsId = opts.schoolProgress?.chosenHighSchoolId;
    const hsPool = HIGH_SCHOOL_SCENARIOS.filter(
      (s) => (!s.highSchoolId || s.highSchoolId === hsId) && s.id !== opts.lastEventId
    );
    const unseenHs = hsPool.filter((s) => !opts.seenIds.includes(s.id));
    const pool = unseenHs.length > 0 ? unseenHs : hsPool;
    if (pool.length > 0) {
      return pool[Math.floor(Math.random() * pool.length)];
    }
  }

  return null;
}
