/**
 * MZALIFE — Level Unlock (Age Gate 1) + Study to Qualify (Qualification Gate 2) System
 * 100% offline, deterministic/RNG local progression engine.
 * Reads player age from the single source of truth: sim.age.
 */

export type QualificationFieldId =
  | 'Learners'
  | 'MatricRewrite'
  | 'Finance'
  | 'Business'
  | 'Electrician'
  | 'Plumbing'
  | 'IT'
  | 'Culinary'
  | 'Mechanic'
  | 'Medicine'
  | 'Nursing'
  | 'Teaching'
  | 'Law'
  | 'Engineering'
  | 'Accounting'
  | 'Policing'
  | 'Executive';

export interface QualificationFieldDef {
  id: QualificationFieldId;
  label: string;
  shortLabel: string;
  unlockAge: number;
  kind: 'feature' | 'skilled' | 'professional' | 'elite';
  requiresExperienceYears?: number;
  exampleRole: string;
}

export const QUALIFICATION_FIELDS: Record<QualificationFieldId, QualificationFieldDef> = {
  Learners: {
    id: 'Learners',
    label: "Learner's & Driver's Licence",
    shortLabel: "Learner's",
    unlockAge: 16,
    kind: 'feature',
    exampleRole: 'Drive & Buy Car',
  },
  MatricRewrite: {
    id: 'MatricRewrite',
    label: 'Matric Rewrite Certificate',
    shortLabel: 'Matric Rewrite',
    unlockAge: 18,
    kind: 'feature',
    exampleRole: 'University Entry',
  },
  Finance: {
    id: 'Finance',
    label: 'Finance Basics Course',
    shortLabel: 'Finance Basics',
    unlockAge: 18,
    kind: 'feature',
    exampleRole: 'Investing & Stocks',
  },
  Business: {
    id: 'Business',
    label: 'Small Business Course',
    shortLabel: 'Business Course',
    unlockAge: 21,
    kind: 'feature',
    exampleRole: 'Start Business',
  },
  Electrician: {
    id: 'Electrician',
    label: 'Electrician Trade Course',
    shortLabel: 'Electrician',
    unlockAge: 21,
    kind: 'skilled',
    exampleRole: 'Electrician',
  },
  Plumbing: {
    id: 'Plumbing',
    label: 'Plumbing Trade Course',
    shortLabel: 'Plumbing',
    unlockAge: 21,
    kind: 'skilled',
    exampleRole: 'Plumber',
  },
  IT: {
    id: 'IT',
    label: 'IT Support Certificate',
    shortLabel: 'IT Support',
    unlockAge: 21,
    kind: 'skilled',
    exampleRole: 'IT Technician',
  },
  Culinary: {
    id: 'Culinary',
    label: 'Culinary Arts Course',
    shortLabel: 'Culinary',
    unlockAge: 21,
    kind: 'skilled',
    exampleRole: 'Chef',
  },
  Mechanic: {
    id: 'Mechanic',
    label: 'Motor Mechanic Trade Course',
    shortLabel: 'Mechanic',
    unlockAge: 21,
    kind: 'skilled',
    exampleRole: 'Mechanic',
  },
  Medicine: {
    id: 'Medicine',
    label: 'Medicine Degree',
    shortLabel: 'Medicine',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Doctor',
  },
  Nursing: {
    id: 'Nursing',
    label: 'Nursing Degree',
    shortLabel: 'Nursing',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Nurse',
  },
  Teaching: {
    id: 'Teaching',
    label: 'Teaching Degree',
    shortLabel: 'Teaching',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Teacher',
  },
  Law: {
    id: 'Law',
    label: 'Law Degree',
    shortLabel: 'Law',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Lawyer',
  },
  Engineering: {
    id: 'Engineering',
    label: 'Engineering Degree',
    shortLabel: 'Engineering',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Engineer',
  },
  Accounting: {
    id: 'Accounting',
    label: 'Accounting Degree',
    shortLabel: 'Accounting',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Accountant',
  },
  Policing: {
    id: 'Policing',
    label: 'Police & Security Diploma',
    shortLabel: 'Policing',
    unlockAge: 25,
    kind: 'professional',
    exampleRole: 'Police Officer',
  },
  Executive: {
    id: 'Executive',
    label: 'Executive Leadership Study',
    shortLabel: 'Executive',
    unlockAge: 30,
    kind: 'elite',
    requiresExperienceYears: 5,
    exampleRole: 'CEO / Senior Manager',
  },
};

