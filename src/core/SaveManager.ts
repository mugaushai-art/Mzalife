/**
 * Offline-first Multi-Slot Save Manager.
 * Features:
 * - Synchronous localStorage persistence with best-effort IndexedDB mirror
 * - Non-destructive import of legacy localStorage saves
 * - 3 rotating automatic backups per save slot
 * - Integrity checksum validation & corrupted save recovery
 * - Monotonic write sequencing so older queued writes can never overwrite newer progress
 * - Rename, duplicate, delete, export JSON, import JSON, storage usage estimate
 */
export const SAVE_SCHEMA_VERSION = 2;
export const MAX_BACKUPS_PER_SLOT = 3;
const IDB_NAME = 'mzalife_saves_db';
const IDB_STORE = 'slots_v2';
const LS_INDEX_KEY = 'mzalife_save_index_v2';
const LS_SLOT_PREFIX = 'mzalife_slot_v2_';
const LS_BACKUP_PREFIX = 'mzalife_backup_v2_';
const LS_RECOVERY_LOG_KEY = 'mzalife_recovery_history_v2';

export interface SaveSlotPreview {
  slotId: string;
  label: string;
  characterName: string;
  age: number;
  months: number;
  money: number;
  alive: boolean;
  schemaVersion: number;
  revision: number;
  updatedAt: string;
  byteSize: number;
}

export interface SaveEnvelope<T = unknown> {
  schemaVersion: number;
  slotId: string;
  label: string;
  revision: number;
  updatedAt: string;
  checksum: string;
  data: T;
}

export interface SaveRecoveryEvent {
  timestamp: string;
  slotId: string;
  reason: string;
  recoveredFrom: 'backup_0' | 'backup_1' | 'backup_2' | 'legacy_localstorage' | 'failed';
}

