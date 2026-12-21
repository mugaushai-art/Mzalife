import React, { useState } from 'react';
import {
  formatRand,
  getHighSchoolOptions,
  HighSchoolOptionId,
  SchoolReportCard,
  SimState,
} from '../game/mylife';

function getMarkColor(val: number): string {
  if (val >= 80) return 'text-[#16A34A]';
  if (val >= 60) return 'text-[#0A1931]';
  if (val >= 40) return 'text-[#D97706]';
  return 'text-[#DC2626]';
}

function getMarkBar(val: number): string {
  if (val >= 80) return 'bg-[#22C55E]';
  if (val >= 60) return 'bg-[#22C55E]';
  if (val >= 40) return 'bg-[#F59E0B]';
  return 'bg-[#DC2626]';
}

/* ============================================================================
   1. REPORT CARD MODAL (End of Grade 1 .. Grade 12)
   ============================================================================ */
interface ReportCardModalProps {
  report: SchoolReportCard;
  onContinue: () => void;
}

export const ReportCardModal: React.FC<ReportCardModalProps> = ({ report, onContinue }) => {
  const subjects: { name: string; mark: number }[] = [
    { name: 'Mathematics', mark: report.maths },
    { name: 'English', mark: report.english },
    { name: 'Life Skills', mark: report.lifeSkills },
  ];
  if (report.extraSubjectName && typeof report.extraSubjectMark === 'number') {
    subjects.push({ name: report.extraSubjectName, mark: report.extraSubjectMark });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Grade ${report.grade} Report Card`}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3"
    >
      <div className="w-[88%] max-w-[340px] max-h-[60dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col animate-choice-slide-up">
        <header className="relative h-[50px] shrink-0 bg-[#0A1931] text-white px-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg leading-none shrink-0" style={{ color: '#FFD700' }}>
              {report.topAchiever ? '🏆' : report.passed ? '📄' : '📉'}
            </span>
            <div className="min-w-0 leading-tight">
              <h2 className="text-[14px] font-bold tracking-tight truncate text-white">
                Grade {report.grade} Report Card
              </h2>
              <div className="text-[10px] font-medium text-white/80 truncate">
                {report.schoolName}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onContinue}
            aria-label="Close"
            className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2 journal-scroll bg-white">
          {/* Compact Status Line */}
          {report.topAchiever ? (
            <div className="rounded-[8px] bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-center">
              <div className="text-[11px] font-bold text-[#16A34A]">
                🏆 Top Achiever ({report.average}%) · +R200 &amp; Happiness +20
              </div>
            </div>
          ) : report.passed ? (
            <div className="rounded-[8px] bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-center">
              <div className="text-[11px] font-bold text-[#16A34A]">
                ✅ Passed · Next: {report.grade >= 12 ? 'Graduation' : `Grade ${report.grade + 1}`}
              </div>
            </div>
          ) : (
            <div className="rounded-[8px] bg-red-50 border border-red-200 px-2.5 py-1.5 text-center">
              <div className="text-[11px] font-bold text-[#DC2626]">
                ❌ Failed ({report.average}%) · Repeat Grade {report.grade}
              </div>
            </div>
          )}

          {/* Compact Subject Rows (28px height each) */}
          <div className="rounded-[8px] bg-slate-50 border border-[#E5E7EB] px-2.5 py-1 divide-y divide-[#E5E7EB]">
            {subjects.map((subj) => (
              <div key={subj.name} className="h-[28px] flex items-center gap-2 text-[11.5px]">
                <span className="w-[88px] font-semibold text-[#000000] truncate shrink-0">{subj.name}</span>
                <div className="flex-1 h-1.5 rounded-full bg-[#374151] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${getMarkBar(subj.mark)}`}
                    style={{ width: `${subj.mark}%` }}
                  />
                </div>
                <span className={`w-8 text-right font-mono font-bold tabular-nums shrink-0 ${getMarkColor(subj.mark)}`}>
                  {subj.mark}%
                </span>
              </div>
            ))}

            <div className="h-[28px] flex items-center justify-between text-[12px]">
              <span className="font-bold text-[#000000]">Average</span>
              <span className={`font-mono font-bold tabular-nums ${getMarkColor(report.average)}`}>
                {report.average}%
              </span>
            </div>
          </div>

          {/* Teacher Remark */}
          <div className="rounded-[8px] bg-slate-50 border border-[#E5E7EB] px-2.5 py-1.5 text-[11px] leading-snug">
            <span className="font-bold text-[#0A1931]">{report.teacherName}: </span>
            <span className="text-[#111827] italic">&ldquo;{report.teacherComment}&rdquo;</span>
          </div>
        </div>

        <div className="p-3 pt-0 shrink-0 bg-white">
          <button
            type="button"
            onClick={onContinue}
            className="w-full h-[40px] rounded-[8px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13px] font-bold active:scale-[0.98] transition-all"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. HIGH SCHOOL SELECTION MODAL (After Passing Grade 7)
   ============================================================================ */
