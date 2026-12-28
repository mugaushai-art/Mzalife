import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  createInitialToddlerSkills,
  ensureContacts,
  ensureSchoolTeachers,
  formatAgeLabel,
  formatRand,
  FREELANCE_GIGS_LIST,
  FreelanceGigDef,
  getMoodEmoji,
  getPersonEmoji,
  getSchoolGradesInfo,
  JobSectorId,
  OfficeKind,
  SimState,
  SocialPerson,
} from '../game/mylife';

function getBarColor(val: number): string {
  if (val >= 60) return 'bg-[#22C55E]';
  if (val >= 30) return 'bg-[#F97316]';
  return 'bg-[#EF4444]';
}

/* ============================================================================
   1. BITLIFE SCHOOL PANEL (Exact menu from video + Growing Up details)
   ============================================================================ */
interface BitlifeSchoolPanelProps {
  sim: SimState;
  onChangeSchool: (newSchool: string, type: 'Public' | 'Private') => { agreed: boolean; msg: string };
  onOpenClassmatesInit: () => void;
  onInteractClassmate: (person: SocialPerson) => void;
  onDropOut: () => { ok: boolean; msg: string };
  onInteractTeacher: (
    teacherId: string,
    action: 'compliment' | 'insult' | 'help'
  ) => { msg: string; tone: 'good' | 'bad' };
  onVisitNurse: () => { msg: string; tone: 'good' | 'normal' };
  onStudyHarder: () => { msg: string };
  onPracticeToddlerSkill?: (skill: 'crawling' | 'walking' | 'talking') => { msg: string };
  onOpenOccupation: () => void;
  onOpenHigherEd: () => void;
  onOpenOffice?: (office: OfficeKind) => void;
}

