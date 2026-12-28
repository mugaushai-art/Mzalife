/**
 * Central game-state integrity validator.
 * Checks for NaN/Infinity, invalid ages/months, duplicate ownership/IDs,
 * and impossible family/prison states without masking or resetting valid negative cash balances.
 */
export interface ValidationIssue {
  code: string;
  severity: 'error' | 'warning';
  field: string;
  message: string;
}

export interface StateValidationReport {
  valid: boolean;
  issues: ValidationIssue[];
}

interface ValidatableSimLike {
  id?: string;
  name?: string;
  age?: number;
  months?: number;
  money?: number;
  alive?: boolean;
  stats?: {
    health?: number;
    happiness?: number;
    smarts?: number;
    looks?: number;
  };
  ownedCars?: { uid?: string }[];
  ownedHouses?: { uid?: string }[];
  ownedShops?: { uid?: string }[];
  contacts?: { id?: string; name?: string }[];
  familyLife?: {
    children?: { npcId?: string; ageMonths?: number; name?: string }[];
  } | null;
  prison?: {
    inPrison?: boolean;
    sentenceMonths?: number;
    monthsServed?: number;
  } | null;
  lifetimeEarningsCents?: number;
  totalExpensesCents?: number;
}

function checkFiniteNumber(
  issues: ValidationIssue[],
  field: string,
  value: unknown,
  opts?: { min?: number; max?: number; required?: boolean }
) {
  if (value === undefined || value === null) {
    if (opts?.required) {
      issues.push({
        code: 'MISSING_NUMBER',
        severity: 'error',
        field,
        message: `${field} is missing.`,
      });
    }
    return;
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    issues.push({
      code: 'NON_FINITE_NUMBER',
      severity: 'error',
      field,
      message: `${field} is not a finite number (${String(value)}).`,
    });
    return;
  }
  if (typeof opts?.min === 'number' && value < opts.min) {
    issues.push({
      code: 'OUT_OF_RANGE_LOW',
      severity: 'error',
      field,
      message: `${field} (${value}) is below minimum ${opts.min}.`,
    });
  }
  if (typeof opts?.max === 'number' && value > opts.max) {
    issues.push({
      code: 'OUT_OF_RANGE_HIGH',
      severity: 'warning',
      field,
      message: `${field} (${value}) exceeds maximum ${opts.max}.`,
    });
  }
}

function checkDuplicateIds(
  issues: ValidationIssue[],
  field: string,
  items: readonly ({ uid?: string; id?: string; npcId?: string } | null | undefined)[],
  idKey: 'uid' | 'id' | 'npcId'
) {
  const seen = new Set<string>();
  for (const item of items) {
    const rawId = item?.[idKey];
    if (!rawId) continue;
    if (seen.has(rawId)) {
      issues.push({
        code: 'DUPLICATE_ID',
        severity: 'error',
        field,
        message: `Duplicate ${idKey} "${rawId}" detected in ${field}.`,
      });
    }
    seen.add(rawId);
  }
}

