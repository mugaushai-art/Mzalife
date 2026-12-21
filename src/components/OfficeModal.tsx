import React, { useState } from 'react';
import { DoorOpen, X } from 'lucide-react';
import {
  ensureOfficeStates,
  formatRand,
  getCareerOfficeMeta,
  getCareerOfficeNpcState,
  getMoodEmoji,
  getOfficeGreeting,
  OfficeActionOutcome,
  OfficeKind,
  performCareerOfficeAction,
  performOfficeAction,
  SimState,
} from '../game/mylife';
import { CharacterPortrait } from './CharacterPortrait';

export type AnyOfficeId = OfficeKind | 'career';

interface OfficeModalProps {
  sim: SimState;
  officeId: AnyOfficeId;
  onApplyOutcome: (nextState: SimState) => void;
  onClose: () => void;
}

const OFFICE_VISUAL: Record<
  OfficeKind,
  {
    accentText: string;
    signBorder: string;
    doorColor: string;
    deskColor: string;
    propsRow: string;
    badgeBg: string;
  }
> = {
  boss: {
    accentText: 'text-amber-300',
    signBorder: 'border-amber-400/40 bg-amber-500/10',
    doorColor: 'from-[#3B2618] to-[#23150D] border-amber-300/35',
    deskColor: 'from-[#4E311D] to-[#2C1B10]',
    propsRow: '💻  ☕  📁',
    badgeBg: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  },
  bank: {
    accentText: 'text-emerald-300',
    signBorder: 'border-emerald-400/40 bg-emerald-500/10',
    doorColor: 'from-[#163128] to-[#0D1E18] border-emerald-300/35',
    deskColor: 'from-[#1F3D32] to-[#12261E]',
    propsRow: '🏦  💵  🖋️',
    badgeBg: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
  },
  principal: {
    accentText: 'text-sky-300',
    signBorder: 'border-sky-400/40 bg-sky-500/10',
    doorColor: 'from-[#1E2E47] to-[#111B2B] border-sky-300/35',
    deskColor: 'from-[#422D1D] to-[#281A10]',
    propsRow: '🏫  📋  🔔',
    badgeBg: 'bg-sky-500/15 text-sky-200 border-sky-400/30',
  },
  clinic: {
    accentText: 'text-rose-300',
    signBorder: 'border-rose-400/40 bg-rose-500/10',
    doorColor: 'from-[#1D3B40] to-[#102428] border-rose-300/35',
    deskColor: 'from-[#2A4A52] to-[#193036]',
    propsRow: '🩺  💊  🩹',
    badgeBg: 'bg-rose-500/15 text-rose-200 border-rose-400/30',
  },
  police: {
    accentText: 'text-blue-300',
    signBorder: 'border-blue-400/40 bg-blue-500/10',
    doorColor: 'from-[#1A2542] to-[#0E1529] border-blue-300/35',
    deskColor: 'from-[#24314D] to-[#151D30]',
    propsRow: '🚓  📻  ⚖️',
    badgeBg: 'bg-blue-500/15 text-blue-200 border-blue-400/30',
  },
};

function moodToHappiness(mood: string): number {
  if (mood === 'Happy') return 88;
  if (mood === 'Angry') return 12;
  if (mood === 'Sad') return 26;
  if (mood === 'Stressed') return 38;
  if (mood === 'Calm') return 72;
  return 58;
}

