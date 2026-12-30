import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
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
  type QualificationDef,
  type QualificationTier,
} from '../game/qualificationsCatalog';
import { resolveCompletedQualificationIds } from '../game/academicBursaryAndSrc';
import type { SimState } from '../game/mylife';
import { EventCardModal } from './shared/EventCardModal';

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
    <EventCardModal
      emoji="🎓"
      category="SCHOOL · GRADE 12"
      theme="work"
      title="Applications Now Open!"
      story="Applications are open at universities, colleges, and TVETs. Apply now for next year while you are still in Grade 12."
      choices={[
        {
          id: 'courses',
          label: 'View Qualifications',
          subtitle: 'Browse 100 SA degrees, diplomas & certificates',
        },
        ...(onViewBursaries
          ? [
              {
                id: 'bursaries',
                label: 'Apply for Bursaries (6)',
                subtitle: 'Check schemes including KTB funding',
              },
            ]
          : []),
        {
          id: 'later',
          label: 'Later',
          subtitle: 'Keep browsing from Education tab',
        },
      ]}
      onChoose={(id) => {
        if (id === 'courses') onViewCourses();
        else if (id === 'bursaries' && onViewBursaries) onViewBursaries();
        else onLater();
      }}
    />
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
    <EventCardModal
      emoji="🎉"
      category="SCHOOL · MATRIC RESULTS"
      theme="family"
      title="You Were Accepted!"
      story={`Congratulations! You were accepted for ${displayCourse} at ${displayUni}. Will you accept?`}
      choices={[
        {
          id: 'accept',
          label: 'Accept & Enrol',
          subtitle: `Start at ${displayUni}`,
        },
        {
          id: 'decline',
          label: 'Decline Offer',
          subtitle: 'Browse other qualifications',
        },
      ]}
      onChoose={(id) => {
        if (id === 'accept') onAccept(displayCourse, displayUni);
        else onDecline();
      }}
    >
      {apps.length > 1 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 text-center">
            Choose your offer ({apps.length} accepted)
          </div>
          <div className="space-y-1.5">
            {apps.map((app, idx) => (
              <button
                key={`${app.courseName}_${app.university}`}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors ${
                  idx === selectedIdx
                    ? 'bg-cyan-500/15 border-cyan-400/60 text-white'
                    : 'bg-[#1A1D24] border-[#2A2E38] text-[#C7CDD6]'
                }`}
              >
                <div className="text-[13px] font-bold">{app.courseName}</div>
                <div className="text-[11.5px] text-[#9AA3B2]">
                  {app.university} · {app.durationLabel} · {formatRandShort(app.costPerYear)}/yr
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </EventCardModal>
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

type QualFilterChip =
  | 'ALL'
  | 'NQF5'
  | 'NQF6'
  | 'NQF7'
  | 'NQF8'
  | 'TVET'
  | 'UNI'
  | 'UNDER10K';

const FILTER_CHIPS: { id: QualFilterChip; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'NQF5', label: 'NQF 5' },
  { id: 'NQF6', label: 'NQF 6' },
  { id: 'NQF7', label: 'NQF 7' },
  { id: 'NQF8', label: 'NQF 8' },
  { id: 'TVET', label: 'TVET' },
  { id: 'UNI', label: 'University' },
  { id: 'UNDER10K', label: 'Under R10k' },
];

const TIER_SECTIONS: { tier: QualificationTier; heading: string; nqfLabel: string; reqLabel?: string }[] = [
  { tier: 'higher_certificate', heading: 'HC - HIGHER CERTIFICATE', nqfLabel: 'NQF 5' },
  { tier: 'diploma', heading: 'DIP - DIPLOMA', nqfLabel: 'NQF 6' },
  { tier: 'bachelor', heading: 'DEGREE', nqfLabel: 'NQF 7' },
  { tier: 'honours', heading: 'HONOURS', nqfLabel: 'NQF 8', reqLabel: 'Need Bachelor' },
  { tier: 'masters', heading: 'MASTERS', nqfLabel: 'NQF 9', reqLabel: 'Need Honours' },
  { tier: 'phd', heading: 'DOCTORATE', nqfLabel: 'NQF 10', reqLabel: 'Need Masters' },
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

const isTvetInstitution = (qual: QualificationDef): boolean => {
  if (qual.tier === 'higher_certificate' || qual.tier === 'diploma') {
    if (/university/i.test(qual.institution)) return false;
    return true;
  }
  return /tvet|college|campus|academy/i.test(qual.institution);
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
  const [filterChip, setFilterChip] = useState<QualFilterChip>('ALL');
  const [selectedQual, setSelectedQual] = useState<QualificationDef | null>(null);

  const inGrade12 = isPlayerInGrade12(sim);
  const finishedGrade12 = hasPlayerFinishedGrade12(sim);
  const applications = sim.grade12Applications ?? [];
  const appliedCount = applications.length;
  const maxReached = appliedCount >= MAX_GRADE12_APPLICATIONS;

  const resolvedCompletedIds = useMemo(
    () => resolveCompletedQualificationIds(sim),
    [sim.completedQualifications, sim.universityDegree]
  );

  const completedIds = useMemo(() => new Set(resolvedCompletedIds), [resolvedCompletedIds]);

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
    () => Array.from(completedIds).some((id) => id.startsWith('msc_') || id.startsWith('phd_')),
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

  const matchesFilterChip = (item: QualificationDef): boolean => {
    switch (filterChip) {
      case 'NQF5':
        return item.nqfLevel === 5;
      case 'NQF6':
        return item.nqfLevel === 6;
      case 'NQF7':
        return item.nqfLevel === 7;
      case 'NQF8':
        return item.nqfLevel === 8;
      case 'TVET':
        return isTvetInstitution(item);
      case 'UNI':
        return !isTvetInstitution(item);
      case 'UNDER10K':
        return getCostPerYear(item.cost, item.durationMonths) < 10000;
      default:
        return true;
    }
  };

  const groupedQuals = useMemo(() => {
    return TIER_SECTIONS.map((sec) => {
      const items = QUALIFICATIONS_100.filter((item) => {
        if (item.tier !== sec.tier) return false;
        if (!matchesFilterChip(item)) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.institution.toLowerCase().includes(q) ||
          item.careerBenefit.toLowerCase().includes(q) ||
          sec.heading.toLowerCase().includes(q) ||
          sec.nqfLabel.toLowerCase().includes(q)
        );
      });
      return { ...sec, items };
    }).filter((sec) => {
      if (q || filterChip !== 'ALL') return sec.items.length > 0;
      return hasTierPrereq(sec.tier);
    });
  }, [q, filterChip, hasBachelor, hasHonours, hasMasters]);

  const filteredJobs = useMemo(() => {
    if (!q) return QUALIFIED_JOBS_CATALOG;
    return QUALIFIED_JOBS_CATALOG.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.requiredLabel.toLowerCase().includes(q)
    );
  }, [q]);

  const getQualActionMeta = (qual: QualificationDef, sectionReq?: string) => {
    const applied = isCourseApplied(qual.name, qual.institution);
    const isEarned = completedIds.has(qual.id);
    const studyingNow =
      sim.collegeState?.programName?.toLowerCase() === qual.name.toLowerCase();
    const tierOk = hasTierPrereq(qual.tier);
    const isPostgrad =
      qual.tier === 'honours' || qual.tier === 'masters' || qual.tier === 'phd';
    const elig = checkQualificationEligibility(qual, {
      age: sim.age,
      smarts: sim.stats.smarts,
      matricTier: sim.matricTier,
      completedIds: resolvedCompletedIds,
      hasActiveCourse: false,
      inPrison: Boolean(sim.prison?.inPrison),
    });
    const yearlyCost = getCostPerYear(qual.cost, qual.durationMonths);
    const collegeType: 'university' | 'college' =
      qual.tier === 'higher_certificate' || qual.tier === 'diploma'
        ? 'college'
        : 'university';

    let btnLabel = 'Apply';
    let disabled = false;
    let actionReady = true;
    let lockHint: string | null = null;

    if (isEarned) {
      btnLabel = 'Earned ✓';
      disabled = true;
      actionReady = false;
    } else if (!tierOk) {
      btnLabel = sectionReq ?? 'Locked';
      disabled = true;
      actionReady = false;
      lockHint = elig.reason ?? sectionReq ?? null;
    } else if (isPostgrad && !elig.eligible && elig.reason && elig.reason !== 'Completed') {
      btnLabel = 'Mismatch';
      disabled = true;
      actionReady = false;
      lockHint = elig.reason;
    } else if (inGrade12) {
      if (isPostgrad) {
        btnLabel = 'Need Degree';
        disabled = true;
        actionReady = false;
      } else if (applied) {
        btnLabel = 'Applied ✓';
        disabled = true;
        actionReady = false;
      } else if (maxReached) {
        btnLabel = 'Limit 3/3';
        disabled = true;
        actionReady = false;
      } else {
        btnLabel = 'Apply';
      }
    } else if (finishedGrade12) {
      if (studyingNow) {
        btnLabel = 'Studying';
        disabled = true;
        actionReady = false;
      } else if (sim.prison?.inPrison) {
        btnLabel = 'In Prison';
        disabled = true;
        actionReady = false;
      } else if (!elig.eligible && elig.reason && !elig.reason.startsWith('Requires Age')) {
        btnLabel = /matric/i.test(elig.reason)
          ? 'Need Matric'
          : /smarts/i.test(elig.reason)
          ? 'Low Smarts'
          : 'Locked';
        disabled = true;
        actionReady = false;
        lockHint = elig.reason;
      } else if (sim.money < yearlyCost && !sim.awardedBursary) {
        btnLabel = `Need ${formatRandShort(yearlyCost)}`;
        disabled = false; // Allow tapping to view details/bursary note
        actionReady = false;
        lockHint = `Annual fee is ${formatRandShort(yearlyCost)} (you have ${formatRandShort(sim.money)}).`;
      } else {
        btnLabel = 'Enrol';
      }
    } else {
      btnLabel = 'Need Matric';
      disabled = true;
      actionReady = false;
      lockHint = 'Applications open in Grade 12.';
    }

    return { btnLabel, disabled, actionReady, lockHint, yearlyCost, collegeType, isEarned };
  };

  const triggerQualAction = (qual: QualificationDef, yearlyCost: number, collegeType: 'university' | 'college') => {
    if (inGrade12) {
      onApply(qual.name, qual.institution);
    } else if (finishedGrade12) {
      onEnrol(qual.name, qual.institution, {
        durationYears: Math.max(1, qual.durationMonths / 12),
        costPerYear: yearlyCost,
        collegeType,
      });
    }
  };

  return (
    <div
      id="uniPopupADD"
      role="dialog"
      aria-modal="true"
      aria-label="Qualifications"
      className="fixed inset-0 z-[9999] bg-white text-[#111827] flex flex-col overflow-hidden"
    >
      {/* FIXED TOP HEADER */}
      <header className="shrink-0 bg-[#1E3A8A] text-white px-4 pt-3.5 pb-3 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[19px] font-black text-white leading-tight">
                🎓 Qualifications
              </h2>
              {inGrade12 && (
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[10.5px] font-bold shrink-0">
                  {appliedCount}/{MAX_GRADE12_APPLICATIONS}
                </span>
              )}
            </div>
            <p className="text-[12px] text-blue-100 mt-0.5 leading-snug">
              {sim.universityDegree
                ? `Graduated (${sim.universityDegree})`
                : inGrade12
                ? 'Grade 12: Apply for up to 3 courses now'
                : finishedGrade12
                ? '100 SA degrees, diplomas & certificates'
                : 'Applications open in Grade 12'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Qualifications"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(onOpenCampusMenu || onOpenBursaries) && (
          <div className="flex gap-2">
            {onOpenCampusMenu && (
              <button
                type="button"
                onClick={onOpenCampusMenu}
                className="flex-1 py-2 px-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white text-[12px] font-bold"
              >
                🏫 Campus Menu
              </button>
            )}
            {onOpenBursaries && (
              <button
                type="button"
                onClick={onOpenBursaries}
                className="flex-1 py-2 px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-[12px] font-extrabold"
              >
                {sim.awardedBursary ? `🎓 ${sim.awardedBursary.shortCode}` : '💸 Bursaries (6)'}
              </button>
            )}
          </div>
        )}
      </header>

      {/* CLEAN LIGHT CONTROLS: TABS, SEARCH & CHIPS */}
      <div className="shrink-0 bg-white border-b border-[#E2E8F0] px-4 py-2.5 space-y-2.5">
        {/* TABS */}
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl border border-[#E2E8F0]">
          <button
            id="uniTabQADD"
            type="button"
            onClick={() => setActiveTab('QUALIFICATIONS')}
            className={`flex-1 py-1.5 rounded-lg text-[13px] font-extrabold transition-colors ${
              activeTab === 'QUALIFICATIONS'
                ? 'bg-[#0B5FA5] text-white shadow-xs'
                : 'text-[#475569] hover:text-[#0A1931]'
            }`}
          >
            Qualifications
          </button>
          <button
            id="uniTabJADD"
            type="button"
            onClick={() => setActiveTab('JOBS')}
            className={`flex-1 py-1.5 rounded-lg text-[13px] font-extrabold transition-colors ${
              activeTab === 'JOBS'
                ? 'bg-[#0B5FA5] text-white shadow-xs'
                : 'text-[#475569] hover:text-[#0A1931]'
            }`}
          >
            Jobs
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="uniSearchADD"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search degree... e.g. Law, Doctor, IT"
            className="w-full h-[38px] pl-9 pr-9 rounded-lg bg-slate-50 border border-[#CBD5E1] text-[#111827] placeholder:text-[#64748B] text-[13.5px] focus:outline-none focus:border-[#0B5FA5] focus:bg-white"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* FILTER CHIPS (QUALIFICATIONS TAB ONLY) */}
        {activeTab === 'QUALIFICATIONS' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {FILTER_CHIPS.map((chip) => {
              const active = filterChip === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setFilterChip(chip.id)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-bold whitespace-nowrap shrink-0 transition-colors border ${
                    active
                      ? 'bg-[#0B5FA5] border-[#0B5FA5] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* SINGLE SCROLLABLE WHITE LIST AREA */}
      <div id="uniListADD" className="flex-1 min-h-0 overflow-y-auto pb-[100px] bg-white">
        {activeTab === 'QUALIFICATIONS' ? (
          groupedQuals.length === 0 ? (
            <div className="mx-4 mt-8 rounded-xl bg-slate-50 border border-[#E2E8F0] p-6 text-center space-y-3">
              <div className="text-3xl">🔍</div>
              <div className="text-[14px] font-bold text-[#111827]">
                No qualifications found, try IT, Law, Nursing.
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilterChip('ALL');
                }}
                className="px-4 py-2 rounded-lg bg-[#0B5FA5] text-white text-[12.5px] font-extrabold"
              >
                Clear search
              </button>
            </div>
          ) : (
            groupedQuals.map((section) => (
              <div key={section.tier}>
                {/* CENTERED GREY SECTION HEADER BAR */}
                <div className="sticky top-0 z-10 w-full px-4 py-1.5 bg-[#64748B] text-white text-[12px] font-black uppercase tracking-wider text-center">
                  {section.heading} · {section.nqfLabel} ({section.items.length})
                </div>

                {/* CLEAN WHITE LIST ROWS */}
                <div className="divide-y divide-[#E2E8F0] bg-white border-b border-[#E2E8F0]">
                  {section.items.map((qual) => {
                    const meta = getQualActionMeta(qual, section.reqLabel);
                    const durationStr = formatDuration(qual.durationMonths);
                    return (
                      <div
                        key={qual.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedQual(qual)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedQual(qual);
                          }
                        }}
                        className="w-full px-4 py-3.5 flex items-center gap-3.5 text-left bg-white hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
                      >
                        {/* Left Emoji */}
                        <span
                          className="text-[26px] w-9 text-center leading-none shrink-0"
                          aria-hidden="true"
                        >
                          {qual.emoji}
                        </span>

                        {/* Middle Content — auto-expanding, no cut off */}
                        <div className="flex-1 min-w-0 space-y-0.5">
                          <div className="text-[14.5px] font-extrabold text-[#0B5FA5] leading-snug break-words">
                            {qual.name}
                          </div>
                          <div className="text-[12px] text-[#64748B] leading-snug break-words">
                            {qual.institution} • {durationStr}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-[11.5px] tabular-nums">
                            <span className="text-[#059669] font-bold">
                              {formatRandShort(meta.yearlyCost)}/year
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-[#E2E8F0] text-[#475569] text-[10px] font-bold leading-none">
                              NQF {qual.nqfLevel}
                            </span>
                          </div>
                        </div>

                        {/* Right Action Button */}
                        <button
                          type="button"
                          disabled={meta.disabled}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!meta.actionReady) {
                              setSelectedQual(qual);
                              return;
                            }
                            triggerQualAction(qual, meta.yearlyCost, meta.collegeType);
                          }}
                          className={`shrink-0 px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold whitespace-nowrap transition-colors ${
                            meta.actionReady
                              ? 'bg-[#0B5FA5] hover:bg-[#094C86] text-white'
                              : meta.isEarned
                              ? 'bg-emerald-50 text-[#059669] border border-emerald-200 cursor-default'
                              : 'bg-slate-100 text-[#64748B] border border-[#CBD5E1]'
                          } ${meta.disabled ? 'cursor-not-allowed' : ''}`}
                        >
                          {meta.btnLabel}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )
        ) : filteredJobs.length === 0 ? (
          <div className="mx-4 mt-8 rounded-xl bg-slate-50 border border-[#E2E8F0] p-6 text-center space-y-3">
            <div className="text-3xl">💼</div>
            <div className="text-[14px] font-bold text-[#111827]">
              No jobs match &ldquo;{search}&rdquo;.
            </div>
            <button
              type="button"
              onClick={() => setSearch('')}
              className="px-4 py-2 rounded-lg bg-[#0B5FA5] text-white text-[12.5px] font-extrabold"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div>
            <div className="sticky top-0 z-10 w-full px-4 py-1.5 bg-[#64748B] text-white text-[12px] font-black uppercase tracking-wider text-center">
              Qualified Jobs ({filteredJobs.length})
            </div>
            <div className="divide-y divide-[#E2E8F0] bg-white border-b border-[#E2E8F0]">
              {filteredJobs.map((job) => {
                const unlocked = hasRequiredQualificationForJob(sim, job);
                return (
                  <div
                    key={job.id}
                    className="w-full px-4 py-3.5 flex items-center gap-3.5 bg-white"
                  >
                    <span
                      className="text-[26px] w-9 text-center leading-none shrink-0"
                      aria-hidden="true"
                    >
                      {job.emoji}
                    </span>
                    <div className="flex-1 min-w-0 space-y-0.5">
                      <div className="text-[14.5px] font-extrabold text-[#0B5FA5] leading-snug break-words">
                        {job.title}
                      </div>
                      <div className="text-[12px] text-[#059669] font-bold tabular-nums">
                        {formatRandShort(job.salaryPerYear)}/year
                      </div>
                      <div className="text-[11.5px] text-[#64748B] leading-snug break-words">
                        Requires: {job.requiredLabel}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        if (unlocked) onApplyForJob(job);
                      }}
                      className={`shrink-0 px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold whitespace-nowrap ${
                        unlocked
                          ? 'bg-[#0B5FA5] hover:bg-[#094C86] text-white'
                          : 'bg-slate-100 text-[#64748B] border border-[#CBD5E1] cursor-not-allowed'
                      }`}
                    >
                      {unlocked ? 'Apply' : 'Locked'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* QUALIFICATION DETAIL POPUP (Unified EventCardModal) */}
      {selectedQual && (() => {
        const sec = TIER_SECTIONS.find((s) => s.tier === selectedQual.tier);
        const meta = getQualActionMeta(selectedQual, sec?.reqLabel);
        const durationStr = formatDuration(selectedQual.durationMonths);
        const canSubmit = meta.actionReady && !meta.disabled;
        return (
          <EventCardModal
            emoji={selectedQual.emoji}
            category={`QUALIFICATION · NQF ${selectedQual.nqfLevel}`}
            theme={canSubmit ? 'work' : 'neutral'}
            title={selectedQual.name}
            story={selectedQual.careerBenefit}
            onClose={() => setSelectedQual(null)}
            choices={[
              ...(canSubmit
                ? [
                    {
                      id: 'apply',
                      label: inGrade12 ? 'Apply Now' : 'Enrol Now',
                      subtitle: `${formatRandShort(meta.yearlyCost)}/year · Total ${formatRandShort(selectedQual.cost)}`,
                    },
                  ]
                : []),
              {
                id: 'cancel',
                label: 'Cancel',
                subtitle: canSubmit ? 'Keep browsing list' : meta.lockHint || meta.btnLabel,
              },
            ]}
            onChoose={(id) => {
              const target = selectedQual;
              setSelectedQual(null);
              if (id === 'apply' && canSubmit) {
                triggerQualAction(target, meta.yearlyCost, meta.collegeType);
              }
            }}
          >
            <div className="rounded-2xl bg-[#1A1D24] border border-[#2A2E38] p-3 text-[12.5px] space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-[#9AA3B2]">Institution</span>
                <span className="font-bold text-white text-right">{selectedQual.institution}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#9AA3B2]">Duration</span>
                <span className="font-bold text-white">{durationStr}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#9AA3B2]">Cost / Total</span>
                <span className="font-bold text-emerald-400 tabular-nums">
                  {formatRandShort(meta.yearlyCost)}/yr ({formatRandShort(selectedQual.cost)})
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#9AA3B2]">Requirements</span>
                <span className="font-bold text-cyan-300 text-right">
                  Age {selectedQual.minAge}+ · Smarts {selectedQual.minSmarts}% · {selectedQual.minMatric}
                </span>
              </div>
              {meta.lockHint && (
                <div className="pt-1 text-[11.5px] text-amber-300 font-semibold">
                  🔒 {meta.lockHint}
                </div>
              )}
            </div>
          </EventCardModal>
        );
      })()}
    </div>
  );
};
