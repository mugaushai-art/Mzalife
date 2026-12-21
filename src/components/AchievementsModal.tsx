import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  AchievementCategory,
  AchievementDef,
  SA_ACHIEVEMENTS,
} from '../game/achievements';
import { SimState } from '../game/mylife';

interface AchievementToastBannerProps {
  achievement: AchievementDef;
  isBlack: boolean;
  onOpen: () => void;
  onDismiss: () => void;
}

export const AchievementToastBanner: React.FC<AchievementToastBannerProps> = ({
  achievement,
  isBlack,
  onOpen,
  onDismiss,
}) => {
  return (
    <div
      className="fixed top-2 left-0 right-0 z-50 px-3 flex justify-center pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div
        className={`pointer-events-auto w-full max-w-md rounded-2xl border shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl px-3 py-2.5 flex items-center gap-2.5 animate-news-slide-down ${
          isBlack
            ? 'bg-[#171612]/95 border-amber-400/50 text-white'
            : 'bg-amber-50/95 border-amber-500/45 text-[#111111]'
        }`}
      >
        <button
          type="button"
          onClick={onOpen}
          className="flex-1 min-w-0 flex items-center gap-2.5 text-left"
        >
          <span
            className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/35 flex items-center justify-center text-base shrink-0"
            aria-hidden="true"
          >
            {achievement.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              🏆 Achievement · {achievement.category}
            </div>
            <div className="text-xs font-bold truncate leading-snug">
              {achievement.title} — {achievement.description}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          aria-label="Dismiss achievement notification"
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isBlack
              ? 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              : 'bg-black/8 text-black/60 hover:bg-black/15 hover:text-black'
          }`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

interface AchievementsModalProps {
  sim: SimState;
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ sim, onClose }) => {
  const [filter, setFilter] = useState<'All' | AchievementCategory>('All');
  const [search, setSearch] = useState('');
  const unlockedSet = new Set(sim.unlockedAchievements ?? []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SA_ACHIEVEMENTS.filter((a) => (filter === 'All' ? true : a.category === filter)).filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [filter, search]);

  const unlockedCount = SA_ACHIEVEMENTS.filter((a) => unlockedSet.has(a.id)).length;
  const pct = Math.round((unlockedCount / Math.max(1, SA_ACHIEVEMENTS.length)) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Achievements"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90dvh] rounded-[26px] bg-[#131419]/95 backdrop-blur-xl border border-amber-400/25 shadow-[0_24px_75px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[17px] font-extrabold tracking-tight">
                🏆 Achievements ({unlockedCount} / {SA_ACHIEVEMENTS.length})
              </h2>
              <p className="text-[11px] text-white/65">
                100 milestones across 10 real-world South African life categories
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Achievements"
              className="w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white flex items-center justify-center shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10.5px] font-mono tabular-nums text-amber-300">
              <span>Completion</span>
              <span>{pct}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </header>

        <div className="px-4 pt-3 pb-2 space-y-2 shrink-0 border-b border-white/10">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 100 achievements..."
              className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-white/45"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 journal-scroll">
            {(['All', ...ACHIEVEMENT_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                  filter === cat
                    ? 'bg-amber-400 text-black'
                    : 'bg-white/[0.07] border border-white/15 text-white/75 hover:bg-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 pb-5 pt-2.5 space-y-2 journal-scroll">
          {filtered.map((ach) => {
            const unlocked = unlockedSet.has(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-3 rounded-2xl border flex items-center gap-3 transition-colors ${
                  unlocked
                    ? 'bg-amber-500/15 border-amber-400/45 text-white'
                    : 'bg-white/[0.04] border-white/10 text-white/55'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                    unlocked ? 'bg-amber-400/25 border border-amber-300/40' : 'bg-white/5'
                  }`}
                >
                  {ach.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold truncate">{ach.title}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                        unlocked
                          ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/35'
                          : 'bg-white/8 text-white/45'
                      }`}
                    >
                      {unlocked ? 'Unlocked ✓' : ach.category}
                    </span>
                  </div>
                  <div className="text-xs opacity-80">{ach.description}</div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-xs text-white/50">No matching achievements found.</p>
          )}
        </div>
      </div>
    </div>
  );
};
