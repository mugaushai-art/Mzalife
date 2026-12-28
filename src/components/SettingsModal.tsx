import React, { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, Volume2, X } from 'lucide-react';
import {
  getLocalizedMemberPricing,
  MAX_REWARDED_ADS_PER_DAY,
  PlayerRegionCode,
  SA_MEMBER_TITLE,
} from '../game/adsMediation';
import { GameLanguageMode } from '../game/saSlang';
import { DeathSoundId } from '../game/sound';

interface SettingsModalProps {
  theme: 'black' | 'white';
  isMuted: boolean;
  deathSound: DeathSoundId;
  customDeathSoundUrl: string;
  languageMode: GameLanguageMode;
  regionOverride: PlayerRegionCode | null;
  effectiveRegion: PlayerRegionCode;
  rewardedAdsRemaining: number;
  onChangeLanguage: (mode: GameLanguageMode) => void;
  onChangeRegionOverride: (region: PlayerRegionCode | null) => void;
  onWatchCashAd: () => void;
  onToggleTheme: () => void;
  onToggleMute: () => void;
  onSelectDeathSound: (id: DeathSoundId) => void;
  onChangeCustomDeathSoundUrl: (url: string) => void;
  onTestDeathSound: () => void;
  onOpenSaveManager?: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  theme,
  isMuted,
  deathSound,
  customDeathSoundUrl,
  languageMode,
  regionOverride,
  effectiveRegion,
  rewardedAdsRemaining,
  onChangeLanguage,
  onChangeRegionOverride,
  onWatchCashAd,
  onToggleTheme,
  onToggleMute,
  onSelectDeathSound,
  onChangeCustomDeathSoundUrl,
  onTestDeathSound,
  onOpenSaveManager,
  onClose,
}) => {
  const memberPricing = getLocalizedMemberPricing(effectiveRegion);
  const swipeStartYRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const poppedByBackRef = useRef(false);
  const pushedHistoryRef = useRef(false);

  const handleExit = useCallback(() => {
    onClose();
  }, [onClose]);

  // Android back button (popstate) & Escape key support
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.history.pushState({ ...(window.history.state ?? {}), settingsModal: true }, '');
      pushedHistoryRef.current = true;
    } catch {
      pushedHistoryRef.current = false;
    }

    const onPopState = () => {
      poppedByBackRef.current = true;
      handleExit();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleExit();
      }
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
      if (
        pushedHistoryRef.current &&
        !poppedByBackRef.current &&
        window.history.state &&
        window.history.state.settingsModal
      ) {
        try {
          window.history.back();
        } catch {
          // Ignore restricted iframe history errors
        }
      }
    };
  }, [handleExit]);

  const handleTouchStartHeader = (e: React.TouchEvent) => {
    swipeStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEndHeader = (e: React.TouchEvent) => {
    const startY = swipeStartYRef.current;
    swipeStartYRef.current = null;
    if (startY === null) return;
    const endY = e.changedTouches[0]?.clientY ?? startY;
    if (endY - startY > 60) {
      handleExit();
    }
  };

  const handleTouchStartBody = (e: React.TouchEvent) => {
    if ((scrollRef.current?.scrollTop ?? 0) <= 0) {
      swipeStartYRef.current = e.touches[0]?.clientY ?? null;
    } else {
      swipeStartYRef.current = null;
    }
  };

  const handleTouchEndBody = (e: React.TouchEvent) => {
    const startY = swipeStartYRef.current;
    swipeStartYRef.current = null;
    if (startY === null) return;
    const endY = e.changedTouches[0]?.clientY ?? startY;
    if ((scrollRef.current?.scrollTop ?? 0) <= 0 && endY - startY > 95) {
      handleExit();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeCustomDeathSoundUrl(reader.result);
        onSelectDeathSound('custom_voice');
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      onClick={handleExit}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] max-h-[90vh] flex flex-col rounded-[24px] bg-[#15151B] border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.85)] text-white overflow-hidden"
      >
        {/* Sticky Top Bar with [< Back], Title, and Big [X] */}
        <div
          onTouchStart={handleTouchStartHeader}
          onTouchEnd={handleTouchEndHeader}
          className="shrink-0 bg-[#15151B] border-b border-white/15 px-3 pt-2 pb-3 select-none"
        >
          {/* Swipe-down indicator handle */}
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/25" aria-hidden="true" />
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleExit}
              aria-label="Back to Game"
              className="min-h-[42px] px-3 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 flex items-center gap-1 text-xs font-extrabold text-white transition-all"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.75]" />
              <span>Back</span>
            </button>

            <h3 className="text-sm font-extrabold flex items-center gap-1.5 text-center truncate">
              <span>⚙️</span>
              <span className="truncate">Mzansi Life</span>
            </h3>

            <button
              type="button"
              onClick={handleExit}
              aria-label="Close Settings"
              className="w-11 h-11 shrink-0 rounded-full bg-black/85 hover:bg-black active:scale-95 border-2 border-white/30 flex items-center justify-center text-white shadow-lg transition-all"
            >
              <X className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Scrollable Settings Content */}
        <div
          ref={scrollRef}
          onTouchStart={handleTouchStartBody}
          onTouchEnd={handleTouchEndBody}
          className="flex-1 overflow-y-auto p-4 space-y-4 overscroll-contain"
        >
          {/* Display & Sound Toggles */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-[14px] bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 py-2.5 px-3 text-xs font-bold text-left"
            >
              <div className="text-white/55 text-[10px]">Theme</div>
              <div className="mt-0.5">{theme === 'black' ? '🌙 Dark Mode' : '☀️ Light Mode'}</div>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              className="rounded-[14px] bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 py-2.5 px-3 text-xs font-bold text-left"
            >
              <div className="text-white/55 text-[10px]">Game Audio</div>
              <div className="mt-0.5">{isMuted ? '🔇 Muted' : '🔊 Sound On'}</div>
            </button>
          </div>

          {/* Save Manager */}
          {onOpenSaveManager && (
            <button
              type="button"
              onClick={onOpenSaveManager}
              className="w-full rounded-[14px] bg-[#FACC15]/15 hover:bg-[#FACC15]/25 border border-[#FACC15]/35 py-2.5 px-3 text-xs font-extrabold text-[#FACC15] flex items-center justify-between"
            >
              <span>💾 Save Manager (Slots, Backups, Import/Export)</span>
              <span className="text-[10px] opacity-80">OPEN →</span>
            </button>
          )}

          {/* Language Mode (SA Slang stays intact; Simple adds inline hints) */}
          <div className="rounded-[18px] bg-white/[0.05] border border-white/15 p-3 space-y-2">
            <div className="text-xs font-extrabold text-[#FACC15]">🌍 Language (Money stays in Rand R)</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'en_sa', label: 'English (SA)' },
                  { id: 'en_simple', label: 'English (Simple)' },
                ] as const
              ).map((opt) => {
                const active = languageMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeLanguage(opt.id)}
                    className={`min-h-[40px] rounded-xl border px-2 text-[11px] font-bold transition-colors ${
                      active
                        ? 'bg-[#FACC15] border-[#FACC15] text-[#1A1303]'
                        : 'bg-white/[0.06] border-white/15 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <div className="text-[10.5px] text-white/55">
              English (Simple) adds plain hints like Spaza (corner shop) &amp; Kota (sandwich).
            </div>
          </div>

          {/* Store Region & Local Ad/Price Geo-Targeting */}
          <div className="rounded-[18px] bg-white/[0.05] border border-white/15 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-extrabold text-emerald-300">📍 Store Region &amp; Ads</span>
              <span className="font-bold text-white/85">
                {memberPricing.flag} {memberPricing.monthlyLabel}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: null, label: 'Auto' },
                  { id: 'ZA', label: '🇿🇦 SA' },
                  { id: 'US', label: '🇺🇸 USA' },
                  { id: 'GB', label: '🇬🇧 UK' },
                  { id: 'CA', label: '🇨🇦 Canada' },
                  { id: 'ROW', label: '🌍 Global' },
                ] as const
              ).map((opt) => {
                const active = regionOverride === opt.id;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => onChangeRegionOverride(opt.id)}
                    className={`min-h-[36px] rounded-lg border text-[10.5px] font-bold ${
                      active
                        ? 'bg-emerald-500 border-emerald-400 text-[#052E16]'
                        : 'bg-white/[0.06] border-white/15 text-white/75 hover:bg-white/15'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <div className="text-[10px] text-white/55 flex items-center justify-between gap-2">
              <span>{SA_MEMBER_TITLE}: {memberPricing.monthlyLabel}</span>
            </div>
          </div>

          {/* Death Sound Choice */}
          <div className="rounded-[18px] bg-white/[0.05] border border-white/15 p-3 space-y-2.5">
            <div className="text-xs font-extrabold text-[#FF6AA1]">💀 Death Sound</div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'sad_trombone', label: '🎺 Sad Trombone' },
                  { id: 'church_bell', label: '🔔 Church Bell' },
                  { id: 'custom_voice', label: '🎙️ Custom Voice' },
                ] as const
              ).map((opt) => {
                const active = deathSound === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectDeathSound(opt.id)}
                    className={`rounded-xl border py-2 px-1.5 text-[11px] font-bold text-center transition-colors ${
                      active
                        ? 'bg-[#FF2D78] border-[#FF2D78] text-white'
                        : 'bg-white/[0.06] border-white/15 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {deathSound === 'custom_voice' && (
              <div className="space-y-2 pt-1">
                <input
                  type="url"
                  value={customDeathSoundUrl.startsWith('data:') ? '' : customDeathSoundUrl}
                  onChange={(e) => onChangeCustomDeathSoundUrl(e.target.value)}
                  placeholder="Paste audio URL (.mp3 / .wav)..."
                  className="w-full rounded-xl bg-black/40 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF2D78]"
                />
                <label className="block w-full text-center rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 py-2 px-3 text-[11px] font-bold cursor-pointer">
                  📁 Upload Voice / Audio File
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                {customDeathSoundUrl && (
                  <div className="text-[10.5px] text-emerald-300 text-center">
                    ✓ Custom audio loaded
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onTestDeathSound}
              className="w-full rounded-full bg-[#FF2D78] hover:bg-[#e6246a] py-2 px-4 text-xs font-black text-white flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(255,45,120,0.35)] active:scale-[0.98] transition-all"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Test Death Sound</span>
            </button>
          </div>
        </div>

        {/* Sticky Bottom Exit Button */}
        <div className="shrink-0 bg-[#15151B] border-t border-white/15 p-3">
          <button
            type="button"
            onClick={handleExit}
            className="w-full min-h-[50px] rounded-2xl bg-[#FACC15] hover:bg-yellow-300 active:scale-[0.98] text-black text-sm font-black tracking-wide shadow-[0_8px_24px_rgba(250,204,21,0.3)] transition-all"
          >
            Done - Back to Game
          </button>
        </div>
      </div>
    </div>
  );
};

