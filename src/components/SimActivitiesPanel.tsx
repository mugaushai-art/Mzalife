import React from 'react';
import {
  ActivityCategoryId,
  formatRand,
  getCareerAvatarEmoji,
  getCareerOfficeMeta,
  getFieldProgress,
  getLivingPlace,
  getSchoolGradesInfo,
  getWeaponById,
  isFieldQualified,
  OfficeKind,
  QUALIFICATION_FIELDS,
  QualificationFieldId,
  resolveCareerWorldId,
  SA_ACHIEVEMENTS,
  SA_ACTIVITIES,
  SimActivityDef,
  SimState,
  STORY_ACTIVITIES,
} from '../game/mylife';
import type { SocietyCategoryId } from '../game/livingSocietyTypes';
import { getVisibleActivityOffices } from '../game/personalityAndOffices';
import type { RealWorldHubKind } from './RealWorldHubModals';

interface SimActivitiesPanelProps {
  sim: SimState;
  isBlack: boolean;
  onRunActivity: (activity: SimActivityDef) => void;
  onTriggerStoryActivity: (category: ActivityCategoryId) => void;
  onOpenFight: () => void;
  onOpenWeaponsShop: () => void;
  onOpenGangs: () => void;
  onOpenDrugs: () => void;
  onTriggerDatingDrama: () => void;
  onOpenPrison: () => void;
  onOpenCourses: () => void;
  onOpenRobbery: () => void;
  onOpenRacing: () => void;
  onOpenCinema: () => void;
  onOpenHotels: () => void;
  onOpenCasino: () => void;
  onOpenFootball: () => void;
  onOpenLiving: () => void;
  onOpenPeople: () => void;
  onOpenLocations: () => void;
  onOpenAchievements: () => void;
  onOpenLivingSociety: (category?: SocietyCategoryId | 'RECOMMENDED') => void;
  onOpenFarming?: () => void;
  onOpenRealWorldHub?: (kind: RealWorldHubKind) => void;
  onOpenOffice?: (office: OfficeKind | 'career') => void;
  onOpenMovieStories?: () => void;
  onOpenStreetActions?: () => void;
  onOpenTuckShop?: () => void;
  onStartRehab?: () => void;
  onAttendNA?: () => void;
  onLockedActivity?: (title: string, unlockAge: number) => void;
  onOpenStudyField?: (field: QualificationFieldId) => void;
  onPracticeMagic?: () => void;
  onOpenEyeExam?: () => void;
}

