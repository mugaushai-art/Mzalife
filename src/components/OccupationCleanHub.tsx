import React from 'react';
import { ChevronLeft, ChevronRight, Lock, MoreHorizontal } from 'lucide-react';
import { formatRand } from '../game/mylife';
import type { JobSectorId } from '../game/coursesAndJobs';

export type OccupationSubView = 'HUB' | 'CATEGORIES' | 'CATEGORY_JOBS' | 'WORK_ACTIVITIES';

export interface OccupationCategoryItem {
  id: 'ALL' | JobSectorId;
  emoji: string;
  title: string;
  subtitle: string;
  count: number;
  danger?: boolean;
}

interface OccupationListHubProps {
  employedTitle: string | null;
  stressPct: number;
  hasComputerOwned: boolean;
  hasPhoneOwned: boolean;
  cheapestComputerPrice: number;
  cheapestPhonePrice: number;
  needsDiploma: boolean;
  careerHistoryCount: number;
  disabled?: boolean;
  onOpenWorkActivities: () => void;
  onOpenCategories: () => void;
  onSelectCategory: (sector: 'ALL' | JobSectorId) => void;
  onOpenComputer: () => void;
  onBuyComputer: () => void;
  onOpenPhoneJobs: () => void;
  onBuyPhone: () => void;
  onOpenEducation: () => void;
  onOpenFreelance: () => void;
  onOpenCareerHistory: () => void;
}

const SectionBar: React.FC<{ title: string }> = ({ title }) => (
  <div className="w-full px-4 py-1.5 bg-[#64748B] text-white text-[12px] font-black uppercase tracking-wider text-center">
    {title}
  </div>
);

