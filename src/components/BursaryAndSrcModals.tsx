import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { formatRand, type SimState } from '../game/mylife';
import {
  BURSARY_SCHEMES,
  DEFAULT_SRC_BUDGET,
  SRC_FUNCTIONS,
  SRC_HIERARCHY,
  applyForBursary,
  getSrcRoleDef,
  isBursaryCompatibleWithMajor,
  performSrcFunction,
  runForSrcRole,
  type BursarySchemeDef,
} from '../game/academicBursaryAndSrc';

// ============================================================================
// BURSARY SCHEMES MODAL (6 SA Schemes incl. Khoding Technologies Bursary - KTB)
// ============================================================================

export interface BursarySchemesModalProps {
  sim: SimState;
  targetMajor?: string;
  onUpdateSim: (next: SimState, noticeMsg: string) => void;
  onClose: () => void;
}

export const BursarySchemesModal: React.FC<BursarySchemesModalProps> = ({
  sim,
  targetMajor,
  onUpdateSim,
  onClose,
}) => {
  const [popup, setPopup] = useState<{ title: string; msg: string; awarded?: boolean } | null>(null);

  const appliedSet = new Set(sim.appliedBursaries ?? []);
  const inMatric =
    !sim.schoolDroppedOut &&
    (sim.schoolProgress ? sim.schoolProgress.currentGrade === 12 : sim.age === 17 && sim.matricTier === 'NONE');
  const eligiblePeriod = inMatric || sim.age >= 17 || sim.matricTier !== 'NONE';
  const effectiveMajor = targetMajor || sim.appliedCourse || sim.enrolledMajor || '';

  const handleApply = (scheme: BursarySchemeDef) => {
    const res = applyForBursary(sim, scheme.id, effectiveMajor || undefined);
    setPopup({ title: res.title, msg: res.msg, awarded: res.awarded });
    if (res.ok) {
      onUpdateSim(res.state, res.msg);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bursary Funding Schemes"
      className="fixed inset-0 z-[10010] bg-black/80 flex items-center justify-center p-3"
    >
      <div className="w-full max-w-[440px] max-h-[88vh] flex flex-col rounded-[16px] bg-[#0f2040] border border-white/15 text-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="shrink-0 px-4 py-3 bg-[#0A2A4A] border-b border-white/15 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-black tracking-wide text-white flex items-center gap-1.5">
              <span>💸</span>
              <span>SA Bursary Schemes (6)</span>
            </h2>
            <p className="text-[11.5px] text-[#93c5fd]">
              {inMatric
                ? 'Matric applications open — apply now for university funding!'
                : eligiblePeriod
                ? 'Apply for bursary funding toward your studies'
                : 'Applications open in Grade 12 (Matric)'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bursaries"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Active Award Banner */}
        {sim.awardedBursary && (
          <div className="shrink-0 mx-3 mt-3 rounded-xl bg-emerald-500/20 border border-emerald-400/50 px-3 py-2.5 text-[12px]">
            <div className="font-black text-emerald-300">
              ✅ Awarded: {sim.awardedBursary.name} ({sim.awardedBursary.shortCode})
            </div>
            <div className="text-emerald-100/90 mt-0.5">
              Full tuition covered · {formatRand(sim.awardedBursary.annualStipend)}/yr stipend
              {sim.awardedBursary.includesLaptop ? ' · Free Laptop' : ''}
            </div>
          </div>
        )}

        {effectiveMajor && !sim.awardedBursary && (
          <div className="shrink-0 mx-3 mt-3 rounded-lg bg-[#1e293b] border border-white/10 px-3 py-1.5 text-[11.5px] text-[#bae6fd]">
            Checking eligibility for: <strong className="text-white">{effectiveMajor}</strong>
          </div>
        )}

        {/* Scheme Cards */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 journal-scroll">
          {BURSARY_SCHEMES.map((scheme) => {
            const isAwarded = sim.awardedBursary?.id === scheme.id;
            const alreadyApplied = appliedSet.has(scheme.id);
            const compatible = effectiveMajor
              ? isBursaryCompatibleWithMajor(scheme, effectiveMajor)
              : true;
            const disabled =
              isAwarded ||
              Boolean(sim.awardedBursary) ||
              alreadyApplied ||
              !eligiblePeriod ||
              !compatible ||
              Boolean(sim.prison?.inPrison);

            const isKtb = scheme.id === 'ktb';

            return (
              <div
                key={scheme.id}
                className={`rounded-xl p-3 border text-left space-y-2 ${
                  isKtb
                    ? 'bg-[#172554] border-cyan-400/60'
                    : 'bg-[#1e293b] border-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-lg leading-none">{scheme.emoji}</span>
                      <span className="text-[14.5px] font-black text-white leading-tight">
                        {scheme.name}
                      </span>
                      <span
                        className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                          isKtb
                            ? 'bg-cyan-400 text-[#082f49]'
                            : 'bg-white/15 text-[#e2e8f0]'
                        }`}
                      >
                        {scheme.shortCode}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#7dd3fc] font-semibold mt-0.5">
                      {scheme.provider}
                    </div>
                  </div>
                </div>

                <p className="text-[11.5px] text-[#cbd5e1] leading-snug">{scheme.description}</p>

                <div className="text-[11px] space-y-0.5 text-[#94a3b8]">
                  <div>
                    <strong className="text-white/90">Fields:</strong> {scheme.fieldLabel}
                  </div>
                  <div>
                    <strong className="text-white/90">Min Smarts:</strong> {scheme.minSmarts}% (Yours:{' '}
                    <span className={sim.stats.smarts >= scheme.minSmarts ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                      {Math.round(sim.stats.smarts)}%
                    </span>
                    )
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {scheme.benefits.map((b) => (
                    <span
                      key={b}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25"
                    >
                      {b}
                    </span>
                  ))}
                </div>

                {!compatible && effectiveMajor && (
                  <div className="text-[11px] text-amber-300 font-semibold">
                    ⚠️ Does not cover {effectiveMajor}
                  </div>
                )}

                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => handleApply(scheme)}
                  className={`w-full py-2.5 rounded-full text-[13px] font-extrabold transition-opacity ${
                    isAwarded
                      ? 'bg-emerald-600 text-white'
                      : disabled
                      ? 'bg-[#475569] text-white/80 cursor-not-allowed'
                      : isKtb
                      ? 'bg-cyan-500 hover:bg-cyan-400 text-[#082f49]'
                      : 'bg-[#22c55e] hover:opacity-90 text-white'
                  }`}
                >
                  {isAwarded
                    ? 'Awarded ✓'
                    : sim.awardedBursary
                    ? 'Already Funded'
                    : alreadyApplied
                    ? 'Applied (Declined)'
                    : !eligiblePeriod
                    ? 'Opens in Grade 12'
                    : !compatible
                    ? 'Field Not Covered'
                    : `Apply to ${scheme.shortCode}`}
                </button>
              </div>
            );
          })}
        </div>

        <div className="shrink-0 p-3 border-t border-white/10 bg-[#0A2A4A]">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase tracking-wide"
          >
            Done
          </button>
        </div>
      </div>

      {/* In-app Result Popup */}
      {popup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10020] bg-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[350px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl text-center">
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              Bursary Office
            </div>
            <div className="p-5 space-y-3">
              <div className="text-4xl leading-none">{popup.awarded ? '🎓' : '📋'}</div>
              <h3 className="text-[20px] font-black">{popup.title}</h3>
              <p className="text-[14.5px] leading-snug">{popup.msg}</p>
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="bitlife-choice-btn w-full py-3 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// STUDENT REPRESENTATIVE COUNCIL (SRC) MODAL — SA University Hierarchy & Duties
// ============================================================================

export interface SrcCouncilModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState, noticeMsg: string) => void;
  onClose: () => void;
}

export const SrcCouncilModal: React.FC<SrcCouncilModalProps> = ({
  sim,
  onUpdateSim,
  onClose,
}) => {
  const [tab, setTab] = useState<'FUNCTIONS' | 'HIERARCHY'>('FUNCTIONS');
  const [popup, setPopup] = useState<{ title: string; msg: string } | null>(null);

  const currentRoleDef = getSrcRoleDef(sim.srcRole);
  const approval = Math.max(0, Math.min(100, Math.round(sim.srcApproval ?? 40)));
  const campaignPts = Math.max(0, Math.round(sim.srcCampaignPoints ?? 0));
  const budget = typeof sim.srcBudget === 'number' ? sim.srcBudget : DEFAULT_SRC_BUDGET;

  const execRoles = SRC_HIERARCHY.filter((r) => r.tier === 'Executive Committee');
  const portfolioRoles = SRC_HIERARCHY.filter((r) => r.tier === 'Portfolio Officer');

  const handleAction = (id: (typeof SRC_FUNCTIONS)[number]['id']) => {
    const res = performSrcFunction(sim, id);
    setPopup({ title: res.title, msg: res.msg });
    if (res.ok) {
      onUpdateSim(res.state, res.msg);
    }
  };

  const handleRun = (roleTitle: string) => {
    const res = runForSrcRole(sim, roleTitle);
    setPopup({ title: res.title, msg: res.msg });
    if (res.ok) {
      onUpdateSim(res.state, res.msg);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Student Representative Council (SRC)"
      className="fixed inset-0 z-[10010] bg-white text-[#111827] flex flex-col overflow-hidden"
    >
      {/* Header matching SchoolMenuADDModal */}
      <div className="bg-[#1e40ff] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="text-[17px] font-black tracking-wide truncate">
              SRC — Student Council
            </h2>
            <div className="text-[11px] text-white/85 truncate">
              {currentRoleDef
                ? `${currentRoleDef.emoji} ${currentRoleDef.title} (${currentRoleDef.tier})`
                : 'General Student Body · Not elected yet'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close SRC"
          className="text-white text-xl font-black px-1 shrink-0"
        >
          ✕
        </button>
      </div>

      {/* Status Strip */}
      <div className="shrink-0 bg-[#f8fafc] border-b border-[#e2e8f0] px-4 py-3 space-y-2">
        <div className="flex items-center justify-between text-[12px] font-bold">
          <span>Student Approval</span>
          <span className="tabular-nums text-[#1e40ff]">{approval}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-[#e2e8f0] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              approval >= 70 ? 'bg-emerald-500' : approval >= 40 ? 'bg-amber-400' : 'bg-red-500'
            }`}
            style={{ width: `${approval}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#475569] tabular-nums">
          <span>Campaign Pts: <strong className="text-[#0f172a]">{campaignPts}</strong></span>
          <span>SRC Budget: <strong className="text-emerald-700">{formatRand(budget)}</strong></span>
          {sim.srcRole && (
            <span>Term: <strong className="text-[#0f172a]">Yr {sim.srcTermYears ?? 1}</strong></span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="shrink-0 flex border-b border-[#e2e8f0] bg-white">
        <button
          type="button"
          onClick={() => setTab('FUNCTIONS')}
          className={`flex-1 py-2.5 text-[13px] font-black border-b-2 transition-colors ${
            tab === 'FUNCTIONS'
              ? 'border-[#1e40ff] text-[#1e40ff] bg-[#eff6ff]'
              : 'border-transparent text-[#64748b]'
          }`}
        >
          SRC Functions
        </button>
        <button
          type="button"
          onClick={() => setTab('HIERARCHY')}
          className={`flex-1 py-2.5 text-[13px] font-black border-b-2 transition-colors ${
            tab === 'HIERARCHY'
              ? 'border-[#1e40ff] text-[#1e40ff] bg-[#eff6ff]'
              : 'border-transparent text-[#64748b]'
          }`}
        >
          Hierarchy &amp; Elections (13)
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#e2e8f0] bg-white journal-scroll">
        {tab === 'FUNCTIONS' ? (
          <>
            {!currentRoleDef && (
              <div className="px-4 py-3 bg-[#eff6ff] text-[#1e3a8a] text-[12.5px] font-semibold">
                💡 Start by campaigning or hosting a mass meeting, then run for a Portfolio Officer seat in <strong>Hierarchy &amp; Elections</strong>.
              </div>
            )}
            {SRC_FUNCTIONS.map((fn) => {
              const missingRole = fn.requiresRole && !currentRoleDef;
              const missingBudget = fn.requiresExecBudget && !currentRoleDef?.canManageBudget;
              const missingStrike = fn.requiresStrikePower && !currentRoleDef?.canCallStrike;
              const locked = missingRole || missingBudget || missingStrike;
              return (
                <button
                  key={fn.id}
                  type="button"
                  onClick={() => handleAction(fn.id)}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
                    locked
                      ? 'opacity-65 hover:bg-[#f8fafc]'
                      : 'hover:bg-[#eff6ff] active:bg-[#dbeafe]'
                  }`}
                >
                  <span className="text-2xl shrink-0">{fn.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[14.5px] font-extrabold text-[#0f172a] leading-tight">
                      {fn.title}
                    </div>
                    <div className="text-[12px] text-[#64748b] leading-snug mt-0.5">
                      {fn.subtitle}
                    </div>
                    {missingRole && (
                      <div className="text-[10.5px] font-bold text-amber-700 mt-0.5">
                        Requires elected SRC office
                      </div>
                    )}
                    {!missingRole && missingBudget && (
                      <div className="text-[10.5px] font-bold text-amber-700 mt-0.5">
                        President / Deputy President / Treasurer-General only
                      </div>
                    )}
                    {!missingRole && missingStrike && (
                      <div className="text-[10.5px] font-bold text-amber-700 mt-0.5">
                        President / Deputy President / Secretary-General only
                      </div>
                    )}
                  </div>
                  <span className="text-[#1e40ff] font-black text-lg shrink-0">›</span>
                </button>
              );
            })}
          </>
        ) : (
          <div className="p-3 space-y-4">
            {[
              { title: 'Executive Committee (Top 5)', roles: execRoles, accent: 'bg-[#1e3a8a] text-white' },
              { title: 'Portfolio Officers (8)', roles: portfolioRoles, accent: 'bg-[#334155] text-white' },
            ].map((group) => (
              <div key={group.title} className="space-y-2">
                <div className={`px-3 py-1.5 rounded-lg text-[11.5px] font-black uppercase tracking-wide ${group.accent}`}>
                  {group.title}
                </div>
                {group.roles.map((role) => {
                  const isCurrent = sim.srcRole === role.title;
                  const higherOrEqual = Boolean(currentRoleDef && currentRoleDef.rank >= role.rank);
                  const meetsStats = approval >= role.minApproval && campaignPts >= role.minCampaignPoints;
                  return (
                    <div
                      key={role.title}
                      className={`rounded-xl border p-3 space-y-1.5 ${
                        isCurrent
                          ? 'bg-[#eff6ff] border-[#1e40ff]'
                          : 'bg-[#f8fafc] border-[#e2e8f0]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[14px] font-black text-[#0f172a]">
                            {role.emoji} {role.title}
                          </div>
                          <div className="text-[11.5px] text-[#475569] leading-snug mt-0.5">
                            {role.responsibility}
                          </div>
                        </div>
                        {isCurrent && (
                          <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#1e40ff] text-white text-[10px] font-black">
                            YOUR ROLE
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="text-[10.5px] font-semibold text-[#64748b] tabular-nums">
                          Req: Approval ≥ {role.minApproval}% · Pts ≥ {role.minCampaignPoints}
                        </div>
                        {!higherOrEqual && (
                          <button
                            type="button"
                            onClick={() => handleRun(role.title)}
                            className={`px-3 py-1.5 rounded-full text-[11.5px] font-extrabold shrink-0 ${
                              meetsStats
                                ? 'bg-[#1e40ff] hover:bg-[#1d4ed8] text-white'
                                : 'bg-[#cbd5e1] text-[#334155]'
                            }`}
                          >
                            Run for Office
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Result Popup */}
      {popup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10020] bg-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[350px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl text-center">
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              University SRC
            </div>
            <div className="p-5 space-y-3">
              <div className="text-4xl leading-none">🏛️</div>
              <h3 className="text-[20px] font-black">{popup.title}</h3>
              <p className="text-[14.5px] leading-snug">{popup.msg}</p>
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="bitlife-choice-btn w-full py-3 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