export const SimActivitiesPanel: React.FC<SimActivitiesPanelProps> = ({
  sim,
  isBlack,
  onRunActivity,
  onTriggerStoryActivity,
  onOpenFight,
  onOpenWeaponsShop,
  onOpenGangs,
  onOpenDrugs,
  onTriggerDatingDrama,
  onOpenPrison,
  onOpenCourses,
  onOpenRobbery,
  onOpenRacing,
  onOpenCinema,
  onOpenHotels,
  onOpenCasino,
  onOpenFootball,
  onOpenLiving,
  onOpenPeople,
  onOpenLocations,
  onOpenAchievements,
  onOpenLivingSociety,
  onOpenFarming,
  onOpenRealWorldHub,
  onOpenOffice,
  onOpenMovieStories,
  onOpenStreetActions,
  onOpenTuckShop,
  onStartRehab,
  onAttendNA,
  onLockedActivity,
  onOpenStudyField,
  onPracticeMagic,
  onOpenEyeExam,
}) => {
  const [surrenderConfirmOpen, setSurrenderConfirmOpen] = React.useState(false);

  const smokingPct = sim.smokingAddiction ?? 0;
  const alcoholPct = sim.alcoholAddiction ?? 0;
  const drugPct = sim.drugAddiction ?? 0;
  const gamblingPct = sim.gamblingAddiction ?? 0;
  const equippedWeapon = getWeaponById(sim.equippedWeapon);
  const gradeInfo = getSchoolGradesInfo(sim);

  const streetButtons: {
    id: string;
    emoji: string;
    title: string;
    subtitle: string;
    btnLabel: string;
    minAge: number;
    premium?: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'fight_someone',
      emoji: '👊',
      title: 'Fight Someone',
      subtitle: 'Turn-based street battle (+Street Cred, +Loot or Hospital)',
      btnLabel: 'Fight',
      minAge: 8,
      onClick: onOpenFight,
    },
    {
      id: 'weapons_shop',
      emoji: '🔪',
      title: 'Weapons Shop',
      subtitle: `Equipped: ${equippedWeapon.emoji} ${equippedWeapon.name} (Knuckle Duster, Bat, Knife, Panga, Gun)`,
      btnLabel: 'Shop',
      minAge: 13,
      onClick: onOpenWeaponsShop,
    },
    {
      id: 'gangs',
      emoji: '😈',
      title: 'Gangs',
      subtitle: sim.gang
        ? `Active: ${sim.gang.name} (${sim.gang.territoryPct}% turf)`
        : 'Join Soweto Kings, Sandton Boys, Location Boys, Cape Flats Numbers',
      btnLabel: 'Open',
      minAge: 13,
      onClick: onOpenGangs,
    },
    {
      id: 'drugs',
      emoji: '💊',
      title: 'Drugs',
      subtitle: 'Buy (goes to Home Stash), Sell + 16 Street Interactions',
      btnLabel: 'Open',
      minAge: 13,
      onClick: onOpenDrugs,
    },
    ...(onOpenTuckShop
      ? [
          {
            id: 'tuck_shop_street',
            emoji: '🏪',
            title: 'Tuck Shop / Spaza - Down The Road',
            subtitle: 'Food, Drinks, Airtime, Rolling Papers (Rizla), Lighter, Cigarettes, Grinder & Pipe',
            btnLabel: 'Shop',
            minAge: 6,
            onClick: onOpenTuckShop,
          },
        ]
      : []),
    {
      id: 'robbery',
      emoji: '🥷',
      title: 'Robbery & Heists',
      subtitle: 'Rob Stranger, Spaza Shop or Taxi Driver (50% SAPS risk)',
      btnLabel: 'Crime',
      minAge: 14,
      onClick: onOpenRobbery,
    },
    {
      id: 'dating_drama',
      emoji: '💔',
      title: 'Dating Drama',
      subtitle: 'Phone checks, ex DMs, love triangles, lobola talk & club drama',
      btnLabel: 'Play',
      minAge: 13,
      onClick: onTriggerDatingDrama,
    },
    ...(onOpenRealWorldHub
      ? [
          {
            id: 'crime_syndicates',
            emoji: '🕶️',
            title: 'Organised Crime Syndicates (5)',
            subtitle: sim.crimeSyndicateState?.joinedSyndicateId
              ? `Active Crew · Rank ${sim.crimeSyndicateState.syndicateRank} · Hawks Heat ${sim.crimeSyndicateState.hawksHeatPct}%`
              : 'High-stakes heists, smuggling & cyber rings (Hawks heat risk)',
            btnLabel: 'Syndicate',
            minAge: 18,
            premium: true,
            onClick: () => onOpenRealWorldHub('syndicates'),
          },
        ]
      : []),
  ];

  const lifestyleHubButtons: {
    id: string;
    emoji: string;
    title: string;
    subtitle: string;
    btnLabel: string;
    minAge: number;
    premium?: boolean;
    onClick: () => void;
  }[] = [
    ...(onOpenStreetActions
      ? [
          {
            id: 'street_life_actions',
            emoji: '🌍',
            title: 'Street & District Actions (23 Actions)',
            subtitle: 'Give to homeless, study, fix cars, play soccer, church, sangoma, taxi, songs...',
            btnLabel: 'Do Action',
            minAge: 6,
            onClick: onOpenStreetActions,
          },
        ]
      : []),
    ...(onOpenMovieStories
      ? [
          {
            id: 'storylines_200_engine',
            emoji: '🎬',
            title: sim.activeStorylines?.MAIN
              ? `Storyline #${sim.activeStorylines.MAIN.number} ${sim.activeStorylines.MAIN.name} (Act ${sim.activeStorylines.MAIN.act}/4)`
              : `200 Storylines (${(sim.completedStorylines ?? []).length}/200 Done)`,
            subtitle: sim.pendingStorylineTrigger
              ? '✨ YOUR LIFE HAS CHANGED! New storyline waiting — tap to Watch!'
              : 'Crime, Fame, Politics, Faith, Sport, Family & Wealth · 3 Concurrent Slots',
            btnLabel: sim.activeStorylines?.MAIN || sim.activeStorylines?.FAMILY || sim.activeStorylines?.SIDE ? 'Story' : 'Watch',
            minAge: 8,
            premium: true,
            onClick: onOpenMovieStories,
          },
        ]
      : []),
    {
      id: 'people_family',
      emoji: '👨‍👩‍👧‍👦',
      title: 'People & Family',
      subtitle: 'Mom, Dad, Siblings, Cousins, Uncles, Friends, Rivals, Partner & Kids',
      btnLabel: 'People',
      minAge: 0,
      onClick: onOpenPeople,
    },
    {
      id: 'explore_locations',
      emoji: '📍',
      title: 'Explore Places (158+ Events)',
      subtitle: 'Stadium, Mall, KFC, Street, Cinema, Work, Home & Around Town',
      btnLabel: 'Go Out',
      minAge: 5,
      onClick: onOpenLocations,
    },
    {
      id: 'achievements',
      emoji: '🏆',
      title: `Achievements (${(sim.unlockedAchievements ?? []).length}/${SA_ACHIEVEMENTS.length})`,
      subtitle: 'Track Job, Crime & Life trophies unlocked across Mzansi',
      btnLabel: 'View',
      minAge: 0,
      onClick: onOpenAchievements,
    },
    {
      id: 'living_housing',
      emoji: '🏠',
      title: 'Living & Housing',
      subtitle:
        sim.age < 18
          ? 'Living with Parents - Free (Age 0–18 · Options unlock at 18)'
          : `Current: ${getLivingPlace(sim.livingPlaceId).name} (${
              getLivingPlace(sim.livingPlaceId).monthlyRent === 0
                ? 'R0/mo'
                : `${formatRand(getLivingPlace(sim.livingPlaceId).monthlyRent)}/mo`
            })`,
      btnLabel: 'Housing',
      minAge: 0,
      onClick: onOpenLiving,
    },
    {
      id: 'courses',
      emoji: '🎓',
      title: 'Courses & Qualifications',
      subtitle: sim.activeCourse
        ? `Studying: ${sim.activeCourse.name} (${sim.activeCourse.monthsCompleted}/${sim.activeCourse.durationMonths}mo)`
        : `${(sim.completedCourses ?? []).length} completed · Unlock high-paying SA careers`,
      btnLabel: 'Study',
      minAge: 16,
      onClick: onOpenCourses,
    },
    {
      id: 'cinema',
      emoji: '🎬',
      title: 'Cinema',
      subtitle: 'Watch Avengers, Gangster Paradise, Horror, Comedy (R100) or Sneak In',
      btnLabel: 'Watch',
      minAge: 6,
      onClick: onOpenCinema,
    },
    {
      id: 'hotels',
      emoji: '🏨',
      title: 'Hotels & Lodges',
      subtitle: 'Cheap Lodge R150, City Hotel R500, 5-Star Sandton R3,000 (+Happy, +Love)',
      btnLabel: 'Book',
      minAge: 16,
      onClick: onOpenHotels,
    },
    {
      id: 'casino',
      emoji: '🎰',
      title: 'Casino & Sportsbook',
      subtitle: 'Slots, Blackjack, Poker vs 3 AI, Roulette & Football Betting',
      btnLabel: 'Play',
      minAge: 18,
      premium: true,
      onClick: onOpenCasino,
    },
    {
      id: 'football',
      emoji: '⚽',
      title: 'Football (PSL & Pitch)',
      subtitle: `Play match (+Health, +Smarts, Scout chance) or Watch Stadium/Shebeen · Skill ${sim.footballSkill ?? 0}%`,
      btnLabel: 'Play',
      minAge: 6,
      onClick: onOpenFootball,
    },
    {
      id: 'speed_racing',
      emoji: '🏎️',
      title: 'Speed Racing',
      subtitle: 'Kyalami Track Day, E30 Spin Showcase, Midnight Sprint & GT Series',
      btnLabel: 'Race',
      minAge: 17,
      onClick: onOpenRacing,
    },
    ...(onOpenRealWorldHub
      ? [
          {
            id: 'music_studio',
            emoji: '🎶',
            title: 'Music Studio & Tours',
            subtitle: 'Record Singles/Albums, perform live gigs & earn streaming royalties',
            btnLabel: 'Studio',
            minAge: 13,
            onClick: () => onOpenRealWorldHub('music'),
          },
          {
            id: 'world_travel',
            emoji: '✈️',
            title: 'World Travel & Home Affairs',
            subtitle: 'Smart ID, SA Passport, Embassy Visas & 165+ International Destinations',
            btnLabel: 'Travel',
            minAge: 0,
            onClick: () => onOpenRealWorldHub('travel'),
          },
          {
            id: 'minigames_arcade',
            emoji: '🎮',
            title: 'Interactive Arcade (40 Mini-Games)',
            subtitle: 'Maths, K53, Sports, Coding, Debate & Adult Virtual Odds (18+)',
            btnLabel: 'Play',
            minAge: 6,
            onClick: () => onOpenRealWorldHub('minigames'),
          },
          {
            id: 'business_tenders',
            emoji: '🏢',
            title: 'Start Business & SA Tenders',
            subtitle: '50 Ventures, CIPC/CSD compliance, Investors & 14-stage Gov Tenders',
            btnLabel: 'Ventures',
            minAge: 18,
            premium: true,
            onClick: () => onOpenRealWorldHub('business'),
          },
          {
            id: 'financial_ledger',
            emoji: '📒',
            title: 'Financial Ledger & Cashflow',
            subtitle: 'Inspect every Salary, Tax, Royalty, Tender & Travel transaction',
            btnLabel: 'Ledger',
            minAge: 0,
            onClick: () => onOpenRealWorldHub('ledger'),
          },
        ]
      : []),
  ];

  // Keep unused props typed cleanly without altering the external interface
  void isBlack;

  const renderSectionHeader = (label: string) => (
    <div className="bg-[#F3F4F6] min-h-[32px] px-4 py-2 text-[12px] leading-[16px] font-bold text-[#6B7280] uppercase tracking-[0.5px] whitespace-normal break-words border-b border-[#E5E7EB]">
      {label}
    </div>
  );

  const renderRow = (opts: {
    key: string;
    emoji: string;
    title: string;
    subtitle?: string;
    disabled?: boolean;
    locked?: boolean;
    premium?: boolean;
    onClick: () => void;
  }) => {
    const isLocked = Boolean(opts.locked);
    const isDisabled = Boolean(opts.disabled) && !isLocked;
    return (
      <button
        key={opts.key}
        type="button"
        disabled={isDisabled}
        onClick={opts.onClick}
        className={`w-full min-h-[64px] h-auto px-4 py-3 border-b border-[#E5E7EB] flex items-center gap-3 text-left transition-colors ${
          isLocked
            ? 'bg-[#F9FAFB] opacity-80 active:bg-[#F3F4F6]'
            : isDisabled
            ? 'bg-[#FFFFFF] opacity-55 cursor-not-allowed'
            : 'bg-[#FFFFFF] active:bg-[#EFF6FF]'
        }`}
      >
        <span
          aria-hidden="true"
          className={`w-[40px] h-[40px] rounded-[12px] bg-[#F3F4F6] shrink-0 flex items-center justify-center text-[22px] leading-none ${
            isLocked ? 'grayscale opacity-60' : ''
          }`}
        >
          {opts.emoji}
        </span>
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div
            className={`text-[15px] leading-[1.35] font-semibold whitespace-normal break-words ${
              isLocked ? 'text-[#9CA3AF]' : 'text-[#111827]'
            }`}
          >
            {opts.title}
          </div>
          {opts.subtitle ? (
            <div className="text-[13px] leading-[1.4] text-[#6B7280] whitespace-normal break-words mt-0.5">
              {opts.subtitle}
            </div>
          ) : null}
        </div>
        {isLocked ? (
          <span aria-hidden="true" className="text-[15px] shrink-0 text-[#9CA3AF]">
            🔒
          </span>
        ) : opts.premium ? (
          <span
            aria-hidden="true"
            className="text-[18px] leading-none font-bold shrink-0 text-[#9CA3AF] tracking-tight"
          >
            ⋯
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="text-[18px] leading-none font-normal shrink-0 text-[#9CA3AF]"
          >
            &gt;
          </span>
        )}
      </button>
    );
  };

  const splitQuickEmoji = (rawName: string): { emoji: string; label: string } => {
    const trimmed = rawName.trim();
    const parts = trimmed.split(/\s+/);
    const first = parts[0] ?? '';
    if (parts.length > 1 && /[^\w\s()\-.,/&]/.test(first)) {
      return { emoji: first, label: parts.slice(1).join(' ') };
    }
    return { emoji: '⚡', label: trimmed };
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFFFF] text-[#111827] overflow-hidden">
      <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain bg-[#FFFFFF] pb-6 [-webkit-overflow-scrolling:touch]">
        {sim.prison?.inPrison &&
          renderRow({
            key: 'prison_cell_active',
            emoji: '🔒',
            title: `Currently in ${sim.prison.facilityName ?? 'Kgosi Mampuru'} Prison`,
            subtitle: `Served ${sim.prison.monthsServed} months · Commissary R${sim.prison.commissaryMoney ?? 100}`,
            onClick: onOpenPrison,
          })}

        {/* LIVING SOCIETY v0.9 CONTEXTUAL HUB */}
        {renderSectionHeader('Living Society')}
        {renderRow({
          key: 'living_society_hub',
          emoji: '🌍',
          title: 'Living Society (1,640 Actions)',
          subtitle: 'Contextual life actions, NPC memory, stokvels, civic services, pets & careers',
          disabled: !sim.alive,
          premium: true,
          onClick: () => onOpenLivingSociety('RECOMMENDED'),
        })}
        {(
          [
            { emoji: '✨', label: 'For You', cat: 'RECOMMENDED' },
            { emoji: '🏦', label: 'Banking', cat: 'BANKING' },
            { emoji: '🏛️', label: 'Civic', cat: 'CIVIC_SERVICES' },
            { emoji: '🩺', label: 'Health', cat: 'PHYSICAL_HEALTH' },
            { emoji: '🐾', label: 'Pets', cat: 'PETS' },
            { emoji: '🌾', label: 'Farming', cat: 'AGRICULTURE' },
            { emoji: '🗺️', label: 'Travel', cat: 'TRAVEL' },
            { emoji: '🗣️', label: 'NPC Society', cat: 'NPC_SOCIETY' },
          ] as { emoji: string; label: string; cat: SocietyCategoryId | 'RECOMMENDED' }[]
        ).map((shortcut) =>
          renderRow({
            key: `society_sc_${shortcut.cat}`,
            emoji: shortcut.emoji,
            title: shortcut.label,
            disabled: !sim.alive,
            onClick: () =>
              shortcut.cat === 'AGRICULTURE' && onOpenFarming
                ? onOpenFarming()
                : onOpenLivingSociety(shortcut.cat),
          })
        )}

        {/* ADDICTION RECOVERY: REHAB & NA SUPPORT GROUP */}
        {(onStartRehab || onAttendNA) && (
          <>
            {renderSectionHeader('Addiction Recovery & Support')}
            {onStartRehab &&
              renderRow({
                key: 'go_to_rehab',
                emoji: '🏥',
                title: 'Go To Rehab — R20,000 — 3 months',
                subtitle: 'All addictions -60%, Willpower +20, Health +20.',
                disabled: !sim.alive,
                onClick: onStartRehab,
              })}
            {onAttendNA &&
              renderRow({
                key: 'attend_na',
                emoji: '🤝',
                title: 'Attend NA Meeting — Free — 1 hour',
                subtitle: 'Support group session · Addictions -5%, Willpower +5%',
                disabled: !sim.alive,
                onClick: onAttendNA,
              })}
          </>
        )}

        {/* 5 INTERACTIVE OFFICES AROUND TOWN (AGE & LIFE-STAGE GATED) */}
        {onOpenOffice &&
          (() => {
            const visibleOffices = getVisibleActivityOffices(sim);
            const showCareerOffice = Boolean(resolveCareerWorldId(sim));
            if (!showCareerOffice && visibleOffices.length === 0) return null;
            return (
              <>
                {renderSectionHeader('Visit an Office')}
                {showCareerOffice &&
                  (() => {
                    const cMeta = getCareerOfficeMeta(sim);
                    const cEmoji = getCareerAvatarEmoji(
                      cMeta.worldId,
                      Boolean(sim.prison?.inPrison)
                    );
                    return renderRow({
                      key: 'career_office_dynamic',
                      emoji: cEmoji || '🏢',
                      title: cMeta.doorLabel,
                      subtitle: `${cMeta.npcName} · ${cMeta.roleTitle}`,
                      disabled: !sim.alive,
                      onClick: () => onOpenOffice('career'),
                    });
                  })()}
                {visibleOffices.map((off) =>
                  renderRow({
                    key: off.key,
                    emoji: off.emoji,
                    title: off.title,
                    subtitle: off.sub,
                    disabled: !sim.alive,
                    onClick: () => onOpenOffice(off.id),
                  })
                )}
              </>
            );
          })()}

        {/* COURSES, CINEMA, HOTELS, CASINO, FOOTBALL, RACING */}
        {renderSectionHeader('Courses, Entertainment, Casino & Football')}
        {lifestyleHubButtons.map((item) => {
          const lockedByAge = sim.age < item.minAge;
          const disabled = !sim.alive || Boolean(sim.prison?.inPrison);
          return renderRow({
            key: item.id,
            emoji: item.emoji,
            title: item.title,
            subtitle: lockedByAge ? `🔒 Locked - Age ${item.minAge}` : item.subtitle,
            disabled,
            locked: lockedByAge,
            premium: item.premium,
            onClick: () => {
              if (lockedByAge && onLockedActivity) {
                onLockedActivity(item.title, item.minAge);
                return;
              }
              if (!lockedByAge) item.onClick();
            },
          });
        })}

        {/* STUDY TO QUALIFY — INLINE UNDER EXISTING COURSES SECTION */}
        {onOpenStudyField && (
          <>
            {renderSectionHeader('Study to Qualify')}
            {(
              [
                'Learners',
                'Finance',
                'Business',
                'Electrician',
                'Plumbing',
                'IT',
                'Culinary',
                'Mechanic',
                'Medicine',
                'Nursing',
                'Teaching',
                'Law',
                'Engineering',
                'Accounting',
                'Policing',
                'Executive',
              ] as QualificationFieldId[]
            ).map((fid) => {
              const fdef = QUALIFICATION_FIELDS[fid];
              const ageLocked = sim.age < fdef.unlockAge;
              const qualified = isFieldQualified(sim, fid);
              const pct = getFieldProgress(sim, fid);
              const sub = ageLocked
                ? `🔒 Locked - Age ${fdef.unlockAge}`
                : qualified
                ? `✅ Qualified — ${fdef.exampleRole}`
                : pct >= 100
                ? `🎓 Ready for Final Exam (${fdef.shortLabel})`
                : `📚 Study to Qualify - ${fdef.shortLabel} ${pct}%`;
              return renderRow({
                key: `study_field_${fid}`,
                emoji: qualified ? '✅' : ageLocked ? '🔒' : '📚',
                title: fdef.label,
                subtitle: sub,
                locked: ageLocked,
                disabled: !sim.alive || Boolean(sim.prison?.inPrison),
                onClick: () => {
                  if (ageLocked && onLockedActivity) {
                    onLockedActivity(fdef.label, fdef.unlockAge);
                    return;
                  }
                  onOpenStudyField(fid);
                },
              });
            })}
            {onOpenEyeExam &&
              renderRow({
                key: 'act_eye_exam',
                emoji: '👓',
                title: 'Optometrist / Eye Exam',
                subtitle: sim.wearsGlasses
                  ? 'Wearing glasses · Check your vision'
                  : 'Test your eyesight (5-second mini-game)',
                locked: sim.age < 6,
                disabled: !sim.alive || Boolean(sim.prison?.inPrison),
                onClick: () => {
                  if (sim.age < 6 && onLockedActivity) {
                    onLockedActivity('Optometrist / Eye Exam', 6);
                    return;
                  }
                  onOpenEyeExam();
                },
              })}
            {onPracticeMagic &&
              renderRow({
                key: 'act_magic_lessons',
                emoji: sim.magicLessonsUnlocked ? '🪄' : '🔒',
                title: 'Magic Lessons (Mind & Body)',
                subtitle: sim.magicLessonsUnlocked
                  ? `Magic Skill: ${sim.magicSkill ?? 0}% · Practice once per year`
                  : 'Locked — watch for a strange wooden sign in the woods',
                locked: !sim.magicLessonsUnlocked,
                disabled: !sim.alive || Boolean(sim.prison?.inPrison),
                onClick: () => onPracticeMagic(),
              })}
          </>
        )}

        {/* FIGHTING, WEAPONS, GANGS, DRUGS, ROBBERY, DATING DRAMA */}
        {renderSectionHeader('Fighting, Gangs, Weapons, Crime & Street Life')}
        {streetButtons.map((item) => {
          const lockedByAge = sim.age < item.minAge;
          const disabled = !sim.alive || Boolean(sim.prison?.inPrison);
          return renderRow({
            key: item.id,
            emoji: item.emoji,
            title: item.title,
            subtitle: lockedByAge ? `🔒 Locked - Age ${item.minAge}` : item.subtitle,
            disabled,
            locked: lockedByAge,
            premium: item.premium,
            onClick: () => {
              if (lockedByAge && onLockedActivity) {
                onLockedActivity(item.title, item.minAge);
                return;
              }
              if (!lockedByAge) item.onClick();
            },
          });
        })}

        {/* ADDICTION & SCHOOL GRADES (plain rows, no progress bars) */}
        {(smokingPct > 0 ||
          alcoholPct > 0 ||
          drugPct > 0 ||
          gamblingPct > 0 ||
          (sim.age >= 6 && sim.age <= 18) ||
          gradeInfo.droppedOut ||
          sim.hasBursary) && (
          <>
            {renderSectionHeader('Status')}
            {(smokingPct > 0 || alcoholPct > 0 || drugPct > 0 || gamblingPct > 0) && (
              <div className="w-full min-h-[64px] h-auto px-4 py-3 border-b border-[#E5E7EB] bg-[#FFFFFF] flex items-center gap-3">
                <span aria-hidden="true" className="w-[40px] h-[40px] rounded-[12px] bg-[#F3F4F6] shrink-0 flex items-center justify-center text-[22px] leading-none">
                  🚬
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] leading-[1.35] font-semibold text-[#111827] whitespace-normal break-words">
                    Addictions
                  </div>
                  <div className="text-[13px] leading-[1.4] text-[#6B7280] whitespace-normal break-words mt-0.5">
                    {[
                      `Smoking ${smokingPct}%`,
                      alcoholPct > 0 ? `Drinking ${alcoholPct}%` : null,
                      drugPct > 0 ? `Drugs ${drugPct}%` : null,
                      gamblingPct > 0 ? `Gambling ${gamblingPct}%` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
              </div>
            )}
            {((sim.age >= 6 && sim.age <= 18) || gradeInfo.droppedOut || sim.hasBursary) && (
              <div className="w-full min-h-[64px] h-auto px-4 py-3 border-b border-[#E5E7EB] bg-[#FFFFFF] flex items-center gap-3">
                <span aria-hidden="true" className="w-[40px] h-[40px] rounded-[12px] bg-[#F3F4F6] shrink-0 flex items-center justify-center text-[22px] leading-none">
                  📚
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] leading-[1.35] font-semibold text-[#111827] whitespace-normal break-words">
                    School Grades: {gradeInfo.label}
                  </div>
                  {sim.hasBursary ? (
                    <div className="text-[13px] leading-[1.4] text-[#6B7280] whitespace-normal break-words mt-0.5">
                      🎓 Bursary Scholarship Active (+R15,000 at Matric!)
                    </div>
                  ) : gradeInfo.riskOfDropOut ? (
                    <div className="text-[13px] leading-[1.4] text-[#6B7280] whitespace-normal break-words mt-0.5">
                      ⚠️ At risk of dropping out
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </>
        )}

        {/* 6 INTERACTIVE STORYLINE ACTIVITIES (50 STORIES EACH) */}
        {renderSectionHeader('SA Lifestyle Activities (50 Stories Each)')}
        {STORY_ACTIVITIES.map((storyAct) => {
          const lockedByAge = sim.age < storyAct.minAge;
          const disabled = !sim.alive;
          return renderRow({
            key: storyAct.id,
            emoji: storyAct.emoji,
            title: storyAct.name,
            subtitle: lockedByAge ? `🔒 Locked - Age ${storyAct.minAge}` : storyAct.subtitle,
            disabled,
            locked: lockedByAge,
            onClick: () => {
              if (lockedByAge && onLockedActivity) {
                onLockedActivity(storyAct.name, storyAct.minAge);
                return;
              }
              if (!lockedByAge) onTriggerStoryActivity(storyAct.id);
            },
          });
        })}

        {/* ORIGINAL QUICK ACTIONS */}
        {renderSectionHeader('Quick Actions')}
        {SA_ACTIVITIES.map((act) => {
          const lockedByAge = Boolean(act.minAge && sim.age < act.minAge);
          const disabled = !sim.alive;
          const { emoji, label } = splitQuickEmoji(act.name);
          const costTag = act.cost === 0 ? 'Free' : formatRand(act.cost);
          return renderRow({
            key: act.id,
            emoji,
            title: label,
            subtitle: lockedByAge ? `🔒 Locked - Age ${act.minAge}` : `${costTag} · ${act.subtitle}`,
            disabled,
            locked: lockedByAge,
            onClick: () => {
              if (lockedByAge && act.minAge && onLockedActivity) {
                onLockedActivity(label, act.minAge);
                return;
              }
              if (!lockedByAge) onRunActivity(act);
            },
          });
        })}
      </main>

      {/* FULL-WIDTH TEAL SURRENDER BAR */}
      <button
        type="button"
        onClick={() => setSurrenderConfirmOpen(true)}
        className="w-full h-[48px] shrink-0 bg-[#2DD4BF] active:bg-[#14B8A6] text-white font-bold text-[15px] flex items-center justify-center gap-1.5 rounded-none m-0"
      >
        <span aria-hidden="true">🏳️</span>
        <span>chaii/endlife...</span>
      </button>

      {/* UI-ONLY SURRENDER CONFIRM POPUP */}
      {surrenderConfirmOpen && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center px-4">
          <div className="w-[88%] max-w-[300px] rounded-[12px] bg-[#FFFFFF] text-[#111827] p-4 shadow-xl text-center space-y-3">
            <div className="text-[16px] font-bold text-[#111827]">chaii/endlife?</div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSurrenderConfirmOpen(false)}
                className="flex-1 h-[40px] rounded-[8px] bg-[#EF4444] active:bg-[#DC2626] text-white text-[14px] font-bold"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setSurrenderConfirmOpen(false)}
                className="flex-1 h-[40px] rounded-[8px] bg-[#E5E7EB] active:bg-[#D1D5DB] text-[#111827] text-[14px] font-bold"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