export const OccupationFourCardHub: React.FC<OccupationListHubProps> = ({
  employedTitle,
  stressPct,
  hasComputerOwned,
  hasPhoneOwned,
  cheapestComputerPrice,
  cheapestPhonePrice,
  needsDiploma,
  careerHistoryCount,
  disabled = false,
  onOpenWorkActivities,
  onOpenCategories,
  onSelectCategory,
  onOpenComputer,
  onBuyComputer,
  onOpenPhoneJobs,
  onBuyPhone,
  onOpenEducation,
  onOpenFreelance,
  onOpenCareerHistory,
}) => {
  const clampedStress = Math.max(0, Math.min(100, Math.round(stressPct)));
  const stressColor =
    clampedStress >= 70 ? '#D93829' : clampedStress >= 40 ? '#E59A1E' : '#4EA336';

  const allRows: Array<{
    id: string;
    emoji: string;
    title: string;
    subtitle: string;
    danger?: boolean;
    onClick: () => void;
  }> = [
    {
      id: 'education',
      emoji: '🎓',
      title: 'Education',
      subtitle: needsDiploma
        ? 'Get your Golden Diploma'
        : 'University, degrees & short courses',
      onClick: onOpenEducation,
    },
    {
      id: 'freelance',
      emoji: '🔨',
      title: 'Freelance Gigs',
      subtitle: 'Earn hourly cash on side hustles',
      onClick: onOpenFreelance,
    },
    {
      id: 'jobs',
      emoji: '💼',
      title: 'Jobs',
      subtitle: 'Browse all SA full-time & part-time careers',
      onClick: () => onSelectCategory('ALL'),
    },
    {
      id: 'sports',
      emoji: '⚽',
      title: 'Sports / SAFA',
      subtitle: 'Football Referee, Soccer Star & sport roles',
      onClick: () => onSelectCategory('Sport'),
    },
    {
      id: 'music',
      emoji: '🎤',
      title: 'Music',
      subtitle: 'Music Hobby, Record Deals & artist roles',
      onClick: () => onSelectCategory('Music'),
    },
    {
      id: 'special',
      emoji: '🌟',
      title: 'Special Careers',
      subtitle: 'Entertainment, acting & fame paths',
      onClick: () => onSelectCategory('Entertainment'),
    },
    {
      id: 'community',
      emoji: '⛪',
      title: 'Community & Ministry',
      subtitle: 'Ministry / Pastor Path & service roles',
      onClick: () => onSelectCategory('Community'),
    },
    {
      id: 'politics',
      emoji: '🏛️',
      title: 'Politics',
      subtitle: 'Civic leadership & public office',
      onClick: () => onSelectCategory('Politics'),
    },
    {
      id: 'criminal',
      emoji: '🕶️',
      title: 'Criminal Sector',
      subtitle: 'High risk underworld & Street Syndicate',
      danger: true,
      onClick: () => onSelectCategory('Criminal'),
    },
    {
      id: 'history',
      emoji: '🗂️',
      title: 'Career History',
      subtitle: `View past roles & peak salaries (${careerHistoryCount})`,
      onClick: onOpenCareerHistory,
    },
  ];

  return (
    <div
      className="bg-white text-[#111827] border-t border-b border-[#E2E8F0] -mx-2"
      aria-label="Occupation List"
    >
      {/* SECTION 1: YOU */}
      <SectionBar title="You" />
      <div className="divide-y divide-[#E2E8F0] bg-white">
        <button
          type="button"
          disabled={disabled}
          onClick={onOpenWorkActivities}
          className="w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 active:bg-slate-100 text-left transition-colors disabled:opacity-50"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
              💼
            </span>
            <div className="min-w-0">
              <div className="text-[15px] font-extrabold text-[#0B5FA5] leading-snug truncate">
                Current Job / Work Activities
              </div>
              <div className="text-[12.5px] text-[#64748B] leading-snug truncate">
                {employedTitle ? `${employedTitle} · View your job` : 'No job yet'}
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
        </button>

        <div className="w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-3.5 flex-1 min-w-0">
            <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
              📅
            </span>
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-extrabold text-[#0B5FA5] leading-none">
                  Schedule
                </span>
                <span className="text-[11.5px] font-bold text-[#64748B] tabular-nums shrink-0">
                  Stress {clampedStress}%
                </span>
              </div>
              <div className="h-[10px] w-full rounded-sm bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${clampedStress}%`,
                    backgroundColor: stressColor,
                  }}
                />
              </div>
            </div>
          </div>
          <MoreHorizontal className="w-5 h-5 text-[#94A3B8] shrink-0" />
        </div>
      </div>

      {/* SECTION 2: JUST FOR YOU */}
      <SectionBar title="Just For You" />
      <div className="divide-y divide-[#E2E8F0] bg-white">
        {/* Occupation */}
        <button
          type="button"
          disabled={disabled}
          onClick={onOpenCategories}
          className="w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 active:bg-slate-100 text-left transition-colors disabled:opacity-50"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
              💼
            </span>
            <div className="min-w-0">
              <div className="text-[15px] font-extrabold text-[#0B5FA5] leading-snug">
                Occupation
              </div>
              <div className="text-[12.5px] text-[#64748B] leading-snug">
                Browse &amp; apply for 100+ SA careers
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
        </button>

        {/* Computer Jobs */}
        <div
          onClick={() => {
            if (disabled) return;
            if (hasComputerOwned) onOpenComputer();
            else onBuyComputer();
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (hasComputerOwned) onOpenComputer();
              else onBuyComputer();
            }
          }}
          className={`w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
            hasComputerOwned
              ? 'bg-white hover:bg-slate-50 active:bg-slate-100'
              : 'bg-[#F8FAFC] hover:bg-slate-100'
          } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        >
          <div
            className={`flex items-center gap-3.5 min-w-0 flex-1 ${
              hasComputerOwned ? '' : 'opacity-75'
            }`}
          >
            <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
              💻
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[15px] font-extrabold text-[#0B5FA5] leading-snug">
                  Computer Jobs
                </span>
                {!hasComputerOwned && (
                  <Lock className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-label="Locked" />
                )}
              </div>
              <div className="text-[12.5px] text-[#64748B] leading-snug truncate">
                {hasComputerOwned
                  ? 'Tap to search jobs'
                  : `Buy Computer First - From ${formatRand(cheapestComputerPrice)}`}
              </div>
            </div>
          </div>
          {hasComputerOwned ? (
            <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                onBuyComputer();
              }}
              className="px-3 py-1.5 rounded-lg bg-[#0B5FA5] hover:bg-[#094C86] text-white text-[11.5px] font-extrabold whitespace-nowrap shrink-0 shadow-xs"
            >
              Buy Computer
            </button>
          )}
        </div>

        {/* Phone Job Search */}
        <div
          onClick={() => {
            if (disabled) return;
            if (hasPhoneOwned) onOpenPhoneJobs();
            else onBuyPhone();
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (hasPhoneOwned) onOpenPhoneJobs();
              else onBuyPhone();
            }
          }}
          className={`w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
            hasPhoneOwned
              ? 'bg-white hover:bg-slate-50 active:bg-slate-100'
              : 'bg-[#F8FAFC] hover:bg-slate-100'
          } ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        >
          <div
            className={`flex items-center gap-3.5 min-w-0 flex-1 ${
              hasPhoneOwned ? '' : 'opacity-75'
            }`}
          >
            <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
              📱
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[15px] font-extrabold text-[#0B5FA5] leading-snug">
                  Phone Job Search
                </span>
                {!hasPhoneOwned && (
                  <Lock className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-label="Locked" />
                )}
              </div>
              <div className="text-[12.5px] text-[#64748B] leading-snug truncate">
                {hasPhoneOwned
                  ? 'Tap to search jobs'
                  : `Buy Phone First - From ${formatRand(cheapestPhonePrice)}`}
              </div>
            </div>
          </div>
          {hasPhoneOwned ? (
            <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                onBuyPhone();
              }}
              className="px-3 py-1.5 rounded-lg bg-[#0B5FA5] hover:bg-[#094C86] text-white text-[11.5px] font-extrabold whitespace-nowrap shrink-0 shadow-xs"
            >
              Buy Phone
            </button>
          )}
        </div>
      </div>

      {/* SECTION 3: ALL */}
      <SectionBar title="All" />
      <div className="divide-y divide-[#E2E8F0] bg-white">
        {allRows.map((row) => (
          <button
            key={row.id}
            type="button"
            disabled={disabled}
            onClick={row.onClick}
            className={`w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors disabled:opacity-50 ${
              row.danger
                ? 'bg-red-50/40 hover:bg-red-50'
                : 'bg-white hover:bg-slate-50 active:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
                {row.emoji}
              </span>
              <div className="min-w-0">
                <div
                  className={`text-[15px] font-extrabold leading-snug ${
                    row.danger ? 'text-[#B91C1C]' : 'text-[#0B5FA5]'
                  }`}
                >
                  {row.title}
                </div>
                <div className="text-[12.5px] text-[#64748B] leading-snug truncate">
                  {row.subtitle}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

interface OccupationCategoriesListProps {
  categories: OccupationCategoryItem[];
  careerHistoryCount: number;
  onBack: () => void;
  onSelectCategory: (id: 'ALL' | JobSectorId) => void;
  onOpenCareerHistory: () => void;
  onOpenFreelance: () => void;
}

export const OccupationCategoriesList: React.FC<OccupationCategoriesListProps> = ({
  categories,
  careerHistoryCount,
  onBack,
  onSelectCategory,
  onOpenCareerHistory,
  onOpenFreelance,
}) => {
  return (
    <div className="bg-white text-[#111827] -mx-2 pb-4">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#E2E8F0] sticky top-0 bg-white z-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#1E3A8A] text-white text-xs font-bold"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Back
        </button>
        <h3 className="text-sm font-black text-[#0A1931]">Job Categories</h3>
        <span className="w-12" aria-hidden="true" />
      </div>

      <SectionBar title="All Categories" />
      <div className="divide-y divide-[#E2E8F0] bg-white border-b border-[#E2E8F0]">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className={`w-full min-h-[64px] px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors ${
              cat.danger
                ? 'bg-red-50/40 hover:bg-red-50'
                : 'bg-white hover:bg-slate-50 active:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="text-[28px] w-9 text-center leading-none shrink-0" aria-hidden="true">
                {cat.emoji}
              </span>
              <div className="min-w-0">
                <div
                  className={`text-[15px] font-extrabold leading-snug ${
                    cat.danger ? 'text-[#B91C1C]' : 'text-[#0B5FA5]'
                  }`}
                >
                  {cat.title}
                </div>
                <div className="text-[12.5px] text-[#64748B] leading-snug break-words">
                  {cat.subtitle}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  cat.danger ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {cat.count}
              </span>
              <ChevronRight className="w-5 h-5 text-[#94A3B8]" />
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 px-3 pt-3">
        <button
          type="button"
          onClick={onOpenFreelance}
          className="rounded-xl border border-[#E2E8F0] bg-slate-50 hover:bg-slate-100 px-2 py-2.5 text-center text-[11.5px] font-bold text-[#0B5FA5]"
        >
          🔨 Freelance
        </button>
        <button
          type="button"
          onClick={onOpenCareerHistory}
          className="rounded-xl border border-[#E2E8F0] bg-slate-50 hover:bg-slate-100 px-2 py-2.5 text-center text-[11.5px] font-bold text-[#0B5FA5]"
        >
          🗂️ History ({careerHistoryCount})
        </button>
      </div>
    </div>
  );
};
