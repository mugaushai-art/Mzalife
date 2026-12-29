import React from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { formatAgeLabel, formatRand, getCurrentHouseLabel, SimState } from '../game/mylife';
import {
  ensureBirthTraits,
  getAddictionTier,
  getAllAddictionBars,
  getAngerTier,
  getTraitLevelLabel,
} from '../game/traitsAndAddiction';
import { CharacterPortrait } from './CharacterPortrait';
import { getActiveLifestyleHeaderData } from '../game/storylineEngine';
import { resolveEarnedAcademicInfo } from '../game/academicBursaryAndSrc';
import { buildPlayerIndividualProfile } from '../game/npcStatsSystem';
import {
  BODYGUARD_TIERS,
  type BodyguardTier,
  calculateDangerBreakdown,
  ensureDangerState,
  isHighOfficeSim,
  PROTECTION_ITEMS,
  type ProtectionItemId,
} from '../game/dangerAndThreatSystem';
import { GameCard, GamePill } from './shared/GameModalUI';

interface ProfileModalProps {
  sim: SimState;
  netWorth: number;
  jobLabel: string;
  onEditProfile: () => void;
  onViewLifeLog: () => void;
  onViewSkills: () => void;
  onOpenFamilyTree: () => void;
  onOpenAchievements?: () => void;
  achievementsCountOverride?: number;
  achievementsTotalOverride?: number;
  onStartRehab: () => void;
  onAttendNA: () => void;
  onHireBodyguards?: (tier: BodyguardTier) => void;
  onToggleProtection?: (itemId: ProtectionItemId) => void;
  onToggleLayLow?: () => void;
  onOpenPendingDanger?: () => void;
  onClose: () => void;
}

