import React, { useMemo, useState } from 'react';
import {
  QUALIFIED_JOBS_CATALOG,
  hasRequiredQualificationForJob,
  hasPlayerFinishedGrade12,
  isPlayerInGrade12,
  MAX_GRADE12_APPLICATIONS,
  type QualifiedJobDef,
} from '../game/grade12EducationSystem';
import {
  QUALIFICATIONS_100,
  checkQualificationEligibility,
  type QualificationTier,
} from '../game/qualificationsCatalog';
import { resolveCompletedQualificationIds } from '../game/academicBursaryAndSrc';
import type { SimState } from '../game/mylife';

const formatRandShort = (amount: number): string =>
  `R${Math.round(amount).toLocaleString('en-ZA')}`;

interface ApplicationsOpenPopupProps {
  onViewCourses: () => void;
  onViewBursaries?: () => void;
  onLater: () => void;
}

export const ApplicationsOpenPopup: React.FC<ApplicationsOpenPopupProps> = ({
  onViewCourses,
  onViewBursaries,
  onLater,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Applications Now Open!"
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/75"
    >
      <div className="w-full max-w-[360px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden text-center pb-5">
        <div className="bitlife-banner h-[40px] flex items-center justify-end px-4 mt-3">
          <span className="text-white font-black italic text-[17px] tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            School
          </span>
        </div>

        <div className="px-5 pt-4 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[28px] leading-none" aria-hidden="true">
              🎓
            </span>
            <h2 className="text-[22px] font-black text-[#4A0A0E] leading-tight">
              Applications Now Open!
            </h2>
          </div>

          <p className="text-[15.5px] font-medium text-[#4A0A0E] leading-snug">
            Applications are now open at universities / colleges / TVETs. Apply now for next year
            while you&apos;re still in Grade 12.
          </p>

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={onViewCourses}
              className="bitlife-choice-btn w-full py-3 px-4 text-[16px] font-bold text-white"
            >
              View Courses
            </button>
            {onViewBursaries && (
              <button
                type="button"
                onClick={onViewBursaries}
                className="bitlife-choice-btn w-full py-3 px-4 text-[16px] font-bold text-white"
              >
                Apply for Bursaries (6)
              </button>
            )}
            <button
              type="button"
              onClick={onLater}
              className="bitlife-choice-btn w-full py-3 px-4 text-[16px] font-bold text-white opacity-90"
            >
              Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface Grade12AcceptancePopupProps {
  sim: SimState;
  onAccept: (courseName: string, university: string) => void;
  onDecline: () => void;
}

export const Grade12AcceptancePopup: React.FC<Grade12AcceptancePopupProps> = ({
  sim,
  onAccept,
  onDecline,
}) => {
  const apps = sim.grade12Applications ?? [];
  const defaultCourse = sim.appliedCourse ?? apps[0]?.courseName ?? 'BSc Computer Science';
  const defaultUni = sim.appliedUniversity ?? apps[0]?.university ?? 'University of Pretoria';

  const [selectedIdx, setSelectedIdx] = useState(0);
  const chosen = apps[selectedIdx];
  const displayCourse = chosen?.courseName ?? defaultCourse;
  const displayUni = chosen?.university ?? defaultUni;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Acceptance Offer"
      className="fixed inset-0 z-[76] flex items-center justify-center p-4 bg-black/75"
    >
      <div className="w-full max-w-[360px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden text-center pb-5">
        <div className="bitlife-banner h-[40px] flex items-center justify-end px-4 mt-3">
          <span className="text-white font-black italic text-[17px] tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            Matric Results
          </span>
        </div>

        <div className="px-5 pt-4 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[28px] leading-none" aria-hidden="true">
              🎉
            </span>
            <h2 className="text-[22px] font-black text-[#4A0A0E] leading-tight">
              You Were Accepted!
            </h2>
          </div>

          <p className="text-[15.5px] font-medium text-[#4A0A0E] leading-snug">
            Congratulations! You were accepted for{' '}
            <strong className="font-black">{displayCourse}</strong> at{' '}
            <strong className="font-black">{displayUni}</strong>. Will you accept?
          </p>

          {apps.length > 1 && (
            <div className="space-y-1.5 pt-1 text-left">
              <div className="text-[11px] font-bold text-[#4A0A0E]/80 uppercase tracking-wide text-center">
                Choose your offer ({apps.length} accepted):
              </div>
              <div className="space-y-1">
                {apps.map((app, idx) => (
                  <button
                    key={`${app.courseName}_${app.university}`}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-[12.5px] font-bold transition-colors ${
                      idx === selectedIdx
                        ? 'bg-[#0F77CE]/15 border-[#0F77CE] text-[#0F4C81]'
                        : 'bg-white border-[#D1D5DB] text-[#374151]'
                    }`}
                  >
                    <div>{app.courseName}</div>
                    <div className="text-[11px] font-medium opacity-75">
                      {app.university} · {app.durationLabel} · {formatRandShort(app.costPerYear)}/yr
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={() => onAccept(displayCourse, displayUni)}
              className="bitlife-choice-btn w-full py-3 px-4 text-[16px] font-bold text-white"
            >
              Accept &amp; Enrol
            </button>
            <button
              type="button"
              onClick={onDecline}
              className="bitlife-choice-btn w-full py-3 px-4 text-[16px] font-bold text-white opacity-90"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface UnifiedQualificationsModalProps {
  sim: SimState;
  onApply: (courseName: string, university: string) => void;
  onEnrol: (
    courseName: string,
    university: string,
    opts?: { durationYears?: number; costPerYear?: number; collegeType?: 'university' | 'college' }
  ) => void;
  onApplyForJob: (job: QualifiedJobDef) => void;
  onOpenCampusMenu?: () => void;
  onOpenBursaries?: () => void;
  onClose: () => void;
}

const TIER_SECTIONS: { tier: QualificationTier; heading: string; reqLabel?: string }[] = [
  { tier: 'higher_certificate', heading: 'HC - Higher Certificate' },
  { tier: 'diploma', heading: 'Dip - Diploma' },
  { tier: 'bachelor', heading: 'Bach - Bachelor' },
  { tier: 'honours', heading: 'Hons - Honours', reqLabel: 'Need Bachelor' },
  { tier: 'masters', heading: 'MSc / MA - Masters', reqLabel: 'Need Honours' },
  { tier: 'phd', heading: 'PhD - Doctorate', reqLabel: 'Need Masters' },
];

const formatDuration = (months: number): string => {
  if (months < 12) return `${months} months`;
  const yrs = months / 12;
  const rounded = Math.round(yrs * 2) / 2;
  return rounded === 1 ? '1 year' : `${rounded} years`;
};

const getCostPerYear = (totalCost: number, durationMonths: number): number => {
  const yrs = Math.max(0.5, durationMonths / 12);
  return Math.round(totalCost / yrs);
};

export const UnifiedQualificationsModal: React.FC<UnifiedQualificationsModalProps> = ({
  sim,
  onApply,
  onEnrol,
  onApplyForJob,
  onOpenCampusMenu,
  onOpenBursaries,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'QUALIFICATIONS' | 'JOBS'>('QUALIFICATIONS');
  const [search, setSearch] = useState('');

  const inGrade12 = isPlayerInGrade12(sim);
  const finishedGrade12 = hasPlayerFinishedGrade12(sim);
  const applications = sim.grade12Applications ?? [];
  const appliedCount = applications.length;
  const maxReached = appliedCount >= MAX_GRADE12_APPLICATIONS;

  const resolvedCompletedIds = useMemo(
    () => resolveCompletedQualificationIds(sim),
    [sim.completedQualifications, sim.universityDegree]
  );

  const completedIds = useMemo(
    () => new Set(resolvedCompletedIds),
    [resolvedCompletedIds]
  );

  const hasBachelor = useMemo(
    () =>
      Boolean(sim.universityDegree) ||
      Array.from(completedIds).some(
        (id) =>
          id.startsWith('bach_') ||
          id.startsWith('bsc_') ||
          id.startsWith('beng_') ||
          id.startsWith('hon_') ||
          id.startsWith('hons_') ||
          id.startsWith('msc_') ||
          id.startsWith('phd_')
      ),
    [sim.universityDegree, completedIds]
  );

  const hasHonours = useMemo(
    () =>
      Array.from(completedIds).some(
        (id) =>
          id.startsWith('hon_') ||
          id.startsWith('hons_') ||
          id.startsWith('msc_') ||
          id.startsWith('phd_')
      ),
    [completedIds]
  );

  const hasMasters = useMemo(
    () =>
      Array.from(completedIds).some((id) => id.startsWith('msc_') || id.startsWith('phd_')),
    [completedIds]
  );

  const isCourseApplied = (name: string, uni: string) =>
    applications.some(
      (a) =>
        a.courseName.toLowerCase() === name.toLowerCase() &&
        a.university.toLowerCase() === uni.toLowerCase()
    );

  const hasTierPrereq = (tier: QualificationTier): boolean => {
    if (tier === 'honours') return hasBachelor;
    if (tier === 'masters') return hasHonours;
    if (tier === 'phd') return hasMasters;
    return true;
  };

  const q = search.trim().toLowerCase();

  const groupedQuals = useMemo(() => {
    return TIER_SECTIONS.map((sec) => {
      const items = QUALIFICATIONS_100.filter((item) => {
        if (item.tier !== sec.tier) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.institution.toLowerCase().includes(q) ||
          item.careerBenefit.toLowerCase().includes(q) ||
          sec.heading.toLowerCase().includes(q)
        );
      });
      return { ...sec, items };
    }).filter((sec) => {
      // If searching, only show groups that have matches
      if (q) return sec.items.length > 0;
      // Show Hons/MSc/PhD only if unlocked OR clearly show prerequisite lock when browsing?
      // Show Hons only if player has Bachelor, Masters only if Honours, PhD only if Masters
      return hasTierPrereq(sec.tier);
    });
  }, [q, hasBachelor, hasHonours, hasMasters]);

  const filteredJobs = useMemo(() => {
    if (!q) return QUALIFIED_JOBS_CATALOG;
    return QUALIFIED_JOBS_CATALOG.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.requiredLabel.toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div
      id="uniPopupADD"
      role="dialog"
      aria-modal="true"
      aria-label="University"
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[92%] max-w-[400px] max-h-[85vh] overflow-y-auto rounded-[15px] bg-[#0f2040] p-[15px] text-white shadow-2xl journal-scroll"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <b className="text-[20px] font-bold text-white leading-tight">🎓 University</b>
            {inGrade12 && (
              <span className="px-2 py-0.5 rounded-full bg-[#FACC15] text-black text-[10px] font-black shrink-0">
                Applied ({appliedCount}/{MAX_GRADE12_APPLICATIONS})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="bg-transparent border-0 text-white text-[22px] leading-none px-1 hover:opacity-80 shrink-0"
          >
            ✕
          </button>
        </div>

        {/* SUBTITLE */}
        <p className="text-[#94a3b8] text-[13px] mt-1 mb-2.5 leading-snug">
          {sim.universityDegree
            ? `Graduated (${sim.universityDegree}) - Study another degree or view jobs`
            : inGrade12
            ? 'Grade 12: Apply for up to 3 courses now - start right after Matric'
            : finishedGrade12
            ? 'Study a degree (100 qualifications) or view jobs'
            : 'Applications open in Grade 12 - Enrolment unlocks after Matric'}
        </p>

        {onOpenCampusMenu && (
          <button
            type="button"
            onClick={onOpenCampusMenu}
            className="w-full py-2 px-3 mb-2 rounded-[8px] bg-[#1e293b] border border-[#1e40ff]/60 hover:bg-[#1e40ff]/25 text-[#93c5fd] font-bold text-[12.5px] transition-colors"
          >
            🏫 University Menu (Activities, Class, Party, SRC...)
          </button>
        )}

        {onOpenBursaries && (
          <button
            type="button"
            onClick={onOpenBursaries}
            className="w-full py-2 px-3 mb-2.5 rounded-[8px] bg-[#1e293b] border border-[#22c55e]/60 hover:bg-[#22c55e]/20 text-[#86efac] font-bold text-[12.5px] transition-colors"
          >
            {sim.awardedBursary
              ? `🎓 Bursary Awarded: ${sim.awardedBursary.shortCode} (View Schemes)`
              : '💸 Bursary Schemes (6 incl. KTB) — Apply in Matric'}
          </button>
        )}

        {/* TABS */}
        <div className="flex gap-[5px]">
          <button
            id="uniTabQADD"
            type="button"
            onClick={() => setActiveTab('QUALIFICATIONS')}
            className={`flex-1 p-[10px] rounded-[8px] font-bold text-[14px] transition-colors ${
              activeTab === 'QUALIFICATIONS'
                ? 'bg-[#1e40ff] text-white'
                : 'bg-[#1e293b] text-[#94a3b8]'
            }`}
          >
            Qualifications
          </button>
          <button
            id="uniTabJADD"
            type="button"
            onClick={() => setActiveTab('JOBS')}
            className={`flex-1 p-[10px] rounded-[8px] font-bold text-[14px] transition-colors ${
              activeTab === 'JOBS'
                ? 'bg-[#1e40ff] text-white'
                : 'bg-[#1e293b] text-[#94a3b8]'
            }`}
          >
            Jobs
          </button>
        </div>

        {/* SEARCH */}
        <input
          id="uniSearchADD"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search degree... e.g. Law, Doctor, IT"
          className="w-full p-[10px] rounded-[8px] bg-white text-[#0f172a] placeholder:text-[#64748b] text-[13.5px] my-[10px] focus:outline-none focus:ring-2 focus:ring-[#1e40ff]"
        />

        {appliedCount > 0 && inGrade12 && activeTab === 'QUALIFICATIONS' && (
          <div className="rounded-[8px] bg-[#1e293b] border border-[#1e40ff]/50 px-3 py-2 text-[11.5px] text-[#BAE6FD] mb-2">
            <strong>
              Applied ({appliedCount}/{MAX_GRADE12_APPLICATIONS}):
            </strong>{' '}
            {applications.map((a) => `${a.courseName} (${a.university})`).join(' · ')}
          </div>
        )}

        {/* LIST */}
        <div id="uniListADD">
          {activeTab === 'QUALIFICATIONS' ? (
            groupedQuals.length === 0 ? (
              <div className="bg-[#1e293b] p-[12px] rounded-[10px] my-[8px] text-center text-[13px] text-[#94a3b8]">
                No degrees match &ldquo;{search}&rdquo;.
              </div>
            ) : (
              groupedQuals.map((section) => (
                <div key={section.tier} className="mb-2">
                  <div className="text-[11.5px] font-bold uppercase tracking-wide text-[#7dd3fc] px-1 pt-2 pb-1 flex items-center justify-between">
                    <span>{section.heading}</span>
                    <span className="text-[#94a3b8]">{section.items.length}</span>
                  </div>

                  {section.items.map((qual) => {
                    const applied = isCourseApplied(qual.name, qual.institution);
                    const isEarned = completedIds.has(qual.id);
                    const studyingNow =
                      sim.collegeState?.programName?.toLowerCase() === qual.name.toLowerCase();
                    const tierOk = hasTierPrereq(qual.tier);
                    const isPostgrad =
                      qual.tier === 'honours' ||
                      qual.tier === 'masters' ||
                      qual.tier === 'phd';
                    const elig = checkQualificationEligibility(qual, {
                      age: sim.age,
                      smarts: sim.stats.smarts,
                      matricTier: sim.matricTier,
                      completedIds: resolvedCompletedIds,
                      hasActiveCourse: false,
                      inPrison: Boolean(sim.prison?.inPrison),
                    });
                    const yearlyCost = getCostPerYear(qual.cost, qual.durationMonths);
                    const durationStr = formatDuration(qual.durationMonths);
                    const collegeType: 'university' | 'college' =
                      qual.tier === 'higher_certificate' || qual.tier === 'diploma'
                        ? 'college'
                        : 'university';

                    let btnLabel = 'Apply';
                    let disabled = false;
                    let isGreen = true;
                    let lockHint: string | null = null;

                    if (isEarned) {
                      btnLabel = 'Earned ✓';
                      disabled = true;
                      isGreen = true;
                    } else if (!tierOk) {
                      btnLabel = section.reqLabel ?? 'Locked';
                      disabled = true;
                      isGreen = false;
                      lockHint = elig.reason ?? section.reqLabel ?? null;
                    } else if (isPostgrad && !elig.eligible && elig.reason && elig.reason !== 'Completed') {
                      btnLabel = 'Field Mismatch';
                      disabled = true;
                      isGreen = false;
                      lockHint = elig.reason;
                    } else if (inGrade12) {
                      if (isPostgrad) {
                        btnLabel = 'Need Degree';
                        disabled = true;
                        isGreen = false;
                      } else if (applied) {
                        btnLabel = 'Applied ✓';
                        disabled = true;
                        isGreen = true;
                      } else if (maxReached) {
                        btnLabel = 'Limit 3/3';
                        disabled = true;
                        isGreen = false;
                      } else {
                        btnLabel = 'Apply';
                        isGreen = true;
                      }
                    } else if (finishedGrade12) {
                      if (studyingNow) {
                        btnLabel = 'Studying';
                        disabled = true;
                        isGreen = false;
                      } else if (sim.prison?.inPrison) {
                        btnLabel = 'In Prison';
                        disabled = true;
                        isGreen = false;
                      } else if (!elig.eligible && elig.reason && !elig.reason.startsWith('Requires Age')) {
                        btnLabel = 'Locked';
                        disabled = true;
                        isGreen = false;
                        lockHint = elig.reason;
                      } else {
                        btnLabel = 'Enrol';
                        isGreen = true;
                      }
                    } else {
                      btnLabel = 'Grade 12+';
                      disabled = true;
                      isGreen = false;
                    }

                    return (
                      <div
                        key={qual.id}
                        className="bg-[#1e293b] p-[12px] rounded-[10px] my-[8px] text-left"
                      >
                        <div className="text-[14.5px] font-bold text-white leading-snug">
                          {qual.emoji} {qual.name}
                        </div>
                        <div className="text-[12.5px] text-[#7dd3fc] mt-0.5">
                          {qual.institution}
                        </div>
                        <div className="text-[12px] text-[#94a3b8] mt-0.5 tabular-nums">
                          {durationStr} ·{' '}
                          <span className="text-[#4ade80] font-semibold">
                            {formatRandShort(yearlyCost)}/year
                          </span>{' '}
                          · NQF {qual.nqfLevel}
                        </div>
                        {lockHint && !isEarned && (
                          <div className="text-[11px] text-[#fbbf24] mt-1 leading-snug">
                            🔒 {lockHint}
                          </div>
                        )}
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => {
                            if (inGrade12) {
                              onApply(qual.name, qual.institution);
                            } else if (finishedGrade12) {
                              onEnrol(qual.name, qual.institution, {
                                durationYears: Math.max(1, qual.durationMonths / 12),
                                costPerYear: yearlyCost,
                                collegeType,
                              });
                            }
                          }}
                          className={`mt-[8px] rounded-[20px] px-[15px] py-[8px] text-[13px] text-white transition-opacity ${
                            isGreen
                              ? 'bg-[#22c55e] font-bold hover:opacity-90'
                              : 'bg-[#475569] font-semibold opacity-95'
                          } ${disabled ? 'cursor-not-allowed' : ''}`}
                        >
                          {btnLabel}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))
            )
          ) : filteredJobs.length === 0 ? (
            <div className="bg-[#1e293b] p-[12px] rounded-[10px] my-[8px] text-center text-[13px] text-[#94a3b8]">
              No jobs match &ldquo;{search}&rdquo;.
            </div>
          ) : (
            filteredJobs.map((job) => {
              const unlocked = hasRequiredQualificationForJob(sim, job);
              return (
                <div
                  key={job.id}
                  className="bg-[#1e293b] p-[12px] rounded-[10px] my-[8px] text-left"
                >
                  <div className="text-[14.5px] font-bold text-white leading-snug">
                    {job.emoji} {job.title}
                  </div>
                  <div className="text-[12.5px] text-[#4ade80] font-semibold mt-0.5 tabular-nums">
                    {formatRandShort(job.salaryPerYear)}/year
                  </div>
                  <div className="text-[12px] text-[#94a3b8] mt-0.5">
                    Requires: <span className="text-white font-semibold">{job.requiredLabel}</span>
                  </div>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      if (unlocked) onApplyForJob(job);
                    }}
                    className={`mt-[8px] rounded-[20px] px-[15px] py-[8px] text-[13px] text-white transition-opacity ${
                      unlocked
                        ? 'bg-[#22c55e] font-bold hover:opacity-90'
                        : 'bg-[#475569] font-semibold cursor-not-allowed'
                    }`}
                  >
                    {unlocked ? 'Apply for Job' : `Need ${job.requiredLabel}`}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full p-[12px] bg-[#1e293b] hover:bg-[#334155] text-white font-bold rounded-[10px] mt-[10px] text-[14px]"
        >
          CANCEL
        </button>
      </div>
    </div>
  );
};