export interface AgeLevelUnlockDef {
  age: number;
  title: string;
  unlocks: string[];
}

export const AGE_LEVEL_UNLOCKS: AgeLevelUnlockDef[] = [
  { age: 6, title: 'Primary School', unlocks: ['Primary School', 'Study Harder', 'Make Friends'] },
  { age: 13, title: 'High School', unlocks: ['High School', 'Sports & Cliques', 'Gym'] },
  { age: 16, title: 'Teen Independence', unlocks: ['Part-Time Jobs', 'Dating', "Learner's Licence Study"] },
  { age: 18, title: 'Adulthood', unlocks: ['University & Full-Time Jobs', "Driver's Licence", 'Investing & Clubbing'] },
  { age: 21, title: 'Skilled Careers', unlocks: ['Skilled Trade Jobs', 'Buy Car (Finance)', 'Start Small Business'] },
  { age: 25, title: 'Professional Tier', unlocks: ['Professional Jobs (Doctor/Lawyer/Engineer)', 'Buy House (Bond)', 'Invest'] },
  { age: 30, title: 'Senior & Elite Tier', unlocks: ['Elite Jobs (Surgeon/Judge/CEO)', 'Luxury Assets', 'Second Business'] },
  { age: 40, title: 'Executive & Legacy', unlocks: ['Executive Features', 'Mentor', 'Retire Early Option'] },
  { age: 60, title: 'Retirement', unlocks: ['Retirement Unlock', 'Pension Access'] },
];

export const MAX_STUDY_SESSIONS_PER_PERIOD = 2;

export function getLevelUnlockForAge(ageYears: number): AgeLevelUnlockDef | null {
  return AGE_LEVEL_UNLOCKS.find((l) => l.age === ageYears) ?? null;
}

export function getLevelUnlocksCrossed(prevAge: number, nextAge: number): AgeLevelUnlockDef[] {
  if (nextAge <= prevAge) return [];
  return AGE_LEVEL_UNLOCKS.filter((l) => l.age > prevAge && l.age <= nextAge);
}

export interface JobQualificationRequirement {
  minAge: number;
  field: QualificationFieldId | null;
  requiresExperienceYears?: number;
  tierLabel: 'Entry' | 'Part-Time' | 'Skilled' | 'Professional' | 'Elite';
}

