/**
 * Unified integer-month Simulation Clock.
 * Single source of truth for all time progression across MzaLife.
 *
 * Rules:
 * - Ages 0–11 advance by 12 months (1 full year).
 * - Ages 12+ advance by 6 months (half-year).
 * - Explicit short/custom activities may specify their exact duration in integer months.
 */
export interface ClockPosition {
  ageYears: number;
  monthsRemainder: number; // 0..11
  totalMonths: number;
  periodKey: string;
}

export interface ClockAdvanceResult {
  prev: ClockPosition;
  next: ClockPosition;
  elapsedMonths: number;
  crossedNewYear: boolean;
  yearsCrossed: number;
}

/** Canonical turn processing order so every subsystem advances consistently. */
export const TURN_PROCESSING_ORDER = [
  'clock_advance',
  'prison_and_court',
  'health_and_addiction',
  'npc_and_children_aging',
  'pregnancy_and_birth',
  'education_and_school',
  'employment_and_salary',
  'business_and_investments',
  'banking_and_interest',
  'household_and_living_bills',
  'world_economy_and_politics',
  'events_and_storylines',
  'achievements_and_validation',
] as const;

export type TurnPhase = (typeof TURN_PROCESSING_ORDER)[number];

export function makeClockPosition(ageYears: number, monthsRemainder: number = 0): ClockPosition {
  const safeAge = Math.max(0, Math.floor(Number.isFinite(ageYears) ? ageYears : 0));
  const safeRem = Math.max(0, Math.floor(Number.isFinite(monthsRemainder) ? monthsRemainder : 0));
  const totalMonths = safeAge * 12 + safeRem;
  const normalizedAge = Math.floor(totalMonths / 12);
  const normalizedRem = totalMonths % 12;
  return {
    ageYears: normalizedAge,
    monthsRemainder: normalizedRem,
    totalMonths,
    periodKey: `Y${normalizedAge}M${normalizedRem}`,
  };
}

export function getDefaultStepMonths(ageYears: number): number {
  const safeAge = Math.max(0, Math.floor(Number.isFinite(ageYears) ? ageYears : 0));
  return safeAge < 12 ? 12 : 6;
}

/**
 * Advance the unified clock cleanly using integer months.
 * When `customMonths` is omitted:
 *  - Ages 0–11 snap to next full birthday (+12 months from integer age).
 *  - Ages 12+ advance by 6 months (snapping legacy 5-month/odd remainders cleanly to 0 or 6).
 */
export function advanceSimulationClock(
  ageYears: number,
  monthsRemainder: number = 0,
  customMonths?: number
): ClockAdvanceResult {
  const prev = makeClockPosition(ageYears, monthsRemainder);
  let targetTotalMonths: number;

  if (typeof customMonths === 'number' && Number.isFinite(customMonths) && customMonths > 0) {
    targetTotalMonths = prev.totalMonths + Math.max(1, Math.round(customMonths));
  } else if (prev.ageYears < 12) {
    targetTotalMonths = (prev.ageYears + 1) * 12;
  } else {
    const snapped = prev.monthsRemainder < 3 ? 0 : prev.monthsRemainder < 9 ? 6 : 12;
    targetTotalMonths = prev.ageYears * 12 + snapped + 6;
  }

  const elapsedMonths = Math.max(1, targetTotalMonths - prev.totalMonths);
  const next = makeClockPosition(0, targetTotalMonths);
  const yearsCrossed = Math.max(0, next.ageYears - prev.ageYears);

  return {
    prev,
    next,
    elapsedMonths,
    crossedNewYear: yearsCrossed > 0,
    yearsCrossed,
  };
}

/** Helper to advance a child/NPC age stored in integer months. */
export function advanceAgeMonths(currentMonths: number, elapsedMonths: number): number {
  const base = Math.max(0, Math.floor(Number.isFinite(currentMonths) ? currentMonths : 0));
  const step = Math.max(0, Math.floor(Number.isFinite(elapsedMonths) ? elapsedMonths : 0));
  return base + step;
}

/** Helper to advance a pregnancy stored in integer months; returns birth event if >= 9 months. */
export function advancePregnancyMonths(
  currentMonths: number,
  elapsedMonths: number,
  gestationMonths: number = 9
): { nextMonths: number; gaveBirth: boolean; monthsPostBirth: number } {
  const base = Math.max(0, Math.floor(Number.isFinite(currentMonths) ? currentMonths : 0));
  const step = Math.max(0, Math.floor(Number.isFinite(elapsedMonths) ? elapsedMonths : 0));
  const total = base + step;
  if (total >= gestationMonths) {
    return { nextMonths: 0, gaveBirth: true, monthsPostBirth: Math.max(0, total - gestationMonths) };
  }
  return { nextMonths: total, gaveBirth: false, monthsPostBirth: 0 };
}

/** Compute remaining duration for a sentence / course / rehab timer, returning partial leftover if completed mid-turn. */
export function advanceCountdownMonths(
  remainingMonths: number,
  elapsedMonths: number
): { remaining: number; completed: boolean; served: number; overflowMonths: number } {
  const rem = Math.max(0, Math.floor(Number.isFinite(remainingMonths) ? remainingMonths : 0));
  const step = Math.max(0, Math.floor(Number.isFinite(elapsedMonths) ? elapsedMonths : 0));
  if (step >= rem) {
    return { remaining: 0, completed: true, served: rem, overflowMonths: step - rem };
  }
  return { remaining: rem - step, completed: false, served: step, overflowMonths: 0 };
}

export function formatDurationMonths(months: number): string {
  const m = Math.max(0, Math.floor(Number.isFinite(months) ? months : 0));
  const yrs = Math.floor(m / 12);
  const rem = m % 12;
  if (yrs === 0) return `${rem} month${rem === 1 ? '' : 's'}`;
  if (rem === 0) return `${yrs} year${yrs === 1 ? '' : 's'}`;
  return `${yrs} year${yrs === 1 ? '' : 's'}, ${rem} month${rem === 1 ? '' : 's'}`;
}
