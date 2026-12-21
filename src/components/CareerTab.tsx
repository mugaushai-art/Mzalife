import React, { useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, GraduationCap, Sparkles } from 'lucide-react';
import { formatZAR } from '../game/engine';
import { CAREERS, DEGREES, SIDE_HUSTLES } from '../game/saData';
import { DegreeProgram, JobOption, PlayerCharacter } from '../game/types';

interface CareerTabProps {
  player: PlayerCharacter;
  onEnrollDegree: (deg: DegreeProgram, funding: 'NSFAS' | 'Student Loan' | 'Cash') => void;
  onApplyJob: (job: JobOption) => void;
  onResignJob: () => void;
  onWorkHarder: () => void;
  onToggleHustle: (hustleId: string) => void;
}

export const CareerTab: React.FC<CareerTabProps> = ({
  player,
  onEnrollDegree,
  onApplyJob,
  onResignJob,
  onWorkHarder,
  onToggleHustle,
}) => {
  const [subPage, setSubPage] = useState<'main' | 'jobs' | 'education' | 'hustles'>('main');
  const [fundingChoice, setFundingChoice] = useState<'NSFAS' | 'Student Loan' | 'Cash'>('NSFAS');

  const isAdult = player.age >= 16;
  const inTertiary = player.education.level === 'University' || player.education.level === 'TVET College';

  if (subPage === 'jobs') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSubPage('main')}
            className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          <span className="text-xs font-mono text-[#94A3B8] tabular-nums">Smarts: {player.stats.smarts}%</span>
        </div>

        <h3 className="font-display text-base font-bold text-white">South African Job Market</h3>

        {!isAdult ? (
          <p className="text-sm text-[#94A3B8] p-4 rounded-xl border border-white/10 bg-[#1F2229]">
            Finish primary and early high school first. Formal jobs unlock at age 16.
          </p>
        ) : (
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {CAREERS.map((job) => {
              const isCurrent = player.job?.id === job.id;
              const hasMatricOk = job.requiredCategory !== 'Matric' || player.hasMatric;
              const hasDegreeOk =
                !job.requiredCategory ||
                job.requiredCategory === 'None' ||
                job.requiredCategory === 'Matric' ||
                player.completedDegrees.some((dn) => DEGREES.find((d) => d.name === dn)?.category === job.requiredCategory);
              const smartsOk = player.stats.smarts >= job.minSmarts;
              const eligible = hasMatricOk && hasDegreeOk && smartsOk && player.inPrisonYearsLeft === 0;

              return (
                <div key={job.id} className="px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{job.title}</div>
                    <div className="text-xs text-[#94A3B8] truncate">
                      {job.company} · {job.sector}
                    </div>
                    <div className="text-[11px] font-mono text-[#4ADE80] tabular-nums">
                      {formatZAR(job.annualSalary)}/yr · Req: {job.requiredCategory || 'None'} ({job.minSmarts}% Smarts)
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isCurrent || !eligible}
                    onClick={() => {
                      onApplyJob(job);
                      setSubPage('main');
                    }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'bg-[#064E3B] text-[#6EE7B7]'
                        : eligible
                        ? 'bg-[#16A34A] hover:bg-[#15803D] text-white'
                        : 'bg-white/5 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    {isCurrent ? 'Current' : eligible ? 'Apply' : 'Locked'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (subPage === 'education') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10 space-y-1.5">
          <div className="text-xs font-semibold text-[#67E8F9]">Current Academic Path</div>
          <div className="text-sm font-bold text-white">
            {player.education.level !== 'None'
              ? `${player.education.level} · ${player.education.institution}`
              : player.hasMatric
              ? 'Matric Completed'
              : 'Not Enrolled'}
          </div>
          {player.education.programName && (
            <div className="text-xs text-[#CBD5E1] font-mono tabular-nums">
              {player.education.programName} ({player.education.yearsCompleted}/{player.education.yearsRequired} yrs)
            </div>
          )}
          {player.completedDegrees.length > 0 && (
            <div className="text-xs text-[#4ADE80] font-medium pt-1">
              Graduated: {player.completedDegrees.join(' · ')}
            </div>
          )}
          {player.studentDebt > 0 && (
            <div className="text-xs text-[#F87171] font-mono tabular-nums">
              Student Loan: {formatZAR(player.studentDebt)}
            </div>
          )}
        </div>

        {player.age >= 18 && player.hasMatric && !inTertiary && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-white">University / TVET</h4>
              <div className="flex items-center gap-1 p-0.5 bg-black/40 rounded-lg border border-white/10">
                {(['NSFAS', 'Student Loan', 'Cash'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFundingChoice(f)}
                    className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                      fundingChoice === f ? 'bg-[#14B8A6] text-black' : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
              {DEGREES.map((deg) => {
                const alreadyHas = player.completedDegrees.includes(deg.name);
                const smartsOk = player.stats.smarts >= deg.minSmarts;
                return (
                  <div key={deg.id} className="px-4 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{deg.name}</div>
                      <div className="text-xs font-mono text-[#94A3B8] tabular-nums">
                        {deg.yearsRequired} yrs · {formatZAR(deg.annualTuition)}/yr · {deg.minSmarts}% Smarts
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={alreadyHas || !smartsOk}
                      onClick={() => {
                        onEnrollDegree(deg, fundingChoice);
                        setSubPage('main');
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        alreadyHas
                          ? 'bg-[#064E3B] text-[#6EE7B7]'
                          : smartsOk
                          ? 'bg-[#16A34A] hover:bg-[#15803D] text-white'
                          : 'bg-white/5 text-white/30 cursor-not-allowed'
                      }`}
                    >
                      {alreadyHas ? 'Done' : 'Enroll'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (subPage === 'hustles') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubPage('main')}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <h3 className="font-display text-base font-bold text-white">Mzansi Side Hustles</h3>

        {player.age < 18 ? (
          <p className="text-sm text-[#94A3B8] p-4 rounded-xl border border-white/10 bg-[#1F2229]">
            Side hustles unlock at age 18.
          </p>
        ) : (
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {SIDE_HUSTLES.map((h) => {
              const active = player.activeHustles.includes(h.id);
              const canAfford = player.bankBalance >= h.startupCost && player.stats.smarts >= h.minSmarts;
              return (
                <div key={h.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-white">{h.name}</div>
                      <p className="text-xs text-[#94A3B8] mt-0.5">{h.description}</p>
                    </div>
                    <button
                      type="button"
                      disabled={!active && !canAfford}
                      onClick={() => onToggleHustle(h.id)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#7F1D1D] text-[#FCA5A5] hover:bg-[#991B1B]'
                          : canAfford
                          ? 'bg-[#16A34A] text-white hover:bg-[#15803D]'
                          : 'bg-white/5 text-white/30 cursor-not-allowed'
                      }`}
                    >
                      {active ? 'Close' : `Start (${formatZAR(h.startupCost)})`}
                    </button>
                  </div>
                  <div className="text-[11px] font-mono text-[#4ADE80] tabular-nums">
                    Annual Profit: {formatZAR(h.annualProfitRange[0])} to {formatZAR(h.annualProfitRange[1])}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#67E8F9]">Current Status</div>
            {player.job ? (
              <>
                <div className="font-display text-base font-bold text-white truncate">{player.job.title}</div>
                <div className="text-xs text-[#94A3B8]">{player.job.company} · Perf {player.job.performance}%</div>
              </>
            ) : (
              <div className="text-sm font-semibold text-white">
                {player.education.level !== 'None'
                  ? `${player.education.level} · ${player.education.institution}`
                  : 'Unemployed'}
              </div>
            )}
          </div>
          {player.job && (
            <div className="text-right shrink-0">
              <div className="font-mono text-sm font-bold text-[#4ADE80] tabular-nums">
                {formatZAR(player.job.annualSalary)}
              </div>
              <div className="text-[11px] text-[#94A3B8]">gross/yr</div>
            </div>
          )}
        </div>

        {player.job && (
          <div className="flex items-center gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onWorkHarder}
              className="flex-1 px-3 py-2 text-xs font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap"
            >
              Work Harder (+Perf)
            </button>
            <button
              type="button"
              onClick={onResignJob}
              className="px-3 py-2 text-xs font-bold text-[#FCA5A5] bg-[#7F1D1D]/70 hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap"
            >
              Resign
            </button>
          </div>
        )}
      </div>

      <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
        <button
          type="button"
          onClick={() => setSubPage('jobs')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shrink-0">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Jobs</div>
              <div className="text-xs text-[#94A3B8]">Browse South African career listings</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setSubPage('education')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Education & Universities</div>
              <div className="text-xs text-[#94A3B8]">Wits, UCT, Tuks, TVET & NSFAS funding</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setSubPage('hustles')}
          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#D97706] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Side Hustles</div>
              <div className="text-xs text-[#94A3B8]">
                Kota Stand, Bolt, Spaza Shop, Freelance ({player.activeHustles.length} active)
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
        </button>
      </div>
    </div>
  );
};
