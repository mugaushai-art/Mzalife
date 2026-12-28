import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import {
  BITLIFE_EDUCATION_SCHOOLS,
  BITLIFE_UNIVERSITY_MAJORS,
  BitlifeEducationId,
  BitlifeEducationSchoolDef,
  formatRand,
  getBusinessOwnerHeaderTitle,
  getPersonEmoji,
  SimState,
} from '../game/mylife';

interface EducationModalProps {
  sim: SimState;
  onEnrollSchool: (
    schoolId: BitlifeEducationId,
    major?: string
  ) => { ok: boolean; msg: string };
  onOpenSaCourses?: () => void;
  onOpenUniversityApply?: () => void;
  onOpenCampusEnrollment?: () => void;
  onOpenSchoolMenu?: (title: 'SCHOOL' | 'UNIVERSITY' | 'COLLEGE') => void;
  onDropOutEnrolled?: () => void;
  onClose: () => void;
}

export const EducationModal: React.FC<EducationModalProps> = ({
  sim,
  onEnrollSchool,
  onOpenSaCourses,
  onOpenUniversityApply,
  onOpenCampusEnrollment,
  onOpenSchoolMenu,
  onDropOutEnrolled,
  onClose,
}) => {
  const [universityMajorsOpen, setUniversityMajorsOpen] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState<{
    school: BitlifeEducationSchoolDef;
    major?: string;
  } | null>(null);
  const [activeEnrolledSchool, setActiveEnrolledSchool] =
    useState<BitlifeEducationSchoolDef | null>(null);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const playerEmoji = getPersonEmoji(sim.playerRace, sim.gender, sim.appearance?.skinTone);
  const bizOwnerTitle = getBusinessOwnerHeaderTitle(sim);
  const jobLabel = sim.prison?.inPrison
    ? 'Inmate'
    : sim.job
    ? sim.job.title
    : bizOwnerTitle
    ? bizOwnerTitle
    : sim.money >= 500000
    ? 'Independently Wealthy'
    : sim.universityDegree
    ? `${sim.universityDegree} Graduate`
    : sim.age <= 18
    ? 'Student'
    : 'Unemployed';

  const completedHigherEd = new Set(sim.completedHigherEd ?? []);
  const droppedHigherEd = new Set(sim.droppedOutHigherEd ?? []);

  const handleRowClick = (school: BitlifeEducationSchoolDef) => {
    // If actively studying University, open the SCHOOL menu directly (never enroll again)
    if (sim.isStudying && sim.enrolledSchoolId === school.id) {
      if (school.id === 'university' && onOpenSchoolMenu) {
        onOpenSchoolMenu('SCHOOL');
        return;
      }
      setActiveEnrolledSchool(school);
      return;
    }
    if (school.id === 'community_college' && sim.completedCommunityCollege) {
      return;
    }
    if (school.requiresUniversity && completedHigherEd.has(school.id)) {
      setAlertMessage(`You already completed ${school.title}!`);
      return;
    }
    if (school.id === 'university') {
      if (onOpenUniversityApply) {
        onOpenUniversityApply();
      } else if (onOpenSaCourses) {
        onOpenSaCourses();
      } else {
        setUniversityMajorsOpen(true);
      }
      return;
    }
    if (school.requiresUniversity && !sim.universityDegree) {
      setAlertMessage('You need a University degree first!');
      return;
    }
    setConfirmTarget({ school });
  };

  const handleConfirmEnroll = () => {
    if (!confirmTarget) return;
    const { school, major } = confirmTarget;
    setConfirmTarget(null);
    const res = onEnrollSchool(school.id, major);
    setAlertMessage(res.msg);
  };

  const universityDef = BITLIFE_EDUCATION_SCHOOLS.find((s) => s.id === 'university')!;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Education"
      className="fixed inset-0 z-50 bg-black/85 flex justify-center"
    >
      <div className="w-full max-w-3xl h-[100dvh] flex flex-col bg-[#111111] text-white overflow-hidden shadow-2xl">
        {/* TOP BAR (Keep same as main screen) */}
        <div
          className="px-3 py-2.5 flex items-center justify-between gap-2.5 shrink-0 border-b border-white/10 bg-[#232730]"
        >
          <div className="w-11 h-11 rounded-full bg-[#323846] border border-white/25 flex items-center justify-center text-2xl leading-none shrink-0">
            {playerEmoji}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[16px] font-extrabold text-[#22D3EE] underline decoration-[#22D3EE] underline-offset-2 truncate">
                {sim.name}
              </span>
              <span className="text-sm leading-none shrink-0" aria-label="South Africa">
                🇿🇦
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 text-[12.5px] font-semibold text-[#4CC9F0] truncate">
              <span aria-hidden="true">💰</span>
              <span className="truncate">{jobLabel}</span>
            </div>
          </div>

          <div className="text-right shrink-0 tabular-nums">
            <div
              className={`text-[17px] sm:text-[19px] font-black leading-tight whitespace-nowrap ${
                sim.money < 0 ? 'text-[#F87171]' : 'text-[#22C55E]'
              }`}
            >
              {formatRand(sim.money)}
            </div>
            <div className="text-[11px] font-semibold text-[#22D3EE] leading-tight">
              Bank Balance
            </div>
          </div>
        </div>

        {/* EDUCATION SUB-HEADER (Dark blue #0A2A4A) */}
        <header className="bg-[#0A2A4A] px-3 py-2.5 flex items-center justify-between shrink-0 border-b border-white/15">
          <button
            type="button"
            onClick={() => {
              if (universityMajorsOpen) {
                setUniversityMajorsOpen(false);
              } else {
                onClose();
              }
            }}
            aria-label="Back to main screen"
            className="w-9 h-9 rounded-full border-2 border-white text-white hover:bg-white/15 flex items-center justify-center shrink-0 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.75]" />
          </button>

          <h2 className="text-[20px] font-black tracking-wider text-white uppercase text-center flex-1 pr-9">
            {universityMajorsOpen ? 'UNIVERSITY MAJORS' : 'EDUCATION'}
          </h2>
        </header>

        {/* LIST (Black background #111, each row with bottom line) */}
        <main className="flex-1 min-h-0 overflow-y-auto bg-[#111111] journal-scroll">
          {universityMajorsOpen ? (
            <div className="divide-y divide-white/15 border-b border-white/15">
              <div className="px-4 py-2.5 bg-[#181B22] text-xs text-white/75 flex items-center justify-between">
                <span>Choose your University Major (4 Years · {formatRand(universityDef.cost)})</span>
                <button
                  type="button"
                  onClick={() => setUniversityMajorsOpen(false)}
                  className="text-[#4CC9F0] font-bold"
                >
                  Back
                </button>
              </div>
              {BITLIFE_UNIVERSITY_MAJORS.map((major) => (
                <button
                  key={major}
                  type="button"
                  onClick={() => setConfirmTarget({ school: universityDef, major })}
                  className="w-full text-left px-4 py-3.5 flex items-center gap-3 hover:bg-white/[0.04] active:bg-white/[0.08] transition-colors"
                >
                  <div className="w-[40px] h-[40px] rounded-xl bg-white/[0.06] flex items-center justify-center text-2xl shrink-0">
                    🏛️
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[16px] font-extrabold text-[#4CC9F0]">{major}</div>
                    <div className="text-[12.5px] text-white/60">
                      4-Year Degree · Tuition {formatRand(universityDef.cost)}
                    </div>
                  </div>
                  <span className="text-xl font-black text-[#4CC9F0] tracking-widest shrink-0">
                    ...
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <>
              <div className="divide-y divide-white/15 border-b border-white/15">
                {BITLIFE_EDUCATION_SCHOOLS.map((school) => {
                  const isStudyingHere = Boolean(
                    sim.isStudying && sim.enrolledSchoolId === school.id
                  );
                  const isFinishedCC =
                    school.id === 'community_college' && Boolean(sim.completedCommunityCollege);
                  const isFinishedHigher =
                    school.requiresUniversity && completedHigherEd.has(school.id);
                  const isDroppedHere = droppedHigherEd.has(school.id);
                  // University must NEVER lock or grey out after graduating
                  const isGreyedOut =
                    school.id === 'university' || isStudyingHere
                      ? false
                      : isFinishedCC || isFinishedHigher;

                  const subtitleText = isStudyingHere
                    ? `Studying · Year ${sim.enrolledYear ?? 1} of ${sim.enrolledTotalYears ?? school.years} — Tap for School Life`
                    : school.id === 'university'
                    ? sim.universityDegree
                      ? `Graduated (${sim.universityDegree}) - Tap to study another degree or view jobs`
                      : 'Study a degree / See 100 qualifications & jobs'
                    : school.id === 'dental_school'
                    ? isFinishedHigher
                      ? 'Completed'
                      : isDroppedHere
                      ? 'Dropped out · Tap to re-enrol'
                      : 'Study to be a dentist'
                    : isFinishedCC
                    ? 'Completed Community College'
                    : isFinishedHigher
                    ? 'Completed'
                    : isDroppedHere
                    ? 'Dropped out · Tap to re-enrol'
                    : school.subtitle;

                  return (
                    <button
                      key={school.id}
                      type="button"
                      disabled={isFinishedCC}
                      onClick={() => handleRowClick(school)}
                      className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
                        isFinishedCC
                          ? 'opacity-60 cursor-default'
                          : 'hover:bg-white/[0.04] active:bg-white/[0.08]'
                      }`}
                    >
                      <div className="w-[40px] h-[40px] flex items-center justify-center text-[30px] leading-none shrink-0">
                        <span aria-hidden="true">{school.emoji}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-[16px] font-extrabold leading-tight ${
                            isGreyedOut ? 'text-[#888888]' : 'text-[#4CC9F0]'
                          }`}
                        >
                          {school.title}
                        </div>
                        <div
                          className={`text-[12.5px] leading-snug mt-0.5 ${
                            isGreyedOut ? 'text-[#666666]' : 'text-[#9CA3AF]'
                          }`}
                        >
                          {subtitleText}
                        </div>
                      </div>

                      {!isGreyedOut && (
                        <span
                          aria-hidden="true"
                          className="text-[20px] font-black text-[#4CC9F0] tracking-widest shrink-0 leading-none"
                        >
                          ...
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </main>
      </div>

      {/* ENROLLMENT CONFIRMATION POP-UP */}
      {confirmTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enroll in ${confirmTarget.school.title}`}
          onClick={() => setConfirmTarget(null)}
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-2xl bg-[#1A1D24] border border-white/20 p-5 text-white shadow-2xl space-y-4 text-center"
          >
            <div className="text-4xl leading-none">{confirmTarget.school.emoji}</div>
            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold text-[#4CC9F0]">
                Enroll in{' '}
                {confirmTarget.major
                  ? `University (${confirmTarget.major})`
                  : confirmTarget.school.title}
                ?
              </h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Cost: <strong className="text-[#22C55E]">{formatRand(confirmTarget.school.cost)}/year</strong>
                , Years: <strong>{confirmTarget.school.years}</strong>, Requires:{' '}
                <strong>{confirmTarget.school.requiresLabel}</strong>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmTarget(null)}
                className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black tracking-wide uppercase"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={handleConfirmEnroll}
                className="min-h-[44px] rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-black tracking-wide uppercase"
              >
                ENROLL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVELY ENROLLED POP-UP: Year X of Y -> [Open School Life] [Drop Out] */}
      {activeEnrolledSchool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEnrolledSchool.title}
          onClick={() => setActiveEnrolledSchool(null)}
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-2xl bg-[#1A1D24] border border-white/20 p-5 text-white shadow-2xl space-y-4 text-center"
          >
            <div className="text-4xl leading-none">{activeEnrolledSchool.emoji}</div>
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-[#4CC9F0]">
                {sim.enrolledSchool || activeEnrolledSchool.title}
              </h3>
              <p className="text-sm font-bold text-white">
                You are in Year {sim.enrolledYear ?? 1} of{' '}
                {sim.enrolledTotalYears ?? activeEnrolledSchool.years}
              </p>
            </div>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const title =
                    activeEnrolledSchool.id === 'community_college' ? 'COLLEGE' : 'UNIVERSITY';
                  setActiveEnrolledSchool(null);
                  if (onOpenSchoolMenu) onOpenSchoolMenu(title);
                }}
                className="w-full min-h-[44px] rounded-xl bg-[#1e40ff] hover:bg-[#1d4ed8] text-white text-xs font-black tracking-wide uppercase"
              >
                Open School Life
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveEnrolledSchool(null);
                  if (onDropOutEnrolled) onDropOutEnrolled();
                }}
                className="w-full min-h-[42px] rounded-xl bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs font-black tracking-wide uppercase"
              >
                Drop Out
              </button>
              <button
                type="button"
                onClick={() => setActiveEnrolledSchool(null)}
                className="w-full min-h-[38px] rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ALERT POP-UP (Missing degree or enrollment outcome) */}
      {alertMessage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Education Notice"
          onClick={() => setAlertMessage(null)}
          className="fixed inset-0 z-[65] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[330px] rounded-2xl bg-[#1A1D24] border border-white/20 p-5 text-white shadow-2xl space-y-4 text-center"
          >
            <div className="text-3xl leading-none">🎓</div>
            <p className="text-sm font-bold text-white leading-relaxed">{alertMessage}</p>
            <button
              type="button"
              onClick={() => setAlertMessage(null)}
              className="w-full min-h-[44px] rounded-xl bg-[#4CC9F0] hover:bg-[#38BDF8] text-black text-xs font-black tracking-wide uppercase"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
