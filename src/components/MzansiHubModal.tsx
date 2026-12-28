import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CemeteryEntry,
  CustomContentStore,
  MzansiThemeMode,
  MzansiUserPrefs,
  SA_FREE_CHALLENGES,
  SA_HEIRLOOMS,
  SA_RIBBONS,
  SA_SCAVENGER_HUNTS,
} from '../game/integrationSystems';

export type MzansiHubView =
  | 'HUB'
  | 'HEIRLOOMS'
  | 'RIBBONS'
  | 'COLLECTIBLES'
  | 'CEMETERY'
  | 'CUSTOM'
  | 'THEMES'
  | 'HELP';

interface MzansiHubModalProps {
  initialView?: MzansiHubView;
  heirloomsOwned: string[];
  lastHeirloomClaimDate?: string | null;
  awardedRibbons: string[];
  jobsHeldCount: number;
  unlockedAchievementsCount: number;
  totalAchievementsCount: number;
  cemetery: CemeteryEntry[];
  customContent: CustomContentStore;
  prefs: MzansiUserPrefs;
  onClaimHeirloom: () => { ok: boolean; msg: string };
  onUpdateCustomContent: (next: CustomContentStore) => void;
  onUpdatePrefs: (next: MzansiUserPrefs) => void;
  onShareLifeStory: () => void;
  onRequestNewLife: () => void;
  onOpenSaveManager: () => void;
  onClose: () => void;
}

