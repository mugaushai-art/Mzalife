import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { formatRand, type SimState } from '../game/mylife';
import {
  calculateMonthlyPayslip,
  estimateAnnualTaxReturn,
  fileSarsTaxReturn,
  isPublicSectorJob,
  performBossAction,
  performHrAction,
  performWorkmateAction,
} from '../game/devicesAndWorkplace';

export interface WorkplaceHubModalProps {
  sim: SimState;
  onUpdateSim: (next: SimState, noticeMsg: string) => void;
  onClose: () => void;
}

type WorkplaceTab = 'BOSS' | 'WORKMATES' | 'HR' | 'PAYSLIP' | 'UIF_GEPF' | 'TAX';

export const WorkplaceHubModal: React.FC<WorkplaceHubModalProps> = ({
  sim,
  onUpdateSim,
  onClose,
}) => {
  const [tab, setTab] = useState<WorkplaceTab>('BOSS');
  const [selectedCoworkerId, setSelectedCoworkerId] = useState<string | null>(null);
  const [grievanceText, setGrievanceText] = useState('');
  const [popup, setPopup] = useState<{ title: string; msg: string } | null>(null);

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

  const slip = calculateMonthlyPayslip(sim)!;
  const taxEst = estimateAnnualTaxReturn(sim);
  const isPublic = isPublicSectorJob(sim);
  const coworkers = sim.coworkers ?? [];
  const activeCw = coworkers.find((c) => c.name === selectedCoworkerId) ?? null;
  const uifEmpTotal = sim.uifTotalEmployee ?? 0;
  const uifErTotal = sim.uifTotalEmployer ?? 0;
  const gepfEmpTotal = sim.gepfTotalEmployee ?? 0;
  const gepfErTotal = sim.gepfTotalEmployer ?? 0;
  const gepfCombined = gepfEmpTotal + gepfErTotal;
  const yearsService = Math.max(0, ((sim.jobMonthsWorked ?? 0) / 12)).toFixed(1);
  const perf = Math.round(sim.workPerformance ?? 60);

  const handleBoss = (a: Parameters<typeof performBossAction>[1]) => {
    const res = performBossAction(sim, a);
    setPopup({ title: res.title, msg: res.msg });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleCw = (id: string, a: Parameters<typeof performWorkmateAction>[2]) => {
    const res = performWorkmateAction(sim, id, a);
    setSelectedCoworkerId(null);
    setPopup({ title: res.title, msg: res.msg });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleHr = (a: Parameters<typeof performHrAction>[1]) => {
    const res = performHrAction(sim, a, grievanceText);
    setPopup({ title: res.title, msg: res.msg });
    if (a === 'grievance' && res.ok) setGrievanceText('');
    if (res.ok && res.state !== sim) {
      onUpdateSim(res.state, res.msg);
      if (a === 'resign') onClose();
    }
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
          onClick={onClose}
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
          onClick={onClose}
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
                  <div className="text-lg font-black text-white">👔 {sim.bossName || 'Mr. Mokoena'}</div>
                  <div className="text-xs text-sky-300">Mood: {sim.bossMood || 'Neutral'} · Warnings: {sim.jobWarnings ?? 0}/3</div>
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
                { id: 'ask_raise' as const, emoji: '💰', title: 'Ask for Raise', sub: 'Requires strong performance (72%+)' },
                { id: 'ask_promo' as const, emoji: '📈', title: 'Request Promotion', sub: 'Needs 80%+ rating & hard work' },
                { id: 'sick_leave' as const, emoji: '🤒', title: 'Take Sick Day', sub: 'Rest up (+6 Health, +5 Happy)' },
                { id: 'annual_leave' as const, emoji: '🌴', title: 'Take 5-Day Leave', sub: `${sim.leaveDaysRemaining ?? 21} days remaining` },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleBoss(b.id)}
                  className="p-3 rounded-xl bg-[#161A24] hover:bg-[#1E2534] border border-white/10 text-left flex items-center gap-3"
                >
                  <span className="text-2xl shrink-0">{b.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-black text-white">{b.title}</div>
                    <div className="text-[11px] text-white/60 leading-snug">{b.sub}</div>
                  </div>
                </button>
              ))}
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
                  <div className="min-w-0">
                    <div className="text-sm font-black text-white truncate">🧑🏾‍💼 {cw.name}</div>
                    <div className="text-[11px] text-sky-300 truncate">{cw.role}</div>
                  </div>
                  <div className="w-28 shrink-0 space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-white/70">
                      <span>Bond</span>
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
                <div className="flex justify-between text-red-700">
                  <span>Less: SARS PAYE Income Tax ({slip.effectiveTaxPct.toFixed(1)}%)</span>
                  <span>-{formatRand(slip.payeMonthly)}</span>
                </div>
                <div className="flex justify-between text-red-700">
                  <span>Less: UIF Employee (1%, capped R177.12)</span>
                  <span>-{formatRand(slip.uifEmployeeMonthly)}</span>
                </div>
                <div className="flex justify-between text-red-700">
                  <span>Less: {slip.isPublicSector ? 'GEPF Pension (7.5%)' : 'GEPF Pension (N/A Private)'}</span>
                  <span>-{formatRand(slip.gepfEmployeeMonthly)}</span>
                </div>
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
              <div className="text-xs text-sky-300">{activeCw.role} · Bond {activeCw.relation}%</div>
            </div>
            {(
              [
                ['chat', '💬 Chat'],
                ['compliment', '👏 Compliment'],
                ['coffee', '☕ Coffee & Kota (-R85)'],
                ['help', '🤝 Help with Project'],
                ['prank', '😜 Office Prank'],
                ['argue', '🔥 Argue'],
              ] as const
            ).map(([act, lbl]) => (
              <button
                key={act}
                type="button"
                onClick={() => handleCw(activeCw.name, act)}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
              >
                {lbl}
              </button>
            ))}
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

      {/* Result Popup */}
      {popup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10020] bg-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[350px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl text-center">
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              Workplace HR
            </div>
            <div className="p-5 space-y-3">
              <div className="text-4xl leading-none">🏢</div>
              <h3 className="text-[19px] font-black">{popup.title}</h3>
              <p className="text-[14px] leading-snug">{popup.msg}</p>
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