function barTone(val: number): string {
  if (val >= 70) return 'bg-emerald-500';
  if (val >= 40) return 'bg-amber-400';
  return 'bg-red-500';
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  sim,
  netWorth,
  jobLabel,
  onEditProfile,
  onViewLifeLog,
  onViewSkills,
  onOpenFamilyTree,
  onOpenAchievements,
  achievementsCountOverride,
  achievementsTotalOverride,
  onStartRehab,
  onAttendNA,
  onHireBodyguards,
  onToggleProtection,
  onToggleLayLow,
  onOpenPendingDanger,
  onClose,
}) => {
  const traits = ensureBirthTraits(sim);
  const bars = getAllAddictionBars(sim);
  const addTier = getAddictionTier(bars.total);
  const angerTier = getAngerTier(traits.anger);
  const houseLabel = getCurrentHouseLabel(sim);
  const inRehab = (sim.rehabMonthsRemaining ?? 0) > 0;
  const lifestyleHeader = getActiveLifestyleHeaderData(sim);
  const heatVal = Math.max(0, Math.min(100, Math.round(sim.heat ?? 0)));
  const hoodRepVal = Math.max(0, Math.min(100, Math.round(sim.streetCred ?? sim.reputation ?? 50)));
  const hungerVal = Math.max(0, Math.min(100, Math.round(sim.hunger ?? 0)));
  const stressVal = Math.max(0, Math.min(100, Math.round(sim.stressLevel ?? sim.stress ?? 20)));
  const energyVal = Math.max(0, 100 - stressVal);
  const gritMeter = lifestyleHeader?.meters.find((m) => m.label.toLowerCase().includes('grit'));
  const repMeter = lifestyleHeader?.meters.find((m) => m.label.toLowerCase().includes('rep'));
  const heatMeter = lifestyleHeader?.meters.find((m) => m.label.toLowerCase().includes('heat'));
  const academicInfo = resolveEarnedAcademicInfo(sim);

  const traitSummary = [
    { label: 'Addiction Proneness', val: traits.addictionProneness, emoji: '🧬' },
    { label: 'Willpower', val: traits.willpower, emoji: '💪' },
    { label: 'Charisma', val: traits.charisma, emoji: '✨' },
    { label: 'Luck', val: traits.luck, emoji: traits.luck > 80 ? '🍀' : traits.luck < 20 ? '🪞' : '🎲' },
    { label: 'Anger', val: traits.anger, emoji: traits.anger > 80 ? '🔥' : '😤' },
  ];

  const miniBars = [
    { label: 'Weed Addiction', emoji: '🚬', val: bars.weed },
    { label: 'Alcohol Addiction', emoji: '🍺', val: bars.alcohol },
    { label: 'Cigarette Addiction', emoji: '💨', val: bars.cigarette },
    { label: 'Tik / Coke Addiction', emoji: '⚠️', val: bars.hardDrug },
    { label: 'Gambling Addiction', emoji: '🎰', val: bars.gambling },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Character Profile"
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0D12] text-white"
    >
      {/* Top Bar */}
      <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-[#13161E]">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="text-sm font-black tracking-wide text-cyan-300">PROFILE &amp; TRAITS</div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Profile"
          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 max-w-[560px] w-full mx-auto">
        {/* Header Card: Name, Age, Gender, Location, Job, Net Worth */}
        <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 flex items-center gap-3.5">
          <div className="shrink-0 rounded-full ring-2 ring-cyan-400/40 overflow-hidden bg-[#232834]">
            {sim.appearance ? (
              <CharacterPortrait
                appearance={sim.appearance}
                age={sim.age}
                gender={sim.gender}
                happiness={sim.stats.happiness}
                inPrison={Boolean(sim.prison?.inPrison)}
                alive={sim.alive}
                size="md"
              />
            ) : (
              <div className="w-14 h-14 flex items-center justify-center text-3xl">🧑</div>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-lg font-black text-cyan-300 truncate">{sim.name}</div>
            <div className="text-xs text-white/75">
              {formatAgeLabel(sim.age, sim.months ?? 0)} · {sim.gender} · 🇿🇦 {sim.birthplace ?? sim.city}
            </div>
            <div className="text-xs text-white/80 font-semibold truncate">
              💼 {jobLabel} · 🏠 {houseLabel}
            </div>
            <div className="text-sm font-black text-emerald-400 tabular-nums pt-0.5">
              Net Worth: {formatRand(netWorth)}
            </div>
          </div>
        </div>

        {/* Education, Academic Level, Degree & Qualifications */}
        <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-white/60">
              🎓 Education &amp; Qualifications
            </div>
            {academicInfo.nqfLevel && (
              <span className="text-[10.5px] font-black px-2 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-400/35">
                NQF Level {academicInfo.nqfLevel}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-black/30 border border-white/10 p-2.5">
              <div className="text-[10px] font-bold uppercase text-white/50">Academic Level</div>
              <div className="text-[12.5px] font-black text-white mt-0.5 leading-snug">
                {academicInfo.academicLevel}
              </div>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/10 p-2.5">
              <div className="text-[10px] font-bold uppercase text-white/50">Primary Degree / Major</div>
              <div className="text-[12.5px] font-black text-cyan-300 mt-0.5 leading-snug">
                {academicInfo.primaryDegree || 'None yet'}
              </div>
            </div>
          </div>

          {academicInfo.disciplineLabel && (
            <div className="text-[11px] font-semibold text-white/75">
              📚 Field: <span className="text-white">{academicInfo.disciplineLabel}</span>
            </div>
          )}

          {academicInfo.activeStudyLabel && (
            <div className="rounded-xl bg-sky-500/15 border border-sky-400/35 px-3 py-2 text-[11.5px] font-bold text-sky-200 flex items-center justify-between gap-2">
              <span className="truncate">🏛️ Studying: {academicInfo.activeStudyLabel}</span>
              <span className="shrink-0 tabular-nums text-sky-300">
                {Math.round(sim.enrolledGrades ?? 50)}%
              </span>
            </div>
          )}

          {(sim.awardedBursary || sim.srcRole) && (
            <div className="flex flex-wrap gap-1.5">
              {sim.awardedBursary && (
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                  💸 Bursary: {sim.awardedBursary.name} ({sim.awardedBursary.shortCode})
                </span>
              )}
              {sim.srcRole && (
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-400/35">
                  🏛️ SRC {sim.srcRole}
                </span>
              )}
            </div>
          )}

          <div className="space-y-1.5 pt-0.5">
            <div className="text-[10.5px] font-bold uppercase tracking-wide text-white/50">
              Earned Qualifications ({academicInfo.qualifications.length})
            </div>
            {academicInfo.qualifications.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {academicInfo.qualifications.map((q) => (
                  <span
                    key={q.id}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/10 text-white border border-white/15"
                  >
                    {q.emoji} {q.name}{' '}
                    <span className="text-cyan-300 font-black">NQF {q.nqfLevel}</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-[11.5px] text-white/55 italic">
                {sim.universityDegree
                  ? `${sim.universityDegree} (completed)`
                  : 'No degrees or higher qualifications earned yet.'}
              </div>
            )}
          </div>
        </div>

        {/* Rehab Status Banner */}
        {inRehab && (
          <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 px-4 py-3 text-xs font-bold text-emerald-200">
            🏥 Currently in Rehab Recovery ({sim.rehabMonthsRemaining} month(s) left). Smoking, drinking, and gambling are blocked.
          </div>
        )}

        {/* Crash Out Alert */}
        {angerTier.crashOut && (
          <div className="rounded-2xl bg-red-600/25 border border-red-500/60 px-4 py-3 text-xs sm:text-sm font-black text-red-200 text-center">
            🔥 YOU ARE ABOUT TO CRASH OUT
          </div>
        )}

        {/* Middle: Status Bars */}
        <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white/60">
            Core Status &amp; Birth Traits
          </div>

          {[
            { label: 'Health', emoji: '❤️', val: sim.stats.health, cls: barTone(sim.stats.health), extra: '' },
            { label: 'Happiness', emoji: '😊', val: sim.stats.happiness, cls: barTone(sim.stats.happiness), extra: '' },
            { label: 'Smarts', emoji: '🧠', val: sim.stats.smarts, cls: barTone(sim.stats.smarts), extra: '' },
            { label: 'Looks', emoji: '✨', val: sim.stats.looks, cls: barTone(sim.stats.looks), extra: '' },
            {
              label: 'Anger',
              emoji: angerTier.crashOut ? '🔥' : '😤',
              val: traits.anger,
              cls: angerTier.barClass,
              extra: angerTier.crashOut ? 'CRASH OUT RISK' : angerTier.label,
            },
            {
              label: 'Luck',
              emoji: traits.luck > 80 ? '🍀' : traits.luck < 20 ? '🪞' : '🎲',
              val: traits.luck,
              cls: traits.luck > 80 ? 'bg-emerald-400' : traits.luck < 20 ? 'bg-rose-500' : 'bg-sky-400',
              extra: traits.luck > 80 ? 'Lucky Charm' : traits.luck < 20 ? 'Broken Mirror' : 'Average',
            },
            {
              label: 'Willpower',
              emoji: '💪',
              val: traits.willpower,
              cls: traits.willpower >= 65 ? 'bg-emerald-400' : traits.willpower <= 35 ? 'bg-orange-500' : 'bg-cyan-400',
              extra: getTraitLevelLabel(traits.willpower),
            },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <span>{row.emoji}</span>
                  <span>{row.label}</span>
                  {row.extra && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/10 text-white/80">
                      {row.extra}
                    </span>
                  )}
                </span>
                <span className="tabular-nums">{row.val}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${row.cls}`}
                  style={{ width: `${Math.max(0, Math.min(100, row.val))}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Individual Personality Traits & Extended Core Stats (matching NPC profiles) */}
        {(() => {
          const pProf = buildPlayerIndividualProfile({
            name: sim.name,
            age: sim.age,
            gender: sim.gender,
            stressLevel: sim.stressLevel,
            stress: sim.stress,
            stats: sim.stats,
            drugAddiction: bars.hardDrug,
            alcoholAddiction: bars.alcohol,
            gamblingAddiction: bars.gambling,
          });
          const extRows: { label: string; val: number; invert?: boolean }[] = [
            { label: 'Mental Health', val: pProf.coreStats.mentalHealth },
            { label: 'Energy', val: pProf.coreStats.energy },
            { label: 'Discipline', val: pProf.coreStats.discipline },
            { label: 'Kindness', val: pProf.coreStats.kindness },
            { label: 'Jealousy', val: pProf.coreStats.jealousy, invert: true },
            { label: 'Ambition', val: pProf.coreStats.ambition },
          ];
          if (sim.age >= 16) {
            extRows.push({ label: 'Fertility', val: pProf.coreStats.fertility });
          }
          return (
            <GameCard className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[16px] font-bold text-white leading-[1.35]">
                  Personality &amp; Mental Stats
                </div>
                <GamePill tone="neutral">Mood: {pProf.mood}</GamePill>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {pProf.traitTags.map((tag) => (
                  <GamePill key={tag} tone="neutral">
                    {tag}
                  </GamePill>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {extRows.map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between text-[#9AA3B2] font-semibold">
                      <span>{row.label}</span>
                      <span className="font-mono tabular-nums text-white">{row.val}%</span>
                    </div>
                    <div className="h-[6px] rounded-full bg-[#0F1115] border border-[#2A2E38] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barTone(row.invert ? 100 - row.val : row.val)}`}
                        style={{ width: `${Math.max(0, Math.min(100, row.val))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {pProf.mentalHealthState.conditions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[12px] text-[#9AA3B2]">Conditions:</span>
                  {pProf.mentalHealthState.conditions.map((cond) => (
                    <GamePill key={cond} tone="orange">
                      {cond}
                    </GamePill>
                  ))}
                </div>
              )}
            </GameCard>
          );
        })()}

        {/* Danger, Threats, Enemies & Protection System */}
        {(() => {
          const danger = calculateDangerBreakdown(sim, netWorth);
          const ds = ensureDangerState(sim);
          const activeEnemies = ds.enemies.filter((e) => e.active);
          const highOffice = isHighOfficeSim(sim);
          const activeProtLabels: string[] = [];
          if (ds.protection.bodyguardTier !== 'none' && ds.protection.bodyguardsAlive > 0) {
            activeProtLabels.push(`${ds.protection.bodyguardsAlive} Bodyguard${ds.protection.bodyguardsAlive > 1 ? 's' : ''}`);
          }
          if (ds.protection.secureEstate) activeProtLabels.push('Secure Estate');
          if (ds.protection.armouredCar) activeProtLabels.push('Armoured Car');
          if (ds.protection.firearmLicence) activeProtLabels.push('Firearm Licence');
          if (ds.protection.guardDogs) activeProtLabels.push('Guard Dogs');
          if (ds.protection.cctv) activeProtLabels.push('CCTV');
          if (ds.protection.panicButton) activeProtLabels.push('Panic Button');
          if (highOffice && ds.protection.sapsProtection) activeProtLabels.push('SAPS VIP');
          if (ds.protection.layingLow) activeProtLabels.push('Laying Low');

          const dangerBarColor =
            danger.totalDanger >= 75
              ? 'bg-red-500'
              : danger.totalDanger >= 50
              ? 'bg-orange-500'
              : danger.totalDanger >= 30
              ? 'bg-amber-400'
              : 'bg-emerald-500';

          const dangerPillTone =
            danger.totalDanger >= 60
              ? 'red'
              : danger.totalDanger >= 40
              ? 'orange'
              : danger.totalDanger >= 20
              ? 'yellow'
              : 'green';

          return (
            <GameCard accent={danger.totalDanger >= 40 ? 'red' : 'none'} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[16px] font-bold text-white leading-[1.35]">
                  ⚠️ Danger &amp; Security
                </div>
                <GamePill tone={dangerPillTone}>
                  {danger.riskCategory} · {danger.totalDanger}%
                </GamePill>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-semibold">
                  <span className="text-[#C7CDD6]">Danger Level</span>
                  <span className="font-mono tabular-nums text-white">{danger.totalDanger} / 100</span>
                </div>
                <div className="h-[6px] rounded-full bg-[#0F1115] border border-[#2A2E38] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${dangerBarColor}`}
                    style={{ width: `${Math.max(0, Math.min(100, danger.totalDanger))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[12px] text-[#9AA3B2]">
                  <span>Base Risk: {danger.baseDanger} · Protection: -{danger.protectionReduction}</span>
                  <span className="font-semibold text-[#22C55E] tabular-nums">
                    {formatRand(danger.monthlyProtectionCost)}/mo
                  </span>
                </div>
              </div>

              {/* Unresolved Danger Modal Resume Trigger */}
              {ds.pendingEvent && onOpenPendingDanger && (
                <button
                  type="button"
                  onClick={onOpenPendingDanger}
                  className="w-full rounded-[14px] bg-[#1F232E] hover:bg-[#262B38] border border-[#2A2E38] border-l-[3px] border-l-[#EF4444] p-3 text-left flex items-center justify-between gap-2 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-white truncate">
                      {ds.pendingEvent.title}
                    </div>
                    <div className="text-[12px] text-[#9AA3B2]">
                      Tap to respond to active threat event
                    </div>
                  </div>
                  <GamePill tone="red">Respond</GamePill>
                </button>
              )}

              {/* Active Threats */}
              {ds.activeThreats.length > 0 ? (
                <div className="space-y-2">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-[#9AA3B2]">
                    Active Threats
                  </div>
                  {ds.activeThreats.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-[14px] bg-[#1F232E] border border-[#2A2E38] border-l-[3px] border-l-[#EF4444] p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold text-white">{t.title}</span>
                        <GamePill tone={t.severity === 'Low' ? 'yellow' : t.severity === 'Medium' ? 'orange' : 'red'}>
                          {t.severity}
                        </GamePill>
                      </div>
                      <div className="text-[12px] text-[#9AA3B2]">
                        Stage {t.stage}/3 · Suspect: {t.enemyName}
                        {t.reportedToPolice ? ' · Reported to SAPS' : ''}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-[13px] text-[#9AA3B2]">
                  No active threats right now. Keep your guard up if your fame, wealth, or enemies rise.
                </div>
              )}

              {/* Active Enemies */}
              {activeEnemies.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-[#9AA3B2]">
                    Enemies ({activeEnemies.length})
                  </div>
                  <div className="space-y-2">
                    {activeEnemies.slice(0, 4).map((e) => (
                      <div
                        key={e.id}
                        className="rounded-[14px] bg-[#1F232E] border border-[#2A2E38] p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-white">
                            {e.name} ({e.role})
                          </span>
                          <GamePill tone={e.threatLevel === 'Low' ? 'yellow' : e.threatLevel === 'Medium' ? 'orange' : 'red'}>
                            {e.threatLevel}
                          </GamePill>
                        </div>
                        <div className="text-[12px] text-[#9AA3B2] leading-[1.4]">{e.reason}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Investigation & Aftermath */}
              {ds.activeInvestigation && !ds.activeInvestigation.resolved && (
                <div className="rounded-[14px] bg-[#1F232E] border border-[#2A2E38] border-l-[3px] border-l-[#3B82F6] px-3 py-2.5 text-[12px] text-[#C7CDD6]">
                  🚓 {ds.activeInvestigation.title} ({ds.activeInvestigation.progressPct}%)
                </div>
              )}
              {ds.partnerWantsMove && sim.partner && (
                <div className="rounded-[14px] bg-[#1F232E] border border-[#2A2E38] border-l-[3px] border-l-[#F59E0B] px-3 py-2.5 text-[12px] text-[#C7CDD6]">
                  💔 Your partner is scared after the attack and wants to move to a safer home.
                </div>
              )}
              {ds.mentalConditions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[12px] text-[#9AA3B2]">Aftermath:</span>
                  {ds.mentalConditions.map((cond) => (
                    <GamePill key={cond} tone="red">
                      {cond}
                    </GamePill>
                  ))}
                </div>
              )}

              {/* Protection Summary & Controls */}
              <div className="space-y-2.5 pt-2 border-t border-[#2A2E38]">
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#9AA3B2]">
                  Protection: {activeProtLabels.length > 0 ? activeProtLabels.join(', ') : 'None'}
                </div>

                {onHireBodyguards && (
                  <div className="grid grid-cols-2 gap-2">
                    {BODYGUARD_TIERS.map((tier) => {
                      const active = ds.protection.bodyguardTier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          disabled={!sim.alive}
                          onClick={() => onHireBodyguards(tier.id)}
                          className={`rounded-[14px] border px-3 py-2.5 text-left transition-colors ${
                            active
                              ? 'bg-[#1F232E] border-[#22C55E]/60 text-white'
                              : 'bg-[#1F232E] border-[#2A2E38] text-white/90 hover:bg-[#262B38]'
                          }`}
                        >
                          <div className="text-[12px] font-semibold truncate">{tier.label}</div>
                          <div className="text-[11px] text-[#9AA3B2] mt-0.5 tabular-nums">
                            {tier.monthlyCost > 0
                              ? `${formatRand(tier.monthlyCost)}/mo · -${tier.dangerReduction}`
                              : 'Free'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {onToggleProtection && (
                  <div className="grid grid-cols-2 gap-2">
                    {PROTECTION_ITEMS.filter((i) => !i.politicianOnly || highOffice).map((item) => {
                      const on = ds.protection[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={!sim.alive}
                          onClick={() => onToggleProtection(item.id)}
                          className={`rounded-[14px] border px-3 py-2.5 text-left transition-colors ${
                            on
                              ? 'bg-[#1F232E] border-[#22C55E]/60 text-white'
                              : 'bg-[#1F232E] border-[#2A2E38] text-white/90 hover:bg-[#262B38]'
                          }`}
                        >
                          <div className="text-[12px] font-semibold truncate">
                            {item.icon} {item.label.split(' ')[0]} {item.label.split(' ')[1] ?? ''}
                          </div>
                          <div className="text-[11px] text-[#9AA3B2] mt-0.5 tabular-nums">
                            {on
                              ? `Active (-${item.dangerReduction})`
                              : item.oneTimeCost > 0
                              ? `${formatRand(item.oneTimeCost)} · -${item.dangerReduction}`
                              : item.monthlyCost > 0
                              ? `${formatRand(item.monthlyCost)}/mo · -${item.dangerReduction}`
                              : `Free · -${item.dangerReduction}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {onToggleLayLow && (
                  <button
                    type="button"
                    disabled={!sim.alive}
                    onClick={onToggleLayLow}
                    className={`w-full rounded-[14px] border px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                      ds.protection.layingLow
                        ? 'bg-[#1F232E] border-[#F59E0B]/60 text-white'
                        : 'bg-[#1F232E] border-[#2A2E38] text-white/90 hover:bg-[#262B38]'
                    }`}
                  >
                    {ds.protection.layingLow
                      ? '🕶️ Laying Low Active (-14 Danger) · Resume Public Life'
                      : '🕶️ Lay Low / Stay Out of Spotlight (-14 Danger)'}
                  </button>
                )}
              </div>
            </GameCard>
          );
        })()}

        {/* Street, Lifestyle & Vitals (moved off main screen) */}
        <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white/60">
            Street, Lifestyle &amp; Vitals
          </div>
          {[
            {
              label: gritMeter ? gritMeter.label.replace(/\s+\d+%$/, '') : 'Mzansi Grit',
              emoji: '🛡️',
              val: gritMeter ? Math.max(0, Math.min(100, Math.round(gritMeter.value))) : Math.min(100, Math.round((traits.willpower + sim.stats.health) / 2)),
              cls: 'bg-emerald-500',
            },
            {
              label: repMeter ? repMeter.label.replace(/\s+\d+%$/, '') : 'Hood Rep',
              emoji: '👑',
              val: repMeter ? Math.max(0, Math.min(100, Math.round(repMeter.value))) : hoodRepVal,
              cls: 'bg-amber-400',
            },
            {
              label: heatMeter ? heatMeter.label.replace(/\s+\d+%$/, '') : 'Police Heat',
              emoji: '🚨',
              val: heatMeter ? Math.max(0, Math.min(100, Math.round(heatMeter.value))) : heatVal,
              cls: heatVal >= 60 ? 'bg-red-500' : heatVal >= 30 ? 'bg-amber-400' : 'bg-emerald-500',
            },
            {
              label: 'Hunger',
              emoji: '🍔',
              val: hungerVal,
              cls: hungerVal >= 70 ? 'bg-red-500' : hungerVal >= 40 ? 'bg-amber-400' : 'bg-emerald-500',
            },
            {
              label: 'Energy',
              emoji: '⚡',
              val: energyVal,
              cls: barTone(energyVal),
            },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <span>{row.emoji}</span>
                  <span>{row.label}</span>
                </span>
                <span className="tabular-nums">{row.val}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${row.cls}`}
                  style={{ width: `${Math.max(0, Math.min(100, row.val))}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Addiction Master Bar + 5 Separate Mini-Bars */}
        <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-white/70">
              Addiction Status (Avg of 5)
            </div>
            <span className={`text-[10.5px] font-black px-2 py-0.5 rounded-lg border ${addTier.colorClass}`}>
              {addTier.label}
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm font-black">
              <span>Main Addiction Bar</span>
              <span className={`tabular-nums ${addTier.textClass}`}>{bars.total}%</span>
            </div>
            <div className="h-3.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${addTier.barClass}`}
                style={{ width: `${Math.max(0, Math.min(100, bars.total))}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {miniBars.map((m) => {
              const t = getAddictionTier(m.val);
              return (
                <div key={m.label} className="rounded-xl bg-black/30 border border-white/10 p-2.5 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="truncate">
                      {m.emoji} {m.label}
                    </span>
                    <span className={`tabular-nums ${t.textClass}`}>{m.val}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${t.barClass}`}
                      style={{ width: `${Math.max(0, Math.min(100, m.val))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              disabled={!sim.alive}
              onClick={onStartRehab}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black disabled:opacity-40"
            >
              🏥 Go To Rehab (R20k)
            </button>
            <button
              type="button"
              disabled={!sim.alive}
              onClick={onAttendNA}
              className="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black disabled:opacity-40"
            >
              🤝 NA Meeting (Free)
            </button>
          </div>
        </div>

        {/* Bottom: Personality Traits Summary */}
        <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white/60">
            Personality Traits Summary
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {traitSummary.map((tr) => {
              const lvl = getTraitLevelLabel(tr.val);
              const badgeCls =
                lvl === 'HIGH'
                  ? 'border-amber-400/40 text-amber-300 bg-amber-500/10'
                  : lvl === 'LOW'
                  ? 'border-cyan-400/40 text-cyan-300 bg-cyan-500/10'
                  : 'border-white/20 text-white/80 bg-white/5';
              return (
                <div key={tr.label} className={`rounded-xl border p-2.5 ${badgeCls}`}>
                  <div className="text-[11px] font-bold">
                    {tr.emoji} {tr.label}
                  </div>
                  <div className="text-xs font-black mt-0.5 tabular-nums">
                    {lvl} ({tr.val})
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pb-4">
          <button
            type="button"
            disabled={!sim.alive}
            onClick={onEditProfile}
            className="py-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold disabled:opacity-40"
          >
            ✏️ Edit Profile
          </button>
          <button
            type="button"
            onClick={onViewLifeLog}
            className="py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-bold"
          >
            📜 View Life Log
          </button>
          <button
            type="button"
            onClick={onViewSkills}
            className="py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold"
          >
            📊 View Skills
          </button>
          <button
            type="button"
            disabled={!sim.alive}
            onClick={onOpenFamilyTree}
            className="py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold disabled:opacity-40"
          >
            🌳 Family Tree
          </button>
          {onOpenAchievements && (
            <button
              type="button"
              onClick={onOpenAchievements}
              className="col-span-2 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-bold"
            >
              🏆 Achievements (
              {achievementsCountOverride ?? (sim.unlockedAchievements ?? []).length}
              {achievementsTotalOverride ? `/${achievementsTotalOverride}` : ''})
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