export const MzansiHubModal: React.FC<MzansiHubModalProps> = ({
  initialView = 'HUB',
  heirloomsOwned,
  lastHeirloomClaimDate,
  awardedRibbons,
  jobsHeldCount,
  unlockedAchievementsCount,
  totalAchievementsCount,
  cemetery,
  customContent,
  prefs,
  onClaimHeirloom,
  onUpdateCustomContent,
  onUpdatePrefs,
  onShareLifeStory,
  onRequestNewLife,
  onOpenSaveManager,
  onClose,
}) => {
  const [view, setView] = useState<MzansiHubView>(initialView);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [cityInput, setCityInput] = useState('');
  const [personInput, setPersonInput] = useState('');
  const [teamInput, setTeamInput] = useState('');

  const todayKey = new Date().toISOString().slice(0, 10);
  const alreadyClaimed = lastHeirloomClaimDate === todayKey;
  const ribbonSet = new Set(awardedRibbons);
  const heirloomSet = new Set(heirloomsOwned);

  const rowBtn =
    'w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-white/10 active:bg-white/15 border-b border-white/10 transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mzansi Life Hub"
      onClick={onClose}
      className="fixed inset-0 z-[65] flex items-center justify-center p-3 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] max-h-[90dvh] rounded-[20px] bg-[#12141A] border border-white/15 text-white shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between gap-2 px-3 py-3 bg-[#1E3A8A] border-b border-white/15">
          {view !== 'HUB' ? (
            <button
              type="button"
              onClick={() => {
                setView('HUB');
                setFeedback(null);
              }}
              aria-label="Back to Hub"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          ) : (
            <div className="w-8 shrink-0" />
          )}
          <h2 className="text-[14.5px] font-black uppercase tracking-wide truncate text-center flex-1">
            {view === 'HUB'
              ? 'Mzansi Life Hub'
              : view === 'HEIRLOOMS'
              ? 'Daily Heirlooms'
              : view === 'RIBBONS'
              ? `Ribbons (${ribbonSet.size}/${SA_RIBBONS.length})`
              : view === 'COLLECTIBLES'
              ? 'Free Collectibles'
              : view === 'CEMETERY'
              ? `Cemetery (${cemetery.length})`
              : view === 'CUSTOM'
              ? 'Custom Mzansi'
              : view === 'THEMES'
              ? 'Themes & Controls'
              : 'Help & Disclaimer'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Hub"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {feedback && (
            <div className="m-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 px-3 py-2 text-[12px] font-semibold text-emerald-100 text-center break-words">
              {feedback}
            </div>
          )}

          {view === 'HUB' && (
            <div className="pb-3">
              <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50 bg-white/[0.04]">
                My Lives (100% Free &amp; Offline)
              </div>
              <button type="button" onClick={onRequestNewLife} className={rowBtn}>
                <span className="text-lg">🌱</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">New Life</div>
                  <div className="text-[11px] text-white/55 truncate">Save this life and start fresh</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
              <button type="button" onClick={onOpenSaveManager} className={rowBtn}>
                <span className="text-lg">💾</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Save / Lives in Progress</div>
                  <div className="text-[11px] text-white/55 truncate">Manage or load saved lives</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onShareLifeStory();
                  setFeedback('Life story copied to clipboard!');
                }}
                className={rowBtn}
              >
                <span className="text-lg">📋</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Share Life Story</div>
                  <div className="text-[11px] text-white/55 truncate">Copy your Life Log text offline</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>

              <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50 bg-white/[0.04]">
                Collectibles
              </div>
              <button type="button" onClick={() => setView('HEIRLOOMS')} className={rowBtn}>
                <span className="text-lg">🗝️</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Heirlooms (Free Daily)</div>
                  <div className="text-[11px] text-white/55 truncate">
                    {heirloomSet.size}/{SA_HEIRLOOMS.length} collected · {alreadyClaimed ? 'Claimed today' : 'Ready to claim!'}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
              <button type="button" onClick={() => setView('RIBBONS')} className={rowBtn}>
                <span className="text-lg">🎀</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Ribbons ({ribbonSet.size}/{SA_RIBBONS.length})</div>
                  <div className="text-[11px] text-white/55 truncate">Awarded at death based on your life</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
              <button type="button" onClick={() => setView('COLLECTIBLES')} className={rowBtn}>
                <span className="text-lg">🏆</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Careers, Challenges &amp; Free Packs</div>
                  <div className="text-[11px] text-white/55 truncate">
                    Achievements {unlockedAchievementsCount}/{totalAchievementsCount} · Careers {jobsHeldCount}/80
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>

              <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50 bg-white/[0.04]">
                Stats &amp; Custom
              </div>
              <button type="button" onClick={() => setView('CEMETERY')} className={rowBtn}>
                <span className="text-lg">🪦</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Cemetery ({cemetery.length})</div>
                  <div className="text-[11px] text-white/55 truncate">Past lives &amp; ribbons</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
              <button type="button" onClick={() => setView('CUSTOM')} className={rowBtn}>
                <span className="text-lg">🇿🇦</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Custom Cities, People &amp; Teams</div>
                  <div className="text-[11px] text-white/55 truncate">Add local SA towns, names &amp; clubs</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>

              <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/50 bg-white/[0.04]">
                Preferences &amp; Help
              </div>
              <button type="button" onClick={() => setView('THEMES')} className={rowBtn}>
                <span className="text-lg">🎨</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Themes &amp; Play Toggles</div>
                  <div className="text-[11px] text-white/55 truncate">Light · Dark · Mzansi Green/Gold (all free)</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
              <button type="button" onClick={() => setView('HELP')} className={rowBtn}>
                <span className="text-lg">❓</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold">Help &amp; Disclaimer</div>
                  <div className="text-[11px] text-white/55 truncate">All characters &amp; events are fictional</div>
                </div>
                <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
              </button>
            </div>
          )}

          {view === 'HEIRLOOMS' && (
            <div className="p-3 space-y-3">
              <button
                type="button"
                disabled={alreadyClaimed}
                onClick={() => {
                  const res = onClaimHeirloom();
                  setFeedback(res.msg);
                }}
                className="w-full min-h-[44px] rounded-xl bg-[#22C55E] disabled:opacity-45 hover:bg-[#16A34A] text-white text-[13.5px] font-bold"
              >
                {alreadyClaimed ? 'Daily Heirloom Claimed Today' : 'Claim Free Daily Heirloom'}
              </button>
              <div className="space-y-1.5">
                {SA_HEIRLOOMS.map((hl) => {
                  const owned = heirloomSet.has(hl.id);
                  return (
                    <div
                      key={hl.id}
                      className={`rounded-xl px-3 py-2 border flex items-center gap-2.5 ${
                        owned ? 'bg-amber-500/10 border-amber-400/35' : 'bg-white/[0.03] border-white/10 opacity-50'
                      }`}
                    >
                      <span className="text-xl shrink-0">{hl.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-bold truncate">{owned ? hl.name : '???'}</div>
                        <div className="text-[10.5px] text-white/60 truncate">
                          {owned ? `${hl.rarity} · R${hl.valueZar.toLocaleString('en-ZA')}` : `${hl.rarity} · Unfound`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === 'RIBBONS' && (
            <div className="p-3 grid grid-cols-2 gap-2">
              {SA_RIBBONS.map((r) => {
                const unlocked = ribbonSet.has(r.id);
                return (
                  <div
                    key={r.id}
                    className={`rounded-xl p-2.5 border text-left ${
                      unlocked ? 'bg-emerald-500/15 border-emerald-400/40' : 'bg-white/[0.03] border-white/10 opacity-50'
                    }`}
                  >
                    <div className="text-lg leading-none">{r.emoji}</div>
                    <div className="text-[11.5px] font-bold mt-1 truncate">{r.name}</div>
                    <div className="text-[10px] text-white/60 leading-snug">{r.desc}</div>
                  </div>
                );
              })}
            </div>
          )}

          {view === 'COLLECTIBLES' && (
            <div className="p-3 space-y-3 text-[12px]">
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 space-y-1">
                <div className="font-bold text-[#FACC15]">Free Careers &amp; Content</div>
                <div className="text-white/75">Careers held: {jobsHeldCount} / 80</div>
                <div className="text-white/75">Achievements: {unlockedAchievementsCount} / {totalAchievementsCount}</div>
                <div className="text-white/75">All job paths &amp; expansions are 100% free — no purchases ever.</div>
              </div>
              <div className="space-y-1.5">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/50">Challenges</div>
                {SA_FREE_CHALLENGES.map((ch) => (
                  <div key={ch.id} className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
                    <div className="font-bold">{ch.title}</div>
                    <div className="text-[11px] text-white/60">{ch.desc}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/50">Scavenger Hunts</div>
                {SA_SCAVENGER_HUNTS.map((sc) => (
                  <div key={sc.id} className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2">
                    <div className="font-bold">{sc.title}</div>
                    <div className="text-[11px] text-white/60">{sc.hint}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'CEMETERY' && (
            <div className="p-3 space-y-2">
              {cemetery.length === 0 ? (
                <p className="text-center text-[12.5px] text-white/60 py-6">
                  No past lives yet. Complete a life to earn a ribbon in the Cemetery!
                </p>
              ) : (
                cemetery.map((entry) => (
                  <div key={entry.id} className="rounded-xl bg-white/[0.05] border border-white/10 p-3 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold truncate">{entry.name}</span>
                      <span className="text-[11px] font-bold text-[#FACC15] shrink-0">
                        {entry.ribbonEmoji} {entry.ribbonName}
                      </span>
                    </div>
                    <div className="text-[11px] text-white/65 truncate">
                      Age {entry.age} · {entry.city} · {entry.jobTitle}
                    </div>
                    <div className="text-[11px] font-mono text-emerald-300">
                      Net worth: R{Math.round(entry.netWorthZar).toLocaleString('en-ZA')}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {view === 'CUSTOM' && (
            <div className="p-3 space-y-3 text-[12px]">
              <div className="space-y-1.5">
                <div className="font-bold">Custom SA Cities / Towns</div>
                <div className="flex gap-1.5">
                  <input
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    placeholder="e.g. Ermelo"
                    className="flex-1 min-w-0 rounded-lg bg-black/40 border border-white/20 px-2.5 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = cityInput.trim();
                      if (!val) return;
                      onUpdateCustomContent({
                        ...customContent,
                        cities: Array.from(new Set([...customContent.cities, val])),
                      });
                      setCityInput('');
                      setFeedback(`Added custom city: ${val}`);
                    }}
                    className="px-3 rounded-lg bg-[#2563EB] font-bold shrink-0"
                  >
                    Add
                  </button>
                </div>
                {customContent.cities.length > 0 && (
                  <div className="text-[11px] text-white/70 break-words">
                    Saved: {customContent.cities.join(', ')}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="font-bold">Custom People Names</div>
                <div className="flex gap-1.5">
                  <input
                    value={personInput}
                    onChange={(e) => setPersonInput(e.target.value)}
                    placeholder="e.g. Karabo Dlamini"
                    className="flex-1 min-w-0 rounded-lg bg-black/40 border border-white/20 px-2.5 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = personInput.trim();
                      if (!val) return;
                      onUpdateCustomContent({
                        ...customContent,
                        people: Array.from(new Set([...customContent.people, val])),
                      });
                      setPersonInput('');
                      setFeedback(`Added custom name: ${val}`);
                    }}
                    className="px-3 rounded-lg bg-[#2563EB] font-bold shrink-0"
                  >
                    Add
                  </button>
                </div>
                {customContent.people.length > 0 && (
                  <div className="text-[11px] text-white/70 break-words">
                    Saved: {customContent.people.join(', ')}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="font-bold">Custom Local Sports Teams</div>
                <div className="flex gap-1.5">
                  <input
                    value={teamInput}
                    onChange={(e) => setTeamInput(e.target.value)}
                    placeholder="e.g. Mbombela United"
                    className="flex-1 min-w-0 rounded-lg bg-black/40 border border-white/20 px-2.5 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = teamInput.trim();
                      if (!val) return;
                      onUpdateCustomContent({
                        ...customContent,
                        teams: Array.from(new Set([...customContent.teams, val])),
                      });
                      setTeamInput('');
                      setFeedback(`Added custom team: ${val}`);
                    }}
                    className="px-3 rounded-lg bg-[#2563EB] font-bold shrink-0"
                  >
                    Add
                  </button>
                </div>
                {customContent.teams.length > 0 && (
                  <div className="text-[11px] text-white/70 break-words">
                    Saved: {customContent.teams.join(', ')}
                  </div>
                )}
              </div>
            </div>
          )}

          {view === 'THEMES' && (
            <div className="p-3 space-y-3 text-[12.5px]">
              <div className="space-y-1.5">
                <div className="font-bold text-white/80">Choose Theme (All Free)</div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'light', label: 'Light Mode' },
                      { id: 'dark', label: 'Dark Mode' },
                      { id: 'mzansi', label: 'Mzansi Mode' },
                    ] as Array<{ id: MzansiThemeMode; label: string }>
                  ).map((t) => {
                    const active = prefs.themeMode === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          onUpdatePrefs({ ...prefs, themeMode: t.id });
                          setFeedback(`Switched to ${t.label}.`);
                        }}
                        className={`min-h-[42px] rounded-xl border text-[11px] font-bold px-2 ${
                          active
                            ? t.id === 'mzansi'
                              ? 'bg-[#007A4D] border-[#FFB612] text-[#FFB612]'
                              : 'bg-[#FACC15] border-[#FACC15] text-black'
                            : 'bg-white/[0.06] border-white/15 text-white/80'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="font-bold text-white/80">Gameplay Toggles</div>
                {(
                  [
                    { key: 'vibration', label: 'Vibration / Haptics' },
                    { key: 'autoScrollLog', label: 'Auto-scroll Life Log' },
                    { key: 'showAchievementToasts', label: 'Show Achievement Toasts' },
                    { key: 'confirmBeforeGrowAge', label: 'Confirm before Grow Age' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      onUpdatePrefs({ ...prefs, [item.key]: !prefs[item.key] })
                    }
                    className="w-full rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold text-left">{item.label}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-black shrink-0 ${
                        prefs[item.key] ? 'bg-[#22C55E] text-white' : 'bg-white/15 text-white/60'
                      }`}
                    >
                      {prefs[item.key] ? 'ON' : 'OFF'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {view === 'HELP' && (
            <div className="p-3.5 space-y-2.5 text-[12.5px] text-white/80 leading-relaxed">
              <div className="font-bold text-white text-[14px]">How to Play Mzansi Life</div>
              <p>
                Tap <strong>+ GROW Age</strong> to advance your life. Events queue one at a time so
                you never miss a family milestone, health check, school choice, or surprise twist.
              </p>
              <p>
                Study qualifications in Activities or Jobs to unlock skilled South African careers.
                Everything is 100% free and playable offline.
              </p>
              <div className="rounded-xl bg-white/[0.05] border border-white/15 p-3 text-[11.5px] text-white/70">
                <strong>Disclaimer:</strong> All characters, families, schools, news lines, and
                events in Mzansi Life are entirely fictional.
              </div>
            </div>
          )}
        </div>

        {/* Sticky Done Footer */}
        <div className="shrink-0 p-2.5 border-t border-white/15 bg-[#12141A]">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[42px] rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-black text-[13px] font-black"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
