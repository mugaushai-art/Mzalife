import React, { useMemo } from 'react';
import { ChevronLeft, X } from 'lucide-react';
import {
  MZANSI_ACHIEVEMENT_CATEGORIES,
  MZANSI_ACHIEVEMENTS,
  loadPersistedMzansiAchievements,
} from '../game/mzansiAchievements';
import type { AchievementDef } from '../game/achievements';
import type { SimState } from '../game/mylife';

interface AchievementToastBannerProps {
  achievement: Pick<AchievementDef, 'title' | 'description' | 'emoji' | 'category'>;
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
            <div className="text-[11px] font-bold leading-snug text-amber-500 truncate">
              🏆 Achievement Unlocked! {achievement.title}
            </div>
            <div className="text-[10.5px] opacity-80 truncate">{achievement.description}</div>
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
  unlockedIdsOverride?: string[];
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  sim: _sim,
  unlockedIdsOverride,
  onClose,
}) => {
  const unlockedSet = useMemo(() => {
    const ids = unlockedIdsOverride ?? loadPersistedMzansiAchievements().unlockedIds;
    return new Set(ids);
  }, [unlockedIdsOverride]);

  const unlockedCount = useMemo(
    () => MZANSI_ACHIEVEMENTS.filter((a) => unlockedSet.has(a.id)).length,
    [unlockedSet]
  );

  const grouped = useMemo(
    () =>
      MZANSI_ACHIEVEMENT_CATEGORIES.map((category) => ({
        category,
        items: MZANSI_ACHIEVEMENTS.filter((a) => a.category === category),
      })),
    []
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ACHIEVEMENTS"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full max-w-lg h-[100dvh] sm:h-[90dvh] sm:rounded-2xl bg-white text-[#111827] flex flex-col overflow-hidden shadow-2xl">
        {/* Top header: back arrow left, ACHIEVEMENTS center, total unlocked number badge right */}
        <header className="shrink-0 bg-[#1B6EC2] text-white px-3 py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <h2 className="text-[17px] font-extrabold tracking-wide uppercase text-center flex-1">
            ACHIEVEMENTS
          </h2>

          <div
            className="min-w-[40px] h-8 px-2.5 rounded-full bg-white text-[#1B6EC2] text-sm font-extrabold flex items-center justify-center tabular-nums shrink-0 shadow-sm"
            aria-label={`${unlockedCount} unlocked`}
          >
            {unlockedCount}
          </div>
        </header>

        {/* Yellow bar under header: X of Y achievements earned */}
        <div className="shrink-0 bg-[#FACC15] text-[#111827] px-4 py-2 text-center text-[13px] font-bold border-b border-[#EAB308]">
          {unlockedCount} of {MZANSI_ACHIEVEMENTS.length} achievements earned
        </div>

        {/* Scrollable list grouped by grey category headers */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-white">
          {grouped.map(({ category, items }) => (
            <section key={category}>
              <div className="bg-[#E5E7EB] text-[#374151] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wider border-y border-[#D1D5DB]">
                {category}
              </div>
              <div className="divide-y divide-[#E5E7EB]">
                {items.map((ach) => {
                  const unlocked = unlockedSet.has(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className="px-4 py-3 flex items-center gap-3 bg-white"
                    >
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                          unlocked
                            ? 'bg-[#EFF6FF] border border-[#BFDBFE]'
                            : 'bg-[#F3F4F6] grayscale opacity-45'
                        }`}
                        aria-hidden="true"
                      >
                        {ach.emoji}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-[14px] font-bold leading-tight truncate ${
                            unlocked ? 'text-[#0B5FA5]' : 'text-[#6B7280]'
                          }`}
                        >
                          {ach.title}
                        </div>
                        <div
                          className={`text-[12px] leading-snug mt-0.5 ${
                            unlocked ? 'text-[#4B5563]' : 'text-[#9CA3AF]'
                          }`}
                        >
                          {ach.description}
                        </div>
                      </div>

                      {unlocked && (
                        <span
                          className="text-lg shrink-0"
                          aria-label="Unlocked"
                          title="Earned"
                        >
                          ✅
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
