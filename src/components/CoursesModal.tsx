import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  AcademicDiscipline,
  checkQualificationEligibility,
  checkScheduleCompatibility,
  computeWeeklyTimeBudget,
  CourseDef,
  formatRand,
  getQualificationCounts,
  MatricTier,
  QUALIFICATIONS_100,
  QualificationDef,
  QualificationTier,
  SA_COURSES,
  SHORT_COURSES_CATALOG,
  ShortCourseCategory,
  SimState,
  StudyCommitmentMode,
} from '../game/mylife';

interface CoursesModalProps {
  sim: SimState;
  onEnroll: (course: CourseDef) => void;
  onEnrollQualification?: (qual: QualificationDef, studyMode?: StudyCommitmentMode) => void;
  onEnrollShortCourse?: (shortCourseId: string) => void;
  onStudyCourse: () => void;
  onClose: () => void;
}

const TIER_TABS: { id: 'ALL' | QualificationTier | 'SHORT_COURSES' | 'LEGACY'; label: string }[] = [
  { id: 'ALL', label: 'All 100 Quals' },
  { id: 'SHORT_COURSES', label: `Short Courses (${SHORT_COURSES_CATALOG.length})` },
  { id: 'higher_certificate', label: 'Higher Cert (20)' },
  { id: 'diploma', label: 'Diploma (20)' },
  { id: 'bachelor', label: 'Bachelor (20)' },
  { id: 'honours', label: 'Honours (15)' },
  { id: 'masters', label: 'Masters (10)' },
  { id: 'phd', label: 'PhD (15)' },
  { id: 'LEGACY', label: 'Quick Certs' },
];

const SHORT_CATEGORIES: ('ALL' | ShortCourseCategory)[] = [
  'ALL',
  'Business & Management',
  'Technology & Digital',
  'Finance & Compliance',
  'Creative & Media',
  'Trades & Safety',
  'Health & Wellness',
  'Agriculture & Green',
  'Hospitality & Retail',
  'Civic & Career Prep',
];

const DISCIPLINES: { id: 'ALL' | AcademicDiscipline; label: string }[] = [
  { id: 'ALL', label: 'All Fields' },
  { id: 'commerce_finance', label: 'Commerce & Finance' },
  { id: 'law_justice', label: 'Law, Policy & Policing' },
  { id: 'computing_data', label: 'Computing & AI' },
  { id: 'engineering_built', label: 'Engineering' },
  { id: 'health_medicine', label: 'Health & Medicine' },
  { id: 'education_humanities', label: 'Arts & Education' },
  { id: 'science_agri', label: 'Science & Agri' },
  { id: 'hospitality_sport', label: 'Sport & Hospitality' },
];

