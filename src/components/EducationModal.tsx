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
  onOpenCampusEnrollment?: () => void;
  onClose: () => void;
}

export const EducationModal: React.FC<EducationModalProps> = ({
  sim,
  onEnrollSchool,
  onOpenSaCourses,
  onOpenCampusEnrollment,
  onClose,
}) => {
  const [universityMajorsOpen, setUniversityMajorsOpen] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState<{
    school: BitlifeEducationSchoolDef;
    major?: string;
  } | null>(null);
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

  const handleRowClick = (school: BitlifeEducationSchoolDef) => {
    if (school.id === 'community_college' && sim.completedCommunityCollege) {
      return;
    }
    if (school.id === 'university' && sim.universityDegree) {
      return;
    }
    if (school.requiresUniversity && completedHigherEd.has(school.id)) {
      setAlertMessage(`You already enrolled in ${school.title}!`);
      return;
    }
    if (school.id === 'university') {
      setUniversityMajorsOpen(true);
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
              {onOpenCampusEnrollment && sim.age >= 18 && !sim.collegeState && !sim.universityDegree && (
                <div className="px-4 py-3 bg-[#1A2234] border-b border-white/15 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[13px] font-black text-[#4CC9F0]">
                      🎓 Interactive Campus Life (Uni / College)
                    </div>
                    <div className="text-[11px] text-white/70 truncate">
                      Enrol with 6 classmates, study, party, cheat &amp; graduate!
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCampusEnrollment}
                    className="shrink-0 px-3 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-[11px] font-black uppercase"
                  >
                    JOIN
                  </button>
                </div>
              )}
              {onOpenSaCourses && (
                <div className="px-4 py-3 bg-[#142033] border-b border-white/15 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[13px] font-black text-[#22C55E]">
                      📚 100 SA Qualifications (HC · Dip · Bach · Hons · MSc · PhD)
                    </div>
                    <div className="text-[11px] text-white/70 truncate">
                      Strict NQF progression unlocking 100+ careers &amp; political offices · Earned:{' '}
                      {(sim.completedQualifications ?? []).length}/100
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenSaCourses}
                    className="shrink-0 px-3 py-2 rounded-xl bg-[#22C55E] hover:bg-[#4ADE80] text-black text-[11px] font-black uppercase"
                  >
                    BROWSE 100
                  </button>
                </div>
              )}

              <div className="divide-y divide-white/15 border-b border-white/15">
                {BITLIFE_EDUCATION_SCHOOLS.map((school) => {
                  const isFinishedCC =
                    school.id === 'community_college' && Boolean(sim.completedCommunityCollege);
                  const isFinishedUni =
                    school.id === 'university' && Boolean(sim.universityDegree);
                  const isFinishedHigher =
                    school.requiresUniversity && completedHigherEd.has(school.id);
                  const isGreyedOut = isFinishedCC || isFinishedUni || isFinishedHigher;

                  const subtitleText = isFinishedCC
                    ? 'Completed Community College'
                    : isFinishedUni
                    ? `Graduated (${sim.universityDegree})`
                    : isFinishedHigher
                    ? `Enrolled / Completed`
                    : school.subtitle;

                  return (
                    <button
                      key={school.id}
                      type="button"
                      disabled={isFinishedCC || isFinishedUni}
                      onClick={() => handleRowClick(school)}
                      className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition-colors ${
                        isFinishedCC || isFinishedUni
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

              {onOpenSaCourses && (
                <div className="p-4 flex items-center justify-between gap-2 text-xs text-white/60">
                  <span>
                    Matric: <strong className="text-white/85">{sim.matricTier}</strong>
                    {sim.universityDegree ? ` · Degree: ${sim.universityDegree}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenSaCourses}
                    className="px-3 py-1.5 rounded-full border border-white/25 text-white/85 hover:bg-white hover:text-black font-bold transition-colors"
                  >
                    100 Qualifications
                  </button>
                </div>
              )}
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
                Cost: <strong className="text-[#22C55E]">{formatRand(confirmTarget.school.cost)}</strong>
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
