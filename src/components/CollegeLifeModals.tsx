import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  BITLIFE_COLLEGE_PROGRAMS,
  BITLIFE_UNIVERSITY_MAJORS,
  canDatePerson,
  ClassmateActionId,
  CollegeState,
  getPersonEmoji,
  SimState,
  SocialPerson,
} from '../game/mylife';

/* 1. HIGH SCHOOL GRADUATION POP-UP */
interface HighSchoolGradModalProps {
  sim: SimState;
  onStartUniversity: (major: string) => void;
  onStartCollege: (program: string) => void;
  onSkipToJob: () => void;
  onGapYear: () => void;
}

export const HighSchoolGradModal: React.FC<HighSchoolGradModalProps> = ({
  sim,
  onStartUniversity,
  onStartCollege,
  onSkipToJob,
  onGapYear,
}) => {
  const [step, setStep] = useState<'main' | 'university' | 'college'>('main');

  const lastReport = sim.schoolProgress?.lastReportCard;
  const isTechHigh = sim.schoolProgress?.chosenHighSchoolId === 'technical_high';
  const matricSummary =
    sim.matricTier === 'BACHELOR'
      ? "Bachelor's Pass (Varsity Eligible)"
      : sim.matricTier === 'DIPLOMA'
      ? 'Diploma Pass'
      : 'Completed High School';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="High School Graduation"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div className="w-full max-w-[380px] rounded-[24px] bg-[#14121C] border border-pink-500/40 text-white shadow-2xl overflow-hidden">
        <header className="bg-gradient-to-r from-[#DB2777] to-[#9333EA] px-4 py-3.5 text-center">
          <div className="text-3xl leading-none mb-1">🎓</div>
          <h2 className="text-base font-black tracking-tight">
            You graduated High School! What next?
          </h2>
          <p className="text-[11px] text-pink-100 mt-0.5">
            {sim.highSchool ?? 'Centurion High School'} · {matricSummary}
            {lastReport ? ` · Final Avg ${lastReport.average}%` : ''}
          </p>
          {isTechHigh && (
            <div className="mt-1.5 inline-block rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
              🔧 Artisan &amp; Trades Certificate Unlocked!
            </div>
          )}
        </header>

        <div className="p-4 space-y-2.5 max-h-[65dvh] overflow-y-auto journal-scroll">
          {step === 'main' && (
            <>
              <button
                type="button"
                onClick={() => setStep('university')}
                className="w-full min-h-[46px] rounded-xl bg-[#EC4899] hover:bg-[#DB2777] text-white text-sm font-black px-4 flex items-center justify-between shadow-md"
              >
                <span>🏛️ Go to Varsity / University</span>
                <span className="text-[11px] font-bold text-pink-100">4 Years (8 terms)</span>
              </button>
              <button
                type="button"
                onClick={() => setStep('college')}
                className="w-full min-h-[46px] rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-black px-4 flex items-center justify-between shadow-md"
              >
                <span>🏫 Go to College</span>
                <span className="text-[11px] font-bold text-blue-100">2 Years (4 terms)</span>
              </button>
              <button
                type="button"
                onClick={onSkipToJob}
                className="w-full min-h-[46px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-bold px-4 flex items-center justify-between"
              >
                <span>💼 Skip / Get Job</span>
                <span className="text-[11px] text-white/60">Start working</span>
              </button>
              <button
                type="button"
                onClick={onGapYear}
                className="w-full min-h-[46px] rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-white/85 text-sm font-bold px-4 flex items-center justify-between"
              >
                <span>✈️ Gap Year</span>
                <span className="text-[11px] text-emerald-300">+5 Happiness</span>
              </button>
            </>
          )}

          {step === 'university' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-white/75 pb-1">
                <span className="font-bold text-pink-300">Choose Your University Major</span>
                <button
                  type="button"
                  onClick={() => setStep('main')}
                  className="text-white/70 hover:text-white font-bold"
                >
                  ← Back
                </button>
              </div>
              {BITLIFE_UNIVERSITY_MAJORS.map((major) => (
                <button
                  key={major}
                  type="button"
                  onClick={() => onStartUniversity(major)}
                  className="w-full min-h-[42px] rounded-xl bg-white/[0.07] hover:bg-pink-500/30 border border-white/15 hover:border-pink-400 px-3.5 text-left text-sm font-bold flex items-center justify-between transition-colors"
                >
                  <span>🎓 {major}</span>
                  <span className="text-[11px] text-pink-300">Select →</span>
                </button>
              ))}
            </div>
          )}

          {step === 'college' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-white/75 pb-1">
                <span className="font-bold text-sky-300">Choose College Track</span>
                <button
                  type="button"
                  onClick={() => setStep('main')}
                  className="text-white/70 hover:text-white font-bold"
                >
                  ← Back
                </button>
              </div>
              {BITLIFE_COLLEGE_PROGRAMS.map((prog) => (
                <button
                  key={prog}
                  type="button"
                  onClick={() => onStartCollege(prog)}
                  className="w-full min-h-[44px] rounded-xl bg-white/[0.07] hover:bg-sky-500/30 border border-white/15 hover:border-sky-400 px-3.5 text-left text-sm font-bold flex items-center justify-between transition-colors"
                >
                  <span>📜 {prog}</span>
                  <span className="text-[11px] text-sky-300">2 Years →</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* 2. COLLEGE LIFE MENU (Triggered on each click while in Uni / College) */
interface CollegeLifeMenuModalProps {
  sim: SimState;
  collegeState: CollegeState;
  onAction: (action: 'study' | 'party' | 'skip' | 'hangout' | 'dropout') => void;
}

export const CollegeLifeMenuModal: React.FC<CollegeLifeMenuModalProps> = ({
  sim,
  collegeState,
  onAction,
}) => {
  const pct = Math.min(100, Math.round((collegeState.clicksDone / collegeState.totalClicks) * 100));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="College Life"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div className="w-full max-w-[380px] rounded-[24px] bg-[#14121C] border border-pink-500/40 text-white shadow-2xl overflow-hidden">
        <header className="bg-gradient-to-r from-[#EC4899] to-[#7C3AED] px-4 py-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-pink-100">
              {collegeState.type === 'university' ? '🏛️ University Life' : '🏫 College Life'}
            </span>
            <span className="text-[11px] font-mono font-bold bg-black/30 px-2 py-0.5 rounded-full">
              Term {collegeState.clicksDone}/{collegeState.totalClicks}
            </span>
          </div>
          <h2 className="text-base font-black mt-1">
            {collegeState.programName} · {collegeState.institution}
          </h2>
          <div className="h-2 w-full rounded-full bg-black/35 overflow-hidden mt-2">
            <div
              className="h-full rounded-full bg-[#4ADE80] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-pink-100 mt-1">
            <span>Smarts: {sim.stats.smarts}%</span>
            <span>Happiness: {sim.stats.happiness}%</span>
          </div>
        </header>

        <div className="p-4 space-y-2">
          <p className="text-xs text-white/70 text-center pb-1">
            Another 6 months on campus! Choose your focus:
          </p>
          <button
            type="button"
            onClick={() => onAction('study')}
            className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-pink-500/30 border border-white/15 px-3.5 text-left text-xs font-bold flex items-center justify-between"
          >
            <span>📚 Study Hard in Library</span>
            <span className="text-emerald-400">+4 Smarts, -2 Happy</span>
          </button>
          <button
            type="button"
            onClick={() => onAction('party')}
            className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-pink-500/30 border border-white/15 px-3.5 text-left text-xs font-bold flex items-center justify-between"
          >
            <span>🎉 Go to Campus Party</span>
            <span className="text-pink-300">+8 Happy, -2 Smarts</span>
          </button>
          <button
            type="button"
            onClick={() => onAction('hangout')}
            className="w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-pink-500/30 border border-white/15 px-3.5 text-left text-xs font-bold flex items-center justify-between"
          >
            <span>👥 Chill with 6 Classmates</span>
            <span className="text-sky-300">+6 Rel All, +5 Happy</span>
          </button>
          <button
            type="button"
            onClick={() => onAction('skip')}
            className="w-full min-h-[42px] rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 px-3.5 text-left text-xs font-bold flex items-center justify-between"
          >
            <span>😴 Skip Lectures &amp; Chill</span>
            <span className="text-amber-300">+4 Happy, -1 Smarts</span>
          </button>
          <button
            type="button"
            onClick={() => onAction('dropout')}
            className="w-full min-h-[38px] rounded-xl bg-red-500/15 hover:bg-red-500/30 border border-red-400/30 px-3.5 text-center text-xs font-bold text-red-200 mt-1"
          >
            🚪 Drop Out
          </button>
        </div>
      </div>
    </div>
  );
};

/* 3. GRADUATION CELEBRATION MODAL */
interface CollegeGradModalProps {
  kind: 'university' | 'college';
  program: string;
  smartsGain: number;
  onBrowseJobs: () => void;
  onContinue: () => void;
}

export const CollegeGradModal: React.FC<CollegeGradModalProps> = ({
  kind,
  program,
  smartsGain,
  onBrowseJobs,
  onContinue,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Graduation"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="w-full max-w-[360px] rounded-[24px] bg-[#14121C] border border-pink-400/45 p-5 text-white text-center shadow-2xl space-y-4">
        <div className="text-5xl leading-none">{kind === 'university' ? '🎓' : '📜'}</div>
        <div className="space-y-1.5">
          <h2 className="text-lg font-black text-pink-300">
            {kind === 'university'
              ? `You graduated with a degree in ${program}!`
              : 'You got your Diploma!'}
          </h2>
          <p className="text-xs text-white/80 leading-relaxed">
            {kind === 'university'
              ? `Smarts +${smartsGain}! Careers requiring a ${program} degree are now unlocked in the Job tab, and your classmates remain in your People list!`
              : `Completed ${program}! Smarts +${smartsGain} — College-level careers are now unlocked in the Job tab, and your classmates remain in your People list!`}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onContinue}
            className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase"
          >
            Continue
          </button>
          <button
            type="button"
            onClick={onBrowseJobs}
            className="min-h-[44px] rounded-xl bg-[#EC4899] hover:bg-[#DB2777] text-white text-xs font-black uppercase"
          >
            💼 Get Job
          </button>
        </div>
      </div>
    </div>
  );
};

/* 4. CLASSMATES BOTTOM BAR + PROFILE POP-UP */
interface ClassmatesBarProps {
  sim: SimState;
  onSelectClassmate: (person: SocialPerson) => void;
}

export const ClassmatesBottomSection: React.FC<ClassmatesBarProps> = ({
  sim,
  onSelectClassmate,
}) => {
  const cs = sim.collegeState;
  if (!cs) return null;
  const classmates = (sim.contacts ?? []).filter((c) => c.isClassmate).slice(0, 6);
  if (classmates.length === 0) return null;

  return (
    <section className="px-3 py-2 border-t border-white/15 shrink-0 bg-[#171222]">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] font-black tracking-wide text-pink-300 uppercase">
          🎓 Classmates ({cs.type === 'university' ? 'Uni' : 'College'} · {cs.clicksDone}/{cs.totalClicks})
        </span>
        <span className="text-[10px] font-semibold text-white/60 truncate max-w-[170px]">
          {cs.programName}
        </span>
      </div>
      <div className="grid grid-cols-6 gap-1.5">
        {classmates.map((cm) => {
          const emoji = getPersonEmoji(cm.race, cm.gender);
          const firstName = cm.name.split(' ')[0];
          return (
            <button
              key={cm.id}
              type="button"
              onClick={() => onSelectClassmate(cm)}
              className="flex flex-col items-center justify-center rounded-xl bg-white/[0.06] hover:bg-pink-500/25 border border-white/10 hover:border-pink-400/50 py-1 px-1 transition-colors"
            >
              <span className="text-lg leading-none" aria-hidden="true">
                {emoji}
              </span>
              <span className="text-[9.5px] font-bold text-white truncate w-full text-center mt-0.5">
                {firstName}
              </span>
              <span
                className={`text-[8.5px] font-mono font-bold tabular-nums leading-none mt-0.5 ${
                  cm.status >= 65
                    ? 'text-[#4ADE80]'
                    : cm.status >= 35
                    ? 'text-[#FBBF24]'
                    : 'text-[#F87171]'
                }`}
              >
                {cm.status}%
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

interface ClassmateProfileModalProps {
  sim: SimState;
  person: SocialPerson;
  onAction: (
    personId: string,
    action: ClassmateActionId
  ) => { ok: boolean; title: string; msg: string; tone: 'good' | 'bad' | 'milestone' | 'normal'; badges: string[] };
  onClose: () => void;
}

export const ClassmateProfileModal: React.FC<ClassmateProfileModalProps> = ({
  sim,
  person,
  onAction,
  onClose,
}) => {
  const [feedback, setFeedback] = useState<{
    title: string;
    msg: string;
    tone: 'good' | 'bad' | 'milestone' | 'normal';
    badges: string[];
  } | null>(null);

  const livePerson = (sim.contacts ?? []).find((c) => c.id === person.id) ?? person;
  const emoji = getPersonEmoji(livePerson.race, livePerson.gender);
  const age = Math.max(16, sim.age + (livePerson.ageOffset ?? 0));
  const smarts = livePerson.traits?.smartness ?? 70;
  const looks = livePerson.looks ?? 68;
  const isPartner = sim.partner === livePerson.name || livePerson.group === 'Partner';
  const canDateClassmate = canDatePerson(sim.gender, livePerson.gender);

  const trigger = (action: ClassmateActionId) => {
    const res = onAction(livePerson.id, action);
    if (!res.ok) {
      setFeedback({
        title: res.title,
        msg: res.msg,
        tone: res.tone,
        badges: res.badges,
      });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${livePerson.name} Classmate Profile`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[380px] max-h-[90dvh] rounded-[24px] bg-[#16131F] border border-pink-500/45 text-white flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <header className="bg-gradient-to-r from-[#FF2D78] to-[#9333EA] px-4 py-3 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-11 h-11 rounded-full bg-black/30 border border-white/30 flex items-center justify-center text-2xl shrink-0">
              {emoji}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-black truncate">{livePerson.name}</h3>
                {isPartner && (
                  <span className="text-[10px] font-black bg-white text-[#FF2D78] px-1.5 py-0.5 rounded uppercase shrink-0">
                    Partner
                  </span>
                )}
              </div>
              <p className="text-[11.5px] text-pink-100">
                Age {age} · {livePerson.relation} · {sim.collegeState?.programName ?? 'Campus'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Classmate Profile"
            className="w-8 h-8 rounded-full bg-black/25 hover:bg-black/45 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 journal-scroll">
          {/* Stats: Smarts, Looks, Relationship % Bar */}
          <div className="rounded-2xl bg-black/35 border border-white/10 p-3 space-y-2">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-white/60">🧠 Smarts</span>
                <span className="font-mono font-bold text-sky-300 tabular-nums">{smarts}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">✨ Looks</span>
                <span className="font-mono font-bold text-amber-300 tabular-nums">{looks}%</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-pink-200">Relationship</span>
                <span className="font-mono tabular-nums">{livePerson.status}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    livePerson.status >= 65
                      ? 'bg-[#22C55E]'
                      : livePerson.status >= 35
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#EF4444]'
                  }`}
                  style={{ width: `${livePerson.status}%` }}
                />
              </div>
            </div>
          </div>

          {/* Feedback Alert Box */}
          {feedback && (
            <div
              className={`rounded-2xl p-3 border text-xs space-y-1 ${
                feedback.tone === 'bad'
                  ? 'bg-red-500/15 border-red-400/40 text-red-100'
                  : feedback.tone === 'milestone'
                  ? 'bg-pink-500/20 border-pink-400/45 text-pink-50'
                  : 'bg-emerald-500/15 border-emerald-400/35 text-emerald-50'
              }`}
            >
              <div className="font-black">{feedback.title}</div>
              <p className="leading-relaxed opacity-90">{feedback.msg}</p>
              {feedback.badges.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-0.5 font-mono text-[10.5px] font-bold">
                  {feedback.badges.map((b) => (
                    <span key={b}>{b}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 7 Classmate Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => trigger('chat')}
              className="min-h-[44px] rounded-xl bg-white/[0.08] hover:bg-pink-500/25 border border-white/15 px-3 py-2 text-left text-xs font-bold"
            >
              💬 Chat
              <span className="block text-[10px] font-normal text-white/60">Rel +5</span>
            </button>
            <button
              type="button"
              onClick={() => trigger('study')}
              className="min-h-[44px] rounded-xl bg-white/[0.08] hover:bg-pink-500/25 border border-white/15 px-3 py-2 text-left text-xs font-bold"
            >
              📚 Study Together
              <span className="block text-[10px] font-normal text-white/60">Smarts +3, Rel +5</span>
            </button>
            <button
              type="button"
              onClick={() => trigger('party')}
              className="min-h-[44px] rounded-xl bg-white/[0.08] hover:bg-pink-500/25 border border-white/15 px-3 py-2 text-left text-xs font-bold"
            >
              🎉 Party Together
              <span className="block text-[10px] font-normal text-white/60">Happy +10, Smarts -2</span>
            </button>
            <button
              type="button"
              onClick={() => trigger('cheat')}
              className="min-h-[44px] rounded-xl bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/35 px-3 py-2 text-left text-xs font-bold"
            >
              👀 Cheat Off Them
              <span className="block text-[10px] font-normal text-amber-200/80">50% Pass / 50% Caught</span>
            </button>
            {canDateClassmate && (
              <button
                type="button"
                disabled={isPartner}
                onClick={() => trigger('ask_out')}
                className="min-h-[44px] rounded-xl bg-[#FF2D78]/25 hover:bg-[#FF2D78]/45 border border-pink-400/45 px-3 py-2 text-left text-xs font-bold disabled:opacity-45"
              >
                ❤️ {isPartner ? 'Dating Now' : 'Ask Out'}
                <span className="block text-[10px] font-normal text-pink-200">
                  {isPartner ? 'Your Partner' : 'Become Partner'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => trigger('compliment')}
              className="min-h-[44px] rounded-xl bg-white/[0.08] hover:bg-pink-500/25 border border-white/15 px-3 py-2 text-left text-xs font-bold"
            >
              😊 Compliment
              <span className="block text-[10px] font-normal text-white/60">Rel +8</span>
            </button>
            <button
              type="button"
              onClick={() => trigger('fight')}
              className="col-span-2 min-h-[42px] rounded-xl bg-red-500/15 hover:bg-red-500/30 border border-red-400/35 px-3 py-2 text-center text-xs font-bold text-red-200"
            >
              👊 Fight Classmate (Rel -15)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