export function getJobQualificationRequirement(job: {
  id: string;
  title: string;
  sector?: string;
  minAge?: number;
  requiredMatric?: string;
  requiredCourseId?: string;
  requiredQualIds?: string[];
}): JobQualificationRequirement {
  const id = (job.id || '').toLowerCase();
  const title = (job.title || '').toLowerCase();
  const sector = (job.sector || '').toLowerCase();

  // Part-Time / Teen & Youth
  if (sector === 'teen & youth' || /car wash|part-time|paper|tutor/.test(title)) {
    return { minAge: Math.max(16, job.minAge ?? 16), field: null, tierLabel: 'Part-Time' };
  }

  // Street hustler special
  if (id === 'street_hustler_boss') {
    return { minAge: 16, field: null, tierLabel: 'Entry' };
  }

  // Elite Jobs (Age 30 + 5 yrs experience + Advanced Study)
  if (/\bsurgeon\b|\bjudge\b|\bceo\b|chief executive|\bprofessor\b|senior manager|president|chancellor|director/.test(title)) {
    let field: QualificationFieldId = 'Executive';
    if (/surgeon/.test(title)) field = 'Medicine';
    else if (/judge/.test(title)) field = 'Law';
    else if (/professor/.test(title)) field = 'Teaching';
    return { minAge: 30, field, requiresExperienceYears: 5, tierLabel: 'Elite' };
  }

  // Professional Jobs (Age 25 + Degree)
  if (/\bdoctor\b|physician|medical|dentist|pharmacist|specialist|psychiatrist/.test(title)) {
    return { minAge: 25, field: 'Medicine', tierLabel: 'Professional' };
  }
  if (/\bnurse\b|paramedic|midwife/.test(title)) {
    return { minAge: 25, field: 'Nursing', tierLabel: 'Professional' };
  }
  if (/\blawyer\b|attorney|advocate|magistrate|prosecutor/.test(title)) {
    return { minAge: 25, field: 'Law', tierLabel: 'Professional' };
  }
  if (/\bengineer\b|architect/.test(title)) {
    return { minAge: 25, field: 'Engineering', tierLabel: 'Professional' };
  }
  if (/\bteacher\b|lecturer|educator|principal/.test(title)) {
    return { minAge: 25, field: 'Teaching', tierLabel: 'Professional' };
  }
  if (/\baccountant\b|auditor|chartered|financial analyst|banker|actuar/.test(title)) {
    return { minAge: 25, field: 'Accounting', tierLabel: 'Professional' };
  }
  if (/\bpolice\b|detective|saps|sandf|soldier|military|lieutenant|captain/.test(title)) {
    return { minAge: 25, field: 'Policing', tierLabel: 'Professional' };
  }

  // Skilled Jobs (Age 21 + Trade/Field Course)
  if (/electrician/.test(title)) {
    return { minAge: 21, field: 'Electrician', tierLabel: 'Skilled' };
  }
  if (/plumber|plumbing/.test(title)) {
    return { minAge: 21, field: 'Plumbing', tierLabel: 'Skilled' };
  }
  if (/mechanic|auto tech|diesel/.test(title)) {
    return { minAge: 21, field: 'Mechanic', tierLabel: 'Skilled' };
  }
  if (/\bchef\b|baker|culinary|head cook/.test(title)) {
    return { minAge: 21, field: 'Culinary', tierLabel: 'Skilled' };
  }
  if (/it support|developer|software|programmer|network|cyber|data|systems|technician/.test(title)) {
    return { minAge: 21, field: 'IT', tierLabel: 'Skilled' };
  }

  // Any other job with required degree or required course
  if (job.requiredQualIds && job.requiredQualIds.length > 0) {
    return { minAge: Math.max(25, job.minAge ?? 18), field: 'Executive', tierLabel: 'Professional' };
  }
  if (job.requiredCourseId) {
    return { minAge: Math.max(21, job.minAge ?? 18), field: 'Business', tierLabel: 'Skilled' };
  }

  // Entry Jobs (Age 18 or Matric — no study %)
  return { minAge: Math.max(18, job.minAge ?? 18), field: null, tierLabel: 'Entry' };
}

export interface FeatureGateStatus {
  state: 'locked_age' | 'needs_study' | 'ready_exam' | 'qualified' | 'active';
  unlockAge: number;
  requiredField: QualificationFieldId | null;
  progressPct: number;
  statusText: string;
  reasonText: string;
  experienceYearsShort?: number;
}

export interface ProgressionSimLike {
  age: number;
  stats: { smarts: number; happiness: number };
  qualifiedFields?: string[];
  studyProgressByField?: Record<string, number>;
  studySessionsUsedThisPeriod?: number;
  job?: { id: string; title: string; sector?: string; minAge?: number } | null;
  jobMonthsWorked?: number;
  universityDegree?: string | null;
  completedQualifications?: string[];
  matricTier?: string;
}

export function isFieldQualified(sim: ProgressionSimLike, field: QualificationFieldId): boolean {
  const qualified = new Set(sim.qualifiedFields ?? []);
  if (qualified.has(field)) return true;

  // Map already-earned legacy university degrees / matric passes honestly
  const deg = (sim.universityDegree ?? '').toLowerCase();
  if (field === 'Medicine' && /mbchb|medicine|medical/.test(deg)) return true;
  if (field === 'Nursing' && /bnurs|nursing/.test(deg)) return true;
  if (field === 'Law' && /llb|law/.test(deg)) return true;
  if (field === 'Teaching' && /bed|teaching|education/.test(deg)) return true;
  if (field === 'Engineering' && /beng|engineering|barch/.test(deg)) return true;
  if (field === 'Accounting' && /bcom|accounting|finance/.test(deg)) return true;
  if (field === 'IT' && /computer science|bsc it|\bit\b/.test(deg)) return true;
  if (field === 'Business' && /bcom|business|mba/.test(deg)) return true;
  if (field === 'MatricRewrite' && (sim.matricTier === 'BACHELOR' || sim.matricTier === 'DIPLOMA')) return true;

  return false;
}