export const BitlifeSchoolPanel: React.FC<BitlifeSchoolPanelProps> = ({
  sim,
  onChangeSchool,
  onOpenClassmatesInit,
  onInteractClassmate,
  onDropOut,
  onInteractTeacher,
  onVisitNurse,
  onStudyHarder,
  onPracticeToddlerSkill,
  onOpenOccupation,
  onOpenHigherEd,
  onOpenOffice,
}) => {
  const [subView, setSubView] = useState<'MENU' | 'CLASS' | 'FACULTY'>('MENU');
  const [changeSchoolOpen, setChangeSchoolOpen] = useState(false);
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(null);
  const [alertBox, setAlertBox] = useState<{ title: string; emoji: string; msg: string } | null>(null);

  const gradeInfo = getSchoolGradesInfo(sim);
  const schoolProgress = sim.schoolProgress;
  const activeGradeTeacher = schoolProgress?.teacher ?? null;
  const lastReport = schoolProgress?.lastReportCard ?? null;
  const currentSchoolName =
    sim.age <= 12
      ? sim.primarySchool ?? 'Pretoria Primary School'
      : sim.highSchool ?? 'Centurion High School';
  const currentType = sim.schoolType ?? 'Public';
  const targetType: 'Public' | 'Private' = currentType === 'Private' ? 'Public' : 'Private';
  const targetSchoolName =
    targetType === 'Public'
      ? sim.age <= 12
        ? 'Sunnyside Public Primary'
        : 'Pretoria High School (Public)'
      : sim.age <= 12
      ? 'Waterkloof Private Preparatory'
      : 'St. Alban Private College';

  const teachers = ensureSchoolTeachers(sim);
  const activeTeacher = teachers.find((t) => t.id === selectedTeacherId) ?? null;
  const classmates = ensureContacts(sim).filter((c) => c.isClassmate || c.group === 'Friends');
  const inPrimaryOrHigh = sim.age >= 5 && sim.age <= 18 && !sim.schoolDroppedOut;

  if (sim.age < 5) {
    const tSkills = sim.toddlerSkills ?? createInitialToddlerSkills(sim.age, sim.months ?? 0);
    const meters: { key: 'crawling' | 'walking' | 'talking'; label: string; emoji: string; val: number }[] = [
      { key: 'crawling', label: 'Crawling', emoji: '🐣', val: tSkills.crawling },
      { key: 'walking', label: 'Walking', emoji: '👣', val: tSkills.walking },
      { key: 'talking', label: 'Talking', emoji: '🗣️', val: tSkills.talking },
    ];
    return (
      <main className="flex-1 min-h-0 overflow-y-auto px-4 py-5 space-y-4 bg-white text-[#111827] journal-scroll">
        <div className="text-center space-y-1.5">
          <div className="text-4xl">👶</div>
          <h3 className="text-base font-black">
            Toddler Stage · {formatAgeLabel(sim.age, sim.months ?? 0)}
          </h3>
          <p className="text-xs text-slate-600 max-w-xs mx-auto">
            School starts at Age 5! Tap +5 Months to grow up, or practice crawling, walking, and talking right now.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-3">
          <div className="text-xs font-black uppercase tracking-wider text-[#0A1931]">
            Toddler Skill Meter
          </div>
          {meters.map((m) => (
            <div key={m.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>
                  {m.emoji} {m.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono tabular-nums text-slate-700">{m.val}%</span>
                  {onPracticeToddlerSkill && (
                    <button
                      type="button"
                      onClick={() => {
                        const res = onPracticeToddlerSkill(m.key);
                        setAlertBox({ title: `Practiced ${m.label}!`, emoji: m.emoji, msg: res.msg });
                      }}
                      className="rounded-lg bg-[#0A1931] hover:bg-[#0F2340] text-white px-2.5 py-1 text-[10.5px] font-black"
                    >
                      Practice
                    </button>
                  )}
                </div>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${getBarColor(m.val)}`}
                  style={{ width: `${m.val}%` }}
                />
              </div>
            </div>
          ))}
          {tSkills.unlockedMilestones.length > 0 && (
            <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-1.5">
              {tSkills.unlockedMilestones.map((ms) => (
                <span
                  key={ms}
                  className="rounded-md bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10.5px] font-bold"
                >
                  ✓ {ms}
                </span>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenOccupation}
          className="w-full px-4 py-2.5 rounded-xl bg-[#0A1931] text-white text-xs font-black"
        >
          💼 View Occupation Hub
        </button>

        {alertBox && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setAlertBox(null)}
            className="fixed inset-0 z-[75] bg-black/70 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[320px] rounded-2xl bg-white text-[#111827] p-5 shadow-2xl space-y-3 text-center"
            >
              <div className="text-4xl">{alertBox.emoji}</div>
              <h4 className="text-base font-black">{alertBox.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{alertBox.msg}</p>
              <button
                type="button"
                onClick={() => setAlertBox(null)}
                className="w-full min-h-[42px] rounded-xl bg-[#0A1931] text-white text-xs font-black"
              >
                OK
              </button>
            </div>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="flex-1 min-h-0 overflow-y-auto bg-[#F8FAFC] text-[#111827] journal-scroll">
      {/* Top Header: School Name + Grades Bar */}
      <div className="bg-[#0A1931] text-white px-4 py-3 space-y-2 border-b border-white/15">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
              {sim.schoolDroppedOut
                ? 'Dropped Out'
                : sim.collegeState
                ? `${sim.collegeState.institution} (${sim.collegeState.programName})`
                : `${currentType} School · ${gradeInfo.label}${
                    schoolProgress?.classroom ? ` · ${schoolProgress.classroom}` : ''
                  }`}
            </div>
            <h3 className="text-[16px] font-black truncate">
              {sim.collegeState
                ? sim.collegeState.institution
                : inPrimaryOrHigh
                ? currentSchoolName
                : sim.universityDegree
                ? `Graduate (${sim.universityDegree})`
                : 'Completed High School'}
            </h3>
          </div>
          {subView !== 'MENU' && (
            <button
              type="button"
              onClick={() => setSubView('MENU')}
              className="shrink-0 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Back
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-white/85 shrink-0">Grades</span>
          <div className="flex-1 h-3 rounded-full bg-white/20 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${getBarColor(gradeInfo.score)}`}
              style={{ width: `${gradeInfo.score}%` }}
            />
          </div>
          <span className="font-mono font-black text-xs tabular-nums shrink-0">
            {gradeInfo.score}% ({gradeInfo.letter})
          </span>
        </div>

        {/* Active Grade Teacher + Latest Report Summary */}
        {inPrimaryOrHigh && activeGradeTeacher && (
          <div className="rounded-xl bg-white/10 px-3 py-2 text-[11px] space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="font-black text-white">
                  {activeGradeTeacher.emoji} {activeGradeTeacher.name}
                </span>{' '}
                <span className="text-sky-200">({activeGradeTeacher.personalityTraits})</span>
              </div>
              <span className="shrink-0 font-bold text-amber-200">
                {getMoodEmoji(activeGradeTeacher.mood)} {activeGradeTeacher.mood}
              </span>
            </div>
            {activeGradeTeacher.remembersNaughty && (
              <div className="text-[10.5px] font-bold text-rose-200">
                ⚠️ Remembers naughty behaviour ({activeGradeTeacher.naughtyCount}x) — be careful!
              </div>
            )}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => onInteractTeacher('active_grade_teacher', 'compliment')}
                className="rounded-md bg-blue-500/80 hover:bg-blue-500 px-2 py-0.5 text-[10px] font-black text-white"
              >
                Compliment
              </button>
              <button
                type="button"
                onClick={() => onInteractTeacher('active_grade_teacher', 'help')}
                className="rounded-md bg-emerald-500/80 hover:bg-emerald-500 px-2 py-0.5 text-[10px] font-black text-white"
              >
                Ask Help
              </button>
              <button
                type="button"
                onClick={() => onInteractTeacher('active_grade_teacher', 'insult')}
                className="rounded-md bg-rose-500/80 hover:bg-rose-500 px-2 py-0.5 text-[10px] font-black text-white"
              >
                Insult
              </button>
            </div>
          </div>
        )}

        {lastReport && (
          <div className="rounded-xl bg-black/25 px-3 py-1.5 text-[10.5px] flex flex-wrap items-center justify-between gap-2 text-white/90">
            <span className="font-bold">
              📄 Last Report (Gr {lastReport.grade}): Maths {lastReport.maths}% · Eng {lastReport.english}% · Life{' '}
              {lastReport.lifeSkills}%
            </span>
            <span className="font-mono font-black text-emerald-300">Avg {lastReport.average}%</span>
          </div>
        )}

        {schoolProgress?.chosenHighSchoolId === 'technical_high' && schoolProgress.tradeSkills && (
          <div className="rounded-xl bg-amber-500/20 border border-amber-300/30 px-3 py-1.5 text-[10.5px] flex items-center justify-between gap-2 text-amber-100">
            <span className="font-black">🔧 Trades:</span>
            <span>Plumbing {schoolProgress.tradeSkills.plumbing}%</span>
            <span>Electrician {schoolProgress.tradeSkills.electrician}%</span>
            <span>Mechanic {schoolProgress.tradeSkills.mechanic}%</span>
          </div>
        )}
      </div>

      {subView === 'CLASS' && (
        <div className="divide-y divide-slate-200 bg-white">
          <div className="px-4 py-2.5 bg-slate-100 text-xs font-bold text-slate-600 flex items-center justify-between">
            <span>Classmates &amp; Popularity ({classmates.length})</span>
            <span>Tap to interact</span>
          </div>
          {classmates.map((cm) => (
            <button
              key={cm.id}
              type="button"
              onClick={() => onInteractClassmate(cm)}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl shrink-0">{getPersonEmoji(cm.race, cm.gender)}</span>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-slate-900 truncate">{cm.name}</div>
                  <div className="text-[11px] text-slate-500">
                    {cm.relation} · Smarts {cm.traits?.smartness ?? 65}%
                  </div>
                </div>
              </div>
              <div className="w-24 shrink-0 space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-600">
                  <span>Popularity</span>
                  <span>{cm.status}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className={`h-full ${getBarColor(cm.status)}`} style={{ width: `${cm.status}%` }} />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {subView === 'FACULTY' && (
        <div className="divide-y divide-slate-200 bg-white">
          <div className="px-4 py-2.5 bg-slate-100 text-xs font-bold text-slate-600">
            School Faculty — Tap a teacher to Compliment, Insult, or Ask for help
          </div>
          {teachers.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTeacherId(t.id)}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl shrink-0">{t.emoji}</span>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-slate-900 truncate">{t.name}</div>
                  <div className="text-[11px] text-slate-500">{t.role}</div>
                </div>
              </div>
              <div className="w-24 shrink-0 space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-600">
                  <span>Respect</span>
                  <span>{t.relation}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className={`h-full ${getBarColor(t.relation)}`} style={{ width: `${t.relation}%` }} />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {subView === 'MENU' && (
        <div className="divide-y divide-slate-200 bg-white">
          {/* 1. Change Schools */}
          <button
            type="button"
            onClick={() => setChangeSchoolOpen(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">🏫</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">Change Schools</div>
                <div className="text-xs text-slate-500">
                  {currentType === 'Private' ? 'Ask to go to public school' : 'Ask to go to public or private school'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 2. Class - Popularity */}
          <button
            type="button"
            onClick={() => {
              onOpenClassmatesInit();
              setSubView('CLASS');
            }}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">🧑‍🤝‍🧑</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">Class</div>
                <div className="text-xs text-slate-500">Popularity &amp; Classmates</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 3. Drop Out */}
          <button
            type="button"
            disabled={Boolean(sim.schoolDroppedOut)}
            onClick={() => {
              const res = onDropOut();
              setAlertBox({
                title: res.ok ? 'Dropped Out' : 'Too Young',
                emoji: res.ok ? '🚪' : '🏫',
                msg: res.msg,
              });
            }}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 disabled:opacity-45 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">🚪</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">Drop Out</div>
                <div className="text-xs text-slate-500">
                  {sim.schoolDroppedOut ? 'Already dropped out of school' : 'Drop out of school'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 4. Faculty */}
          <button
            type="button"
            onClick={() => setSubView('FACULTY')}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">👩‍🏫</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">Faculty</div>
                <div className="text-xs text-slate-500">Interact with your teachers</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 5. Nurse / Clinic Office */}
          <button
            type="button"
            onClick={() => {
              if (onOpenOffice) {
                onOpenOffice('clinic');
                return;
              }
              onVisitNurse();
            }}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">🏥</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">
                  Enter Clinic / Nurse Office {sim.activeSickness ? `(${sim.activeSickness})` : ''}
                </div>
                <div className="text-xs text-slate-500">Visit Nurse Zanele for treatment or check-up</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 5b. Principal's Office */}
          {onOpenOffice && (
            <button
              type="button"
              onClick={() => onOpenOffice('principal')}
              className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left ${
                sim.schoolTroublePending ? 'bg-red-50' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl shrink-0">🏫</span>
                <div className="min-w-0">
                  <div className="text-[15px] font-extrabold text-slate-900">
                    Enter Principal&apos;s Office
                    {sim.schoolTroublePending ? ' (In Trouble!)' : ''}
                  </div>
                  <div className="text-xs text-slate-500">Speak with Mr. Dlamini behind his desk</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          )}

          {/* 6. Study Harder */}
          <button
            type="button"
            onClick={() => onStudyHarder()}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">📚</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-slate-900">Study Harder</div>
                <div className="text-xs text-slate-500">Put in some extra effort (+5 Smarts, -2 Health)</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* School > Occupation & Higher Education Shortcuts */}
          <button
            type="button"
            onClick={onOpenOccupation}
            className="w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-sky-50 hover:bg-sky-100 text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">💼</span>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold text-[#0A1931]">Occupation</div>
                <div className="text-xs text-slate-600">
                  Freelance Gigs, Part-Time Jobs, Job Recruiter &amp; Special Careers
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#0A1931] shrink-0" />
          </button>

          {sim.age >= 17 && (
            <button
              type="button"
              onClick={onOpenHigherEd}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl shrink-0">🎓</span>
                <div className="min-w-0">
                  <div className="text-[15px] font-extrabold text-slate-900">Higher Education</div>
                  <div className="text-xs text-slate-500">University, Medical, Law &amp; Community College</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          )}
        </div>
      )}

      {/* Change Schools Pop-up: Current vs New School + "Do it" button */}
      {changeSchoolOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setChangeSchoolOpen(false)}
          className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[340px] rounded-2xl bg-white text-[#111827] p-5 shadow-2xl space-y-4 text-center"
          >
            <div className="text-3xl">🏫</div>
            <h4 className="text-base font-black">Change Schools</h4>
            <div className="rounded-xl bg-slate-100 p-3 text-xs space-y-2 text-left">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-bold">Current School:</span>
                <span className="font-extrabold text-slate-900 text-right">{currentSchoolName}</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200 pt-2">
                <span className="text-slate-500 font-bold">New School ({targetType}):</span>
                <span className="font-extrabold text-[#0A1931] text-right">{targetSchoolName}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setChangeSchoolOpen(false);
                const res = onChangeSchool(targetSchoolName, targetType);
                setAlertBox({
                  title: res.agreed ? 'School Changed!' : 'Transfer Denied',
                  emoji: res.agreed ? '🏫' : '😢',
                  msg: res.msg,
                });
              }}
              className="w-full min-h-[44px] rounded-xl bg-[#0A1931] hover:bg-[#0F2340] text-white text-sm font-black"
            >
              Do it
            </button>
            <button
              type="button"
              onClick={() => setChangeSchoolOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Teacher Interaction Modal */}
      {activeTeacher && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedTeacherId(null)}
          className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[330px] rounded-2xl bg-white text-[#111827] p-5 shadow-2xl space-y-3 text-center"
          >
            <div className="text-4xl">{activeTeacher.emoji}</div>
            <div>
              <h4 className="text-base font-black">{activeTeacher.name}</h4>
              <p className="text-xs text-slate-500">
                {activeTeacher.role} · Respect {activeTeacher.relation}%
              </p>
            </div>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedTeacherId(null);
                  onInteractTeacher(activeTeacher.id, 'compliment');
                }}
                className="w-full min-h-[42px] rounded-xl bg-[#0A1931] text-white text-xs font-black"
              >
                Compliment
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTeacherId(null);
                  onInteractTeacher(activeTeacher.id, 'help');
                }}
                className="w-full min-h-[42px] rounded-xl bg-[#16A34A] text-white text-xs font-black"
              >
                Ask for help
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTeacherId(null);
                  onInteractTeacher(activeTeacher.id, 'insult');
                }}
                className="w-full min-h-[42px] rounded-xl bg-[#EF4444] text-white text-xs font-black"
              >
                Insult
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTeacherId(null)}
              aria-label="Close"
              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Alert Outcome Box */}
      {alertBox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setAlertBox(null)}
          className="fixed inset-0 z-[75] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[320px] rounded-2xl bg-white text-[#111827] p-5 shadow-2xl space-y-3 text-center"
          >
            <div className="text-4xl">{alertBox.emoji}</div>
            <h4 className="text-base font-black">{alertBox.title}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{alertBox.msg}</p>
            <button
              type="button"
              onClick={() => setAlertBox(null)}
              className="w-full min-h-[42px] rounded-xl bg-[#0A1931] text-white text-xs font-black"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

/* ============================================================================
   2. OCCUPATION / JOBS HUB + FREELANCE GIGS (Exact screen from video)
   ============================================================================ */
interface OccupationHubModalProps {
  sim: SimState;
  initialSubView?: 'HUB' | 'FREELANCE';
  onOpenJobsSector: (sector: JobSectorId | 'ALL') => void;
  onPostFreelanceAd: (gig: FreelanceGigDef, hourlyRate: number) => { msg: string };
  onUseRecruiter: () => { ok: boolean; msg: string };
  onOpenEducation?: () => void;
  onOpenUniversitySchoolMenu?: () => void;
  onOpenWorkplace?: () => void;
  onGateBlocked?: (opts: { title: string; reason: string; unlockAge: number }) => void;
  onClose: () => void;
}

export const OccupationHubModal: React.FC<OccupationHubModalProps> = ({
  sim,
  initialSubView = 'HUB',
  onOpenJobsSector,
  onPostFreelanceAd,
  onUseRecruiter,
  onOpenEducation,
  onOpenUniversitySchoolMenu,
  onOpenWorkplace,
  onGateBlocked,
  onClose,
}) => {
  const [view, setView] = useState<'HUB' | 'FREELANCE'>(initialSubView);
  const [selectedGig, setSelectedGig] = useState<FreelanceGigDef | null>(null);
  const [rateValue, setRateValue] = useState<number>(10);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const justForYou = [
    {
      id: 'business',
      emoji: '👔',
      title: 'Business',
      subtitle: 'Special Career',
      sector: 'Business' as JobSectorId,
    },
    {
      id: 'politician',
      emoji: '🏛️',
      title: 'Politician',
      subtitle: 'Special Career',
      sector: 'Public Service' as JobSectorId,
    },
    {
      id: 'street_hustler',
      emoji: '🧢',
      title: 'Street Hustler',
      subtitle: 'Special Career',
      sector: 'Criminal' as JobSectorId,
    },
  ];

  const allSection = [
    ...(sim.job && onOpenWorkplace
      ? [
          {
            id: 'workplace_portal',
            emoji: '🏢',
            title: 'Workplace Portal',
            subtitle: 'Boss, Workmates, HR Desk, Payslip, UIF, GEPF & SARS Tax',
            onTap: onOpenWorkplace,
          },
        ]
      : []),
    {
      id: 'freelance',
      emoji: '🔨',
      title: 'Freelance Gigs',
      subtitle: 'Earn hourly cash (Handyman, Tutor, Lawn Mower & more)',
      onTap: () => setView('FREELANCE'),
    },
    {
      id: 'recruiter',
      emoji: '🕵️',
      title: 'Job Recruiter',
      subtitle: `Pay ${formatRand(500)} to line up a guaranteed job callback`,
      onTap: () => {
        const res = onUseRecruiter();
        setFeedbackMsg(res.msg);
      },
    },
    {
      id: 'jobs',
      emoji: '💼',
      title: 'Jobs',
      subtitle:
        sim.age < 18
          ? `🔒 Locked - Age 18 (You are Age ${sim.age})`
          : 'Browse all 100+ full-time South African careers',
      locked: sim.age < 18,
      onTap: () => {
        if (sim.age < 18 && onGateBlocked) {
          onGateBlocked({
            title: 'Full-Time Jobs',
            reason: `🔒 Unlocks at Age 18. You are Age ${sim.age}.`,
            unlockAge: 18,
          });
          return;
        }
        onOpenJobsSector('ALL');
      },
    },
    {
      id: 'military',
      emoji: '🎖️',
      title: 'Military',
      subtitle:
        sim.age < 18
          ? `🔒 Locked - Age 18 (You are Age ${sim.age})`
          : 'SANDF Defence, Police & National Security roles',
      locked: sim.age < 18,
      onTap: () => {
        if (sim.age < 18 && onGateBlocked) {
          onGateBlocked({
            title: 'Military & Security',
            reason: `🔒 Unlocks at Age 18. You are Age ${sim.age}.`,
            unlockAge: 18,
          });
          return;
        }
        onOpenJobsSector('Public Service');
      },
    },
    {
      id: 'part_time',
      emoji: '🍔',
      title: 'Part-Time Jobs',
      subtitle:
        sim.age < 16
          ? `🔒 Locked - Age 16 (You are Age ${sim.age})`
          : 'Flexible shifts for teens & young hustlers',
      locked: sim.age < 16,
      onTap: () => {
        if (sim.age < 16 && onGateBlocked) {
          onGateBlocked({
            title: 'Part-Time Jobs',
            reason: `🔒 Unlocks at Age 16. You are Age ${sim.age}.`,
            unlockAge: 16,
          });
          return;
        }
        onOpenJobsSector('Teen & Youth');
      },
    },
    ...(onOpenEducation
      ? [
          {
            id: 'education',
            emoji: '🎓',
            title: 'Education',
            subtitle:
              sim.age < 18
                ? `🔒 Locked - Age 18 (University & College unlock after Matric)`
                : 'Community College, University, Grad, Business, Dental, Law, Medical, Nursing & Pharmacy',
            locked: sim.age < 18,
            onTap: () => {
              if (sim.age < 18 && onGateBlocked) {
                onGateBlocked({
                  title: 'University & College',
                  reason: `🔒 Unlocks at Age 18. You are Age ${sim.age}.`,
                  unlockAge: 18,
                });
                return;
              }
              onOpenEducation();
            },
          },
        ]
      : []),
    {
      id: 'special',
      emoji: '🌟',
      title: 'Special Careers',
      subtitle:
        sim.age < 18
          ? `🔒 Locked - Age 18 (You are Age ${sim.age})`
          : 'Actor, Musician, Footballer & Celebrity fame',
      locked: sim.age < 18,
      onTap: () => onOpenJobsSector('Entertainment'),
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Occupation"
      className="fixed inset-0 z-50 bg-black/80 flex justify-center"
    >
      <div className="w-full max-w-3xl h-[100dvh] flex flex-col bg-[#F1F5F9] text-[#111827] overflow-hidden shadow-2xl">
        {/* Header */}
        <header className="bg-[#0A1931] text-white px-3 py-3 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              if (view === 'FREELANCE') setView('HUB');
              else onClose();
            }}
            aria-label="Back"
            className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center hover:bg-white/15"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-black uppercase tracking-wider">
            {view === 'FREELANCE' ? 'FREELANCE GIGS' : 'OCCUPATION'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-[#EF4444] text-white flex items-center justify-center shadow"
          >
            <X className="w-4 h-4 stroke-[2.75]" />
          </button>
        </header>

        <main className="flex-1 min-h-0 overflow-y-auto journal-scroll">
          {view === 'HUB' ? (
            <>
              {sim.isStudying && (
                <>
                  <div className="px-4 py-2 bg-[#64748B] text-white text-xs font-black uppercase tracking-wider">
                    You
                  </div>
                  <div className="divide-y divide-slate-200 bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenUniversitySchoolMenu) onOpenUniversitySchoolMenu();
                      }}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span className="text-2xl shrink-0">🏛️</span>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[15px] font-extrabold text-slate-900 truncate">
                              {sim.enrolledSchool || 'University'}
                            </span>
                            <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                              Grades {Math.round(sim.enrolledGrades ?? 50)}%
                            </span>
                          </div>
                          <div className="h-[10px] w-full bg-slate-200 overflow-hidden">
                            <div
                              className="h-full transition-all duration-300"
                              style={{
                                width: `${Math.max(0, Math.min(100, sim.enrolledGrades ?? 50))}%`,
                                backgroundColor:
                                  (sim.enrolledGrades ?? 50) >= 65
                                    ? '#4EA336'
                                    : (sim.enrolledGrades ?? 50) >= 40
                                    ? '#E59A1E'
                                    : '#D93829',
                              }}
                            />
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>

                    <div className="w-full px-4 py-3.5 flex items-center gap-3">
                      <span className="text-2xl shrink-0">📅</span>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[15px] font-extrabold text-slate-900">Schedule</span>
                          <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
                            Stress {Math.round(sim.enrolledStress ?? 20)}%
                          </span>
                        </div>
                        <div className="h-[10px] w-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full transition-all duration-300"
                            style={{
                              width: `${Math.max(0, Math.min(100, sim.enrolledStress ?? 20))}%`,
                              backgroundColor:
                                (sim.enrolledStress ?? 20) >= 70
                                  ? '#D93829'
                                  : (sim.enrolledStress ?? 20) >= 40
                                  ? '#E59A1E'
                                  : '#4EA336',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="px-4 py-2 bg-[#64748B] text-white text-xs font-black uppercase tracking-wider">
                Just For You
              </div>
              <div className="divide-y divide-slate-200 bg-white">
                {justForYou.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenJobsSector(item.sector)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl shrink-0">{item.emoji}</span>
                      <div className="min-w-0">
                        <div className="text-[15px] font-extrabold text-slate-900">{item.title}</div>
                        <div className="text-xs font-semibold text-amber-600">{item.subtitle}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>

              <div className="px-4 py-2 bg-[#64748B] text-white text-xs font-black uppercase tracking-wider">
                All
              </div>
              <div className="divide-y divide-slate-200 bg-white">
                {allSection.map((item) => {
                  const isLocked = Boolean((item as { locked?: boolean }).locked);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onTap}
                      className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left ${
                        isLocked ? 'bg-slate-50 opacity-70 hover:bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`text-2xl shrink-0 ${isLocked ? 'grayscale opacity-60' : ''}`}>
                          {item.emoji}
                        </span>
                        <div className="min-w-0">
                          <div className={`text-[15px] font-extrabold ${isLocked ? 'text-slate-500' : 'text-slate-900'}`}>
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-500">{item.subtitle}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="divide-y divide-slate-200 bg-white">
              {sim.pendingFreelanceGig && (
                <div className="px-4 py-3 bg-emerald-50 border-b border-emerald-200 text-xs font-bold text-emerald-800">
                  📣 Active Ad: {sim.pendingFreelanceGig.title} at{' '}
                  {formatRand(sim.pendingFreelanceGig.hourlyRate)}/hour — press + Age to get hired!
                </div>
              )}
              {FREELANCE_GIGS_LIST.map((gig) => (
                <button
                  key={gig.id}
                  type="button"
                  onClick={() => {
                    setSelectedGig(gig);
                    setRateValue(gig.defaultRate);
                  }}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl shrink-0">{gig.emoji}</span>
                    <div className="min-w-0">
                      <div className="text-[15px] font-extrabold text-slate-900">{gig.title}</div>
                      <div className="text-xs font-bold text-emerald-600">
                        {formatRand(gig.defaultRate)}/hr
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Freelance Rate Picker + "Post ad" Pop-up */}
      {selectedGig && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedGig(null)}
          className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[330px] rounded-2xl bg-white text-[#111827] p-5 shadow-2xl space-y-4 text-center"
          >
            <div className="text-4xl">{selectedGig.emoji}</div>
            <h3 className="text-lg font-black">{selectedGig.title}</h3>
            <div className="space-y-2 text-left bg-slate-100 rounded-xl p-3">
              <div className="flex justify-between text-xs font-extrabold">
                <span>Pick your rate:</span>
                <span className="text-emerald-600">{formatRand(rateValue)}/hour</span>
              </div>
              <input
                type="range"
                min={selectedGig.minRate}
                max={selectedGig.maxRate}
                value={rateValue}
                onChange={(e) => setRateValue(Number(e.target.value))}
                className="w-full accent-[#0A1931]"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                const res = onPostFreelanceAd(selectedGig, rateValue);
                setSelectedGig(null);
                setFeedbackMsg(res.msg);
              }}
              className="w-full min-h-[44px] rounded-xl bg-[#0A1931] hover:bg-[#0F2340] text-white text-sm font-black"
            >
              Post ad
            </button>
            <button
              type="button"
              onClick={() => setSelectedGig(null)}
              aria-label="Close"
              className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {feedbackMsg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setFeedbackMsg(null)}
          className="fixed inset-0 z-[75] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[320px] rounded-2xl bg-white text-[#111827] p-5 shadow-2xl space-y-3 text-center"
          >
            <div className="text-3xl">💼</div>
            <p className="text-xs font-bold text-slate-700 leading-relaxed">{feedbackMsg}</p>
            <button
              type="button"
              onClick={() => setFeedbackMsg(null)}
              className="w-full min-h-[42px] rounded-xl bg-[#0A1931] text-white text-xs font-black"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
