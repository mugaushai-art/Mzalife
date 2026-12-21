import React, { useRef, useState } from 'react';
import {
  ensurePrisonDetails,
  EscapeMethodId,
  formatPrisonSentenceLeft,
  formatRand,
  PrisonGangId,
  PrisonInmate,
  PrisonTabActionId,
  SimState,
} from '../game/mylife';

type PrisonSubMenu = 'main' | 'work' | 'socialize' | 'trouble' | 'escape';

interface PrisonModalProps {
  sim: SimState;
  onTabAction: (action: PrisonTabActionId) => void;
  onServeFive: () => void;
  onParole: () => void;
  onBigJoeChoice: (choice: 'give_food' | 'fight' | 'give_money' | 'snitch') => void;
  onSocializeInmate: (inmateId: PrisonInmate['id'], mode: 'talk' | 'befriend' | 'gift') => void;
  onJoinGang: (choice: PrisonGangId | 'Stay Solo') => void;
  onBossJob: (accept: boolean) => void;
  onGangOrder: (fightNow: boolean) => void;
  onEscapeMethod: (method: EscapeMethodId) => void;
  onResolveStoryChoice?: (logId: string, choiceId: string) => void;
  onClose: () => void;
}

export const PrisonModal: React.FC<PrisonModalProps> = ({
  sim,
  onTabAction,
  onServeFive,
  onParole,
  onBigJoeChoice,
  onSocializeInmate,
  onJoinGang,
  onBossJob,
  onGangOrder,
  onEscapeMethod,
  onResolveStoryChoice,
  onClose,
}) => {
  const [subMenu, setSubMenu] = useState<PrisonSubMenu>('main');
  const [escapeInfoCollapsed, setEscapeInfoCollapsed] = useState(false);
  const escapeMethodsRef = useRef<HTMLDivElement | null>(null);

  if (!sim.prison || !sim.prison.inPrison) return null;
  const prison = ensurePrisonDetails({ ...sim.prison });
  const pendingPrisonStory = sim.logs.find((l) => l.pendingChoice?.eventKey.startsWith('psl_'));
  const facility = (prison.facilityName ?? 'POLLSMOOR').toUpperCase();
  const security = prison.securityLevel ?? 'MAXIMUM';
  const sentenceLeftText = formatPrisonSentenceLeft(prison);
  const commissary = prison.commissaryMoney ?? 0;
  const strength = prison.strength ?? 45;
  const inHospital = (prison.hospitalMonthsLeft ?? 0) > 0;
  const inSolitary = (prison.solitaryMonthsLeft ?? 0) > 0;
  const blockedFromActions = inHospital || inSolitary;
  const inmates = prison.inmates ?? [];
  const blockLabel = prison.prisonGang
    ? prison.prisonGang
    : prison.staySolo
    ? 'Solo Inmate'
    : 'General Block';

  const isMonthsLeftFormat = /mo left$/i.test(sentenceLeftText);
  const sentenceTopLine = isMonthsLeftFormat
    ? sentenceLeftText.replace(/\s*left$/i, '')
    : sentenceLeftText;

  const handleHeaderBack = () => {
    if (subMenu === 'escape') {
      setSubMenu('trouble');
    } else if (subMenu !== 'main') {
      setSubMenu('main');
    } else {
      onClose();
    }
  };

  return (
    <div
      id="prison-panel"
      aria-label="Prison Screen"
      className="relative w-full flex-1 min-h-0 bg-[#0F172A] text-white overflow-y-auto overflow-x-hidden p-3 box-border flex flex-col gap-3 journal-scroll"
    >
      {/* Header Bar inside Panel (#1E3A8A, 44px, rounded 12px) */}
      <div className="shrink-0 flex flex-col gap-1.5 w-full">
        <div className="h-[44px] w-full rounded-[12px] bg-[#1E3A8A] px-3 flex items-center gap-2 box-border">
          <button
            type="button"
            onClick={handleHeaderBack}
            className="text-[14px] font-bold text-white whitespace-nowrap shrink-0 active:opacity-75"
          >
            &lt; Back
          </button>
          <div className="flex-1 min-w-0 text-center text-[12px] sm:text-[13px] font-bold text-white truncate px-1">
            PRISON: {facility} - SECURITY: {security}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Prison Screen"
            className="text-[18px] leading-none font-bold text-white w-7 h-7 flex items-center justify-center shrink-0 active:opacity-75"
          >
            ✕
          </button>
        </div>
        <div className="text-[12px] text-[#94A3B8] truncate px-1">
          Charge: {prison.charge}
        </div>
      </div>

      {/* Player Card (Avatar 56x56 orange #F97316, NO stats on right) */}
      <div className="shrink-0 w-full rounded-[12px] bg-[#1E293B] p-3 flex items-center gap-3 box-border">
        <div
          aria-hidden="true"
          className="w-[56px] h-[56px] rounded-[12px] bg-[#F97316] flex items-center justify-center text-[28px] leading-none shrink-0"
        >
          👤
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
          <div className="text-[16px] font-bold text-white whitespace-nowrap truncate leading-snug">
            {sim.name}
          </div>
          <div className="text-[12px] text-[#94A3B8] truncate leading-snug">
            {blockLabel}
            {prison.hasProtection ? ' • Protected' : ''}
          </div>
          <div className="text-[12px] text-white whitespace-nowrap tabular-nums leading-snug">
            Strength {strength} • Respect {prison.respect}%
          </div>
        </div>
      </div>

      {/* Stats Grid: 4 boxes on wide screens, 2x2 on <=380px phones (ZERO truncation) */}
      <div className="prison-stats shrink-0">
        <div className="bg-[#1E293B] rounded-[10px] py-2 px-1 text-center min-w-0 overflow-hidden">
          <div className="text-[9.5px] sm:text-[10px] font-bold text-[#94A3B8] uppercase tracking-[0.5px] whitespace-nowrap">
            SENTENCE
          </div>
          <div className="text-[14px] font-bold text-white whitespace-nowrap leading-tight mt-0.5 tabular-nums">
            {sentenceTopLine}
          </div>
          {isMonthsLeftFormat && (
            <div className="text-[11px] text-[#94A3B8] leading-tight">left</div>
          )}
        </div>
        <div className="bg-[#1E293B] rounded-[10px] py-2 px-1 text-center min-w-0 overflow-hidden">
          <div className="text-[9.5px] sm:text-[10px] font-bold text-[#94A3B8] uppercase tracking-[0.5px] whitespace-nowrap">
            BEHAVIOUR
          </div>
          <div className="text-[14px] font-bold text-white whitespace-nowrap leading-tight mt-0.5 tabular-nums">
            {prison.conduct}%
          </div>
        </div>
        <div className="bg-[#1E293B] rounded-[10px] py-2 px-1 text-center min-w-0 overflow-hidden">
          <div className="text-[9.5px] sm:text-[10px] font-bold text-[#94A3B8] uppercase tracking-[0.5px] whitespace-nowrap">
            HEALTH
          </div>
          <div className="text-[14px] font-bold text-white whitespace-nowrap leading-tight mt-0.5 tabular-nums">
            {sim.stats.health}%
          </div>
        </div>
        <div className="bg-[#1E293B] rounded-[10px] py-2 px-1 text-center min-w-0 overflow-hidden">
          <div className="text-[9.5px] sm:text-[10px] font-bold text-[#94A3B8] uppercase tracking-[0.5px] whitespace-nowrap">
            COMMISSARY
          </div>
          <div className="text-[14px] font-bold text-white whitespace-nowrap leading-tight mt-0.5 tabular-nums">
            {formatRand(commissary)}
          </div>
        </div>
      </div>

      {/* Status Alerts in normal flow (never overlapping) */}
      {inHospital && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#7F1D1D] border border-[#EF4444] text-[13px] text-white leading-snug break-words">
          <div className="font-bold">🏥 Prison Hospital (1 Month Left)</div>
          <p className="mt-1 text-white/90 text-[12px]">
            Big Joe beat you up. Tap <strong>Serve Time (-5 months)</strong> to recover and return to your cell.
          </p>
        </div>
      )}

      {inSolitary && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#78350F] border border-[#F59E0B] text-[13px] text-white leading-snug break-words">
          <div className="font-bold">🔒 Solitary Confinement (1 Month Left)</div>
          <p className="mt-1 text-amber-100 text-[12px]">
            You are locked in the dark isolation cell. Tap <strong>Serve Time (-5 months)</strong> to finish solitary.
          </p>
        </div>
      )}

      {(prison.gangStorylineFailed || prison.isLifeSentence || prison.sentenceMonths >= 300) && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#7F1D1D]/80 border border-[#EF4444] text-[12px] text-red-100 leading-snug break-words">
          <div className="font-bold text-white">⚠️ STORYLINE FAILED: Gang Storyline Failed</div>
          <p className="mt-0.5">
            25+ Year / Life sentence locked you in Prison Mode. Prison Storylines unlocked!
          </p>
        </div>
      )}

      {prison.lastEventText && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#1E293B] border border-white/10 text-[12.5px] text-white/95 leading-relaxed break-words">
          {prison.lastEventText}
        </div>
      )}

      {/* Prison Storyline Choice */}
      {pendingPrisonStory?.pendingChoice && onResolveStoryChoice && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#1E293B] border border-amber-400/60 flex flex-col gap-2">
          <div className="text-[12px] font-bold uppercase tracking-wide text-amber-300">
            {pendingPrisonStory.pendingChoice.title}
          </div>
          <p className="text-[13px] text-white leading-relaxed break-words">
            {pendingPrisonStory.pendingChoice.storyText}
          </p>
          <div className="flex flex-col gap-1.5">
            {pendingPrisonStory.pendingChoice.choices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => onResolveStoryChoice(pendingPrisonStory.id, ch.id)}
                className="w-full min-h-[42px] px-3 py-2 rounded-[10px] bg-[#334155] hover:bg-amber-500/30 border border-white/15 text-[12.5px] font-bold text-left text-white break-words"
              >
                {ch.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 1. Annual Parole Hearing */}
      {prison.pendingParoleHearing && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#1E293B] border border-sky-400/60 flex flex-col gap-2">
          <div className="text-[13px] font-bold text-sky-300">
            ⚖️ Annual Parole Hearing (Year {prison.pendingParoleHearing.yearNumber})
          </div>
          <p className="text-[12.5px] text-white/90 leading-relaxed break-words">
            You completed another year inside {prison.facilityName}. The Parole Board is reviewing your Good Behaviour ({prison.conduct}%) and Prison Education ({prison.prisonEducation ?? 'None'}). Release Chance:{' '}
            <strong className="tabular-nums text-sky-200">{prison.pendingParoleHearing.odds}%</strong>
          </p>
          <button
            type="button"
            onClick={onParole}
            className="w-full h-[44px] rounded-[10px] bg-sky-500 hover:bg-sky-400 text-white font-bold text-[14px]"
          >
            Attend Parole Hearing ⚖️
          </button>
        </div>
      )}

      {/* 2. Big Joe Extortion */}
      {!prison.pendingParoleHearing && prison.pendingBigJoeEvent && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#7F1D1D] border border-[#EF4444] flex flex-col gap-2">
          <div className="text-[12px] font-bold text-[#FCA5A5]">
            Big Joe · Murder · Danger: HIGH
          </div>
          <p className="text-[14px] font-bold text-white leading-snug break-words">
            &ldquo;{prison.pendingBigJoeEvent.message}&rdquo;
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onBigJoeChoice('give_food')}
              className="min-h-[42px] px-3 py-2 rounded-[10px] bg-[#334155] hover:bg-[#475569] text-[12px] font-bold text-left text-white"
            >
              🍲 Give food
            </button>
            <button
              type="button"
              onClick={() => onBigJoeChoice('fight')}
              className="min-h-[42px] px-3 py-2 rounded-[10px] bg-[#EF4444] hover:bg-[#DC2626] text-[12px] font-bold text-left text-white"
            >
              👊 Fight him
            </button>
            <button
              type="button"
              onClick={() => onBigJoeChoice('give_money')}
              className="min-h-[42px] px-3 py-2 rounded-[10px] bg-[#B45309] hover:bg-[#92400E] text-[12px] font-bold text-left text-white"
            >
              💸 Give money
            </button>
            <button
              type="button"
              onClick={() => onBigJoeChoice('snitch')}
              className="min-h-[42px] px-3 py-2 rounded-[10px] bg-[#334155] hover:bg-[#475569] text-[12px] font-bold text-left text-white"
            >
              🚨 Snitch
            </button>
          </div>
        </div>
      )}

      {/* 3. Prison Boss Job Order */}
      {!prison.pendingParoleHearing && !prison.pendingBigJoeEvent && prison.pendingBossJob && (
        <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#1E293B] border border-purple-400/60 flex flex-col gap-2">
          <div className="text-[13px] font-bold text-purple-200">
            👑 Prison Boss Job: {prison.pendingBossJob.title}
          </div>
          <p className="text-[12.5px] text-white/90 leading-relaxed break-words">
            {prison.pendingBossJob.description}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onBossJob(true)}
              className="h-[42px] px-3 rounded-[10px] bg-purple-600 hover:bg-purple-500 text-[12px] font-bold text-white"
            >
              🤝 Do Job (+R150)
            </button>
            <button
              type="button"
              onClick={() => onBossJob(false)}
              className="h-[42px] px-3 rounded-[10px] bg-[#334155] hover:bg-[#475569] text-[12px] font-bold text-red-200"
            >
              🙅 Refuse
            </button>
          </div>
        </div>
      )}

      {/* 4. Gang War Order */}
      {!prison.pendingParoleHearing &&
        !prison.pendingBigJoeEvent &&
        !prison.pendingBossJob &&
        prison.pendingGangOrder && (
          <div className="shrink-0 w-full p-3 rounded-[12px] bg-[#1E293B] border border-orange-400/60 flex flex-col gap-2">
            <div className="text-[13px] font-bold text-orange-200">
              😈 {prison.prisonGang} Gang Order
            </div>
            <p className="text-[12.5px] text-white/90 leading-relaxed break-words">
              {prison.pendingGangOrder.description}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onGangOrder(true)}
                className="h-[42px] px-3 rounded-[10px] bg-orange-600 hover:bg-orange-500 text-[12px] font-bold text-white"
              >
                ⚔️ Fight {prison.pendingGangOrder.rivalGang}
              </button>
              <button
                type="button"
                onClick={() => onGangOrder(false)}
                className="h-[42px] px-3 rounded-[10px] bg-[#334155] hover:bg-[#475569] text-[12px] font-bold text-red-200"
              >
                🚫 Refuse Order
              </button>
            </div>
          </div>
        )}

      {/* MAIN VIEW: 6 PRISON ACTIONS */}
      {subMenu === 'main' && (
        <div className="shrink-0 flex flex-col gap-2.5 w-full pb-2">
          <button
            type="button"
            onClick={onServeFive}
            className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[12px] bg-[#78350F] hover:bg-[#92400E] border border-[#F59E0B] text-left flex items-center justify-between gap-2 box-border"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold text-white">⏳ Serve Time</div>
              <div className="text-[11.5px] text-amber-100 leading-snug break-words">
                Advances +5 Months (-5 mo sentence · annual Parole check)
              </div>
            </div>
            <span className="text-[12px] font-bold text-amber-200 whitespace-nowrap shrink-0">
              -5 Mo
            </span>
          </button>

          <button
            type="button"
            disabled={blockedFromActions}
            onClick={() => setSubMenu('work')}
            className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border text-left flex items-center justify-between gap-2 box-border ${
              blockedFromActions
                ? 'bg-[#1E293B]/50 border-white/10 text-white/40 cursor-not-allowed'
                : 'bg-[#1E293B] hover:bg-[#334155] border-white/10 text-white'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold">🧹 Work</div>
              <div className="text-[11.5px] text-[#94A3B8] leading-snug">
                Kitchen / Laundry / Clean toilets (+R50 commissary/mo)
              </div>
            </div>
            <span className="text-[16px] text-[#94A3B8] shrink-0">›</span>
          </button>

          <button
            type="button"
            disabled={blockedFromActions}
            onClick={() => onTabAction('workout')}
            className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border text-left flex items-center justify-between gap-2 box-border ${
              blockedFromActions
                ? 'bg-[#1E293B]/50 border-white/10 text-white/40 cursor-not-allowed'
                : 'bg-[#1E293B] hover:bg-[#334155] border-emerald-500/40 text-white'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold">💪 Exercise</div>
              <div className="text-[11.5px] text-emerald-300 leading-snug">
                Push-ups in yard (Health +10, Strength +10)
              </div>
            </div>
            <span className="text-[12px] font-bold text-emerald-300 tabular-nums shrink-0">
              STR {strength}
            </span>
          </button>

          <button
            type="button"
            disabled={blockedFromActions}
            onClick={() => setSubMenu('socialize')}
            className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border text-left flex items-center justify-between gap-2 box-border ${
              blockedFromActions
                ? 'bg-[#1E293B]/50 border-white/10 text-white/40 cursor-not-allowed'
                : 'bg-[#1E293B] hover:bg-[#334155] border-white/10 text-white'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold">🗣️ Socialize</div>
              <div className="text-[11.5px] text-[#94A3B8] leading-snug">
                Talk to inmates (Big Joe, Small Thabo, Prison Boss) &amp; Gangs
              </div>
            </div>
            <span className="text-[16px] text-[#94A3B8] shrink-0">›</span>
          </button>

          <button
            type="button"
            disabled={blockedFromActions}
            onClick={() => onTabAction('course')}
            className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border text-left flex items-center justify-between gap-2 box-border ${
              blockedFromActions
                ? 'bg-[#1E293B]/50 border-white/10 text-white/40 cursor-not-allowed'
                : 'bg-[#1E293B] hover:bg-[#334155] border-sky-500/40 text-white'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold">📚 Study</div>
              <div className="text-[11.5px] text-sky-300 leading-snug">
                Study in prison library (Smarts +10 · {prison.prisonEducation ?? 'None'})
              </div>
            </div>
            <span className="text-[12px] font-bold text-sky-300 tabular-nums shrink-0">
              {prison.studyCredits ?? 0}/4
            </span>
          </button>

          <button
            type="button"
            disabled={blockedFromActions}
            onClick={() => setSubMenu('trouble')}
            className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] border text-left flex items-center justify-between gap-2 box-border ${
              blockedFromActions
                ? 'bg-[#1E293B]/50 border-white/10 text-white/40 cursor-not-allowed'
                : 'bg-[#7F1D1D]/70 hover:bg-[#7F1D1D] border-[#EF4444]/60 text-white'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold">🔥 Cause Trouble</div>
              <div className="text-[11.5px] text-[#FCA5A5] leading-snug">
                Fight, Riot, or Try to Escape
              </div>
            </div>
            <span className="text-[16px] text-[#FCA5A5] shrink-0">›</span>
          </button>
        </div>
      )}

      {/* SUBMENU: WORK */}
      {subMenu === 'work' && (
        <div className="shrink-0 flex flex-col gap-2.5 w-full pb-2">
          <div className="text-[12px] text-[#94A3B8] leading-snug">
            Choose a prison shift (+R50 commissary money per month &amp; +8 Behaviour):
          </div>
          <button
            type="button"
            onClick={() => onTabAction('work_cook')}
            className="w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-left"
          >
            <div className="text-[14px] font-bold text-white">👨‍🍳 Kitchen (+R50 commissary)</div>
            <div className="text-[12px] text-[#94A3B8]">Cook pap &amp; stew for the cell block</div>
          </button>
          <button
            type="button"
            onClick={() => onTabAction('work_laundry')}
            className="w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-left"
          >
            <div className="text-[14px] font-bold text-white">🧺 Laundry (+R50 commissary)</div>
            <div className="text-[12px] text-[#94A3B8]">Wash orange inmate uniforms</div>
          </button>
          <button
            type="button"
            onClick={() => onTabAction('work_clean')}
            className="w-full min-h-[50px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-left"
          >
            <div className="text-[14px] font-bold text-white">🚽 Clean toilets (+R50 commissary)</div>
            <div className="text-[12px] text-[#94A3B8]">Scrub cell block &amp; showers cleanly</div>
          </button>
        </div>
      )}

      {/* SUBMENU: SOCIALIZE */}
      {subMenu === 'socialize' && (
        <div className="shrink-0 flex flex-col gap-3 w-full pb-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
            Cell Block Inmates
          </div>
          {inmates.map((inmate) => (
            <div
              key={inmate.id}
              className="p-3 rounded-[12px] bg-[#1E293B] border border-white/10 flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold text-white break-words">
                    {inmate.name}
                    <span className="text-[12px] font-normal text-[#94A3B8]">
                      {' '}· In for {inmate.crime}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-white/80 leading-snug">
                    Personality: {inmate.personality} ·{' '}
                    <span
                      className={`font-bold ${
                        inmate.danger === 'VERY HIGH'
                          ? 'text-red-400'
                          : inmate.danger === 'HIGH'
                          ? 'text-orange-300'
                          : 'text-emerald-300'
                      }`}
                    >
                      Danger: {inmate.danger}
                    </span>
                  </div>
                </div>
                <span className="text-[11.5px] font-bold text-amber-300 tabular-nums whitespace-nowrap shrink-0">
                  {inmate.relation}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onSocializeInmate(inmate.id, 'talk')}
                  className="h-[38px] rounded-[10px] bg-[#334155] hover:bg-[#475569] text-[12px] font-bold text-white"
                >
                  💬 Talk
                </button>
                <button
                  type="button"
                  onClick={() => onSocializeInmate(inmate.id, 'befriend')}
                  className="h-[38px] rounded-[10px] bg-emerald-700 hover:bg-emerald-600 text-[12px] font-bold text-white"
                >
                  🤝 Bond
                </button>
                <button
                  type="button"
                  disabled={commissary < 50}
                  onClick={() => onSocializeInmate(inmate.id, 'gift')}
                  className={`h-[38px] rounded-[10px] text-[12px] font-bold ${
                    commissary < 50
                      ? 'bg-[#334155]/40 text-white/35 cursor-not-allowed'
                      : 'bg-amber-600 hover:bg-amber-500 text-white'
                  }`}
                >
                  🎁 R50
                </button>
              </div>
            </div>
          ))}

          <div className="p-3 rounded-[12px] bg-[#1E293B] border border-purple-400/50 flex flex-col gap-2">
            <div className="text-[13px] font-bold text-purple-200">
              😈 Join Gang{' '}
              {prison.prisonGang
                ? `(${prison.prisonGang})`
                : prison.staySolo
                ? '(Solo)'
                : ''}
            </div>
            <p className="text-[12px] text-[#94A3B8] leading-snug">
              Gangs give protection, but you must fight rival gangs when they order you. Staying solo carries more danger.
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onJoinGang('Numbers Gang')}
                className="min-h-[40px] px-1.5 rounded-[10px] bg-purple-700 hover:bg-purple-600 text-[11px] font-bold text-white"
              >
                Numbers Gang
              </button>
              <button
                type="button"
                onClick={() => onJoinGang('Stay Solo')}
                className="min-h-[40px] px-1.5 rounded-[10px] bg-[#334155] hover:bg-[#475569] text-[11px] font-bold text-white"
              >
                Stay Solo
              </button>
              <button
                type="button"
                onClick={() => onJoinGang('Americans')}
                className="min-h-[40px] px-1.5 rounded-[10px] bg-orange-700 hover:bg-orange-600 text-[11px] font-bold text-white"
              >
                Americans
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBMENU: CAUSE TROUBLE */}
      {subMenu === 'trouble' && (
        <div className="shrink-0 flex flex-col gap-2.5 w-full pb-2">
          <button
            type="button"
            onClick={() => onTabAction('fight_inmate')}
            className="w-full min-h-[52px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-red-500/40 text-left"
          >
            <div className="text-[14px] font-bold text-white">👊 Fight Inmate</div>
            <div className="text-[12px] text-[#FCA5A5]">
              Win = +20 Respect, +18 Fear · Lose = -24 Health
            </div>
          </button>

          <button
            type="button"
            onClick={() => onTabAction('riot')}
            className="w-full min-h-[52px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-orange-500/40 text-left"
          >
            <div className="text-[14px] font-bold text-white">🔥 Start Riot</div>
            <div className="text-[12px] text-orange-200">
              +20 Fear, +15 Respect · -25 Behaviour &amp; injury risk
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setEscapeInfoCollapsed(false);
              setSubMenu('escape');
            }}
            className="w-full min-h-[52px] px-3.5 py-2.5 rounded-[12px] bg-[#7F1D1D] hover:bg-[#991B1B] border border-[#EF4444] text-left flex items-center justify-between gap-2"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold text-white">🏃 Try to Escape</div>
              <div className="text-[12px] text-[#FCA5A5]">
                Open Escape Mini-Game (4 escape methods)
              </div>
            </div>
            <span className="text-[16px] text-white shrink-0">›</span>
          </button>
        </div>
      )}

      {/* SUBMENU: ESCAPE INFO BOX + NON-OVERLAPPING CARDS */}
      {subMenu === 'escape' && (
        <div className="shrink-0 flex flex-col gap-3 w-full pb-2">
          {/* FIX 4: RED ESCAPE INFO BOX (z-index: 1, normal flow, Back INSIDE box at bottom) */}
          <div className="relative z-[1] w-full rounded-[12px] bg-[#7F1D1D] border border-[#EF4444] p-3 box-border flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[14px] font-bold text-white leading-[1.3]">
                🚨 Prison Escape (Trial &amp; Error)
              </div>
              <button
                type="button"
                onClick={() => setEscapeInfoCollapsed((v) => !v)}
                className="text-[11px] font-bold text-[#FCA5A5] bg-black/25 px-2 py-1 rounded-md shrink-0"
              >
                {escapeInfoCollapsed ? 'Show' : 'Hide'}
              </button>
            </div>

            {!escapeInfoCollapsed && (
              <>
                <p className="text-[13px] text-white leading-[1.5] whitespace-normal break-words">
                  Success sets you FREE (Fugitive Danger 100). Failure adds +5 Years, Solitary (1 mo), -20 Health, wipes Tools &amp; Job and KEEPS your learned Knowledge (+15% each try).
                </p>

                <div className="text-[12px] text-[#FCA5A5] flex flex-col gap-0.5 leading-snug">
                  <div>Tools: {(prison.tools ?? []).join(', ') || 'None'}</div>
                  <div>Job: {prison.prisonJob ?? 'None'}</div>
                  <div>Warder: {prison.warderName ?? 'Warder Nkosi'}</div>
                </div>

                <div className="flex gap-2 w-full pt-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      escapeMethodsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    className="flex-1 h-[44px] rounded-[10px] bg-[#EF4444] hover:bg-[#DC2626] text-white text-[14px] font-bold"
                  >
                    Try Escape
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubMenu('trouble')}
                    className="flex-1 h-[44px] rounded-[10px] bg-[#334155] hover:bg-[#475569] text-white text-[14px] font-semibold"
                  >
                    Back
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Learned Knowledge Box (in normal flow, ZERO overlap) */}
          {(prison.knowledge ?? []).length > 0 && (
            <div className="w-full rounded-[12px] bg-[#1E293B] border border-amber-400/50 p-3 box-border flex flex-col gap-1">
              <div className="text-[13px] font-bold text-amber-300">🧠 Learned Knowledge</div>
              {(prison.knowledge ?? []).map((k) => (
                <div key={k} className="text-[12px] text-amber-100 leading-snug break-words">
                  • {k}
                </div>
              ))}
            </div>
          )}

          {/* Escape Methods List (clean vertical stack, ZERO overlap) */}
          <div ref={escapeMethodsRef} className="flex flex-col gap-2.5 w-full">
            <button
              type="button"
              onClick={() => onEscapeMethod('climb_fence')}
              className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-left box-border"
            >
              <div className="text-[14px] font-bold text-white">🧗 Climb fence</div>
              <div className="text-[12px] text-[#94A3B8] leading-snug break-words">
                Needs: Wire Cutter + Strength {strength}/60 + Civilian Clothes
              </div>
            </button>

            <button
              type="button"
              onClick={() => onEscapeMethod('dig_tunnel')}
              className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-left box-border"
            >
              <div className="text-[14px] font-bold text-white">⛏️ Dig tunnel</div>
              <div className="text-[12px] text-[#94A3B8] leading-snug break-words">
                Needs: Spoon + {prison.tunnelDaysProgress ?? 0}/30 Days + Laundry Job
              </div>
            </button>

            <button
              type="button"
              onClick={() => onEscapeMethod('bribe_warder')}
              className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-amber-400/50 text-left box-border"
            >
              <div className="text-[14px] font-bold text-amber-200">💸 Bribe warder R2000</div>
              <div className="text-[12px] text-[#94A3B8] leading-snug break-words">
                Needs: R2000 &amp; Warder not Van Der Merwe (Now: {prison.warderName ?? 'Warder Nkosi'})
              </div>
            </button>

            <button
              type="button"
              onClick={() => onEscapeMethod('laundry_truck')}
              className="w-full min-h-[54px] px-3.5 py-2.5 rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 text-left box-border"
            >
              <div className="text-[14px] font-bold text-white">🚚 Hide in laundry truck</div>
              <div className="text-[12px] text-[#94A3B8] leading-snug break-words">
                Needs: Laundry Job + Small Thabo Friend + Civilian Clothes
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
