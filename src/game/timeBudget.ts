export interface WeeklyTimeAllocation {
  sleepHours: number;
  workHours: number;
  studyHours: number;
  commuteHours: number;
  familyHours: number;
  businessHours: number;
  recreationHours: number;
  personalCareHours: number;
  commuteAndChoresHours: number;
  totalAllocated: number;
  freeHours: number;
  freeDiscretionaryHours: number;
  overloaded: boolean;
  fatigueRisk: 'low' | 'moderate' | 'high' | 'burnout';
  conflictReason: string | null;
}

export type StudyMode = 'none' | 'full_time_university' | 'part_time_evening' | 'short_course';
export type StudyCommitmentMode = StudyMode;
export type WeeklyTimeBudget = WeeklyTimeAllocation;

export interface TimeBudgetCheckInput {
  workHoursPerWeek?: number;
  jobHoursPerWeek?: number;
  age?: number;
  prison?: boolean;
  studyMode: StudyMode;
  studyHoursPerWeek?: number;
  businessHoursPerWeek?: number;
  familyDependentsCount?: number;
  commuteDistanceLevel?: 'close' | 'moderate' | 'far';
  desiredSleepHours?: number;
  desiredRecreationHours?: number;
}

export const WEEKLY_TOTAL_HOURS = 168;
export const MIN_SAFE_SLEEP_HOURS = 42; // 6 hrs/night floor before severe impairment
export const RECOMMENDED_SLEEP_HOURS = 52; // ~7.4 hrs/night

export function checkScheduleCompatibility(
  workHoursPerWeek: number,
  studyMode: StudyMode,
  extraBusinessHours = 0
): { allowed: boolean; reason?: string } {
  if (studyMode === 'full_time_university' && workHoursPerWeek >= 30) {
    return {
      allowed: false,
      reason:
        'Time conflict: Full-time employment (30+ hrs/wk) clashes with full-time university lectures & labs within 168 hrs/week. Choose Part-Time/Distance study or adjust work hours.',
    };
  }
  const studyHours =
    studyMode === 'full_time_university'
      ? 38
      : studyMode === 'part_time_evening'
      ? 14
      : studyMode === 'short_course'
      ? 7
      : 0;
  const essentialOverhead = MIN_SAFE_SLEEP_HOURS + 10; // min sleep + basic personal care
  if (workHoursPerWeek + studyHours + extraBusinessHours + essentialOverhead > WEEKLY_TOTAL_HOURS) {
    return {
      allowed: false,
      reason: `Schedule exceeds 168 hours/week (${workHoursPerWeek + studyHours + extraBusinessHours + essentialOverhead} hrs needed with minimum sleep & care).`,
    };
  }
  return { allowed: true };
}

export function computeWeeklyTimeBudget(input: TimeBudgetCheckInput): WeeklyTimeAllocation {
  const workHours = input.prison
    ? 0
    : Math.max(0, Math.round(input.workHoursPerWeek ?? input.jobHoursPerWeek ?? 0));
  const studyHours =
    input.studyHoursPerWeek !== undefined
      ? Math.max(0, Math.round(input.studyHoursPerWeek))
      : input.studyMode === 'full_time_university'
      ? 38
      : input.studyMode === 'part_time_evening'
      ? 14
      : input.studyMode === 'short_course'
      ? 7
      : 0;

  const commutePerTrip =
    input.commuteDistanceLevel === 'far' ? 12 : input.commuteDistanceLevel === 'moderate' ? 7 : 3;
  const commuteHours =
    !input.prison && (workHours > 0 || input.studyMode === 'full_time_university') ? commutePerTrip : 0;
  const familyHours = input.prison ? 0 : Math.min(28, 6 + (input.familyDependentsCount ?? 0) * 5);
  const businessHours = input.prison ? 0 : Math.max(0, Math.round(input.businessHoursPerWeek ?? 0));
  const personalCareHours = 11; // meals, hygiene, chores
  const commuteAndChoresHours = commuteHours + personalCareHours;

  const fixedObligations =
    workHours + studyHours + commuteHours + familyHours + businessHours + personalCareHours;

  const availableAfterFixed = Math.max(0, WEEKLY_TOTAL_HOURS - fixedObligations);
  const targetSleep = input.desiredSleepHours ?? RECOMMENDED_SLEEP_HOURS;
  const sleepHours = Math.min(targetSleep, availableAfterFixed);
  const remainingAfterSleep = Math.max(0, availableAfterFixed - sleepHours);
  const targetRec = input.desiredRecreationHours ?? 14;
  const recreationHours = Math.min(targetRec, remainingAfterSleep);
  const totalAllocated = fixedObligations + sleepHours + recreationHours;
  const freeHours = Math.max(0, WEEKLY_TOTAL_HOURS - totalAllocated);

  const compat = checkScheduleCompatibility(workHours, input.studyMode, businessHours);

  let fatigueRisk: WeeklyTimeAllocation['fatigueRisk'] = 'low';
  if (sleepHours < 38 || fixedObligations > 112) {
    fatigueRisk = 'burnout';
  } else if (sleepHours < 46 || fixedObligations > 95) {
    fatigueRisk = 'high';
  } else if (recreationHours < 8 || fixedObligations > 80) {
    fatigueRisk = 'moderate';
  }

  return {
    sleepHours,
    workHours,
    studyHours,
    commuteHours,
    familyHours,
    businessHours,
    recreationHours,
    personalCareHours,
    commuteAndChoresHours,
    totalAllocated,
    freeHours,
    freeDiscretionaryHours: freeHours,
    overloaded: !compat.allowed || fatigueRisk === 'burnout',
    fatigueRisk,
    conflictReason: compat.allowed ? null : compat.reason ?? 'Over-allocated weekly hours',
  };
}