export function getFieldProgress(sim: ProgressionSimLike, field: QualificationFieldId): number {
  if (isFieldQualified(sim, field)) return 100;
  const raw = sim.studyProgressByField?.[field] ?? 0;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export function checkFeatureGate(
  sim: ProgressionSimLike,
  opts: {
    unlockAge: number;
    field: QualificationFieldId | null;
    requiresExperienceYears?: number;
    isCurrent?: boolean;
    activeLabel?: string;
    readyLabel?: string;
  }
): FeatureGateStatus {
  if (opts.isCurrent) {
    return {
      state: 'active',
      unlockAge: opts.unlockAge,
      requiredField: opts.field,
      progressPct: 100,
      statusText: opts.activeLabel ?? '⭐ Current Job',
      reasonText: 'Already active.',
    };
  }

  // Gate 1: Age Unlock
  if (sim.age < opts.unlockAge) {
    return {
      state: 'locked_age',
      unlockAge: opts.unlockAge,
      requiredField: opts.field,
      progressPct: 0,
      statusText: `🔒 Locked - Age ${opts.unlockAge}`,
      reasonText: `🔒 Unlocks at Age ${opts.unlockAge}. You are Age ${sim.age}.`,
    };
  }

  // Gate 2: Qualification & Experience
  if (opts.field) {
    const def = QUALIFICATION_FIELDS[opts.field];
    const expYears = Math.floor((sim.jobMonthsWorked ?? 0) / 12);
    const neededExp = opts.requiresExperienceYears ?? 0;
    const expShort = Math.max(0, neededExp - expYears);

    if (!isFieldQualified(sim, opts.field)) {
      const progressPct = getFieldProgress(sim, opts.field);
      if (progressPct >= 100) {
        return {
          state: 'ready_exam',
          unlockAge: opts.unlockAge,
          requiredField: opts.field,
          progressPct: 100,
          statusText: `🎓 Ready for Final Exam: ${def.shortLabel}`,
          reasonText: `You completed 100% of ${def.label}. Write your Final Exam to qualify!`,
          experienceYearsShort: expShort > 0 ? expShort : undefined,
        };
      }
      return {
        state: 'needs_study',
        unlockAge: opts.unlockAge,
        requiredField: opts.field,
        progressPct,
        statusText: `📚 Study to Qualify - ${def.shortLabel} ${progressPct}%`,
        reasonText: `Requires: ${def.label}. Your Progress: ${progressPct}%.`,
        experienceYearsShort: expShort > 0 ? expShort : undefined,
      };
    }

    if (expShort > 0) {
      return {
        state: 'needs_study',
        unlockAge: opts.unlockAge,
        requiredField: opts.field,
        progressPct: 100,
        statusText: `🔒 Requires ${neededExp} yrs experience (${expYears}/${neededExp})`,
        reasonText: `Qualified in ${def.shortLabel}, but needs ${neededExp}+ years work experience (you have ${expYears} yrs).`,
        experienceYearsShort: expShort,
      };
    }
  }

  return {
    state: 'qualified',
    unlockAge: opts.unlockAge,
    requiredField: opts.field,
    progressPct: 100,
    statusText: opts.readyLabel ?? '✅ Qualified - Apply',
    reasonText: 'Qualified and ready.',
  };
}

export function checkJobGate(
  sim: ProgressionSimLike,
  job: {
    id: string;
    title: string;
    sector?: string;
    minAge?: number;
    requiredMatric?: string;
    requiredCourseId?: string;
    requiredQualIds?: string[];
  }
): FeatureGateStatus {
  const req = getJobQualificationRequirement(job);
  const isCurrent = sim.job?.id === job.id;
  return checkFeatureGate(sim, {
    unlockAge: req.minAge,
    field: req.field,
    requiresExperienceYears: req.requiresExperienceYears,
    isCurrent,
    activeLabel: '⭐ Current Job',
    readyLabel: '✅ Qualified - Apply',
  });
}

export function ensureLegacyJobQualifiedOnState(sim: ProgressionSimLike): string[] {
  const set = new Set<string>(sim.qualifiedFields ?? []);
  if (sim.job) {
    const req = getJobQualificationRequirement(sim.job);
    if (req.field) {
      set.add(req.field);
    }
  }
  const deg = (sim.universityDegree ?? '').toLowerCase();
  if (/mbchb|medicine|medical/.test(deg)) set.add('Medicine');
  if (/bnurs|nursing/.test(deg)) set.add('Nursing');
  if (/llb|law/.test(deg)) set.add('Law');
  if (/bed|teaching|education/.test(deg)) set.add('Teaching');
  if (/beng|engineering|barch/.test(deg)) set.add('Engineering');
  if (/bcom|accounting|finance/.test(deg)) set.add('Accounting');
  if (/computer science|bsc it|\bit\b/.test(deg)) set.add('IT');
  if (/bcom|business|mba/.test(deg)) set.add('Business');
  return Array.from(set);
}

export function getExamPassChancePct(smarts: number, progressPct: number): number {
  const safeSmarts = Math.max(0, Math.min(100, smarts || 50));
  const safeProg = Math.max(0, Math.min(100, progressPct || 0));
  if (safeProg < 100) return 0;
  return Math.round(Math.min(96, Math.max(35, 40 + safeSmarts * 0.55)));
}

export function computeStudyStep(opts: {
  field: QualificationFieldId;
  smarts: number;
  currentProgress: number;
  sessionsUsed: number;
  rng?: () => number;
}): {
  ok: boolean;
  tired?: boolean;
  nextProgress: number;
  sessionsUsed: number;
  gainPct: number;
  bonusEventText: string | null;
  logText: string;
  smartsDelta: number;
  happinessDelta: number;
  readyForExam: boolean;
} {
  const def = QUALIFICATION_FIELDS[opts.field];
  if (opts.sessionsUsed >= MAX_STUDY_SESSIONS_PER_PERIOD) {
    return {
      ok: false,
      tired: true,
      nextProgress: opts.currentProgress,
      sessionsUsed: opts.sessionsUsed,
      gainPct: 0,
      bonusEventText: null,
      logText: 'Tired - Grow Age to study again.',
      smartsDelta: 0,
      happinessDelta: 0,
      readyForExam: opts.currentProgress >= 100,
    };
  }

  const rand = opts.rng ?? Math.random;
  // +8% to +18% scaled by Smarts
  const smartsFactor = Math.round((Math.max(0, Math.min(100, opts.smarts)) / 100) * 6);
  const baseGain = 8 + smartsFactor + Math.floor(rand() * 5); // 8..18
  let gainPct = Math.min(18, Math.max(8, baseGain));
  let bonusEventText: string | null = null;

  const evRoll = rand();
  if (evRoll < 0.14) {
    gainPct += 10;
    bonusEventText = `Great lecturer helped explain ${def.shortLabel}! (+10% bonus progress)`;
  } else if (evRoll > 0.88) {
    gainPct = Math.max(2, gainPct - 5);
    bonusEventText = `Load shedding interrupted your ${def.shortLabel} study session (-5% progress).`;
  }

  const nextProgress = Math.min(100, Math.max(0, Math.round(opts.currentProgress + gainPct)));
  const logText = `I studied ${def.shortLabel}. Progress: ${nextProgress}%.${
    bonusEventText ? ` ${bonusEventText}` : ''
  }`;

  return {
    ok: true,
    nextProgress,
    sessionsUsed: opts.sessionsUsed + 1,
    gainPct,
    bonusEventText,
    logText,
    smartsDelta: 1,
    happinessDelta: -2,
    readyForExam: nextProgress >= 100,
  };
}
