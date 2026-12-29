import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { formatRand, type SimState } from '../game/mylife';
import {
  advanceHrCase,
  calculateMonthlyPayslip,
  estimateAnnualTaxReturn,
  fileSarsTaxReturn,
  isPublicSectorJob,
  openHrCase,
  performBossAction,
  performHrAction,
  performWorkmateAction,
  runUnionWageDemand,
  toggleUnionMembership,
  type WorkmateActionId,
} from '../game/devicesAndWorkplace';
import {
  ensureWorkplacePeople,
  type RelChangeChip,
} from '../game/universalWorkplaceEngine';
import { isWorkplaceCooldownActive } from '../game/officeInterviewEngine';

export type WorkplaceTab = 'BOSS' | 'WORKMATES' | 'HR' | 'PAYSLIP' | 'UNION' | 'UIF_GEPF' | 'TAX';

export interface WorkplaceHubModalProps {
  sim: SimState;
  initialTab?: WorkplaceTab;
  onTabChange?: (tab: WorkplaceTab) => void;
  onStartInterview?: (mode: 'promotion' | 'raise') => void;
  onReturnToLog?: () => void;
  onUpdateSim: (next: SimState, noticeMsg: string) => void;
  onClose: () => void;
}

export const WorkplaceHubModal: React.FC<WorkplaceHubModalProps> = ({
  sim,
  initialTab = 'BOSS',
  onTabChange,
  onStartInterview,
  onReturnToLog,
  onUpdateSim,
  onClose,
}) => {
  const [tab, setTabState] = useState<WorkplaceTab>(initialTab);
  const setTab = (next: WorkplaceTab) => {
    setTabState(next);
    onTabChange?.(next);
  };
  const [selectedCoworkerId, setSelectedCoworkerId] = useState<string | null>(null);
  const [grievanceText, setGrievanceText] = useState('');
  const [popup, setPopup] = useState<{
    title: string;
    msg: string;
    incidentMsg?: string;
    chips?: RelChangeChip[];
    returnToLogOnOk?: boolean;
  } | null>(null);

  if (!sim.job) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-[10005] bg-black/80 flex items-center justify-center p-4"
      >
        <div className="w-full max-w-[360px] rounded-2xl bg-[#111827] border border-white/15 p-5 text-white text-center space-y-3">
          <div className="text-4xl">🏢</div>
          <h3 className="text-base font-black">No Active Workplace</h3>
          <p className="text-xs text-slate-300">
            Get a job using your Computer (macOS or Windows) to access your Boss, Workmates, HR, Payslips, UIF, GEPF, and SARS Tax portal.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-sky-500 text-black text-xs font-black"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const ensured = ensureWorkplacePeople(sim);
  const slip = calculateMonthlyPayslip(sim)!;
  const taxEst = estimateAnnualTaxReturn(sim);
  const isPublic = isPublicSectorJob(sim);
  const coworkers = ensured.coworkers;
  const meta = ensured.meta;
  const activeCw = coworkers.find((c) => c.name === selectedCoworkerId) ?? null;
  const uifEmpTotal = sim.uifTotalEmployee ?? 0;
  const uifErTotal = sim.uifTotalEmployer ?? 0;
  const gepfEmpTotal = sim.gepfTotalEmployee ?? 0;
  const gepfErTotal = sim.gepfTotalEmployer ?? 0;
  const gepfCombined = gepfEmpTotal + gepfErTotal;
  const yearsService = Math.max(0, ((sim.jobMonthsWorked ?? 0) / 12)).toFixed(1);
  const perf = Math.round(sim.workPerformance ?? 60);

  const handleBoss = (a: Parameters<typeof performBossAction>[1]) => {
    if ((a === 'ask_promo' || a === 'ask_raise') && onStartInterview) {
      if (isWorkplaceCooldownActive(sim, a)) {
        setPopup({
          title: 'Already Discussed This Year',
          msg: `You already met your boss about a ${a === 'ask_promo' ? 'promotion' : 'raise'} at Age ${sim.age}. Grow older (+1 Age) to try again.`,
        });
        return;
      }
      onStartInterview(a === 'ask_promo' ? 'promotion' : 'raise');
      return;
    }
    const res = performBossAction(sim, a, Math.random, true);
    setPopup({
      title: res.incident ? res.incident.title : res.title,
      msg: res.msg,
      incidentMsg: res.incident?.message,
      chips: res.incident?.chips,
      returnToLogOnOk: res.ok,
    });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleCw = (id: string, a: WorkmateActionId) => {
    const res = performWorkmateAction(sim, id, a, true);
    setSelectedCoworkerId(null);
    setPopup({ title: res.title, msg: res.msg, returnToLogOnOk: res.ok });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleHr = (a: Parameters<typeof performHrAction>[1]) => {
    const res = performHrAction(sim, a, grievanceText);
    const shouldReturn = res.ok && (a === 'grievance' || a === 'wellness');
    setPopup({ title: res.title, msg: res.msg, returnToLogOnOk: shouldReturn });
    if (a === 'grievance' && res.ok) setGrievanceText('');
    if (res.ok && res.state !== sim) {
      onUpdateSim(res.state, res.msg);
      if (a === 'resign') (onReturnToLog ?? onClose)();
    }
  };

  const handleOpenHrCase = (kind: Parameters<typeof openHrCase>[1], subject: string, targetName?: string) => {
    const res = openHrCase(sim, kind, subject, targetName);
    setPopup({ title: res.title, msg: res.msg, returnToLogOnOk: res.ok });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleAdvanceHrCase = (caseId: string) => {
    const res = advanceHrCase(sim, caseId);
    setPopup({ title: res.title, msg: res.msg, returnToLogOnOk: res.ok });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleToggleUnion = () => {
    const res = toggleUnionMembership(sim);
    setPopup({ title: res.title, msg: res.msg });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleUnionDemand = () => {
    const res = runUnionWageDemand(sim);
    setPopup({ title: res.title, msg: res.msg, returnToLogOnOk: res.ok });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleFileTax = () => {
    const res = fileSarsTaxReturn(sim);
    setPopup({ title: res.title, msg: res.msg });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const tabs: { id: WorkplaceTab; label: string }[] = [
    { id: 'BOSS', label: 'Boss' },
    { id: 'WORKMATES', label: `Workmates (${coworkers.length})` },
    { id: 'HR', label: 'HR Desk' },
    { id: 'PAYSLIP', label: 'Payslip' },
    { id: 'UNION', label: 'Union' },
    { id: 'UIF_GEPF', label: 'UIF & GEPF' },
    { id: 'TAX', label: 'SARS Tax' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Workplace Portal"
      className="fixed inset-0 z-[10005] bg-[#0B0D12] text-white flex flex-col overflow-hidden"
    >
      {/* Top Bar */}
      <header className="shrink-0 px-3 py-3 bg-[#0A2A4A] border-b border-white/15 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onReturnToLog ?? onClose}
          className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold flex items-center gap-1 shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <div className="min-w-0 text-center flex-1">
          <h2 className="text-sm font-black truncate">🏢 {sim.job.workplace || 'Workplace Portal'}</h2>
          <p className="text-[11px] text-sky-200 truncate">
            {sim.job.title} · {formatRand(sim.job.monthlySalary)}/mo gross
          </p>
        </div>
        <button
          type="button"
          onClick={onReturnToLog ?? onClose}
          aria-label="Close Workplace"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      {/* Tabs */}
      <nav className="shrink-0 flex gap-1.5 px-3 py-2 bg-[#111827] border-b border-white/10 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              tab === t.id
                ? 'bg-[#38BDF8] text-[#082F49]'
                : 'bg-white/10 text-white/75 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-4 max-w-2xl w-full mx-auto journal-scroll">
        {tab === 'BOSS' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10.5px] uppercase font-bold text-white/50">Line Manager / Boss</div>
                  <div className="text-lg font-black text-white">👔 {ensured.bossName}</div>
                  <div className="text-xs text-sky-300">
                    Mood: {ensured.bossMood} · {meta.bossPersonality} · Rel {meta.bossRelation}% · Warnings: {sim.jobWarnings ?? 0}/3
                  </div>
                  {meta.nickname && (
                    <div className="text-[10.5px] text-amber-300 font-bold mt-0.5">
                      Office nickname: &ldquo;{meta.nickname}&rdquo;
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-[10.5px] uppercase font-bold text-white/50">Service</div>
                  <div className="text-sm font-black tabular-nums">{yearsService} yrs</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>Performance Rating</span>
                  <span className="tabular-nums">{perf}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      perf >= 70 ? 'bg-emerald-500' : perf >= 45 ? 'bg-amber-400' : 'bg-red-500'
                    }`}
                    style={{ width: `${perf}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'work_harder' as const, emoji: '💪', title: 'Work Harder', sub: 'Performance +10% · counts toward promotion' },
                { id: 'suck_up' as const, emoji: '☕', title: 'Impress / Suck Up', sub: 'Try to improve boss mood' },
                { id: 'ask_raise' as const, emoji: '💰', title: 'Ask for Raise', sub: 'Office salary review · 1× per year' },
                { id: 'ask_promo' as const, emoji: '📈', title: 'Request Promotion', sub: 'Office interview with boss · 1× per year' },
                { id: 'sick_leave' as const, emoji: '🤒', title: 'Take Sick Day', sub: 'Rest up (+6 Health, +5 Happy)' },
                { id: 'annual_leave' as const, emoji: '🌴', title: 'Take 5-Day Leave', sub: `${sim.leaveDaysRemaining ?? 21} days remaining` },
              ].map((b) => {
                const cooled = isWorkplaceCooldownActive(sim, b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => handleBoss(b.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 ${
                      cooled
                        ? 'bg-[#121620] border-white/5 opacity-60'
                        : 'bg-[#161A24] hover:bg-[#1E2534] border-white/10'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{b.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-black text-white">{b.title}</span>
                        {cooled && (
                          <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded bg-white/10 text-white/60 shrink-0">
                            Done this yr
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-white/60 leading-snug">{b.sub}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'WORKMATES' && (
          <div className="space-y-2.5">
            {coworkers.length === 0 ? (
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-6 text-center text-xs text-white/60">
                Workmates will appear after your first work cycle (+5 Months).
              </div>
            ) : (
              coworkers.map((cw) => (
                <button
                  key={cw.name}
                  type="button"
                  onClick={() => setSelectedCoworkerId(cw.name)}
                  className="w-full rounded-xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 p-3 flex items-center justify-between gap-3 text-left"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-black text-white truncate">🧑🏾‍💼 {cw.name}</span>
                      {cw.isWorkFriend && (
                        <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                          Work Friend
                        </span>
                      )}
                      {cw.isWorkEnemy && (
                        <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded bg-red-500/20 text-red-300">
                          Work Enemy
                        </span>
                      )}
                      {cw.isRival && !cw.isWorkEnemy && (
                        <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                          Rival
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-sky-300 truncate">
                      {cw.role} · Mood: {cw.mood}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {cw.traits.map((tr) => (
                        <span
                          key={tr}
                          className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-white/80"
                        >
                          {tr}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="w-24 shrink-0 space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-white/70">
                      <span>Rel</span>
                      <span className="tabular-nums">{cw.relation}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          cw.relation >= 60 ? 'bg-emerald-500' : cw.relation >= 35 ? 'bg-amber-400' : 'bg-red-500'
                        }`}
                        style={{ width: `${cw.relation}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {tab === 'HR' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-sky-300">
                Submit HR Grievance
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={grievanceText}
                  onChange={(e) => setGrievanceText(e.target.value)}
                  placeholder="e.g. Overtime pay, unfair warning..."
                  className="flex-1 rounded-xl bg-black/40 border border-white/15 px-3 py-2 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => handleHr('grievance')}
                  className="px-4 py-2 rounded-xl bg-sky-500 text-black text-xs font-black shrink-0"
                >
                  Log Case
                </button>
              </div>
              {(sim.hrGrievances ?? []).length > 0 && (
                <div className="pt-2 space-y-1.5 border-t border-white/10">
                  {(sim.hrGrievances ?? []).map((g) => (
                    <div key={g.id} className="text-[11px] flex items-center justify-between text-white/80">
                      <span className="truncate">• {g.subject} (Age {g.age})</span>
                      <span className="text-amber-300 font-bold shrink-0 ml-2">{g.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Active Multi-Stage HR Case Chains */}
            {meta.hrCases.length > 0 && (
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-4 space-y-2.5">
                <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                  Active HR Case Chains
                </div>
                {meta.hrCases.map((hc) => (
                  <div key={hc.id} className="rounded-xl bg-black/30 border border-white/10 p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="truncate">{hc.subject}</span>
                      <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 shrink-0">
                        {hc.stage === 'complaint' ? '1/3 Complaint' : hc.stage === 'meeting' ? '2/3 Meeting' : '3/3 Outcome'}
                      </span>
                    </div>
                    {hc.outcomeText ? (
                      <div className="text-[11px] text-white/75">{hc.outcomeText}</div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAdvanceHrCase(hc.id)}
                        className="px-3 py-1.5 rounded-lg bg-sky-500 text-black text-[11px] font-black"
                      >
                        {hc.stage === 'complaint' ? 'Attend HR Meeting →' : 'View Final Outcome →'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { kind: 'report_person' as const, label: '⚠️ Report Workmate / Boss', sub: 'Formal misconduct case chain', target: ensured.bossName },
                { kind: 'dispute' as const, label: '⚖️ Workplace Dispute', sub: 'Hours, shifts, or unfair warning' },
                { kind: 'harassment' as const, label: '🛡️ Harassment Case', sub: 'Bias, bullying, or toxic incident' },
                { kind: 'injury' as const, label: '🩹 Injury on Duty', sub: 'IOD claim & compensation hearing' },
                { kind: 'transfer' as const, label: '🔁 Request Transfer', sub: 'Move branch for a fresh start' },
              ].map((hcBtn) => (
                <button
                  key={hcBtn.kind}
                  type="button"
                  onClick={() => handleOpenHrCase(hcBtn.kind, hcBtn.label.replace(/^[^ ]+ /, ''), hcBtn.target)}
                  className="p-3.5 rounded-xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 text-left"
                >
                  <div className="text-sm font-black">{hcBtn.label}</div>
                  <div className="text-[11px] text-white/60">{hcBtn.sub}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleHr('letter')}
                className="p-3.5 rounded-xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 text-left"
              >
                <div className="text-sm font-black">📄 Confirmation Letter</div>
                <div className="text-[11px] text-white/60">Official proof of employment &amp; salary</div>
              </button>
              <button
                type="button"
                onClick={() => handleHr('leave_check')}
                className="p-3.5 rounded-xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 text-left"
              >
                <div className="text-sm font-black">🗓️ Check Leave Balance</div>
                <div className="text-[11px] text-white/60">Annual, sick &amp; family responsibility days</div>
              </button>
              <button
                type="button"
                onClick={() => handleHr('wellness')}
                className="p-3.5 rounded-xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 text-left"
              >
                <div className="text-sm font-black">💚 Employee Wellness (EAP)</div>
                <div className="text-[11px] text-white/60">Free health &amp; stress counselling</div>
              </button>
              <button
                type="button"
                onClick={() => handleHr('resign')}
                className="p-3.5 rounded-xl bg-red-950/60 hover:bg-red-900/60 border border-red-500/40 text-left"
              >
                <div className="text-sm font-black text-red-200">🚪 Resign from Job</div>
                <div className="text-[11px] text-red-200/75">Keep UIF &amp; GEPF records intact</div>
              </button>
            </div>
          </div>
        )}

        {tab === 'PAYSLIP' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white text-[#111827] p-4 shadow-xl space-y-3">
              <div className="flex items-start justify-between border-b border-slate-200 pb-2.5">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-sky-700">
                    Official Monthly Payslip (ZAR)
                  </div>
                  <div className="text-base font-black">{slip.employer}</div>
                  <div className="text-xs text-slate-600">{sim.name} · {slip.jobTitle}</div>
                </div>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {slip.isPublicSector ? 'GEPF Active' : 'Private Sector'}
                </span>
              </div>

              <div className="space-y-1.5 text-xs tabular-nums">
                <div className="flex justify-between font-bold">
                  <span>Basic Gross Earnings</span>
                  <span className="text-emerald-700">{formatRand(slip.grossMonthly)}</span>
                </div>
                {slip.overtimeMonthly > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Plus: Overtime (Work Harder)</span>
                    <span>+{formatRand(slip.overtimeMonthly)}</span>
                  </div>
                )}
                {slip.sickDeductionMonthly > 0 && (
                  <div className="flex justify-between text-red-700">
                    <span>Less: Unpaid Sick Deductions</span>
                    <span>-{formatRand(slip.sickDeductionMonthly)}</span>
                  </div>
                )}
                <div className="flex justify-between text-red-700">
                  <span>Less: SARS PAYE Income Tax ({slip.effectiveTaxPct.toFixed(1)}%)</span>
                  <span>-{formatRand(slip.payeMonthly)}</span>
                </div>
                <div className="flex justify-between text-red-700">
                  <span>Less: UIF Employee (1%, capped R177.12)</span>
                  <span>-{formatRand(slip.uifEmployeeMonthly)}</span>
                </div>
                <div className="flex justify-between text-red-700">
                  <span>Less: {slip.isPublicSector ? 'GEPF Pension (7.5%)' : 'Pension (N/A Private)'}</span>
                  <span>-{formatRand(slip.gepfEmployeeMonthly)}</span>
                </div>
                {slip.unionDuesMonthly > 0 && (
                  <div className="flex justify-between text-red-700">
                    <span>Less: Union Dues ({meta.union.unionName.split(' ')[0]})</span>
                    <span>-{formatRand(slip.unionDuesMonthly)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t-2 border-slate-900 text-sm font-black">
                  <span>NET TAKE-HOME PAY</span>
                  <span className="text-emerald-700">{formatRand(slip.netMonthly)}</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-100 p-2.5 text-[11px] text-slate-700 space-y-0.5 tabular-nums">
                <div className="font-black text-slate-800">Employer Contributions (Paid on your behalf)</div>
                <div className="flex justify-between">
                  <span>UIF Employer (1%)</span>
                  <span>{formatRand(slip.uifEmployerMonthly)}/mo</span>
                </div>
                <div className="flex justify-between">
                  <span>GEPF Employer (13%)</span>
                  <span>{formatRand(slip.gepfEmployerMonthly)}/mo</span>
                </div>
              </div>
            </div>

            {(sim.payslipHistory ?? []).length > 0 && (
              <div className="rounded-2xl bg-[#161A24] border border-white/10 p-3 space-y-2">
                <div className="text-xs font-black uppercase text-white/60">Past Payslip History</div>
                <div className="divide-y divide-white/10">
                  {(sim.payslipHistory ?? []).slice(0, 8).map((ps) => (
                    <div key={ps.id} className="py-2 flex items-center justify-between text-xs tabular-nums">
                      <div>
                        <div className="font-bold">{ps.periodLabel} · {ps.monthsCovered}mo</div>
                        <div className="text-[10.5px] text-white/55">
                          Gross {formatRand(ps.grossPay)} · Tax -{formatRand(ps.payeTax)} · UIF -{formatRand(ps.uifEmployee)}
                          {ps.gepfEmployee > 0 ? ` · GEPF -${formatRand(ps.gepfEmployee)}` : ''}
                        </div>
                      </div>
                      <div className="font-mono font-black text-emerald-400">
                        {formatRand(ps.netPay)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'UNION' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#161A24] border border-sky-400/35 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10.5px] uppercase font-bold text-sky-300">Trade Union &amp; Bargaining</div>
                  <div className="text-base font-black text-white">✊ {meta.union.unionName}</div>
                </div>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded shrink-0 ${
                    meta.union.joined ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-white/70'
                  }`}
                >
                  {meta.union.joined ? 'Member' : 'Not Joined'}
                </span>
              </div>
              <div className="text-xs text-white/75 space-y-1">
                <div>Shop Steward: <strong className="text-white">{meta.union.stewardName}</strong></div>
                <div>Monthly Dues: <strong className="text-emerald-400">{formatRand(meta.union.monthlyDues)}/mo</strong></div>
                <div>Benefits: +18% HR dispute win rate, legal representation, and collective wage demands.</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleToggleUnion}
                  className={`py-2.5 rounded-xl text-xs font-black ${
                    meta.union.joined
                      ? 'bg-red-950/60 border border-red-500/40 text-red-200'
                      : 'bg-emerald-500 text-black'
                  }`}
                >
                  {meta.union.joined ? 'Leave Union' : `Join Union (${formatRand(meta.union.monthlyDues)}/mo)`}
                </button>
                <button
                  type="button"
                  disabled={!meta.union.joined}
                  onClick={handleUnionDemand}
                  className={`py-2.5 rounded-xl text-xs font-black ${
                    meta.union.joined
                      ? 'bg-sky-500 text-black'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  📣 Wage Demand / Strike Talk
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'UIF_GEPF' && (
          <div className="space-y-3">
            {/* UIF Card */}
            <div className="rounded-2xl bg-[#161A24] border border-sky-400/35 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="text-sm font-black text-sky-300">🛡️ UIF — Unemployment Insurance Fund</div>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  Contributing
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                <div className="rounded-xl bg-black/35 p-2.5">
                  <div className="text-[10px] text-white/55 font-bold">Employee (1%)</div>
                  <div className="text-xs font-black text-white mt-0.5">{formatRand(uifEmpTotal)}</div>
                </div>
                <div className="rounded-xl bg-black/35 p-2.5">
                  <div className="text-[10px] text-white/55 font-bold">Employer (1%)</div>
                  <div className="text-xs font-black text-white mt-0.5">{formatRand(uifErTotal)}</div>
                </div>
                <div className="rounded-xl bg-black/35 p-2.5">
                  <div className="text-[10px] text-white/55 font-bold">Total Fund</div>
                  <div className="text-xs font-black text-emerald-400 mt-0.5">{formatRand(uifEmpTotal + uifErTotal)}</div>
                </div>
              </div>
              <div className="text-[11px] text-white/70 leading-snug">
                Monthly Rate: {formatRand(slip.uifEmployeeMonthly)}/mo employee + {formatRand(slip.uifEmployerMonthly)}/mo employer (SA statutory cap R177.12/mo). Provides income support if retrenched or on maternity leave.
              </div>
            </div>

            {/* GEPF Card */}
            <div className="rounded-2xl bg-[#161A24] border border-emerald-400/35 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="text-sm font-black text-emerald-300">🏛️ GEPF — Gov. Employees Pension Fund</div>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded ${
                    isPublic
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-white/10 text-white/70'
                  }`}
                >
                  {isPublic ? 'Active Member' : 'Private Sector'}
                </span>
              </div>
              <div className="text-[11.5px] text-white/75">
                Member No:{' '}
                <strong className="font-mono text-white">
                  {sim.gepfMemberNumber || (isPublic ? 'Assigns on next payday' : 'Not enrolled (Public sector only)')}
                </strong>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                <div className="rounded-xl bg-black/35 p-2.5">
                  <div className="text-[10px] text-white/55 font-bold">Employee (7.5%)</div>
                  <div className="text-xs font-black text-white mt-0.5">{formatRand(gepfEmpTotal)}</div>
                </div>
                <div className="rounded-xl bg-black/35 p-2.5">
                  <div className="text-[10px] text-white/55 font-bold">Gov (13%)</div>
                  <div className="text-xs font-black text-white mt-0.5">{formatRand(gepfErTotal)}</div>
                </div>
                <div className="rounded-xl bg-black/35 p-2.5">
                  <div className="text-[10px] text-white/55 font-bold">Total Accrued</div>
                  <div className="text-xs font-black text-emerald-400 mt-0.5">{formatRand(gepfCombined)}</div>
                </div>
              </div>
              <div className="text-[11px] text-white/70 leading-snug">
                {isPublic
                  ? `You contribute 7.5% (${formatRand(slip.gepfEmployeeMonthly)}/mo) and Government contributes 13% (${formatRand(slip.gepfEmployerMonthly)}/mo). Service: ${yearsService} yrs.`
                  : 'GEPF covers South African government, SAPS, SANDF, public health & education employees. Previously accrued balances remain preserved here.'}
              </div>
            </div>
          </div>
        )}

        {tab === 'TAX' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#161A24] border border-amber-400/35 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10.5px] font-black uppercase tracking-wider text-amber-300">
                    SARS eFiling · ITR12 Tax Return
                  </div>
                  <div className="text-base font-black text-white">Tax Year Age {sim.age}</div>
                </div>
                <span
                  className={`text-[10.5px] font-black px-2.5 py-1 rounded-lg ${
                    taxEst.alreadyFiledThisYear
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-200'
                  }`}
                >
                  {taxEst.alreadyFiledThisYear ? 'Filed ✓' : 'Action Due'}
                </span>
              </div>

              <div className="space-y-1.5 text-xs tabular-nums">
                <div className="flex justify-between">
                  <span className="text-white/70">Annual / YTD Gross Income</span>
                  <span className="font-bold">{formatRand(taxEst.annualGross)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Less: GEPF / Retirement Deduction</span>
                  <span className="font-bold text-emerald-400">-{formatRand(taxEst.gepfDeduction)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Taxable Income</span>
                  <span className="font-bold">{formatRand(taxEst.taxableIncome)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Assessed Annual Tax (SA Brackets)</span>
                  <span className="font-bold text-red-300">{formatRand(taxEst.calculatedAnnualTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">PAYE Already Withheld</span>
                  <span className="font-bold text-sky-300">{formatRand(taxEst.payeAlreadyPaid)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/15 text-sm font-black">
                  <span>{taxEst.refundOrOwed >= 0 ? 'Estimated SARS Refund' : 'Estimated Tax Owed'}</span>
                  <span className={taxEst.refundOrOwed >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                    {taxEst.refundOrOwed >= 0 ? '+' : '-'}
                    {formatRand(Math.abs(taxEst.refundOrOwed))}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={taxEst.alreadyFiledThisYear}
                onClick={handleFileTax}
                className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-wide ${
                  taxEst.alreadyFiledThisYear
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                }`}
              >
                {taxEst.alreadyFiledThisYear
                  ? `ITR12 Already Filed for Age ${sim.age}`
                  : 'Submit ITR12 Tax Return to SARS'}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Workmate Action Sheet */}
      {activeCw && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCoworkerId(null)}
          className="fixed inset-0 z-[10015] bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[330px] rounded-2xl bg-[#161A24] border border-white/15 p-4 space-y-2.5 text-white"
          >
            <div className="text-center pb-1">
              <div className="text-3xl">🧑🏾‍💼</div>
              <div className="text-base font-black">{activeCw.name}</div>
              <div className="text-xs text-sky-300">
                {activeCw.role} · Rel {activeCw.relation}% · {activeCw.mood}
              </div>
              <div className="flex justify-center flex-wrap gap-1 mt-1">
                {activeCw.traits.map((tr) => (
                  <span key={tr} className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/85">
                    {tr}
                  </span>
                ))}
              </div>
            </div>
            {(
              [
                ['talk', '💬 Talk'],
                ['help', '🤝 Help with Work'],
                ['gossip', '🗣️ Gossip'],
                ['borrow_money', '💸 Borrow Money'],
                ['invite_braai', '🔥 Invite Braai (-R180)'],
                ['report_boss', '📋 Report to Boss'],
                ['confront', '😤 Confront'],
              ] as const
            ).map(([act, lbl]) => {
              const cooled = isWorkplaceCooldownActive(sim, `cw_${activeCw.name}_${act}`);
              return (
                <button
                  key={act}
                  type="button"
                  onClick={() => handleCw(activeCw.name, act)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-between ${
                    cooled
                      ? 'bg-white/5 text-white/45'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  <span>{lbl}</span>
                  {cooled && <span className="text-[9.5px] opacity-75">Done this yr</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedCoworkerId(null)}
              className="w-full py-2 text-xs text-white/60 font-bold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Unified Dark Result Popup */}
      {popup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10020] bg-black/80 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[380px] rounded-[20px] bg-[#0F1115] border border-[#2A2E38] text-white overflow-hidden shadow-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1A1D24] border border-[#2A2E38] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
                🏢 Workplace
              </span>
            </div>
            <h3 className="text-[20px] font-bold text-white leading-snug">{popup.title}</h3>
            <div className="rounded-[14px] bg-[#1A1D24] border border-[#2A2E38] p-3.5 space-y-2 text-[13.5px] text-[#C7CDD6] leading-relaxed">
              <p>{popup.msg}</p>
              {popup.incidentMsg && (
                <p className="pt-2 border-t border-[#2A2E38] text-white/90">{popup.incidentMsg}</p>
              )}
            </div>
            {popup.chips && popup.chips.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {popup.chips.map((ch, idx) => (
                  <span
                    key={`${ch.name}_${idx}`}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold border ${
                      ch.delta >= 0
                        ? 'bg-[#22C55E]/15 text-[#4ADE80] border-[#22C55E]/40'
                        : 'bg-[#EF4444]/15 text-[#FCA5A5] border-[#EF4444]/40'
                    }`}
                  >
                    {ch.name} {ch.delta >= 0 ? `+${ch.delta}` : ch.delta} {ch.emoji}
                    {ch.tag ? ` ${ch.tag}` : ''}
                  </span>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                const shouldReturn = Boolean(popup.returnToLogOnOk);
                setPopup(null);
                if (shouldReturn && onReturnToLog) onReturnToLog();
              }}
              className="w-full py-3 rounded-[14px] bg-[#1F232E] hover:bg-[#2A3040] border border-[#2A2E38] text-[15px] font-bold text-white transition-colors"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