export const CoursesModal: React.FC<CoursesModalProps> = ({
  sim,
  onEnroll,
  onEnrollQualification,
  onEnrollShortCourse,
  onStudyCourse,
  onClose,
}) => {
  const [tierTab, setTierTab] = useState<'ALL' | QualificationTier | 'SHORT_COURSES' | 'LEGACY'>('ALL');
  const [discipline, setDiscipline] = useState<'ALL' | AcademicDiscipline>('ALL');
  const [shortCat, setShortCat] = useState<'ALL' | ShortCourseCategory>('ALL');
  const [studyMode, setStudyMode] = useState<StudyCommitmentMode>('part_time_evening');
  const [search, setSearch] = useState('');

  const completedCourses = new Set(sim.completedCourses ?? []);
  const completedQuals = sim.completedQualifications ?? [];
  const completedQualSet = new Set(completedQuals);
  const completedShortSet = new Set(sim.completedShortCourses ?? []);
  const tierRank: Record<MatricTier, number> = { NONE: 0, FAILED: 1, DIPLOMA: 2, BACHELOR: 3 };
  const active = sim.activeCourse;
  const counts = getQualificationCounts();

  const budget = useMemo(
    () =>
      computeWeeklyTimeBudget({
        age: sim.age,
        jobHoursPerWeek: sim.job?.hoursPerWeek ?? 0,
        studyMode: active ? (sim.studyMode ?? studyMode) : studyMode,
        prison: Boolean(sim.prison?.inPrison),
      }),
    [sim.age, sim.job?.hoursPerWeek, sim.studyMode, studyMode, active, sim.prison?.inPrison]
  );

  const scheduleCheck = useMemo(
    () => checkScheduleCompatibility(sim.job?.hoursPerWeek ?? 0, studyMode),
    [sim.job?.hoursPerWeek, studyMode]
  );

  const filteredQuals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return QUALIFICATIONS_100.filter((item) =>
      tierTab === 'ALL' ? true : item.tier === tierTab
    )
      .filter((item) => (discipline === 'ALL' ? true : item.discipline === discipline))
      .filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.institution.toLowerCase().includes(q) ||
          item.careerBenefit.toLowerCase().includes(q)
      );
  }, [tierTab, discipline, search]);

  const filteredShortCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHORT_COURSES_CATALOG.filter((sc) =>
      shortCat === 'ALL' ? true : sc.category === shortCat
    ).filter(
      (sc) =>
        !q ||
        sc.name.toLowerCase().includes(q) ||
        sc.provider.toLowerCase().includes(q) ||
        sc.skillGainLabel.toLowerCase().includes(q)
    );
  }, [shortCat, search]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SA Courses, Short Courses & 100 Qualifications"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-bold tracking-tight">
              🎓 SA Qualifications ({counts.total} Degrees + {SHORT_COURSES_CATALOG.length} Short Courses)
            </h2>
            <p className="text-[11px] text-white/60 tabular-nums">
              Degrees: {completedQualSet.size}/{counts.total} · Short Certs: {completedShortSet.size}/
              {SHORT_COURSES_CATALOG.length} · Smarts: {sim.stats.smarts}% · Cash:{' '}
              <span className="text-[#4ADE80] font-mono font-bold">{formatRand(sim.money)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* 168-HOUR WEEKLY TIME BUDGET BAR */}
        <div className="px-4 py-2 border-b border-white/10 bg-[#0B0E14] text-[11px] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2 tabular-nums">
            <span className="font-bold text-cyan-300">⏱️ 168h Week:</span>
            <span className="text-white/75">Sleep {budget.sleepHours}h</span>
            <span className="text-white/75">Work {budget.workHours}h</span>
            <span className="text-white/75">Study {budget.studyHours}h</span>
            <span className="text-white/75">Commute {budget.commuteAndChoresHours}h</span>
            <span
              className={`font-bold ${
                budget.overloaded ? 'text-[#F87171]' : 'text-[#4ADE80]'
              }`}
            >
              Free {budget.freeDiscretionaryHours}h
            </span>
          </div>
          {tierTab !== 'SHORT_COURSES' && tierTab !== 'LEGACY' && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setStudyMode('full_time_university')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                  studyMode === 'full_time_university'
                    ? 'bg-sky-400 text-black'
                    : 'bg-white/10 text-white/70'
                }`}
              >
                Full-Time (38h/wk)
              </button>
              <button
                type="button"
                onClick={() => setStudyMode('part_time_evening')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                  studyMode === 'part_time_evening'
                    ? 'bg-sky-400 text-black'
                    : 'bg-white/10 text-white/70'
                }`}
              >
                Part-Time Evening (16h/wk)
              </button>
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-b border-white/10 space-y-2 bg-[#0E1016] shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 journal-scroll">
            {TIER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierTab(t.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 ${
                  tierTab === t.id
                    ? 'bg-white text-black'
                    : 'border border-white/15 text-white/70 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tierTab !== 'LEGACY' && (
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={
                    tierTab === 'SHORT_COURSES'
                      ? 'Search accredited short courses...'
                      : 'Search NQF 5–10 qualification or university...'
                  }
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-white/45"
                />
              </div>
              {tierTab === 'SHORT_COURSES' ? (
                <select
                  value={shortCat}
                  onChange={(e) => setShortCat(e.target.value as 'ALL' | ShortCourseCategory)}
                  className="rounded-xl bg-black/50 border border-white/20 px-2.5 py-1.5 text-xs text-white"
                >
                  {SHORT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c === 'ALL' ? 'All Categories' : c}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value as 'ALL' | AcademicDiscipline)}
                  className="rounded-xl bg-black/50 border border-white/20 px-2.5 py-1.5 text-xs text-white"
                >
                  {DISCIPLINES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}

          {tierTab !== 'SHORT_COURSES' && tierTab !== 'LEGACY' && !scheduleCheck.allowed && (
            <div className="rounded-xl bg-red-500/15 border border-red-400/35 px-3 py-1.5 text-[11px] text-red-200">
              ⚠️ {scheduleCheck.reason}
            </div>
          )}

          {tierTab === 'SHORT_COURSES' && (
            <div className="rounded-xl bg-amber-500/15 border border-amber-400/35 px-3 py-1.5 text-[11px] text-amber-200">
              ℹ️ Short courses grant practical skills certificates (+Smarts &amp; employability). They do NOT replace 4–6 year degrees required for Doctors, Lawyers, Engineers, or CAs.
            </div>
          )}
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 divide-y divide-white/10 journal-scroll">
          {active && (
            <div className="pb-3 mb-1">
              <div className="p-3 rounded-2xl bg-sky-500/15 border border-sky-400/40 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-sky-200">📖 Currently Studying</span>
                  <span className="font-mono text-sky-300 font-bold">
                    {active.monthsCompleted}/{active.durationMonths} months
                  </span>
                </div>
                <div className="text-sm font-bold">{active.name}</div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-400 transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((active.monthsCompleted / Math.max(1, active.durationMonths)) * 100)
                      )}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <p className="text-[11px] text-white/70">Study now or tap + Age on main screen.</p>
                  <button
                    type="button"
                    onClick={onStudyCourse}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-sky-400 text-black hover:bg-sky-300 shrink-0"
                  >
                    📖 Study Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {tierTab === 'SHORT_COURSES'
            ? filteredShortCourses.map((sc) => {
                const isDone = completedShortSet.has(sc.id);
                const missingAge = sim.age < sc.minAge;
                const cantAfford = sim.money < sc.cost;
                const blocked =
                  isDone || Boolean(sim.prison?.inPrison) || missingAge || cantAfford || !onEnrollShortCourse;
                return (
                  <div key={sc.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span aria-hidden="true">📘</span>
                        <span className="text-sm font-bold">{sc.name}</span>
                        <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[9.5px] font-semibold text-white/75">
                          {sc.category}
                        </span>
                      </div>
                      <div className="text-[11px] text-white/60 tabular-nums">
                        {sc.provider} · {sc.durationWeeks}w ({sc.hoursPerWeek}h/wk) · +{sc.smartsBoost} Smarts ·{' '}
                        <span className="text-[#4ADE80] font-mono font-semibold">
                          {formatRand(sc.cost)}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/75">Skill: {sc.skillGainLabel} · {sc.accreditationLabel}</p>
                      <p className="text-[10px] text-amber-300/80">
                        Skills Certificate Only — Does Not Unlock Doctor / Lawyer / CA
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={blocked}
                      onClick={() => onEnrollShortCourse && onEnrollShortCourse(sc.id)}
                      className={`min-h-[36px] px-3 rounded-full text-xs font-bold shrink-0 ${
                        isDone
                          ? 'bg-[#22C55E]/20 border border-[#4ADE80]/45 text-[#4ADE80]'
                          : blocked
                          ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                          : 'bg-white text-[#111111] hover:bg-white/90'
                      }`}
                    >
                      {isDone
                        ? 'Completed'
                        : missingAge
                        ? `Age ${sc.minAge}+`
                        : cantAfford
                        ? 'Low Cash'
                        : 'Complete'}
                    </button>
                  </div>
                );
              })
            : tierTab === 'LEGACY'
            ? SA_COURSES.map((course) => {
                const isDone = completedCourses.has(course.id);
                const isActive = active?.courseId === course.id;
                const reqRank =
                  course.requiresMatric === 'BACHELOR' ? 3 : course.requiresMatric === 'DIPLOMA' ? 2 : 0;
                const missingAge = sim.age < course.minAge;
                const missingSmarts = sim.stats.smarts < course.minSmarts;
                const missingMatric = tierRank[sim.matricTier] < reqRank;
                const cantAfford = sim.money < course.cost;
                const blocked =
                  isDone ||
                  Boolean(active) ||
                  Boolean(sim.prison?.inPrison) ||
                  missingAge ||
                  missingSmarts ||
                  missingMatric ||
                  cantAfford;

                let lockLabel = 'Enroll';
                if (isDone) lockLabel = 'Graduated';
                else if (isActive) lockLabel = 'Studying';
                else if (active) lockLabel = 'Busy';
                else if (missingAge) lockLabel = `Age ${course.minAge}+`;
                else if (missingMatric) lockLabel = course.requiresMatric;
                else if (missingSmarts) lockLabel = `Smarts ${course.minSmarts}%`;
                else if (cantAfford) lockLabel = 'Low Cash';

                return (
                  <div key={course.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span aria-hidden="true">{course.emoji}</span>
                        <span className="text-sm font-bold">{course.name}</span>
                      </div>
                      <div className="text-[11px] text-white/60">
                        {course.institution} · {course.durationMonths} mo ·{' '}
                        <span className="text-[#4ADE80] font-mono font-semibold">
                          {formatRand(course.cost)}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/75">{course.careerBenefit}</p>
                    </div>
                    <button
                      type="button"
                      disabled={blocked}
                      onClick={() => onEnroll(course)}
                      className={`min-h-[36px] px-3 rounded-full text-xs font-bold shrink-0 ${
                        isDone
                          ? 'bg-[#22C55E]/20 border border-[#4ADE80]/45 text-[#4ADE80]'
                          : blocked
                          ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                          : 'bg-white text-[#111111] hover:bg-white/90'
                      }`}
                    >
                      {lockLabel}
                    </button>
                  </div>
                );
              })
            : filteredQuals.map((qual) => {
                const isDone = completedQualSet.has(qual.id);
                const isActive = active?.qualificationId === qual.id || active?.courseId === qual.id;
                const elig = checkQualificationEligibility(qual, {
                  age: sim.age,
                  smarts: sim.stats.smarts,
                  matricTier: sim.matricTier,
                  completedIds: completedQuals,
                  hasActiveCourse: Boolean(active),
                  inPrison: Boolean(sim.prison?.inPrison),
                });
                const cantAfford = sim.money < qual.cost;
                const blocked =
                  !elig.eligible || !scheduleCheck.allowed || cantAfford || !onEnrollQualification;

                return (
                  <div key={qual.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span aria-hidden="true">{qual.emoji}</span>
                        <span className="text-sm font-bold">{qual.name}</span>
                      </div>
                      <div className="text-[11px] text-white/60 tabular-nums">
                        NQF {qual.nqfLevel} · {qual.institution} · {qual.durationMonths} mo ·{' '}
                        <span className="text-[#4ADE80] font-mono font-semibold">
                          {formatRand(qual.cost)}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/75">{qual.careerBenefit}</p>
                      {!isDone && !elig.eligible && (
                        <p className="text-[10.5px] text-[#FCA5A5]">{elig.reason}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={blocked}
                      onClick={() => onEnrollQualification && onEnrollQualification(qual, studyMode)}
                      className={`min-h-[38px] px-3 rounded-full text-xs font-bold shrink-0 whitespace-nowrap ${
                        isDone
                          ? 'bg-[#22C55E]/20 border border-[#4ADE80]/45 text-[#4ADE80]'
                          : isActive
                          ? 'bg-sky-500/20 border border-sky-400/50 text-sky-200'
                          : blocked
                          ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                          : 'bg-white text-[#111111] hover:bg-white/90'
                      }`}
                    >
                      {isDone
                        ? 'Earned'
                        : isActive
                        ? 'Studying'
                        : !scheduleCheck.allowed
                        ? 'Time Limit'
                        : cantAfford
                        ? 'Low Cash'
                        : 'Enroll'}
                    </button>
                  </div>
                );
              })}
        </div>
      </div>
    </div>
  );
};