export function validateSimState(state: ValidatableSimLike | null | undefined): StateValidationReport {
  const issues: ValidationIssue[] = [];
  if (!state || typeof state !== 'object') {
    return {
      valid: false,
      issues: [
        {
          code: 'INVALID_ROOT',
          severity: 'error',
          field: 'root',
          message: 'Save state is null or not an object.',
        },
      ],
    };
  }

  checkFiniteNumber(issues, 'age', state.age, { min: 0, max: 140, required: true });
  checkFiniteNumber(issues, 'months', state.months ?? 0, { min: 0, max: 11 });
  // Negative money IS valid (debt/overdraft) — only reject NaN/Infinity!
  checkFiniteNumber(issues, 'money', state.money, { required: true });
  checkFiniteNumber(issues, 'lifetimeEarningsCents', state.lifetimeEarningsCents, { min: 0 });
  checkFiniteNumber(issues, 'totalExpensesCents', state.totalExpensesCents, { min: 0 });

  if (!state.stats || typeof state.stats !== 'object') {
    issues.push({
      code: 'MISSING_STATS',
      severity: 'error',
      field: 'stats',
      message: 'Character stats object is missing.',
    });
  } else {
    checkFiniteNumber(issues, 'stats.health', state.stats.health, { min: 0, max: 100, required: true });
    checkFiniteNumber(issues, 'stats.happiness', state.stats.happiness, { min: 0, max: 100, required: true });
    checkFiniteNumber(issues, 'stats.smarts', state.stats.smarts, { min: 0, max: 100, required: true });
    checkFiniteNumber(issues, 'stats.looks', state.stats.looks, { min: 0, max: 100, required: true });
  }

  if (Array.isArray(state.ownedCars)) checkDuplicateIds(issues, 'ownedCars', state.ownedCars, 'uid');
  if (Array.isArray(state.ownedHouses)) checkDuplicateIds(issues, 'ownedHouses', state.ownedHouses, 'uid');
  if (Array.isArray(state.ownedShops)) checkDuplicateIds(issues, 'ownedShops', state.ownedShops, 'uid');
  if (Array.isArray(state.contacts)) checkDuplicateIds(issues, 'contacts', state.contacts, 'id');

  const children = state.familyLife?.children;
  if (Array.isArray(children)) {
    checkDuplicateIds(issues, 'familyLife.children', children, 'npcId');
    for (const ch of children) {
      checkFiniteNumber(issues, `child(${ch.name ?? ch.npcId}).ageMonths`, ch.ageMonths, { min: 0 });
      if (
        typeof state.age === 'number' &&
        typeof ch.ageMonths === 'number' &&
        ch.ageMonths > (state.age - 10) * 12 &&
        state.age >= 12
      ) {
        issues.push({
          code: 'IMPOSSIBLE_CHILD_AGE',
          severity: 'warning',
          field: 'familyLife.children',
          message: `Child "${ch.name ?? ch.npcId}" (${Math.floor(ch.ageMonths / 12)}y) is unrealistically close to parent age (${state.age}y).`,
        });
      }
    }
  }

  if (state.prison?.inPrison) {
    checkFiniteNumber(issues, 'prison.sentenceMonths', state.prison.sentenceMonths, { min: 0 });
    checkFiniteNumber(issues, 'prison.monthsServed', state.prison.monthsServed, { min: 0 });
    if (
      typeof state.prison.sentenceMonths === 'number' &&
      typeof state.prison.monthsServed === 'number' &&
      Number.isFinite(state.prison.sentenceMonths) &&
      Number.isFinite(state.prison.monthsServed) &&
      state.prison.sentenceMonths > 0 &&
      state.prison.monthsServed > state.prison.sentenceMonths &&
      !(state.prison as { isLifeSentence?: boolean }).isLifeSentence
    ) {
      issues.push({
        code: 'PRISON_SERVED_EXCEEDS_SENTENCE',
        severity: 'warning',
        field: 'prison.monthsServed',
        message: `monthsServed (${state.prison.monthsServed}) exceeds sentenceMonths (${state.prison.sentenceMonths}).`,
      });
    }
  }

  return {
    valid: !issues.some((i) => i.severity === 'error'),
    issues,
  };
}

/**
 * Safely scans any nested value for NaN or Infinity paths (used in regression tests).
 */
export function findNonFinitePaths(
  obj: unknown,
  path = 'root',
  depth = 0,
  seen: WeakSet<object> = new WeakSet()
): string[] {
  if (depth > 8 || obj === null || obj === undefined) return [];
  if (typeof obj === 'number') {
    return Number.isFinite(obj) ? [] : [`${path}=${String(obj)}`];
  }
  if (typeof obj !== 'object') return [];
  if (seen.has(obj as object)) return [];
  seen.add(obj as object);
  const found: string[] = [];
  if (Array.isArray(obj)) {
    for (let i = 0; i < Math.min(obj.length, 200); i++) {
      found.push(...findNonFinitePaths(obj[i], `${path}[${i}]`, depth + 1, seen));
    }
  } else {
    for (const [k, v] of Object.entries(obj)) {
      found.push(...findNonFinitePaths(v, `${path}.${k}`, depth + 1, seen));
    }
  }
  return found;
}