export const OfficeModal: React.FC<OfficeModalProps> = ({
  sim,
  officeId,
  onApplyOutcome,
  onClose,
}) => {
  const [stage, setStage] = useState<'door' | 'desk' | 'result'>('door');
  const [selectedLoanAmt, setSelectedLoanAmt] = useState<500 | 1000 | 5000>(1000);
  const [outcome, setOutcome] = useState<OfficeActionOutcome | null>(null);

  const isCareerOffice = officeId === 'career';
  const careerMeta = isCareerOffice ? getCareerOfficeMeta(sim) : null;
  const npc = isCareerOffice
    ? getCareerOfficeNpcState(sim)
    : ensureOfficeStates(sim)[officeId];
  const visual = careerMeta
    ? {
        accentText: careerMeta.accentText,
        signBorder: careerMeta.signBorder,
        doorColor: careerMeta.doorColor,
        deskColor: careerMeta.deskColor,
        propsRow: careerMeta.propsRow,
        badgeBg: careerMeta.badgeBg,
      }
    : OFFICE_VISUAL[officeId as OfficeKind];
  const moodEmoji = getMoodEmoji(npc.mood);

  const greeting = careerMeta
    ? careerMeta.greeting(sim, npc.mood)
    : getOfficeGreeting(npc, {
        inTrouble: Boolean(sim.schoolTroublePending),
        bankDebt: sim.officeBankDebt ?? 0,
        wantedStars: sim.wantedStars ?? 0,
        activeSickness: sim.activeSickness,
      });

  const handleAction = (actionId: string, loanAmt?: number) => {
    if (isCareerOffice) {
      const res = performCareerOfficeAction(sim, actionId);
      if (res.state !== sim) {
        onApplyOutcome(res.state);
      }
      setOutcome(res);
      setStage('result');
      return;
    }
    const res = performOfficeAction(sim, officeId, actionId, loanAmt);
    if (res.state !== sim) {
      onApplyOutcome(res.state);
    }
    setOutcome(res);
    setStage('result');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={npc.signTitle}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[388px] max-h-[92dvh] overflow-y-auto journal-scroll rounded-[24px] bg-[#121216]/95 backdrop-blur-xl border-[0.5px] border-white/20 px-4 py-4 shadow-[0_24px_60px_rgba(0,0,0,0.78)] flex flex-col gap-3 text-white"
      >
        {/* Top Choice-Box Style Personality + Mood Bar */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[13px] font-bold text-white truncate">
              {npc.npcName} - {npc.immutableTraits.split('+')[0].trim()} | Mood: {moodEmoji} {npc.mood}
            </div>
            <div className="text-[10.5px] text-white/60 truncate">
              {npc.roleTitle} · Traits: {npc.immutableTraits}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Office"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STAGE 1: OUTSIDE DOOR + OFFICE SIGN */}
        {stage === 'door' && (
          <div className="flex flex-col items-center gap-3 text-center">
            <div className={`w-full rounded-2xl border px-3.5 py-2.5 ${visual.signBorder}`}>
              <div className={`text-xs font-black tracking-[0.14em] uppercase ${visual.accentText}`}>
                {npc.signTitle}
              </div>
              <div className="text-[11px] text-white/75 mt-0.5">{npc.signSubtitle}</div>
            </div>

            {/* Door Graphic */}
            <div
              className={`relative w-44 h-48 rounded-t-2xl bg-gradient-to-b ${visual.doorColor} border-2 flex flex-col items-center justify-between py-4 px-3 shadow-[inset_0_2px_16px_rgba(0,0,0,0.65)]`}
            >
              <div className="w-28 h-14 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center px-2 text-center">
                <span className="text-[10px] font-bold tracking-wider uppercase text-white/85 leading-tight">
                  {npc.npcName}
                  <br />
                  <span className="text-[9px] opacity-75">{npc.roleTitle}</span>
                </span>
              </div>

              <div className="w-full flex items-center justify-end pr-2">
                <div className="w-3.5 h-3.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.7)] border border-amber-500" />
              </div>

              <div className="text-[10px] text-white/65 font-medium">
                {npc.wasRudeToThem
                  ? '😡 Remembers you were rude!'
                  : sim.schoolTroublePending && officeId === 'principal'
                  ? '⚠️ Called in for misconduct!'
                  : `Visits: ${npc.visitCount}`}
              </div>
            </div>

            <div className="w-full space-y-2 pt-1">
              <button
                type="button"
                onClick={() => setStage('desk')}
                className="w-full min-h-[44px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
              >
                <DoorOpen className="w-4 h-4" />
                <span>{npc.doorLabel}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[38px] rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-semibold text-white/80"
              >
                Leave
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: INSIDE DESK SCENE + CHOICES */}
        {stage === 'desk' && (
          <div className="flex flex-col gap-3">
            {/* Desk Scene Card */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] overflow-hidden">
              <div className="px-3 pt-3 pb-2 flex flex-col items-center relative">
                <div className="rounded-full ring-2 ring-white/25 overflow-hidden bg-black/30">
                  <CharacterPortrait
                    appearance={npc.appearance}
                    age={npc.age}
                    gender={npc.gender}
                    happiness={moodToHappiness(npc.mood)}
                    careerWorld={
                      isCareerOffice
                        ? careerMeta?.worldId ?? null
                        : officeId === 'police'
                        ? 'police'
                        : officeId === 'clinic'
                        ? 'doctor'
                        : null
                    }
                    size="lg"
                  />
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-white/80">
                  {npc.npcName} · {npc.immutableTraits} · {moodEmoji} {npc.mood}
                </div>
              </div>

              {/* Desk Counter Surface */}
              <div
                className={`bg-gradient-to-b ${visual.deskColor} border-t border-white/20 px-3 py-2 flex items-center justify-between text-xs`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                  {npc.signTitle}
                </span>
                <span className="tracking-widest select-none" aria-hidden="true">
                  {visual.propsRow}
                </span>
              </div>
            </div>

            {/* Personality Speech Bubble */}
            <div className="rounded-2xl bg-white/[0.07] border border-white/15 px-3.5 py-2.5 text-left">
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-0.5">
                {npc.npcName} says
              </div>
              <p className="text-[13px] italic text-white/95 leading-snug">{greeting}</p>
              {officeId === 'bank' && (sim.officeBankDebt ?? 0) > 0 && (
                <div className="mt-1.5 text-[11px] font-bold text-red-300">
                  Active Office Loan: {formatRand(sim.officeBankDebt ?? 0)} (Drains -30 Happiness/month!)
                </div>
              )}
            </div>

            {/* BOSS OFFICE CHOICES */}
            {officeId === 'boss' && (
              <div className="space-y-2">
                {!sim.job && (
                  <p className="text-xs text-amber-200/90 text-center py-1">
                    You do not have a job right now. Apply under Job / Occupation first.
                  </p>
                )}
                <button
                  type="button"
                  disabled={!sim.job}
                  onClick={() => handleAction('ask_raise')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] disabled:opacity-40 border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  💵 Ask for a raise (+R500 if Happy / -20 Happiness if Angry)
                </button>
                <button
                  type="button"
                  disabled={!sim.job}
                  onClick={() => handleAction('ask_promotion')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] disabled:opacity-40 border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  📈 Ask for promotion
                </button>
                <button
                  type="button"
                  disabled={!sim.job}
                  onClick={() => handleAction('apologize_late')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] disabled:opacity-40 border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  🙏 Apologize for being late
                </button>
                <button
                  type="button"
                  disabled={!sim.job}
                  onClick={() => handleAction('quit_job')}
                  className="w-full min-h-[42px] rounded-xl bg-red-500/15 hover:bg-red-500/25 disabled:opacity-40 border border-red-400/35 px-3.5 py-2 text-left text-[13px] font-semibold text-red-100"
                >
                  📦 Quit your job
                </button>
              </div>
            )}

            {/* BANK OFFICE CHOICES */}
            {officeId === 'bank' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-1.5">
                  {([500, 1000, 5000] as const).map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedLoanAmt(amt)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        selectedLoanAmt === amt
                          ? 'bg-emerald-500 text-black border-emerald-400'
                          : 'bg-white/[0.06] text-white/80 border-white/15 hover:bg-white/12'
                      }`}
                    >
                      {formatRand(amt)}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => handleAction('ask_loan', selectedLoanAmt)}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  💳 Ask for a loan ({formatRand(selectedLoanAmt)})
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('open_savings')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  🏦 Open a savings account
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('pay_loan')}
                  className="w-full min-h-[42px] rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 px-3.5 py-2 text-left text-[13px] font-semibold text-emerald-100"
                >
                  💸 Pay back loan{' '}
                  {(sim.officeBankDebt ?? 0) > 0 ? `(${formatRand(sim.officeBankDebt ?? 0)})` : ''}
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('ask_why_declined')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  ❓ Ask why loan was declined
                </button>
                {npc.wasRudeToThem || npc.mood === 'Angry' ? (
                  <button
                    type="button"
                    onClick={() => handleAction('apologize_polite')}
                    className="w-full min-h-[40px] rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 px-3.5 py-2 text-left text-xs font-semibold text-sky-100"
                  >
                    🕊️ Apologize politely to Mrs. Naidoo
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleAction('be_rude')}
                    className="w-full min-h-[40px] rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/35 px-3.5 py-2 text-left text-xs font-semibold text-red-100"
                  >
                    🗣️ Snap rudely at Mrs. Naidoo
                  </button>
                )}
              </div>
            )}

            {/* PRINCIPAL OFFICE CHOICES */}
            {officeId === 'principal' && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleAction('apologize')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  🙏 Apologize
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('lie')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  🤥 Lie
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('tell_truth')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  ✋ Tell the truth
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('blame_friend')}
                  className="w-full min-h-[42px] rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/35 px-3.5 py-2 text-left text-[13px] font-semibold text-red-100"
                >
                  👉 Blame friend
                </button>
              </div>
            )}

            {/* CLINIC / HOSPITAL OFFICE CHOICES */}
            {officeId === 'clinic' && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleAction('get_treated')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  🩺 Get treated ({sim.age < 18 ? 'Free Minor Care' : 'R350'})
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('ask_medicine')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  💊 Ask for medicine ({sim.age < 18 ? 'Free' : 'R120'})
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('check_health')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  ❤️ Check health
                </button>
              </div>
            )}

            {/* POLICE STATION OFFICE CHOICES */}
            {officeId === 'police' && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleAction('report_crime')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  📝 Report crime
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('pay_fine')}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3.5 py-2 text-left text-[13px] font-semibold"
                >
                  💸 Pay fine
                </button>
                <button
                  type="button"
                  onClick={() => handleAction('get_arrested')}
                  className="w-full min-h-[42px] rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/35 px-3.5 py-2 text-left text-[13px] font-semibold text-red-100"
                >
                  🚓 Get arrested (Surrender to SAPS)
                </button>
              </div>
            )}

            {/* CAREER WORLD OFFICE CHOICES */}
            {isCareerOffice && careerMeta && (
              <div className="space-y-2">
                {careerMeta.actions.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => handleAction(act.id)}
                    className={`w-full min-h-[42px] rounded-xl border px-3.5 py-2 text-left text-[13px] font-semibold transition-colors ${
                      act.tone === 'danger'
                        ? 'bg-red-500/15 hover:bg-red-500/25 border-red-400/35 text-red-100'
                        : act.tone === 'money'
                        ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/35 text-emerald-100'
                        : 'bg-white/[0.08] hover:bg-white/[0.15] border-white/15 text-white'
                    }`}
                  >
                    {act.label}
                    {act.sublabel && (
                      <div className="text-[10.5px] opacity-75 font-normal mt-0.5">{act.sublabel}</div>
                    )}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[38px] rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-semibold text-white/75"
            >
              Leave Office
            </button>
          </div>
        )}

        {/* STAGE 3: RESULT POPUP INSIDE CHOICE BOX */}
        {stage === 'result' && outcome && (
          <div className="flex flex-col items-center text-center gap-3 py-1">
            <div className="rounded-full ring-2 ring-white/25 overflow-hidden">
              <CharacterPortrait
                appearance={npc.appearance}
                age={npc.age}
                gender={npc.gender}
                happiness={moodToHappiness(outcome.newMood)}
                careerWorld={
                  isCareerOffice
                    ? careerMeta?.worldId ?? null
                    : officeId === 'police'
                    ? 'police'
                    : officeId === 'clinic'
                    ? 'doctor'
                    : null
                }
                size="md"
              />
            </div>

            <div
              className={`rounded-xl border px-3 py-1 text-xs font-bold ${
                outcome.tone === 'good'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
                  : outcome.tone === 'bad'
                  ? 'bg-red-500/20 text-red-300 border-red-400/35'
                  : 'bg-white/10 text-white/85 border-white/20'
              }`}
            >
              {outcome.headline}
            </div>

            <p className="text-[13px] italic text-white/95 leading-snug">{outcome.npcReply}</p>
            <p className="text-xs text-white/75 leading-relaxed">{outcome.detail}</p>

            {outcome.badges.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {outcome.badges.map((b) => (
                  <span
                    key={b}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold ${visual.badgeBg}`}
                  >
                    {b}
                  </span>
                ))}
              </div>
            )}

            {officeId === 'boss' || officeId === 'career' ? (
              <div className="w-full pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full min-h-[44px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-bold text-white"
                >
                  Continue to Life Log
                </button>
              </div>
            ) : (
              <div className="w-full grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStage('desk')}
                  className="min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-xs font-bold text-white"
                >
                  Talk Again
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-bold text-white"
                >
                  Continue
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
