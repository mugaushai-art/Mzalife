import React, { useState } from 'react';
import {
  formatRand,
  getHighSchoolOptions,
  HighSchoolOptionId,
  SchoolReportCard,
  SimState,
} from '../game/mylife';
import { EventCardModal } from './shared/EventCardModal';

function getMarkColor(val: number): string {
  if (val >= 80) return 'text-emerald-400';
  if (val >= 60) return 'text-emerald-300';
  if (val >= 40) return 'text-amber-400';
  return 'text-rose-400';
}

function getMarkBar(val: number): string {
  if (val >= 60) return 'bg-emerald-500';
  if (val >= 40) return 'bg-amber-500';
  return 'bg-rose-500';
}

/* ============================================================================
   1. REPORT CARD MODAL (End of Grade 1 .. Grade 12) — Unified EventCardModal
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
    <EventCardModal
      emoji={report.topAchiever ? '🏆' : report.passed ? '📄' : '📉'}
      category="SCHOOL · REPORT CARD"
      theme={report.topAchiever ? 'family' : report.passed ? 'work' : 'danger'}
      title={`Grade ${report.grade} Report Card`}
      story={report.schoolName}
      choices={[
        {
          id: 'continue',
          label: 'Continue',
        },
      ]}
      onChoose={onContinue}
    >
      <div className="space-y-3">
        {/* Status Pill (dark inset style) */}
        <div className="flex justify-center">
          {report.topAchiever ? (
            <div className="inline-flex items-center justify-center rounded-full bg-emerald-950/90 border border-emerald-500/45 px-3.5 py-1.5 text-[11.5px] font-bold text-emerald-300 text-center">
              🏆 Top Achiever {report.average}% · +R200 &amp; Happiness +20
            </div>
          ) : report.passed ? (
            <div className="inline-flex items-center justify-center rounded-full bg-emerald-950/90 border border-emerald-500/45 px-3.5 py-1.5 text-[11.5px] font-bold text-emerald-300 text-center">
              ✅ Passed · Next: {report.grade >= 12 ? 'Graduation' : `Grade ${report.grade + 1}`}
            </div>
          ) : (
            <div className="inline-flex items-center justify-center rounded-full bg-rose-950/90 border border-rose-500/45 px-3.5 py-1.5 text-[11.5px] font-bold text-rose-300 text-center">
              ❌ Failed ({report.average}%) · Repeat Grade {report.grade}
            </div>
          )}
        </div>

        {/* Subjects List Inset Dark Grey Card */}
        <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] px-3.5 py-2.5 divide-y divide-white/[0.08]">
          {subjects.map((subj) => (
            <div key={subj.name} className="py-2 flex items-center gap-3 text-[13px]">
              <span className="w-[100px] font-semibold text-white truncate shrink-0">
                {subj.name}
              </span>
              <div className="flex-1 h-2 rounded-full bg-[#2A2E38] overflow-hidden">
                <div
                  className={`h-full rounded-full ${getMarkBar(subj.mark)}`}
                  style={{ width: `${Math.max(0, Math.min(100, subj.mark))}%` }}
                />
              </div>
              <span
                className={`w-10 text-right font-mono font-bold tabular-nums shrink-0 ${getMarkColor(subj.mark)}`}
              >
                {subj.mark}%
              </span>
            </div>
          ))}
          <div className="pt-2.5 pb-1 flex items-center justify-between text-[13.5px]">
            <span className="font-black text-white">Average</span>
            <span className={`font-mono font-black tabular-nums ${getMarkColor(report.average)}`}>
              {report.average}%
            </span>
          </div>
        </div>

        {/* Teacher Comment */}
        <p className="text-[13px] italic text-[#C7CDD6] text-center leading-relaxed px-1">
          <span className="not-italic font-bold text-white/90">{report.teacherName}: </span>
          &ldquo;{report.teacherComment}&rdquo;
        </p>
      </div>
    </EventCardModal>
  );
};

/* ============================================================================
   2. HIGH SCHOOL SELECTION MODAL (After Passing Grade 7) — Unified EventCardModal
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
    <EventCardModal
      emoji="🏫"
      category="SCHOOL · HIGH SCHOOL"
      theme="work"
      title="Choose High School"
      story={`Grade 7 Average: ${grade7Average}% · Cash: ${formatRand(sim.money)}`}
      onClose={onClose}
      choices={options.map((hs) => ({
        id: hs.id,
        label: `${hs.badge} ${hs.displayName}`,
        subtitle: hs.eligible
          ? `${hs.minAverage}%+ · ${hs.feeZar > 0 ? formatRand(hs.feeZar) : 'Free'} · ${hs.perksSummary}`
          : `Locked · ${hs.lockReason}`,
        disabled: !hs.eligible,
      }))}
      onChoose={(id) => {
        const res = onSelect(id as HighSchoolOptionId);
        if (!res.ok) setErrorMsg(res.msg);
      }}
    >
      {errorMsg && (
        <div className="rounded-xl bg-rose-950/90 border border-rose-500/45 px-3 py-2 text-[12px] font-bold text-rose-300 text-center">
          {errorMsg}
        </div>
      )}
    </EventCardModal>
  );
};
