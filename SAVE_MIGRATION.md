# Save System & Migration Guide

- **Schema Version**: `2` (`SAVE_SCHEMA_VERSION = 2`)
- **Primary Storage**: `SaveManager` (`src/core/SaveManager.ts`) using `localStorage` + best-effort **IndexedDB** mirroring (`mzalife_saves_db`).
- **Legacy Compatibility**: Existing saves at `mylife_sim_state_v1` are imported non-destructively — originals are never deleted on failed migration.
- **Rotating Backups**: Each save slot retains 3 automatic rotating backups (`backup_0`, `backup_1`, `backup_2`).
- **Integrity Verification**: Every envelope carries an FNV-1a checksum (`computeSaveChecksum`). On corruption or JSON failure, `loadSlot` automatically recovers from the newest verified backup and records an entry in `getRecoveryHistory()`.
- **Write Sequencing**: Monotonic `revision` numbers prevent older queued saves from overwriting newer progress.
- **Background Safety**: `App.tsx` flushes immediately on `visibilitychange === 'hidden'`.
