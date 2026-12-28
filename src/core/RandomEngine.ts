/**
 * Seeded deterministic pseudo-random number generator (Mulberry32).
 * Enables reproducible simulations, automated regression tests, and replayability.
 */
export interface SeededRng {
  readonly seed: number;
  next: () => number;
  int: (minInclusive: number, maxInclusive: number) => number;
  chance: (probability: number) => boolean;
  pick: <T>(items: readonly T[]) => T;
  shuffle: <T>(items: readonly T[]) => T[];
  fork: (salt: number) => SeededRng;
  getState: () => number;
}

export function createSeededRng(seed: number = 0x5a17_c0de): SeededRng {
  let state = (seed >>> 0) || 1;

  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const int = (minInclusive: number, maxInclusive: number): number => {
    const lo = Math.ceil(Math.min(minInclusive, maxInclusive));
    const hi = Math.floor(Math.max(minInclusive, maxInclusive));
    return lo + Math.floor(next() * (hi - lo + 1));
  };

  const chance = (probability: number): boolean => {
    if (!Number.isFinite(probability) || probability <= 0) return false;
    if (probability >= 1) return true;
    return next() < probability;
  };

  const pick = <T>(items: readonly T[]): T => {
    if (items.length === 0) {
      throw new Error('Cannot pick from an empty array.');
    }
    return items[Math.floor(next() * items.length)];
  };

  const shuffle = <T>(items: readonly T[]): T[] => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const fork = (salt: number): SeededRng => createSeededRng((state ^ (salt >>> 0)) >>> 0);

  return {
    seed: seed >>> 0,
    next,
    int,
    chance,
    pick,
    shuffle,
    fork,
    getState: () => state,
  };
}

export function hashStringToSeed(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0 || 1;
}
