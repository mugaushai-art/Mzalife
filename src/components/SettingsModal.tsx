import React from 'react';
import { Volume2, X } from 'lucide-react';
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
  onClose,
}) => {
  const memberPricing = getLocalizedMemberPricing(effectiveRegion);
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
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-[24px] bg-[#15151B] border border-white/20 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.85)] text-white space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-extrabold flex items-center gap-2">
            <span>⚙️</span>
            <span>Settings</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Settings"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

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
    </div>
  );
};