export interface SaveStorageAdapter {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

/** Lightweight FNV-1a checksum for save corruption detection. */
export function computeSaveChecksum(payload: string): string {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < payload.length; i++) {
    h ^= payload.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function defaultAdapter(): SaveStorageAdapter {
  const mem = new Map<string, string>();
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
    return globalThis.localStorage;
  }
  return {
    getItem: (k) => mem.get(k) ?? null,
    setItem: (k, v) => {
      mem.set(k, v);
    },
    removeItem: (k) => {
      mem.delete(k);
    },
  };
}

/** Best-effort IndexedDB mirror (non-blocking, gracefully skipped on restricted browsers / Node). */
export async function writeIndexedDbMirror(key: string, value: string): Promise<boolean> {
  if (typeof globalThis === 'undefined' || !('indexedDB' in globalThis) || !globalThis.indexedDB) {
    return false;
  }
  return new Promise((resolve) => {
    try {
      const req = globalThis.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(value, key);
          tx.oncomplete = () => {
            db.close();
            resolve(true);
          };
          tx.onerror = () => {
            db.close();
            resolve(false);
          };
        } catch {
          resolve(false);
        }
      };
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

/** Best-effort IndexedDB read for recovery when localStorage is cleared or unavailable. */
export async function readIndexedDbMirror(key: string): Promise<string | null> {
  if (typeof globalThis === 'undefined' || !('indexedDB' in globalThis) || !globalThis.indexedDB) {
    return null;
  }
  return new Promise((resolve) => {
    try {
      const req = globalThis.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readonly');
          const getReq = tx.objectStore(IDB_STORE).get(key);
          getReq.onsuccess = () => {
            const val = typeof getReq.result === 'string' ? getReq.result : null;
            db.close();
            resolve(val);
          };
          getReq.onerror = () => {
            db.close();
            resolve(null);
          };
        } catch {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/** Best-effort IndexedDB deletion mirror. */
export async function deleteIndexedDbMirror(key: string): Promise<boolean> {
  if (typeof globalThis === 'undefined' || !('indexedDB' in globalThis) || !globalThis.indexedDB) {
    return false;
  }
  return new Promise((resolve) => {
    try {
      const req = globalThis.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).delete(key);
          tx.oncomplete = () => {
            db.close();
            resolve(true);
          };
          tx.onerror = () => {
            db.close();
            resolve(false);
          };
        } catch {
          resolve(false);
        }
      };
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export class SaveManager<T extends { name?: string; age?: number; months?: number; money?: number; alive?: boolean }> {
  private readonly adapter: SaveStorageAdapter;
  private readonly latestRevisionBySlot = new Map<string, number>();

  constructor(adapter?: SaveStorageAdapter) {
    this.adapter = adapter ?? defaultAdapter();
  }

  private slotKey(slotId: string) {
    return `${LS_SLOT_PREFIX}${slotId}`;
  }

  private backupKey(slotId: string, index: number) {
    return `${LS_BACKUP_PREFIX}${slotId}_${index}`;
  }

  private readIndex(): SaveSlotPreview[] {
    try {
      const raw = this.adapter.getItem(LS_INDEX_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeIndex(list: SaveSlotPreview[]): void {
    this.adapter.setItem(LS_INDEX_KEY, JSON.stringify(list));
  }

  private appendRecoveryEvent(ev: SaveRecoveryEvent): void {
    try {
      const raw = this.adapter.getItem(LS_RECOVERY_LOG_KEY);
      const list: SaveRecoveryEvent[] = raw ? JSON.parse(raw) : [];
      list.unshift(ev);
      this.adapter.setItem(LS_RECOVERY_LOG_KEY, JSON.stringify(list.slice(0, 30)));
    } catch {
      // Non-critical diagnostic log
    }
  }

  getRecoveryHistory(): SaveRecoveryEvent[] {
    try {
      const raw = this.adapter.getItem(LS_RECOVERY_LOG_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  listSlots(): SaveSlotPreview[] {
    return this.readIndex().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  /**
   * Saves a slot with monotonic revision protection and 3 rotating automatic backups.
   * Older queued saves with a lower revision are safely ignored so progress cannot be lost.
   */
  saveSlot(
    slotId: string,
    data: T,
    opts?: { label?: string; expectedRevision?: number; mirrorIndexedDb?: boolean }
  ): { ok: boolean; revision: number; skippedStale?: boolean; error?: string } {
    try {
      const currentRev = this.latestRevisionBySlot.get(slotId) ?? this.readSlotRevision(slotId);
      if (typeof opts?.expectedRevision === 'number' && opts.expectedRevision < currentRev) {
        return { ok: true, revision: currentRev, skippedStale: true };
      }

      const nextRev = currentRev + 1;
      const serializedData = JSON.stringify(data);
      const envelope: SaveEnvelope<T> = {
        schemaVersion: SAVE_SCHEMA_VERSION,
        slotId,
        label: opts?.label ?? data.name ?? `Slot ${slotId}`,
        revision: nextRev,
        updatedAt: new Date().toISOString(),
        checksum: computeSaveChecksum(serializedData),
        data,
      };
      const serializedEnvelope = JSON.stringify(envelope);

      // Rotate existing valid save into backups [2 <- 1 <- 0 <- previous]
      const prevRaw = this.adapter.getItem(this.slotKey(slotId));
      if (prevRaw && this.parseAndVerify(prevRaw) !== null) {
        for (let i = MAX_BACKUPS_PER_SLOT - 1; i >= 1; i--) {
          const older = this.adapter.getItem(this.backupKey(slotId, i - 1));
          if (older) this.adapter.setItem(this.backupKey(slotId, i), older);
        }
        this.adapter.setItem(this.backupKey(slotId, 0), prevRaw);
      }

      this.adapter.setItem(this.slotKey(slotId), serializedEnvelope);
      this.latestRevisionBySlot.set(slotId, nextRev);

      const preview: SaveSlotPreview = {
        slotId,
        label: envelope.label,
        characterName: data.name ?? 'Unknown',
        age: typeof data.age === 'number' && Number.isFinite(data.age) ? data.age : 0,
        months: typeof data.months === 'number' && Number.isFinite(data.months) ? data.months : 0,
        money: typeof data.money === 'number' && Number.isFinite(data.money) ? data.money : 0,
        alive: data.alive !== false,
        schemaVersion: SAVE_SCHEMA_VERSION,
        revision: nextRev,
        updatedAt: envelope.updatedAt,
        byteSize: serializedEnvelope.length * 2,
      };
      try {
        const idx = this.readIndex().filter((s) => s.slotId !== slotId);
        idx.unshift(preview);
        this.writeIndex(idx);
      } catch {
        // Primary slot write succeeded; keep revision monotonic even if index update fails.
      }

      if (opts?.mirrorIndexedDb !== false) {
        void writeIndexedDbMirror(this.slotKey(slotId), serializedEnvelope);
      }
      return { ok: true, revision: nextRev };
    } catch (err) {
      return {
        ok: false,
        revision: this.latestRevisionBySlot.get(slotId) ?? 0,
        error: err instanceof Error ? err.message : 'Storage write failed (quota or unavailable).',
      };
    }
  }

  private readSlotRevision(slotId: string): number {
    const raw = this.adapter.getItem(this.slotKey(slotId));
    if (!raw) return 0;
    const parsed = this.parseAndVerify(raw);
    return parsed?.revision ?? 0;
  }

  private parseAndVerify(raw: string): SaveEnvelope<T> | null {
    try {
      const env = JSON.parse(raw) as SaveEnvelope<T>;
      if (
        !env ||
        typeof env !== 'object' ||
        !env.data ||
        typeof env.data !== 'object' ||
        Array.isArray(env.data) ||
        typeof env.checksum !== 'string'
      ) {
        return null;
      }
      const actual = computeSaveChecksum(JSON.stringify(env.data));
      if (actual !== env.checksum) return null;
      return env;
    } catch {
      return null;
    }
  }

  /**
   * Loads a slot and automatically attempts recovery from rotating backups
   * if the primary save is corrupted or tampered with.
   */
  loadSlot(
    slotId: string,
    migrate?: (rawData: unknown, fromVersion: number) => T | null
  ): { ok: boolean; data: T | null; recoveredFrom?: SaveRecoveryEvent['recoveredFrom']; error?: string } {
    const primaryRaw = this.adapter.getItem(this.slotKey(slotId));
    if (primaryRaw) {
      const env = this.parseAndVerify(primaryRaw);
      if (env) {
        const result = migrate ? migrate(env.data, env.schemaVersion) : env.data;
        if (result) {
          this.latestRevisionBySlot.set(slotId, env.revision);
          return { ok: true, data: result };
        }
      }
    }

    // Primary corrupted or missing: try rotating backups 0, 1, 2
    for (let i = 0; i < MAX_BACKUPS_PER_SLOT; i++) {
      const bRaw = this.adapter.getItem(this.backupKey(slotId, i));
      if (!bRaw) continue;
      const env = this.parseAndVerify(bRaw);
      if (!env) continue;
      const result = migrate ? migrate(env.data, env.schemaVersion) : env.data;
      if (result) {
        const recoveredFrom = `backup_${i}` as 'backup_0' | 'backup_1' | 'backup_2';
        this.appendRecoveryEvent({
          timestamp: new Date().toISOString(),
          slotId,
          reason: primaryRaw ? 'Primary save corrupted or failed checksum' : 'Primary save missing',
          recoveredFrom,
        });
        this.latestRevisionBySlot.set(slotId, env.revision);
        return { ok: true, data: result, recoveredFrom };
      }
    }

    if (primaryRaw) {
      this.appendRecoveryEvent({
        timestamp: new Date().toISOString(),
        slotId,
        reason: 'Primary save and all rotating backups corrupted',
        recoveredFrom: 'failed',
      });
      return { ok: false, data: null, error: 'Save file and all backups appear corrupted.' };
    }
    return { ok: false, data: null, error: 'Save slot not found.' };
  }

  /** Non-destructively imports an existing legacy localStorage save into a slot. */
  importLegacyLocalStorage(
    legacyKey: string,
    targetSlotId: string,
    migrate: (raw: string) => T | null
  ): { ok: boolean; imported: boolean; error?: string } {
    const raw = this.adapter.getItem(legacyKey);
    if (!raw) return { ok: true, imported: false };
    const migrated = migrate(raw);
    if (!migrated) {
      return { ok: false, imported: false, error: 'Legacy save failed migration; original preserved untouched.' };
    }
    const saved = this.saveSlot(targetSlotId, migrated, { label: migrated.name ?? 'Imported Save' });
    if (saved.ok) {
      this.appendRecoveryEvent({
        timestamp: new Date().toISOString(),
        slotId: targetSlotId,
        reason: `Non-destructive import from ${legacyKey}`,
        recoveredFrom: 'legacy_localstorage',
      });
    }
    return { ok: saved.ok, imported: saved.ok, error: saved.error };
  }

  renameSlot(slotId: string, newLabel: string): boolean {
    const idx = this.readIndex();
    const item = idx.find((s) => s.slotId === slotId);
    if (!item) return false;
    item.label = newLabel.trim() || item.label;
    this.writeIndex(idx);
    const raw = this.adapter.getItem(this.slotKey(slotId));
    if (raw) {
      const env = this.parseAndVerify(raw);
      if (env) {
        env.label = item.label;
        this.adapter.setItem(this.slotKey(slotId), JSON.stringify(env));
      }
    }
    return true;
  }

  duplicateSlot(sourceSlotId: string, newSlotId: string, newLabel?: string): boolean {
    const loaded = this.loadSlot(sourceSlotId);
    if (!loaded.ok || !loaded.data) return false;
    const res = this.saveSlot(newSlotId, loaded.data, {
      label: newLabel ?? `${loaded.data.name ?? 'Life'} (Copy)`,
    });
    return res.ok;
  }

  deleteSlot(slotId: string): void {
    this.adapter.removeItem(this.slotKey(slotId));
    for (let i = 0; i < MAX_BACKUPS_PER_SLOT; i++) {
      this.adapter.removeItem(this.backupKey(slotId, i));
    }
    this.latestRevisionBySlot.delete(slotId);
    this.writeIndex(this.readIndex().filter((s) => s.slotId !== slotId));
    void deleteIndexedDbMirror(this.slotKey(slotId));
  }

  exportSlotJson(slotId: string): string | null {
    return this.adapter.getItem(this.slotKey(slotId));
  }

  importSlotJson(slotId: string, rawJson: string, labelOverride?: string): { ok: boolean; error?: string } {
    const env = this.parseAndVerify(rawJson);
    if (!env) {
      return { ok: false, error: 'Invalid or corrupted save file (checksum mismatch).' };
    }
    const saved = this.saveSlot(slotId, env.data, { label: labelOverride ?? env.label });
    return { ok: saved.ok, error: saved.error };
  }

  listBackups(slotId: string): { index: number; updatedAt: string; characterName: string; age: number; revision: number; valid: boolean }[] {
    const out: { index: number; updatedAt: string; characterName: string; age: number; revision: number; valid: boolean }[] = [];
    for (let i = 0; i < MAX_BACKUPS_PER_SLOT; i++) {
      const bRaw = this.adapter.getItem(this.backupKey(slotId, i));
      if (!bRaw) continue;
      const env = this.parseAndVerify(bRaw);
      if (!env) {
        out.push({ index: i, updatedAt: '', characterName: 'Corrupted', age: 0, revision: 0, valid: false });
        continue;
      }
      out.push({
        index: i,
        updatedAt: env.updatedAt,
        characterName: env.data.name ?? 'Unknown',
        age: typeof env.data.age === 'number' && Number.isFinite(env.data.age) ? env.data.age : 0,
        revision: env.revision,
        valid: true,
      });
    }
    return out;
  }

  restoreBackup(slotId: string, backupIndex: number): { ok: boolean; data: T | null; error?: string } {
    if (backupIndex < 0 || backupIndex >= MAX_BACKUPS_PER_SLOT) {
      return { ok: false, data: null, error: 'Invalid backup index.' };
    }
    const bRaw = this.adapter.getItem(this.backupKey(slotId, backupIndex));
    if (!bRaw) return { ok: false, data: null, error: 'Backup not found.' };
    const env = this.parseAndVerify(bRaw);
    if (!env) return { ok: false, data: null, error: 'Backup failed checksum verification.' };
    const saved = this.saveSlot(slotId, env.data, { label: env.label, mirrorIndexedDb: true });
    if (!saved.ok) return { ok: false, data: null, error: saved.error };
    this.appendRecoveryEvent({
      timestamp: new Date().toISOString(),
      slotId,
      reason: `Manual restore from backup_${backupIndex}`,
      recoveredFrom: `backup_${backupIndex}` as 'backup_0' | 'backup_1' | 'backup_2',
    });
    return { ok: true, data: env.data };
  }

  getSlotIntegrityStatus(slotId: string): 'valid' | 'corrupted' | 'missing' {
    const raw = this.adapter.getItem(this.slotKey(slotId));
    if (!raw) return 'missing';
    return this.parseAndVerify(raw) ? 'valid' : 'corrupted';
  }

  getEstimatedStorageBytes(): number {
    let total = 0;
    for (const s of this.readIndex()) {
      total += s.byteSize;
      for (let i = 0; i < MAX_BACKUPS_PER_SLOT; i++) {
        const b = this.adapter.getItem(this.backupKey(s.slotId, i));
        if (b) total += b.length * 2;
      }
    }
    return total;
  }
}