interface HighSchoolSelectionModalProps {
  sim: SimState;
  grade7Average: number;
  onSelect: (hsId: HighSchoolOptionId) => { ok: boolean; msg: string };
  onClose?: () => void;
}

export const HighSchoolSelectionModal: React.FC<HighSchoolSelectionModalProps> = ({
  sim,
  grade7Average,
  onSelect,
  onClose,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const options = getHighSchoolOptions(grade7Average, sim.money, sim.gender);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose Your High School"
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3"
    >
      <div className="w-[88%] max-w-[340px] max-h-[60dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl flex flex-col overflow-hidden animate-choice-slide-up">
        <header className="relative h-[50px] shrink-0 bg-[#0A1931] text-white px-3 flex items-center justify-between gap-2">
          <div className="min-w-0 leading-tight">
            <h2 className="text-[14px] font-bold tracking-tight truncate text-white">🏫 Choose High School</h2>
            <p className="text-[10px] text-white/80 truncate">
              Avg: <strong className="text-white">{grade7Average}%</strong> · Cash:{' '}
              <strong className="text-[#22C55E]">{formatRand(sim.money)}</strong>
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold flex items-center justify-center shrink-0"
            >
              ✕
            </button>
          )}
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2 journal-scroll bg-white">
          {errorMsg && (
            <div className="rounded-[8px] bg-red-50 border border-red-200 px-2.5 py-1.5 text-[11px] font-bold text-[#DC2626]">
              {errorMsg}
            </div>
          )}

          {options.map((hs) => (
            <button
              key={hs.id}
              type="button"
              disabled={!hs.eligible}
              onClick={() => {
                const res = onSelect(hs.id);
                if (!res.ok) setErrorMsg(res.msg);
              }}
              className={`w-full rounded-[8px] border p-2 text-left transition-all ${
                hs.eligible
                  ? 'bg-white hover:bg-slate-50 border-[#E5E7EB] hover:border-[#0A1931] active:scale-[0.99]'
                  : 'bg-[#F3F4F6] border-[#E5E7EB] opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-base shrink-0">{hs.badge}</span>
                  <div className="text-[12.5px] font-bold text-[#000000] truncate">{hs.displayName}</div>
                </div>
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-bold ${
                    hs.eligible
                      ? 'bg-[#22C55E] text-white'
                      : 'bg-[#E5E7EB] text-[#DC2626]'
                  }`}
                >
                  {hs.minAverage}%+{hs.feeZar > 0 ? ` · ${formatRand(hs.feeZar)}` : ' · Free'}
                </span>
              </div>
              <div className="text-[10px] font-medium text-[#374151] mt-0.5 truncate">
                {hs.eligible ? `✓ ${hs.perksSummary}` : `🔒 ${hs.lockReason}`}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
