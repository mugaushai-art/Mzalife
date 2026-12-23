import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Drama,
  GraduationCap,
  Loader2,
  Menu,
  RotateCcw,
  Trophy,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { SimActivitiesPanel } from './components/SimActivitiesPanel';
import { SimAssetsPanel } from './components/SimAssetsPanel';
import { AchievementsModal, AchievementToastBanner } from './components/AchievementsModal';
import { SA_ACHIEVEMENTS } from './game/achievements';
import { AttackScreenModal } from './components/AttackScreenModal';
import { BabyNamingModal } from './components/BabyNamingModal';
import { BillsModal } from './components/BillsModal';
import { BirthClassModal } from './components/BirthClassModal';
import { CasinoModal } from './components/CasinoModal';
import { CinemaHotelModal } from './components/CinemaHotelModal';
import {
  ClassmateProfileModal,
  ClassmatesBottomSection,
  CollegeGradModal,
  CollegeLifeMenuModal,
  HighSchoolGradModal,
} from './components/CollegeLifeModals';
import { CopEncounterModal } from './components/CopEncounterModal';
import { CoursesModal } from './components/CoursesModal';
import { CourtModal } from './components/CourtModal';
import { DeathRecapModal } from './components/DeathRecapModal';
import { DrugsModal } from './components/DrugsModal';
import { EducationModal } from './components/EducationModal';
import { FightModal } from './components/FightModal';
import { FootballModal } from './components/FootballModal';
import { GangsModal } from './components/GangsModal';
import { HighSchoolSelectionModal, ReportCardModal } from './components/GrowingUpModals';
import { HomeAndTVModal } from './components/HomeAndTVModal';
import { JobTrialModal } from './components/JobTrialModal';
import {
  LifeWalkingBanner,
  OfficialBrandLogo,
  OperationLoadingOverlay,
  SplashWalkingOverlay,
} from './components/LifeWalkingBanner';
import { LivingModal } from './components/LivingModal';
import { LivingSocietyHubModal } from './components/LivingSocietyHubModal';
import { LocationExploreModal } from './components/LocationExploreModal';
import { MarketplaceModal } from './components/MarketplaceModal';
import { PackCareerHubModal } from './components/PackCareerHubModal';
import { SlangText } from './components/SlangText';
import {
  getLocalizedMemberPricing,
  loadRegionOverride,
  PlayerRegionCode,
  resolveEffectiveRegion,
  SA_MEMBER_TITLE,
  saveRegionOverride,
} from './game/adsMediation';
import {
  GameLanguageMode,
  loadLanguageMode,
  saveLanguageMode,
} from './game/saSlang';
import { UniversalSceneModal } from './components/StorylineModals';
import {
  createEmptyStorylineSlots,
  ensureStorylineSlots,
  getActiveLifestyleHeaderData,
} from './game/storylineEngine';
import { isStorylineCareerJob } from './game/storylinesTypes';
import {
  resolveUniversalSceneChoice,
  startUniversalActionScene,
  UniversalActionRequest,
} from './game/universalActionEngine';
import { createCourtCase } from './game/copsAndPrison';
import { NameEditModal } from './components/NameEditModal';
import { NewsDetailModal } from './components/NewsDetailModal';
import { NewsNotificationBanner } from './components/NewsNotificationBanner';
import { PeopleModal } from './components/PeopleModal';
import {
  PrisonActivitiesPanel,
  PrisonAssetsPanel,
  PrisonJobsPanel,
  PrisonRelationshipsPanel,
} from './components/PrisonFullScreenViews';
import { PrisonModal } from './components/PrisonModal';
import { RealWorldHubKind, RealWorldHubModals } from './components/RealWorldHubModals';
import { ResolvedSituationOutcome, SituationChoiceModal } from './components/SituationChoiceModal';
import { RobberyRacingModal } from './components/RobberyRacingModal';
import { BitlifeSchoolPanel, OccupationHubModal } from './components/SchoolAndOccupationModals';
import { SettingsModal } from './components/SettingsModal';
import { SocialChoiceBox } from './components/SocialChoiceBox';
import { SocialActionResult } from './components/SocialChoiceBox';
import { SocialMediaModal } from './components/SocialMediaModal';
import { TutorialOverlay } from './components/TutorialOverlay';
import { WeaponsShopModal } from './components/WeaponsShopModal';
import { ensureLivingSocietyState } from './game/livingSocietyEngine';
import type { SocietyCategoryId } from './game/livingSocietyTypes';
import { BankingModal } from './components/BankingModal';
import { TuckShopModal } from './components/TuckShopModal';
import { getRollingSkillTier } from './game/tuckShopAndStash';
import { ProfileModal } from './components/ProfileModal';
import { AddictionStoryModal } from './components/AddictionStoryModal';
import {
  attendNAMeeting,
  hasHighAddictionWarning,
  resolveAddictionStoryChoice,
  startRehabProgram,
} from './game/traitsAndAddiction';
import { FamilyLifeModal } from './components/FamilyLifeModal';
import { DomesticEventModal } from './components/DomesticEventModal';
import { resolveDomesticEventChoice } from './game/familyEngine';
import { CareerWorldPopupModal } from './components/CareerWorldPopupModal';
import { CharacterPortrait } from './components/CharacterPortrait';
import { InvestmentsModal } from './components/InvestmentsModal';
import { PoliticsModal } from './components/PoliticsModal';
import { ShoppingAndGroceriesModal } from './components/ShoppingAndGroceriesModal';
import { WorldDashboardModal } from './components/WorldDashboardModal';
import { AnyOfficeId, OfficeModal } from './components/OfficeModal';
import { ChildLunchModal } from './components/ChildLunchModal';
import { CriminalCompanyModal } from './components/CriminalCompanyModal';
import { SoccerCareerModal } from './components/SoccerCareerModal';
import { CareerBitlifeView } from './components/CareerBitlifeView';
import { BitlifeStartFlow } from './components/BitlifeStartFlow';
import { ScriptwriterModalKind, ScriptwriterModals } from './components/ScriptwriterModals';
import { BuildBusinessModal, BusinessManageModal } from './components/BusinessManageModal';
import { BusinessDramaModal } from './components/BusinessDramaModal';
import { resolveBusinessDramaChoice } from './game/businessDrama';
import { BusinessWarModal } from './components/BusinessWarModal';
import { resolveBusinessWarChoice } from './game/businessStaffAndWar';
import { EmbezzleModal } from './components/EmbezzleModal';
import {
  AuditInvestigationModal,
  BrokerEventModal,
  BrokerTrainingModal,
} from './components/BrokerAndAuditModals';
import {
  isCorporateEmbezzleJob,
  isStockBrokerJob,
  resolveAuditEventChoice,
  resolveBrokerEventChoice,
  type EmbezzleTarget,
} from './game/brokerAndEmbezzle';
import {
  LifePathChangedBannerModal,
  LifePathDashboardCard,
  LifePathMovieEventModal,
  LifePathOfferModal,
  StreetActionSceneModal,
  WorldStreetActionsModal,
} from './components/LifePathModals';
import {
  isJobPackOwnedForJobId,
  loadMarketplaceState,
  MarketplaceItemDef,
  MarketplaceItemId,
  MarketplaceState,
  saveMarketplaceState,
  setSaMemberActive,
} from './game/marketplace';
import { performPackCareerAction } from './game/packCareers';
import {
  AchievementDef,
  ActivityCategoryId,
  ageUpLife,
  answerCourtQuestion,
  applyForPrisonParole,
  askForRaise,
  assignPrisonJob,
  attemptPrisonEscapeWithMethod,
  BitlifeEducationId,
  BitlifePersonActionId,
  buildBusinessListing,
  buyBusinessListing,
  buyBusinessUpgrade,
  BusinessListingDef,
  buyCarListing,
  buyClothingItem,
  buyDrugItem,
  buyGroceryItem,
  buyHouseListing,
  buyOrEquipWeapon,
  applyBitlifeEscapeGridOutcome,
  performBitlifePrisonExtraAction,
  askThaboForFreeSpoon,
  buyPrisonCatalogItem,
  transferBankToCommissary,
  buyStockShares,
  changePlayerSchool,
  choosePrisonGang,
  completeJobTrial,
  computeDynamicClassId,
  computeStatEffects,
  confirmNameBaby,
  createCustomGang,
  createCustomLife,
  createDefaultSocialAppsState,
  createDefaultStockPrices,
  createInitialLife,
  getJobAvailability,
  createInitialMarketRuntime,
  createInitialOfficeStates,
  createInitialToddlerSkills,
  createJobTrialSession,
  CustomLifeConfig,
  dismissBillReceipt,
  dismissCopEncounter,
  dismissPendingAchievement,
  dismissPendingChoice,
  dismissPendingToastNews,
  dismissReportCard,
  dropOutOfSchool,
  dumpExpiredStock,
  EffectBadge,
  enrollInBitlifeEducation,
  enrollInCourse,
  enrollInQualification,
  enrollInShortCourse,
  ensureContacts,
  ensureSchoolClassmates,
  equipClothingItem,
  finishCourtVerdict,
  finishFightSession,
  fireBusinessStaff,
  formatAgeLabel,
  formatRand,
  FreelanceGigDef,
  getBossMoodEmoji,
  getBusinessOwnerHeaderTitle,
  getBusinessSellQuote,
  getCareerAvatarEmoji,
  getCareerLifestyleSummary,
  getCourseById,
  getCurrentHouseLabel,
  getDynamicClassMeta,
  getEquippedVisuals,
  getPersonEmoji,
  getQualificationById,
  getSchoolGradesInfo,
  getSituationPresentation,
  getSocialClassProfile,
  getSouthAfricanGradeLabel,
  getWeaponById,
  goToCinema,
  hireBusinessStaff,
  HighSchoolOptionId,
  hostSharedFlatParty,
  interactWithPrisonRelationship,
  isJobEligible,
  JobDefinition,
  JobSectorId,
  JobTrialSession,
  joinGang,
  leaveGang,
  LocationInteractionDef,
  manageOwnedBusiness,
  MarketRuntimeState,
  meetNewPerson,
  migrateWorldStateFromV06ToV07,
  NewsArticle,
  normalizeOwnedBusiness,
  OfficeKind,
  orderBusinessStock,
  performHomeActivity,
  performPlayerRobbery,
  performPrisonModeActivity,
  performPrisonTabAction,
  playFootballMatch,
  postFreelanceGigAd,
  practiceToddlerSkill,
  PrisonTabActionId,
  PrisonGangId,
  PrisonInmate,
  EscapeMethodId,
  PrisonJobId,
  PrisonModeActivityId,
  PrisonRelationshipPerson,
  ensurePrisonDetails,
  formatPrisonSentenceLeft,
  PSL_FAV_TEAMS,
  QualificationDef,
  quitCurrentJob,
  RANDOM_WORK_EVENTS,
  RandomWorkEventDef,
  recruitFriendToGang,
  rehabFromDrugs,
  rehabGambling,
  reincarnateAsChild,
  RelationshipActionId,
  relocatePlayerLocation,
  renameCharacter,
  repairOwnedBusiness,
  resolveAttackMove,
  resolveCareerWorldId,
  resolveCasinoResult,
  resolveCopChoice,
  resolveBigJoeEncounter,
  resolvePrisonBossJob,
  resolvePrisonGangOrder,
  resolveHighSchoolSkipOrGap,
  resolveInlineChoice,
  resolveLocationInteractionChoice,
  resolveNewsImpact,
  resolveRandomWorkEvent,
  resolveRevengeContactAction,
  runGangHustle,
  runSpeedRace,
  SA_COURSES,
  SA_JOBS,
  SA_STOCKS,
  selectCourtLawyer,
  selectHighSchoolOption,
  selectLivingPlace,
  sellBusinessListing,
  sellCarListing,
  sellDrugItem,
  sellHouseListing,
  sellStockShares,
  servePrisonFiveMonths,
  setBusinessPriceTier,
  setPlayerLook,
  setStartingAge,
  SimState,
  SimTab,
  SituationCharacter,
  SocialActionId,
  SocialPerson,
  socializePrisonInmate,
  startCollegeOrUniversity,
  startStreetFight,
  stayAtHotel,
  StudyCommitmentMode,
  stepFightTurn,
  studyActiveCourse,
  takeJobLeave,
  triggerDynamicScenario,
  triggerStoryActivity,
  useDrugItem,
  useJobRecruiter,
  visitOwnedBusiness,
  watchFootballMatch,
  watchTVChannel,
  workHardAtJob,
  workPrisonJobShift,
  resolveChildLunchChoice,
  dismissLifePathChangedBanner,
  respondToLifePathOffer,
  completeLifePathDailyTask,
  leaveLifePathViaMentor,
  triggerLifePathMovieEvent,
  resolveLifePathMovieChoice,
  getLifePathDef,
  ensureLifePathState,
  ensureActionCounters,
  LIFE_PATH_RANK_XP,
  startWorldActionScene,
  resolveInteractiveStreetSceneChoice,
  foundCriminalCompany,
  performCriminalCompanyAction,
  unlockOrStartSoccerTrial,
  performSoccerCareerAction,
  ensureCriminalCompanyState,
  ensureSoccerCareerState,
  getStreetHustlerRankInfo,
  CareerRowActionDef,
  CreateShowPayload,
  NfvfPayload,
  PitchPayload,
  startCareerTemplateAction,
  WriteEpisodePayload,
} from './game/mylife';
import { getStreetRank, isStreetHustlerJob } from './game/criminalCompany';
import { soundFX, DeathSoundId, getChurchBellDataUri, SAD_TROMBONE_URL } from './game/sound';
import { ActionEffectsOverlay, triggerEffect } from './components/ActionEffectsOverlay';

const STORAGE_KEY = 'mylife_sim_state_v1';
const THEME_KEY = 'mylife_sim_theme_v1';

type ThemeMode = 'black' | 'white';

function migrateSavedState(raw: string): SimState | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SimState> & {
      job?: { monthlySalary?: number; salary?: number } | null;
    };
    if (!parsed || typeof parsed.age !== 'number' || !parsed.stats) return null;

    const smarts = parsed.stats.smarts ?? 60;
    const matricTier =
      parsed.matricTier ??
      (parsed.age >= 18 ? (smarts >= 70 ? 'BACHELOR' : smarts >= 50 ? 'DIPLOMA' : 'FAILED') : 'NONE');

    let migratedJob = parsed.job ?? null;
    if (migratedJob && typeof migratedJob.monthlySalary !== 'number') {
      const annual = typeof migratedJob.salary === 'number' ? migratedJob.salary : 96000;
      migratedJob = {
        ...migratedJob,
        monthlySalary: Math.round(annual / 12),
        promotions: 0,
      };
    }

    const base = createInitialLife();
    const rawLogs = Array.isArray(parsed.logs) ? parsed.logs : base.logs;
    const logs = parsed.logOrder === 'asc' ? rawLogs : [...rawLogs].reverse();

    const rawAge = Math.max(0, Math.floor(parsed.age));
    const rawMonths = typeof parsed.months === 'number' ? Math.max(0, Math.floor(parsed.months)) : 0;
    const totalRawMonths = rawAge * 12 + rawMonths;
    let migratedAge = Math.floor(totalRawMonths / 12);
    let migratedMonths = totalRawMonths % 12;
    if (migratedAge < 12) {
      migratedMonths = 0;
    } else if (migratedMonths < 3) {
      migratedMonths = 0;
    } else if (migratedMonths < 9) {
      migratedMonths = 6;
    } else {
      migratedAge += 1;
      migratedMonths = 0;
    }

    return {
      ...base,
      ...parsed,
      age: migratedAge,
      months: migratedMonths,
      workHardCooldown: typeof parsed.workHardCooldown === 'number' ? parsed.workHardCooldown : 0,
      matricTier,
      workedHardThisYear: Boolean(parsed.workedHardThisYear),
      job: migratedJob as SimState['job'],
      ownedCars: Array.isArray(parsed.ownedCars) ? parsed.ownedCars : [],
      ownedHouses: Array.isArray(parsed.ownedHouses) ? parsed.ownedHouses : [],
      ownedShops: Array.isArray(parsed.ownedShops) ? parsed.ownedShops.map(normalizeOwnedBusiness) : [],
      violenceLevel: typeof parsed.violenceLevel === 'number' ? parsed.violenceLevel : 0,
      jailCount: typeof parsed.jailCount === 'number' ? parsed.jailCount : 0,
      smokingAddiction: typeof parsed.smokingAddiction === 'number' ? parsed.smokingAddiction : 0,
      alcoholAddiction: typeof parsed.alcoholAddiction === 'number' ? parsed.alcoholAddiction : 0,
      drugAddiction: typeof parsed.drugAddiction === 'number' ? parsed.drugAddiction : 0,
      weedAddiction:
        typeof parsed.weedAddiction === 'number'
          ? parsed.weedAddiction
          : typeof parsed.drugAddiction === 'number'
          ? parsed.drugAddiction
          : 0,
      hardDrugAddiction: typeof parsed.hardDrugAddiction === 'number' ? parsed.hardDrugAddiction : 0,
      addictionProneness:
        typeof parsed.addictionProneness === 'number' ? parsed.addictionProneness : base.addictionProneness,
      anger: typeof parsed.anger === 'number' ? parsed.anger : base.anger,
      luck: typeof parsed.luck === 'number' ? parsed.luck : base.luck,
      willpower: typeof parsed.willpower === 'number' ? parsed.willpower : base.willpower,
      charisma: typeof parsed.charisma === 'number' ? parsed.charisma : base.charisma,
      completedRehabCount: typeof parsed.completedRehabCount === 'number' ? parsed.completedRehabCount : 0,
      rehabMonthsRemaining: typeof parsed.rehabMonthsRemaining === 'number' ? parsed.rehabMonthsRemaining : 0,
      pendingAddictionEvent: parsed.pendingAddictionEvent ?? null,
      triggeredAddictionThresholds: Array.isArray(parsed.triggeredAddictionThresholds)
        ? parsed.triggeredAddictionThresholds
        : [],
      familyLife: parsed.familyLife && typeof parsed.familyLife === 'object' ? parsed.familyLife : undefined,
      schoolBonus: typeof parsed.schoolBonus === 'number' ? parsed.schoolBonus : 0,
      schoolDroppedOut: Boolean(parsed.schoolDroppedOut),
      hasBursary: Boolean(parsed.hasBursary),
      reputation: typeof parsed.reputation === 'number' ? parsed.reputation : 50,
      socialClass: parsed.socialClass ?? 'MIDDLE',
      birthplace:
        typeof parsed.birthplace === 'string'
          ? parsed.birthplace
          : getSocialClassProfile(parsed.socialClass ?? 'MIDDLE').birthplace,
      startingHouse:
        typeof parsed.startingHouse === 'string'
          ? parsed.startingHouse
          : getSocialClassProfile(parsed.socialClass ?? 'MIDDLE').houseName,
      generation: typeof parsed.generation === 'number' ? parsed.generation : 1,
      parentNote: typeof parsed.parentNote === 'string' ? parsed.parentNote : undefined,
      familyTree: Array.isArray(parsed.familyTree) ? parsed.familyTree : [],
      peakHappiness: typeof parsed.peakHappiness === 'number' ? parsed.peakHappiness : parsed.stats.happiness,
      bestGrade: parsed.bestGrade,
      fightsCount: typeof parsed.fightsCount === 'number' ? parsed.fightsCount : 0,
      hurtCount: typeof parsed.hurtCount === 'number' ? parsed.hurtCount : 0,
      jobsHeld: Array.isArray(parsed.jobsHeld) ? parsed.jobsHeld : [],
      partnersCount: typeof parsed.partnersCount === 'number' ? parsed.partnersCount : 0,
      tiktok: parsed.tiktok,
      streetCred: typeof parsed.streetCred === 'number' ? parsed.streetCred : 10,
      ownedWeapons: Array.isArray(parsed.ownedWeapons) ? parsed.ownedWeapons : ['fists'],
      equippedWeapon: parsed.equippedWeapon ?? 'fists',
      gang: parsed.gang ?? null,
      drugStash: parsed.drugStash ?? { weed: 0, lean: 0, pills: 0, coke: 0 },
      activeFight: parsed.activeFight ?? null,
      completedCourses: Array.isArray(parsed.completedCourses)
        ? parsed.completedCourses.filter((c) => c !== 'course_medicine_mbchb')
        : [],
      activeCourse: parsed.activeCourse ?? null,
      policeBribeCount: typeof parsed.policeBribeCount === 'number' ? parsed.policeBribeCount : 0,
      hasPoliceFriend: Boolean(parsed.hasPoliceFriend),
      activeCopEncounter: parsed.activeCopEncounter ?? null,
      prison: parsed.prison ?? null,
      hasCriminalRecord: Boolean(parsed.hasCriminalRecord),
      gamblingPlaysCount: typeof parsed.gamblingPlaysCount === 'number' ? parsed.gamblingPlaysCount : 0,
      gamblingAddiction: typeof parsed.gamblingAddiction === 'number' ? parsed.gamblingAddiction : 0,
      footballSkill: typeof parsed.footballSkill === 'number' ? parsed.footballSkill : 0,
      scoutedForPro: Boolean(parsed.scoutedForPro),
      actorFame: typeof parsed.actorFame === 'number' ? parsed.actorFame : 0,
      musicFame: typeof parsed.musicFame === 'number' ? parsed.musicFame : 0,
      birthSocialClass: parsed.birthSocialClass ?? parsed.socialClass ?? 'MIDDLE',
      livingPlaceId: parsed.livingPlaceId ?? (parsed.age < 18 ? 'parents_free' : 'parents_paid'),
      dynamicClass:
        parsed.dynamicClass ??
        computeDynamicClassId({
          money: typeof parsed.money === 'number' ? parsed.money : base.money,
          livingPlaceId: parsed.livingPlaceId ?? (parsed.age < 18 ? 'parents_free' : 'parents_paid'),
          monthlySalary: migratedJob?.monthlySalary ?? 0,
          ownedHousesCount: Array.isArray(parsed.ownedHouses) ? parsed.ownedHouses.length : 0,
        }),
      evictionWarnings: typeof parsed.evictionWarnings === 'number' ? parsed.evictionWarnings : 0,
      unemployedAgeUpsOutside:
        typeof parsed.unemployedAgeUpsOutside === 'number' ? parsed.unemployedAgeUpsOutside : 0,
      jobLossEvictionPending: Boolean(parsed.jobLossEvictionPending),
      needsLivingMoveChoice: Boolean(parsed.needsLivingMoveChoice),
      lastBillReceipt: parsed.lastBillReceipt ?? null,
      lastClassNotice: typeof parsed.lastClassNotice === 'string' ? parsed.lastClassNotice : null,
      playerRace: parsed.playerRace ?? base.playerRace,
      karma: typeof parsed.karma === 'number' ? parsed.karma : 50,
      workPerformance: typeof parsed.workPerformance === 'number' ? parsed.workPerformance : 65,
      bossName: typeof parsed.bossName === 'string' ? parsed.bossName : undefined,
      bossMood: parsed.bossMood ?? 'Happy',
      coworkers: Array.isArray(parsed.coworkers) ? parsed.coworkers : [],
      pendingJobCallback: parsed.pendingJobCallback ?? null,
      seenLocations: Array.isArray(parsed.seenLocations) ? parsed.seenLocations : [],
      usedNewsIds: Array.isArray(parsed.usedNewsIds) ? parsed.usedNewsIds : [],
      ageUpNewsCounter: typeof parsed.ageUpNewsCounter === 'number' ? parsed.ageUpNewsCounter : 0,
      pendingToastNews: parsed.pendingToastNews ?? null,
      favouriteTeam: parsed.favouriteTeam ?? PSL_FAV_TEAMS[0],
      murderCount: typeof parsed.murderCount === 'number' ? parsed.murderCount : 0,
      wantedStars: typeof parsed.wantedStars === 'number' ? parsed.wantedStars : 0,
      revengeThreats: Array.isArray(parsed.revengeThreats) ? parsed.revengeThreats : [],
      activeCourtCase: parsed.activeCourtCase ?? null,
      pendingBabyPrompt: parsed.pendingBabyPrompt ?? null,
      jobMonthsWorked: typeof parsed.jobMonthsWorked === 'number' ? parsed.jobMonthsWorked : 0,
      jobWarnings: typeof parsed.jobWarnings === 'number' ? parsed.jobWarnings : 0,
      workHardCountSincePromo:
        typeof parsed.workHardCountSincePromo === 'number' ? parsed.workHardCountSincePromo : 0,
      timesFired: typeof parsed.timesFired === 'number' ? parsed.timesFired : 0,
      totalPromotions: typeof parsed.totalPromotions === 'number' ? parsed.totalPromotions : 0,
      escapedPrisonCount: typeof parsed.escapedPrisonCount === 'number' ? parsed.escapedPrisonCount : 0,
      isFugitive: Boolean(parsed.isFugitive),
      fugitiveDanger: typeof parsed.fugitiveDanger === 'number' ? parsed.fugitiveDanger : 0,
      kidsCount: typeof parsed.kidsCount === 'number' ? parsed.kidsCount : 0,
      cheatedCaughtCount: typeof parsed.cheatedCaughtCount === 'number' ? parsed.cheatedCaughtCount : 0,
      betrayedCount: typeof parsed.betrayedCount === 'number' ? parsed.betrayedCount : 0,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      pendingAchievementToast: parsed.pendingAchievementToast ?? null,
      stockPrices: parsed.stockPrices ?? createDefaultStockPrices(),
      stockPortfolio: parsed.stockPortfolio ?? {},
      completedCommunityCollege: Boolean(parsed.completedCommunityCollege),
      universityDegree: typeof parsed.universityDegree === 'string' ? parsed.universityDegree : null,
      completedHigherEd: Array.isArray(parsed.completedHigherEd) ? parsed.completedHigherEd : [],
      isRoyalty: Boolean(parsed.isRoyalty),
      collegeState: parsed.collegeState ?? null,
      collegeDiploma: typeof parsed.collegeDiploma === 'string' ? parsed.collegeDiploma : null,
      pendingHighSchoolGrad: Boolean(parsed.pendingHighSchoolGrad),
      pendingCollegeGradModal: parsed.pendingCollegeGradModal ?? null,
      pendingCollegeLifeMenu: Boolean(parsed.pendingCollegeLifeMenu),
      societyState: ensureLivingSocietyState(parsed as SimState),
      worldState: migrateWorldStateFromV06ToV07(parsed as SimState).state.worldState,
      bankAccounts: Array.isArray(parsed.bankAccounts) ? parsed.bankAccounts : base.bankAccounts ?? [],
      bankTransactions: Array.isArray(parsed.bankTransactions) ? parsed.bankTransactions : base.bankTransactions ?? [],
      bankLoans: Array.isArray(parsed.bankLoans) ? parsed.bankLoans : base.bankLoans ?? [],
      livePortfolio: parsed.livePortfolio ?? {},
      completedQualifications: Array.isArray(parsed.completedQualifications)
        ? Array.isArray(parsed.completedCourses) &&
          parsed.completedCourses.includes('course_medicine_mbchb') &&
          !parsed.completedQualifications.includes('bach_mbchb_medicine')
          ? [...parsed.completedQualifications, 'bach_mbchb_medicine']
          : parsed.completedQualifications
        : [],
      ownedClothing: Array.isArray(parsed.ownedClothing) ? parsed.ownedClothing : base.ownedClothing ?? [],
      equippedOutfit: parsed.equippedOutfit ?? base.equippedOutfit,
      crushCooldownMonths:
        typeof parsed.crushCooldownMonths === 'number' || parsed.crushCooldownMonths === null
          ? parsed.crushCooldownMonths
          : null,
      pantrySupplies: typeof parsed.pantrySupplies === 'number' ? parsed.pantrySupplies : base.pantrySupplies ?? 2,
      socialApps: parsed.socialApps ?? createDefaultSocialAppsState(parsed.name ?? base.name),
      sportsMates: Array.isArray(parsed.sportsMates) ? parsed.sportsMates : base.sportsMates,
      politicalOffice: parsed.politicalOffice ?? null,
      totalTaxesPaid: typeof parsed.totalTaxesPaid === 'number' ? parsed.totalTaxesPaid : 0,
      lastTaxReceipt: parsed.lastTaxReceipt ?? null,
      npcMoodStates: parsed.npcMoodStates ?? {},
      officeStates: parsed.officeStates ?? createInitialOfficeStates(Boolean(parsed.schoolTroublePending)),
      officeBankDebt: typeof parsed.officeBankDebt === 'number' ? parsed.officeBankDebt : 0,
      officeBankLastDeclineReason:
        typeof parsed.officeBankLastDeclineReason === 'string' ? parsed.officeBankLastDeclineReason : null,
      schoolTroublePending: Boolean(parsed.schoolTroublePending),
      careerWorldMetrics: parsed.careerWorldMetrics ?? null,
      pendingCareerTransformPopup: parsed.pendingCareerTransformPopup ?? null,
      exConWatch: Boolean(parsed.exConWatch),
      exConUnemployedMonths:
        typeof parsed.exConUnemployedMonths === 'number' ? parsed.exConUnemployedMonths : 0,
      completedPrisonStorylines: Array.isArray(parsed.completedPrisonStorylines)
        ? parsed.completedPrisonStorylines
        : [],
      backToCrimeUnlocked: Boolean(parsed.backToCrimeUnlocked),
      isGodfather: Boolean(parsed.isGodfather),
      toddlerSkills:
        parsed.toddlerSkills ??
        createInitialToddlerSkills(
          parsed.age,
          typeof parsed.months === 'number' ? parsed.months : 0
        ),
      sicknessMonthsRemaining:
        typeof parsed.sicknessMonthsRemaining === 'number' ? parsed.sicknessMonthsRemaining : 0,
      schoolProgress: parsed.schoolProgress ?? null,
      pendingReportCard: parsed.pendingReportCard ?? null,
      pendingHighSchoolSelection: parsed.pendingHighSchoolSelection ?? null,
      pendingChildLunch: parsed.pendingChildLunch ?? null,
      lastAllowanceDecisionAgeMonths:
        typeof parsed.lastAllowanceDecisionAgeMonths === 'number'
          ? parsed.lastAllowanceDecisionAgeMonths
          : null,
      allowancePreference: parsed.allowancePreference ?? null,
      pendingStreetScene: parsed.pendingStreetScene ?? null,
      criminalCompany: parsed.criminalCompany ?? undefined,
      soccerCareer: parsed.soccerCareer ?? undefined,
      actionCounters: ensureActionCounters(parsed),
      lifePathState: ensureLifePathState(parsed),
      pendingLifePathOffer: parsed.pendingLifePathOffer ?? null,
      lifePathChangedBanner: parsed.lifePathChangedBanner ?? null,
      pendingPathMovieEvent: parsed.pendingPathMovieEvent ?? null,
      activeStorylines: parsed.activeStorylines ? ensureStorylineSlots(parsed) : createEmptyStorylineSlots(),
      storylineThreads: Array.isArray(parsed.storylineThreads) ? parsed.storylineThreads : [],
      completedStorylines: Array.isArray(parsed.completedStorylines) ? parsed.completedStorylines : [],
      pendingStorylineTrigger: null,
      pendingStorylineBeat: null,
      declinedStorylineIds: parsed.declinedStorylineIds ?? {},
      usedPeriodActions: parsed.usedPeriodActions ?? {},
      pendingUniversalScene: parsed.pendingUniversalScene ?? null,
      scriptwriterStats: parsed.scriptwriterStats ?? undefined,
      careerHistory: Array.isArray(parsed.careerHistory) ? parsed.careerHistory : [],
      occupationSnapshots: parsed.occupationSnapshots ?? {},
      livingAtHome: typeof parsed.livingAtHome === 'boolean' ? parsed.livingAtHome : undefined,
      pendingBusinessDrama: parsed.pendingBusinessDrama ?? null,
      businessDramaTurnsUntilNext:
        typeof parsed.businessDramaTurnsUntilNext === 'number'
          ? parsed.businessDramaTurnsUntilNext
          : undefined,
      lastBusinessDramaId:
        typeof parsed.lastBusinessDramaId === 'string' ? parsed.lastBusinessDramaId : undefined,
      pendingBusinessWar: parsed.pendingBusinessWar ?? null,
      businessWarTurnsUntilNext:
        typeof parsed.businessWarTurnsUntilNext === 'number'
          ? parsed.businessWarTurnsUntilNext
          : undefined,
      supplierDiscountTurns:
        typeof parsed.supplierDiscountTurns === 'number' ? parsed.supplierDiscountTurns : 0,
      tradingSkill: typeof parsed.tradingSkill === 'number' ? parsed.tradingSkill : 0,
      brokerTrainingDone: Array.isArray(parsed.brokerTrainingDone) ? parsed.brokerTrainingDone : [],
      brokerLicenseRevoked: Boolean(parsed.brokerLicenseRevoked),
      brokerLicenseRevokedAgeMonths:
        typeof parsed.brokerLicenseRevokedAgeMonths === 'number'
          ? parsed.brokerLicenseRevokedAgeMonths
          : undefined,
      clientFundsManaged:
        typeof parsed.clientFundsManaged === 'number' ? parsed.clientFundsManaged : 500000,
      heat: typeof parsed.heat === 'number' ? parsed.heat : 0,
      fakeBooksSkimmedTotal:
        typeof parsed.fakeBooksSkimmedTotal === 'number' ? parsed.fakeBooksSkimmedTotal : 0,
      pendingBrokerEvent: parsed.pendingBrokerEvent ?? null,
      pendingAuditEvent: parsed.pendingAuditEvent ?? null,
      logs,
      logOrder: 'asc',
    };
  } catch {
    return null;
  }
}

