import { SaveMigrationResult, WorldState } from './types';
import { createInitialWorldState } from './worldEngine';

export function isValidWorldState(value: unknown): value is WorldState {
  if (!value || typeof value !== 'object') return false;
  const w = value as Partial<WorldState>;
  return (
    w.version === '0.7' &&
    typeof w.seed === 'number' &&
    typeof w.periodStep === 'number' &&
    typeof w.currentYear === 'number' &&
    Boolean(w.economy) &&
    Boolean(w.provinces) &&
    Boolean(w.industries) &&
    Boolean(w.government) &&
    Boolean(w.infrastructure) &&
    Array.isArray(w.newsArchive) &&
    Array.isArray(w.history)
  );
}

export function migrateWorldStateFromV06ToV07<T extends { id?: string; age?: number; city?: string; worldState?: WorldState }>(
  rawState: T
): SaveMigrationResult<T & { worldState: WorldState }> {
  if (isValidWorldState(rawState.worldState)) {
    return {
      migrated: false,
      fromVersion: '0.7',
      toVersion: '0.7',
      state: rawState as T & { worldState: WorldState },
      notes: [],
    };
  }

  const startYear = 2025 + Math.max(0, Math.floor(rawState.age ?? 0));
  const initialized = createInitialWorldState({
    seed: rawState.id ?? 'mzansi_v06_migration',
    startYear,
    cityName: rawState.city,
  });

  return {
    migrated: true,
    fromVersion: '0.6',
    toVersion: '0.7',
    state: {
      ...rawState,
      worldState: initialized,
    },
    notes: ['Initialized MZANSILIFE v0.7 Living Nation WorldState onto existing v0.6 save without resetting player life.'],
  };
}
