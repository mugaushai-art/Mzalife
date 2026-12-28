import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FolderOpen,
  History,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SaveManager, type SaveSlotPreview } from '../core/SaveManager';
import { formatRand, type SimState } from '../game/mylife';

interface SaveManagerModalProps {
  currentSim: SimState;
  onLoadSim: (loaded: SimState, label: string) => void;
  onNotify?: (msg: string) => void;
  onClose: () => void;
}

export const SaveManagerModal: React.FC<SaveManagerModalProps> = ({
  currentSim,
  onLoadSim,
  onNotify,
  onClose,
}) => {
  const manager = useMemo(() => new SaveManager<SimState>(), []);
  const [refreshTick, setRefreshTick] = useState(0);
  const [newLabel, setNewLabel] = useState(`${currentSim.name} (Age ${currentSim.age})`);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [backupSlotId, setBackupSlotId] = useState<string | null>(null);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; tone: 'ok' | 'err' } | null>(null);

  const slots: SaveSlotPreview[] = useMemo(() => {
    void refreshTick;
    return manager.listSlots();
  }, [manager, refreshTick]);

  const storageKb = useMemo(() => {
    void refreshTick;
    return Math.round(manager.getEstimatedStorageBytes() / 1024);
  }, [manager, refreshTick]);

  const flash = (text: string, tone: 'ok' | 'err' = 'ok') => {
    setFeedback({ text, tone });
    if (tone === 'ok') onNotify?.(text);
  };

  const bump = () => setRefreshTick((t) => t + 1);

  const handleCreateSlot = () => {
    const slotId = `slot_${Date.now()}`;
    const label = newLabel.trim() || `${currentSim.name} (Age ${currentSim.age})`;
    const res = manager.saveSlot(slotId, currentSim, { label, mirrorIndexedDb: true });
    if (res.ok) {
      flash(`Saved "${label}" successfully.`);
      setNewLabel(`${currentSim.name} (Age ${currentSim.age})`);
      bump();
    } else {
      flash(res.error ?? 'Could not save slot.', 'err');
    }
  };

  const handleOverwriteSlot = (slot: SaveSlotPreview) => {
    const res = manager.saveSlot(slot.slotId, currentSim, { label: slot.label, mirrorIndexedDb: true });
    if (res.ok) {
      flash(`Updated "${slot.label}" with current life.`);
      bump();
    } else {
      flash(res.error ?? 'Could not update slot.', 'err');
    }
  };

  const handleLoad = (slot: SaveSlotPreview) => {
    const res = manager.loadSlot(slot.slotId);
    if (!res.ok || !res.data) {
      flash(res.error ?? 'Failed to load save slot.', 'err');
      return;
    }
    onLoadSim(res.data, slot.label);
    flash(
      res.recoveredFrom
        ? `Loaded "${slot.label}" (auto-recovered from ${res.recoveredFrom}).`
        : `Loaded "${slot.label}".`
    );
    onClose();
  };

  const handleRenameSubmit = (slotId: string) => {
    const ok = manager.renameSlot(slotId, renameText);
    setRenamingId(null);
    if (ok) {
      flash('Save slot renamed.');
      bump();
    } else {
      flash('Rename failed.', 'err');
    }
  };

  const handleDuplicate = (slot: SaveSlotPreview) => {
    const ok = manager.duplicateSlot(slot.slotId, `slot_${Date.now()}`, `${slot.label} (Copy)`);
    if (ok) {
      flash(`Duplicated "${slot.label}".`);
      bump();
    } else {
      flash('Could not duplicate slot.', 'err');
    }
  };

  const handleDelete = (slotId: string) => {
    manager.deleteSlot(slotId);
    setConfirmDeleteId(null);
    if (backupSlotId === slotId) setBackupSlotId(null);
    flash('Save slot deleted.');
    bump();
  };

  const handleExportDownload = (slot: SaveSlotPreview) => {
    const raw = manager.exportSlotJson(slot.slotId);
    if (!raw) {
      flash('Nothing to export for this slot.', 'err');
      return;
    }
    try {
      const blob = new Blob([raw], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mzalife-${slot.label.replace(/[^a-z0-9]+/gi, '_').toLowerCase()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      flash(`Exported "${slot.label}" as JSON.`);
    } catch {
      flash('Export failed in this browser.', 'err');
    }
  };

  const handleExportCopy = async (slot: SaveSlotPreview) => {
    const raw = manager.exportSlotJson(slot.slotId);
    if (!raw) {
      flash('Nothing to copy.', 'err');
      return;
    }
    try {
      await navigator.clipboard.writeText(raw);
      flash('Save JSON copied to clipboard.');
    } catch {
      flash('Clipboard blocked; use Download JSON instead.', 'err');
    }
  };

  const handleImportJson = () => {
    const raw = importText.trim();
    if (!raw) {
      flash('Paste exported save JSON first.', 'err');
      return;
    }
    const res = manager.importSlotJson(`slot_${Date.now()}`, raw);
    if (res.ok) {
      setImportText('');
      setShowImport(false);
      flash('Save imported and verified!');
      bump();
    } else {
      flash(res.error ?? 'Import failed.', 'err');
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      if (!raw) return;
      const res = manager.importSlotJson(`slot_${Date.now()}`, raw);
      if (res.ok) {
        setShowImport(false);
        flash(`Imported "${file.name}" successfully!`);
        bump();
      } else {
        flash(res.error ?? 'Invalid save file.', 'err');
      }
    };
    reader.readAsText(file);
  };

  const handleRestoreBackup = (slotId: string, backupIndex: number) => {
    const res = manager.restoreBackup(slotId, backupIndex);
    if (res.ok) {
      flash(`Restored backup #${backupIndex + 1}.`);
      bump();
    } else {
      flash(res.error ?? 'Backup restore failed.', 'err');
    }
  };

  const activeBackups = backupSlotId ? manager.listBackups(backupSlotId) : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Save Manager"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 bg-black/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] max-h-[88vh] flex flex-col rounded-[24px] bg-[#15151B] border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.9)] text-white overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10">
          <div>
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-[#FACC15]" />
              <span>Save Manager</span>
            </h3>
            <p className="text-[10.5px] text-white/55">
              Offline multi-slot saves · {slots.length} slot{slots.length === 1 ? '' : 's'} · {storageKb} KB used
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Save Manager"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {feedback && (
            <div
              className={`rounded-xl border px-3 py-2 text-[11.5px] font-bold ${
                feedback.tone === 'ok'
                  ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                  : 'bg-rose-500/15 border-rose-400/35 text-rose-200'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Create New Save Slot */}
          <div className="rounded-[18px] bg-white/[0.05] border border-white/15 p-3 space-y-2">
            <div className="text-[11px] font-extrabold text-[#FACC15]">Save Current Life to New Slot</div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="Save slot name..."
                className="flex-1 min-w-0 rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#FACC15]"
              />
              <button
                type="button"
                onClick={handleCreateSlot}
                className="shrink-0 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#1A1303] px-3 py-2 text-xs font-black flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Save
              </button>
            </div>
            <div className="text-[10.5px] text-white/55">
              {currentSim.name} · Age {currentSim.age}y {currentSim.months ?? 0}m · {formatRand(currentSim.money)}
            </div>
          </div>

          {/* Import toggle */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowImport((v) => !v)}
              className="flex-1 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 py-2 text-[11.5px] font-bold flex items-center justify-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              Import Save JSON
            </button>
            <label className="flex-1 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 py-2 text-[11.5px] font-bold flex items-center justify-center gap-1.5 cursor-pointer">
              <FolderOpen className="w-3.5 h-3.5" />
              Import File
              <input type="file" accept=".json,application/json" onChange={handleImportFile} className="hidden" />
            </label>
          </div>

          {showImport && (
            <div className="rounded-[16px] bg-black/35 border border-white/15 p-3 space-y-2">
              <textarea
                rows={4}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder='Paste exported MzaLife JSON here...'
                className="w-full rounded-xl bg-black/50 border border-white/20 p-2 text-[11px] font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-400"
              />
              <button
                type="button"
                onClick={handleImportJson}
                className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] py-2 text-xs font-black"
              >
                Verify Checksum &amp; Import
              </button>
            </div>
          )}

          {/* Save Slots List */}
          <div className="space-y-2">
            <div className="text-[11px] font-extrabold text-white/60 uppercase tracking-wider">Saved Slots</div>
            {slots.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-white/15 p-5 text-center text-xs text-white/50">
                No manual save slots yet. Create one above to back up your life!
              </div>
            ) : (
              slots.map((slot) => {
                const integrity = manager.getSlotIntegrityStatus(slot.slotId);
                const isRenaming = renamingId === slot.slotId;
                const isConfirmDelete = confirmDeleteId === slot.slotId;
                const isBackupOpen = backupSlotId === slot.slotId;
                const updatedLabel = (() => {
                  try {
                    return new Date(slot.updatedAt).toLocaleString();
                  } catch {
                    return slot.updatedAt;
                  }
                })();

                return (
                  <div
                    key={slot.slotId}
                    className="rounded-[18px] bg-white/[0.06] border border-white/15 p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        {isRenaming ? (
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={renameText}
                              onChange={(e) => setRenameText(e.target.value)}
                              className="flex-1 min-w-0 rounded-lg bg-black/50 border border-[#FACC15] px-2 py-1 text-xs text-white"
                            />
                            <button
                              type="button"
                              onClick={() => handleRenameSubmit(slot.slotId)}
                              className="rounded-lg bg-[#FACC15] text-black px-2 py-1 text-[11px] font-black"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="text-xs font-extrabold truncate">{slot.label}</div>
                        )}
                        <div className="text-[10.5px] text-white/65 mt-0.5">
                          {slot.characterName} · Age {slot.age}y {slot.months}m · {formatRand(slot.money)} ·{' '}
                          {slot.alive ? 'Alive' : 'Deceased'}
                        </div>
                        <div className="text-[10px] text-white/45 mt-0.5">
                          Last saved: {updatedLabel} · rev {slot.revision} · {Math.max(1, Math.round(slot.byteSize / 1024))} KB
                        </div>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-black border ${
                          integrity === 'valid'
                            ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                            : 'bg-rose-500/15 border-rose-400/35 text-rose-300'
                        }`}
                      >
                        {integrity === 'valid' ? <ShieldCheck className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                        {integrity.toUpperCase()}
                      </span>
                    </div>

                    {/* Primary Actions */}
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleLoad(slot)}
                        className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] py-1.5 text-[11px] font-black"
                      >
                        Load Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOverwriteSlot(slot)}
                        className="rounded-xl bg-white/10 hover:bg-white/20 py-1.5 text-[11px] font-bold"
                      >
                        Overwrite
                      </button>
                    </div>

                    {/* Secondary Actions */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setRenamingId(slot.slotId);
                          setRenameText(slot.label);
                        }}
                        className="rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/10 px-2 py-1 text-[10px] font-bold"
                      >
                        Rename
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(slot)}
                        className="rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/10 px-2 py-1 text-[10px] font-bold"
                      >
                        Duplicate
                      </button>
                      <button
                        type="button"
                        onClick={() => setBackupSlotId(isBackupOpen ? null : slot.slotId)}
                        className="rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/10 px-2 py-1 text-[10px] font-bold flex items-center gap-1"
                      >
                        <History className="w-3 h-3" />
                        Backups
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportDownload(slot)}
                        className="rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/10 px-2 py-1 text-[10px] font-bold flex items-center gap-1"
                      >
                        <Download className="w-3 h-3" />
                        JSON
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleExportCopy(slot)}
                        className="rounded-lg bg-white/[0.06] hover:bg-white/15 border border-white/10 px-2 py-1 text-[10px] font-bold flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        Copy
                      </button>
                      {!isConfirmDelete ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(slot.slotId)}
                          className="rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-400/25 text-rose-200 px-2 py-1 text-[10px] font-bold flex items-center gap-1 ml-auto"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 ml-auto">
                          <button
                            type="button"
                            onClick={() => handleDelete(slot.slotId)}
                            className="rounded-lg bg-rose-600 text-white px-2 py-1 text-[10px] font-black"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg bg-white/15 text-white px-2 py-1 text-[10px] font-bold"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Rotating Backups Panel */}
                    {isBackupOpen && (
                      <div className="rounded-xl bg-black/40 border border-white/10 p-2 space-y-1.5">
                        <div className="text-[10px] font-extrabold text-[#FACC15]">Rotating Automatic Backups</div>
                        {activeBackups.length === 0 ? (
                          <div className="text-[10px] text-white/45">No backups yet (created when overwriting a slot).</div>
                        ) : (
                          activeBackups.map((b) => (
                            <div
                              key={b.index}
                              className="flex items-center justify-between gap-2 text-[10px] rounded-lg bg-white/[0.04] px-2 py-1.5"
                            >
                              <div>
                                <div className="font-bold">
                                  Backup #{b.index + 1} · {b.characterName} (Age {b.age})
                                </div>
                                <div className="text-white/45">
                                  {b.valid ? `${new Date(b.updatedAt).toLocaleString()} · rev ${b.revision}` : 'Corrupted'}
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={!b.valid}
                                onClick={() => handleRestoreBackup(slot.slotId, b.index)}
                                className="rounded-lg bg-sky-500/20 hover:bg-sky-500/35 disabled:opacity-35 border border-sky-400/35 text-sky-200 px-2 py-1 font-bold flex items-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                Restore
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