export default function App() {
  const [bootSnapshot] = useState(() => {
    let restored: SimState | null = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        restored = migrateSavedState(raw);
      }
    } catch {
      // Ignore storage errors
    }
    const hasValidLivingSave = Boolean(
      restored && restored.alive && restored.name && typeof restored.age === 'number'
    );
    let splashSeen = false;
    try {
      splashSeen = localStorage.getItem('mzansiSplashSeen') === 'yes';
    } catch {
      // Ignore storage errors
    }
    return {
      initialSim: restored ?? createInitialLife(),
      hasValidLivingSave,
      showSplashOnBoot: !hasValidLivingSave && !splashSeen,
    };
  });

  const [sim, setSim] = useState<SimState>(bootSnapshot.initialSim);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'white' ? 'white' : 'black';
    } catch {
      return 'black';
    }
  });

  const [activeTab, setActiveTab] = useState<SimTab | 'SCHOOL'>('LOG');
  const [notice, setNotice] = useState<string | null>(null);
  const [moneyFlash, setMoneyFlash] = useState<{ text: string; positive: boolean } | null>(null);
  const prevMoneyRef = useRef<number | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mzansiSoundOn') === 'false';
    } catch {
      return false;
    }
  });
  const [soundToast, setSoundToast] = useState<string | null>(null);
  const soundToastTimerRef = useRef<number | null>(null);
  const [splashVisible, setSplashVisible] = useState<boolean>(bootSnapshot.showSplashOnBoot);
  const [startFlowOpen, setStartFlowOpen] = useState<boolean>(!bootSnapshot.hasValidLivingSave);
  const [tutorialVisible, setTutorialVisible] = useState(false);
  const [occupationHubMode, setOccupationHubMode] = useState<'HUB' | 'FREELANCE' | null>(null);
  const [livingSocietyConfig, setLivingSocietyConfig] = useState<{
    category: SocietyCategoryId | 'RECOMMENDED';
    targetContactId?: string;
  } | null>(null);
  const [choiceBoxOpen, setChoiceBoxOpen] = useState(false);
  const [socialMediaOpen, setSocialMediaOpen] = useState(false);
  const [editNameOpen, setEditNameOpen] = useState(false);
  const [familyTreeOpen, setFamilyTreeOpen] = useState(false);
  const [weaponsOpen, setWeaponsOpen] = useState(false);
  const [gangsOpen, setGangsOpen] = useState(false);
  const [drugsOpen, setDrugsOpen] = useState(false);
  const [prisonOpen, setPrisonOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [robberyRacingTab, setRobberyRacingTab] = useState<'robbery' | 'racing' | null>(null);
  const [cinemaHotelTab, setCinemaHotelTab] = useState<'cinema' | 'hotel' | null>(null);
  const [footballOpen, setFootballOpen] = useState(false);
  const [casinoOpen, setCasinoOpen] = useState(false);
  const [livingOpen, setLivingOpen] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [familyLifeOpen, setFamilyLifeOpen] = useState(false);
  const [socialInitialPersonId, setSocialInitialPersonId] = useState<string | undefined>(undefined);
  const [locationOpen, setLocationOpen] = useState(false);
  const [initialLocationInteraction, setInitialLocationInteraction] =
    useState<LocationInteractionDef | null>(null);
  const [activeJobTrial, setActiveJobTrial] = useState<JobTrialSession | null>(null);
  const [activeWorkEvent, setActiveWorkEvent] = useState<RandomWorkEventDef | null>(null);
  const [showOtherJobs, setShowOtherJobs] = useState(false);
  const [jobSectorFilter, setJobSectorFilter] = useState<'ALL' | JobSectorId>('ALL');
  const [deathRecapDismissed, setDeathRecapDismissed] = useState(false);
  const [birthModalOpen, setBirthModalOpen] = useState(false);
  const [socialFeedback, setSocialFeedback] = useState<string | null>(null);
  const [resolvedChoiceModal, setResolvedChoiceModal] = useState<ResolvedSituationOutcome | null>(null);
  const [toastNews, setToastNews] = useState<NewsArticle | null>(null);
  const [openedNewsArticle, setOpenedNewsArticle] = useState<NewsArticle | null>(null);
  const [homeOpen, setHomeOpen] = useState(false);
  const [tuckShopOpen, setTuckShopOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [toastAchievement, setToastAchievement] = useState<AchievementDef | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [streetActionsOpen, setStreetActionsOpen] = useState(false);
  const [syndicateCompanyOpen, setSyndicateCompanyOpen] = useState(false);
  const [soccerCareerOpen, setSoccerCareerOpen] = useState(false);
  const [marketplaceOpen, setMarketplaceOpen] = useState(false);
  const [activePackHubId, setActivePackHubId] = useState<MarketplaceItemId | null>(null);
  const [languageMode, setLanguageMode] = useState<GameLanguageMode>(() => loadLanguageMode());
  const [regionOverride, setRegionOverride] = useState<PlayerRegionCode | null>(() => loadRegionOverride());
  const effectiveRegion = resolveEffectiveRegion(regionOverride);
  const [agingLoading, setAgingLoading] = useState(false);
  const agingTimerRef = useRef<number | null>(null);
  const [educationOpen, setEducationOpen] = useState(false);
  const [worldOpen, setWorldOpen] = useState(false);
  const [bankingOpen, setBankingOpen] = useState(false);
  const [investmentsOpen, setInvestmentsOpen] = useState(false);
  const [shoppingOpen, setShoppingOpen] = useState(false);
  const [politicsOpen, setPoliticsOpen] = useState(false);
  const [activeOffice, setActiveOffice] = useState<AnyOfficeId | null>(null);
  const [scriptwriterModal, setScriptwriterModal] = useState<ScriptwriterModalKind | null>(null);
  const [buildShopTarget, setBuildShopTarget] = useState<BusinessListingDef | null>(null);
  const [manageBusinessUid, setManageBusinessUid] = useState<string | null>(null);
  const [embezzleTarget, setEmbezzleTarget] = useState<EmbezzleTarget | null>(null);
  const [brokerTrainingOpen, setBrokerTrainingOpen] = useState(false);
  const [realWorldHub, setRealWorldHub] = useState<RealWorldHubKind | null>(null);
  const [opLoadingLabel, setOpLoadingLabel] = useState<string | null>(null);
  const [marketRuntime, setMarketRuntime] = useState<MarketRuntimeState>(() =>
    createInitialMarketRuntime(sim.worldState)
  );
  const [workSocialTarget, setWorkSocialTarget] = useState<
    | { kind: 'boss' }
    | { kind: 'coworker'; index: number }
    | null
  >(null);
  const [workSocialFeedback, setWorkSocialFeedback] = useState<string | null>(null);
  const [selectedClassmate, setSelectedClassmate] = useState<SocialPerson | null>(null);
  const [marketplace, setMarketplace] = useState<MarketplaceState>(() => loadMarketplaceState());
  const [deathSound, setDeathSound] = useState<DeathSoundId>(() => {
    try {
      const saved = localStorage.getItem('mylife_death_sound_v1');
      if (saved === 'sad_trombone' || saved === 'church_bell' || saved === 'custom_voice') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'sad_trombone';
  });
  const [customDeathSoundUrl, setCustomDeathSoundUrl] = useState<string>(() => {
    try {
      return localStorage.getItem('mylife_custom_death_sound_v1') ?? '';
    } catch {
      return '';
    }
  });
  const [moneyEarned, setMoneyEarned] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(`mylife_earned_${sim.id}`));
      return Number.isFinite(saved) && saved > 0 ? saved : Math.max(0, sim.money);
    } catch {
      return Math.max(0, sim.money);
    }
  });

  const prevAliveRef = useRef<boolean>(sim.alive);
  const [visibleLogLimit, setVisibleLogLimit] = useState(80);
  const [hasNewEntriesBelow, setHasNewEntriesBelow] = useState(false);
  const [lockedJobPopup, setLockedJobPopup] = useState<{
    title: string;
    reason: string;
  } | null>(null);
  const [drivingLicensePopupOpen, setDrivingLicensePopupOpen] = useState(false);
  const prevAgeSeenRef = useRef<number>(sim.age);
  const lastAgeTapRef = useRef<number>(0);
  const pendingTrialResultRef = useRef<ReturnType<typeof completeJobTrial> | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const saveErrorShownRef = useRef(false);
  const prevMoneyTrackRef = useRef<{ id: string; money: number }>({
    id: sim.id,
    money: sim.money,
  });
  const logMainRef = useRef<HTMLElement | null>(null);

  const saveStateImmediately = useCallback((state: SimState) => {
    const runSave = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        if (!saveErrorShownRef.current) {
          saveErrorShownRef.current = true;
          setNotice('Save failed - storage full');
        }
      }
    };
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (typeof ric === 'function') {
      ric(runSave);
    } else {
      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null;
        runSave();
      }, 0);
    }
  }, []);

  const isLogNearBottom = useCallback(() => {
    const el = logMainRef.current;
    if (!el) return true;
    return el.scrollTop <= 100;
  }, []);

  const scrollLogToBottom = useCallback((force = false) => {
    requestAnimationFrame(() => {
      const el = logMainRef.current;
      if (!el) return;
      if (force || el.scrollTop <= 100) {
        el.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
        setHasNewEntriesBelow(false);
      } else {
        setHasNewEntriesBelow(true);
      }
    });
  }, []);

  useEffect(() => {
    saveStateImmediately(sim);
  }, [sim, saveStateImmediately]);

  // Trigger 18th birthday toast + Driving License prompt right after crossing 18
  useEffect(() => {
    if (prevAgeSeenRef.current < 18 && sim.age >= 18 && sim.alive && !sim.prison?.inPrison) {
      setNotice('🎉 You are 18! All jobs unlocked!');
      if (!sim.pendingHighSchoolGrad && !sim.pendingHighSchoolSelection) {
        setDrivingLicensePopupOpen(true);
      }
    }
    prevAgeSeenRef.current = sim.age;
  }, [sim.age, sim.alive, sim.prison?.inPrison, sim.pendingHighSchoolGrad, sim.pendingHighSchoolSelection]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(t);
  }, [notice]);

  useEffect(() => {
    return () => {
      if (agingTimerRef.current !== null) {
        window.clearTimeout(agingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (activeTab === 'LOG') {
      requestAnimationFrame(() => {
        if (logMainRef.current) {
          logMainRef.current.scrollTop = 0;
        }
      });
    }
  }, [sim.logs.length, activeTab]);

  useEffect(() => {
    if (sim.lastClassNotice && !sim.lastBillReceipt) {
      setNotice(sim.lastClassNotice);
      setSim((prev) => (prev.lastClassNotice ? { ...prev, lastClassNotice: null } : prev));
    }
  }, [sim.lastClassNotice, sim.lastBillReceipt]);

  useEffect(() => {
    if (!sim.alive || !sim.pendingToastNews || toastNews) return;
    setToastNews(sim.pendingToastNews);
    setSim((prev) => dismissPendingToastNews(prev));
    soundFX.playNewsDing();
  }, [sim.alive, sim.pendingToastNews, toastNews]);

  useEffect(() => {
    if (!toastNews) return;
    const t = setTimeout(() => setToastNews(null), 4000);
    return () => clearTimeout(t);
  }, [toastNews]);

  useEffect(() => {
    if (!sim.alive || !sim.pendingAchievementToast || toastAchievement) return;
    setToastAchievement(sim.pendingAchievementToast);
    setSim((prev) => dismissPendingAchievement(prev));
    soundFX.playCashSound();
  }, [sim.alive, sim.pendingAchievementToast, toastAchievement]);

  useEffect(() => {
    if (!toastAchievement) return;
    const t = setTimeout(() => setToastAchievement(null), 3000);
    return () => clearTimeout(t);
  }, [toastAchievement]);

  // Sync mute state, unlock Web Audio on first tap, and show one-time sound-on toast
  useEffect(() => {
    soundFX.setMuted(isMuted);
    const unlockOnce = () => {
      soundFX.ensureAudio();
      try {
        if (!isMuted && localStorage.getItem('mzansiSoundToastSeen') !== 'yes') {
          localStorage.setItem('mzansiSoundToastSeen', 'yes');
          setSoundToast('🔊 Sound is ON. Tap 🔊 to mute.');
          if (soundToastTimerRef.current !== null) window.clearTimeout(soundToastTimerRef.current);
          soundToastTimerRef.current = window.setTimeout(() => {
            setSoundToast(null);
            soundToastTimerRef.current = null;
          }, 2000);
        }
      } catch {
        // ignore storage errors
      }
    };
    document.addEventListener('click', unlockOnce, { once: true });
    return () => {
      document.removeEventListener('click', unlockOnce);
    };
  }, []);

  useEffect(() => {
    if (sim.pendingOpenGigs) {
      setSim((prev) => ({ ...prev, pendingOpenGigs: false }));
      setResolvedChoiceModal(null);
      setOccupationHubMode('FREELANCE');
    }
  }, [sim.pendingOpenGigs]);

  const pendingChoiceEntry = sim.alive
    ? sim.logs.find((item) => Boolean(item.pendingChoice)) ?? null
    : null;
  const choiceWaiting =
    Boolean(pendingChoiceEntry) ||
    Boolean(resolvedChoiceModal) ||
    Boolean(sim.lastBillReceipt) ||
    Boolean(sim.activeFight) ||
    Boolean(sim.activeCopEncounter) ||
    Boolean(sim.activeCourtCase) ||
    Boolean(sim.pendingBabyPrompt) ||
    Boolean(sim.pendingReportCard) ||
    Boolean(sim.pendingHighSchoolSelection) ||
    Boolean(sim.pendingHighSchoolGrad) ||
    Boolean(sim.pendingCollegeLifeMenu) ||
    Boolean(sim.pendingCollegeGradModal) ||
    Boolean(sim.pendingAttackEncounter) ||
    Boolean(sim.pendingStreetScene) ||
    Boolean(sim.pendingUniversalScene) ||
    Boolean(sim.pendingBusinessDrama) ||
    Boolean(sim.pendingBusinessWar) ||
    Boolean(sim.pendingBrokerEvent) ||
    Boolean(sim.pendingAuditEvent);

  // Prevent background scrolling when any full-screen modal is open
  useEffect(() => {
    const anyModalOpen =
      bankingOpen ||
      investmentsOpen ||
      homeOpen ||
      tuckShopOpen ||
      drugsOpen ||
      casinoOpen ||
      Boolean(realWorldHub) ||
      Boolean(manageBusinessUid) ||
      Boolean(embezzleTarget) ||
      brokerTrainingOpen ||
      Boolean(sim.pendingBusinessDrama) ||
      Boolean(sim.pendingBusinessWar) ||
      Boolean(sim.pendingBrokerEvent) ||
      Boolean(sim.pendingAuditEvent);
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [
    bankingOpen,
    investmentsOpen,
    homeOpen,
    tuckShopOpen,
    drugsOpen,
    casinoOpen,
    realWorldHub,
    manageBusinessUid,
    embezzleTarget,
    brokerTrainingOpen,
    sim.pendingBusinessDrama,
    sim.pendingBusinessWar,
    sim.pendingBrokerEvent,
    sim.pendingAuditEvent,
  ]);

  const closeAllModals = useCallback((keepOutcome = false) => {
    setSocialMediaOpen(false);
    setChoiceBoxOpen(false);
    setEditNameOpen(false);
    setFamilyTreeOpen(false);
    setWeaponsOpen(false);
    setGangsOpen(false);
    setDrugsOpen(false);
    setPrisonOpen(false);
    setCoursesOpen(false);
    setRobberyRacingTab(null);
    setCinemaHotelTab(null);
    setFootballOpen(false);
    setCasinoOpen(false);
    setLivingOpen(false);
    setPeopleOpen(false);
    setFamilyLifeOpen(false);
    setSocialInitialPersonId(undefined);
    setLocationOpen(false);
    setInitialLocationInteraction(null);
    setActiveJobTrial(null);
    setActiveWorkEvent(null);
    setBirthModalOpen(false);
    setHomeOpen(false);
    setTuckShopOpen(false);
    setOpenedNewsArticle(null);
    setAchievementsOpen(false);
    setSettingsOpen(false);
    setMenuOpen(false);
    setInfoOpen(false);
    setStreetActionsOpen(false);
    setSyndicateCompanyOpen(false);
    setSoccerCareerOpen(false);
    setMarketplaceOpen(false);
    setActivePackHubId(null);
    setEducationOpen(false);
    setWorldOpen(false);
    setBankingOpen(false);
    setInvestmentsOpen(false);
    setShoppingOpen(false);
    setPoliticsOpen(false);
    setActiveOffice(null);
    setScriptwriterModal(null);
    setBuildShopTarget(null);
    setManageBusinessUid(null);
    setRealWorldHub(null);
    setWorkSocialTarget(null);
    setWorkSocialFeedback(null);
    setSelectedClassmate(null);
    setOccupationHubMode(null);
    if (!keepOutcome) setResolvedChoiceModal(null);
  }, []);

  const dismissResultAndReturnToLife = useCallback(() => {
    closeAllModals(false);
    setActiveTab('LOG');
    saveStateImmediately(sim);
    scrollLogToBottom();
  }, [closeAllModals, saveStateImmediately, scrollLogToBottom, sim]);

  const finishAction = useCallback(
    (
      prevSim: SimState,
      nextSim: SimState,
      opts: {
        actionLabel: string;
        resultText: string;
        emoji?: string;
        title?: string;
        tone?: 'normal' | 'good' | 'bad' | 'milestone';
        character?: SituationCharacter;
        explicitEffects?: EffectBadge[];
        returnToLifeLog?: boolean;
      }
    ) => {
      const hasNewPendingChoice = nextSim.logs.some(
        (item) => Boolean(item.pendingChoice) && !prevSim.logs.some((p) => p.id === item.id)
      );
      const hasInterrupt =
        hasNewPendingChoice ||
        Boolean(nextSim.activeFight) ||
        Boolean(nextSim.activeCopEncounter) ||
        Boolean(nextSim.activeCourtCase) ||
        Boolean(nextSim.pendingBabyPrompt) ||
        Boolean(nextSim.needsLivingMoveChoice);

      if (hasInterrupt) {
        closeAllModals(false);
        if (opts.returnToLifeLog) {
          setActiveTab('LOG');
          scrollLogToBottom();
        }
        setSim(nextSim);
        saveStateImmediately(nextSim);
        setNotice(null);
        if (nextSim.needsLivingMoveChoice) {
          setLivingOpen(true);
        }
        if (!nextSim.alive) {
          soundFX.playWarningTone();
        } else {
          soundFX.playEventAlert();
        }
        return;
      }

      const effects =
        opts.explicitEffects && opts.explicitEffects.length > 0
          ? opts.explicitEffects
          : computeStatEffects(prevSim, nextSim);

      let finalNext = nextSim;
      if (nextSim.logs.length <= prevSim.logs.length) {
        const agePrefix = formatAgeLabel(nextSim.age, nextSim.months);
        finalNext = {
          ...nextSim,
          logs: [
            ...nextSim.logs,
            {
              id: `log_act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              age: nextSim.age,
              months: nextSim.months,
              text: `${agePrefix}: You did ${opts.actionLabel} - ${opts.resultText}`,
              tone: opts.tone ?? 'normal',
              effects: effects.length > 0 ? effects : undefined,
            },
          ],
        };
      } else if (effects.length > 0) {
        const lastIdx = nextSim.logs.length - 1;
        const lastEntry = nextSim.logs[lastIdx];
        if (lastEntry && (!lastEntry.effects || lastEntry.effects.length === 0)) {
          const updatedLogs = [...nextSim.logs];
          updatedLogs[lastIdx] = { ...lastEntry, effects };
          finalNext = { ...nextSim, logs: updatedLogs };
        }
      }

      if (!finalNext.alive) {
        closeAllModals(false);
        setNotice(null);
        setSim(finalNext);
        saveStateImmediately(finalNext);
        return;
      }

      if (opts.returnToLifeLog) {
        closeAllModals(false);
        setActiveTab('LOG');
        setSim(finalNext);
        saveStateImmediately(finalNext);
        scrollLogToBottom();
        setNotice(opts.resultText);
      } else {
        closeAllModals(true);
        setNotice(null);
        setSim(finalNext);
        saveStateImmediately(finalNext);
        setResolvedChoiceModal({
          title: opts.title ?? opts.actionLabel,
          emoji: opts.emoji ?? '✅',
          text: opts.resultText,
          effects,
          character: opts.character,
        });
      }

      if (opts.tone === 'bad') {
        soundFX.playWarningTone();
      } else if (opts.tone === 'milestone' || effects.some((e) => e.label.includes('R') && e.positive)) {
        soundFX.playCashSound();
      } else {
        soundFX.playSuccessChord();
      }
    },
    [closeAllModals, saveStateImmediately, scrollLogToBottom]
  );

  const handleDismissBirth = useCallback(() => {
    try {
      localStorage.setItem(`mylife_birth_seen_${sim.id}`, '1');
    } catch {
      // Ignore storage errors
    }
    soundFX.playAgeChime();
    setBirthModalOpen(false);
  }, [sim.id]);

  const handleRestart = useCallback(() => {
    soundFX.playSuccessChord();
    setNotice(null);
    closeAllModals(false);
    setDeathRecapDismissed(false);
    setBirthModalOpen(false);
    setSplashVisible(false);
    setStartFlowOpen(true);
    setActiveTab('LOG');
    scrollLogToBottom();
  }, [closeAllModals, scrollLogToBottom]);

  const handleReincarnateChild = useCallback(() => {
    soundFX.playSuccessChord();
    setOpLoadingLabel('Passing down legacy to the next generation...');
    setTimeout(() => setOpLoadingLabel(null), 500);
    const child = reincarnateAsChild(sim);
    setSim(child);
    setNotice(null);
    closeAllModals(false);
    setDeathRecapDismissed(false);
    setBirthModalOpen(true);
    setActiveTab('LOG');
    scrollLogToBottom();
  }, [sim, closeAllModals, scrollLogToBottom]);

  const handleRenameCharacter = (firstName: string, surname: string) => {
    const updated = renameCharacter(sim, firstName, surname);
    finishAction(sim, updated, {
      actionLabel: 'Change Name',
      resultText: `Your name is now ${updated.name}.`,
      emoji: '✏️',
      title: 'Name Updated',
      tone: 'good',
    });
  };

  const handleAgeUp = useCallback(() => {
    soundFX.ensureAudio();
    const now = Date.now();
    if (!sim.alive || agingLoading || activeJobTrial || now - lastAgeTapRef.current < 300) return;
    triggerEffect('click');
    lastAgeTapRef.current = now;
    setAgingLoading(true);
    if (agingTimerRef.current !== null) {
      window.clearTimeout(agingTimerRef.current);
    }
    agingTimerRef.current = window.setTimeout(() => {
      setAgingLoading(false);
      agingTimerRef.current = null;
    }, 250);

    try {
      const result = ageUpLife(sim);
      const advanced =
        result.state.age !== sim.age ||
        (result.state.months ?? 0) !== (sim.months ?? 0) ||
        !result.state.alive;

      if (!advanced) {
        const inlinePending = sim.logs.find((item) => Boolean(item.pendingChoice));
        if (inlinePending) {
          setActiveTab('LOG');
          setNotice('Choose an option in the popup (or tap ×) to continue.');
          window.setTimeout(() => {
            const container = logMainRef.current;
            const target = container?.querySelector('[data-pending-choice="true"]');
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (container) {
              container.scrollTop = 0;
            }
          }, 50);
          return;
        }
        if (sim.pendingReportCard || sim.pendingHighSchoolSelection || sim.pendingChildLunch) {
          setNotice('Close the open popup with [X] to continue.');
          return;
        }
        const errState: SimState = {
          ...sim,
          logs: [
            ...sim.logs,
            {
              id: `log_age_err_${Date.now()}`,
              age: sim.age,
              months: sim.months ?? 0,
              text: 'Error: Could not advance. Tap again.',
              tone: 'bad',
            },
          ],
        };
        setSim(errState);
        saveStateImmediately(errState);
        setActiveTab('LOG');
        scrollLogToBottom();
        return;
      }

      setSim(result.state);
      saveStateImmediately(result.state);
      setNotice(null);
      setActiveTab('LOG');
      scrollLogToBottom();
      if (!result.state.alive) {
        triggerEffect('fail');
      } else if (result.hasChoice) {
        soundFX.playPopup();
      }
    } catch {
      const errState: SimState = {
        ...sim,
        logs: [
          ...sim.logs,
          {
            id: `log_age_err_${Date.now()}`,
            age: sim.age,
            months: sim.months ?? 0,
            text: 'Error: Could not advance. Tap again.',
            tone: 'bad',
          },
        ],
      };
      setSim(errState);
      saveStateImmediately(errState);
      setActiveTab('LOG');
      scrollLogToBottom();
      soundFX.playWarningTone();
    }
  }, [sim, agingLoading, scrollLogToBottom]);

  const scrollToLatestStoryline = useCallback(() => {
    setActiveTab('LOG');
    window.setTimeout(() => {
      const container = logMainRef.current;
      if (!container) return;
      const items = container.querySelectorAll('[data-storyline-log="true"]');
      if (items.length > 0) {
        items[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        container.scrollTop = 0;
      }
    }, 60);
  }, []);

  const handleInlineChoice = (logId: string, choiceId: string) => {
    const next = resolveInlineChoice(sim, logId, choiceId);
    setResolvedChoiceModal(null);
    if (next.pendingAttackEncounter || next.pendingOpenGigs) {
      closeAllModals(false);
      setSim(next);
      saveStateImmediately(next);
      if (next.pendingOpenGigs) {
        setSim({ ...next, pendingOpenGigs: false });
        setOccupationHubMode('FREELANCE');
      }
      soundFX.playEventAlert();
      return;
    }

    // Inline resolution: update Life Log immediately, NO "You did this!" fullscreen popup
    setSim(next);
    saveStateImmediately(next);
    setActiveTab('LOG');
    setNotice(null);
    soundFX.playSuccessChord();
    window.setTimeout(() => {
      const container = logMainRef.current;
      if (container) {
        container.scrollTop = 0;
      }
    }, 60);
  };

  const handleTriggerStoryActivity = (category: ActivityCategoryId) => {
    const res = triggerStoryActivity(sim, category);
    if (!res.ok) {
      if (res.msg) setNotice(res.msg);
      soundFX.playWarningTone();
      return;
    }
    closeAllModals(false);
    setSim(res.state);
    saveStateImmediately(res.state);
    setNotice(null);
    soundFX.playEventAlert();
  };

  const handleStartFight = (opts?: { isGangWar?: boolean; reason?: string }) => {
    if (!sim.alive || choiceWaiting) {
      if (choiceWaiting) setNotice('Finish your current Choice Box first.');
      return;
    }
    if (sim.age < 8) {
      setNotice('Fighting unlocks at Age 8+.');
      return;
    }
    closeAllModals(false);
    const next = startStreetFight(sim, opts);
    setSim(next);
    saveStateImmediately(next);
    soundFX.playEventAlert();
  };

  const handleTriggerDynamic = (category: 'drug' | 'dating' | 'boss') => {
    const res = triggerDynamicScenario(sim, category);
    if (!res.ok) {
      if (res.msg) setNotice(res.msg);
      soundFX.playWarningTone();
      return;
    }
    closeAllModals(false);
    setSim(res.state);
    saveStateImmediately(res.state);
    soundFX.playEventAlert();
  };

  const runUniversalAction = useCallback(
    (req: UniversalActionRequest) => {
      const res = startUniversalActionScene(sim, req);
      if (!res.ok) {
        if (res.msg) setNotice(res.msg);
        soundFX.playWarningTone();
        return res;
      }
      closeAllModals(false);
      setActiveTab('LOG');
      setSim(res.state);
      saveStateImmediately(res.state);
      scrollLogToBottom();
      if (res.isRoutine) {
        if (res.msg) setNotice(res.msg);
        soundFX.playSuccessChord();
      } else {
        setNotice(null);
        soundFX.playEventAlert();
      }
      return res;
    },
    [closeAllModals, saveStateImmediately, scrollLogToBottom, sim]
  );

  const handleSocialAction = (
    personId: string,
    actionId: SocialActionId,
    optionId?: string
  ): SocialActionResult => {
    const res = runUniversalAction({
      category: 'social_box',
      actionId,
      targetId: personId,
      extraLabel: optionId,
    });
    if (!res.ok) {
      setSocialFeedback(res.msg);
    }
    return {
      ok: res.ok,
      feedback: res.msg,
      resultTitle: res.isRoutine ? 'Routine Moment' : 'Interactive Scene',
      resultDetail: res.msg,
      statusDelta: 0,
      tone: res.tone,
      triggeredChoice: !res.isRoutine,
    };
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (editNameOpen) {
        if (e.code === 'Escape') setEditNameOpen(false);
        return;
      }
      if (familyTreeOpen) {
        if (e.code === 'Escape') setFamilyTreeOpen(false);
        return;
      }
      if (birthModalOpen) {
        if (e.code === 'Escape' || e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          handleDismissBirth();
        }
        return;
      }
      if (socialMediaOpen) {
        if (e.code === 'Escape') setSocialMediaOpen(false);
        return;
      }
      if (choiceBoxOpen) {
        if (e.code === 'Escape') setChoiceBoxOpen(false);
        return;
      }
      if (livingOpen) {
        if (e.code === 'Escape') setLivingOpen(false);
        return;
      }
      if (peopleOpen) {
        if (e.code === 'Escape') setPeopleOpen(false);
        return;
      }
      if (locationOpen) {
        if (e.code === 'Escape') setLocationOpen(false);
        return;
      }
      if (activeJobTrial) {
        if (e.code === 'Escape') setActiveJobTrial(null);
        return;
      }
      if (activeWorkEvent) {
        if (e.code === 'Escape') setActiveWorkEvent(null);
        return;
      }
      if (homeOpen) {
        if (e.code === 'Escape') setHomeOpen(false);
        return;
      }
      if (openedNewsArticle) {
        if (e.code === 'Escape') setOpenedNewsArticle(null);
        return;
      }
      if (achievementsOpen) {
        if (e.code === 'Escape') setAchievementsOpen(false);
        return;
      }
      if (settingsOpen) {
        if (e.code === 'Escape') setSettingsOpen(false);
        return;
      }
      if (menuOpen) {
        if (e.code === 'Escape') setMenuOpen(false);
        return;
      }
      if (activePackHubId) {
        if (e.code === 'Escape') setActivePackHubId(null);
        return;
      }
      if (marketplaceOpen) {
        if (e.code === 'Escape') setMarketplaceOpen(false);
        return;
      }
      if (educationOpen) {
        if (e.code === 'Escape') setEducationOpen(false);
        return;
      }
      if (selectedClassmate) {
        if (e.code === 'Escape') setSelectedClassmate(null);
        return;
      }
      if (worldOpen) {
        if (e.code === 'Escape') setWorldOpen(false);
        return;
      }
      if (bankingOpen) {
        if (e.code === 'Escape') setBankingOpen(false);
        return;
      }
      if (investmentsOpen) {
        if (e.code === 'Escape') setInvestmentsOpen(false);
        return;
      }
      if (shoppingOpen) {
        if (e.code === 'Escape') setShoppingOpen(false);
        return;
      }
      if (politicsOpen) {
        if (e.code === 'Escape') setPoliticsOpen(false);
        return;
      }
      if (workSocialTarget) {
        if (e.code === 'Escape') {
          setWorkSocialTarget(null);
          setWorkSocialFeedback(null);
        }
        return;
      }
      if (scriptwriterModal) {
        if (e.code === 'Escape') setScriptwriterModal(null);
        return;
      }
      if (infoOpen) {
        if (e.code === 'Escape') setInfoOpen(false);
        return;
      }
      if (choiceWaiting || !sim.alive) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleAgeUp();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    editNameOpen,
    familyTreeOpen,
    birthModalOpen,
    handleDismissBirth,
    socialMediaOpen,
    choiceBoxOpen,
    livingOpen,
    peopleOpen,
    locationOpen,
    activeJobTrial,
    activeWorkEvent,
    homeOpen,
    openedNewsArticle,
    achievementsOpen,
    settingsOpen,
    menuOpen,
    marketplaceOpen,
    activePackHubId,
    educationOpen,
    selectedClassmate,
    worldOpen,
    bankingOpen,
    investmentsOpen,
    shoppingOpen,
    politicsOpen,
    workSocialTarget,
    scriptwriterModal,
    infoOpen,
    choiceWaiting,
    sim.alive,
    handleAgeUp,
  ]);

  const handleSelectDeathSound = useCallback((id: DeathSoundId) => {
    setDeathSound(id);
    try {
      localStorage.setItem('mylife_death_sound_v1', id);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChangeCustomDeathSoundUrl = useCallback((url: string) => {
    setCustomDeathSoundUrl(url);
    try {
      localStorage.setItem('mylife_custom_death_sound_v1', url);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const deathSoundSrc =
    (deathSound === 'church_bell'
      ? getChurchBellDataUri()
      : deathSound === 'custom_voice' && customDeathSoundUrl.trim()
      ? customDeathSoundUrl.trim()
      : SAD_TROMBONE_URL) || undefined;

  const playDeathSound = useCallback(() => {
    if (isMuted) return;
    const audioEl = document.getElementById('deathSound') as HTMLAudioElement | null;
    if (audioEl) {
      audioEl.currentTime = 0;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (deathSound === 'church_bell') soundFX.playChurchBellFallback();
          else soundFX.playSadTromboneFallback();
        });
      }
    } else {
      if (deathSound === 'church_bell') soundFX.playChurchBellFallback();
      else soundFX.playSadTromboneFallback();
    }
  }, [deathSound, isMuted]);

  // Track total money earned across life
  useEffect(() => {
    const prev = prevMoneyTrackRef.current;
    if (prev.id !== sim.id) {
      prevMoneyTrackRef.current = { id: sim.id, money: sim.money };
      const initialEarned = Math.max(0, sim.money);
      setMoneyEarned(initialEarned);
      try {
        localStorage.setItem(`mylife_earned_${sim.id}`, String(initialEarned));
      } catch {
        // Ignore
      }
      return;
    }
    if (sim.money > prev.money) {
      const gained = sim.money - prev.money;
      setMoneyEarned((curr) => {
        const updated = curr + gained;
        try {
          localStorage.setItem(`mylife_earned_${sim.id}`, String(updated));
        } catch {
          // Ignore
        }
        return updated;
      });
    }
    prevMoneyTrackRef.current = { id: sim.id, money: sim.money };
  }, [sim.id, sim.money]);

  // Play death sound ONLY when death triggers (alive: true -> false)
  useEffect(() => {
    if (prevAliveRef.current && !sim.alive) {
      closeAllModals(false);
      setDeathRecapDismissed(false);
      playDeathSound();
    }
    prevAliveRef.current = sim.alive;
  }, [sim.alive, closeAllModals, playDeathSound]);

  useEffect(() => {
    if (prevMoneyRef.current === null) {
      prevMoneyRef.current = sim.money;
      return;
    }
    const delta = sim.money - prevMoneyRef.current;
    prevMoneyRef.current = sim.money;
    if (delta === 0) return;
    setMoneyFlash({
      text: `${delta > 0 ? '+' : '-'}${formatRand(Math.abs(delta))}`,
      positive: delta > 0,
    });
    const t = window.setTimeout(() => setMoneyFlash(null), 1800);
    return () => window.clearTimeout(t);
  }, [sim.money]);

  const showSoundToast = (msg: string, ms = 1600) => {
    setSoundToast(msg);
    if (soundToastTimerRef.current !== null) window.clearTimeout(soundToastTimerRef.current);
    soundToastTimerRef.current = window.setTimeout(() => {
      setSoundToast(null);
      soundToastTimerRef.current = null;
    }, ms);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    soundFX.setMuted(nextMuted);
    setIsMuted(nextMuted);
    if (!nextMuted) {
      soundFX.ensureAudio();
      soundFX.playClick();
      showSoundToast('🔊 Sound ON');
    } else {
      showSoundToast('🔇 Sound OFF');
    }
  };

  const isBlack = true;
  const bgPage = 'bg-white text-[#111827]';
  const borderHairline = 'border-slate-200';
  const mutedText = 'text-slate-500';
  const subtleBtn = 'border border-slate-300 text-slate-800 hover:bg-slate-900 hover:text-white';
  const statBarTrack = 'bg-[#E5E7EB]';
  const barTrack = statBarTrack;
  const faintStatBorder = 'border-slate-200';
  const moneyGreen = 'text-[#16A34A]';

  const getStatBarColor = (val: number) =>
    val >= 60 ? 'bg-[#4EA336]' : val >= 30 ? 'bg-[#E59A1E]' : 'bg-[#D93829]';
  const statMeters = [
    { label: 'Happiness', emoji: '😊', value: sim.stats.happiness, barColor: getStatBarColor(sim.stats.happiness) },
    { label: 'Health', emoji: '❤️', value: sim.stats.health, barColor: getStatBarColor(sim.stats.health) },
    { label: 'Smarts', emoji: '🧠', value: sim.stats.smarts, barColor: getStatBarColor(sim.stats.smarts) },
    { label: 'Looks', emoji: '✨', value: sim.stats.looks, barColor: getStatBarColor(sim.stats.looks) },
  ];

  const ageLabel = formatAgeLabel(sim.age, sim.months);
  const headerAgePart = ageLabel.replace(/^Age:\s*/, '');
  const playerEmoji = getPersonEmoji(sim.playerRace, sim.gender, sim.appearance?.skinTone);
  const activeCareerWorld = resolveCareerWorldId(sim);
  const careerLifestyle = getCareerLifestyleSummary(sim);
  const careerWorldBadge = getCareerAvatarEmoji(activeCareerWorld, Boolean(sim.prison?.inPrison));
  const equippedVisuals = getEquippedVisuals(sim);
  const gradeInfo = getSchoolGradesInfo(sim);
  const classProfile = getSocialClassProfile(sim.socialClass);
  const currentHouseLabel = getCurrentHouseLabel(sim);
  const dynClassId =
    sim.dynamicClass ??
    computeDynamicClassId({
      money: sim.money,
      livingPlaceId: sim.livingPlaceId,
      monthlySalary: sim.job?.monthlySalary ?? 0,
      ownedHousesCount: sim.ownedHouses?.length ?? 0,
    });
  const dynClassMeta = getDynamicClassMeta(dynClassId);

  const saGradeLabel = getSouthAfricanGradeLabel(sim.age, sim.schoolProgress);
  const matricLabel =
    sim.matricTier === 'BACHELOR'
      ? "Matric: Bachelor's Pass"
      : sim.matricTier === 'DIPLOMA'
      ? 'Matric: Diploma Pass'
      : sim.matricTier === 'FAILED'
      ? 'Matric: Failed'
      : saGradeLabel ?? 'Early Childhood';

  const isSpecialJob = (j: JobDefinition) =>
    j.sector === 'Entertainment' || j.sector === 'Music' || j.requiredMatric === 'SPECIAL';
  const isDangerousJob = (j: JobDefinition) => j.sector === 'Criminal';

  const jobGroups: {
    id: 'normal' | 'special' | 'danger';
    title: string;
    subtitle: string;
    items: JobDefinition[];
  }[] = [
    {
      id: 'normal',
      title: '💼 Normal Jobs',
      subtitle: '3-Question Interview · Boss likes/hates you (2/3 = 50% callback, 3/3 = hired!)',
      items: SA_JOBS.filter((j) => !isDangerousJob(j) && !isSpecialJob(j)),
    },
    {
      id: 'special',
      title: '🌟 Special / Entertainment Jobs',
      subtitle: 'Audition / Football Trial / Studio Clash — high pay & fame',
      items: SA_JOBS.filter((j) => !isDangerousJob(j) && isSpecialJob(j)),
    },
    {
      id: 'danger',
      title: '⚠️ DANGEROUS JOBS — You can die or go to prison',
      subtitle: 'Street hustle & underworld initiation tests — high cash, high SAPS/death risk',
      items: SA_JOBS.filter((j) => isDangerousJob(j)),
    },
  ];

  const stockPrices = { ...createDefaultStockPrices(), ...(sim.stockPrices ?? {}) };
  const stockValue = SA_STOCKS.reduce(
    (sum, s) => sum + (sim.stockPortfolio?.[s.id] ?? 0) * (stockPrices[s.id] ?? s.basePrice),
    0
  );
  const netWorth =
    sim.money +
    stockValue +
    (sim.ownedCars ?? []).reduce((s, c) => s + Math.round(c.price * 0.8), 0) +
    (sim.ownedHouses ?? []).reduce((s, h) => s + Math.round(h.price * 0.85), 0) +
    (sim.ownedShops ?? []).reduce((s, sh) => s + getBusinessSellQuote(sh).totalPayout, 0);

  const prisonMonthsLeft = sim.prison
    ? Math.max(0, (sim.prison.sentenceMonths ?? 0) - (sim.prison.monthsServed ?? 0))
    : 0;
  const activeLp = ensureLifePathState(sim);
  const activeLpDef = getLifePathDef(activeLp.activePathId);
  const storylineHeader = getActiveLifestyleHeaderData(sim);
  const bizOwnerTitle = getBusinessOwnerHeaderTitle(sim);
  const jobSubtitle = sim.prison?.inPrison
    ? `Prisoner (${prisonMonthsLeft} mo)`
    : activeLpDef
    ? `${activeLpDef.occupationName} | ${activeLpDef.ranks[activeLp.rank - 1]} (${activeLp.xp} XP)`
    : sim.job
    ? sim.job.title
    : bizOwnerTitle
    ? bizOwnerTitle
    : sim.collegeState
    ? `${sim.collegeState.type === 'university' ? 'University' : 'College'} (${sim.collegeState.programName})`
    : sim.age >= 5 && sim.age <= 18 && !sim.schoolDroppedOut
    ? gradeInfo.label
    : sim.age < 5
    ? 'Toddler'
    : sim.exConWatch
    ? 'Unemployed (Ex-Con Watch)'
    : 'Unemployed';
  const unlockedAchievementCount = (sim.unlockedAchievements ?? []).length;
  const totalAchievementCount = SA_ACHIEVEMENTS.length;
  const hasBlockingQueuePopup = Boolean(
    sim.alive &&
      (sim.pendingReportCard ||
        sim.pendingHighSchoolSelection ||
        sim.pendingHighSchoolGrad ||
        sim.pendingChildLunch ||
        sim.pendingLifePathOffer ||
        sim.pendingBabyPrompt ||
        sim.lastBillReceipt ||
        sim.activeFight ||
        sim.activeCopEncounter ||
        sim.activeCourtCase ||
        sim.pendingAttackEncounter ||
        pendingChoiceEntry ||
        resolvedChoiceModal)
  );

  return (
    <div id="mzansi-app-shell" className={`h-[100dvh] flex flex-col overflow-hidden overflow-x-hidden font-sans bg-[#F3F4F6]`}>
      {deathSoundSrc && <audio id="deathSound" src={deathSoundSrc} preload="auto" />}
      <ActionEffectsOverlay />
      {soundToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[56px] left-1/2 -translate-x-1/2 z-[220] pointer-events-none px-3.5 py-1.5 rounded-full bg-[#0A1931]/95 text-white border border-white/25 text-[12px] font-bold shadow-xl whitespace-nowrap"
        >
          {soundToast}
        </div>
      )}
      {toastAchievement && sim.alive && (
        <AchievementToastBanner
          achievement={toastAchievement}
          isBlack={isBlack}
          onOpen={() => {
            setToastAchievement(null);
            setAchievementsOpen(true);
          }}
          onDismiss={() => setToastAchievement(null)}
        />
      )}
      {toastNews && !toastAchievement && sim.alive && (
        <NewsNotificationBanner
          article={toastNews}
          isBlack={isBlack}
          onOpen={(article) => {
            setToastNews(null);
            setOpenedNewsArticle(article);
          }}
          onDismiss={() => setToastNews(null)}
        />
      )}
      <div className="flex-1 max-w-3xl w-full mx-auto flex flex-col min-h-0">
        {activeTab === 'LOG' && (
          <>
            {/* [1] TOP BAR - DARK BLUE #1E3A8A (compact 48px total) */}
        <header className="shrink-0 h-[48px] bg-[#1E3A8A] text-[#FFFFFF] border-b border-[#1E40AF] flex flex-col justify-center">
          {/* Ultra-thin corner bar */}
          <div className="px-2 pt-0.5 flex items-center justify-between text-[9.5px] leading-none">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Menu"
              className="inline-flex items-center gap-0.5 font-extrabold tracking-tight text-white hover:text-white/90"
            >
              <Menu className="w-3 h-3 text-white" />
              <span>MzansiLife</span>
            </button>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAchievementsOpen(true)}
                aria-label="Achievements"
                className="inline-flex items-center gap-0.5 font-bold text-white hover:text-white/90 tabular-nums"
              >
                <Trophy className="w-2.5 h-2.5 text-[#FFD700]" />
                <span>{unlockedAchievementCount}/{totalAchievementCount}</span>
              </button>
              <button
                type="button"
                onClick={() => setMarketplaceOpen(true)}
                className="font-black uppercase tracking-wide text-white hover:text-[#FFD700]"
              >
                {marketplace.saMemberActive ? 'SA MEMBER' : 'MARKETPLACE'}
              </button>
            </div>
          </div>

          {/* Main Compact Header Row */}
          <div className="h-[34px] px-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              aria-label="Character Profile"
              className="flex items-center gap-1.5 min-w-0 flex-1 text-left"
            >
              <div className="relative w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-base leading-none shrink-0">
                {playerEmoji}
                {hasHighAddictionWarning(sim) && (
                  <span
                    title="Addiction High"
                    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-red-500 border border-[#0A1931]"
                  />
                )}
              </div>
              <div className="min-w-0 leading-[1.15]">
                <div className="text-[13px] font-bold text-white truncate flex items-center gap-1">
                  <span aria-hidden="true" className="text-[11px] shrink-0">🇿🇦</span>
                  <span className="truncate">{sim.name}</span>
                </div>
                <div className="text-[10px] font-normal text-white/85 truncate">
                  {jobSubtitle}
                </div>
              </div>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="relative text-right shrink-0 tabular-nums leading-[1.15]">
                {moneyFlash && (
                  <span
                    className={`absolute -left-2 -translate-x-full top-0 px-1.5 py-0.5 rounded-full text-[9.5px] font-black whitespace-nowrap shadow animate-pulse ${
                      moneyFlash.positive ? 'bg-[#22C55E] text-white' : 'bg-[#DC2626] text-white'
                    }`}
                  >
                    {moneyFlash.text}
                  </span>
                )}
                <div className={`text-[13px] font-bold whitespace-nowrap ${sim.money < 0 ? 'text-[#FCA5A5]' : 'text-white'}`}>
                  {formatRand(sim.money)}
                </div>
                <div className="text-[9.5px] text-white/85">Bank Balance</div>
              </div>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                title={isMuted ? 'Sound OFF — Tap to turn ON' : 'Sound ON — Tap to mute'}
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 flex items-center justify-center text-[14px] leading-none shrink-0 transition-transform"
              >
                {isMuted ? '🔇' : '🔊'}
              </button>
            </div>
          </div>
        </header>

        {/* [1b] WALKING HUMAN BANNER - 70px, light blue sky, yellow sun, blue/red houses, green trees */}
        {!(prisonOpen && sim.prison?.inPrison && sim.alive) && (
          <LifeWalkingBanner
            age={sim.age}
            happiness={sim.stats.happiness}
            gender={sim.gender}
            isSick={Boolean(sim.activeSickness)}
            skinTone={sim.appearance?.skinTone}
            careerWorld={activeCareerWorld}
            inPrison={Boolean(sim.prison?.inPrison)}
            equippedVisuals={equippedVisuals}
          />
        )}
          </>
        )}

        {/* [6] DARK BLUE #1E3A8A HEADER BAR FOR OTHER TABS */}
        {!activeJobTrial && activeTab === 'ACTIVITIES' && (
          <div className="px-3 h-[52px] flex items-center justify-between gap-2 shrink-0 bg-[#1E3A8A] text-white">
            <button
              type="button"
              onClick={() => setActiveTab('LOG')}
              aria-label="Close Activities"
              className="w-8 h-8 flex items-center justify-center text-white text-[22px] leading-none font-normal shrink-0 active:opacity-70"
            >
              ×
            </button>
            <h2 className="text-[16px] font-bold tracking-[1px] uppercase truncate text-center flex-1">
              {sim.prison?.inPrison ? 'PRISON ACTIVITIES' : 'ACTIVITIES'}
            </h2>
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[15px] leading-none shrink-0 active:scale-90"
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        )}
        {!activeJobTrial && activeTab === 'ASSETS' && !sim.prison?.inPrison && (
          <div className="px-3 h-[52px] flex items-center justify-between gap-2 shrink-0 bg-[#1E3A8A] text-white">
            <button
              type="button"
              onClick={() => setActiveTab('LOG')}
              aria-label="Close Assets"
              className="w-8 h-8 flex items-center justify-center text-white text-[22px] leading-none font-normal shrink-0 active:opacity-70"
            >
              ×
            </button>
            <h2 className="text-[16px] font-bold tracking-[1px] uppercase truncate text-center flex-1">
              ASSETS
            </h2>
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[15px] leading-none shrink-0 active:scale-90"
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        )}
        {!activeJobTrial &&
          activeTab !== 'LOG' &&
          activeTab !== 'RELATIONSHIPS' &&
          activeTab !== 'ACTIVITIES' &&
          !(activeTab === 'ASSETS' && !sim.prison?.inPrison) && (
          <div className="px-2.5 h-[44px] flex items-center justify-between gap-2 shrink-0 bg-[#1E3A8A] text-white border-b border-[#1E40AF]">
            <button
              type="button"
              onClick={() => setActiveTab('LOG')}
              className="rounded-md bg-white/15 hover:bg-white/25 text-white px-2.5 py-1 text-[11px] font-bold shrink-0"
            >
              ← Life
            </button>
            <h2 className="text-[14px] font-extrabold tracking-wide uppercase truncate text-center flex-1">
              {sim.prison?.inPrison
                ? activeTab === 'ASSETS'
                  ? 'PRISON COMMISSARY'
                  : activeTab === 'JOB' || activeTab === 'SCHOOL'
                  ? 'PRISON JOBS'
                  : activeTab === 'STATS'
                  ? 'INMATE STATS'
                  : 'PRISON ACTIVITIES'
                : activeTab === 'JOB'
                ? 'OCCUPATION'
                : activeTab === 'SCHOOL'
                ? 'SCHOOL'
                : 'PROFILE & STATS'}
            </h2>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[12px] font-bold tabular-nums text-white/90">
                {sim.prison?.inPrison
                  ? formatRand(sim.prison.commissaryMoney ?? 0)
                  : formatRand(sim.money)}
              </span>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[13px] leading-none shrink-0 active:scale-90"
              >
                {isMuted ? '🔇' : '🔊'}
              </button>
            </div>
          </div>
        )}

        {notice && activeTab !== 'LOG' && (
          <div className="px-3 py-1 text-[11px] font-medium bg-[#181B22] text-white border-b border-white/15 shrink-0 flex items-center justify-between gap-2">
            <span className="truncate">{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notice"
              className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 text-[10px] font-black flex items-center justify-center shrink-0"
            >
              ×
            </button>
          </div>
        )}

        {/* COMPACT BITLIFE-STYLE JOB INTERVIEW CARD (single card: Questions -> Score -> Verdict, ZERO stacked popups) */}
        {activeJobTrial && sim.alive && (
          <JobTrialModal
            initialSession={activeJobTrial}
            playerLooks={sim.stats.looks}
            bankBalance={sim.money}
            onComputeVerdict={(finalSession) => {
              const res = completeJobTrial(sim, finalSession);
              pendingTrialResultRef.current = res;
              return {
                hired: res.hired,
                callbackPending: res.callbackPending,
                title: res.hired
                  ? 'HIRED!'
                  : res.callbackPending
                  ? 'CALLBACK'
                  : 'REJECTED',
                msg: res.msg,
                tone: res.tone,
              };
            }}
            onComplete={(finalSession) => {
              const res = pendingTrialResultRef.current ?? completeJobTrial(sim, finalSession);
              pendingTrialResultRef.current = null;
              setActiveJobTrial(null);
              setSim(res.state);
              saveStateImmediately(res.state);
              setActiveTab('LOG');
              setNotice(res.msg);
              if (res.hired) triggerEffect('success');
              else if (res.callbackPending) triggerEffect('popup');
              else triggerEffect('fail');
              scrollLogToBottom(true);
            }}
            onCancel={() => {
              pendingTrialResultRef.current = null;
              setActiveJobTrial(null);
            }}
          />
        )}

        {/* INLINE PRISON PANEL (Between Top Bar and Bottom Nav — hides Life Log + Stats) */}
        {!activeJobTrial && activeTab === 'LOG' && prisonOpen && sim.prison?.inPrison && sim.alive && (
          <PrisonModal
            sim={sim}
            onTabAction={(action: PrisonTabActionId) => {
              const res = performPrisonTabAction(sim, action);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onServeFive={() => {
              const res = servePrisonFiveMonths(sim);
              if (res.state.alive && res.state.prison?.inPrison) {
                setSim(res.state);
                saveStateImmediately(res.state);
                soundFX.playAgeChime();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Prison Sentence Complete',
                resultText: res.msg,
                emoji: '🕊️',
                title: 'Released from Prison!',
                tone: 'milestone',
              });
            }}
            onParole={() => {
              const res = applyForPrisonParole(sim);
              if (res.state.prison?.inPrison) {
                setSim(res.state);
                saveStateImmediately(res.state);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Parole Hearing',
                resultText: res.msg,
                emoji: '🕊️',
                title: 'Parole Granted!',
                tone: 'milestone',
              });
            }}
            onBigJoeChoice={(choice) => {
              const res = resolveBigJoeEncounter(sim, choice);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onSocializeInmate={(inmateId: PrisonInmate['id'], mode: 'talk' | 'befriend' | 'gift') => {
              const res = socializePrisonInmate(sim, inmateId, mode);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onJoinGang={(choice: PrisonGangId | 'Stay Solo') => {
              const res = choosePrisonGang(sim, choice);
              setSim(res.state);
              saveStateImmediately(res.state);
              soundFX.playSuccessChord();
            }}
            onBossJob={(accept: boolean) => {
              const res = resolvePrisonBossJob(sim, accept);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onGangOrder={(fightNow: boolean) => {
              const res = resolvePrisonGangOrder(sim, fightNow);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onEscapeMethod={(method: EscapeMethodId) => {
              const res = attemptPrisonEscapeWithMethod(sim, method);
              if (!res.ok && res.state.prison?.inPrison) {
                setSim(res.state);
                saveStateImmediately(res.state);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Prison Escape',
                resultText: res.msg,
                emoji: '🏃',
                title: 'Escaped Prison! (FUGITIVE)',
                tone: 'milestone',
              });
            }}
            onExtraPrisonAction={(actionId) => {
              const res = performBitlifePrisonExtraAction(sim, actionId);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.escaped || !res.state.prison?.inPrison) {
                setPrisonOpen(false);
                soundFX.playAgeChime();
              } else if (res.tone === 'bad') {
                soundFX.playWarningTone();
              } else {
                soundFX.playSuccessChord();
              }
            }}
            onEscapeGridOutcome={(outcome) => {
              const res = applyBitlifeEscapeGridOutcome(sim, outcome);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (outcome !== 'start') {
                setNotice(res.msg);
              }
              if (outcome === 'escaped') {
                soundFX.playAgeChime();
                window.setTimeout(() => setPrisonOpen(false), 900);
              } else if (!res.ok) {
                soundFX.playWarningTone();
              }
              return { ok: res.ok, msg: res.msg, grid: res.grid };
            }}
            onResolveStoryChoice={(logId: string, choiceId: string) => {
              const nextSim = resolveInlineChoice(sim, logId, choiceId);
              setSim(nextSim);
              saveStateImmediately(nextSim);
              if (!nextSim.prison?.inPrison || !nextSim.alive) {
                setPrisonOpen(false);
                soundFX.playAgeChime();
              } else {
                soundFX.playSuccessChord();
              }
            }}
            onClose={() => setPrisonOpen(false)}
          />
        )}

        {/* [2] LIFE LOG - WHITE CARD ON #F3F4F6, ROUNDED 12px, MAX 80 DOM NODES */}
        {!activeJobTrial && activeTab === 'LOG' && !(prisonOpen && sim.prison?.inPrison && sim.alive) && (
          <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[#F3F4F6] text-[#111827] p-2">
            <main
              ref={logMainRef}
              onScroll={() => {
                if (isLogNearBottom() && hasNewEntriesBelow) {
                  setHasNewEntriesBelow(false);
                }
              }}
              id="lifeLog"
              className="flex-1 min-h-0 overflow-y-auto p-[10px] journal-scroll bg-[#FFFFFF] text-[#000000] text-left rounded-[10px]"
            >
              <div className="pb-1 text-left">
                {!sim.alive && (
                  <div className="mb-3 pb-3 border-b space-y-2 border-slate-200">
                    <p className="text-base font-bold text-[#111827]">
                      Game Over — You died at {ageLabel} 💀
                    </p>
                    <p className="text-sm text-slate-600">
                      Final Money:{' '}
                      <span className="font-mono font-bold text-[#16A34A]">{formatRand(sim.money)}</span> · Career:{' '}
                      {sim.job ? sim.job.title : bizOwnerTitle ?? 'Unemployed'}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setDeathRecapDismissed(false)}
                        className="rounded-full px-3.5 py-1.5 text-xs font-bold bg-slate-900 text-white"
                      >
                        🪦 Back to RIP Screen
                      </button>
                      <button
                        type="button"
                        onClick={handleReincarnateChild}
                        className="rounded-full px-3.5 py-1.5 text-xs font-bold bg-[#22C55E] hover:bg-[#16A34A] text-white"
                      >
                        👶 Reincarnate as Child
                      </button>
                    </div>
                  </div>
                )}

                {(() => {
                  const visibleLogs = sim.logs.slice(Math.max(0, sim.logs.length - visibleLogLimit));
                  const groupedByAge = new Map<number, typeof visibleLogs>();
                  for (const entry of visibleLogs) {
                    const bucket = groupedByAge.get(entry.age);
                    if (bucket) {
                      bucket.push(entry);
                    } else {
                      groupedByAge.set(entry.age, [entry]);
                    }
                  }
                  return Array.from(groupedByAge.entries())
                    .sort((a, b) => b[0] - a[0])
                    .map(([ageYears, items], groupIdx) => (
                      <section key={`age-group-${ageYears}`} className={groupIdx === 0 ? 'mt-0' : 'mt-[15px]'}>
                        <div className="text-[#1e40ff] font-bold text-[17px] leading-[1.3] mb-[2px]">
                          {`Age: ${ageYears} ${ageYears === 1 ? 'year' : 'years'}`}
                        </div>
                        {items.map((entry) => {
                          const strippedEvent = entry.text
                            .replace(/^Age:?\s*\d+\s*(?:years?|months?)(?:[,\s]+\d+\s*months?)?\s*[:\-]\s*/i, '')
                            .replace(/^Age [^:\-]+[:\-]\s*/, '');
                          return (
                            <div
                              key={entry.id}
                              data-storyline-log={entry.isStorylineThread ? 'true' : undefined}
                              className="my-[3px]"
                            >
                              <p className="text-[15px] leading-[1.4] text-[#000000] text-left break-words">
                                <SlangText
                                  text={strippedEvent}
                                  languageMode={languageMode}
                                  darkSurface={false}
                                />
                              </p>
                              {entry.effects && entry.effects.length > 0 && (
                                <div className="mt-0.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[11.5px] font-semibold tabular-nums">
                                  {entry.effects.map((eff, ei) => (
                                    <span
                                      key={`${entry.id}-eff-${ei}`}
                                      className={eff.positive ? 'text-[#16A34A]' : 'text-[#DC2626]'}
                                    >
                                      {eff.label}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </section>
                    ));
                })()}
              </div>
              {sim.logs.length > visibleLogLimit && (
                <button
                  type="button"
                  onClick={() => setVisibleLogLimit((n) => n + 20)}
                  className="w-full mt-2 py-1.5 rounded-[8px] bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[11.5px] font-bold text-[#1E3A8A]"
                >
                  Show older entries ({sim.logs.length - visibleLogLimit} more)
                </button>
              )}
            </main>

            {sim.alive && sim.prison?.inPrison && (
              <div className="shrink-0 mt-2 rounded-[10px] bg-[#FEF2F2] border border-red-200 px-3 py-2 flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-red-700 truncate min-w-0">
                  🔒 Serving sentence ({prisonMonthsLeft} mo left)
                </span>
                <button
                  type="button"
                  disabled={choiceWaiting}
                  onClick={() => {
                    setActiveTab('LOG');
                    setPrisonOpen(true);
                  }}
                  className="rounded-full bg-red-600 hover:bg-red-500 px-3 py-1 text-[11px] font-bold text-white whitespace-nowrap shrink-0"
                >
                  Open Prison
                </button>
              </div>
            )}
            {hasNewEntriesBelow && (
              <button
                type="button"
                onClick={() => scrollLogToBottom(true)}
                className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#1E3A8A] text-white text-[11px] font-bold shadow z-20"
              >
                ↑ New entries
              </button>
            )}
          </div>
        )}

        {(activeTab === 'SCHOOL' && sim.prison?.inPrison && sim.alive) && (
          <PrisonJobsPanel
            sim={sim}
            onAssignJob={(jobId: PrisonJobId) => {
              const res = assignPrisonJob(sim, jobId);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              soundFX.playSuccessChord();
            }}
            onWorkShift={() => {
              const res = workPrisonJobShift(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playCashSound();
            }}
          />
        )}

        {activeTab === 'SCHOOL' && !sim.prison?.inPrison && (
          <BitlifeSchoolPanel
            sim={sim}
            onChangeSchool={(newSchool, schoolType) => {
              const res = changePlayerSchool(sim, newSchool, schoolType);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.agreed) soundFX.playSuccessChord();
              else soundFX.playWarningTone();
              return { agreed: res.agreed, msg: res.msg };
            }}
            onOpenClassmatesInit={() => {
              const updated = ensureSchoolClassmates(sim);
              if (updated !== sim) {
                setSim(updated);
                saveStateImmediately(updated);
              }
            }}
            onInteractClassmate={(cm) => setSelectedClassmate(cm)}
            onDropOut={() => {
              const res = dropOutOfSchool(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              if (res.ok) soundFX.playWarningTone();
              return { ok: res.ok, msg: res.msg };
            }}
            onInteractTeacher={(teacherId, action) => {
              const res = runUniversalAction({
                category: 'school',
                actionId: `teacher_${action}`,
                targetId: teacherId,
              });
              return {
                msg: res.msg,
                tone: res.tone === 'bad' ? ('bad' as const) : ('good' as const),
              };
            }}
            onVisitNurse={() => {
              const res = runUniversalAction({
                category: 'school',
                actionId: 'nurse',
                targetId: 'nurse',
              });
              return {
                msg: res.msg,
                tone: res.tone === 'good' || res.tone === 'milestone' ? ('good' as const) : ('normal' as const),
              };
            }}
            onStudyHarder={() => {
              const res = runUniversalAction({
                category: 'school',
                actionId: 'study',
                targetId: 'school',
              });
              return { msg: res.msg };
            }}
            onPracticeToddlerSkill={(skill) => {
              const res = practiceToddlerSkill(sim, skill);
              setSim(res.state);
              saveStateImmediately(res.state);
              soundFX.playSuccessChord();
              return { msg: res.msg };
            }}
            onOpenOccupation={() => setOccupationHubMode('HUB')}
            onOpenHigherEd={() => setEducationOpen(true)}
            onOpenOffice={(o) => setActiveOffice(o)}
          />
        )}

        {activeTab === 'SCHOOL' && sim.alive && sim.collegeState && !sim.prison?.inPrison && (
          <ClassmatesBottomSection
            sim={sim}
            onSelectClassmate={(cm) => setSelectedClassmate(cm)}
          />
        )}

        {activeTab === 'ASSETS' && sim.prison?.inPrison && sim.alive && (
          <PrisonAssetsPanel
            sim={sim}
            onBuyItem={(itemId) => {
              const res = buyPrisonCatalogItem(sim, itemId);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (!res.ok) soundFX.playWarningTone();
              else soundFX.playCashSound();
            }}
            onFreeSpoon={() => {
              const res = askThaboForFreeSpoon(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (!res.ok) soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onTransferFromBank={(amount, toastOverride) => {
              const res = transferBankToCommissary(sim, amount);
              if (res.ok) {
                setSim(res.state);
                saveStateImmediately(res.state);
                setNotice(toastOverride ?? res.msg);
                soundFX.playCashSound();
              } else {
                soundFX.playWarningTone();
              }
              return { ok: res.ok, msg: res.msg };
            }}
            onWorkShift={() => {
              const res = workPrisonJobShift(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playCashSound();
            }}
            onFamilyVisit={() => {
              const res = performPrisonModeActivity(sim, 'family_visiting');
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playCashSound();
            }}
            onOpenJobs={() => setActiveTab('SCHOOL')}
            onBack={() => setActiveTab('LOG')}
          />
        )}

        {activeTab === 'ASSETS' && !sim.prison?.inPrison && (
          <SimAssetsPanel
            sim={sim}
            isBlack={false}
            onEnterHome={() => setHomeOpen(true)}
            onBuyCar={(car) => {
              const res = buyCarListing(sim, car);
              if (!res.ok) {
                setSim(res.state);
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: `Buy Car (${car.name})`,
                resultText: res.msg,
                emoji: '🚗',
                title: 'Car Purchased!',
                tone: 'good',
              });
            }}
            onBuyHouse={(house) => {
              const res = buyHouseListing(sim, house);
              if (!res.ok) {
                setSim(res.state);
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: `Buy House (${house.name})`,
                resultText: res.msg,
                emoji: '🏠',
                title: 'Property Purchased!',
                tone: 'milestone',
              });
            }}
            onBuyShop={(shop) => {
              const res = buyBusinessListing(sim, shop);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: `Buy Business (${shop.name})`,
                resultText: res.msg,
                emoji: '🏪',
                title: 'Business Acquired!',
                tone: 'milestone',
                returnToLifeLog: true,
              });
            }}
            onStartBuildShop={(shop) => setBuildShopTarget(shop)}
            onOpenBusinessManage={(shopUid) => setManageBusinessUid(shopUid)}
            onSellCar={(carUid) => {
              const res = sellCarListing(sim, carUid);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Sell Car',
                resultText: res.msg,
                emoji: '🚗',
                title: 'Car Sold!',
                tone: 'good',
              });
            }}
            onSellHouse={(houseUid) => {
              const res = sellHouseListing(sim, houseUid);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Sell House',
                resultText: res.msg,
                emoji: '🏠',
                title: 'Property Sold!',
                tone: 'good',
              });
            }}
            onSellShop={(shopUid) => {
              const res = sellBusinessListing(sim, shopUid);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Sell Business',
                resultText: res.msg,
                emoji: '🏪',
                title: 'Business Sold!',
                tone: 'good',
              });
            }}
            onBuyStock={(stockId, qty) => {
              const res = buyStockShares(sim, stockId, qty);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Buy JSE Shares',
                resultText: res.msg,
                emoji: '📈',
                title: 'Shares Purchased!',
                tone: res.tone,
              });
            }}
            onSellStock={(stockId, qty) => {
              const res = sellStockShares(sim, stockId, qty);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: 'Sell JSE Shares',
                resultText: res.msg,
                emoji: '💰',
                title: 'Shares Sold!',
                tone: res.tone,
              });
            }}
            onManageBusiness={(shopUid, action) => {
              const res = manageOwnedBusiness(sim, shopUid, action);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel:
                  action === 'buy_stock'
                    ? 'Buy Business Stock'
                    : action === 'cycle_distributor'
                    ? 'Switch Distributor'
                    : action === 'raise_price'
                    ? 'Adjust Unit Price'
                    : 'Run Business Day',
                resultText: res.msg,
                emoji: '🏪',
                title: 'Business Operations',
                tone: res.tone,
              });
            }}
            onUpdateSim={(nextState, msg) => {
              setSim(nextState);
              saveStateImmediately(nextState);
              if (msg) setNotice(msg);
              soundFX.playCashSound();
            }}
            onOpenOccupation={() => setOccupationHubMode('HUB')}
            onOpenBanking={() => setBankingOpen(true)}
            onOpenInvestments={() => setInvestmentsOpen(true)}
            onOpenShopping={() => setShoppingOpen(true)}
            onOpenBusinessHub={() => setRealWorldHub('business')}
            onOpenLedger={() => setRealWorldHub('ledger')}
            onOpenOffice={(o) => setActiveOffice(o)}
            onOpenSocialMedia={() => setSocialMediaOpen(true)}
          />
        )}

        {activeTab === 'JOB' && sim.prison?.inPrison && sim.alive && (
          <PrisonJobsPanel
            sim={sim}
            onAssignJob={(jobId: PrisonJobId) => {
              const res = assignPrisonJob(sim, jobId);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              soundFX.playSuccessChord();
            }}
            onWorkShift={() => {
              const res = workPrisonJobShift(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playCashSound();
            }}
          />
        )}

        {activeTab === 'JOB' && !sim.prison?.inPrison && (
          <main className="flex-1 min-h-0 overflow-y-auto px-2 py-1 bg-white text-[#000000] journal-scroll">
            {sim.age < 13 ? (
              <div className="py-8 text-center space-y-1.5">
                <p className="text-sm font-bold">Jobs Unlock at Age 13+</p>
                <p className={`text-xs ${mutedText}`}>
                  Teen hustles unlock at Age 13–15, youth jobs at 16–18, and 100+ adult SA careers at Age 18+.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-black/10">
                {sim.prison?.inPrison && (
                  <div className="py-3 flex items-center justify-between gap-2 text-xs text-red-700">
                    <span className="font-bold">🔒 Jobs locked while serving time in Kgosi Mampuru Prison.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('LOG');
                        setPrisonOpen(true);
                      }}
                      className="px-3 py-1 rounded-full bg-[#EF4444] text-white font-bold shrink-0"
                    >
                      Open Cell
                    </button>
                  </div>
                )}

                {sim.age < 18 && !sim.schoolDroppedOut && !sim.prison?.inPrison && (
                  <div className="my-2 px-3 py-2 rounded-[10px] bg-blue-50 border border-blue-200 flex items-center justify-between gap-2">
                    <div className="min-w-0 text-[11.5px] font-semibold text-[#1E3A8A] leading-snug">
                      📚 Focus on School — Good grades unlock better jobs at 18!
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('SCHOOL')}
                      className="shrink-0 px-2.5 py-1 rounded-[8px] bg-[#1E3A8A] text-white text-[11px] font-bold"
                    >
                      School
                    </button>
                  </div>
                )}

                {sim.age >= 18 && sim.schoolDroppedOut && sim.matricTier === 'NONE' && (
                  <div className="my-2 px-3 py-2 rounded-[10px] bg-red-50 border border-red-200 text-[11.5px] font-bold text-[#DC2626]">
                    ⚠️ No Diploma — Many jobs are locked. Get your Golden Diploma in Education.
                  </div>
                )}

                {sim.hasCriminalRecord && (
                  <div className="py-2.5 text-xs text-amber-700 font-semibold">
                    ⚠️ Criminal Record on file — Clean-record Police, Corporate, Law & Medical jobs are locked.
                  </div>
                )}

                {sim.age >= 12 && Boolean(sim.lifePathState?.activePathId) && !isStreetHustlerJob(sim.job) && (
                  <div className="py-3">
                    <LifePathDashboardCard
                      sim={sim}
                      onCompleteTask={(taskId) => {
                        const res = completeLifePathDailyTask(sim, taskId);
                        if (!res.ok) {
                          setNotice(res.msg);
                          soundFX.playWarningTone();
                          return;
                        }
                        setSim(res.state);
                        saveStateImmediately(res.state);
                        setNotice(res.msg);
                        if (res.rankedUp) soundFX.playCashSound();
                        else soundFX.playSuccessChord();
                      }}
                      onLeaveConfirm={() => {
                        const res = leaveLifePathViaMentor(sim);
                        setSim(res.state);
                        saveStateImmediately(res.state);
                        setNotice(res.msg);
                        soundFX.playWarningTone();
                      }}
                      onTriggerMovieEvent={() => {
                        const next = triggerLifePathMovieEvent(sim);
                        setSim(next);
                        saveStateImmediately(next);
                      }}
                      onOpenStreetActions={() => setStreetActionsOpen(true)}
                    />
                  </div>
                )}

                {sim.job && (() => {
                  const careerCounters = ensureActionCounters(sim);
                  const crimCoView = ensureCriminalCompanyState(
                    sim.criminalCompany,
                    sim.name,
                    careerCounters.crimesCommittedCount
                  );
                  const socView = ensureSoccerCareerState(sim.soccerCareer);
                  const handleRunTemplateAction = (act: CareerRowActionDef) => {
                    if (act.kind === 'script_write') {
                      setScriptwriterModal('write_episode');
                      return;
                    }
                    if (act.kind === 'script_create') {
                      setScriptwriterModal('create_show');
                      return;
                    }
                    if (act.kind === 'script_develop') {
                      setScriptwriterModal('develop_script');
                      return;
                    }
                    if (act.kind === 'script_pitch') {
                      setScriptwriterModal('pitch_broadcaster');
                      return;
                    }
                    if (act.kind === 'script_nfvf') {
                      setScriptwriterModal('apply_nfvf');
                      return;
                    }
                    if (act.kind === 'script_catalog') {
                      setScriptwriterModal('my_scripts');
                      return;
                    }
                    if (act.kind === 'work_hard') {
                      const res = workHardAtJob(sim);
                      if (!res.ok) {
                        setNotice(res.msg);
                        soundFX.playWarningTone();
                        return;
                      }
                      finishAction(sim, res.state, {
                        actionLabel: 'Work Hard',
                        resultText: res.msg,
                        emoji: res.promoted ? '🌟' : '💼',
                        title: res.promoted ? 'Promoted at Work!' : 'Worked Hard',
                        tone: res.promoted ? 'milestone' : 'good',
                        returnToLifeLog: true,
                      });
                      return;
                    }
                    if (act.kind === 'ask_raise') {
                      const res = askForRaise(sim);
                      if (res.state === sim) {
                        setNotice(res.msg);
                        soundFX.playWarningTone();
                        return;
                      }
                      finishAction(sim, res.state, {
                        actionLabel: 'Ask for Raise',
                        resultText: res.msg,
                        emoji: res.ok ? '💰' : '😬',
                        title: res.ok ? 'Raise Approved!' : 'Raise Denied',
                        tone: res.ok ? 'milestone' : 'bad',
                        returnToLifeLog: true,
                      });
                      return;
                    }
                    if (act.kind === 'leave') {
                      const res = takeJobLeave(sim);
                      if (!res.ok) {
                        setNotice(res.msg);
                        soundFX.playWarningTone();
                        return;
                      }
                      finishAction(sim, res.state, {
                        actionLabel: 'Take Leave',
                        resultText: res.msg,
                        emoji: '🌴',
                        title: 'Annual Leave',
                        tone: 'good',
                        returnToLifeLog: true,
                      });
                      return;
                    }
                    if (act.kind === 'work_event') {
                      const ev =
                        RANDOM_WORK_EVENTS[Math.floor(Math.random() * RANDOM_WORK_EVENTS.length)];
                      setActiveTab('LOG');
                      scrollLogToBottom();
                      setActiveWorkEvent(ev);
                      return;
                    }
                    if (act.kind === 'quit') {
                      const res = quitCurrentJob(sim);
                      finishAction(sim, res.state, {
                        actionLabel: 'Quit Job',
                        resultText: res.msg,
                        emoji: '📦',
                        title: 'Left Job',
                        tone: 'normal',
                        returnToLifeLog: true,
                      });
                      return;
                    }
                    const res = startCareerTemplateAction(sim, act.id);
                    if (!res.ok) {
                      setNotice(res.msg);
                      soundFX.playWarningTone();
                      return;
                    }
                    closeAllModals(false);
                    setActiveTab('LOG');
                    setSim(res.state);
                    saveStateImmediately(res.state);
                    scrollLogToBottom();
                    if (res.isRoutine) {
                      setNotice(res.msg);
                      soundFX.playSuccessChord();
                    } else {
                      setNotice(null);
                      soundFX.playEventAlert();
                    }
                  };

                  return (
                    <div>
                      <CareerBitlifeView
                        sim={sim}
                        isBlack={false}
                        mutedText={mutedText}
                        activeCareerWorld={activeCareerWorld}
                        activeLpDef={activeLpDef ?? null}
                        crimCo={crimCoView}
                        socState={socView}
                        showOtherJobs={showOtherJobs}
                        onToggleOtherJobs={() => setShowOtherJobs((v) => !v)}
                        onOpenBossOffice={() => setActiveOffice('boss')}
                        onOpenCareerOffice={() => setActiveOffice('career')}
                        onOpenModal={(kind) => setScriptwriterModal(kind)}
                        onRunTemplateAction={handleRunTemplateAction}
                        onOpenLifePathHub={() => setStreetActionsOpen(true)}
                        onOpenCrimeCompany={() => setSyndicateCompanyOpen(true)}
                        onOpenSoccerCareer={() => setSoccerCareerOpen(true)}
                        onOpenUniversity={() => setEducationOpen(true)}
                        onOpenCourses={() => setCoursesOpen(true)}
                        onStreetAction={(payload) => {
                          const next = structuredClone(sim);
                          const comp = ensureCriminalCompanyState(
                            next.criminalCompany,
                            next.name,
                            next.actionCounters?.crimesCommittedCount ?? 0
                          );
                          comp.startedAge = comp.startedAge ?? next.age;
                          const prevRank = getStreetRank(comp.reputation);
                          if (payload.moneyDelta) next.money += payload.moneyDelta;
                          if (payload.companyCashDelta) comp.companyCash = Math.max(0, comp.companyCash + payload.companyCashDelta);
                          if (payload.heatDelta) comp.heat = Math.max(0, Math.min(100, comp.heat + payload.heatDelta));
                          if (payload.repDelta) comp.reputation = Math.max(0, Math.min(100, comp.reputation + payload.repDelta));
                          if (payload.stockDelta) comp.stockUnits = Math.max(0, comp.stockUnits + payload.stockDelta);
                          if (payload.happyDelta) next.stats.happiness = Math.max(0, Math.min(100, next.stats.happiness + payload.happyDelta));
                          if (payload.plugStatus) comp.plugStatus = payload.plugStatus;
                          if (payload.rivalStatus) comp.rivalStatus = payload.rivalStatus;
                          const newRank = getStreetRank(comp.reputation);
                          const ageLbl = formatAgeLabel(next.age, next.months);
                          next.logs.push({
                            id: `log_street_act_${Date.now()}`,
                            age: next.age,
                            months: next.months,
                            text: `${ageLbl}: ${payload.logText}`,
                            tone: payload.tone === 'bad' ? 'bad' : 'good',
                          });
                          if (newRank.level > prevRank.level) {
                            next.logs.push({
                              id: `log_street_rank_${Date.now() + 1}`,
                              age: next.age,
                              months: next.months,
                              text: `${ageLbl}: 🎉 RANK UP! You are now ${newRank.title.toUpperCase()} (${comp.reputation}/100 Rep)! ${newRank.unlockHighlights.join(' • ')}`,
                              tone: 'milestone',
                            });
                          }
                          next.criminalCompany = comp;
                          setSim(next);
                          saveStateImmediately(next);
                          setNotice(payload.toast);
                          if (payload.tone === 'bad') soundFX.playWarningTone();
                          else soundFX.playCashSound();
                          return { newRank: newRank.level > prevRank.level ? newRank : null };
                        }}
                        onHireStreetCrew={(role) => {
                          const res = performCriminalCompanyAction(sim, { type: 'hire_crew', role });
                          const nextState: SimState = res.ok
                            ? {
                                ...res.state,
                                logs: [
                                  ...res.state.logs,
                                  {
                                    id: `log_syn_hire2_${Date.now()}`,
                                    age: res.state.age,
                                    months: res.state.months,
                                    text: `${formatAgeLabel(res.state.age, res.state.months)}: 👥 ${res.msg}`,
                                    tone: 'good',
                                  },
                                ],
                              }
                            : res.state;
                          setSim(nextState);
                          saveStateImmediately(nextState);
                          setNotice(res.msg);
                          if (!res.ok) soundFX.playWarningTone();
                          else soundFX.playSuccessChord();
                          return { ok: res.ok, msg: res.msg };
                        }}
                        onFireStreetCrew={(role) => {
                          const res = performCriminalCompanyAction(sim, { type: 'fire_crew', role });
                          const nextState: SimState = {
                            ...res.state,
                            logs: [
                              ...res.state.logs,
                              {
                                id: `log_syn_fire2_${Date.now()}`,
                                age: res.state.age,
                                months: res.state.months,
                                text: `${formatAgeLabel(res.state.age, res.state.months)}: 👥 ${res.msg}`,
                                tone: 'normal',
                              },
                            ],
                          };
                          setSim(nextState);
                          saveStateImmediately(nextState);
                          setNotice(res.msg);
                        }}
                        onLeaveTheStreets={() => {
                          const res = quitCurrentJob(sim);
                          const next = structuredClone(res.state);
                          if (next.criminalCompany) {
                            // Keep Rep, clear turf, crew & stock per user spec!
                            next.criminalCompany.territoryId = 'township_corner';
                            next.criminalCompany.stockUnits = 0;
                            next.criminalCompany.crew = {
                              runner: 0,
                              lookout: 0,
                              seller: 0,
                              enforcer: 0,
                              driver: 0,
                            };
                            next.criminalCompany.founded = false;
                            next.criminalCompany.heat = Math.max(0, Math.round(next.criminalCompany.heat * 0.4));
                          }
                          next.logs.push({
                            id: `log_leave_streets_${Date.now()}`,
                            age: next.age,
                            months: next.months,
                            text: `${formatAgeLabel(next.age, next.months)}: 🚪 You left the streets to go legit. Your turf, crew, and stock are gone, though your street rep stays.`,
                            tone: 'normal',
                          });
                          setSim(next);
                          saveStateImmediately(next);
                          setNotice('Left the streets — going legit.');
                          soundFX.playSuccessChord();
                        }}
                      />
                    </div>
                  );
                })()}

                {!sim.job && (
                <div className="py-2.5 flex items-center justify-between text-xs flex-wrap gap-2">
                  <div>
                    <span className="font-bold">{matricLabel}</span>
                    {sim.activeCourse && (
                      <div className="text-[11px] text-blue-700 font-semibold">
                        📖 Studying: {sim.activeCourse.name} ({sim.activeCourse.monthsCompleted}/{sim.activeCourse.durationMonths}mo)
                      </div>
                    )}
                    {!sim.activeCourse && (sim.completedCourses?.length ?? 0) > 0 && (
                      <div className={`text-[11px] ${moneyGreen}`}>
                        🎓 {sim.completedCourses!.length}/{SA_COURSES.length} Qualifications earned
                      </div>
                    )}
                    {sim.pendingJobCallback && (
                      <div className="text-[11px] text-amber-700 font-semibold">
                        📞 Callback pending from {sim.pendingJobCallback.bossName} on next +5 MONTHS!
                      </div>
                    )}
                    {sim.lastTaxReceipt && (
                      <div className="text-[11px] text-indigo-700 font-semibold tabular-nums">
                        🧾 Latest SARS Tax: {formatRand(sim.lastTaxReceipt.payeTax + sim.lastTaxReceipt.businessTax)} · Career Total {formatRand(sim.totalTaxesPaid ?? 0)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`font-mono tabular-nums ${mutedText}`}>
                      Smarts {sim.stats.smarts}% · Looks {sim.stats.looks}%
                    </span>
                    <button
                      type="button"
                      disabled={Boolean(sim.prison?.inPrison)}
                      onClick={() => setLivingSocietyConfig({ category: 'EMPLOYMENT' })}
                      className={`px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        sim.prison?.inPrison ? `border ${borderHairline} opacity-40` : subtleBtn
                      }`}
                    >
                      🌍 Work Actions
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(sim.prison?.inPrison)}
                      onClick={() => setOccupationHubMode('HUB')}
                      className={`px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        sim.prison?.inPrison ? `border ${borderHairline} opacity-40` : subtleBtn
                      }`}
                    >
                      💼 Occupation
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(sim.prison?.inPrison)}
                      onClick={() => setEducationOpen(true)}
                      className={`px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        sim.prison?.inPrison ? `border ${borderHairline} opacity-40` : subtleBtn
                      }`}
                    >
                      🎓 Education
                    </button>
                    <button
                      type="button"
                      onClick={() => setPoliticsOpen(true)}
                      className={`px-2.5 py-1 text-[11px] font-bold transition-colors ${subtleBtn}`}
                    >
                      🏛️ Politics &amp; SARS
                    </button>
                  </div>
                </div>
                )}

                {/* Street Hustler Syndicate + Soccer & Football Manager Career Hubs (only when browsing jobs) */}
                {!sim.job && (() => {
                  const counters = ensureActionCounters(sim);
                  const hustlerRank = getStreetHustlerRankInfo(counters.crimesCommittedCount);
                  const syndicate = ensureCriminalCompanyState(
                    sim.criminalCompany,
                    sim.name,
                    counters.crimesCommittedCount
                  );
                  const soccer = ensureSoccerCareerState(sim.soccerCareer);
                  const canShowSyndicate =
                    sim.age >= 14 &&
                    (syndicate.unlocked ||
                      syndicate.founded ||
                      counters.crimesCommittedCount >= 1);
                  const canShowSoccer =
                    Boolean(marketplace.owned.soccer_star) ||
                    (sim.age >= 12 &&
                      (soccer.unlocked ||
                        soccer.active ||
                        sim.lifePathState?.activePathId === 'soccer_player' ||
                        (counters.soccerPlayedCount ?? 0) > 0 ||
                        counters.soccerGoalsCount > 0));

                  if (!canShowSyndicate && !canShowSoccer) return null;
                  return (
                    <div className="py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {canShowSyndicate && (
                        <button
                          type="button"
                          onClick={() => setSyndicateCompanyOpen(true)}
                          className="rounded-2xl border border-amber-400/35 bg-amber-500/10 hover:bg-amber-500/20 p-3 text-left transition-colors space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black text-amber-300">
                              🕶️ {syndicate.founded ? syndicate.companyName : 'My Street Syndicate'}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200">
                              {syndicate.founded ? 'Manage' : syndicate.unlocked ? 'Launch!' : `${counters.crimesCommittedCount}/5`}
                            </span>
                          </div>
                          <div className={`text-[11px] ${mutedText}`}>
                            {hustlerRank.tier > 0
                              ? `${hustlerRank.title} · Crimes ${counters.crimesCommittedCount}`
                              : `Street Hustler Tier · ${counters.crimesCommittedCount} crimes`}
                          </div>
                        </button>
                      )}

                      {canShowSoccer && (
                        <button
                          type="button"
                          onClick={() => {
                            if (marketplace.owned.soccer_star && !soccer.active) {
                              setActivePackHubId('soccer_star');
                              return;
                            }
                            if (!soccer.unlocked && !soccer.active) {
                              const unlocked = unlockOrStartSoccerTrial(sim);
                              setSim(unlocked.state);
                              saveStateImmediately(unlocked.state);
                            }
                            setSoccerCareerOpen(true);
                          }}
                          className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 hover:bg-emerald-500/20 p-3 text-left transition-colors space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-black text-emerald-300">
                              ⚽ {soccer.active ? `${soccer.clubName} (${soccer.position})` : 'Soccer Star · Try Out for Team'}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200">
                              {soccer.active ? `Rank ${soccer.rank}/8` : 'TRY OUT'}
                            </span>
                          </div>
                          <div className={`text-[11px] ${mutedText}`}>
                            {soccer.active
                              ? `${soccer.leagueName} · ${soccer.seasonGoals}G ${soccer.seasonAssists}A`
                              : marketplace.owned.soccer_star
                              ? 'Try out for Kaizer Chiefs, Orlando Pirates or Mamelodi Sundowns'
                              : `Trial Goal: Diski ${counters.soccerPlayedCount ?? 0}/10 · Goals ${counters.soccerGoalsCount}/15 · Train ${counters.trainingCount}/10`}
                          </div>
                        </button>
                      )}
                    </div>
                  );
                })()}

                {(!sim.job || showOtherJobs) && (
                  <>
                    {/* Sector Filter Bar across all 100+ jobs */}
                    <div className="py-2 flex items-center gap-1.5 overflow-x-auto journal-scroll">
                      {(
                        [
                          'ALL',
                          'Teen & Youth',
                          'Entertainment',
                          'Music',
                          'Technology',
                          'Trades',
                          'Healthcare',
                          'Public Service',
                          'Politics',
                          'Business',
                          'Education',
                          'Transport',
                          'Sport',
                          'Agriculture',
                          'Hospitality',
                          'Community',
                          'Criminal',
                        ] as const
                      ).map((sector) => {
                        const active = jobSectorFilter === sector;
                        return (
                          <button
                            key={sector}
                            type="button"
                            onClick={() => setJobSectorFilter(sector)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                              active
                                ? 'bg-[#0A1931] text-white'
                                : `border ${borderHairline} ${mutedText}`
                            }`}
                          >
                            {sector === 'ALL' ? `All (${SA_JOBS.length})` : sector}
                          </button>
                        );
                      })}
                    </div>

                    {(jobSectorFilter === 'ALL'
                      ? jobGroups
                      : [
                          {
                            id: jobSectorFilter === 'Criminal' ? ('danger' as const) : ('normal' as const),
                            title: `${jobSectorFilter} Sector`,
                            subtitle: 'Filtered SA career tracks & rank progressions',
                            items: SA_JOBS.filter((j) => j.sector === jobSectorFilter),
                          },
                        ]
                    ).map((group) => {
                      const isDangerGroup = group.id === 'danger';
                      return (
                        <div
                          key={group.title}
                          className={`py-3 space-y-2 ${
                            isDangerGroup
                              ? 'my-2 px-3 rounded-2xl bg-[#2A0B0E]/85 border border-red-500/40 text-red-50'
                              : ''
                          }`}
                        >
                          <div>
                            <h4 className={`text-xs font-bold ${isDangerGroup ? 'text-red-300' : ''}`}>
                              {group.title} ({group.items.length})
                            </h4>
                            <p className={`text-[11px] ${isDangerGroup ? 'text-red-200/75' : mutedText}`}>
                              {group.subtitle}
                            </p>
                          </div>
                          <div
                            className={`divide-y ${
                              isDangerGroup
                                ? 'divide-red-400/20'
                                : 'divide-black/10'
                            }`}
                          >
                            {group.items.map((job) => {
                              const unlockedPackId = isJobPackOwnedForJobId(marketplace, job.id, job.sector);
                              const hasGrad = !sim.schoolDroppedOut && (sim.matricTier !== 'NONE' || sim.age >= 18);
                              const avail = getJobAvailability(job, sim.age, hasGrad);
                              const packUnlocked = Boolean(unlockedPackId && marketplace.owned[unlockedPackId]);
                              const eligible =
                                (avail.unlocked || packUnlocked) &&
                                (isJobEligible(sim, job) || packUnlocked);
                              const isCurrent = sim.job?.id === job.id;
                              const courseDef = job.requiredCourseId ? getCourseById(job.requiredCourseId) : undefined;
                              const actionText = isCurrent
                                ? 'Active'
                                : !avail.unlocked && !packUnlocked
                                ? avail.label ?? '🔒 18+'
                                : !eligible
                                ? 'Locked'
                                : isDangerousJob(job)
                                ? 'Test'
                                : isSpecialJob(job)
                                ? 'Trial'
                                : 'Interview';
                              return (
                                <div
                                  key={job.id}
                                  className={`py-2.5 px-1 flex items-center justify-between gap-3 ${
                                    !avail.unlocked && !packUnlocked
                                      ? 'bg-[#F3F4F6] text-[#9CA3AF]'
                                      : !eligible
                                      ? 'opacity-50'
                                      : ''
                                  }`}
                                >
                                  <div className={`min-w-0 ${!avail.unlocked && !packUnlocked ? 'grayscale' : ''}`}>
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-sm font-semibold">
                                        {isStorylineCareerJob(job.id) ? '🎬 ' : ''}
                                        {job.title}
                                      </span>
                                      {isStorylineCareerJob(job.id) && (
                                        <span className="rounded-full bg-[#FF2D78]/20 border border-[#FF2D78]/45 px-2 py-0.2 text-[10px] font-black text-pink-200">
                                          🎬 Storyline Life
                                        </span>
                                      )}
                                      <span className={`text-xs font-mono font-bold tabular-nums ${!avail.unlocked && !packUnlocked ? 'text-[#9CA3AF]' : moneyGreen}`}>
                                        {job.salaryRangeLabel ?? `${formatRand(job.monthlySalary)}/mo`}
                                      </span>
                                      <span className={`text-[11px] font-mono ${isDangerGroup ? 'text-red-200/70' : mutedText}`}>
                                        · {job.hoursPerWeek}h/wk
                                      </span>
                                    </div>
                                    <div className={`text-xs truncate ${isDangerGroup ? 'text-red-200/75' : mutedText}`}>
                                      {job.workplace}
                                    </div>
                                    {(courseDef ||
                                      (job.requiredQualIds && job.requiredQualIds.length > 0) ||
                                      job.cleanRecordRequired ||
                                      job.requiredSmarts ||
                                      job.requiredLooks) && (
                                      <div className={`text-[10.5px] flex flex-wrap gap-2 pt-0.5 ${isDangerGroup ? 'text-red-200/75' : mutedText}`}>
                                        {job.requiredQualIds && job.requiredQualIds.length > 0 && (
                                          <span>
                                            🎓{' '}
                                            {job.requiredQualIds
                                              .map((qid) => getQualificationById(qid)?.name ?? qid)
                                              .join(' or ')}
                                          </span>
                                        )}
                                        {courseDef && !(job.requiredQualIds && job.requiredQualIds.length > 0) && (
                                          <span>🎓 {courseDef.name}</span>
                                        )}
                                        {job.cleanRecordRequired && <span>🧹 Clean Record</span>}
                                        {job.requiredSmarts && <span>🧠 {job.requiredSmarts}% Smarts</span>}
                                        {job.requiredLooks && <span>✨ {job.requiredLooks}% Looks</span>}
                                      </div>
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    disabled={isCurrent || !sim.alive || (avail.unlocked && !eligible)}
                                    onClick={() => {
                                      if (!avail.unlocked && !packUnlocked) {
                                        setLockedJobPopup({
                                          title: job.title,
                                          reason: avail.reason ?? 'You must be 18 to apply for this job.',
                                        });
                                        return;
                                      }
                                      if (sim.job) {
                                        setNotice('Quit your current job first before applying for another!');
                                        soundFX.playWarningTone();
                                        return;
                                      }
                                      if (job.id === 'street_hustler_boss') {
                                        const res = foundCriminalCompany(
                                          sim,
                                          `${sim.name.split(' ')[0]} Street Hustle`
                                        );
                                        setSim(res.state);
                                        saveStateImmediately(res.state);
                                        setNotice(res.msg);
                                        setSyndicateCompanyOpen(true);
                                        soundFX.playCashSound();
                                        return;
                                      }
                                      setActiveJobTrial(
                                        createJobTrialSession(
                                          { ...job, sector: job.sector ?? 'Community' },
                                          sim.stats.looks
                                        )
                                      );
                                    }}
                                    className={`min-h-[38px] px-3 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                                      isCurrent || !eligible
                                        ? `border ${borderHairline} opacity-45 cursor-not-allowed`
                                        : isDangerGroup
                                        ? 'border border-red-400/50 text-red-100 hover:bg-red-500 hover:text-white'
                                        : subtleBtn
                                    }`}
                                  >
                                    {job.id === 'street_hustler_boss' && !isCurrent ? 'Own Boss' : actionText}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    {/* Moved from Job Detail to bottom of Occupation List */}
                    <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] mt-2">
                      <button
                        type="button"
                        onClick={() => setScriptwriterModal('career_history')}
                        className="w-full min-h-[48px] px-2 flex items-center justify-between text-left bg-white hover:bg-slate-50"
                      >
                        <div>
                          <div className="text-[13.5px] font-bold text-[#000000]">
                            🗂️ Career History ({sim.careerHistory?.length ?? 0})
                          </div>
                          <div className="text-[11.5px] text-slate-500">
                            View past roles &amp; peak salaries
                          </div>
                        </div>
                        <span className="text-slate-400 font-bold">&rsaquo;</span>
                      </button>
                      {sim.age >= 18 && !sim.prison?.inPrison && (
                        <button
                          type="button"
                          onClick={() => setEducationOpen(true)}
                          className="w-full min-h-[48px] px-2 flex items-center justify-between text-left bg-white hover:bg-slate-50"
                        >
                          <div>
                            <div className="text-[13.5px] font-bold text-[#000000]">
                              🎓 University &amp; TVET College
                            </div>
                            <div className="text-[11.5px] text-slate-500">
                              Study for higher-paying careers
                            </div>
                          </div>
                          <span className="text-slate-400 font-bold">&rsaquo;</span>
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </main>
        )}

        {activeTab === 'ACTIVITIES' && sim.prison?.inPrison && sim.alive && (
          <PrisonActivitiesPanel
            sim={sim}
            onActivity={(actId: PrisonModeActivityId) => {
              const res = performPrisonModeActivity(sim, actId);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onOpenPrisonScreen={() => {
              setActiveTab('LOG');
              setPrisonOpen(true);
            }}
            onAttemptEscape={(method: EscapeMethodId) => {
              const res = attemptPrisonEscapeWithMethod(sim, method);
              if (res.ok && !res.state.prison?.inPrison) {
                setActiveTab('LOG');
                finishAction(sim, res.state, {
                  actionLabel: 'Prison Escape!',
                  resultText: res.msg,
                  emoji: '🏃',
                  title: 'ESCAPED PRISON!',
                  tone: 'milestone',
                });
                return;
              }
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              soundFX.playWarningTone();
            }}
            onOpenMovieStories={scrollToLatestStoryline}
          />
        )}

        {activeTab === 'ACTIVITIES' && !sim.prison?.inPrison && (
          <SimActivitiesPanel
            sim={sim}
            isBlack={false}
            onRunActivity={(act) => {
              runUniversalAction({
                category: 'activity',
                actionId: act.id,
                targetId: act.id,
                extraLabel: act.name,
                cost: act.cost,
              });
            }}
            onTriggerStoryActivity={handleTriggerStoryActivity}
            onOpenFight={() => handleStartFight()}
            onOpenWeaponsShop={() => setWeaponsOpen(true)}
            onOpenGangs={() => setGangsOpen(true)}
            onOpenDrugs={() => setDrugsOpen(true)}
            onTriggerDatingDrama={() => handleTriggerDynamic('dating')}
            onOpenPrison={() => {
              setActiveTab('LOG');
              setPrisonOpen(true);
            }}
            onOpenCourses={() => setEducationOpen(true)}
            onOpenRobbery={() => setRobberyRacingTab('robbery')}
            onOpenRacing={() => setRobberyRacingTab('racing')}
            onOpenCinema={() => setCinemaHotelTab('cinema')}
            onOpenHotels={() => setCinemaHotelTab('hotel')}
            onOpenCasino={() => setCasinoOpen(true)}
            onOpenFootball={() => setFootballOpen(true)}
            onOpenLiving={() => setLivingOpen(true)}
            onOpenPeople={() => setActiveTab('RELATIONSHIPS')}
            onOpenLocations={() => {
              setInitialLocationInteraction(null);
              setLocationOpen(true);
            }}
            onOpenAchievements={() => setAchievementsOpen(true)}
            onOpenLivingSociety={(cat = 'RECOMMENDED') =>
              setLivingSocietyConfig({ category: cat })
            }
            onOpenRealWorldHub={(kind) => setRealWorldHub(kind)}
            onOpenOffice={(o) => setActiveOffice(o)}
            onOpenMovieStories={scrollToLatestStoryline}
            onOpenStreetActions={() => setStreetActionsOpen(true)}
            onOpenTuckShop={() => setTuckShopOpen(true)}
            onStartRehab={() => {
              const res = startRehabProgram(sim);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(`🏥 ${res.msg}`);
              soundFX.playSuccessChord();
              setActiveTab('LOG');
              scrollLogToBottom();
            }}
            onAttendNA={() => {
              const res = attendNAMeeting(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(`🤝 ${res.msg}`);
              soundFX.playSuccessChord();
              setActiveTab('LOG');
              scrollLogToBottom();
            }}
          />
        )}

        {activeTab === 'RELATIONSHIPS' && sim.alive && sim.prison?.inPrison && (
          <PrisonRelationshipsPanel
            sim={sim}
            onInteract={(relId: PrisonRelationshipPerson['id'], action) => {
              const res = interactWithPrisonRelationship(sim, relId, action);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              if (res.tone === 'bad') soundFX.playWarningTone();
              else soundFX.playSuccessChord();
            }}
            onClose={() => setActiveTab('LOG')}
          />
        )}

        {activeTab === 'RELATIONSHIPS' && sim.alive && !sim.prison?.inPrison && (
          <PeopleModal
            mode="panel"
            sim={sim}
            onBitlifeAction={(personId: string, action: BitlifePersonActionId) => {
              const res = runUniversalAction({
                category: 'person',
                actionId: action,
                targetId: personId,
              });
              return {
                ok: res.ok,
                title: res.isRoutine ? 'Routine Moment' : 'Interactive Scene',
                msg: res.msg,
                tone: res.tone,
                badges: [],
                babyBorn: false,
              };
            }}
            onRevengeAction={(personId, action) => {
              const res = resolveRevengeContactAction(sim, personId, action);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel:
                  action === 'apologise'
                    ? 'Apologise to Avenger'
                    : action === 'pay_family'
                    ? 'Pay Family Compensation'
                    : 'Confront Avenger',
                resultText: res.msg,
                emoji: action === 'fight_avenger' ? '👊' : action === 'pay_family' ? '💸' : '🕊️',
                title: 'Revenge Feud',
                tone: res.tone,
              });
            }}
            onRelationshipAction={(personId: string, action: RelationshipActionId) => {
              runUniversalAction({
                category: 'rel_action',
                actionId: action,
                targetId: personId,
              });
            }}
            onMeetNewPerson={(kind = 'Friend') => {
              const res = meetNewPerson(sim, kind);
              if (!res.ok) {
                setNotice(res.msg);
                soundFX.playWarningTone();
                return;
              }
              finishAction(sim, res.state, {
                actionLabel: kind === 'Date' ? 'Find a Date' : 'Meet New Person',
                resultText: res.msg,
                emoji: kind === 'Date' ? '💘' : '👋',
                title: kind === 'Date' ? 'Potential Date!' : 'New Connection!',
                tone: res.tone,
              });
            }}
            onDeepRelationshipAction={(personId, action) => {
              const res = runUniversalAction({
                category: 'deep_rel',
                actionId: action,
                targetId: personId,
              });
              return { ok: res.ok, msg: res.msg };
            }}
            onOpenSocietyActions={(personId, category) => {
              setLivingSocietyConfig({ category, targetContactId: personId });
            }}
            onOpenFamilyLife={() => setFamilyLifeOpen(true)}
            onClose={() => setActiveTab('LOG')}
          />
        )}

        {activeTab === 'STATS' && (
          <main className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4 bg-[#0F1219] text-white journal-scroll">
            <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4 flex items-center gap-3.5">
              {sim.appearance ? (
                <div className="rounded-full ring-2 ring-[#22D3EE]/60 overflow-hidden shrink-0">
                  <CharacterPortrait
                    appearance={sim.appearance}
                    age={sim.age}
                    gender={sim.gender}
                    happiness={sim.stats.happiness}
                    inPrison={Boolean(sim.prison?.inPrison)}
                    alive={sim.alive}
                    careerWorld={activeCareerWorld}
                    equippedVisuals={equippedVisuals}
                    size="sm"
                  />
                </div>
              ) : (
                <span className="text-4xl">{playerEmoji}</span>
              )}
              <div className="min-w-0 flex-1">
                <div className="text-lg font-black text-[#22D3EE] truncate">{sim.name}</div>
                <div className="text-xs text-white/75">
                  {sim.gender} · {ageLabel} · {jobSubtitle}
                </div>
                <div className="text-xs font-mono font-bold text-emerald-400 mt-0.5">
                  Cash: {formatRand(sim.money)} · Net Worth: {formatRand(netWorth)}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-white/75">Core Stats</div>
              {statMeters.map((m) => (
                <div key={m.label} className="flex items-center gap-2 text-xs">
                  <span className="w-[90px] shrink-0 font-bold text-white/95">
                    {m.emoji} {m.label}
                  </span>
                  <div className="flex-1 h-[13px] rounded-[2px] bg-[#23272E] overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-300 ease-out ${m.barColor}`}
                      style={{ width: `${m.value}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-bold tabular-nums text-white">{m.value}%</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-white/60">Social Class</span>
                <span className="font-bold">{dynClassMeta.emoji} {dynClassMeta.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Housing</span>
                <span className="font-bold">{currentHouseLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Education</span>
                <span className="font-bold">{matricLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Movie Storylines</span>
                <span className="font-bold text-[#FACC15]">
                  {(sim.completedMovieStories ?? []).length} / 50 Completed
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Achievements</span>
                <span className="font-bold">{unlockedAchievementCount} / {totalAchievementCount}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-white/10">
                <span className="text-white/60">Audit Heat</span>
                <span className={`font-mono font-bold ${(sim.heat ?? 0) >= 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {sim.heat ?? 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Trading Skill</span>
                <span className="font-mono font-bold text-cyan-300">{sim.tradingSkill ?? 0}/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Broker License</span>
                <span className={`font-bold ${sim.brokerLicenseRevoked ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {sim.brokerLicenseRevoked ? 'Revoked' : 'Active'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Criminal Record</span>
                <span className="font-bold">{(sim.jailCount ?? 0) > 0 ? `${sim.jailCount}x Arrest` : 'Clean'}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-white/10">
                <span className="text-white/60">Rolling Skill</span>
                <span className={`font-mono font-bold ${getRollingSkillTier(sim.rollingSkill ?? 0).color}`}>
                  {sim.rollingSkill ?? 0}/100 ({getRollingSkillTier(sim.rollingSkill ?? 0).label})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Airtime</span>
                <span className="font-mono font-bold text-sky-300">R{sim.airtime ?? 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Smoking Addiction</span>
                <span className={`font-mono font-bold ${(sim.smokingAddiction ?? 0) >= 40 ? 'text-rose-400' : 'text-amber-300'}`}>
                  {sim.smokingAddiction ?? 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Drug Addiction</span>
                <span className={`font-mono font-bold ${(sim.drugAddiction ?? 0) >= 40 ? 'text-rose-400' : 'text-amber-300'}`}>
                  {sim.drugAddiction ?? 0}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => setEditNameOpen(true)}
                className="rounded-xl bg-white/10 hover:bg-white/20 py-2.5 text-xs font-bold disabled:opacity-40"
              >
                ✏️ Edit Name
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => setFamilyTreeOpen(true)}
                className="rounded-xl bg-[#0A1931] hover:bg-[#0F2340] py-2.5 text-xs font-bold disabled:opacity-40"
              >
                🌳 Family Tree
              </button>
              <button
                type="button"
                onClick={() => setAchievementsOpen(true)}
                className="col-span-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 py-2.5 text-xs font-bold text-amber-200"
              >
                🏆 Achievements
              </button>
            </div>
          </main>
        )}

        {/* [3] STATS SECTION - PURE BLACK #000000 WITH FLAT COLOR-CODED BAR GRAPHS */}
        {!activeJobTrial && activeTab === 'LOG' && !(prisonOpen && sim.prison?.inPrison && sim.alive) && (
          <section className="px-3 py-2 border-t border-[#1F2937] shrink-0 bg-[#000000] text-[#FFFFFF]">
            <div className="space-y-1.5">
              {statMeters.map((m) => (
                <div key={m.label} className="flex items-center gap-2.5 text-[12.5px] leading-none">
                  <span className="w-[94px] shrink-0 font-bold text-[#FFFFFF] flex items-center justify-between pr-0.5">
                    <span>{m.label}</span>
                    <span aria-hidden="true" className="text-[13px]">{m.emoji}</span>
                  </span>
                  <div className="flex-1 h-[13px] rounded-[2px] overflow-hidden bg-[#23272E]">
                    <div
                      className={`h-full transition-[width] duration-300 ease-out ${m.barColor}`}
                      style={{ width: `${m.value}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-bold text-[#FFFFFF] tabular-nums shrink-0 text-[12.5px]">
                    {m.value}%
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* [4] BOTTOM NAV BAR - DARK BLUE #1E3A8A, WHITE ACTIVE / #BFDBFE INACTIVE, BIG 72px GREEN + AGE BUTTON */}
        <nav className="border-t text-white grid grid-cols-5 items-center h-[58px] px-1 shrink-0 relative z-30 bg-[#1E3A8A] border-[#1E40AF]">
          {/* 1. School / Job */}
          <button
            type="button"
            onClick={() => {
              setPrisonOpen(false);
              if (!sim.prison?.inPrison && ((sim.age <= 18 && !sim.schoolDroppedOut) || Boolean(sim.collegeState))) {
                setActiveTab((t) => (t === 'SCHOOL' ? 'LOG' : 'SCHOOL'));
              } else {
                setActiveTab((t) => (t === 'JOB' ? 'LOG' : 'JOB'));
              }
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 ${
              activeTab === 'SCHOOL' || activeTab === 'JOB'
                ? 'text-[#FFFFFF]'
                : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            {(sim.age <= 18 && !sim.schoolDroppedOut) || Boolean(sim.collegeState) ? (
              <GraduationCap className="w-5 h-5" />
            ) : (
              <Briefcase className="w-5 h-5" />
            )}
            <span className="text-[11px] font-semibold leading-none">
              {sim.prison?.inPrison
                ? 'Prison'
                : (sim.age <= 18 && !sim.schoolDroppedOut) || Boolean(sim.collegeState)
                ? 'School'
                : 'Job'}
            </span>
          </button>

          {/* 2. Assets */}
          <button
            type="button"
            onClick={() => {
              setPrisonOpen(false);
              closeAllModals(false);
              setActiveTab((t) => (t === 'ASSETS' ? 'LOG' : 'ASSETS'));
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 ${
              activeTab === 'ASSETS' ? 'text-[#FFFFFF]' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <Wallet className="w-5 h-5" />
            <span className="text-[11px] font-semibold leading-none">Assets</span>
          </button>

          {/* 3. Center BIG GREEN 76px + GROW Age Button (border 4px white, shadow) */}
          <div className="flex items-center justify-center relative">
            {!sim.alive ? (
              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart life"
                className="w-[76px] h-[76px] -mt-[34px] rounded-full bg-[#FF2D78] hover:bg-[#e6246a] border-[4px] border-[#FFFFFF] shadow-[0_4px_12px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center text-white active:scale-90 transition-transform relative z-50"
              >
                <RotateCcw className="w-6 h-6" />
                <span className="text-[10px] font-black leading-none mt-0.5">NEW</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={agingLoading || hasBlockingQueuePopup || Boolean(activeJobTrial)}
                onClick={() => {
                  if (hasBlockingQueuePopup || activeJobTrial || agingLoading) return;
                  setPrisonOpen(false);
                  setActiveTab('LOG');
                  handleAgeUp();
                }}
                aria-label="GROW Age"
                className={`w-[76px] h-[76px] -mt-[34px] rounded-full border-[4px] border-[#FFFFFF] shadow-[0_4px_12px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center text-white transition-transform duration-150 relative z-50 ${
                  hasBlockingQueuePopup || activeJobTrial
                    ? 'bg-[#22C55E] cursor-not-allowed opacity-50 pointer-events-none'
                    : agingLoading
                    ? 'bg-[#22C55E] scale-90 opacity-80 pointer-events-none'
                    : 'bg-[#22C55E] hover:bg-[#16A34A] active:scale-90'
                }`}
              >
                <span className="text-[28px] font-bold leading-none">+</span>
                <span className="text-[13px] font-bold tracking-[1px] leading-none mt-[2px]">
                  GROW
                </span>
                <span className="text-[11px] font-medium opacity-90 leading-none mt-[1px]">
                  Age
                </span>
              </button>
            )}
          </div>

          {/* 4. Relationships */}
          <button
            type="button"
            disabled={!sim.alive}
            onClick={() => {
              setPrisonOpen(false);
              setActiveTab((t) => (t === 'RELATIONSHIPS' ? 'LOG' : 'RELATIONSHIPS'));
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 disabled:opacity-40 ${
              activeTab === 'RELATIONSHIPS' ? 'text-[#FFFFFF]' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[11px] font-semibold leading-none">Relationships</span>
          </button>

          {/* 5. Activities */}
          <button
            type="button"
            onClick={() => {
              setPrisonOpen(false);
              setActiveTab((t) => (t === 'ACTIVITIES' ? 'LOG' : 'ACTIVITIES'));
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 ${
              activeTab === 'ACTIVITIES' ? 'text-[#FFFFFF]' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <Drama className="w-5 h-5" />
            <span className="text-[11px] font-semibold leading-none">Activities</span>
          </button>
        </nav>
      </div>

      {/* HAMBURGER MENU MODAL */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Main Menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-start bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[290px] h-full bg-[#12141A] border-r border-white/15 p-4 text-white flex flex-col gap-3 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/15">
              <div className="flex items-center gap-2 min-w-0">
                <OfficialBrandLogo className="w-7 h-7 rounded-md bg-black shrink-0" />
                <span className="text-lg font-black text-[#FACC15] truncate">MzansiLife</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close Menu"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5 text-sm font-bold">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setMarketplaceOpen(true);
                }}
                className="w-full rounded-xl bg-[#FF3B30] hover:bg-[#E0352B] text-white px-3.5 py-2.5 text-left shadow-sm"
              >
                🛒 MzansiLife Marketplace
              </button>
              <button
                type="button"
                disabled={!sim.alive || Boolean(sim.prison?.inPrison)}
                onClick={() => {
                  setMenuOpen(false);
                  setEducationOpen(true);
                }}
                className="w-full rounded-xl bg-[#0A2A4A] hover:bg-[#0E3A66] text-white px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🎓 Education
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveTab('LOG');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left"
              >
                📜 Life Log
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setActiveTab('STATS');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left"
              >
                📊 Stats &amp; Profile (Full Screen)
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setEditNameOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                ✏️ Edit Name
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setFamilyTreeOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🌳 Family Tree (Gen {sim.generation ?? 1})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setAchievementsOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left"
              >
                🏆 Achievements ({unlockedAchievementCount} / {totalAchievementCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setWorldOpen(true);
                }}
                className="w-full rounded-xl bg-[#0A1931] hover:bg-[#0F2340] border border-cyan-400/25 text-cyan-100 px-3.5 py-2.5 text-left"
              >
                🌍 Mzansi World &amp; Relocation
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setBankingOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🏦 SA Banking App (7 Banks)
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setInvestmentsOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                📊 Live Markets (240 Assets)
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setShoppingOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🛍️ Clothing &amp; SA Groceries
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setPoliticsOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left"
              >
                🏛️ Politics, Elections &amp; Taxes
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setSocialMediaOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                📱 Social Media (TikTok, IG, FB, WA)
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setLivingOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🏠 Housing &amp; Living
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setRealWorldHub('music');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🎵 Music Studio &amp; Gigs
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setRealWorldHub('business');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🏢 Entrepreneurship &amp; Tenders
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setRealWorldHub('travel');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                ✈️ Travel (165+ Countries) &amp; Home Affairs
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setRealWorldHub('minigames');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🎮 40 Mini-Games Arcade
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setRealWorldHub('ledger');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                📒 Financial Ledger
              </button>
              <button
                type="button"
                disabled={!sim.alive}
                onClick={() => {
                  setMenuOpen(false);
                  setRealWorldHub('syndicates');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🕶️ Organised Crime Syndicates
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSettingsOpen(true);
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left"
              >
                ⚙️ Settings &amp; Death Sound
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left"
              >
                {isMuted ? '🔇 Unmute Sound' : '🔊 Mute Sound'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleRestart();
                }}
                className="w-full rounded-xl bg-[#FF2D78]/20 hover:bg-[#FF2D78]/35 border border-[#FF2D78]/40 text-pink-200 px-3.5 py-2.5 text-left"
              >
                🔄 Start New Life
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULL PROFILE & TRAITS SCREEN */}
      {infoOpen && (
        <ProfileModal
          sim={sim}
          netWorth={netWorth}
          jobLabel={jobSubtitle}
          onEditProfile={() => {
            setInfoOpen(false);
            setEditNameOpen(true);
          }}
          onViewLifeLog={() => {
            setInfoOpen(false);
            setActiveTab('LOG');
          }}
          onViewSkills={() => {
            setInfoOpen(false);
            setActiveTab('STATS');
          }}
          onOpenFamilyTree={() => {
            setInfoOpen(false);
            setFamilyTreeOpen(true);
          }}
          onOpenAchievements={() => {
            setInfoOpen(false);
            setAchievementsOpen(true);
          }}
          onStartRehab={() => {
            const res = startRehabProgram(sim);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(`🏥 ${res.msg}`);
            soundFX.playSuccessChord();
            setInfoOpen(false);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
          onAttendNA={() => {
            const res = attendNAMeeting(sim);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(`🤝 ${res.msg}`);
            soundFX.playSuccessChord();
          }}
          onClose={() => setInfoOpen(false)}
        />
      )}

      {/* ADDICTION / ANGER CRASH-OUT / RELAPSE STORY EVENT */}
      {sim.pendingAddictionEvent && sim.alive && (
        <AddictionStoryModal
          event={sim.pendingAddictionEvent}
          onChoose={(choiceId) => {
            const ev = sim.pendingAddictionEvent!;
            const res = resolveAddictionStoryChoice(sim, ev, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {/* FAMILY LIFE & HOUSEHOLD INTELLIGENCE HUB */}
      {familyLifeOpen && sim.alive && (
        <FamilyLifeModal
          sim={sim}
          onUpdateSim={(next, msg) => {
            setSim(next);
            saveStateImmediately(next);
            if (msg) setNotice(msg);
          }}
          onClose={() => setFamilyLifeOpen(false)}
        />
      )}

      {/* DYNAMIC DOMESTIC EVENT MODAL (ONLY WHEN NO HIGHER-PRIORITY ADDICTION MODAL) */}
      {sim.familyLife?.pendingDomesticEvent && !sim.pendingAddictionEvent && sim.alive && (
        <DomesticEventModal
          event={sim.familyLife.pendingDomesticEvent}
          onChoose={(choiceId) => {
            const ev = sim.familyLife!.pendingDomesticEvent!;
            const res = resolveDomesticEventChoice(sim, ev, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {choiceBoxOpen && (
        <SocialChoiceBox
          contacts={ensureContacts(sim)}
          playerMoney={sim.money}
          playerAge={sim.age}
          initialPersonId={socialInitialPersonId}
          feedback={socialFeedback}
          onAction={handleSocialAction}
          onClose={() => {
            setChoiceBoxOpen(false);
            setSocialInitialPersonId(undefined);
          }}
        />
      )}

      {peopleOpen && sim.alive && (
        <PeopleModal
          sim={sim}
          onBitlifeAction={(personId: string, action: BitlifePersonActionId) => {
            const res = runUniversalAction({
              category: 'person',
              actionId: action,
              targetId: personId,
            });
            return {
              ok: res.ok,
              title: res.isRoutine ? 'Routine Moment' : 'Interactive Scene',
              msg: res.msg,
              tone: res.tone,
              badges: [],
              babyBorn: false,
            };
          }}
          onRevengeAction={(personId, action) => {
            const res = resolveRevengeContactAction(sim, personId, action);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel:
                action === 'apologise'
                  ? 'Apologise to Avenger'
                  : action === 'pay_family'
                  ? 'Pay Family Compensation'
                  : 'Confront Avenger',
              resultText: res.msg,
              emoji: action === 'fight_avenger' ? '👊' : action === 'pay_family' ? '💸' : '🕊️',
              title: 'Revenge Feud',
              tone: res.tone,
            });
          }}
          onRelationshipAction={(personId: string, action: RelationshipActionId) => {
            runUniversalAction({
              category: 'rel_action',
              actionId: action,
              targetId: personId,
            });
          }}
          onMeetNewPerson={(kind = 'Friend') => {
            const res = meetNewPerson(sim, kind);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: kind === 'Date' ? 'Find a Date' : 'Meet New Person',
              resultText: res.msg,
              emoji: kind === 'Date' ? '💘' : '👋',
              title: kind === 'Date' ? 'Potential Date!' : 'New Connection!',
              tone: res.tone,
            });
          }}
          onDeepRelationshipAction={(personId, action) => {
            const res = runUniversalAction({
              category: 'deep_rel',
              actionId: action,
              targetId: personId,
            });
            return { ok: res.ok, msg: res.msg };
          }}
          onOpenSocietyActions={(personId, category) => {
            setPeopleOpen(false);
            setLivingSocietyConfig({ category, targetContactId: personId });
          }}
          onOpenFamilyLife={() => {
            setPeopleOpen(false);
            setFamilyLifeOpen(true);
          }}
          onClose={() => setPeopleOpen(false)}
        />
      )}

      {locationOpen && sim.alive && (
        <LocationExploreModal
          sim={sim}
          initialInteraction={initialLocationInteraction}
          onSelectChoice={(interaction, choiceId) => {
            const res = resolveLocationInteractionChoice(sim, interaction, choiceId);
            finishAction(sim, res.state, {
              actionLabel: interaction.title,
              resultText: res.msg,
              emoji: getPersonEmoji(interaction.npcRace, interaction.npcGender),
              title: interaction.title,
              tone: res.tone,
              character: {
                name: interaction.npcName,
                gender: interaction.npcGender,
                age: Math.max(18, sim.age),
                race: interaction.npcRace,
                personality: 'Normal',
                appearance: {
                  skinTone:
                    interaction.npcRace === 'White'
                      ? '#F1C27D'
                      : interaction.npcRace === 'Coloured' || interaction.npcRace === 'Indian'
                      ? '#C68B59'
                      : '#5C3824',
                  hairColor: '#1C1917',
                  hairStyle: interaction.npcGender === 'Female' ? 'long' : 'fade',
                  hasGlasses: false,
                },
              },
            });
          }}
          onClose={() => {
            setLocationOpen(false);
            setInitialLocationInteraction(null);
          }}
        />
      )}

      {lockedJobPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Job Locked"
          onClick={() => setLockedJobPopup(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[88%] max-w-[330px] rounded-[16px] bg-white text-[#111827] p-4 shadow-xl space-y-2.5 text-center"
          >
            <div className="text-[16px] font-bold">🔒 Locked</div>
            <p className="text-[13px] text-[#374151] leading-snug">
              {lockedJobPopup.reason}
            </p>
            <p className="text-[11.5px] text-[#6B7280]">
              Focus on school for now. You are {sim.age} — {Math.max(0, 18 - sim.age)} years left until 18.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              {sim.age < 18 && (
                <button
                  type="button"
                  onClick={() => {
                    setLockedJobPopup(null);
                    setActiveTab('SCHOOL');
                  }}
                  className="w-full h-[46px] rounded-[10px] bg-[#2563EB] text-white text-[14px] font-bold"
                >
                  Back to School
                </button>
              )}
              <button
                type="button"
                onClick={() => setLockedJobPopup(null)}
                className="w-full h-[44px] rounded-[10px] bg-white border border-[#111827] text-[#111827] text-[14px] font-bold"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {drivingLicensePopupOpen && sim.alive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Driving License"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
        >
          <div className="w-[88%] max-w-[330px] rounded-[16px] bg-white text-[#111827] p-4 shadow-xl space-y-2.5 text-center">
            <div className="text-[16px] font-bold">🚗 Driving License</div>
            <p className="text-[13px] text-[#374151] leading-snug">
              It&apos;s time to take your driving test. Will you take it?
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const passChance = sim.stats.smarts > 60 ? 0.8 : 0.45;
                  const passed = Math.random() < passChance;
                  const next = structuredClone(sim);
                  next.logs.push({
                    id: `log_dl_${Date.now()}`,
                    age: next.age,
                    months: next.months,
                    text: passed
                      ? `${formatAgeLabel(next.age, next.months)}: 🚗 I passed my driving test and got my license!`
                      : `${formatAgeLabel(next.age, next.months)}: 🚗 I failed my driving test. I can try again later.`,
                    tone: passed ? 'milestone' : 'bad',
                  });
                  setSim(next);
                  saveStateImmediately(next);
                  setDrivingLicensePopupOpen(false);
                  setNotice(passed ? '🚗 Passed driving test!' : 'Failed driving test.');
                  triggerEffect(passed ? 'success' : 'fail');
                }}
                className="w-full h-[46px] rounded-[10px] bg-[#22C55E] text-white text-[14px] font-bold"
              >
                Take the test
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = structuredClone(sim);
                  next.logs.push({
                    id: `log_dl_skip_${Date.now()}`,
                    age: next.age,
                    months: next.months,
                    text: `${formatAgeLabel(next.age, next.months)}: I couldn't be bothered to get a driving license. (Available under Activities → Licenses later.)`,
                    tone: 'normal',
                  });
                  setSim(next);
                  saveStateImmediately(next);
                  setDrivingLicensePopupOpen(false);
                }}
                className="w-full h-[44px] rounded-[10px] bg-white border border-[#111827] text-[#111827] text-[14px] font-bold"
              >
                No, never mind
              </button>
            </div>
          </div>
        </div>
      )}

      {activeWorkEvent && sim.alive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeWorkEvent.title}
          onClick={() => setActiveWorkEvent(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-[24px] bg-[#141418]/95 border-[0.5px] border-white/20 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.85)] space-y-3"
          >
            <div className="text-center space-y-1">
              <div className="text-4xl leading-none">{activeWorkEvent.emoji}</div>
              <h3 className="text-base font-bold text-white">{activeWorkEvent.title}</h3>
              <p className="text-xs text-white/75 leading-relaxed">{activeWorkEvent.description}</p>
            </div>
            <div className="flex flex-col gap-2">
              {activeWorkEvent.choices.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    const res = resolveRandomWorkEvent(sim, activeWorkEvent, ch.id);
                    finishAction(sim, res.state, {
                      actionLabel: activeWorkEvent.title,
                      resultText: res.msg,
                      emoji: activeWorkEvent.emoji,
                      title: activeWorkEvent.title,
                      tone: res.tone,
                      returnToLifeLog: true,
                    });
                  }}
                  className="w-full rounded-[16px] bg-white/[0.08] hover:bg-white/15 border border-white/15 px-3.5 py-2.5 text-left text-xs font-semibold text-white transition-all active:scale-[0.98]"
                >
                  {ch.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {socialMediaOpen && sim.alive && !(activeTab === 'ASSETS' && sim.prison?.inPrison) && (
        <SocialMediaModal
          sim={sim}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onFinishTikTokAction={dismissResultAndReturnToLife}
          onClose={() => setSocialMediaOpen(false)}
        />
      )}

      {editNameOpen && sim.alive && (
        <NameEditModal
          currentName={sim.name}
          onSave={handleRenameCharacter}
          onClose={() => setEditNameOpen(false)}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          theme={theme}
          isMuted={isMuted}
          deathSound={deathSound}
          customDeathSoundUrl={customDeathSoundUrl}
          languageMode={languageMode}
          regionOverride={regionOverride}
          effectiveRegion={effectiveRegion}
          rewardedAdsRemaining={0}
          onChangeLanguage={(mode) => {
            setLanguageMode(mode);
            saveLanguageMode(mode);
            setNotice(
              mode === 'en_simple'
                ? '🌍 Language: English (Simple) — inline SA slang hints enabled.'
                : '🇿🇦 Language: English (SA) — tap (?) anytime for slang meanings.'
            );
          }}
          onChangeRegionOverride={(nextRegion) => {
            setRegionOverride(nextRegion);
            saveRegionOverride(nextRegion);
            const eff = resolveEffectiveRegion(nextRegion);
            const pricing = getLocalizedMemberPricing(eff);
            setNotice(
              `📍 Store Region: ${pricing.flag} ${pricing.regionLabel} · ${SA_MEMBER_TITLE} is ${pricing.monthlyLabel}`
            );
          }}
          onWatchCashAd={() => {}}
          onToggleTheme={() => setTheme((t) => (t === 'black' ? 'white' : 'black'))}
          onToggleMute={handleToggleMute}
          onSelectDeathSound={handleSelectDeathSound}
          onChangeCustomDeathSoundUrl={handleChangeCustomDeathSoundUrl}
          onTestDeathSound={playDeathSound}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {familyTreeOpen && sim.alive && (
        <DeathRecapModal
          sim={sim}
          initialView="tree"
          moneyEarned={moneyEarned}
          deathSound={deathSound}
          customDeathSoundUrl={customDeathSoundUrl}
          onSelectDeathSound={handleSelectDeathSound}
          onChangeCustomDeathSoundUrl={handleChangeCustomDeathSoundUrl}
          onPlayDeathSound={playDeathSound}
          onRestartNewLife={handleRestart}
          onReincarnateChild={handleReincarnateChild}
          onClose={() => setFamilyTreeOpen(false)}
        />
      )}

      {!sim.alive && !resolvedChoiceModal && !deathRecapDismissed && (
        <DeathRecapModal
          sim={sim}
          initialView="recap"
          moneyEarned={moneyEarned}
          deathSound={deathSound}
          customDeathSoundUrl={customDeathSoundUrl}
          onSelectDeathSound={handleSelectDeathSound}
          onChangeCustomDeathSoundUrl={handleChangeCustomDeathSoundUrl}
          onPlayDeathSound={playDeathSound}
          onRestartNewLife={handleRestart}
          onReincarnateChild={handleReincarnateChild}
          rewardedAdsRemaining={0}
          onViewLifeLog={() => {
            setActiveTab('LOG');
            setDeathRecapDismissed(true);
          }}
          onClose={() => setDeathRecapDismissed(true)}
        />
      )}

      {birthModalOpen && sim.alive && (
        <BirthClassModal
          sim={sim}
          onSelectLook={(tone, race) => setSim((prev) => setPlayerLook(prev, tone, race))}
          onSelectStartingAge={(age, months) =>
            setSim((prev) => setStartingAge(prev, age, months))
          }
          onStartLife={handleDismissBirth}
        />
      )}

      {weaponsOpen && sim.alive && (
        <WeaponsShopModal
          sim={sim}
          onBuyOrEquip={(w) => {
            const res = buyOrEquipWeapon(sim, w);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Weapon (${w.name})`,
              resultText: res.msg,
              emoji: w.emoji,
              title: 'Weapon Ready',
              tone: 'good',
            });
          }}
          onClose={() => setWeaponsOpen(false)}
        />
      )}

      {gangsOpen && sim.alive && (
        <GangsModal
          sim={sim}
          contacts={ensureContacts(sim)}
          onJoinGang={(gang) => {
            const res = joinGang(sim, gang);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Join Gang (${gang.name})`,
              resultText: res.msg,
              emoji: gang.emoji,
              title: 'Joined Crew',
              tone: 'bad',
            });
          }}
          onCreateCustomGang={(name) => {
            const res = createCustomGang(sim, name);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Create Gang (${name})`,
              resultText: res.msg,
              emoji: '👑',
              title: 'Gang Created',
              tone: 'milestone',
            });
          }}
          onRecruitFriend={(person) => {
            const res = recruitFriendToGang(sim, person);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Recruit ${person.name}`,
              resultText: res.msg,
              emoji: '🤝',
              title: 'Crew Expanded',
              tone: 'good',
            });
          }}
          onStartGangWar={() => handleStartFight({ isGangWar: true })}
          onGangHustle={() => {
            const res = runGangHustle(sim);
            if (res.state === sim) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Gang Hustle',
              resultText: res.msg,
              emoji: '💸',
              title: 'Street Hustle',
              tone: res.ok ? 'good' : 'bad',
            });
          }}
          onLeaveGang={() => {
            const res = leaveGang(sim);
            if (res.state === sim) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Leave Gang',
              resultText: res.msg,
              emoji: '🕊️',
              title: 'Left Gang',
              tone: 'normal',
            });
          }}
          onClose={() => setGangsOpen(false)}
        />
      )}

      {drugsOpen && sim.alive && (
        <DrugsModal
          sim={sim}
          onBuyDrug={(d) => {
            const res = buyDrugItem(sim, d);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Buy ${d.name}`,
              resultText: res.msg,
              emoji: d.emoji,
              title: 'Stash Updated',
              tone: 'bad',
            });
          }}
          onUseDrug={(d) => {
            const res = useDrugItem(sim, d);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Use ${d.name}`,
              resultText: res.msg,
              emoji: d.emoji,
              title: 'Street Risk',
              tone: 'bad',
            });
          }}
          onSellDrug={(d) => {
            const res = sellDrugItem(sim, d);
            if (res.state === sim) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Sell ${d.name}`,
              resultText: res.msg,
              emoji: d.emoji,
              title: 'Street Sale',
              tone: res.ok ? 'good' : 'bad',
            });
          }}
          onTriggerDrugStory={() => handleTriggerDynamic('drug')}
          onRehab={() => {
            const res = rehabFromDrugs(sim);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Drug Rehab',
              resultText: res.msg,
              emoji: '🏥',
              title: 'Rehab Session',
              tone: 'good',
            });
          }}
          onOpenHome={() => setHomeOpen(true)}
          onOpenTuckShop={() => setTuckShopOpen(true)}
          onClose={() => setDrugsOpen(false)}
        />
      )}

      {sim.activeFight && sim.alive && (
        <FightModal
          playerName={sim.name}
          session={sim.activeFight}
          equippedWeapon={getWeaponById(sim.equippedWeapon)}
          hasGang={Boolean(sim.gang)}
          onMove={(move) => {
            const isGunShot = move === 'weapon' && sim.equippedWeapon === 'gun';
            const isMeleeHit =
              move === 'punch' || move === 'kick' || move === 'tackle' || (move === 'weapon' && !isGunShot);
            const next = stepFightTurn(sim, move);
            setSim(next);
            if (isGunShot) {
              triggerEffect('shoot');
            } else if (isMeleeHit) {
              triggerEffect('punch');
            } else {
              soundFX.playClick();
            }
            if (next.activeFight?.finished) {
              window.setTimeout(() => {
                if (next.activeFight?.outcome === 'lose') triggerEffect('fail');
                else triggerEffect('success');
              }, isGunShot ? 280 : 120);
            }
          }}
          onFinishFight={() => {
            const outcome = sim.activeFight?.outcome;
            const res = finishFightSession(sim);
            finishAction(sim, res.state, {
              actionLabel: 'Street Fight',
              resultText: res.msg,
              emoji: outcome === 'win' ? '🏆' : outcome === 'escaped' ? '🏃' : '🤕',
              title:
                outcome === 'win'
                  ? 'Fight Won!'
                  : outcome === 'escaped'
                  ? 'Escaped Fight'
                  : 'Fight Over',
              tone: outcome === 'lose' ? 'bad' : 'good',
            });
          }}
        />
      )}

      {sim.activeCopEncounter && sim.alive && (
        <CopEncounterModal
          sim={sim}
          onChooseCopOption={(choiceId) => {
            const next = resolveCopChoice(sim, choiceId);
            setSim(next);
            if (!next.alive || next.activeCopEncounter?.resolvedOutcome === 'arrested') {
              triggerEffect('fail');
            } else {
              triggerEffect('success');
            }
          }}
          onDismiss={() => {
            const next = dismissCopEncounter(sim);
            closeAllModals(false);
            setSim(next);
            saveStateImmediately(next);
            if (!next.activeCourtCase) {
              setActiveTab('LOG');
              scrollLogToBottom();
            }
          }}
        />
      )}

      {sim.activeCourtCase && !sim.activeCopEncounter && sim.alive && (
        <CourtModal
          sim={sim}
          onSelectLawyer={(tier) => {
            const res = selectCourtLawyer(sim, tier);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playAgeChime();
          }}
          onAnswerQuestion={(answerId) => {
            const next = answerCourtQuestion(sim, answerId);
            setSim(next);
            saveStateImmediately(next);
            if (next.activeCourtCase?.verdict === 'guilty') {
              soundFX.playWarningTone();
            } else if (next.activeCourtCase?.verdict === 'not_guilty') {
              soundFX.playSuccessChord();
            } else {
              soundFX.playAgeChime();
            }
          }}
          onFinishVerdict={() => {
            const res = finishCourtVerdict(sim);
            if (res.state.prison?.inPrison) {
              closeAllModals(false);
              setSim(res.state);
              saveStateImmediately(res.state);
              setActiveTab('LOG');
              setPrisonOpen(true);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'High Court Verdict',
              resultText: res.msg,
              emoji: '⚖️',
              title: 'NOT GUILTY!',
              tone: 'milestone',
            });
          }}
        />
      )}

      {/* PrisonModal is now rendered inline between Top Bar and Bottom Nav */}

      {educationOpen && sim.alive && (
        <EducationModal
          sim={sim}
          onEnrollSchool={(schoolId: BitlifeEducationId, major?: string) => {
            const res = enrollInBitlifeEducation(sim, schoolId, major);
            if (!res.ok) {
              soundFX.playWarningTone();
              return { ok: false, msg: res.msg };
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
            return { ok: true, msg: res.msg };
          }}
          onOpenSaCourses={() => {
            setEducationOpen(false);
            setCoursesOpen(true);
          }}
          onOpenCampusEnrollment={() => {
            setEducationOpen(false);
            const next = { ...sim, pendingHighSchoolGrad: true };
            setSim(next);
            saveStateImmediately(next);
          }}
          onClose={() => setEducationOpen(false)}
        />
      )}

      {marketplaceOpen && (
        <MarketplaceModal
          marketplace={marketplace}
          region={effectiveRegion}
          rewardedAdsRemaining={0}
          onWatchCashAd={() => {}}
          onToggleSaMember={(active) => {
            const nextMp = setSaMemberActive(marketplace, active);
            setMarketplace(nextMp);
            saveMarketplaceState(nextMp);
            soundFX.playCashSound();
            const pricing = getLocalizedMemberPricing(effectiveRegion);
            setNotice(
              active
                ? `SA MEMBER ACTIVE - No Ads (${pricing.monthlyLabel}).`
                : 'SA Member subscription cancelled. Ads may appear normally.'
            );
          }}
          onPlayCareer={(item: MarketplaceItemDef) => {
            setMarketplaceOpen(false);
            setActivePackHubId(item.id);
            soundFX.playSuccessChord();
          }}
          onClose={() => setMarketplaceOpen(false)}
        />
      )}

      {activePackHubId && (
        <PackCareerHubModal
          itemId={activePackHubId}
          sim={sim}
          marketplace={marketplace}
          region={effectiveRegion}
          onRunAction={(actionId) => {
            const res = performPackCareerAction(sim, actionId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok || res.tone === 'bad') soundFX.playWarningTone();
            else soundFX.playCashSound();
            return { ok: res.ok, msg: res.msg, tone: res.tone };
          }}
          onOpenSoccerModal={() => {
            setActivePackHubId(null);
            setSoccerCareerOpen(true);
          }}
          onOpenAssetsTab={() => {
            setActivePackHubId(null);
            setActiveTab('ASSETS');
          }}
          onOpenSocialMedia={() => {
            setActivePackHubId(null);
            setSocialMediaOpen(true);
          }}
          onOpenDrugs={() => {
            setActivePackHubId(null);
            if (sim.alive && sim.age >= 13) setDrugsOpen(true);
            else setNotice('🌿 Dealer & Stash unlocks at Age 13+.');
          }}
          onOpenSyndicate={() => {
            setActivePackHubId(null);
            setSyndicateCompanyOpen(true);
          }}
          onOpenGangs={() => {
            setActivePackHubId(null);
            setGangsOpen(true);
          }}
          onOpenJobsTab={(sector) => {
            setActivePackHubId(null);
            setActiveTab('JOB');
            setShowOtherJobs(true);
            setJobSectorFilter((sector as JobSectorId | 'ALL') || 'ALL');
          }}
          onOpenLifeLog={() => {
            setActivePackHubId(null);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
          onClose={() => setActivePackHubId(null)}
        />
      )}

      {sim.pendingReportCard && sim.alive && (
        <ReportCardModal
          report={sim.pendingReportCard}
          onContinue={() => {
            const next = dismissReportCard(sim);
            setSim(next);
            saveStateImmediately(next);
            soundFX.playAgeChime();
          }}
        />
      )}

      {sim.pendingHighSchoolSelection && !sim.pendingReportCard && sim.alive && (
        <HighSchoolSelectionModal
          sim={sim}
          grade7Average={sim.pendingHighSchoolSelection.grade7Average}
          onSelect={(hsId: HighSchoolOptionId) => {
            const res = selectHighSchoolOption(sim, hsId);
            if (!res.ok) {
              soundFX.playWarningTone();
              return { ok: false, msg: res.msg };
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
            setNotice(res.msg);
            return { ok: true, msg: res.msg };
          }}
          onClose={() => {
            const next = { ...sim, pendingHighSchoolSelection: null };
            setSim(next);
            saveStateImmediately(next);
          }}
        />
      )}

      {sim.pendingHighSchoolGrad && !sim.pendingReportCard && sim.alive && (
        <HighSchoolGradModal
          sim={sim}
          onStartUniversity={(major) => {
            const next = startCollegeOrUniversity(sim, 'university', major);
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('LOG');
            scrollLogToBottom();
            soundFX.playSuccessChord();
          }}
          onStartCollege={(program) => {
            const next = startCollegeOrUniversity(sim, 'college', program);
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('LOG');
            scrollLogToBottom();
            soundFX.playSuccessChord();
          }}
          onSkipToJob={() => {
            const next = resolveHighSchoolSkipOrGap(sim, 'skip');
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('JOB');
            setShowOtherJobs(true);
            soundFX.playAgeChime();
          }}
          onGapYear={() => {
            const next = resolveHighSchoolSkipOrGap(sim, 'gap');
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('LOG');
            scrollLogToBottom();
            soundFX.playSuccessChord();
          }}
        />
      )}

      {sim.pendingCollegeLifeMenu && sim.collegeState && sim.alive && !sim.pendingCollegeGradModal && (
        <CollegeLifeMenuModal
          sim={sim}
          collegeState={sim.collegeState}
          onAction={(action) => {
            runUniversalAction({
              category: 'college',
              actionId: action,
              targetId: 'campus',
            });
          }}
        />
      )}

      {sim.pendingCollegeGradModal && sim.alive && (
        <CollegeGradModal
          kind={sim.pendingCollegeGradModal.kind}
          program={sim.pendingCollegeGradModal.program}
          smartsGain={sim.pendingCollegeGradModal.smartsGain}
          onBrowseJobs={() => {
            const next = { ...sim, pendingCollegeGradModal: null };
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('JOB');
            setShowOtherJobs(true);
            soundFX.playSuccessChord();
          }}
          onContinue={() => {
            const next = { ...sim, pendingCollegeGradModal: null };
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('LOG');
            scrollLogToBottom();
            soundFX.playSuccessChord();
          }}
        />
      )}

      {selectedClassmate && sim.alive && (
        <ClassmateProfileModal
          sim={sim}
          person={selectedClassmate}
          onAction={(personId, action) => {
            const res = runUniversalAction({
              category: 'classmate',
              actionId: action,
              targetId: personId,
            });
            return {
              ok: res.ok,
              title: res.isRoutine ? 'Routine Moment' : 'Classmate Scene',
              msg: res.msg,
              tone: res.tone,
              badges: [],
            };
          }}
          onClose={() => setSelectedClassmate(null)}
        />
      )}

      {coursesOpen && sim.alive && (
        <CoursesModal
          sim={sim}
          onEnroll={(course) => {
            const res = enrollInCourse(sim, course);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Enrol (${course.name})`,
              resultText: res.msg,
              emoji: course.emoji,
              title: 'Enrolled!',
              tone: 'good',
            });
          }}
          onEnrollQualification={(qual: QualificationDef, studyMode?: StudyCommitmentMode) => {
            const res = enrollInQualification(sim, qual.id, studyMode ?? 'part_time_evening');
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Enrol (${qual.name})`,
              resultText: res.msg,
              emoji: '🎓',
              title: `Enrolled NQF-${qual.nqfLevel}`,
              tone: 'good',
            });
          }}
          onEnrollShortCourse={(shortCourseId: string) => {
            const res = enrollInShortCourse(sim, shortCourseId);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Short Course',
              resultText: res.msg,
              emoji: '📚',
              title: 'Short Course Completed!',
              tone: 'good',
            });
          }}
          onStudyCourse={() => {
            const res = studyActiveCourse(sim);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Study Course',
              resultText: res.msg,
              emoji: res.completed ? '🎓' : '📖',
              title: res.completed ? 'Course Completed!' : 'Studied Course',
              tone: res.completed ? 'milestone' : 'good',
            });
          }}
          onClose={() => setCoursesOpen(false)}
        />
      )}

      {robberyRacingTab && sim.alive && (
        <RobberyRacingModal
          sim={sim}
          initialTab={robberyRacingTab}
          onRob={(rob) => {
            const res = performPlayerRobbery(sim, rob);
            if (res.state === sim) {
              setNotice(res.msg);
              triggerEffect('fail');
              return;
            }
            const labelText = `${rob.id} ${rob.title}`;
            const isPickpocket = /pickpocket|wallet/i.test(labelText);
            const isArmed = /armed|gun|shoot|cit|heist|carjack|cash[- ]?in[- ]?transit/i.test(labelText);
            if (isArmed) {
              triggerEffect('shoot');
            } else if (res.ok && isPickpocket) {
              triggerEffect('cash');
            } else {
              const victimGender = /woman|lady|girl|gogo|female|mom/i.test(
                `${rob.title} ${rob.failOpponent?.name ?? ''} ${rob.failOpponent?.role ?? ''}`
              )
                ? 'Female'
                : 'Male';
              triggerEffect('scream', { gender: victimGender });
            }
            finishAction(sim, res.state, {
              actionLabel: rob.title,
              resultText: res.msg,
              emoji: rob.emoji,
              title: res.ok ? 'Robbery Pull-off!' : 'Robbery Gone Wrong',
              tone: res.ok ? 'milestone' : 'bad',
            });
          }}
          onRace={(race) => {
            const res = runSpeedRace(sim, race);
            if (res.state === sim) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: race.title,
              resultText: res.msg,
              emoji: race.emoji,
              title: res.ok ? 'Race Finished!' : 'Race Trouble',
              tone: res.ok ? 'good' : 'bad',
            });
          }}
          onClose={() => setRobberyRacingTab(null)}
        />
      )}

      {cinemaHotelTab && sim.alive && (
        <CinemaHotelModal
          sim={sim}
          initialTab={cinemaHotelTab}
          onWatchMovie={(movie, mode) => {
            const res = goToCinema(sim, movie, mode);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Cinema (${movie.title})`,
              resultText: res.msg,
              emoji: movie.emoji,
              title: 'Cinema Night',
              tone: 'good',
            });
          }}
          onStayHotel={(hotel) => {
            const res = stayAtHotel(sim, hotel);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: `Hotel (${hotel.name})`,
              resultText: res.msg,
              emoji: hotel.emoji,
              title: 'Hotel Stay',
              tone: 'good',
            });
          }}
          onClose={() => setCinemaHotelTab(null)}
        />
      )}

      {footballOpen && sim.alive && (
        <FootballModal
          sim={sim}
          onWatchMatch={(venue) => {
            const res = watchFootballMatch(sim, venue);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: venue === 'stadium' ? 'Stadium Match' : 'Shebeen Match',
              resultText: res.msg,
              emoji: '⚽',
              title: 'PSL Matchday',
              tone: 'good',
            });
          }}
          onPlayFootball={() => {
            const res = playFootballMatch(sim);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Play Football',
              resultText: res.msg,
              emoji: '⚽',
              title: 'Football Training',
              tone: res.state.scoutedForPro ? 'milestone' : 'good',
            });
          }}
          onClose={() => setFootballOpen(false)}
        />
      )}

      {casinoOpen && sim.alive && (
        <CasinoModal
          sim={sim}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onResolveBet={(gameName, betAmt, payout, summary) => {
            const res = resolveCasinoResult(sim, gameName, betAmt, payout, summary);
            finishAction(sim, res.state, {
              actionLabel: `Casino (${gameName})`,
              resultText: summary,
              emoji: payout > betAmt ? '🎰' : '🎲',
              title: payout > betAmt ? 'Casino Win!' : 'Casino Round',
              tone: payout > betAmt ? 'milestone' : 'normal',
            });
            return res.msg;
          }}
          onRehabGambling={() => {
            const res = rehabGambling(sim);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Gambling Rehab',
              resultText: res.msg,
              emoji: '🏥',
              title: 'Gambling Recovery',
              tone: 'good',
            });
          }}
          onClose={() => setCasinoOpen(false)}
        />
      )}

      {livingOpen && sim.alive && (
        <LivingModal
          sim={sim}
          onSelectPlace={(placeId, confirmDebt) => {
            const res = selectLivingPlace(sim, placeId, confirmDebt);
            if (!res.ok) {
              setSim(res.state);
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Change Living Place',
              resultText: res.msg,
              emoji: '🏠',
              title: 'Living Updated!',
              tone: 'good',
            });
          }}
          onHostParty={() => {
            const res = hostSharedFlatParty(sim);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            finishAction(sim, res.state, {
              actionLabel: 'Host House Party',
              resultText: res.msg,
              emoji: '🎉',
              title: 'House Party!',
              tone: 'good',
            });
          }}
          onOpenHome={() => setHomeOpen(true)}
          onOpenTuckShop={() => setTuckShopOpen(true)}
          onClose={() => setLivingOpen(false)}
        />
      )}

      {sim.lastBillReceipt &&
        sim.alive &&
        !sim.activeFight &&
        !sim.activeCopEncounter &&
        !sim.activeCourtCase &&
        !sim.pendingBabyPrompt && (
          <BillsModal
            receipt={sim.lastBillReceipt}
            classNotice={sim.lastClassNotice}
            hasJob={Boolean(sim.job)}
            onDismiss={() => {
              const next = dismissBillReceipt(sim);
              setSim(next);
              saveStateImmediately(next);
              setActiveTab('LOG');
              scrollLogToBottom();
              soundFX.playAgeChime();
            }}
          />
        )}

      {homeOpen && sim.alive && (
        <HomeAndTVModal
          sim={sim}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onHomeAction={(action) => {
            const res = performHomeActivity(sim, action);
            finishAction(sim, res.state, {
              actionLabel: action === 'rest' ? 'Rest at Home' : action === 'cook' ? 'Cook Meal' : 'Play Games',
              resultText: res.msg,
              emoji: action === 'rest' ? '🛋️' : action === 'cook' ? '🍳' : '🎮',
              title: action === 'rest' ? 'Rested at Home' : action === 'cook' ? 'Home Cooked Meal' : 'Gaming Session',
              tone: res.tone,
            });
          }}
          onFinishTV={(broadcast, nextUsedIds) => {
            const res = watchTVChannel(sim, broadcast, nextUsedIds);
            finishAction(sim, res.state, {
              actionLabel: `Watch TV (${broadcast.channelTitle})`,
              resultText: res.msg,
              emoji: broadcast.emoji,
              title: `📺 ${broadcast.channelTitle}`,
              tone: res.tone,
            });
          }}
          onUseOtherDrug={(d) => {
            const res = useDrugItem(sim, d);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playWarningTone();
          }}
          onSellDrug={(d) => {
            const res = sellDrugItem(sim, d);
            if (!res.ok && res.state === sim) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playCashSound();
          }}
          onOpenTuckShop={() => setTuckShopOpen(true)}
          onOpenLiving={() => setLivingOpen(true)}
          onOpenDrugs={() => setDrugsOpen(true)}
          onClose={() => setHomeOpen(false)}
        />
      )}

      {tuckShopOpen && sim.alive && (
        <TuckShopModal
          sim={sim}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onGoHome={() => setHomeOpen(true)}
          onClose={() => setTuckShopOpen(false)}
        />
      )}

      {openedNewsArticle && sim.alive && (
        <NewsDetailModal
          article={openedNewsArticle}
          sim={sim}
          onContinue={(article) => {
            const res = resolveNewsImpact(sim, article);
            setSim(res.state);
            saveStateImmediately(res.state);
            setOpenedNewsArticle(null);
            setActiveTab('LOG');
            scrollLogToBottom();
            soundFX.playAgeChime();
          }}
        />
      )}

      {achievementsOpen && (
        <AchievementsModal sim={sim} onClose={() => setAchievementsOpen(false)} />
      )}

      {sim.pendingBabyPrompt && sim.alive && (
        <BabyNamingModal
          prompt={sim.pendingBabyPrompt}
          onConfirmName={(firstName) => {
            const res = confirmNameBaby(sim, firstName);
            finishAction(sim, res.state, {
              actionLabel: 'Name Newborn Baby',
              resultText: res.msg,
              emoji: '👶',
              title: 'Welcome Baby!',
              tone: res.tone,
            });
          }}
        />
      )}

      {(pendingChoiceEntry || resolvedChoiceModal) &&
        !sim.lastBillReceipt &&
        !sim.activeFight &&
        !sim.activeCopEncounter &&
        !sim.activeCourtCase &&
        !sim.pendingBabyPrompt &&
        !sim.pendingReportCard &&
        !sim.pendingHighSchoolSelection &&
        !sim.pendingHighSchoolGrad &&
        !sim.pendingChildLunch &&
        !sim.pendingLifePathOffer &&
        !sim.pendingAttackEncounter && (
          <SituationChoiceModal
            entry={resolvedChoiceModal ? null : pendingChoiceEntry}
            resolvedOutcome={resolvedChoiceModal}
            onSelectChoice={handleInlineChoice}
            onDismissPending={(logId) => {
              const next = dismissPendingChoice(sim, logId);
              setSim(next);
              saveStateImmediately(next);
            }}
            onDismissResolved={dismissResultAndReturnToLife}
          />
        )}

      {sim.pendingAttackEncounter && sim.alive && (
        <AttackScreenModal
          targetName={sim.pendingAttackEncounter.targetName}
          targetGender={sim.pendingAttackEncounter.targetGender}
          reason={sim.pendingAttackEncounter.reason}
          onExecuteAttack={(move, targetPart) => {
            const res = resolveAttackMove(sim, move, targetPart);
            setSim(res.state);
            saveStateImmediately(res.state);
            if (res.tone === 'bad') triggerEffect('fail');
            else triggerEffect('punch');
            return { title: res.title, msg: res.msg, tone: res.tone };
          }}
          onClose={() => {
            if (sim.pendingAttackEncounter) {
              const next = { ...sim, pendingAttackEncounter: null };
              setSim(next);
              saveStateImmediately(next);
            }
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {occupationHubMode && sim.alive && (
        <OccupationHubModal
          sim={sim}
          initialSubView={occupationHubMode}
          onOpenJobsSector={(sector) => {
            setOccupationHubMode(null);
            setJobSectorFilter(sector);
            setShowOtherJobs(true);
            setActiveTab('JOB');
          }}
          onPostFreelanceAd={(gig: FreelanceGigDef, hourlyRate: number) => {
            const res = postFreelanceGigAd(sim, gig, hourlyRate);
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
            return { msg: res.msg };
          }}
          onUseRecruiter={() => {
            const res = useJobRecruiter(sim);
            if (!res.ok) {
              soundFX.playWarningTone();
              return { ok: false, msg: res.msg };
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
            return { ok: true, msg: res.msg };
          }}
          onClose={() => setOccupationHubMode(null)}
        />
      )}

      {livingSocietyConfig && sim.alive && (
        <LivingSocietyHubModal
          sim={sim}
          initialCategory={livingSocietyConfig.category}
          initialTargetContactId={livingSocietyConfig.targetContactId}
          onUpdateSim={(nextSim, msg) => {
            setSim(nextSim);
            saveStateImmediately(nextSim);
            if (msg) setNotice(msg);
            soundFX.playSuccessChord();
            scrollLogToBottom();
          }}
          onClose={() => setLivingSocietyConfig(null)}
        />
      )}

      {worldOpen && (
        <WorldDashboardModal
          sim={sim}
          onRelocate={(locationId) => {
            const res = relocatePlayerLocation(sim, locationId);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playSuccessChord();
          }}
          onOpenPolitics={() => {
            setWorldOpen(false);
            setPoliticsOpen(true);
          }}
          onClose={() => setWorldOpen(false)}
        />
      )}

      {bankingOpen && sim.alive && (
        <BankingModal
          sim={sim}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onOpenBankOffice={() => setActiveOffice('bank')}
          onClose={() => setBankingOpen(false)}
        />
      )}

      {investmentsOpen && sim.alive && (
        <InvestmentsModal
          sim={sim}
          marketRuntime={marketRuntime}
          onUpdateMarketRuntime={setMarketRuntime}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onClose={() => setInvestmentsOpen(false)}
        />
      )}

      {shoppingOpen && sim.alive && (
        <ShoppingAndGroceriesModal
          sim={sim}
          onBuyClothing={(item) => {
            const res = buyClothingItem(sim, item);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playCashSound();
          }}
          onEquipClothing={(item) => {
            const res = equipClothingItem(sim, item);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
          }}
          onBuyGrocery={(store, item) => {
            const res = buyGroceryItem(sim, store, item);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playCashSound();
          }}
          onClose={() => setShoppingOpen(false)}
        />
      )}

      {politicsOpen && (
        <PoliticsModal
          sim={sim}
          onUpdateSim={(next) => {
            setSim(next);
            saveStateImmediately(next);
          }}
          onClose={() => setPoliticsOpen(false)}
        />
      )}

      {activeOffice && sim.alive && (
        <OfficeModal
          sim={sim}
          officeId={activeOffice}
          onApplyOutcome={(nextState) => {
            setSim(nextState);
            saveStateImmediately(nextState);
          }}
          onClose={() => {
            const wasCareer = activeOffice === 'boss' || activeOffice === 'career';
            setActiveOffice(null);
            if (wasCareer) {
              setActiveTab('LOG');
              scrollLogToBottom();
            }
          }}
        />
      )}

      {scriptwriterModal && sim.alive && (
        <ScriptwriterModals
          sim={sim}
          modalKind={scriptwriterModal}
          onClose={() => setScriptwriterModal(null)}
          onWriteEpisode={(payload: WriteEpisodePayload) => {
            const res = startCareerTemplateAction(sim, 'sw_write_episode', { writeEpisode: payload });
            setScriptwriterModal(null);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            closeAllModals(false);
            setActiveTab('LOG');
            setSim(res.state);
            saveStateImmediately(res.state);
            scrollLogToBottom();
            if (res.isRoutine) {
              setNotice(res.msg);
              soundFX.playSuccessChord();
            } else {
              setNotice(null);
              soundFX.playEventAlert();
            }
          }}
          onCreateShow={(payload: CreateShowPayload) => {
            const res = startCareerTemplateAction(sim, 'sw_create_show', { createShow: payload });
            setScriptwriterModal(null);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            closeAllModals(false);
            setActiveTab('LOG');
            setSim(res.state);
            saveStateImmediately(res.state);
            scrollLogToBottom();
            setNotice(res.msg);
            soundFX.playSuccessChord();
          }}
          onDevelopScript={(projectId, focus) => {
            const res = startCareerTemplateAction(sim, 'sw_develop_script', {
              developProjectId: projectId,
              developFocus: focus,
            });
            setScriptwriterModal(null);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            closeAllModals(false);
            setActiveTab('LOG');
            setSim(res.state);
            saveStateImmediately(res.state);
            scrollLogToBottom();
            if (res.isRoutine) {
              setNotice(res.msg);
              soundFX.playSuccessChord();
            } else {
              setNotice(null);
              soundFX.playEventAlert();
            }
          }}
          onPitchBroadcaster={(payload: PitchPayload) => {
            const res = startCareerTemplateAction(sim, 'sw_pitch_broadcaster', { pitch: payload });
            setScriptwriterModal(null);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            closeAllModals(false);
            setActiveTab('LOG');
            setSim(res.state);
            saveStateImmediately(res.state);
            scrollLogToBottom();
            if (res.isRoutine) {
              setNotice(res.msg);
              soundFX.playSuccessChord();
            } else {
              setNotice(null);
              soundFX.playEventAlert();
            }
          }}
          onApplyNfvf={(payload: NfvfPayload) => {
            const res = startCareerTemplateAction(sim, 'sw_apply_nfvf', { nfvf: payload });
            setScriptwriterModal(null);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            closeAllModals(false);
            setActiveTab('LOG');
            setSim(res.state);
            saveStateImmediately(res.state);
            scrollLogToBottom();
            if (res.isRoutine) {
              setNotice(res.msg);
              soundFX.playSuccessChord();
            } else {
              setNotice(null);
              soundFX.playEventAlert();
            }
          }}
          onSelectCoworker={(index) => {
            setScriptwriterModal(null);
            setWorkSocialFeedback(null);
            setWorkSocialTarget({ kind: 'coworker', index });
          }}
        />
      )}

      {sim.pendingCareerTransformPopup &&
        sim.alive &&
        !sim.lastBillReceipt &&
        !sim.activeFight &&
        !sim.activeCopEncounter &&
        !sim.activeCourtCase &&
        sim.appearance && (
          <CareerWorldPopupModal
            popup={sim.pendingCareerTransformPopup}
            appearance={sim.appearance}
            age={sim.age}
            gender={sim.gender}
            happiness={sim.stats.happiness}
            onDismiss={() => {
              const next = { ...sim, pendingCareerTransformPopup: null };
              setSim(next);
              saveStateImmediately(next);
            }}
          />
        )}

      {workSocialTarget && sim.alive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Work & Sports Interaction"
          onClick={() => {
            setWorkSocialTarget(null);
            setWorkSocialFeedback(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[380px] rounded-2xl bg-[#111319] border border-white/15 p-4 text-white space-y-3"
          >
            {workSocialTarget.kind === 'boss' && (
              <>
                <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                  <div>
                    <div className="text-xs text-white/55 font-semibold uppercase tracking-wider">Manager</div>
                    <div className="text-base font-bold">
                      {sim.bossName ?? 'Mr. Sithole'} · {getBossMoodEmoji(sim.bossMood)} {sim.bossMood ?? 'Happy'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setWorkSocialTarget(null);
                      setWorkSocialFeedback(null);
                    }}
                    className="w-8 h-8 rounded-lg border border-white/15 flex items-center justify-center text-white/70 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ['compliment', '👏 Compliment Boss'],
                      ['coffee', '☕ Buy Coffee (R65)'],
                      ['ask_help', '📈 Ask Mentorship'],
                      ['stand_up', '🗣️ Stand Up to Boss'],
                    ] as const
                  ).map(([act, label]) => (
                    <button
                      key={act}
                      type="button"
                      onClick={() => {
                        const res = runUniversalAction({
                          category: 'boss',
                          actionId: act,
                          targetId: 'boss',
                        });
                        if (!res.ok) setWorkSocialFeedback(res.msg);
                      }}
                      className="rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3 py-2.5 text-xs font-bold text-left"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}

            {workSocialTarget.kind === 'coworker' && sim.coworkers?.[workSocialTarget.index] && (() => {
              const cw = sim.coworkers![workSocialTarget.index];
              return (
                <>
                  <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                    <div>
                      <div className="text-xs text-white/55 font-semibold uppercase tracking-wider">{cw.role}</div>
                      <div className="text-base font-bold">
                        {getPersonEmoji(cw.race, cw.gender)} {cw.name} · {cw.relation}%
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setWorkSocialTarget(null);
                        setWorkSocialFeedback(null);
                      }}
                      className="w-8 h-8 rounded-lg border border-white/15 flex items-center justify-center text-white/70 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['chat', '💬 Breakroom Chat'],
                        ['compliment', '✨ Praise Work'],
                        ['gossip', '🫖 Office Tea'],
                        ['prank', '🤡 Desk Prank'],
                        ['ask_out', '💘 Ask Out'],
                      ] as const
                    ).map(([act, label]) => (
                      <button
                        key={act}
                        type="button"
                        onClick={() => {
                          const res = runUniversalAction({
                            category: 'coworker',
                            actionId: act,
                            targetId: String(workSocialTarget.index),
                            targetIndex: workSocialTarget.index,
                          });
                          if (!res.ok) setWorkSocialFeedback(res.msg);
                        }}
                        className="rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3 py-2.5 text-xs font-bold text-left"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </>
              );
            })()}

            {workSocialFeedback && (
              <div className="rounded-xl border border-white/15 bg-black/40 p-2.5 text-xs text-emerald-300">
                {workSocialFeedback}
              </div>
            )}
          </div>
        </div>
      )}

      {realWorldHub && sim.alive && (
        <RealWorldHubModals
          kind={realWorldHub}
          sim={sim}
          onUpdateSim={(next, msg, isPositive) => {
            setSim(next);
            saveStateImmediately(next);
            if (msg) setNotice(msg);
            if (isPositive === false) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onClose={() => setRealWorldHub(null)}
        />
      )}

      {sim.pendingUniversalScene && sim.alive && (
        <UniversalSceneModal
          scene={sim.pendingUniversalScene}
          onChoose={(choiceId) => {
            const res = resolveUniversalSceneChoice(sim, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setActiveTab('LOG');
            scrollLogToBottom();
            setNotice(res.msg);
            if (res.tone === 'bad') soundFX.playWarningTone();
            else if (res.tone === 'milestone' || res.effects.some((e) => e.label.includes('R') && e.positive)) {
              soundFX.playCashSound();
            } else {
              soundFX.playSuccessChord();
            }
          }}
        />
      )}

      {sim.pendingChildLunch &&
        !sim.pendingReportCard &&
        !sim.pendingHighSchoolSelection &&
        !sim.pendingHighSchoolGrad &&
        sim.alive && (
        <ChildLunchModal
          prompt={sim.pendingChildLunch}
          currentMoney={sim.money}
          onChoose={(choiceId) => {
            const res = resolveChildLunchChoice(sim, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (choiceId === 'save_it') soundFX.playCashSound();
            else soundFX.playSuccessChord();
          }}
        />
      )}

      {sim.pendingLifePathOffer &&
        !sim.pendingReportCard &&
        !sim.pendingHighSchoolSelection &&
        !sim.pendingHighSchoolGrad &&
        !sim.pendingChildLunch &&
        sim.alive && (
        <LifePathOfferModal
          sim={sim}
          onRespond={(accept) => {
            const offeredId = sim.pendingLifePathOffer;
            const res = respondToLifePathOffer(sim, accept);
            let nextState = res.state;
            if (res.accepted && offeredId === 'soccer_player') {
              const soc = unlockOrStartSoccerTrial(nextState);
              nextState = soc.state;
              setSoccerCareerOpen(true);
            }
            setSim(nextState);
            saveStateImmediately(nextState);
            if (res.accepted) {
              setStreetActionsOpen(false);
              soundFX.playCashSound();
            } else {
              setNotice('Not yet — your actions will keep speaking for you.');
            }
          }}
        />
      )}

      {sim.lifePathChangedBanner && sim.alive && (
        <LifePathChangedBannerModal
          sim={sim}
          onDismiss={() => {
            const next = dismissLifePathChangedBanner(sim);
            setSim(next);
            saveStateImmediately(next);
          }}
        />
      )}

      {sim.pendingPathMovieEvent &&
        !sim.pendingChildLunch &&
        !sim.pendingLifePathOffer &&
        !sim.lifePathChangedBanner &&
        sim.alive && (
          <LifePathMovieEventModal
            sim={sim}
            onChoose={(eventId, idx) => {
              const res = resolveLifePathMovieChoice(sim, eventId, idx);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.outcome);
              soundFX.playSuccessChord();
            }}
          />
        )}

      {sim.pendingStreetScene &&
        !sim.pendingChildLunch &&
        !sim.pendingLifePathOffer &&
        !sim.lifePathChangedBanner &&
        sim.alive && (
          <StreetActionSceneModal
            sim={sim}
            onChoose={(choiceId) => {
              const res = resolveInteractiveStreetSceneChoice(sim, choiceId);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(res.msg);
              scrollLogToBottom();
              if (res.tone === 'bad') soundFX.playWarningTone();
              else if (res.tone === 'milestone') soundFX.playCashSound();
              else soundFX.playSuccessChord();
            }}
          />
        )}

      {streetActionsOpen && sim.alive && !sim.prison?.inPrison && (
        <WorldStreetActionsModal
          sim={sim}
          onPerformAction={(actionId) => {
            const res = startWorldActionScene(sim, actionId);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setStreetActionsOpen(false);
            setActiveTab('LOG');
            setSim(res.state);
            saveStateImmediately(res.state);
            scrollLogToBottom();
            soundFX.playEventAlert();
          }}
          onClose={() => setStreetActionsOpen(false)}
        />
      )}

      {syndicateCompanyOpen && sim.alive && !sim.prison?.inPrison && (
        <CriminalCompanyModal
          sim={sim}
          onFoundCompany={(name) => {
            const res = foundCriminalCompany(sim, name);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playCashSound();
          }}
          onRenameCompany={(name) => {
            const res = performCriminalCompanyAction(sim, { type: 'rename', name });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
          }}
          onDepositCash={(amount) => {
            const res = performCriminalCompanyAction(sim, { type: 'deposit', amount });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onWithdrawCash={(amount) => {
            const res = performCriminalCompanyAction(sim, { type: 'withdraw', amount });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onSelectProduct={(productId) => {
            const res = performCriminalCompanyAction(sim, { type: 'product', productId });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
          }}
          onSetPrice={(price) => {
            const res = performCriminalCompanyAction(sim, { type: 'price', price });
            setSim(res.state);
            saveStateImmediately(res.state);
          }}
          onSelectTerritory={(territoryId) => {
            const res = performCriminalCompanyAction(sim, { type: 'territory', territoryId });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
          }}
          onBuySupply={(units, supplier) => {
            const res = performCriminalCompanyAction(sim, { type: 'buy_supply', units, supplier });
            const nextState: SimState = res.ok
              ? {
                  ...res.state,
                  logs: [
                    ...res.state.logs,
                    {
                      id: `log_syn_buy_${Date.now()}`,
                      age: res.state.age,
                      months: res.state.months,
                      text: `${formatAgeLabel(res.state.age, res.state.months)}: 📦 ${res.msg}`,
                      tone: 'normal',
                    },
                  ],
                }
              : res.state;
            setSim(nextState);
            saveStateImmediately(nextState);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onHireCrew={(role) => {
            const res = performCriminalCompanyAction(sim, { type: 'hire_crew', role });
            const nextState: SimState = res.ok
              ? {
                  ...res.state,
                  logs: [
                    ...res.state.logs,
                    {
                      id: `log_syn_hire_${Date.now()}`,
                      age: res.state.age,
                      months: res.state.months,
                      text: `${formatAgeLabel(res.state.age, res.state.months)}: 👥 ${res.msg}`,
                      tone: 'good',
                    },
                  ],
                }
              : res.state;
            setSim(nextState);
            saveStateImmediately(nextState);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onFireCrew={(role) => {
            const res = performCriminalCompanyAction(sim, { type: 'fire_crew', role });
            const nextState: SimState = {
              ...res.state,
              logs: [
                ...res.state.logs,
                {
                  id: `log_syn_fire_${Date.now()}`,
                  age: res.state.age,
                  months: res.state.months,
                  text: `${formatAgeLabel(res.state.age, res.state.months)}: 👥 ${res.msg}`,
                  tone: 'normal',
                },
              ],
            };
            setSim(nextState);
            saveStateImmediately(nextState);
            setNotice(res.msg);
          }}
          onRunCycle={() => {
            const prevCash = sim.criminalCompany?.companyCash ?? 0;
            const prevStock = sim.criminalCompany?.stockUnits ?? 0;
            const res = performCriminalCompanyAction(sim, { type: 'run_cycle' });
            const nextComp = res.state.criminalCompany;
            const cashDelta = (nextComp?.companyCash ?? 0) - prevCash;
            const soldUnits = Math.max(0, prevStock - (nextComp?.stockUnits ?? 0));
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
            return {
              ok: res.ok,
              msg: res.msg,
              cashDelta,
              soldUnits,
              heat: nextComp?.heat ?? 0,
              rep: nextComp?.reputation ?? 0,
            };
          }}
          onAdvanceHijackRank={(target) => {
            const res = performCriminalCompanyAction(sim, { type: 'hijack_rank', target });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onRunHijackJob={() => {
            const res = performCriminalCompanyAction(sim, { type: 'hijack_job' });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onResolveCrisis={(decision) => {
            const res = performCriminalCompanyAction(sim, { type: 'crisis', decision });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onCustomEvent={(opts) => {
            const next = structuredClone(sim);
            const comp = ensureCriminalCompanyState(
              next.criminalCompany,
              next.name,
              next.actionCounters?.crimesCommittedCount ?? 0
            );
            if (opts.moneyDelta) {
              next.money = next.money + opts.moneyDelta;
            }
            if (opts.heatDelta) {
              comp.heat = Math.max(0, Math.min(100, comp.heat + opts.heatDelta));
            }
            if (opts.repDelta) {
              comp.reputation = Math.max(0, Math.min(100, comp.reputation + opts.repDelta));
            }
            if (opts.stockDelta) {
              comp.stockUnits = Math.max(0, comp.stockUnits + opts.stockDelta);
            }
            if (opts.happyDelta) {
              next.stats.happiness = Math.max(0, Math.min(100, next.stats.happiness + opts.happyDelta));
            }
            if (opts.plugStatus) {
              comp.plugStatus = opts.plugStatus;
            }
            if (opts.rivalStatus) {
              comp.rivalStatus = opts.rivalStatus;
            }
            if (typeof opts.coolHeatCooldownMonths === 'number') {
              comp.coolHeatCooldownMonths = opts.coolHeatCooldownMonths;
            }
            if (opts.moveToTerritory) {
              comp.territoryId = opts.moveToTerritory;
            }
            next.criminalCompany = comp;
            if (opts.logText) {
              next.logs.push({
                id: `log_syn_ev_${Date.now()}`,
                age: next.age,
                months: next.months,
                text: `${formatAgeLabel(next.age, next.months)}: ${opts.logText}`,
                tone: opts.tone === 'good' ? 'good' : 'bad',
              });
            }
            setSim(next);
            saveStateImmediately(next);
            setNotice(opts.toast);
            if (opts.tone === 'bad') soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onClose={() => setSyndicateCompanyOpen(false)}
        />
      )}

      {soccerCareerOpen && sim.alive && !sim.prison?.inPrison && (
        <SoccerCareerModal
          sim={sim}
          onSelectPosition={(pos) => {
            const res = performSoccerCareerAction(sim, { type: 'position', pos });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
          }}
          onTrainTask={(task) => {
            const res = performSoccerCareerAction(sim, { type: 'train', task });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onStartMatch={() => {
            const res = performSoccerCareerAction(sim, { type: 'start_match' });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playEventAlert();
          }}
          onResolveMatchStep={(choiceId) => {
            const res = performSoccerCareerAction(sim, { type: 'match_step', choiceId });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playSuccessChord();
          }}
          onRehabPhysio={(choice) => {
            const res = performSoccerCareerAction(sim, { type: 'rehab', choice });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onHandleTransferOffer={(offer, decision) => {
            const res = performSoccerCareerAction(sim, { type: 'transfer', offer, decision });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playCashSound();
          }}
          onStartNextSeason={() => {
            const res = performSoccerCareerAction(sim, { type: 'next_season' });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playSuccessChord();
          }}
          onRetireOrBecomeManager={(mode, clubName, badge) => {
            const res = performSoccerCareerAction(sim, { type: 'launch_manager', mode, clubName, badge });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onManagerUpdateTactics={(formation, tactics) => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_tactics', formation, tactics });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
          }}
          onManagerSetTicketPrice={(price) => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_ticket', price });
            setSim(res.state);
            saveStateImmediately(res.state);
          }}
          onManagerPlayClubMatch={(talk, order) => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_match', talk, order });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            soundFX.playCashSound();
          }}
          onManagerSignPlayer={(playerId) => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_sign', playerId });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onManagerSellPlayer={(playerId) => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_sell', playerId });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onManagerUpgradeFacility={(kind) => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_upgrade', kind });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onManagerScoutYouth={() => {
            const res = performSoccerCareerAction(sim, { type: 'mgr_scout' });
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (!res.ok) soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onClose={() => setSoccerCareerOpen(false)}
        />
      )}

      {buildShopTarget && sim.alive && (
        <BuildBusinessModal
          sim={sim}
          shop={buildShopTarget}
          onConfirmBuild={(shop, customName) => {
            const res = buildBusinessListing(sim, shop, customName);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setBuildShopTarget(null);
            finishAction(sim, res.state, {
              actionLabel: `Build Business (${customName})`,
              resultText: res.msg,
              emoji: '🧱',
              title: 'Construction Started!',
              tone: 'milestone',
              returnToLifeLog: true,
            });
          }}
          onClose={() => setBuildShopTarget(null)}
        />
      )}

      {manageBusinessUid && sim.alive && (
        <BusinessManageModal
          sim={sim}
          shopUid={manageBusinessUid}
          onOrderStock={(uid, supplier) => {
            const res = orderBusinessStock(sim, uid, supplier);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (res.tone === 'bad') soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onDumpExpired={(uid) => {
            const res = dumpExpiredStock(sim, uid);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
          }}
          onSetPriceTier={(uid, tier) => {
            const res = setBusinessPriceTier(sim, uid, tier);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
          }}
          onHireStaff={(uid) => {
            const res = hireBusinessStaff(sim, uid);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
          }}
          onFireStaff={(uid) => {
            const res = fireBusinessStaff(sim, uid);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
          }}
          onVisitShop={(uid) => {
            const res = visitOwnedBusiness(sim, uid);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            if (res.collected > 0) soundFX.playCashSound();
            else soundFX.playSuccessChord();
          }}
          onRepairShop={(uid) => {
            const res = repairOwnedBusiness(sim, uid);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
          }}
          onBuyUpgrade={(uid, upgId) => {
            const res = buyBusinessUpgrade(sim, uid, upgId);
            setNotice(res.msg);
            if (!res.ok) {
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
          }}
          onConfirmSell={(uid) => {
            const res = sellBusinessListing(sim, uid);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setManageBusinessUid(null);
            finishAction(sim, res.state, {
              actionLabel: 'Sell Business',
              resultText: res.msg,
              emoji: '🏪',
              title: 'Business Sold!',
              tone: 'milestone',
              returnToLifeLog: true,
            });
          }}
          onUpdateSim={(nextState, msg, tone) => {
            setSim(nextState);
            saveStateImmediately(nextState);
            if (msg) setNotice(msg);
            if (tone === 'bad') soundFX.playWarningTone();
            else soundFX.playSuccessChord();
          }}
          onOpenEmbezzle={(uid) => {
            const shop = (sim.ownedShops ?? []).find((s) => s.uid === uid);
            if (!shop) return;
            setEmbezzleTarget({
              kind: 'business',
              shopUid: shop.uid,
              label: shop.customName ?? shop.name,
              availablePool: Math.max(25000, shop.tillCash ?? 25000),
            });
          }}
          onGoToLife={() => {
            setManageBusinessUid(null);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
          onGoToStats={() => {
            setManageBusinessUid(null);
            setActiveTab('STATS');
          }}
          onClose={() => setManageBusinessUid(null)}
        />
      )}

      {embezzleTarget && sim.alive && (
        <EmbezzleModal
          sim={sim}
          target={embezzleTarget}
          onUpdateState={(nextState, msg, tone) => {
            setSim(nextState as SimState);
            saveStateImmediately(nextState as SimState);
            setNotice(msg);
            if (tone === 'bad') soundFX.playWarningTone();
            else soundFX.playCashSound();
          }}
          onBackToLife={() => {
            setEmbezzleTarget(null);
            setManageBusinessUid(null);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
          onClose={() => setEmbezzleTarget(null)}
        />
      )}

      {brokerTrainingOpen && sim.alive && (
        <BrokerTrainingModal
          sim={sim}
          onUpdateState={(nextState, msg, ok) => {
            setSim(nextState as SimState);
            saveStateImmediately(nextState as SimState);
            setNotice(msg);
            if (ok) soundFX.playSuccessChord();
            else soundFX.playWarningTone();
          }}
          onBackToLife={() => {
            setBrokerTrainingOpen(false);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
          onClose={() => setBrokerTrainingOpen(false)}
        />
      )}

      {sim.alive && sim.pendingBrokerEvent && (
        <BrokerEventModal
          event={sim.pendingBrokerEvent}
          onChoose={(choiceId) => {
            if (!sim.pendingBrokerEvent) return;
            const res = resolveBrokerEventChoice(sim, sim.pendingBrokerEvent, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (res.tone === 'bad') soundFX.playWarningTone();
            else soundFX.playCashSound();
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {sim.alive && sim.pendingAuditEvent && (
        <AuditInvestigationModal
          event={sim.pendingAuditEvent}
          onChoose={(choiceId) => {
            if (!sim.pendingAuditEvent) return;
            const res = resolveAuditEventChoice(sim, sim.pendingAuditEvent, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (res.tone === 'bad') soundFX.playWarningTone();
            else soundFX.playSuccessChord();
            setManageBusinessUid(null);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {sim.alive && sim.pendingBusinessWar && (
        <BusinessWarModal
          event={sim.pendingBusinessWar}
          onChoose={(choiceId) => {
            if (!sim.pendingBusinessWar) return;
            const res = resolveBusinessWarChoice(sim, sim.pendingBusinessWar, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (res.tone === 'bad') soundFX.playWarningTone();
            else soundFX.playSuccessChord();
            if (!res.state.pendingBusinessWar) {
              setActiveTab('LOG');
              scrollLogToBottom();
            }
          }}
        />
      )}

      {sim.alive && sim.pendingBusinessDrama && (
        <BusinessDramaModal
          event={sim.pendingBusinessDrama}
          shop={(sim.ownedShops ?? []).find((s) => s.uid === sim.pendingBusinessDrama?.shopUid)}
          playerMoney={sim.money}
          onChoose={(choiceId) => {
            if (!sim.pendingBusinessDrama) return;
            const res = resolveBusinessDramaChoice(sim, sim.pendingBusinessDrama, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (res.tone === 'bad') soundFX.playWarningTone();
            else if (res.effects.some((e) => e.label.startsWith('+R'))) soundFX.playCashSound();
            else soundFX.playSuccessChord();
            if (res.businessLost && manageBusinessUid === sim.pendingBusinessDrama.shopUid) {
              setManageBusinessUid(null);
            }
            if (!res.state.pendingBusinessDrama) {
              setActiveTab('LOG');
              scrollLogToBottom();
            }
          }}
        />
      )}

      {startFlowOpen && (
        <BitlifeStartFlow
          existingSaveName={
            sim.alive &&
            (sim.age > 1 || (sim.months ?? 0) > 0 || sim.logs.length > 3 || Boolean(sim.job))
              ? sim.name
              : undefined
          }
          existingSaveAgeLabel={formatAgeLabel(sim.age, sim.months)}
          onContinueExisting={() => {
            soundFX.playAgeChime();
            setSplashVisible(false);
            setTutorialVisible(false);
            setStartFlowOpen(false);
            setActiveTab('LOG');
          }}
          onSelectCharacter={(cand) => {
            const fresh = createInitialLife({
              gender: cand.gender,
              firstName: cand.firstName,
              surname: cand.surname,
              race: cand.race,
              socialClass: cand.socialClass,
            });
            try {
              localStorage.setItem(`mylife_birth_seen_${fresh.id}`, '1');
              localStorage.setItem('mzansiSplashSeen', 'yes');
            } catch {
              // ignore storage error
            }
            setSim(fresh);
            saveStateImmediately(fresh);
            setNotice(null);
            setDeathRecapDismissed(false);
            setBirthModalOpen(false);
            setSplashVisible(false);
            setStartFlowOpen(false);
            setActiveTab('LOG');
            soundFX.playSuccessChord();
            scrollLogToBottom();
          }}
        />
      )}

      {splashVisible && (
        <SplashWalkingOverlay
          onFinish={() => {
            try {
              localStorage.setItem('mzansiSplashSeen', 'yes');
            } catch {
              // ignore storage error
            }
            setSplashVisible(false);
          }}
        />
      )}

      <OperationLoadingOverlay
        visible={Boolean(opLoadingLabel)}
        label={opLoadingLabel ?? undefined}
      />

      {!splashVisible &&
        !birthModalOpen &&
        !startFlowOpen &&
        tutorialVisible &&
        sim.age <= 0 && (
        <TutorialOverlay
          languageMode={languageMode}
          onChangeLanguage={(mode) => {
            setLanguageMode(mode);
            saveLanguageMode(mode);
          }}
          onDismiss={() => {
            setTutorialVisible(false);
            try {
              localStorage.setItem('mylife_tutorial_seen_v1', '1');
              localStorage.setItem('tutorialSeen', 'yes');
            } catch {
              // Ignore storage errors
            }
          }}
        />
      )}
    </div>
  );
}
