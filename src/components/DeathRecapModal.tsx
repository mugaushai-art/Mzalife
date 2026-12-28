import React, { useState } from 'react';
import { ArrowLeft, GitBranch, RotateCcw, ScrollText, Users, Volume2, X } from 'lucide-react';
import {
  buildDeathRecapSummary,
  formatAgeLabel,
  formatRand,
  getSocialClassProfile,
  SimState,
} from '../game/mylife';
import { MAX_REWARDED_ADS_PER_DAY } from '../game/adsMediation';
import { calculateLegacyScore, computeEstateSettlement } from '../game/generationalLegacy';
import { DeathSoundId } from '../game/sound';

interface DeathRecapModalProps {
  sim: SimState;
  initialView?: 'recap' | 'tree';
  moneyEarned?: number;
  deathSound: DeathSoundId;
  customDeathSoundUrl: string;
  onSelectDeathSound: (id: DeathSoundId) => void;
  onChangeCustomDeathSoundUrl: (url: string) => void;
  onPlayDeathSound: () => void;
  onRestartNewLife: () => void;
  onReincarnateChild: () => void;
  rewardedAdsRemaining?: number;
  onWatchReviveAd?: () => void;
  onViewLifeLog?: () => void;
  onClose?: () => void;
}

export const DeathRecapModal: React.FC<DeathRecapModalProps> = ({
  sim,
  initialView = 'recap',
  moneyEarned,
  deathSound,
  customDeathSoundUrl,
  onSelectDeathSound,
  onChangeCustomDeathSoundUrl,
  onPlayDeathSound,
  onRestartNewLife,
  onReincarnateChild,
  rewardedAdsRemaining = 0,
  onWatchReviveAd,
  onViewLifeLog,
  onClose,
}) => {
  const [view, setView] = useState<'recap' | 'tree'>(initialView);
  const recap = buildDeathRecapSummary(sim);
  const kidsCount = Math.max(
    sim.kidsCount ?? 0,
    (sim.contacts ?? []).filter((c) => c.group === 'Kids').length
  );
  const houses = sim.ownedHouses ?? [];
  const shops = sim.ownedShops ?? [];
  const estate = computeEstateSettlement({
    cashZar: sim.money,
    housesCount: houses.length,
    housesValueZar: houses.reduce((s, h) => s + (h.price ?? 0), 0),
    businessesCount: shops.length,
    businessesValueZar: shops.reduce((s, b) => s + ((b as any).price ?? (b as any).value ?? 0), 0),
    kidsCount,
    hasPartner: Boolean(sim.partner),
    will: sim.legacyPlan,
  });
  const inheritanceMoney = estate.heirShareZar;
  const legacyScore = calculateLegacyScore({
    netWorthZar: estate.grossEstateZar,
    age: sim.age,
    generation: sim.generation ?? 1,
    achievementsCount: (sim.unlockedAchievements ?? []).length,
    kidsCount,
    fame: Math.max(sim.actorFame ?? 0, sim.musicFame ?? 0),
    businessesCount: shops.length,
    propertiesCount: houses.length,
    educationLevelBonus: sim.universityDegree ? 300 : sim.matricTier === 'BACHELOR' ? 150 : 0,
    hasPoliticalOffice: Boolean(sim.politicalOffice),
    hasCriminalRecord: Boolean(sim.hasCriminalRecord),
  });
  const fameVal = Math.max(sim.actorFame ?? 0, sim.musicFame ?? 0);
  const displayMoneyEarned = Math.max(0, moneyEarned ?? 0);

  const handleCustomFile = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  // Family tree modal when alive
  if (sim.alive && view === 'tree') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Family Tree"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
      >
        <div className="w-full max-w-md max-h-[92dvh] rounded-[26px] bg-[#111116]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white">
          <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-[17px] font-bold tracking-tight flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-[#60A5FA]" />
                <span>Family Tree</span>
              </h2>
              <p className="text-[11px] text-white/60">
                Generation {sim.generation ?? 1} Lineage · South Africa 🇿🇦
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white/75 hover:text-white flex items-center justify-center shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </header>

          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-3 journal-scroll">
            {recap.familyTreeWithSelf.map((member, idx) => {
              const cls = getSocialClassProfile(member.socialClass);
              return (
                <div
                  key={member.id}
                  className={`rounded-[18px] border-[0.5px] p-3.5 space-y-1.5 ${
                    member.alive
                      ? 'bg-[#22C55E]/10 border-[#4ADE80]/35'
                      : 'bg-white/[0.05] border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#60A5FA]">
                      Generation {member.generation}
                    </span>
                    <span
                      className={`text-[10.5px] font-semibold ${
                        member.alive ? 'text-[#4ADE80]' : 'text-white/55'
                      }`}
                    >
                      {member.alive
                        ? `Alive · Age ${member.ageDied}`
                        : `R.I.P. · Age ${formatAgeLabel(member.ageDied, member.monthsDied).replace('Age ', '')}`}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    {cls.emoji} {member.name}
                  </div>
                  {member.parentNote && (
                    <div className="text-[11px] text-[#93C5FD]">{member.parentNote}</div>
                  )}
                  <div className="text-[11px] text-white/70 flex flex-wrap gap-x-2 gap-y-0.5 tabular-nums">
                    <span>
                      {cls.label} · {member.birthplace}
                    </span>
                    <span>·</span>
                    <span className="text-[#4ADE80] font-mono">{formatRand(member.finalMoney)}</span>
                  </div>
                  {!member.alive && member.deathCause && (
                    <div className="text-[11px] text-[#FCA5A5]">Cause: {member.deathCause}</div>
                  )}
                  {idx < recap.familyTreeWithSelf.length - 1 && (
                    <div className="pt-1 text-center text-[11px] text-white/35">↓ Parent of</div>
                  )}
                </div>
              );
            })}
          </div>

          {onClose && (
            <footer className="px-5 py-3.5 border-t border-white/15 shrink-0 bg-[#0E0E13]">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-white/15 hover:bg-white/25 border border-white/25 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Close
              </button>
            </footer>
          )}
        </div>
      </div>
    );
  }

  // FULL-SCREEN BLACK DEATH SCREEN (BitLife style)
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Death Screen"
      className="fixed inset-0 z-50 bg-black text-white flex flex-col overflow-y-auto"
    >
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-between p-5 gap-4">
        {view === 'tree' ? (
          <>
            <div className="flex items-center gap-2 border-b border-white/15 pb-3">
              <button
                type="button"
                onClick={() => setView('recap')}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-base font-extrabold">Family Tree</h2>
                <p className="text-[11px] text-white/60">Generation {sim.generation ?? 1}</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 journal-scroll">
              {recap.familyTreeWithSelf.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl bg-white/[0.06] border border-white/15 p-3.5 space-y-1"
                >
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#FF6AA1]">Gen {member.generation}</span>
                    <span className="text-white/60">Age {member.ageDied}</span>
                  </div>
                  <div className="text-sm font-extrabold">{member.name}</div>
                  {member.deathCause && (
                    <div className="text-xs text-red-300">Cause: {member.deathCause}</div>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* RIP HEADER */}
            <div className="text-center space-y-2 pt-3">
              <div className="text-5xl leading-none select-none">🪦</div>
              <div className="text-4xl font-black tracking-[0.2em] text-white">RIP</div>
              <h1 className="text-2xl font-extrabold text-[#FF2D78] tracking-tight">
                {sim.name}
              </h1>
              <div className="inline-flex flex-col items-center gap-1 rounded-2xl bg-white/[0.05] border border-white/15 px-5 py-3 w-full">
                <div className="text-sm font-bold text-white">
                  Age: <span className="text-[#FF6AA1]">{sim.age}</span>
                </div>
                <div className="text-sm font-semibold text-red-300">
                  Cause of Death: {sim.deathCause ?? 'Old Age'}
                </div>
              </div>
            </div>

            {/* LIFE SUMMARY */}
            <div className="rounded-2xl bg-[#121218] border border-white/15 p-4 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white/60 text-center">
                Life Summary
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 text-center">
                  <div className="text-[11px] text-white/60">💰 Money Earned</div>
                  <div className="text-sm font-extrabold text-emerald-400 tabular-nums mt-0.5">
                    {formatRand(displayMoneyEarned)}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 text-center">
                  <div className="text-[11px] text-white/60">💼 Jobs Had</div>
                  <div className="text-sm font-extrabold text-white tabular-nums mt-0.5">
                    {recap.totals.jobs}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 text-center">
                  <div className="text-[11px] text-white/60">👶 Kids</div>
                  <div className="text-sm font-extrabold text-pink-300 tabular-nums mt-0.5">
                    {kidsCount}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 text-center">
                  <div className="text-[11px] text-white/60">⭐ Fame</div>
                  <div className="text-sm font-extrabold text-amber-300 tabular-nums mt-0.5">
                    {fameVal}%
                  </div>
                </div>
              </div>
            </div>

            {/* ESTATE & LEGACY SCORE CARD */}
            <div className="rounded-2xl bg-[#121218] border border-amber-400/30 p-3.5 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#FACC15]">🏛️ Estate &amp; Legacy Score</span>
                <span className="font-black text-amber-300 tabular-nums">{legacyScore.toLocaleString('en-ZA')} pts</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Gross Estate</span>
                <span className="font-bold text-white tabular-nums">{formatRand(estate.grossEstateZar)}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Executor Fee (3.5%)</span>
                <span className="font-bold text-rose-300 tabular-nums">-{formatRand(estate.executorFeeZar)}</span>
              </div>
              {estate.estateDutyZar > 0 && (
                <div className="flex justify-between text-white/70">
                  <span>SA Estate Duty (20% &gt; R3.5M)</span>
                  <span className="font-bold text-rose-300 tabular-nums">-{formatRand(estate.estateDutyZar)}</span>
                </div>
              )}
              <div className="flex justify-between text-white/85 pt-1 border-t border-white/10">
                <span>Next Gen Inheritance</span>
                <span className="font-black text-emerald-300 tabular-nums">{formatRand(inheritanceMoney)}</span>
              </div>
              <div className="text-[10px] text-white/55">{estate.familyDisputeSummary}</div>
            </div>

            {/* DEATH SOUND PICKER */}
            <div className="rounded-2xl bg-[#121218] border border-white/15 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-white/80">🔊 Death Sound</span>
                <button
                  type="button"
                  onClick={onPlayDeathSound}
                  className="rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1 text-[11px] font-bold flex items-center gap-1"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Replay</span>
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'sad_trombone', label: 'Sad Trombone' },
                    { id: 'church_bell', label: 'Church Bell' },
                    { id: 'custom_voice', label: 'Custom Voice' },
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
                          : 'bg-white/[0.06] border-white/15 text-white/75 hover:bg-white/15'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {deathSound === 'custom_voice' && (
                <div className="space-y-1.5">
                  <input
                    type="url"
                    value={customDeathSoundUrl.startsWith('data:') ? '' : customDeathSoundUrl}
                    onChange={(e) => onChangeCustomDeathSoundUrl(e.target.value)}
                    placeholder="Paste audio URL (.mp3 / .wav)..."
                    className="w-full rounded-xl bg-black border border-white/20 px-3 py-1.5 text-xs text-white placeholder:text-white/40"
                  />
                  <label className="block w-full text-center rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 py-1.5 text-[11px] font-bold cursor-pointer">
                    📁 Upload Custom Audio
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleCustomFile}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>
          </>
        )}

        {/* ACTION BUTTONS */}
        <div className="space-y-2 pb-2">

          <button
            type="button"
            onClick={onRestartNewLife}
            className="w-full rounded-full bg-[#FF2D78] hover:bg-[#e6246a] text-white py-3.5 px-4 text-sm font-black flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(255,45,120,0.4)] active:scale-[0.98] transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again / New Life</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onViewLifeLog) onViewLifeLog();
              else if (onClose) onClose();
            }}
            className="w-full rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white py-3 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ScrollText className="w-4 h-4" />
            <span>View Life Log</span>
          </button>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              type="button"
              onClick={onReincarnateChild}
              className="rounded-full bg-white/[0.06] hover:bg-white/12 border border-white/15 py-2 px-3 text-[11px] font-semibold text-white/85 truncate"
            >
              👶 Next Gen (+{formatRand(inheritanceMoney)})
            </button>
            <button
              type="button"
              onClick={() => setView((v) => (v === 'tree' ? 'recap' : 'tree'))}
              className="rounded-full bg-white/[0.06] hover:bg-white/12 border border-white/15 py-2 px-3 text-[11px] font-semibold text-white/85 flex items-center justify-center gap-1"
            >
              <Users className="w-3.5 h-3.5" />
              <span>{view === 'tree' ? 'Back to RIP' : 'Family Tree'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
