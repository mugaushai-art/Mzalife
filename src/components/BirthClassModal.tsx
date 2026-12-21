import React from 'react';
import {
  formatAgeLabel,
  formatRand,
  getPersonEmoji,
  getSkinToneBucket,
  getSocialClassProfile,
  RaceBackground,
  SimState,
  SkinToneBucket,
  STARTING_AGE_OPTIONS,
} from '../game/mylife';
import { ensureBirthTraits, getTraitLevelLabel } from '../game/traitsAndAddiction';

interface BirthClassModalProps {
  sim: SimState;
  onSelectLook?: (tone: SkinToneBucket, race: RaceBackground) => void;
  onSelectStartingAge?: (age: number, months: number) => void;
  onStartLife: () => void;
}

const LOOK_OPTIONS: { tone: SkinToneBucket; race: RaceBackground; label: string; dot: string }[] = [
  { tone: 'light', race: 'White', label: 'Light', dot: 'bg-[#F1C27D]' },
  { tone: 'brown', race: 'Coloured', label: 'Brown', dot: 'bg-[#C68B59]' },
  { tone: 'dark', race: 'Black', label: 'Dark', dot: 'bg-[#5C3824]' },
];

export const BirthClassModal: React.FC<BirthClassModalProps> = ({
  sim,
  onSelectLook,
  onSelectStartingAge,
  onStartLife,
}) => {
  const cls = getSocialClassProfile(sim.socialClass);
  const currentBucket = getSkinToneBucket(sim.appearance?.skinTone, sim.playerRace);

  const classAccent =
    cls.id === 'RICH'
      ? 'bg-[#FBBF24]/20 text-[#FDE68A] border-[#FBBF24]/40'
      : cls.id === 'MIDDLE'
      ? 'bg-[#3B82F6]/20 text-[#BFDBFE] border-[#60A5FA]/40'
      : 'bg-[#EF4444]/20 text-[#FECACA] border-[#F87171]/40';

  const moneyAccent =
    cls.id === 'RICH'
      ? 'text-[#4ADE80]'
      : cls.id === 'MIDDLE'
      ? 'text-[#93C5FD]'
      : 'text-[#FCA5A5]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="New Life Birth Screen"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div className="w-full max-w-[375px] max-h-[92dvh] overflow-y-auto journal-scroll rounded-[24px] bg-[#121216]/90 backdrop-blur-xl border-[0.5px] border-white/20 px-5 py-5 shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col items-center text-center gap-3 animate-choice-slide-up">
        <div className="text-4xl leading-none select-none" aria-hidden="true">
          {cls.emoji}
        </div>

        <span
          className={`rounded-full border-[0.5px] px-3 py-0.5 text-[11px] font-bold tracking-wider ${classAccent}`}
        >
          CLASS: {cls.shortLabel}
        </span>

        <h2 className="text-[19px] font-bold text-white leading-snug tracking-tight">
          {sim.parentNote
            ? `Generation ${sim.generation ?? 2}: ${sim.parentNote}`
            : cls.birthHeadline}
        </h2>

        <p className="text-xs text-white/70">
          {getPersonEmoji(sim.playerRace, sim.gender, sim.appearance?.skinTone)} {sim.name} · {sim.gender} ·{' '}
          {formatAgeLabel(sim.age, sim.months)} 🇿🇦
        </p>

        {/* Starting Age Selector */}
        {onSelectStartingAge && (
          <div className="w-full space-y-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/55">
              Choose Starting Age (+5 Months per step)
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {STARTING_AGE_OPTIONS.map((opt, idx) => {
                const selected = sim.age === opt.age && (sim.months ?? 0) === opt.months;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectStartingAge(opt.age, opt.months)}
                    className={`rounded-[12px] py-1.5 px-2 border text-left transition-all ${
                      idx === STARTING_AGE_OPTIONS.length - 1 ? 'col-span-2' : ''
                    } ${
                      selected
                        ? 'bg-[#22C55E]/25 border-[#4ADE80] text-white shadow-[0_4px_12px_rgba(34,197,94,0.2)]'
                        : 'bg-white/[0.04] border-white/12 text-white/75 hover:bg-white/[0.1]'
                    }`}
                  >
                    <div className="text-[11.5px] font-bold leading-tight">{opt.label}</div>
                    <div className="text-[9.5px] text-white/55 leading-tight mt-0.5">{opt.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Skin Tone / Look Selector */}
        {onSelectLook && (
          <div className="w-full space-y-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/55">
              Choose Your Look
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {LOOK_OPTIONS.map((opt) => {
                const selected = currentBucket === opt.tone;
                const emoji = getPersonEmoji(opt.race, sim.gender);
                return (
                  <button
                    key={opt.tone}
                    type="button"
                    onClick={() => onSelectLook(opt.tone, opt.race)}
                    className={`rounded-[14px] py-2 px-2 border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      selected
                        ? 'bg-white/18 border-white/50 text-white shadow-[0_4px_12px_rgba(255,255,255,0.12)]'
                        : 'bg-white/[0.04] border-white/12 text-white/70 hover:bg-white/[0.1]'
                    }`}
                  >
                    <span className="text-base leading-none">{emoji}</span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Starting Profile Summary */}
        <div className="w-full rounded-[18px] bg-white/[0.06] border-[0.5px] border-white/15 p-3.5 text-left space-y-2">
          <div className="flex items-center justify-between text-xs gap-2">
            <span className="text-white/55">Birthplace</span>
            <span className="font-semibold text-white">{sim.birthplace ?? cls.birthplace}</span>
          </div>
          <div className="flex items-center justify-between text-xs gap-2">
            <span className="text-white/55">House</span>
            <span className="font-semibold text-white">{sim.startingHouse ?? cls.houseName}</span>
          </div>
          <p className="text-[11px] text-white/60 leading-snug border-t border-white/10 pt-1.5">
            {cls.houseDescription}
          </p>
          <div className="flex items-center justify-between text-xs gap-2 border-t border-white/10 pt-1.5">
            <span className="text-white/55">
              {sim.parentNote ? 'Inherited Wealth (20%)' : 'Starting Money'}
            </span>
            <span className={`font-mono font-bold tabular-nums ${moneyAccent}`}>
              {formatRand(sim.money)}
            </span>
          </div>
        </div>

        {/* Starting Stats */}
        <div className="w-full grid grid-cols-4 gap-1.5 text-center">
          <div className="rounded-[14px] bg-white/[0.05] border border-white/10 py-2 px-1">
            <div className="text-[10px] text-white/55">❤️ Health</div>
            <div className="text-xs font-bold text-white tabular-nums mt-0.5">{sim.stats.health}%</div>
          </div>
          <div className="rounded-[14px] bg-white/[0.05] border border-white/10 py-2 px-1">
            <div className="text-[10px] text-white/55">😊 Happy</div>
            <div className="text-xs font-bold text-white tabular-nums mt-0.5">{sim.stats.happiness}%</div>
          </div>
          <div className="rounded-[14px] bg-white/[0.05] border border-white/10 py-2 px-1">
            <div className="text-[10px] text-white/55">🧠 Smarts</div>
            <div className="text-xs font-bold text-white tabular-nums mt-0.5">{sim.stats.smarts}%</div>
          </div>
          <div className="rounded-[14px] bg-white/[0.05] border border-white/10 py-2 px-1">
            <div className="text-[10px] text-white/55">✨ Looks</div>
            <div className="text-xs font-bold text-white tabular-nums mt-0.5">{sim.stats.looks}%</div>
          </div>
        </div>

        {/* Birth Personality Traits */}
        {(() => {
          const bt = ensureBirthTraits(sim);
          const apLabel = getTraitLevelLabel(bt.addictionProneness);
          return (
            <div className="w-full rounded-[16px] bg-black/35 border border-white/12 p-3 text-left space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                🧬 Hidden Birth Traits Unlocked
              </div>
              <div className="text-[11px] text-white/85 leading-snug">
                Addiction Proneness:{' '}
                <span className={bt.addictionProneness >= 65 ? 'text-orange-300 font-bold' : 'text-emerald-300 font-bold'}>
                  {bt.addictionProneness} ({apLabel})
                </span>{' '}
                · Anger: <span className="font-bold">{bt.anger}</span> · Luck:{' '}
                <span className="font-bold">
                  {bt.luck} {bt.luck > 80 ? '🍀' : bt.luck < 20 ? '🪞' : ''}
                </span>{' '}
                · Willpower: <span className="font-bold">{bt.willpower}</span> · Charisma:{' '}
                <span className="font-bold">{bt.charisma}</span>
              </div>
              {bt.addictionProneness >= 70 && (
                <div className="text-[10.5px] font-bold text-amber-300">
                  ⚠️ High Addictive Personality — be careful with drugs, alcohol &amp; gambling!
                </div>
              )}
            </div>
          );
        })()}

        <button
          type="button"
          onClick={onStartLife}
          className="w-full mt-1 rounded-full bg-white text-[#111111] hover:bg-white/90 py-3 px-5 text-sm font-bold shadow-[0_8px_24px_rgba(255,255,255,0.18)] active:scale-[0.98] transition-all"
        >
          Start Living 🇿🇦
        </button>
      </div>
    </div>
  );
};
