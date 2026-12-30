import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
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
import { getJobEmoji } from './game/jobIcons';
import {
  SpecialPathSceneModal,
  type SpecialPathModalState,
} from './components/SpecialPathSceneModal';
import {
  getTurnKey,
  pickMinistryScenario,
  pickMusicPracticeScenario,
  pickSoccerTryOutScenario,
} from './game/specialPathScenes';
import {
  applyMinistrySceneOutcome,
  applyMusicPracticeOutcome,
} from './game/phoneJobsAndCareers';
import {
  evaluateMzansiAchievements,
  loadPersistedMzansiAchievements,
  MZANSI_ACHIEVEMENTS,
  type MzansiAchievementDef,
  type PersistedMzansiAchievements,
} from './game/mzansiAchievements';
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
import {
  ApplicationsOpenPopup,
  Grade12AcceptancePopup,
  UnifiedQualificationsModal,
} from './components/Grade12EducationModals';
import { SchoolMenuADDModal } from './components/SchoolMenuADDModal';
import { BitlifeUniversityFlowModal } from './components/BitlifeUniversityFlowModal';
import { BursarySchemesModal, SrcCouncilModal } from './components/BursaryAndSrcModals';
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
import { FarmingHubModal } from './components/FarmingHubModal';
import { ensureFarmingState } from './game/farmingHub';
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
import { SaveManagerModal } from './components/SaveManagerModal';
import { HumanityHubModal } from './components/HumanityHubModal';
import { LivingNationModal, type PhoneShortcutId } from './components/LivingNationModal';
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
import { DangerEventModal } from './components/DangerEventModal';
import { DangerExpositionModal } from './components/DangerExpositionModal';
import {
  advanceDangerExposition,
  commitDangerExposition,
  createDangerExpositionSession,
  type DangerExpositionSession,
} from './game/dangerExpositionEngine';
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
import {
  ComputerOSModal,
  DeviceRequiredPopup,
  GadgetStoreModal,
  MobilePhoneOSModal,
} from './components/DevicesAndGadgetStoreModal';
import { WorkplaceHubModal, type WorkplaceTab } from './components/WorkplaceHubModal';
import { RefereeHubModal } from './components/RefereeHubModal';
import { EventCardModal } from './components/shared/EventCardModal';
import {
  applyCommunityEncounterChoice,
  buildCommunityCardChoices,
  CommunityEncounterDef,
  interactWithCommunityPerson,
  pickCommunityEncounter,
} from './game/communitySystem';
import {
  applyForRefereeCareer,
  evaluateRefereeEligibility,
  REFEREE_COURSE_COST,
} from './game/refereeCareer';
import { OfficeInterviewModal } from './components/OfficeInterviewModal';
import { BackToSectionButton } from './components/shared/BackToSectionButton';
import {
  type LifeSectionId,
  getFloatingPillarShortcuts,
  getSectionButtonMeta,
  inferSectionIdFromAction,
  loadHiddenShortcuts,
  loadLastSectionTabs,
  resolveLogSectionId,
  saveHiddenShortcuts,
  saveLastSectionTabs,
} from './game/lifeSections';
import {
  createOfficeInterviewSession,
  type OfficeInterviewSession,
} from './game/officeInterviewEngine';
import {
  COMPUTER_CATALOG,
  hasComputer,
  hasSocialMediaAccess,
  PHONE_CATALOG,
} from './game/devicesAndWorkplace';
import {
  OccupationCategoriesList,
  OccupationFourCardHub,
  type OccupationCategoryItem,
  type OccupationSubView,
} from './components/OccupationCleanHub';
import { SaveManager } from './core/SaveManager';
import { centsToWholeRands } from './core/TransactionEngine';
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
  hirePlayerBodyguards,
  resolvePlayerDangerChoice,
  togglePlayerLayLow,
  togglePlayerProtectionItem,
  acceptAppliedCourse,
  applyForCourse,
  applyForQualifiedJob,
  declineAppliedCourse,
  enrolFromQualificationsList,
  isPlayerInGrade12,
  openApplicationsPopup,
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
  performDeepRelationshipAction,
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
  cleanAchievementSpamFromLogs,
  seedRetroactiveAchievementsSilently,
  checkJobGate,
  dismissLevelUnlockToast,
  dismissQualificationToast,
  ensureLegacyJobQualifiedOnState,
  getExamPassChancePct,
  getFieldProgress,
  isFieldQualified,
  MAX_STUDY_SESSIONS_PER_PERIOD,
  QUALIFICATION_FIELDS,
  QualificationFieldId,
  studyQualificationField,
  writeQualificationExam,
  awardDeathRibbons,
  claimDailyHeirloom,
  computePrimaryRibbon,
  createEyeExamState,
  practiceMagicLesson,
  resolveEyeExam,
  resolveQueuedPopup,
  advanceMinistryAction,
  advancePhoneJobApplications,
  answerPhoneJobInterview,
  DEFAULT_MINISTRY_STATE,
  DEFAULT_MUSIC_HOBBY,
  isMarketNormalJob,
  isPhoneOnlyDegreeJob,
  isSpecialCareerJob,
  practiceMusicHobby,
  releaseHobbySong,
  respondToInterviewInvite,
  respondToOrdination,
  respondToPhoneJobOffer,
  respondToRecordDeal,
  submitPhoneJobApplication,
} from './game/mylife';
import { PhoneJobPopupModal } from './components/PhoneJobPopupModal';
import {
  CemeteryEntry,
  CustomContentStore,
  formatLifeStoryForShare,
  getStatMoodEmoji,
  loadCemetery,
  loadCustomContent,
  loadUserPrefs,
  MzansiUserPrefs,
  recordLifeInCemetery,
  saveCustomContent,
  saveUserPrefs,
} from './game/integrationSystems';
import { PopupQueueModal } from './components/PopupQueueModal';
import { EyeExamMiniGameModal } from './components/EyeExamMiniGameModal';
import { MzansiHubModal, type MzansiHubView } from './components/MzansiHubModal';
import { getStreetRank, isStreetHustlerJob } from './game/criminalCompany';
import { soundFX, DeathSoundId, getChurchBellDataUri, SAD_TROMBONE_URL } from './game/sound';
import { ActionEffectsOverlay, triggerEffect } from './components/ActionEffectsOverlay';

const STORAGE_KEY = 'mylife_sim_state_v1';
const THEME_KEY = 'mylife_sim_theme_v1';
const PRIMARY_SAVE_SLOT = 'primary';
const saveManager = new SaveManager<SimState>();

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
    const orderedLogs = parsed.logOrder === 'asc' ? rawLogs : [...rawLogs].reverse();
    const logs = cleanAchievementSpamFromLogs(orderedLogs);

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

    const migrated: SimState = {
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
      primaryResidenceHouseUid:
        typeof parsed.primaryResidenceHouseUid === 'string' ? parsed.primaryResidenceHouseUid : null,
      hasActiveRentalLease: Boolean(parsed.hasActiveRentalLease),
      humanity: parsed.humanity ?? undefined,
      livingEconomy: parsed.livingEconomy ?? undefined,
      legacyPlan: parsed.legacyPlan ?? undefined,
      legacyHistory: Array.isArray(parsed.legacyHistory) ? parsed.legacyHistory : undefined,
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
      dangerState: parsed.dangerState ?? undefined,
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
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? Array.from(new Set(parsed.unlockedAchievements))
        : [],
      pendingAchievementToast: parsed.pendingAchievementToast ?? null,
      pendingAchievementToastQueue: Array.isArray(parsed.pendingAchievementToastQueue)
        ? parsed.pendingAchievementToastQueue
        : [],
      achievementsSilentSeedDone: Boolean(parsed.achievementsSilentSeedDone),
      lastAchievementLogPeriodKey:
        typeof parsed.lastAchievementLogPeriodKey === 'string'
          ? parsed.lastAchievementLogPeriodKey
          : null,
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
      appliedCourse: typeof parsed.appliedCourse === 'string' ? parsed.appliedCourse : null,
      appliedUniversity:
        typeof parsed.appliedUniversity === 'string' ? parsed.appliedUniversity : null,
      applicationStatus: parsed.applicationStatus ?? 'None',
      grade12Applications: Array.isArray(parsed.grade12Applications)
        ? parsed.grade12Applications
        : [],
      grade12AppsPopupShown: Boolean(parsed.grade12AppsPopupShown),
      pendingGrade12AppsOpen: Boolean(parsed.pendingGrade12AppsOpen),
      pendingGrade12Acceptance: Boolean(parsed.pendingGrade12Acceptance),
      pendingPostMatricCatalog: Boolean(parsed.pendingPostMatricCatalog),
      currentEducation:
        typeof parsed.currentEducation === 'string' ? parsed.currentEducation : null,
      enrolledSchool:
        typeof parsed.enrolledSchool === 'string' ? parsed.enrolledSchool : null,
      enrolledSchoolId:
        typeof parsed.enrolledSchoolId === 'string' ? parsed.enrolledSchoolId : null,
      enrolledMajor:
        typeof parsed.enrolledMajor === 'string' ? parsed.enrolledMajor : null,
      enrolledYear: typeof parsed.enrolledYear === 'number' ? parsed.enrolledYear : 0,
      enrolledTotalYears:
        typeof parsed.enrolledTotalYears === 'number' ? parsed.enrolledTotalYears : 0,
      yearsRemaining: typeof parsed.yearsRemaining === 'number' ? parsed.yearsRemaining : 0,
      enrolledAnnualCost:
        typeof parsed.enrolledAnnualCost === 'number' ? parsed.enrolledAnnualCost : 0,
      enrolledGrades:
        typeof parsed.enrolledGrades === 'number' ? parsed.enrolledGrades : undefined,
      enrolledStress:
        typeof parsed.enrolledStress === 'number' ? parsed.enrolledStress : undefined,
      universityPaymentMethod:
        parsed.universityPaymentMethod === 'parents' ||
        parsed.universityPaymentMethod === 'scholarship' ||
        parsed.universityPaymentMethod === 'nsfas_loan' ||
        parsed.universityPaymentMethod === 'bursary' ||
        parsed.universityPaymentMethod === 'self'
          ? parsed.universityPaymentMethod
          : undefined,
      studentLoanDebt:
        typeof parsed.studentLoanDebt === 'number' ? parsed.studentLoanDebt : 0,
      appliedBursaries: Array.isArray(parsed.appliedBursaries)
        ? parsed.appliedBursaries
        : [],
      awardedBursary:
        parsed.awardedBursary && typeof parsed.awardedBursary === 'object'
          ? parsed.awardedBursary
          : null,
      srcRole: typeof parsed.srcRole === 'string' ? parsed.srcRole : null,
      srcApproval: typeof parsed.srcApproval === 'number' ? parsed.srcApproval : undefined,
      srcTermYears: typeof parsed.srcTermYears === 'number' ? parsed.srcTermYears : 0,
      srcCampaignPoints:
        typeof parsed.srcCampaignPoints === 'number' ? parsed.srcCampaignPoints : 0,
      srcBudget: typeof parsed.srcBudget === 'number' ? parsed.srcBudget : undefined,
      myClique: typeof parsed.myClique === 'string' ? parsed.myClique : '',
      isStudying: Boolean(parsed.isStudying),
      droppedOutHigherEd: Array.isArray(parsed.droppedOutHigherEd)
        ? parsed.droppedOutHigherEd
        : [],
      societyState: ensureLivingSocietyState(parsed as SimState),
      farmingState: ensureFarmingState(parsed as SimState),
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
      ownedPhone: parsed.ownedPhone ?? null,
      ownedPhones: Array.isArray(parsed.ownedPhones) ? parsed.ownedPhones : [],
      ownedComputer: parsed.ownedComputer ?? null,
      ownedComputers: Array.isArray(parsed.ownedComputers) ? parsed.ownedComputers : [],
      payslipHistory: Array.isArray(parsed.payslipHistory) ? parsed.payslipHistory : [],
      uifTotalEmployee: typeof parsed.uifTotalEmployee === 'number' ? parsed.uifTotalEmployee : 0,
      uifTotalEmployer: typeof parsed.uifTotalEmployer === 'number' ? parsed.uifTotalEmployer : 0,
      gepfTotalEmployee: typeof parsed.gepfTotalEmployee === 'number' ? parsed.gepfTotalEmployee : 0,
      gepfTotalEmployer: typeof parsed.gepfTotalEmployer === 'number' ? parsed.gepfTotalEmployer : 0,
      gepfMemberNumber: typeof parsed.gepfMemberNumber === 'string' ? parsed.gepfMemberNumber : undefined,
      ytdGrossIncome: typeof parsed.ytdGrossIncome === 'number' ? parsed.ytdGrossIncome : 0,
      ytdPayePaid: typeof parsed.ytdPayePaid === 'number' ? parsed.ytdPayePaid : 0,
      ytdUifPaid: typeof parsed.ytdUifPaid === 'number' ? parsed.ytdUifPaid : 0,
      ytdGepfPaid: typeof parsed.ytdGepfPaid === 'number' ? parsed.ytdGepfPaid : 0,
      lastTaxFilingAge: typeof parsed.lastTaxFilingAge === 'number' ? parsed.lastTaxFilingAge : undefined,
      hrGrievances: Array.isArray(parsed.hrGrievances) ? parsed.hrGrievances : [],
      leaveDaysRemaining: typeof parsed.leaveDaysRemaining === 'number' ? parsed.leaveDaysRemaining : 21,
      lifetimeEarningsCents:
        typeof parsed.lifetimeEarningsCents === 'number' && Number.isFinite(parsed.lifetimeEarningsCents)
          ? parsed.lifetimeEarningsCents
          : 0,
      totalExpensesCents:
        typeof parsed.totalExpensesCents === 'number' && Number.isFinite(parsed.totalExpensesCents)
          ? parsed.totalExpensesCents
          : 0,
      householdArrearsCents:
        typeof parsed.householdArrearsCents === 'number' && Number.isFinite(parsed.householdArrearsCents)
          ? parsed.householdArrearsCents
          : 0,
      totalMonthsElapsed:
        typeof parsed.totalMonthsElapsed === 'number' && Number.isFinite(parsed.totalMonthsElapsed)
          ? parsed.totalMonthsElapsed
          : migratedAge * 12 + migratedMonths,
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
      qualifiedFields: Array.isArray(parsed.qualifiedFields) ? parsed.qualifiedFields : [],
      studyProgressByField:
        parsed.studyProgressByField && typeof parsed.studyProgressByField === 'object'
          ? parsed.studyProgressByField
          : {},
      studySessionsUsedThisPeriod:
        typeof parsed.studySessionsUsedThisPeriod === 'number'
          ? parsed.studySessionsUsedThisPeriod
          : 0,
      lastLevelUnlockLoggedAge:
        typeof parsed.lastLevelUnlockLoggedAge === 'number'
          ? parsed.lastLevelUnlockLoggedAge
          : migratedAge,
      pendingLevelUnlockToast: null,
      pendingQualificationToast: null,
      pendingPopupQueue: Array.isArray(parsed.pendingPopupQueue) ? parsed.pendingPopupQueue : [],
      pendingEyeExam: parsed.pendingEyeExam ?? null,
      eyeExamCooldownYears:
        typeof parsed.eyeExamCooldownYears === 'number' ? parsed.eyeExamCooldownYears : 0,
      wearsGlasses: Boolean(parsed.wearsGlasses),
      magicLessonsUnlocked: Boolean(parsed.magicLessonsUnlocked),
      magicSkill: typeof parsed.magicSkill === 'number' ? parsed.magicSkill : 0,
      stepParents: Array.isArray(parsed.stepParents) ? parsed.stepParents : [],
      stepSiblings: Array.isArray(parsed.stepSiblings) ? parsed.stepSiblings : [],
      stepParentTitle:
        typeof parsed.stepParentTitle === 'string' ? parsed.stepParentTitle : undefined,
      bestFriendIds: Array.isArray(parsed.bestFriendIds) ? parsed.bestFriendIds : [],
      heirlooms: Array.isArray(parsed.heirlooms) ? parsed.heirlooms : [],
      lastHeirloomClaimDate:
        typeof parsed.lastHeirloomClaimDate === 'string' ? parsed.lastHeirloomClaimDate : null,
      awardedRibbons: Array.isArray(parsed.awardedRibbons) ? parsed.awardedRibbons : [],
      eventCooldowns:
        parsed.eventCooldowns && typeof parsed.eventCooldowns === 'object'
          ? parsed.eventCooldowns
          : {},
      parentIllnessActive:
        typeof parsed.parentIllnessActive === 'string' ? parsed.parentIllnessActive : null,
      parentsDivorced: Boolean(parsed.parentsDivorced),
      parentRemarried: Boolean(parsed.parentRemarried),
      phoneJobApps: Array.isArray(parsed.phoneJobApps) ? parsed.phoneJobApps : [],
      phoneJobCooldowns:
        parsed.phoneJobCooldowns && typeof parsed.phoneJobCooldowns === 'object'
          ? parsed.phoneJobCooldowns
          : {},
      pendingPhoneJobPopup: parsed.pendingPhoneJobPopup ?? null,
      musicHobby:
        parsed.musicHobby && typeof parsed.musicHobby === 'object'
          ? {
              ...DEFAULT_MUSIC_HOBBY,
              ...parsed.musicHobby,
              songs: Array.isArray(parsed.musicHobby.songs) ? parsed.musicHobby.songs : [],
            }
          : { ...DEFAULT_MUSIC_HOBBY, songs: [] },
      ministryCareer:
        parsed.ministryCareer && typeof parsed.ministryCareer === 'object'
          ? { ...DEFAULT_MINISTRY_STATE, ...parsed.ministryCareer }
          : { ...DEFAULT_MINISTRY_STATE },
      politicsCampaign: parsed.politicsCampaign ?? null,
      logs,
      logOrder: 'asc',
    };
    migrated.qualifiedFields = ensureLegacyJobQualifiedOnState(migrated);
    if (!migrated.achievementsSilentSeedDone && migrated.age >= 1) {
      seedRetroactiveAchievementsSilently(migrated);
    }
    return migrated;
  } catch {
    return null;
  }
}

interface LifeLogEntriesProps {
  logs: SimState['logs'];
  visibleLogLimit: number;
  languageMode: GameLanguageMode;
  onShowOlder: () => void;
  sim: SimState;
  onOpenSection: (sectionId: LifeSectionId) => void;
}

const LifeLogEntries = memo<LifeLogEntriesProps>(
  ({ logs, visibleLogLimit, languageMode, onShowOlder, sim, onOpenSection }) => {
    const { totalUnique, hiddenCount, grouped } = useMemo(() => {
      const rawCleaned = cleanAchievementSpamFromLogs(logs);
      const seenIds = new Set<string>();
      const cleaned = rawCleaned.filter((entry) => {
        if (!entry.id) return true;
        if (seenIds.has(entry.id)) return false;
        seenIds.add(entry.id);
        return true;
      });
      const sliceStart = Math.max(0, cleaned.length - visibleLogLimit);
      const visible = cleaned.slice(sliceStart);
      const map = new Map<number, typeof visible>();
      for (const entry of visible) {
        const bucket = map.get(entry.age);
        if (bucket) bucket.push(entry);
        else map.set(entry.age, [entry]);
      }
      const sorted = Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
      return {
        totalUnique: cleaned.length,
        hiddenCount: Math.max(0, cleaned.length - visible.length),
        grouped: sorted,
      };
    }, [logs, visibleLogLimit]);

    return (
      <>
        {hiddenCount > 0 && totalUnique > visibleLogLimit && (
          <button
            type="button"
            onClick={onShowOlder}
            className="w-full mb-3 py-1.5 rounded-[8px] bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[11.5px] font-bold text-[#1E3A8A]"
          >
            Show older entries ({hiddenCount} more)
          </button>
        )}
        {grouped.map(([ageYears, items], groupIdx) => (
          <section
            key={`age-group-${ageYears}`}
            className={`${groupIdx === 0 ? 'mt-0' : 'mt-[24px]'} lifelog-entry`}
          >
            <div className="text-[#0B5FA5] font-bold text-[17px] leading-[1.3] mb-[6px] lifelog-entry">
              {`Age: ${ageYears} ${ageYears === 1 ? 'year' : 'years'}`}
            </div>
            {items.map((entry) => {
              const strippedEvent = entry.text
                .replace(/^\[?\d{1,2}:\d{2}(?::\d{2})?\]?\s*/i, '')
                .replace(/^Age:?\s*\d+\s*(?:years?|months?)(?:[,\s]+\d+\s*months?)?\s*[:\-]\s*/i, '')
                .replace(/^Age [^:\-]+[:\-]\s*/, '')
                .trim();
              const resolvedSection = resolveLogSectionId(entry);
              const pill = resolvedSection
                ? getSectionButtonMeta(sim, resolvedSection, entry.workplaceTag)
                : null;
              return (
                <div key={entry.id} className="mb-[6px] last:mb-0 lifelog-entry">
                  <p
                    data-storyline-log={entry.isStorylineThread ? 'true' : undefined}
                    className="text-[15px] font-normal leading-[1.45] text-[#666666] text-left min-w-0 break-words [overflow-wrap:anywhere] lifelog-entry"
                  >
                    <SlangText
                      text={strippedEvent}
                      languageMode={languageMode}
                      darkSurface={false}
                    />
                  </p>
                  {pill && (
                    <div className="mt-1">
                      <BackToSectionButton
                        sectionId={pill.sectionId}
                        emoji={pill.emoji}
                        label={pill.label}
                        onOpen={onOpenSection}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        ))}
      </>
    );
  }
);

export default function App() {
  const [bootSnapshot] = useState(() => {
    let restored: SimState | null = null;
    try {
      const slotLoaded = saveManager.loadSlot(PRIMARY_SAVE_SLOT, (rawData) =>
        migrateSavedState(JSON.stringify(rawData))
      );
      if (slotLoaded.ok && slotLoaded.data) {
        restored = slotLoaded.data;
      } else {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          restored = migrateSavedState(raw);
          if (restored) {
            saveManager.saveSlot(PRIMARY_SAVE_SLOT, restored, { label: restored.name });
          }
        }
      }
    } catch {
      // Ignore storage errors; preserve existing data untouched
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
    category: SocietyCategoryId | 'RECOMMENDED' | 'GRID';
    targetContactId?: string;
  } | null>(null);
  const [farmingHubOpen, setFarmingHubOpen] = useState(false);
  const [dangerDismissedEventId, setDangerDismissedEventId] = useState<string | null>(null);
  const [dangerExposition, setDangerExposition] = useState<DangerExpositionSession | null>(null);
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
  const [jobPageSubView, setJobPageSubView] = useState<OccupationSubView>('HUB');
  const [deathRecapDismissed, setDeathRecapDismissed] = useState(false);
  const [birthModalOpen, setBirthModalOpen] = useState(false);
  const [socialFeedback, setSocialFeedback] = useState<string | null>(null);
  const [resolvedChoiceModal, setResolvedChoiceModal] = useState<ResolvedSituationOutcome | null>(null);
  const [toastNews, setToastNews] = useState<NewsArticle | null>(null);
  const [openedNewsArticle, setOpenedNewsArticle] = useState<NewsArticle | null>(null);
  const [homeOpen, setHomeOpen] = useState(false);
  const [activeCommunityEncounter, setActiveCommunityEncounter] = useState<CommunityEncounterDef | null>(null);
  const [tuckShopOpen, setTuckShopOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [mzansiAchievements, setMzansiAchievements] = useState<PersistedMzansiAchievements>(() =>
    loadPersistedMzansiAchievements()
  );
  const [mzansiToastQueue, setMzansiToastQueue] = useState<MzansiAchievementDef[]>([]);
  const [toastAchievement, setToastAchievement] = useState<Pick<
    AchievementDef,
    'title' | 'description' | 'emoji' | 'category'
  > | null>(null);
  const [toastProgressionMsg, setToastProgressionMsg] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [saveManagerOpen, setSaveManagerOpen] = useState(false);
  const [humanityHubOpen, setHumanityHubOpen] = useState(false);
  const [livingNationOpen, setLivingNationOpen] = useState(false);
  const [mzansiHubView, setMzansiHubView] = useState<MzansiHubView | null>(null);
  const [newLifeConfirmOpen, setNewLifeConfirmOpen] = useState(false);
  const [confirmGrowAgeOpen, setConfirmGrowAgeOpen] = useState(false);
  const [userPrefs, setUserPrefs] = useState<MzansiUserPrefs>(() => loadUserPrefs());
  const [customContent, setCustomContent] = useState<CustomContentStore>(() => loadCustomContent());
  const [cemetery, setCemetery] = useState<CemeteryEntry[]>(() => loadCemetery());
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [streetActionsOpen, setStreetActionsOpen] = useState(false);
  const [syndicateCompanyOpen, setSyndicateCompanyOpen] = useState(false);
  const [soccerCareerOpen, setSoccerCareerOpen] = useState(false);
  const [specialPathModal, setSpecialPathModal] = useState<SpecialPathModalState | null>(null);
  const [marketplaceOpen, setMarketplaceOpen] = useState(false);
  const [activePackHubId, setActivePackHubId] = useState<MarketplaceItemId | null>(null);
  const [languageMode, setLanguageMode] = useState<GameLanguageMode>(() => loadLanguageMode());
  const [regionOverride, setRegionOverride] = useState<PlayerRegionCode | null>(() => loadRegionOverride());
  const effectiveRegion = resolveEffectiveRegion(regionOverride);
  const [agingLoading, setAgingLoading] = useState(false);
  const agingTimerRef = useRef<number | null>(null);
  const [educationOpen, setEducationOpen] = useState(false);
  const [universityApplyOpen, setUniversityApplyOpen] = useState(false);
  const [bursaryModalOpen, setBursaryModalOpen] = useState(false);
  const [bursaryTargetMajor, setBursaryTargetMajor] = useState<string | undefined>(undefined);
  const [srcModalOpen, setSrcModalOpen] = useState(false);
  const [schoolMenuADDTitle, setSchoolMenuADDTitle] = useState<'SCHOOL' | 'UNIVERSITY' | 'COLLEGE' | null>(null);
  const [gadgetStoreTab, setGadgetStoreTab] = useState<'phones' | 'computers' | null>(null);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [phoneInitialApp, setPhoneInitialApp] = useState<'HOME' | 'JOBS'>('HOME');
  const [computerOpen, setComputerOpen] = useState(false);
  const [deviceRequiredKind, setDeviceRequiredKind] = useState<'social' | 'computer' | null>(null);
  const [workplaceOpen, setWorkplaceOpen] = useState(false);
  const [refereeHubOpen, setRefereeHubOpen] = useState(false);
  const [refLockReasons, setRefLockReasons] = useState<string[] | null>(null);
  const [refWelcomePopup, setRefWelcomePopup] = useState<string | null>(null);
  const [hiddenShortcuts, setHiddenShortcuts] = useState<LifeSectionId[]>(() =>
    loadHiddenShortcuts()
  );
  const [lastSectionTabs, setLastSectionTabs] = useState<Partial<Record<LifeSectionId, string>>>(() =>
    loadLastSectionTabs()
  );
  const [lastWorkplaceTab, setLastWorkplaceTabState] = useState<WorkplaceTab>(() => {
    const saved = loadLastSectionTabs().work;
    return (saved as WorkplaceTab) || 'BOSS';
  });
  const setLastWorkplaceTab = useCallback((nextTab: WorkplaceTab) => {
    setLastWorkplaceTabState(nextTab);
    setLastSectionTabs((prev) => {
      const updated = { ...prev, work: nextTab };
      saveLastSectionTabs(updated);
      return updated;
    });
  }, []);
  const rememberSectionTab = useCallback((sectionId: LifeSectionId, tabKey: string) => {
    setLastSectionTabs((prev) => {
      const updated = { ...prev, [sectionId]: tabKey };
      saveLastSectionTabs(updated);
      return updated;
    });
  }, []);
  const [officeInterviewSession, setOfficeInterviewSession] = useState<OfficeInterviewSession | null>(null);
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
    const trackedCents = sim.lifetimeEarningsCents ?? 0;
    if (trackedCents > 0) return centsToWholeRands(trackedCents);
    try {
      const saved = Number(localStorage.getItem(`mylife_earned_${sim.id}`));
      return Number.isFinite(saved) && saved >= 0 ? saved : 0;
    } catch {
      return 0;
    }
  });

  const prevAliveRef = useRef<boolean>(sim.alive);
  const [visibleLogLimit, setVisibleLogLimit] = useState(50);
  const [hasNewEntriesBelow, setHasNewEntriesBelow] = useState(false);
  const userScrolledUpRef = useRef(false);
  const prevLogLenRef = useRef<number>(sim.logs.length);
  const prevLogAgeKeyRef = useRef<string>(`${sim.age}_${sim.months ?? 0}`);
  const pendingForceScrollRef = useRef(false);
  const savedLogScrollTopRef = useRef<number | null>(null);
  const pendingPrependAnchorRef = useRef<{ scrollHeight: number; scrollTop: number } | null>(null);
  const agingBusyRef = useRef(false);
  const [lockedJobPopup, setLockedJobPopup] = useState<{
    title: string;
    reason: string;
    unlockAge?: number;
    field?: QualificationFieldId | null;
    readyExam?: boolean;
    experienceShort?: number;
    studyFeedback?: string | null;
  } | null>(null);
  const [drivingLicensePopupOpen, setDrivingLicensePopupOpen] = useState(false);
  const prevAgeSeenRef = useRef<number>(sim.age);
  const lastAgeTapRef = useRef<number>(0);
  const pendingTrialResultRef = useRef<ReturnType<typeof completeJobTrial> | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const idleSaveIdRef = useRef<number | null>(null);
  const saveErrorShownRef = useRef(false);
  const prevMoneyTrackRef = useRef<{ id: string; money: number }>({
    id: sim.id,
    money: sim.money,
  });
  const logMainRef = useRef<HTMLElement | null>(null);

  const latestSimRef = useRef<SimState>(sim);
  latestSimRef.current = sim;

  const saveStateImmediately = useCallback((state: SimState) => {
    latestSimRef.current = state;
    const runSave = () => {
      idleSaveIdRef.current = null;
      saveTimerRef.current = null;
      const current = latestSimRef.current;
      try {
        const saved = saveManager.saveSlot(PRIMARY_SAVE_SLOT, current, {
          label: current.name,
          mirrorIndexedDb: true,
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
        if (!saved.ok && !saveErrorShownRef.current) {
          saveErrorShownRef.current = true;
          setNotice(saved.error || 'Save failed - storage full');
        }
      } catch {
        if (!saveErrorShownRef.current) {
          saveErrorShownRef.current = true;
          setNotice('Save failed - storage full');
        }
      }
    };
    const cancelRic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
    if (idleSaveIdRef.current !== null && typeof cancelRic === 'function') {
      cancelRic(idleSaveIdRef.current);
      idleSaveIdRef.current = null;
    }
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (typeof ric === 'function') {
      idleSaveIdRef.current = ric(runSave);
    } else {
      saveTimerRef.current = window.setTimeout(runSave, 0);
    }
  }, []);

  // Immediate flush when the app enters the background (Android / mobile browser safety)
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        const current = latestSimRef.current;
        if (current) {
          saveManager.saveSlot(PRIMARY_SAVE_SLOT, current, {
            label: current.name,
            mirrorIndexedDb: true,
          });
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
          } catch {
            // Preserve previous valid save on quota failure
          }
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      const cancelRic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idleSaveIdRef.current !== null && typeof cancelRic === 'function') {
        cancelRic(idleSaveIdRef.current);
        idleSaveIdRef.current = null;
      }
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    };
  }, []);

  const isLogNearBottom = useCallback(() => {
    const el = logMainRef.current;
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight <= 100;
  }, []);

  const scrollLogToBottom = useCallback((force = false) => {
    if (force) {
      pendingForceScrollRef.current = true;
      userScrolledUpRef.current = false;
    }
    requestAnimationFrame(() => {
      const el = logMainRef.current;
      if (!el) return;
      const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      if (force || (!userScrolledUpRef.current && distFromBottom <= 140)) {
        el.scrollTop = el.scrollHeight;
        pendingForceScrollRef.current = false;
        setHasNewEntriesBelow(false);
      } else {
        setHasNewEntriesBelow(true);
      }
    });
  }, []);

  const handleShowOlderLogs = useCallback(() => {
    const el = logMainRef.current;
    if (el) {
      pendingPrependAnchorRef.current = {
        scrollHeight: el.scrollHeight,
        scrollTop: el.scrollTop,
      };
    }
    userScrolledUpRef.current = true;
    setVisibleLogLimit((n) => n + 50);
  }, []);

  useLayoutEffect(() => {
    const anchor = pendingPrependAnchorRef.current;
    const el = logMainRef.current;
    if (!anchor || !el) return;
    pendingPrependAnchorRef.current = null;
    const delta = el.scrollHeight - anchor.scrollHeight;
    el.scrollTop = Math.max(0, anchor.scrollTop + delta);
    savedLogScrollTopRef.current = el.scrollTop;
  }, [visibleLogLimit]);

  useEffect(() => {
    saveStateImmediately(sim);
  }, [sim, saveStateImmediately]);

  // Trigger 18th birthday toast + Driving License prompt right after crossing 18
  useEffect(() => {
    if (prevAgeSeenRef.current < 18 && sim.age >= 18 && sim.alive && !sim.prison?.inPrison) {
      setNotice('🎉 You are 18! All jobs unlocked!');
      if (
        !sim.pendingHighSchoolGrad &&
        !sim.pendingHighSchoolSelection &&
        !sim.pendingGrade12Acceptance &&
        !sim.pendingPostMatricCatalog
      ) {
        setDrivingLicensePopupOpen(true);
      }
    }
    prevAgeSeenRef.current = sim.age;
  }, [
    sim.age,
    sim.alive,
    sim.prison?.inPrison,
    sim.pendingHighSchoolGrad,
    sim.pendingHighSchoolSelection,
    sim.pendingGrade12Acceptance,
    sim.pendingPostMatricCatalog,
  ]);

  // One-time Grade 12 Applications popup if player is in Grade 12 (handles existing saves too)
  useEffect(() => {
    if (
      sim.alive &&
      !sim.prison?.inPrison &&
      isPlayerInGrade12(sim) &&
      !sim.grade12AppsPopupShown &&
      !sim.pendingGrade12AppsOpen &&
      !sim.pendingReportCard &&
      !sim.pendingHighSchoolSelection
    ) {
      const next = openApplicationsPopup(sim);
      setSim(next);
      saveStateImmediately(next);
    }
  }, [sim, saveStateImmediately]);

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
    const ageKey = `${sim.age}_${sim.months ?? 0}`;
    const lenChanged = sim.logs.length > prevLogLenRef.current;
    const ageChanged = ageKey !== prevLogAgeKeyRef.current;
    prevLogLenRef.current = sim.logs.length;
    prevLogAgeKeyRef.current = ageKey;

    if (activeTab !== 'LOG') return;
    if (!lenChanged && !ageChanged && !pendingForceScrollRef.current) {
      // Restore scroll position when returning to Life Log from another tab
      const saved = savedLogScrollTopRef.current;
      if (saved !== null) {
        requestAnimationFrame(() => {
          const el = logMainRef.current;
          if (el) el.scrollTop = saved;
        });
      }
      return;
    }

    requestAnimationFrame(() => {
      const el = logMainRef.current;
      if (!el) return;
      if (
        pendingForceScrollRef.current ||
        (userPrefs.autoScrollLog && (ageChanged || !userScrolledUpRef.current))
      ) {
        el.scrollTop = el.scrollHeight;
        savedLogScrollTopRef.current = el.scrollTop;
        pendingForceScrollRef.current = false;
        userScrolledUpRef.current = false;
        setHasNewEntriesBelow(false);
      } else {
        setHasNewEntriesBelow(true);
      }
    });
  }, [sim.logs.length, sim.age, sim.months, activeTab, userPrefs.autoScrollLog]);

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
    const t = setTimeout(() => setToastNews(null), 3000);
    return () => clearTimeout(t);
  }, [toastNews]);

  useEffect(() => {
    const res = evaluateMzansiAchievements(sim, mzansiAchievements);
    if (
      res.newlyUnlocked.length > 0 ||
      res.persisted.updatedAt !== mzansiAchievements.updatedAt
    ) {
      const countersChanged =
        JSON.stringify(res.persisted.counters) !== JSON.stringify(mzansiAchievements.counters);
      if (res.newlyUnlocked.length > 0 || countersChanged) {
        setMzansiAchievements(res.persisted);
      }
      if (res.newlyUnlocked.length > 0 && userPrefs.showAchievementToasts) {
        setMzansiToastQueue((prev) => [...prev, ...res.newlyUnlocked]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    sim.age,
    sim.months,
    sim.alive,
    sim.money,
    sim.job?.id,
    sim.job?.title,
    sim.jobMonthsWorked,
    sim.matricTier,
    sim.schoolDroppedOut,
    sim.universityDegree,
    sim.collegeDiploma,
    sim.srcRole,
    sim.kidsCount,
    sim.jailCount,
    sim.escapedPrisonCount,
    sim.hasCriminalRecord,
    sim.isGodfather,
    sim.ownedCars?.length,
    sim.ownedHouses?.length,
    sim.ownedShops?.length,
    sim.contacts?.length,
    sim.stats.health,
    sim.stats.happiness,
    sim.stats.smarts,
    sim.stats.looks,
    sim.farmingState?.harvestCount,
    sim.farmingState?.landStatus,
    sim.actionCounters?.crimesCommittedCount,
    sim.logs.length,
    userPrefs.showAchievementToasts,
  ]);

  useEffect(() => {
    if (toastAchievement || mzansiToastQueue.length === 0) return;
    const [nextAch, ...rest] = mzansiToastQueue;
    setMzansiToastQueue(rest);
    if (userPrefs.showAchievementToasts) {
      setToastAchievement({
        title: nextAch.title,
        description: nextAch.description,
        emoji: nextAch.emoji,
        category: nextAch.category as AchievementDef['category'],
      });
      soundFX.playCashSound();
    }
  }, [toastAchievement, mzansiToastQueue, userPrefs.showAchievementToasts]);

  useEffect(() => {
    if (!sim.alive || !sim.pendingAchievementToast || toastAchievement) return;
    if (userPrefs.showAchievementToasts) {
      setToastAchievement(sim.pendingAchievementToast);
      soundFX.playCashSound();
    }
    setSim((prev) => dismissPendingAchievement(prev));
  }, [sim.alive, sim.pendingAchievementToast, toastAchievement, userPrefs.showAchievementToasts]);

  useEffect(() => {
    if (!toastAchievement) return;
    const t = setTimeout(() => setToastAchievement(null), 3000);
    return () => clearTimeout(t);
  }, [toastAchievement]);

  useEffect(() => {
    if (!sim.alive || toastProgressionMsg) return;
    if (sim.pendingQualificationToast) {
      setToastProgressionMsg(sim.pendingQualificationToast);
      setSim((prev) => dismissQualificationToast(prev));
      soundFX.playSuccessChord();
      return;
    }
    if (sim.pendingLevelUnlockToast) {
      const lu = sim.pendingLevelUnlockToast;
      const preview = lu.unlocks.slice(0, 3).join(', ');
      setToastProgressionMsg(`🎉 Level Unlocked: Age ${lu.age}! ${preview}`);
      setSim((prev) => dismissLevelUnlockToast(prev));
      soundFX.playCashSound();
    }
  }, [sim.alive, sim.pendingLevelUnlockToast, sim.pendingQualificationToast, toastProgressionMsg]);

  useEffect(() => {
    if (!toastProgressionMsg) return;
    const t = setTimeout(() => setToastProgressionMsg(null), 3000);
    return () => clearTimeout(t);
  }, [toastProgressionMsg]);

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
    Boolean(sim.pendingGrade12AppsOpen) ||
    Boolean(sim.pendingGrade12Acceptance) ||
    Boolean(sim.pendingPostMatricCatalog) ||
    Boolean(sim.pendingCollegeLifeMenu) ||
    Boolean(sim.pendingCollegeGradModal) ||
    Boolean(sim.pendingAttackEncounter) ||
    Boolean(sim.pendingStreetScene) ||
    Boolean(sim.pendingUniversalScene) ||
    Boolean(sim.pendingBusinessDrama) ||
    Boolean(sim.pendingBusinessWar) ||
    Boolean(sim.pendingBrokerEvent) ||
    Boolean(sim.pendingAuditEvent) ||
    Boolean(sim.dangerState?.pendingEvent) ||
    Boolean(dangerExposition);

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
      Boolean(sim.pendingAuditEvent) ||
      refereeHubOpen ||
      Boolean(refLockReasons) ||
      Boolean(refWelcomePopup);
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
    refereeHubOpen,
    refLockReasons,
    refWelcomePopup,
  ]);

  const closeAllModals = useCallback((keepOutcome = false) => {
    setSocialMediaOpen(false);
    setGadgetStoreTab(null);
    setPhoneOpen(false);
    setComputerOpen(false);
    setDeviceRequiredKind(null);
    setWorkplaceOpen(false);
    setRefereeHubOpen(false);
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
    setLockedJobPopup(null);
    setDrivingLicensePopupOpen(false);
    setSchoolMenuADDTitle(null);
    setSaveManagerOpen(false);
    setHumanityHubOpen(false);
    setLivingNationOpen(false);
    setMzansiHubView(null);
    setNewLifeConfirmOpen(false);
    setConfirmGrowAgeOpen(false);
    setBrokerTrainingOpen(false);
    setEmbezzleTarget(null);
    setLivingSocietyConfig(null);
    setFarmingHubOpen(false);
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
        sectionId?: LifeSectionId;
      }
    ) => {
      const resolvedActionSection =
        opts.sectionId ?? inferSectionIdFromAction(opts.actionLabel, opts.resultText) ?? undefined;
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
              sectionId: resolvedActionSection,
              workplaceTag: resolvedActionSection === 'work' && nextSim.job ? (nextSim.job.workplace || 'Work') : undefined,
            },
          ],
        };
      } else {
        const lastIdx = nextSim.logs.length - 1;
        const lastEntry = nextSim.logs[lastIdx];
        if (lastEntry) {
          const needsEffects = effects.length > 0 && (!lastEntry.effects || lastEntry.effects.length === 0);
          const needsSection = Boolean(resolvedActionSection && !lastEntry.sectionId);
          if (needsEffects || needsSection) {
            const updatedLogs = [...nextSim.logs];
            updatedLogs[lastIdx] = {
              ...lastEntry,
              ...(needsEffects ? { effects } : {}),
              ...(needsSection ? { sectionId: resolvedActionSection } : {}),
            };
            finalNext = { ...nextSim, logs: updatedLogs };
          }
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
    if (!sim.alive || agingBusyRef.current || agingLoading || activeJobTrial || now - lastAgeTapRef.current < 600) return;
    triggerEffect('click');
    agingBusyRef.current = true;
    lastAgeTapRef.current = now;
    setAgingLoading(true);
    if (agingTimerRef.current !== null) {
      window.clearTimeout(agingTimerRef.current);
    }
    agingTimerRef.current = window.setTimeout(() => {
      agingBusyRef.current = false;
      setAgingLoading(false);
      agingTimerRef.current = null;
    }, 600);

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
              container.scrollTop = container.scrollHeight;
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
      scrollLogToBottom(true);
      if (!result.state.alive) {
        triggerEffect('fail');
      } else if (result.hasChoice) {
        soundFX.playPopup();
      } else if (
        result.state.age >= 6 &&
        !result.state.pendingReportCard &&
        !result.state.pendingHighSchoolSelection &&
        !result.state.pendingChildLunch &&
        !result.state.prison?.inPrison &&
        Math.random() < 0.25
      ) {
        setActiveCommunityEncounter(pickCommunityEncounter(result.state));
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
        items[items.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        container.scrollTop = container.scrollHeight;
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
        container.scrollTop = container.scrollHeight;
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
      if (deviceRequiredKind) {
        if (e.code === 'Escape') setDeviceRequiredKind(null);
        return;
      }
      if (gadgetStoreTab) {
        if (e.code === 'Escape') setGadgetStoreTab(null);
        return;
      }
      if (phoneOpen) {
        if (e.code === 'Escape') setPhoneOpen(false);
        return;
      }
      if (computerOpen) {
        if (e.code === 'Escape') setComputerOpen(false);
        return;
      }
      if (workplaceOpen) {
        if (e.code === 'Escape') setWorkplaceOpen(false);
        return;
      }
      if (refereeHubOpen) {
        if (e.code === 'Escape') setRefereeHubOpen(false);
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

  // Track true lifetime earnings (salaries, royalties, business profit) — never loans/withdrawals/transfers!
  useEffect(() => {
    const trackedCents = sim.lifetimeEarningsCents ?? 0;
    if (trackedCents > 0) {
      const earnedRands = centsToWholeRands(trackedCents);
      setMoneyEarned(earnedRands);
      try {
        localStorage.setItem(`mylife_earned_${sim.id}`, String(earnedRands));
      } catch {
        // Ignore
      }
      prevMoneyTrackRef.current = { id: sim.id, money: sim.money };
      return;
    }
    const prev = prevMoneyTrackRef.current;
    if (prev.id !== sim.id) {
      prevMoneyTrackRef.current = { id: sim.id, money: sim.money };
      setMoneyEarned(0);
      try {
        localStorage.setItem(`mylife_earned_${sim.id}`, '0');
      } catch {
        // Ignore
      }
    }
  }, [sim.id, sim.lifetimeEarningsCents, sim.money]);

  // Play death sound, award death ribbons & record Cemetery entry ONLY when death triggers (alive: true -> false)
  useEffect(() => {
    if (prevAliveRef.current && !sim.alive) {
      closeAllModals(false);
      setDeathRecapDismissed(false);
      playDeathSound();
      const ribbons = awardDeathRibbons(sim);
      const primaryRibbon = computePrimaryRibbon(sim);
      const updatedCemetery = recordLifeInCemetery({
        id: `${sim.id}_${Date.now()}`,
        name: sim.name,
        gender: sim.gender,
        age: sim.age,
        city: sim.city,
        jobTitle: sim.job?.title ?? 'Unemployed',
        netWorthZar: Math.round(sim.money),
        ribbonName: primaryRibbon.name,
        ribbonEmoji: primaryRibbon.emoji,
        diedAtIso: new Date().toISOString(),
      });
      setCemetery(updatedCemetery);
      setSim((prev) => ({
        ...prev,
        awardedRibbons: Array.from(new Set([...(prev.awardedRibbons ?? []), ...ribbons])),
      }));
    }
    prevAliveRef.current = sim.alive;
  }, [sim, closeAllModals, playDeathSound]);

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

  const isSpecialJob = (j: JobDefinition) => isSpecialCareerJob(j);
  const isDangerousJob = (j: JobDefinition) => j.sector === 'Criminal';

  const marketJobs = SA_JOBS.filter((j) => !isPhoneOnlyDegreeJob(j));

  const jobGroups: {
    id: 'normal' | 'special' | 'danger';
    title: string;
    subtitle: string;
    items: JobDefinition[];
  }[] = [
    {
      id: 'special',
      title: 'Special Careers',
      subtitle: 'Politics, Ministry, Music, Acting, Sport, Business & Hustles — unique paths',
      items: marketJobs.filter((j) => !isDangerousJob(j) && isSpecialJob(j)),
    },
    {
      id: 'normal',
      title: 'Jobs',
      subtitle: 'Entry, trade, retail, hospitality & part-time roles (no degree needed)',
      items: marketJobs.filter((j) => isMarketNormalJob(j)),
    },
    {
      id: 'danger',
      title: '⚠️ DANGEROUS JOBS — You can die or go to prison',
      subtitle: 'Street hustle & underworld initiation tests — high cash, high SAPS/death risk',
      items: marketJobs.filter((j) => isDangerousJob(j)),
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
  const unlockedAchievementCount = useMemo(
    () => new Set(sim.unlockedAchievements ?? []).size,
    [sim.unlockedAchievements]
  );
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
        sim.pendingEyeExam ||
        sim.pendingPhoneJobPopup ||
        (sim.pendingPopupQueue?.length ?? 0) > 0 ||
        pendingChoiceEntry ||
        resolvedChoiceModal)
  );

  return (
    <div
      id="mzansi-app-shell"
      data-mzansi-theme={userPrefs.themeMode}
      className={`h-[100dvh] flex flex-col overflow-hidden overflow-x-hidden font-sans bg-[#F3F4F6]`}
    >
      {deathSoundSrc && <audio id="deathSound" src={deathSoundSrc} preload="auto" />}
      <ActionEffectsOverlay />
      {toastAchievement && sim.alive && !hasBlockingQueuePopup ? (
        <AchievementToastBanner
          achievement={toastAchievement}
          isBlack={isBlack}
          onOpen={() => {
            setToastAchievement(null);
            closeAllModals(false);
            setAchievementsOpen(true);
          }}
          onDismiss={() => setToastAchievement(null)}
        />
      ) : toastProgressionMsg && sim.alive && !hasBlockingQueuePopup ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[56px] left-1/2 -translate-x-1/2 z-[215] pointer-events-none max-w-[92vw] px-3.5 py-2 rounded-full bg-[#0A1931]/95 text-white border border-white/25 text-[12px] font-bold shadow-xl text-center leading-snug break-words"
        >
          {toastProgressionMsg}
        </div>
      ) : toastNews && sim.alive && !hasBlockingQueuePopup ? (
        <NewsNotificationBanner
          article={toastNews}
          isBlack={isBlack}
          onOpen={(article) => {
            setToastNews(null);
            closeAllModals(false);
            setOpenedNewsArticle(article);
          }}
          onDismiss={() => setToastNews(null)}
        />
      ) : soundToast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[56px] left-1/2 -translate-x-1/2 z-[220] pointer-events-none px-3.5 py-1.5 rounded-full bg-[#0A1931]/95 text-white border border-white/25 text-[12px] font-bold shadow-xl whitespace-nowrap"
        >
          {soundToast}
        </div>
      ) : null}
      <div className="flex-1 max-w-3xl w-full mx-auto flex flex-col min-h-0">
        {activeTab === 'LOG' && (
          <>
            {/* [1] TOP BAR - DARK BLUE #1E3A8A (compact 48px total) */}
        <header className="shrink-0 h-[48px] bg-[#1E3A8A] text-[#FFFFFF] border-b border-[#1E40AF] flex flex-col justify-center">
          {/* Ultra-thin corner bar */}
          <div className="px-2 pt-0.5 flex items-center justify-between text-[9.5px] leading-none">
            <button
              type="button"
              onClick={() => {
                closeAllModals(false);
                setMenuOpen(true);
              }}
              aria-label="Open Menu"
              className="inline-flex items-center gap-0.5 font-extrabold tracking-tight text-white hover:text-white/90"
            >
              <Menu className="w-3 h-3 text-white" />
              <span>MzansiLife</span>
            </button>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  closeAllModals(false);
                  setAchievementsOpen(true);
                }}
                aria-label="Achievements"
                className="inline-flex items-center gap-0.5 font-bold text-white hover:text-white/90 tabular-nums"
              >
                <Trophy className="w-2.5 h-2.5 text-[#FFD700]" />
                <span>{unlockedAchievementCount}/{totalAchievementCount}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  closeAllModals(false);
                  setMarketplaceOpen(true);
                }}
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
              onClick={() => {
                closeAllModals(false);
                setInfoOpen(true);
              }}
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
                <div className="text-[10px] font-normal text-white/85 truncate tabular-nums">
                  {headerAgePart} · {jobSubtitle}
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
              <span className="text-[12px] font-bold tabular-nums text-white/90 whitespace-nowrap">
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
                const el = logMainRef.current;
                if (el) savedLogScrollTopRef.current = el.scrollTop;
                const nearBottom = isLogNearBottom();
                userScrolledUpRef.current = !nearBottom;
                if (nearBottom && hasNewEntriesBelow) {
                  setHasNewEntriesBelow(false);
                }
              }}
              id="lifeLog"
              className="flex-1 min-h-0 p-[10px] journal-scroll lifelog-scroll bg-[#FFFFFF] text-[#666666] text-left rounded-[10px] font-[family-name:var(--font-lifelog)]"
            >
              <div className="pb-1 text-left bg-[#FFFFFF]">
                <LifeLogEntries
                  logs={sim.logs}
                  visibleLogLimit={visibleLogLimit}
                  languageMode={languageMode}
                  onShowOlder={handleShowOlderLogs}
                  sim={sim}
                  onOpenSection={(sectionId) => {
                    setPrisonOpen(false);
                    closeAllModals(false);
                    switch (sectionId) {
                      case 'work':
                        if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
                        else if (sim.job) setWorkplaceOpen(true);
                        else {
                          setShowOtherJobs(true);
                          setJobPageSubView('CATEGORIES');
                          setActiveTab('JOB');
                        }
                        break;
                      case 'referee':
                        if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
                        break;
                      case 'activities':
                        setLivingSocietyConfig({ category: 'GRID' });
                        break;
                      case 'threats':
                        setInfoOpen(true);
                        break;
                      case 'school':
                        setActiveTab('SCHOOL');
                        break;
                      case 'football':
                        if (sim.job && /football|soccer|psl|athlete/i.test(sim.job.title)) {
                          setSoccerCareerOpen(true);
                        } else {
                          setFootballOpen(true);
                        }
                        break;
                      case 'music':
                        rememberSectionTab('music', 'music');
                        setRealWorldHub('music');
                        break;
                      case 'gym':
                        rememberSectionTab('gym', 'PHYSICAL_HEALTH');
                        setLivingSocietyConfig({ category: 'PHYSICAL_HEALTH' });
                        break;
                      case 'dating': {
                        const savedTab = lastSectionTabs.dating;
                        setLivingSocietyConfig({
                          category: savedTab === 'MARRIAGE' ? 'MARRIAGE' : 'DATING',
                        });
                        break;
                      }
                      case 'family':
                        setActiveTab('RELATIONSHIPS');
                        break;
                      case 'clinic':
                        rememberSectionTab('clinic', 'PHYSICAL_HEALTH');
                        setLivingSocietyConfig({ category: 'PHYSICAL_HEALTH' });
                        break;
                      case 'shop':
                        setShoppingOpen(true);
                        break;
                      case 'home':
                        setHomeOpen(true);
                        break;
                      case 'business':
                        rememberSectionTab('business', 'business');
                        setRealWorldHub('business');
                        break;
                      case 'courses':
                        setCoursesOpen(true);
                        break;
                      case 'church':
                        rememberSectionTab('church', 'CULTURE_AND_SPIRITUALITY');
                        setLivingSocietyConfig({ category: 'CULTURE_AND_SPIRITUALITY' });
                        break;
                      case 'police':
                        rememberSectionTab('police', 'CRIME_AND_CONSEQUENCES');
                        setLivingSocietyConfig({ category: 'CRIME_AND_CONSEQUENCES' });
                        break;
                    }
                  }}
                />

                {!sim.alive && (
                  <div className="mt-4 pt-3 border-t space-y-2 border-slate-200">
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
              </div>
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
                className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#1E3A8A] text-white text-[11px] font-bold shadow z-20"
              >
                ↓ New entries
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
          <div className="px-3 pt-2 pb-1">
            <button
              type="button"
              onClick={() =>
                setSchoolMenuADDTitle(
                  sim.collegeState
                    ? sim.collegeState.type === 'university'
                      ? 'UNIVERSITY'
                      : 'COLLEGE'
                    : 'SCHOOL'
                )
              }
              className="w-full py-2.5 rounded-xl bg-[#1e40ff] hover:bg-[#1d4ed8] text-white font-black text-[13.5px] tracking-wide shadow"
            >
              🏫 Open{' '}
              {sim.collegeState
                ? sim.collegeState.type === 'university'
                  ? 'UNIVERSITY'
                  : 'COLLEGE'
                : 'SCHOOL'}{' '}
              Menu (Activities, Class, Party, Faculty...)
            </button>
          </div>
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
            onOpenHigherEd={() => {
              if (sim.isStudying || hasComputer(sim)) setEducationOpen(true);
              else setDeviceRequiredKind('computer');
            }}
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
            onOpenPhone={() => {
              if (sim.ownedPhone) setPhoneOpen(true);
              else setGadgetStoreTab('phones');
            }}
            onOpenComputer={() => {
              if (sim.ownedComputer) setComputerOpen(true);
              else setGadgetStoreTab('computers');
            }}
            onOpenGadgetStore={() => setGadgetStoreTab('phones')}
            onGateBlocked={(opts) => {
              soundFX.playWarningTone();
              const progress = opts.field ? getFieldProgress(sim, opts.field) : 0;
              setLockedJobPopup({
                title: opts.title,
                reason: opts.reason,
                unlockAge: sim.age < opts.unlockAge ? opts.unlockAge : undefined,
                field: sim.age >= opts.unlockAge ? opts.field : null,
                readyExam: Boolean(opts.field && sim.age >= opts.unlockAge && progress >= 100 && !isFieldQualified(sim, opts.field)),
                studyFeedback: null,
              });
            }}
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
              <div className={jobPageSubView === 'HUB' ? '' : 'divide-y divide-black/10'}>
                {jobPageSubView !== 'HUB' && sim.isStudying && !sim.prison?.inPrison && (
                  <div className="my-2 rounded-[10px] border border-slate-200 overflow-hidden bg-white shadow-xs">
                    <div className="px-3 py-1.5 bg-[#64748B] text-white text-[11px] font-black uppercase tracking-wider">
                      You
                    </div>
                    <button
                      type="button"
                      onClick={() => setSchoolMenuADDTitle('SCHOOL')}
                      className="w-full px-3 py-2.5 flex items-center justify-between gap-3 border-b border-slate-200 hover:bg-slate-50 text-left"
                    >
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <span className="text-xl shrink-0">🏛️</span>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-extrabold text-[#111827] truncate">
                              {sim.enrolledSchool || 'University'}
                            </span>
                            <span className="text-[11px] font-bold text-slate-600 tabular-nums shrink-0">
                              Grades {Math.round(sim.enrolledGrades ?? 50)}%
                            </span>
                          </div>
                          <div className="h-[9px] w-full bg-slate-200 overflow-hidden">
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
                      <span className="text-slate-400 text-sm font-bold shrink-0">›</span>
                    </button>
                    <div className="w-full px-3 py-2.5 flex items-center gap-2.5">
                      <span className="text-xl shrink-0">📅</span>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13.5px] font-extrabold text-[#111827]">
                            Schedule
                          </span>
                          <span className="text-[11px] font-bold text-slate-600 tabular-nums shrink-0">
                            Stress {Math.round(sim.enrolledStress ?? 20)}%
                          </span>
                        </div>
                        <div className="h-[9px] w-full bg-slate-200 overflow-hidden">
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
                )}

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
                  <div className="py-2 text-[11.5px] text-amber-700 font-semibold">
                    ⚠️ Criminal Record on file — Clean-record Police, Corporate, Law & Medical jobs are locked.
                  </div>
                )}

                {/* Compact Top Status Banner: Grade 12 Matric, Smarts/Looks (always visible on Hub) */}
                {jobPageSubView === 'HUB' && (
                  <div className="my-2 px-3 py-2.5 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-between text-xs flex-wrap gap-2">
                    <div className="min-w-0">
                      <span className="font-black text-[#0A1931]">{matricLabel}</span>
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
                          📞 Callback pending from {sim.pendingJobCallback.bossName}
                        </div>
                      )}
                    </div>
                    <span className="font-mono font-bold tabular-nums text-slate-600 shrink-0">
                      Smarts {sim.stats.smarts}% · Looks {sim.stats.looks}%
                    </span>
                  </div>
                )}

                {/* MAIN JOB HUB: CLEAN WHITE LIST LAYOUT (You / Just For You / All) */}
                {jobPageSubView === 'HUB' && (
                  <OccupationFourCardHub
                    employedTitle={sim.job?.title ?? null}
                    stressPct={sim.enrolledStress ?? (sim.job ? 25 : 10)}
                    hasComputerOwned={hasComputer(sim)}
                    hasPhoneOwned={Boolean(sim.ownedPhone)}
                    cheapestComputerPrice={Math.min(...COMPUTER_CATALOG.map((c) => c.price))}
                    cheapestPhonePrice={Math.min(...PHONE_CATALOG.map((p) => p.price))}
                    needsDiploma={Boolean(sim.age >= 18 && sim.schoolDroppedOut && sim.matricTier === 'NONE')}
                    careerHistoryCount={sim.careerHistory?.length ?? 0}
                    disabled={Boolean(sim.prison?.inPrison)}
                    onOpenWorkActivities={() => setJobPageSubView('WORK_ACTIVITIES')}
                    onOpenCategories={() => setJobPageSubView('CATEGORIES')}
                    onSelectCategory={(sector) => {
                      setJobSectorFilter(sector);
                      setJobPageSubView('CATEGORY_JOBS');
                    }}
                    onOpenComputer={() => setComputerOpen(true)}
                    onBuyComputer={() => setGadgetStoreTab('computers')}
                    onOpenPhoneJobs={() => {
                      setPhoneInitialApp('JOBS');
                      setPhoneOpen(true);
                    }}
                    onBuyPhone={() => setGadgetStoreTab('phones')}
                    onOpenEducation={() => {
                      if (sim.isStudying || hasComputer(sim)) setEducationOpen(true);
                      else if (sim.age >= 18 && sim.schoolDroppedOut && sim.matricTier === 'NONE') {
                        setCoursesOpen(true);
                      } else {
                        setDeviceRequiredKind('computer');
                      }
                    }}
                    onOpenFreelance={() => setOccupationHubMode('FREELANCE')}
                    onOpenCareerHistory={() => setScriptwriterModal('career_history')}
                  />
                )}

                {/* SUB-VIEW 1: JOB CATEGORIES LIST */}
                {jobPageSubView === 'CATEGORIES' && (() => {
                  const countSector = (s: JobSectorId) =>
                    marketJobs.filter((j) => j.sector === s).length;
                  const categories: OccupationCategoryItem[] = [
                    { id: 'ALL', emoji: '🌐', title: 'All Careers', subtitle: 'Browse every career, Sport, Music, Ministry & more', count: marketJobs.length },
                    { id: 'Teen & Youth', emoji: '🧢', title: 'Teen & Youth', subtitle: 'Early hustles, part-time & starter shifts', count: countSector('Teen & Youth') },
                    { id: 'Sport', emoji: '⚽', title: 'Sports / SAFA', subtitle: 'Football Referee, Soccer Star & sports careers', count: countSector('Sport') },
                    { id: 'Music', emoji: '🎤', title: 'Music', subtitle: 'Music Hobby, Record Deals & artist roles', count: countSector('Music') },
                    { id: 'Entertainment', emoji: '🎬', title: 'Entertainment', subtitle: 'Acting, media, film & fame paths', count: countSector('Entertainment') },
                    { id: 'Trades', emoji: '🔧', title: 'Trades', subtitle: 'Electrician, mechanic, plumbing & artisan roles', count: countSector('Trades') },
                    { id: 'Business', emoji: '💼', title: 'Business', subtitle: 'Retail, entrepreneurship & commerce', count: countSector('Business') },
                    { id: 'Transport', emoji: '🚕', title: 'Transport', subtitle: 'Taxi, logistics, courier & driving careers', count: countSector('Transport') },
                    { id: 'Agriculture', emoji: '🌾', title: 'Agriculture', subtitle: 'Farming, livestock & agribusiness', count: countSector('Agriculture') },
                    { id: 'Hospitality', emoji: '🍽️', title: 'Hospitality', subtitle: 'Hotels, restaurants, chefs & tourism', count: countSector('Hospitality') },
                    { id: 'Community', emoji: '⛪', title: 'Community & Ministry', subtitle: 'Ministry / Pastor Path & local service roles', count: countSector('Community') },
                    { id: 'Politics', emoji: '🏛️', title: 'Politics', subtitle: 'Civic leadership & public office', count: countSector('Politics') },
                    { id: 'Criminal', emoji: '🕶️', title: 'Criminal Sector', subtitle: 'High risk underworld & Street Syndicate', count: countSector('Criminal'), danger: true },
                  ];
                  return (
                    <OccupationCategoriesList
                      categories={categories}
                      careerHistoryCount={sim.careerHistory?.length ?? 0}
                      onBack={() => setJobPageSubView('HUB')}
                      onSelectCategory={(sector) => {
                        setJobSectorFilter(sector);
                        setJobPageSubView('CATEGORY_JOBS');
                      }}
                      onOpenCareerHistory={() => setScriptwriterModal('career_history')}
                      onOpenFreelance={() => setOccupationHubMode('FREELANCE')}
                    />
                  );
                })()}

                {/* SUB-VIEW 2: WORK ACTIVITIES */}
                {jobPageSubView === 'WORK_ACTIVITIES' && (
                  <div className="bg-white text-[#111827] -mx-2 pb-4">
                    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#E2E8F0] sticky top-0 bg-white z-10">
                      <button
                        type="button"
                        onClick={() => setJobPageSubView('HUB')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#1E3A8A] text-white text-xs font-bold"
                      >
                        ‹ Back
                      </button>
                      <h3 className="text-sm font-black text-[#0A1931]">Work Activities</h3>
                      <span className="w-12" aria-hidden="true" />
                    </div>

                    {!sim.job && (
                      <div className="bg-white border-b border-[#E2E8F0]">
                        <div className="w-full px-4 py-1.5 bg-[#64748B] text-white text-[12px] font-black uppercase tracking-wider text-center">
                          Employment Status
                        </div>
                        <div className="px-4 py-6 text-center space-y-3">
                          <div className="text-4xl">💼</div>
                          <div className="text-base font-extrabold text-[#0B5FA5]">No job yet</div>
                          <p className="text-xs text-[#64748B] max-w-xs mx-auto leading-relaxed">
                            Browse SA careers to land your first job, or pick up general work hustles.
                          </p>
                          <div className="flex flex-col gap-2 pt-1 max-w-xs mx-auto">
                            <button
                              type="button"
                              onClick={() => setJobPageSubView('CATEGORIES')}
                              className="w-full py-2.5 rounded-lg bg-[#0B5FA5] hover:bg-[#094C86] text-white text-sm font-extrabold"
                            >
                              💼 Find Job
                            </button>
                            <button
                              type="button"
                              disabled={Boolean(sim.prison?.inPrison)}
                              onClick={() => setLivingSocietyConfig({ category: 'EMPLOYMENT' })}
                              className="w-full py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B5FA5] text-xs font-bold border border-[#E2E8F0]"
                            >
                              🌍 General Work Actions
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                {sim.job && sim.age >= 12 && Boolean(sim.lifePathState?.activePathId) && !isStreetHustlerJob(sim.job) && (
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
                        showOtherJobs={false}
                        onToggleOtherJobs={() => setJobPageSubView('CATEGORIES')}
                        onOpenBossOffice={() => setActiveOffice('boss')}
                        onOpenCareerOffice={() => setActiveOffice('career')}
                        onOpenModal={(kind) => setScriptwriterModal(kind)}
                        onRunTemplateAction={handleRunTemplateAction}
                        onOpenLifePathHub={() => setStreetActionsOpen(true)}
                        onOpenCrimeCompany={() => setSyndicateCompanyOpen(true)}
                        onOpenSoccerCareer={() => setSoccerCareerOpen(true)}
                        onOpenUniversity={() => {
                          if (sim.isStudying || hasComputer(sim)) setEducationOpen(true);
                          else setDeviceRequiredKind('computer');
                        }}
                        onOpenCourses={() => {
                          if (sim.isStudying || hasComputer(sim)) setCoursesOpen(true);
                          else setDeviceRequiredKind('computer');
                        }}
                        onOpenWorkplace={() => {
                          if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
                          else setWorkplaceOpen(true);
                        }}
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

                </div>
                )}

                {/* SUB-VIEW 3: CATEGORY JOBS (Clean white list style matching Occupation Hub) */}
                {jobPageSubView === 'CATEGORY_JOBS' && (() => {
                  return (
                  <div className="bg-white text-[#111827] -mx-2 pb-6 border-t border-b border-[#E2E8F0]">
                    {/* TOP SUB-HEADER */}
                    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#E2E8F0] sticky top-0 bg-white z-10">
                      <button
                        type="button"
                        onClick={() => setJobPageSubView('CATEGORIES')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#1E3A8A] text-white text-xs font-bold shrink-0"
                      >
                        ‹ Categories
                      </button>
                      <h3 className="text-sm font-black text-[#0A1931] text-center leading-tight">
                        {jobSectorFilter === 'ALL'
                          ? `All Careers (${marketJobs.length})`
                          : jobSectorFilter === 'Sport'
                          ? 'Sports / SAFA'
                          : jobSectorFilter === 'Community'
                          ? 'Community & Ministry'
                          : `${jobSectorFilter} Sector`}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setJobPageSubView('HUB')}
                        className="text-xs font-extrabold text-[#0B5FA5] hover:text-[#1E3A8A] shrink-0 px-1"
                      >
                        Hub
                      </button>
                    </div>

                    {/* Sector Filter Bar across non-degree Job Market */}
                    <div className="px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-[#E2E8F0] bg-white">
                      {(
                        [
                          'ALL',
                          'Teen & Youth',
                          'Entertainment',
                          'Music',
                          'Trades',
                          'Business',
                          'Transport',
                          'Sport',
                          'Agriculture',
                          'Hospitality',
                          'Community',
                          'Politics',
                          'Criminal',
                        ] as const
                      ).map((sector) => {
                        const active = jobSectorFilter === sector;
                        return (
                          <button
                            key={sector}
                            type="button"
                            onClick={() => setJobSectorFilter(sector)}
                            className={`px-3 py-1 rounded-full text-[11.5px] font-bold whitespace-nowrap shrink-0 transition-colors border ${
                              active
                                ? 'bg-[#0B5FA5] border-[#0B5FA5] text-white'
                                : 'bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50'
                            }`}
                          >
                            {sector === 'ALL' ? `All (${marketJobs.length})` : sector}
                          </button>
                        );
                      })}
                    </div>

                    {/* Featured Special Paths (White list rows, no dark/tinted boxy cards) */}
                    {(() => {
                      const counters = ensureActionCounters(sim);
                      const hustlerRank = getStreetHustlerRankInfo(counters.crimesCommittedCount);
                      const syndicate = ensureCriminalCompanyState(
                        sim.criminalCompany,
                        sim.name,
                        counters.crimesCommittedCount
                      );
                      const soccer = ensureSoccerCareerState(sim.soccerCareer);
                      const canShowSyndicate =
                        (jobSectorFilter === 'ALL' || jobSectorFilter === 'Criminal') &&
                        sim.age >= 14 &&
                        (syndicate.unlocked ||
                          syndicate.founded ||
                          counters.crimesCommittedCount >= 1);
                      const canShowSoccer =
                        (jobSectorFilter === 'ALL' || jobSectorFilter === 'Sport') &&
                        (Boolean(marketplace.owned.soccer_star) ||
                          (sim.age >= 12 &&
                            (soccer.unlocked ||
                              soccer.active ||
                              sim.lifePathState?.activePathId === 'soccer_player' ||
                              (counters.soccerPlayedCount ?? 0) > 0 ||
                              counters.soccerGoalsCount > 0)));
                      const mus = { ...DEFAULT_MUSIC_HOBBY, ...(sim.musicHobby ?? {}) };
                      const min = { ...DEFAULT_MINISTRY_STATE, ...(sim.ministryCareer ?? {}) };
                      const showMusic = jobSectorFilter === 'ALL' || jobSectorFilter === 'Music';
                      const showMinistry =
                        jobSectorFilter === 'ALL' ||
                        jobSectorFilter === 'Community' ||
                        jobSectorFilter === 'Politics';

                      if (!canShowSyndicate && !canShowSoccer && !showMusic && !showMinistry) {
                        return null;
                      }
                      return (
                        <div>
                          <div className="w-full px-4 py-1.5 bg-[#64748B] text-white text-[12px] font-black uppercase tracking-wider text-center">
                            Featured Paths
                          </div>
                          <div className="divide-y divide-[#E2E8F0] bg-white border-b border-[#E2E8F0]">
                            {canShowSyndicate && (
                              <button
                                type="button"
                                onClick={() => setSyndicateCompanyOpen(true)}
                                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-white hover:bg-slate-50 text-left transition-colors"
                              >
                                <div className="flex items-start gap-3 min-w-0 flex-1">
                                  <span className="text-[26px] w-8 text-center leading-none shrink-0 mt-0.5" aria-hidden="true">
                                    🕶️
                                  </span>
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="text-[14.5px] font-extrabold text-[#B91C1C] leading-snug break-words">
                                      {syndicate.founded ? syndicate.companyName : 'My Street Syndicate'}
                                    </div>
                                    <div className="text-[12px] text-[#64748B] leading-snug break-words">
                                      {hustlerRank.tier > 0
                                        ? `${hustlerRank.title} • Crimes ${counters.crimesCommittedCount}`
                                        : `Street Hustler Tier • ${counters.crimesCommittedCount} crimes`}
                                    </div>
                                  </div>
                                </div>
                                <span className="px-3 py-1.5 rounded-lg bg-[#B91C1C] text-white text-[11.5px] font-extrabold whitespace-nowrap shrink-0">
                                  {syndicate.founded
                                    ? 'Manage'
                                    : syndicate.unlocked
                                    ? 'Launch'
                                    : `${counters.crimesCommittedCount}/5`}
                                </span>
                              </button>
                            )}

                            {canShowSoccer && (() => {
                              const turnKey = getTurnKey(sim.age, sim.months);
                              const tryOutDone = !soccer.active && sim.lastSoccerTryOutTurnKey === turnKey;
                              return (
                              <button
                                type="button"
                                disabled={tryOutDone}
                                onClick={() => {
                                  if (soccer.active) {
                                    setSoccerCareerOpen(true);
                                    return;
                                  }
                                  if (tryOutDone) return;
                                  const sc = pickSoccerTryOutScenario(sim.lastSoccerScenarioId);
                                  setSpecialPathModal({ mode: 'scenario', scenario: sc });
                                }}
                                className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-white text-left transition-colors ${
                                  tryOutDone ? 'opacity-60 cursor-not-allowed' : 'hover:bg-slate-50'
                                }`}
                              >
                                <div className="flex items-start gap-3 min-w-0 flex-1">
                                  <span className="text-[28px] w-9 text-center leading-none shrink-0 mt-0.5" aria-hidden="true">
                                    ⚽
                                  </span>
                                  <div className="min-w-0 space-y-0.5">
                                    <div className="text-[14.5px] font-extrabold text-[#0B5FA5] leading-snug break-words">
                                      {soccer.active
                                        ? `${soccer.clubName} (${soccer.position})`
                                        : 'Soccer Star • Try Out for Team'}
                                    </div>
                                    <div className="text-[12px] text-[#64748B] leading-snug break-words">
                                      {soccer.active
                                        ? `${soccer.leagueName} • ${soccer.seasonGoals}G ${soccer.seasonAssists}A`
                                        : tryOutDone
                                        ? 'Try out completed this turn — tap + Age for next session.'
                                        : marketplace.owned.soccer_star
                                        ? 'Try out for Kaizer Chiefs, Orlando Pirates or Mamelodi Sundowns'
                                        : `Trial Goal: Diski ${counters.soccerPlayedCount ?? 0}/10 • Goals ${counters.soccerGoalsCount}/15 • Train ${counters.trainingCount}/10`}
                                    </div>
                                  </div>
                                </div>
                                <span
                                  className={`px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold whitespace-nowrap shrink-0 ${
                                    tryOutDone
                                      ? 'bg-slate-200 text-[#64748B]'
                                      : 'bg-[#0B5FA5] text-white'
                                  }`}
                                >
                                  {soccer.active ? `Rank ${soccer.rank}/8` : tryOutDone ? 'Done' : 'Try Out'}
                                </span>
                              </button>
                              );
                            })()}

                            {showMusic && (() => {
                              const turnKey = getTurnKey(sim.age, sim.months);
                              const practiceDone = mus.lastPracticeTurnKey === turnKey;
                              return (
                              <div className="px-4 py-3.5 bg-white space-y-2">
                                <div className="flex items-start gap-3">
                                  <span className="text-[28px] w-9 text-center leading-none shrink-0 mt-0.5" aria-hidden="true">
                                    🎤
                                  </span>
                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                      <span className="text-[14.5px] font-extrabold text-[#0B5FA5] leading-snug">
                                        Music Hobby &amp; Record Deals
                                      </span>
                                      <span className="text-[11.5px] font-bold text-[#059669]">
                                        {mus.signedLabel
                                          ? `Signed: ${mus.signedLabel}`
                                          : `${mus.followers.toLocaleString('en-ZA')} followers • ${mus.songs.length} songs`}
                                      </span>
                                    </div>
                                    <div className="text-[12px] text-[#64748B] leading-snug break-words">
                                      {mus.signedLabel
                                        ? 'Official recording artist career active!'
                                        : 'Release songs to grow your audience. Hit 10,000+ followers for a record deal.'}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-2 pl-12">
                                  <button
                                    type="button"
                                    disabled={practiceDone}
                                    onClick={() => {
                                      if (practiceDone) return;
                                      setSpecialPathModal({ mode: 'music_pick' });
                                    }}
                                    className={`px-3 py-1.5 rounded-lg border text-[11.5px] font-bold ${
                                      practiceDone
                                        ? 'border-[#E2E8F0] bg-slate-100 text-[#94A3B8] cursor-not-allowed'
                                        : 'border-[#CBD5E1] bg-slate-50 hover:bg-slate-100 text-[#0B5FA5]'
                                    }`}
                                  >
                                    {practiceDone
                                      ? `✓ Practiced (${mus.practiceLevel}%)`
                                      : `Practice (${mus.practiceLevel}%)`}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const res = releaseHobbySong(sim);
                                      setSim(res.state);
                                      saveStateImmediately(res.state);
                                      setNotice(res.msg);
                                      if (res.ok) soundFX.playSuccessChord();
                                      else soundFX.playWarningTone();
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-[#0B5FA5] hover:bg-[#094C86] text-white text-[11.5px] font-extrabold"
                                  >
                                    Release Song (-R800)
                                  </button>
                                </div>
                              </div>
                              );
                            })()}

                            {showMinistry && (() => {
                              const turnKey = getTurnKey(sim.age, sim.months);
                              const volunteerDone = min.lastVolunteerTurnKey === turnKey;
                              const youthDone = min.lastYouthTurnKey === turnKey;
                              const growDone = min.lastGrowTurnKey === turnKey;
                              return (
                              <div className="px-4 py-3.5 bg-white space-y-2">
                                <div className="flex items-start gap-3">
                                  <span className="text-[28px] w-9 text-center leading-none shrink-0 mt-0.5" aria-hidden="true">
                                    ⛪
                                  </span>
                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                      <span className="text-[14.5px] font-extrabold text-[#0B5FA5] leading-snug">
                                        Ministry / Pastor Path
                                      </span>
                                      <span className="text-[11.5px] font-bold text-[#059669]">
                                        {min.stage === 'pastor'
                                          ? `Pastor • ${min.congregationSize} members`
                                          : `Faith ${min.faith}% • ${min.congregationSize} members`}
                                      </span>
                                    </div>
                                    <div className="text-[12px] text-[#64748B] leading-snug">
                                      Serve your community, lead youth groups, or run for public office.
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-2 pl-12">
                                  {min.stage !== 'pastor' ? (
                                    <>
                                      <button
                                        type="button"
                                        disabled={volunteerDone}
                                        onClick={() => {
                                          if (volunteerDone) return;
                                          const sc = pickMinistryScenario('volunteer', min.lastScenarioId);
                                          setSpecialPathModal({
                                            mode: 'scenario',
                                            scenario: sc,
                                            action: 'volunteer',
                                          });
                                        }}
                                        className={`px-3 py-1.5 rounded-lg border text-[11.5px] font-bold ${
                                          volunteerDone
                                            ? 'border-[#E2E8F0] bg-slate-100 text-[#94A3B8] cursor-not-allowed'
                                            : 'border-[#CBD5E1] bg-slate-50 hover:bg-slate-100 text-[#0B5FA5]'
                                        }`}
                                      >
                                        {volunteerDone ? '✓ Volunteered' : 'Church Volunteer'}
                                      </button>
                                      <button
                                        type="button"
                                        disabled={youthDone}
                                        onClick={() => {
                                          if (youthDone) return;
                                          const sc = pickMinistryScenario('lead_youth', min.lastScenarioId);
                                          setSpecialPathModal({
                                            mode: 'scenario',
                                            scenario: sc,
                                            action: 'lead_youth',
                                          });
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold ${
                                          youthDone
                                            ? 'bg-slate-100 border border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                                            : 'bg-[#0B5FA5] hover:bg-[#094C86] text-white'
                                        }`}
                                      >
                                        {youthDone ? '✓ Led Youth' : 'Lead Youth Group'}
                                      </button>
                                    </>
                                  ) : (
                                    <button
                                      type="button"
                                      disabled={growDone}
                                      onClick={() => {
                                        if (growDone) return;
                                        const sc = pickMinistryScenario('grow_church', min.lastScenarioId);
                                        setSpecialPathModal({
                                          mode: 'scenario',
                                          scenario: sc,
                                          action: 'grow_church',
                                        });
                                      }}
                                      className={`px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold ${
                                        growDone
                                          ? 'bg-slate-100 border border-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
                                          : 'bg-[#0B5FA5] hover:bg-[#094C86] text-white'
                                      }`}
                                    >
                                      {growDone ? '✓ Done This Turn' : 'Grow Congregation & Offerings'}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setPoliticsOpen(true)}
                                    className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#0A1931] text-[11.5px] font-bold"
                                  >
                                    🏛️ Politics
                                  </button>
                                </div>
                              </div>
                              );
                            })()}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Sector Groups — White list rows with centered grey section bar */}
                    {(jobSectorFilter === 'ALL'
                      ? jobGroups
                      : [
                          {
                            id:
                              jobSectorFilter === 'Criminal'
                                ? ('danger' as const)
                                : ('normal' as const),
                            title: `${jobSectorFilter} Sector`,
                            subtitle: 'Degree jobs are in Phone > Job Search',
                            items: marketJobs.filter((j) => j.sector === jobSectorFilter),
                          },
                        ]
                    ).map((group) => {
                      const isDangerGroup = group.id === 'danger';
                      return (
                        <div key={group.title}>
                          <div className="w-full px-4 py-1.5 bg-[#64748B] text-white text-[12px] font-black uppercase tracking-wider text-center">
                            {group.title} ({group.items.length})
                          </div>
                          <div className="divide-y divide-[#E2E8F0] bg-white border-b border-[#E2E8F0]">
                            {group.items.map((job) => {
                              const isRefJob = job.id === 'soccer_ref';
                              const refElig = isRefJob ? evaluateRefereeEligibility(sim) : null;
                              const unlockedPackId = isJobPackOwnedForJobId(
                                marketplace,
                                job.id,
                                job.sector
                              );
                              const hasGrad =
                                !sim.schoolDroppedOut &&
                                (sim.matricTier !== 'NONE' || sim.age >= 18);
                              const avail = getJobAvailability(job, sim.age, hasGrad);
                              const packUnlocked = Boolean(
                                unlockedPackId && marketplace.owned[unlockedPackId]
                              );
                              const gate = checkJobGate(sim, job);
                              const isCurrent = sim.job?.id === job.id;

                              // Distinguish Diploma lock from Age lock so older players never see "Age 18"
                              const isDiplomaLock =
                                !isRefJob &&
                                !isCurrent &&
                                !packUnlocked &&
                                !avail.unlocked &&
                                avail.label === '🔒 Diploma';
                              const rawUnlockAge = Math.max(
                                gate.unlockAge ?? 0,
                                job.minAge ?? 0,
                                !avail.unlocked && avail.label !== '🔒 Diploma' ? 18 : 0
                              );
                              const gateAgeLocked =
                                !isRefJob &&
                                !isCurrent &&
                                !packUnlocked &&
                                !isDiplomaLock &&
                                rawUnlockAge > sim.age &&
                                (gate.state === 'locked_age' || !avail.unlocked);
                              const gateNeedsStudy =
                                !isRefJob &&
                                !isCurrent &&
                                !packUnlocked &&
                                !gateAgeLocked &&
                                !isDiplomaLock &&
                                gate.state === 'needs_study';
                              const gateReadyExam =
                                !isRefJob &&
                                !isCurrent &&
                                !packUnlocked &&
                                !gateAgeLocked &&
                                !isDiplomaLock &&
                                gate.state === 'ready_exam';
                              const gateBlocked =
                                gateAgeLocked || isDiplomaLock || gateNeedsStudy || gateReadyExam;

                              const eligible = isRefJob
                                ? Boolean(refElig?.eligible)
                                : !gateBlocked &&
                                  (avail.unlocked || packUnlocked) &&
                                  (isJobEligible(sim, job) || packUnlocked);

                              const courseDef = job.requiredCourseId
                                ? getCourseById(job.requiredCourseId)
                                : undefined;

                              // Build exact, non-contradictory lock reasons
                              const lockReasons: string[] = [];
                              if (!isCurrent && !packUnlocked) {
                                if (isRefJob && refElig && !refElig.eligible) {
                                  lockReasons.push(...refElig.reasons);
                                } else if (!isRefJob) {
                                  if (gateAgeLocked) {
                                    lockReasons.push(`Locked - Age ${rawUnlockAge}`);
                                  } else if (isDiplomaLock) {
                                    lockReasons.push('Need Grade 12 Diploma');
                                  } else if (gateNeedsStudy || gateReadyExam) {
                                    lockReasons.push(gate.statusText.replace(/^🔒\s*/, ''));
                                  } else if (!eligible) {
                                    if (sim.prison?.inPrison) {
                                      lockReasons.push('Unavailable in prison');
                                    }
                                    if (job.maxAge && sim.age > job.maxAge) {
                                      lockReasons.push(`Max age ${job.maxAge}`);
                                    }
                                    if (
                                      job.cleanRecordRequired &&
                                      sim.hasCriminalRecord
                                    ) {
                                      lockReasons.push('Clean Record required');
                                    }
                                    if (
                                      job.requiredSmarts &&
                                      sim.stats.smarts < job.requiredSmarts
                                    ) {
                                      lockReasons.push(
                                        `Smarts ${sim.stats.smarts}% (need ${job.requiredSmarts}%)`
                                      );
                                    }
                                    if (
                                      job.requiredLooks &&
                                      sim.stats.looks < job.requiredLooks
                                    ) {
                                      lockReasons.push(
                                        `Looks ${sim.stats.looks}% (need ${job.requiredLooks}%)`
                                      );
                                    }
                                    if (
                                      job.requiredStreetCred &&
                                      (sim.streetCred ?? 10) < job.requiredStreetCred
                                    ) {
                                      lockReasons.push(
                                        `Street Cred ${sim.streetCred ?? 10} (need ${job.requiredStreetCred})`
                                      );
                                    }
                                    const heldQuals = new Set(sim.completedQualifications ?? []);
                                    const heldCourses = new Set(sim.completedCourses ?? []);
                                    if (job.requiredQualIds && job.requiredQualIds.length > 0) {
                                      const hasAnyQual = job.requiredQualIds.some((qid) =>
                                        heldQuals.has(qid)
                                      );
                                      if (!hasAnyQual) {
                                        const qNames = job.requiredQualIds
                                          .map((qid) => getQualificationById(qid)?.name ?? qid)
                                          .join(' or ');
                                        lockReasons.push(`Need ${qNames}`);
                                      }
                                    } else if (
                                      job.requiredCourseId &&
                                      !heldCourses.has(job.requiredCourseId)
                                    ) {
                                      lockReasons.push(
                                        `Need ${courseDef?.name ?? 'Required Course'}`
                                      );
                                    }
                                    const matricRank: Record<string, number> = {
                                      NONE: 0,
                                      FAILED: 1,
                                      DIPLOMA: 2,
                                      BACHELOR: 3,
                                    };
                                    if (
                                      job.requiredMatric === 'DIPLOMA' ||
                                      job.requiredMatric === 'BACHELOR'
                                    ) {
                                      if (
                                        (matricRank[sim.matricTier] ?? 0) <
                                        (matricRank[job.requiredMatric] ?? 0)
                                      ) {
                                        lockReasons.push(
                                          `Need Matric (${job.requiredMatric})`
                                        );
                                      }
                                    } else if (
                                      job.requiredMatric === 'SPECIAL' &&
                                      !(job.sector === 'Sport' && sim.scoutedForPro) &&
                                      sim.stats.looks < 70 &&
                                      sim.stats.smarts < 70
                                    ) {
                                      lockReasons.push('Need Looks or Smarts 70%+');
                                    }
                                    if (lockReasons.length === 0) {
                                      lockReasons.push('Requirements not met');
                                    }
                                  }
                                }
                              }

                              const isLockedRow = !isCurrent && !eligible;
                              const isJobDanger =
                                isDangerGroup || job.sector === 'Criminal';
                              const actionText = isRefJob
                                ? isCurrent
                                  ? 'Open Hub'
                                  : refElig?.eligible
                                  ? 'Apply'
                                  : 'Locked'
                                : isCurrent
                                ? 'Active'
                                : gateAgeLocked
                                ? `Age ${rawUnlockAge}`
                                : gateReadyExam
                                ? 'Exam'
                                : gateNeedsStudy
                                ? gate.experienceYearsShort && gate.progressPct >= 100
                                  ? 'Locked'
                                  : 'Study'
                                : isDiplomaLock || !eligible
                                ? 'Locked'
                                : job.id === 'street_hustler_boss'
                                ? 'Own Boss'
                                : isDangerousJob(job)
                                ? 'Test'
                                : isSpecialJob(job)
                                ? 'Trial'
                                : 'Apply';

                              const statusLine = isCurrent
                                ? isRefJob
                                  ? '⭐ Active Referee · Tap Open Hub'
                                  : '⭐ Current Job'
                                : isLockedRow
                                ? `🔒 ${lockReasons.join(' • ')}`
                                : isRefJob
                                ? `✅ Qualified · Course ${formatRand(REFEREE_COURSE_COST)}`
                                : '✅ Qualified';

                              const isBtnInteractive = isRefJob
                                ? Boolean(sim.alive)
                                : Boolean(sim.alive) &&
                                  !isCurrent &&
                                  (eligible || gateAgeLocked || gateNeedsStudy || gateReadyExam);

                              return (
                                <div
                                  key={job.id}
                                  className="px-4 py-3.5 flex items-start justify-between gap-3 bg-white"
                                >
                                  <div className="flex items-start gap-3 min-w-0 flex-1">
                                    <span
                                      className="text-[28px] w-9 text-center leading-none shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    >
                                      {getJobEmoji(job.id, job.sector)}
                                    </span>
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                        <span
                                          className={`text-[14.5px] font-extrabold leading-snug break-words ${
                                            isJobDanger
                                              ? 'text-[#B91C1C]'
                                              : 'text-[#0B5FA5]'
                                          }`}
                                        >
                                          {job.title}
                                        </span>
                                        <span className="text-[12px] font-bold text-[#059669] tabular-nums whitespace-nowrap">
                                          {job.salaryRangeLabel ??
                                            `${formatRand(job.monthlySalary)}/mo`}
                                        </span>
                                      </div>
                                      <div className="text-[12px] text-[#64748B] leading-snug break-words">
                                        {job.workplace} • {job.hoursPerWeek}h/week
                                      </div>
                                      <div
                                        className={`text-[11.5px] font-semibold leading-snug break-words pt-0.5 ${
                                          isCurrent
                                            ? 'text-[#0B5FA5]'
                                            : isLockedRow
                                            ? gateReadyExam
                                              ? 'text-[#1D4ED8]'
                                              : gateNeedsStudy
                                              ? 'text-[#B45309]'
                                              : 'text-[#64748B]'
                                            : 'text-[#059669]'
                                        }`}
                                      >
                                        {statusLine}
                                      </div>
                                      {!isLockedRow &&
                                        (courseDef ||
                                          (job.requiredQualIds &&
                                            job.requiredQualIds.length > 0) ||
                                          job.cleanRecordRequired ||
                                          job.requiredSmarts ||
                                          job.requiredLooks) && (
                                          <div className="text-[11px] text-[#64748B] flex flex-wrap gap-x-2 gap-y-0.5 pt-0.5">
                                            {job.requiredQualIds &&
                                              job.requiredQualIds.length > 0 && (
                                                <span>
                                                  🎓{' '}
                                                  {job.requiredQualIds
                                                    .map(
                                                      (qid) =>
                                                        getQualificationById(qid)?.name ?? qid
                                                    )
                                                    .join(' or ')}
                                                </span>
                                              )}
                                            {courseDef &&
                                              !(
                                                job.requiredQualIds &&
                                                job.requiredQualIds.length > 0
                                              ) && <span>🎓 {courseDef.name}</span>}
                                            {job.cleanRecordRequired && (
                                              <span>Clean Record</span>
                                            )}
                                            {job.requiredSmarts && (
                                              <span>Smarts {job.requiredSmarts}%</span>
                                            )}
                                            {job.requiredLooks && (
                                              <span>Looks {job.requiredLooks}%</span>
                                            )}
                                          </div>
                                        )}
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    disabled={!isBtnInteractive}
                                    onClick={() => {
                                      if (isRefJob) {
                                        if (isCurrent) {
                                          setRefereeHubOpen(true);
                                          return;
                                        }
                                        if (sim.job) {
                                          setRefLockReasons([
                                            'Quit your current job first before applying to be a Football Referee.',
                                          ]);
                                          soundFX.playWarningTone();
                                          return;
                                        }
                                        const check = evaluateRefereeEligibility(sim);
                                        if (!check.eligible) {
                                          setRefLockReasons(check.reasons);
                                          soundFX.playWarningTone();
                                          return;
                                        }
                                        const res = applyForRefereeCareer(sim);
                                        if (!res.ok) {
                                          setRefLockReasons(check.reasons);
                                          soundFX.playWarningTone();
                                          return;
                                        }
                                        setSim(res.state);
                                        saveStateImmediately(res.state);
                                        soundFX.playCashSound();
                                        setRefWelcomePopup(res.msg);
                                        return;
                                      }
                                      if (gateAgeLocked) {
                                        soundFX.playWarningTone();
                                        setLockedJobPopup({
                                          title: job.title,
                                          reason: `🔒 Unlocks at Age ${rawUnlockAge}. You are Age ${sim.age}.`,
                                          unlockAge: rawUnlockAge,
                                          field: null,
                                        });
                                        return;
                                      }
                                      if (gateNeedsStudy || gateReadyExam) {
                                        soundFX.playWarningTone();
                                        setLockedJobPopup({
                                          title: job.title,
                                          reason: gate.reasonText,
                                          field: gate.requiredField,
                                          readyExam: gateReadyExam,
                                          experienceShort: gate.experienceYearsShort,
                                          studyFeedback: null,
                                        });
                                        return;
                                      }
                                      if (isPhoneOnlyDegreeJob(job)) {
                                        soundFX.playWarningTone();
                                        setNotice('This job moved to Phone Job Search.');
                                        if (sim.ownedPhone) {
                                          setPhoneInitialApp('JOBS');
                                          setPhoneOpen(true);
                                        }
                                        return;
                                      }
                                      if (!hasComputer(sim)) {
                                        setDeviceRequiredKind('computer');
                                        return;
                                      }
                                      if (sim.job) {
                                        setNotice(
                                          'Quit your current job first before applying for another!'
                                        );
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
                                    className={`mt-0.5 shrink-0 px-3 py-1.5 rounded-lg text-[11.5px] font-extrabold whitespace-nowrap transition-colors ${
                                      isCurrent
                                        ? isRefJob
                                          ? 'bg-[#0B5FA5] hover:bg-[#094C86] text-white'
                                          : 'bg-emerald-50 text-[#059669] border border-emerald-200 cursor-default'
                                        : isLockedRow
                                        ? gateNeedsStudy || gateReadyExam || gateAgeLocked
                                          ? 'bg-slate-100 hover:bg-slate-200 text-[#0B5FA5] border border-[#CBD5E1]'
                                          : 'bg-slate-100 text-[#64748B] border border-[#CBD5E1]'
                                        : isJobDanger
                                        ? 'bg-[#B91C1C] hover:bg-[#991B1B] text-white'
                                        : 'bg-[#0B5FA5] hover:bg-[#094C86] text-white'
                                    } ${!isBtnInteractive ? 'cursor-not-allowed' : ''}`}
                                  >
                                    {actionText}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}

                    {/* Footer list links */}
                    <div className="divide-y divide-[#E2E8F0] bg-white border-b border-[#E2E8F0]">
                      <button
                        type="button"
                        onClick={() => setScriptwriterModal('career_history')}
                        className="w-full min-h-[58px] px-4 py-3 flex items-center justify-between gap-3 text-left bg-white hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[24px] w-8 text-center shrink-0" aria-hidden="true">
                            🗂️
                          </span>
                          <div className="min-w-0">
                            <div className="text-[14.5px] font-extrabold text-[#0B5FA5]">
                              Career History ({sim.careerHistory?.length ?? 0})
                            </div>
                            <div className="text-[12px] text-[#64748B]">
                              View past roles &amp; peak salaries
                            </div>
                          </div>
                        </div>
                        <span className="text-[#94A3B8] text-lg font-bold shrink-0">&rsaquo;</span>
                      </button>
                      {sim.age >= 18 && !sim.prison?.inPrison && (
                        <button
                          type="button"
                          onClick={() => {
                            if (sim.isStudying || hasComputer(sim)) setComputerOpen(true);
                            else setDeviceRequiredKind('computer');
                          }}
                          className="w-full min-h-[58px] px-4 py-3 flex items-center justify-between gap-3 text-left bg-white hover:bg-slate-50"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-[24px] w-8 text-center shrink-0" aria-hidden="true">
                              💻
                            </span>
                            <div className="min-w-0">
                              <div className="text-[14.5px] font-extrabold text-[#0B5FA5]">
                                {hasComputer(sim)
                                  ? 'Open Computer for Uni & TVET'
                                  : 'Computer Required for Uni & Jobs'}
                              </div>
                              <div className="text-[12px] text-[#64748B]">
                                {hasComputer(sim)
                                  ? 'Apply for degrees, bursaries & jobs inside your PC'
                                  : 'Buy a macOS or Windows computer to apply'}
                              </div>
                            </div>
                          </div>
                          <span className="text-[#94A3B8] text-lg font-bold shrink-0">&rsaquo;</span>
                        </button>
                      )}
                    </div>
                  </div>
                  );
                })()}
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
            onOpenCourses={() => {
              if (sim.isStudying || hasComputer(sim)) setEducationOpen(true);
              else setDeviceRequiredKind('computer');
            }}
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
            onOpenFarming={() => setFarmingHubOpen(true)}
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
            onPracticeMagic={() => {
              const res = practiceMagicLesson(sim);
              setSim(res.state);
              saveStateImmediately(res.state);
              setNotice(`${res.ok ? '🪄' : 'ℹ️'} ${res.msg}`);
              if (res.ok) {
                soundFX.playSuccessChord();
                setActiveTab('LOG');
                scrollLogToBottom();
              } else {
                soundFX.playWarningTone();
              }
            }}
            onOpenEyeExam={() => {
              if (!sim.alive || sim.prison?.inPrison) return;
              if (sim.age < 6) {
                setNotice('Optometrist / Eye Exam unlocks at Age 6.');
                return;
              }
              const next: SimState = {
                ...sim,
                pendingEyeExam: createEyeExamState(sim.age >= 18),
              };
              setSim(next);
              saveStateImmediately(next);
            }}
            onLockedActivity={(title, unlockAge) => {
              soundFX.playWarningTone();
              setLockedJobPopup({
                title,
                reason: `🔒 Unlocks at Age ${unlockAge}. You are Age ${sim.age}.`,
                unlockAge,
                field: null,
              });
            }}
            onOpenStudyField={(field) => {
              const def = QUALIFICATION_FIELDS[field];
              if (sim.age < def.unlockAge) {
                soundFX.playWarningTone();
                setLockedJobPopup({
                  title: def.label,
                  reason: `🔒 Unlocks at Age ${def.unlockAge}. You are Age ${sim.age}.`,
                  unlockAge: def.unlockAge,
                  field: null,
                });
                return;
              }
              if (isFieldQualified(sim, field)) {
                setNotice(`✅ Already qualified in ${def.shortLabel}!`);
                return;
              }
              const prog = getFieldProgress(sim, field);
              setLockedJobPopup({
                title: def.label,
                reason: prog >= 100
                  ? `You completed 100% of ${def.label}. Write your Final Exam to qualify!`
                  : `Requires: ${def.label}. Your Progress: ${prog}%.`,
                field,
                readyExam: prog >= 100,
                studyFeedback: null,
              });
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
          <>
            <button
              type="button"
              onClick={() => setHumanityHubOpen(true)}
              className="mx-3 mt-2 mb-1 w-[calc(100%-24px)] rounded-2xl bg-gradient-to-r from-[#FF2D78]/20 to-[#FACC15]/15 hover:from-[#FF2D78]/30 hover:to-[#FACC15]/25 border border-white/15 px-3.5 py-2.5 flex items-center justify-between text-left"
            >
              <div>
                <div className="text-xs font-black text-white">💬 Living World, Inbox &amp; Family Tree</div>
                <div className="text-[10px] text-white/65">
                  Deep profiles, loans, memories, news &amp; life events
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#FACC15] text-[#1A1303] text-[10px] font-black px-2.5 py-1">
                {(sim.humanity?.pendingEvents?.length ?? 0) > 0
                  ? `${sim.humanity!.pendingEvents.length} NEW`
                  : 'OPEN'}
              </span>
            </button>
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
              if (action === 'support_mental' || action === 'fund_therapy') {
                const res = performDeepRelationshipAction(sim, personId, action);
                if (!res.ok) return { ok: false, msg: res.msg };
                finishAction(sim, res.state, {
                  actionLabel: action === 'fund_therapy' ? 'Fund Therapy Session' : 'Support Mentally',
                  resultText: res.msg,
                  emoji: action === 'fund_therapy' ? '🩺' : '🫂',
                  title: action === 'fund_therapy' ? 'Therapy Funded' : 'Emotional Support',
                  tone: 'good',
                });
                return { ok: true, msg: res.msg };
              }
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
            onCommunityAction={(personId, action) => {
              const res = interactWithCommunityPerson(sim, personId, action);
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
            onClose={() => setActiveTab('LOG')}
          />
          </>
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

        {/* [3] SHORTCUT PILLS ROW (OWN ROW ABOVE STATS) + STATS SECTION */}
        {!activeJobTrial && activeTab === 'LOG' && !(prisonOpen && sim.prison?.inPrison && sim.alive) && (
          <section className="px-3 pt-2 pb-2 border-t border-[#1F2937] shrink-0 bg-[#000000] text-[#FFFFFF] space-y-2">
            {sim.alive && (
              <div className="flex items-center gap-2">
                {getFloatingPillarShortcuts(sim, hiddenShortcuts).map((sc) => (
                  <BackToSectionButton
                    key={sc.sectionId}
                    sectionId={sc.sectionId}
                    emoji={sc.emoji}
                    label={sc.label}
                    onOpen={(sectionId) => {
                      setPrisonOpen(false);
                      closeAllModals(false);
                      if (sectionId === 'work') {
                        if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
                        else if (sim.job) setWorkplaceOpen(true);
                        else {
                          setShowOtherJobs(true);
                          setJobPageSubView('CATEGORIES');
                          setActiveTab('JOB');
                        }
                      } else if (sectionId === 'school') {
                        setActiveTab('SCHOOL');
                      } else {
                        setLivingSocietyConfig({ category: 'GRID' });
                      }
                    }}
                    className="py-1 px-3 text-[12px]"
                  />
                ))}
              </div>
            )}
            <div className="space-y-1.5">
              {statMeters.map((m) => {
                const pct = Math.max(0, Math.min(100, Math.round(m.value)));
                return (
                <div key={m.label} className="flex items-center gap-2.5 text-[12.5px] leading-none">
                  <span className="w-[104px] shrink-0 font-bold text-[#FFFFFF] flex items-center justify-between pr-0.5 whitespace-nowrap">
                    <span className="whitespace-nowrap">{m.label}</span>
                    <span aria-hidden="true" className="text-[13px]">{getStatMoodEmoji(m.label, pct)}</span>
                  </span>
                  <div className="flex-1 h-[13px] rounded-[2px] overflow-hidden bg-[#23272E]">
                    <div
                      className={`h-full transition-[width] duration-300 ease-out ${m.barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-bold text-[#FFFFFF] tabular-nums shrink-0 text-[12.5px]">
                    {pct}%
                  </span>
                </div>
                );
              })}
            </div>
          </section>
        )}

        {/* [4] BOTTOM NAV BAR - DARK BLUE #1E3A8A, WHITE ACTIVE / #BFDBFE INACTIVE, BIG 72px GREEN + AGE BUTTON */}
        <nav className="border-t text-white grid grid-cols-5 items-center min-h-[58px] pb-[env(safe-area-inset-bottom)] px-1 shrink-0 relative z-30 bg-[#1E3A8A] border-[#1E40AF]">
          {/* 1. School / Job */}
          <button
            type="button"
            onClick={() => {
              setPrisonOpen(false);
              closeAllModals(false);
              if (
                !sim.prison?.inPrison &&
                sim.age >= 6 &&
                sim.age <= 18 &&
                !sim.schoolDroppedOut &&
                !sim.collegeState
              ) {
                setSchoolMenuADDTitle('SCHOOL');
                return;
              }
              if (!sim.prison?.inPrison && ((sim.age <= 18 && !sim.schoolDroppedOut) || Boolean(sim.collegeState))) {
                setActiveTab((t) => (t === 'SCHOOL' ? 'LOG' : 'SCHOOL'));
              } else {
                setJobPageSubView('HUB');
                setActiveTab((t) => (t === 'JOB' ? 'LOG' : 'JOB'));
              }
            }}
            className={`min-w-0 px-0.5 flex flex-col items-center justify-center gap-0.5 py-0.5 ${
              activeTab === 'SCHOOL' || activeTab === 'JOB'
                ? 'text-[#FFFFFF]'
                : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            {(sim.age <= 18 && !sim.schoolDroppedOut) || Boolean(sim.collegeState) ? (
              <GraduationCap className="w-5 h-5 shrink-0" />
            ) : (
              <Briefcase className="w-5 h-5 shrink-0" />
            )}
            <span className="text-[10px] sm:text-[11px] font-semibold leading-none max-w-full truncate">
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
            className={`min-w-0 px-0.5 flex flex-col items-center justify-center gap-0.5 py-0.5 ${
              activeTab === 'ASSETS' ? 'text-[#FFFFFF]' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <Wallet className="w-5 h-5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold leading-none max-w-full truncate">Assets</span>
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
                  if (hasBlockingQueuePopup || activeJobTrial || agingLoading || agingBusyRef.current) return;
                  if (userPrefs.confirmBeforeGrowAge) {
                    setConfirmGrowAgeOpen(true);
                    return;
                  }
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
              closeAllModals(false);
              setActiveTab((t) => (t === 'RELATIONSHIPS' ? 'LOG' : 'RELATIONSHIPS'));
            }}
            className={`min-w-0 px-0.5 flex flex-col items-center justify-center gap-0.5 py-0.5 disabled:opacity-40 ${
              activeTab === 'RELATIONSHIPS' ? 'text-[#FFFFFF]' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <Users className="w-5 h-5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold leading-none max-w-full truncate">Relationships</span>
          </button>

          {/* 5. Activities */}
          <button
            type="button"
            onClick={() => {
              setPrisonOpen(false);
              closeAllModals(false);
              setActiveTab((t) => (t === 'ACTIVITIES' ? 'LOG' : 'ACTIVITIES'));
            }}
            className={`min-w-0 px-0.5 flex flex-col items-center justify-center gap-0.5 py-0.5 ${
              activeTab === 'ACTIVITIES' ? 'text-[#FFFFFF]' : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            <Drama className="w-5 h-5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold leading-none max-w-full truncate">Activities</span>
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
                  setMzansiHubView('HUB');
                }}
                className="w-full rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white px-3.5 py-2.5 text-left shadow-sm"
              >
                🇿🇦 Mzansi Life Hub (Free · Offline)
              </button>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setMzansiHubView('HEIRLOOMS');
                  }}
                  className="rounded-xl bg-white/[0.08] hover:bg-white/15 px-2.5 py-2 text-left text-xs"
                >
                  🏺 Heirlooms
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setMzansiHubView('RIBBONS');
                  }}
                  className="rounded-xl bg-white/[0.08] hover:bg-white/15 px-2.5 py-2 text-left text-xs"
                >
                  🎀 Ribbons (40)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setMzansiHubView('CEMETERY');
                  }}
                  className="rounded-xl bg-white/[0.08] hover:bg-white/15 px-2.5 py-2 text-left text-xs"
                >
                  🪦 Cemetery ({cemetery.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setMzansiHubView('THEMES');
                  }}
                  className="rounded-xl bg-white/[0.08] hover:bg-white/15 px-2.5 py-2 text-left text-xs"
                >
                  🎨 Themes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setSaveManagerOpen(true);
                  }}
                  className="rounded-xl bg-white/[0.08] hover:bg-white/15 px-2.5 py-2 text-left text-xs"
                >
                  💾 Save / Load
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    const story = formatLifeStoryForShare(sim);
                    navigator.clipboard?.writeText(story).then(
                      () => setNotice('📋 Life story copied!'),
                      () => setNotice('Life story ready to share.')
                    );
                  }}
                  className="rounded-xl bg-white/[0.08] hover:bg-white/15 px-2.5 py-2 text-left text-xs"
                >
                  📤 Share Life
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setMzansiHubView('HELP');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2 text-left text-xs text-white/85"
              >
                ❓ Help &amp; Disclaimer
              </button>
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
                  if (sim.ownedPhone) setPhoneOpen(true);
                  else setGadgetStoreTab('phones');
                }}
                className="w-full rounded-xl bg-[#0A2A4A] hover:bg-[#0E3A66] text-white px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                📱 {sim.ownedPhone ? `${sim.ownedPhone.model} (${sim.ownedPhone.os === 'ios' ? 'iOS' : 'Android'})` : 'Buy Phone (iOS / Android)'}
              </button>
              <button
                type="button"
                disabled={!sim.alive || Boolean(sim.prison?.inPrison)}
                onClick={() => {
                  setMenuOpen(false);
                  if (sim.ownedComputer) setComputerOpen(true);
                  else setGadgetStoreTab('computers');
                }}
                className="w-full rounded-xl bg-[#1E293B] hover:bg-[#334155] text-white px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                💻 {sim.ownedComputer ? `${sim.ownedComputer.model} (${sim.ownedComputer.os === 'macos' ? 'macOS' : 'Windows'})` : 'Buy Computer (Mac / Win)'}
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
                  setLivingNationOpen(true);
                }}
                className="w-full rounded-xl bg-[#FACC15]/20 hover:bg-[#FACC15]/30 border border-[#FACC15]/45 text-[#FACC15] font-extrabold px-3.5 py-2.5 text-left"
              >
                🇿🇦 Living Nation 4.0 (Economy · Phone · Legacy · Games)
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
                disabled={!sim.alive || Boolean(sim.prison?.inPrison)}
                onClick={() => {
                  setMenuOpen(false);
                  setGadgetStoreTab('phones');
                }}
                className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
              >
                🛍️ Tech &amp; Gadget Store
              </button>
              {sim.job && (
                <button
                  type="button"
                  disabled={!sim.alive || Boolean(sim.prison?.inPrison)}
                  onClick={() => {
                    setMenuOpen(false);
                    if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
                    else setWorkplaceOpen(true);
                  }}
                  className="w-full rounded-xl bg-white/[0.06] hover:bg-white/15 px-3.5 py-2.5 text-left disabled:opacity-40"
                >
                  {sim.job?.id === 'soccer_ref'
                    ? '🏁 Referee Hub (Matches / Rating / Season)'
                    : '🏢 Workplace (Payslip / UIF / GEPF / Tax)'}
                </button>
              )}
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
                  setNewLifeConfirmOpen(true);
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
          achievementsCountOverride={mzansiAchievements.unlockedIds.length}
          achievementsTotalOverride={MZANSI_ACHIEVEMENTS.length}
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
          onHireBodyguards={(tier) => {
            const res = hirePlayerBodyguards(sim, tier);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(`🛡️ ${res.msg}`);
            soundFX.playSuccessChord();
          }}
          onToggleProtection={(itemId) => {
            const res = togglePlayerProtectionItem(sim, itemId);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(`🔒 ${res.msg}`);
            soundFX.playSuccessChord();
          }}
          onToggleLayLow={() => {
            const res = togglePlayerLayLow(sim);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(`🕶️ ${res.msg}`);
          }}
          onOpenPendingDanger={() => {
            setDangerDismissedEventId(null);
            setInfoOpen(false);
          }}
          onClose={() => setInfoOpen(false)}
        />
      )}

      {/* DANGER, WARNING & ATTACK EVENT MODAL */}
      {sim.dangerState?.pendingEvent &&
        !dangerExposition &&
        sim.dangerState.pendingEvent.id !== dangerDismissedEventId &&
        sim.alive && (
        <DangerEventModal
          event={sim.dangerState.pendingEvent}
          onClose={() => setDangerDismissedEventId(sim.dangerState?.pendingEvent?.id ?? null)}
          onChoose={(choiceId) => {
            const ev = sim.dangerState?.pendingEvent;
            if (ev && (ev.kind === 'warning' || ev.kind === 'small_incident')) {
              setDangerDismissedEventId(null);
              setDangerExposition(createDangerExpositionSession(sim, ev, choiceId));
              return;
            }
            const res = resolvePlayerDangerChoice(sim, choiceId);
            setDangerDismissedEventId(null);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.died ? `💀 ${res.msg}` : `⚠️ ${res.msg}`);
            if (res.died) soundFX.playWarningTone();
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {/* MULTI-STEP DANGER EXPOSITION CHAIN MODAL */}
      {dangerExposition && sim.alive && (
        <DangerExpositionModal
          session={dangerExposition}
          onSelectStepChoice={(cid) =>
            setDangerExposition((prev) => (prev ? advanceDangerExposition(prev, cid) : null))
          }
          onFinishToLog={() => {
            const active = dangerExposition;
            setDangerExposition(null);
            const res = commitDangerExposition(sim, active);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.died ? `💀 ${res.summary}` : `⚠️ ${res.summary}`);
            if (res.died) soundFX.playWarningTone();
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
        />
      )}

      {/* ADDICTION / ANGER CRASH-OUT / RELAPSE STORY EVENT */}
      {sim.pendingAddictionEvent &&
        !dangerExposition &&
        !(sim.dangerState?.pendingEvent && sim.dangerState.pendingEvent.id !== dangerDismissedEventId) &&
        sim.alive && (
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
            if (action === 'support_mental' || action === 'fund_therapy') {
              const res = performDeepRelationshipAction(sim, personId, action);
              if (!res.ok) return { ok: false, msg: res.msg };
              finishAction(sim, res.state, {
                actionLabel: action === 'fund_therapy' ? 'Fund Therapy Session' : 'Support Mentally',
                resultText: res.msg,
                emoji: action === 'fund_therapy' ? '🩺' : '🫂',
                title: action === 'fund_therapy' ? 'Therapy Funded' : 'Emotional Support',
                tone: 'good',
              });
              return { ok: true, msg: res.msg };
            }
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
          onCommunityAction={(personId, action) => {
            const res = interactWithCommunityPerson(sim, personId, action);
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

      {lockedJobPopup && (() => {
        const activeField = lockedJobPopup.field ?? null;
        const fieldDef = activeField ? QUALIFICATION_FIELDS[activeField] : null;
        const fieldQualified = activeField ? isFieldQualified(sim, activeField) : false;
        const fieldProgress = activeField ? getFieldProgress(sim, activeField) : 0;
        const showExam = Boolean(activeField && fieldDef && !fieldQualified && (lockedJobPopup.readyExam || fieldProgress >= 100));
        const showStudy = Boolean(activeField && fieldDef && !fieldQualified && !showExam && !lockedJobPopup.experienceShort);
        const showExpShort = Boolean(activeField && fieldDef && fieldQualified && (lockedJobPopup.experienceShort ?? 0) > 0);
        const unlockAge = lockedJobPopup.unlockAge ?? 18;
        const passChance = showExam ? getExamPassChancePct(sim.stats.smarts, fieldProgress) : 0;
        const sessionsLeft = Math.max(0, MAX_STUDY_SESSIONS_PER_PERIOD - (sim.studySessionsUsedThisPeriod ?? 0));
        const titleText = showExam && fieldDef
          ? `🎓 Final Exam: ${fieldDef.shortLabel}`
          : showStudy
          ? '📚 Not Qualified Yet'
          : showExpShort
          ? '🔒 Experience Needed'
          : '🔒 Locked';

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={titleText}
            onClick={() => setLockedJobPopup(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[88%] max-w-[330px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl space-y-2.5 text-center break-words"
            >
              <div className="text-[16px] font-bold">{titleText}</div>
              {showStudy && fieldDef ? (
                <>
                  <p className="text-[13px] text-[#374151] leading-snug">
                    {lockedJobPopup.title} requires: <strong>{fieldDef.label}</strong>
                  </p>
                  <p className="text-[12.5px] font-semibold text-[#1E3A8A]">
                    Your Progress: {fieldProgress}% · Studies left: {sessionsLeft}/{MAX_STUDY_SESSIONS_PER_PERIOD}
                  </p>
                  {lockedJobPopup.studyFeedback && (
                    <p className="text-[11.5px] text-[#374151] bg-[#F3F4F6] rounded-[8px] px-2.5 py-1.5 leading-snug">
                      {lockedJobPopup.studyFeedback}
                    </p>
                  )}
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const res = studyQualificationField(sim, fieldDef.id);
                        if (res.state !== sim) {
                          setSim(res.state);
                          saveStateImmediately(res.state);
                        }
                        if (res.ok) soundFX.playSuccessChord();
                        else soundFX.playWarningTone();
                        if (res.ok && !res.readyForExam && res.progressPct < 100) {
                          setLockedJobPopup(null);
                          setNotice(res.msg);
                          setActiveTab('LOG');
                          scrollLogToBottom(true);
                          return;
                        }
                        setLockedJobPopup({
                          ...lockedJobPopup,
                          readyExam: Boolean(res.readyForExam || res.progressPct >= 100),
                          studyFeedback: res.msg,
                        });
                      }}
                      className="w-full h-[46px] rounded-[10px] bg-[#2563EB] text-white text-[14px] font-bold"
                    >
                      Study {fieldDef.shortLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLockedJobPopup(null)}
                      className="w-full h-[44px] rounded-[10px] bg-white border border-[#111827] text-[#111827] text-[14px] font-bold"
                    >
                      Close
                    </button>
                  </div>
                </>
              ) : showExam && fieldDef ? (
                <>
                  <p className="text-[13px] text-[#374151] leading-snug">
                    Your Smarts: <strong>{sim.stats.smarts}%</strong> | Pass chance: <strong>{passChance}%</strong>
                  </p>
                  {lockedJobPopup.studyFeedback && (
                    <p className="text-[11.5px] text-[#374151] bg-[#F3F4F6] rounded-[8px] px-2.5 py-1.5 leading-snug">
                      {lockedJobPopup.studyFeedback}
                    </p>
                  )}
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const res = writeQualificationExam(sim, fieldDef.id);
                        setSim(res.state);
                        saveStateImmediately(res.state);
                        if (res.passed) {
                          soundFX.playSuccessChord();
                        } else {
                          soundFX.playWarningTone();
                        }
                        setLockedJobPopup(null);
                        setNotice(res.passed ? res.msg : `${res.msg} Progress: ${res.progressPct}%.`);
                        setActiveTab('LOG');
                        scrollLogToBottom(true);
                      }}
                      className="w-full h-[46px] rounded-[10px] bg-[#059669] text-white text-[14px] font-bold"
                    >
                      Write Exam
                    </button>
                    <button
                      type="button"
                      onClick={() => setLockedJobPopup(null)}
                      className="w-full h-[44px] rounded-[10px] bg-white border border-[#111827] text-[#111827] text-[14px] font-bold"
                    >
                      Close
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-[13px] text-[#374151] leading-snug">
                    {lockedJobPopup.reason}
                  </p>
                  {!showExpShort && (
                    <p className="text-[11.5px] text-[#6B7280]">
                      You are Age {sim.age} — {Math.max(0, unlockAge - sim.age)} year{Math.max(0, unlockAge - sim.age) === 1 ? '' : 's'} left until Age {unlockAge}.
                    </p>
                  )}
                  <div className="flex flex-col gap-2 pt-1">
                    {!showExpShort && sim.age < 18 && (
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
                </>
              )}
            </div>
          </div>
        );
      })()}

      {drivingLicensePopupOpen && sim.alive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Driving License"
          onClick={() => setDrivingLicensePopupOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[88%] max-w-[330px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white text-[#111827] p-4 shadow-xl space-y-2.5 text-center break-words"
          >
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
                  setActiveTab('LOG');
                  scrollLogToBottom(true);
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
            className="w-full max-w-[360px] max-h-[90dvh] overflow-y-auto rounded-[24px] bg-[#141418]/95 border-[0.5px] border-white/20 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.85)] space-y-3 break-words"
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
          onOpenSaveManager={() => {
            setSettingsOpen(false);
            setSaveManagerOpen(true);
          }}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {saveManagerOpen && (
        <SaveManagerModal
          currentSim={sim}
          onLoadSim={(loaded, label) => {
            latestSimRef.current = loaded;
            setSim(loaded);
            setMoneyEarned(
              Math.max(0, Math.round((loaded.lifetimeEarningsCents ?? 0) / 100))
            );
            setNotice(`💾 Loaded save "${label}".`);
          }}
          onNotify={(msg) => setNotice(msg)}
          onClose={() => setSaveManagerOpen(false)}
        />
      )}

      {humanityHubOpen && (
        <HumanityHubModal
          sim={sim}
          onUpdateSim={(next, noticeMsg) => {
            latestSimRef.current = next;
            setSim(next);
            if (noticeMsg) setNotice(noticeMsg);
          }}
          onClose={() => setHumanityHubOpen(false)}
        />
      )}

      {livingNationOpen && (
        <LivingNationModal
          sim={sim}
          onUpdateSim={(next, noticeMsg) => {
            latestSimRef.current = next;
            setSim(next);
            if (noticeMsg) setNotice(noticeMsg);
          }}
          onLaunchShortcut={(id: PhoneShortcutId) => {
            if (id === 'inbox') setHumanityHubOpen(true);
            else if (id === 'banking') setBankingOpen(true);
            else if (id === 'social') {
              if (hasSocialMediaAccess(sim)) setSocialMediaOpen(true);
              else setNotice('📱 Buy a smartphone or computer in the Gadget Store to access social media.');
            } else if (id === 'education') {
              if (sim.isStudying || hasComputer(sim)) setEducationOpen(true);
              else setNotice('💻 Buy a computer in the Gadget Store to apply for university/courses.');
            } else if (id === 'workplace') {
              if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
              else setWorkplaceOpen(true);
            }
            else if (id === 'assets') setActiveTab('ASSETS');
            else if (id === 'politics') setPoliticsOpen(true);
            else if (id === 'achievements') setAchievementsOpen(true);
            else if (id === 'savemanager') setSaveManagerOpen(true);
          }}
          onClose={() => setLivingNationOpen(false)}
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
          onOpenUniversityApply={() => {
            setEducationOpen(false);
            setUniversityApplyOpen(true);
          }}
          onOpenCampusEnrollment={() => {
            setEducationOpen(false);
            setCoursesOpen(true);
          }}
          onOpenSchoolMenu={(t) => {
            setEducationOpen(false);
            setSchoolMenuADDTitle(t);
          }}
          onDropOutEnrolled={() => {
            const next: SimState = structuredClone(sim);
            const schoolName = next.enrolledSchool || 'school';
            const schoolId = next.enrolledSchoolId;
            next.isStudying = false;
            next.yearsRemaining = 0;
            next.enrolledSchool = null;
            next.enrolledSchoolId = null;
            next.enrolledMajor = null;
            next.enrolledYear = 0;
            next.enrolledTotalYears = 0;
            next.enrolledAnnualCost = 0;
            next.enrolledGrades = undefined;
            next.enrolledStress = undefined;
            next.universityPaymentMethod = undefined;
            if (schoolId === 'university') {
              next.srcRole = null;
              next.srcTermYears = 0;
            }
            next.collegeState = null;
            if (schoolId) {
              const dSet = new Set(next.droppedOutHigherEd ?? []);
              dSet.add(schoolId);
              next.droppedOutHigherEd = Array.from(dSet);
            }
            const agePrefix = formatAgeLabel(next.age, next.months);
            next.logs.push({
              id: `log_dropout_${Date.now()}`,
              age: next.age,
              months: next.months,
              text: `${agePrefix}: I dropped out of ${schoolName}.`,
              tone: 'bad',
            });
            setSim(next);
            saveStateImmediately(next);
            setNotice(`You dropped out of ${schoolName}.`);
            soundFX.playWarningTone();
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
            if (hasSocialMediaAccess(sim)) setSocialMediaOpen(true);
            else setDeviceRequiredKind('social');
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

      {sim.pendingGrade12AppsOpen &&
        !sim.pendingReportCard &&
        !sim.pendingHighSchoolSelection &&
        sim.alive && (
          <ApplicationsOpenPopup
            onViewCourses={() => {
              const next: SimState = { ...sim, pendingGrade12AppsOpen: false };
              setSim(next);
              saveStateImmediately(next);
              setCoursesOpen(true);
            }}
            onViewBursaries={() => {
              const next: SimState = { ...sim, pendingGrade12AppsOpen: false };
              setSim(next);
              saveStateImmediately(next);
              setBursaryTargetMajor(undefined);
              setBursaryModalOpen(true);
            }}
            onLater={() => {
              const next: SimState = { ...sim, pendingGrade12AppsOpen: false };
              setSim(next);
              saveStateImmediately(next);
            }}
          />
        )}

      {sim.pendingGrade12Acceptance && !sim.pendingReportCard && sim.alive && (
        <Grade12AcceptancePopup
          sim={sim}
          onAccept={(courseName, university) => {
            const res = acceptAppliedCourse(sim, courseName, university);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setSim(res.state);
            saveStateImmediately(res.state);
            setActiveTab('LOG');
            scrollLogToBottom();
            setNotice(res.msg);
            soundFX.playSuccessChord();
          }}
          onDecline={() => {
            const next = declineAppliedCourse(sim);
            setSim(next);
            saveStateImmediately(next);
            setCoursesOpen(true);
          }}
        />
      )}

      {(coursesOpen || (sim.pendingPostMatricCatalog && !sim.pendingReportCard)) && sim.alive && (
        <UnifiedQualificationsModal
          sim={sim}
          onApply={(courseName, university) => {
            const res = applyForCourse(sim, courseName, university);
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
          onEnrol={(courseName, university, opts) => {
            const res = enrolFromQualificationsList(sim, courseName, university, opts);
            if (!res.ok) {
              setNotice(res.msg);
              soundFX.playWarningTone();
              return;
            }
            setCoursesOpen(false);
            setSim(res.state);
            saveStateImmediately(res.state);
            setActiveTab('LOG');
            scrollLogToBottom();
            setNotice(res.msg);
            soundFX.playSuccessChord();
          }}
          onApplyForJob={(job) => {
            const res = applyForQualifiedJob(sim, job);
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
          onOpenCampusMenu={
            sim.isStudying && sim.enrolledSchoolId === 'university'
              ? () => setSchoolMenuADDTitle('UNIVERSITY')
              : undefined
          }
          onOpenBursaries={() => {
            setBursaryTargetMajor(undefined);
            setBursaryModalOpen(true);
          }}
          onClose={() => {
            setCoursesOpen(false);
            if (sim.pendingPostMatricCatalog) {
              const next: SimState = { ...sim, pendingPostMatricCatalog: false };
              setSim(next);
              saveStateImmediately(next);
            }
          }}
        />
      )}

      {schoolMenuADDTitle && sim.alive && (
        <SchoolMenuADDModal
          sim={sim}
          title={schoolMenuADDTitle}
          onUpdateSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            setNotice(noticeMsg);
          }}
          onReturnToLifeLog={() => {
            setSchoolMenuADDTitle(null);
            setEducationOpen(false);
            setActiveTab('LOG');
            scrollLogToBottom();
          }}
          onOpenSrcCouncil={() => setSrcModalOpen(true)}
          onClose={() => setSchoolMenuADDTitle(null)}
        />
      )}

      {universityApplyOpen && sim.alive && (
        <BitlifeUniversityFlowModal
          sim={sim}
          onConfirmEnroll={({ major, annualTuition, years, totalCost, paymentMethod }) => {
            const next: SimState = structuredClone(sim);
            next.isStudying = true;
            next.enrolledSchool = 'University';
            next.enrolledSchoolId = 'university';
            next.enrolledMajor = major;
            next.enrolledYear = 1;
            next.enrolledTotalYears = years;
            next.yearsRemaining = years;
            next.enrolledAnnualCost = annualTuition;
            next.enrolledGrades = 50;
            next.enrolledStress = 20;
            next.universityPaymentMethod = paymentMethod;
            next.droppedOutHigherEd = (next.droppedOutHigherEd ?? []).filter(
              (id) => id !== 'university'
            );
            const effects: { label: string; positive: boolean }[] = [];
            let fundingNote = '';
            if (paymentMethod === 'nsfas_loan') {
              next.studentLoanDebt = (next.studentLoanDebt ?? 0) + totalCost;
              effects.push({ label: `Debt +${formatRand(totalCost)}`, positive: false });
            } else if (paymentMethod === 'bursary' && next.awardedBursary) {
              const stipend = next.awardedBursary.annualStipend ?? 0;
              if (stipend > 0) {
                next.money += stipend;
                effects.push({
                  label: `${next.awardedBursary.shortCode} Stipend +${formatRand(stipend)}`,
                  positive: true,
                });
              }
              fundingNote = ` Funded by ${next.awardedBursary.name} (${next.awardedBursary.shortCode}).`;
            }
            const agePrefix = formatAgeLabel(next.age, next.months);
            next.logs.push({
              id: `log_uni_enroll_${Date.now()}`,
              age: next.age,
              months: next.months,
              text: `${agePrefix}: I started studying ${major} at university.${fundingNote}`,
              tone: 'milestone',
              effects: effects.length > 0 ? effects : undefined,
            });
            setUniversityApplyOpen(false);
            setSim(next);
            saveStateImmediately(next);
            setActiveTab('LOG');
            scrollLogToBottom();
            setNotice(`Scholar - You are now enrolled in ${major} at university.`);
            soundFX.playSuccessChord();
          }}
          onOpenCatalog100={() => {
            setUniversityApplyOpen(false);
            setCoursesOpen(true);
          }}
          onOpenBursaries={(majorName) => {
            setBursaryTargetMajor(majorName);
            setBursaryModalOpen(true);
          }}
          onClose={() => setUniversityApplyOpen(false)}
        />
      )}

      {bursaryModalOpen && sim.alive && (
        <BursarySchemesModal
          sim={sim}
          targetMajor={bursaryTargetMajor}
          onUpdateSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            setNotice(noticeMsg);
          }}
          onClose={() => setBursaryModalOpen(false)}
        />
      )}

      {srcModalOpen && sim.alive && (
        <SrcCouncilModal
          sim={sim}
          onUpdateSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            setNotice(noticeMsg);
          }}
          onClose={() => setSrcModalOpen(false)}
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
              sectionId: 'football',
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
              sectionId: 'football',
            });
          }}
          onClose={() => {
            setFootballOpen(false);
            setActiveTab('LOG');
          }}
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
        !sim.pendingBabyPrompt &&
        !sim.pendingReportCard &&
        !sim.pendingHighSchoolSelection &&
        !sim.pendingHighSchoolGrad &&
        !sim.pendingChildLunch &&
        !menuOpen &&
        !settingsOpen &&
        !achievementsOpen &&
        !marketplaceOpen &&
        !infoOpen &&
        !lockedJobPopup &&
        !drivingLicensePopupOpen && (
          <BillsModal
            receipt={sim.lastBillReceipt}
            playerAgeYears={sim.age}
            playerAgeMonths={sim.months}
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
          onClose={() => {
            setHomeOpen(false);
            setActiveTab('LOG');
          }}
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
        <AchievementsModal
          sim={sim}
          unlockedIdsOverride={mzansiAchievements.unlockedIds}
          onClose={() => setAchievementsOpen(false)}
        />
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
        !sim.pendingGrade12AppsOpen &&
        !sim.pendingGrade12Acceptance &&
        !sim.pendingPostMatricCatalog &&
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
            setJobPageSubView('CATEGORY_JOBS');
            setActiveTab('JOB');
          }}
          onPostFreelanceAd={(gig: FreelanceGigDef, hourlyRate: number) => {
            const res = postFreelanceGigAd(sim, gig, hourlyRate);
            setSim(res.state);
            saveStateImmediately(res.state);
            soundFX.playSuccessChord();
            return { msg: res.msg };
          }}
          onOpenEducation={() => {
            setOccupationHubMode(null);
            if (sim.isStudying || hasComputer(sim)) setEducationOpen(true);
            else setDeviceRequiredKind('computer');
          }}
          onOpenUniversitySchoolMenu={() => {
            setOccupationHubMode(null);
            setSchoolMenuADDTitle('SCHOOL');
          }}
          onOpenWorkplace={() => {
            setOccupationHubMode(null);
            if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
            else setWorkplaceOpen(true);
          }}
          onGateBlocked={(opts) => {
            soundFX.playWarningTone();
            setLockedJobPopup({
              title: opts.title,
              reason: opts.reason,
              unlockAge: opts.unlockAge,
              field: null,
            });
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
          onClose={() => {
            setLivingSocietyConfig(null);
            setActiveTab('LOG');
          }}
        />
      )}

      {farmingHubOpen && sim.alive && (
        <FarmingHubModal
          sim={sim}
          onUpdateSim={(nextSim, msg) => {
            setSim(nextSim);
            saveStateImmediately(nextSim);
            if (msg) setNotice(msg);
            soundFX.playSuccessChord();
            scrollLogToBottom();
          }}
          onClose={() => {
            setFarmingHubOpen(false);
            setActiveTab('ACTIVITIES');
          }}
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

      {gadgetStoreTab && sim.alive && (
        <GadgetStoreModal
          sim={sim}
          initialTab={gadgetStoreTab}
          onUpdateSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            setNotice(noticeMsg);
            soundFX.playCashSound();
          }}
          onOpenPhone={() => {
            setGadgetStoreTab(null);
            setPhoneOpen(true);
          }}
          onOpenComputer={() => {
            setGadgetStoreTab(null);
            setComputerOpen(true);
          }}
          onClose={() => setGadgetStoreTab(null)}
        />
      )}

      {phoneOpen && sim.alive && (
        <MobilePhoneOSModal
          sim={sim}
          initialApp={phoneInitialApp}
          onOpenSocialMedia={() => {
            setPhoneOpen(false);
            setSocialMediaOpen(true);
          }}
          onOpenBanking={() => {
            setPhoneOpen(false);
            setBankingOpen(true);
          }}
          onOpenStore={() => {
            setPhoneOpen(false);
            setGadgetStoreTab('phones');
          }}
          onApplyPhoneJob={(listingId) => {
            const res = submitPhoneJobApplication(sim, listingId);
            if (res.ok) {
              const advanced = advancePhoneJobApplications(res.state);
              setSim(advanced);
              saveStateImmediately(advanced);
              soundFX.playSuccessChord();
            } else {
              soundFX.playWarningTone();
            }
            return { ok: res.ok, msg: res.msg };
          }}
          onReviewPhoneJobApps={() => {
            const advanced = advancePhoneJobApplications(sim);
            setSim(advanced);
            saveStateImmediately(advanced);
            if (advanced.pendingPhoneJobPopup) {
              setPhoneOpen(false);
            }
          }}
          onClose={() => {
            setPhoneOpen(false);
            setPhoneInitialApp('HOME');
          }}
        />
      )}

      {computerOpen && sim.alive && (
        <ComputerOSModal
          sim={sim}
          onOpenSocialMedia={() => {
            setComputerOpen(false);
            setSocialMediaOpen(true);
          }}
          onOpenJobs={() => {
            setComputerOpen(false);
            setShowOtherJobs(true);
            setActiveTab('JOB');
          }}
          onOpenEducation={() => {
            setComputerOpen(false);
            setEducationOpen(true);
          }}
          onOpenBursaries={() => {
            setComputerOpen(false);
            setBursaryTargetMajor(undefined);
            setBursaryModalOpen(true);
          }}
          onOpenBanking={() => {
            setComputerOpen(false);
            setBankingOpen(true);
          }}
          onOpenWorkplace={() => {
            setComputerOpen(false);
            if (sim.job?.id === 'soccer_ref') setRefereeHubOpen(true);
            else if (sim.job) setWorkplaceOpen(true);
            else {
              setShowOtherJobs(true);
              setActiveTab('JOB');
            }
          }}
          onOpenStore={() => {
            setComputerOpen(false);
            setGadgetStoreTab('computers');
          }}
          onClose={() => setComputerOpen(false)}
        />
      )}

      {deviceRequiredKind && sim.alive && (
        <DeviceRequiredPopup
          kind={deviceRequiredKind}
          onBuyDevice={(tab) => {
            setDeviceRequiredKind(null);
            setGadgetStoreTab(tab);
          }}
          onClose={() => setDeviceRequiredKind(null)}
        />
      )}

      {workplaceOpen && sim.alive && sim.job && sim.job.id !== 'soccer_ref' && (
        <WorkplaceHubModal
          sim={sim}
          initialTab={lastWorkplaceTab}
          onTabChange={setLastWorkplaceTab}
          onStartInterview={(mode) => {
            const started = createOfficeInterviewSession(sim, mode);
            if (!started.ok) {
              setNotice(started.msg);
              return;
            }
            setWorkplaceOpen(false);
            setOfficeInterviewSession(started.session);
          }}
          onReturnToLog={() => {
            setWorkplaceOpen(false);
            setActiveTab('LOG');
          }}
          onUpdateSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            setNotice(noticeMsg);
            soundFX.playSuccessChord();
          }}
          onClose={() => {
            setWorkplaceOpen(false);
            setActiveTab('LOG');
          }}
        />
      )}

      {refereeHubOpen && sim.alive && sim.job?.id === 'soccer_ref' && (
        <RefereeHubModal
          sim={sim}
          onUpdateSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            if (noticeMsg) setNotice(noticeMsg);
            soundFX.playSuccessChord();
          }}
          onReturnToLog={() => {
            setRefereeHubOpen(false);
            setActiveTab('LOG');
          }}
          onClose={() => {
            setRefereeHubOpen(false);
            setActiveTab('LOG');
          }}
        />
      )}

      {refLockReasons && sim.alive && (
        <EventCardModal
          emoji="🔒"
          category="SPORTS CAREERS · LOCKED"
          theme="danger"
          title="Cannot Apply for Referee"
          story={refLockReasons.join(' ')}
          choices={[
            {
              id: 'ok',
              label: 'Got It',
              subtitle: `Requirements: Age 18–45 · Health 60+ · Fitness 50+ · Smarts 40+ · Clean Record · ${formatRand(REFEREE_COURSE_COST)}`,
            },
          ]}
          onChoose={() => setRefLockReasons(null)}
          onClose={() => setRefLockReasons(null)}
        />
      )}

      {refWelcomePopup && sim.alive && (
        <EventCardModal
          emoji="🏁"
          category="SPORTS CAREERS · APPOINTED"
          theme="work"
          title="You Earned Your Whistle!"
          story={refWelcomePopup}
          choices={[
            {
              id: 'open_hub',
              label: 'Open Referee Hub',
              subtitle: 'Pick your first SAFA Regional League match (R350/match)',
            },
            {
              id: 'to_log',
              label: 'Return to Life Log',
              subtitle: 'Tap Work pill anytime to open Referee Hub',
            },
          ]}
          onChoose={(choiceId) => {
            setRefWelcomePopup(null);
            if (choiceId === 'open_hub') {
              setRefereeHubOpen(true);
            } else {
              setActiveTab('LOG');
            }
          }}
        />
      )}

      {activeCommunityEncounter && sim.alive && (
        <EventCardModal
          emoji={activeCommunityEncounter.emoji}
          category={activeCommunityEncounter.category}
          theme="family"
          title={activeCommunityEncounter.title}
          story={activeCommunityEncounter.story}
          choices={buildCommunityCardChoices(activeCommunityEncounter)}
          onChoose={(choiceId) => {
            const enc = activeCommunityEncounter;
            setActiveCommunityEncounter(null);
            const res = applyCommunityEncounterChoice(sim, enc, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(
              res.addedPerson
                ? `${res.outcomeText} (${res.addedPerson.name} added to Community!)`
                : res.outcomeText
            );
            setActiveTab('LOG');
            scrollLogToBottom(true);
          }}
          onClose={() => setActiveCommunityEncounter(null)}
        />
      )}

      {officeInterviewSession && sim.alive && sim.job && (
        <OfficeInterviewModal
          sim={sim}
          session={officeInterviewSession}
          onChangeSession={setOfficeInterviewSession}
          onCommitSim={(next, noticeMsg) => {
            setSim(next);
            saveStateImmediately(next);
            setNotice(noticeMsg);
            soundFX.playSuccessChord();
          }}
          onFinishToLog={(openJobSearch) => {
            setOfficeInterviewSession(null);
            if (openJobSearch) {
              setShowOtherJobs(true);
              setActiveTab('JOB');
            } else {
              setActiveTab('LOG');
            }
          }}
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
          onClose={() => {
            setShoppingOpen(false);
            setActiveTab('LOG');
          }}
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
          onClose={() => {
            setRealWorldHub(null);
            setActiveTab('LOG');
          }}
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
        !sim.pendingGrade12AppsOpen &&
        !sim.pendingGrade12Acceptance &&
        !sim.pendingPostMatricCatalog &&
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
        !sim.pendingGrade12AppsOpen &&
        !sim.pendingGrade12Acceptance &&
        !sim.pendingPostMatricCatalog &&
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

      {specialPathModal && sim.alive && (
        <SpecialPathSceneModal
          modalState={specialPathModal}
          onPickMusicDiscipline={(discipline) => {
            const sc = pickMusicPracticeScenario(
              discipline,
              sim.musicHobby?.lastPracticeScenarioId
            );
            setSpecialPathModal({ mode: 'scenario', scenario: sc });
          }}
          onChooseScenarioOption={(scenario, choice, action) => {
            const turnKey = getTurnKey(sim.age, sim.months);
            if (scenario.kind === 'music_practice') {
              const res = applyMusicPracticeOutcome(sim, {
                turnKey,
                scenarioId: scenario.id,
                scenarioTitle: scenario.title,
                outcomeText: choice.outcomeText,
                skillDelta: choice.skillDelta ?? 0,
                happinessDelta: choice.happinessDelta ?? 0,
                followersDelta: choice.followersDelta,
                moneyDelta: choice.moneyDelta,
                viralChance: choice.viralChance,
                quality: choice.quality,
              });
              setSim(res.state);
              saveStateImmediately(res.state);
              if (choice.quality === 'great') soundFX.playSuccessChord();
              else if (choice.quality === 'bad') soundFX.playWarningTone();
              setSpecialPathModal({
                mode: 'result',
                emoji: choice.quality === 'great' ? '🔥' : choice.quality === 'bad' ? '😬' : '🎵',
                category: scenario.category,
                title:
                  choice.quality === 'great'
                    ? res.wentViral
                      ? 'Mini-Viral Session!'
                      : 'Session Nailed!'
                    : choice.quality === 'bad'
                    ? 'Rough Take'
                    : 'Solid Rep',
                outcomeText: choice.outcomeText,
                quality: choice.quality,
                chips: res.summaryChips,
                theme: scenario.theme,
              });
              return;
            }

            if (scenario.kind === 'soccer_tryout') {
              const nextCounters = ensureActionCounters(sim);
              const gBonus = choice.soccerGoalBonus ?? 0;
              const tBonus = choice.soccerTrainBonus ?? 0;
              const updatedCounters = {
                ...nextCounters,
                soccerGoalsCount: nextCounters.soccerGoalsCount + gBonus,
                trainingCount: nextCounters.trainingCount + tBonus,
              };
              const nextHappy = Math.max(
                0,
                Math.min(100, sim.stats.happiness + (choice.happinessDelta ?? 0))
              );
              const chips: string[] = [];
              if (gBonus) chips.push(`Goals +${gBonus}`);
              if (tBonus) chips.push(`Training +${tBonus}`);
              if (choice.happinessDelta) {
                chips.push(`Happiness ${choice.happinessDelta > 0 ? '+' : ''}${choice.happinessDelta}`);
              }
              const nextState = {
                ...sim,
                lastSoccerTryOutTurnKey: turnKey,
                lastSoccerScenarioId: scenario.id,
                actionCounters: updatedCounters,
                stats: { ...sim.stats, happiness: nextHappy },
                logs: [
                  ...sim.logs,
                  {
                    id: `log_soc_try_${Date.now()}`,
                    age: sim.age,
                    months: sim.months ?? 0,
                    text: `Age ${sim.age}: Soccer Try Out (${scenario.title}) — ${choice.outcomeText} [${chips.join(', ')}]`,
                    tone: choice.quality === 'great' ? ('good' as const) : choice.quality === 'bad' ? ('bad' as const) : ('normal' as const),
                  },
                ],
              };
              const finalState =
                marketplace.owned.soccer_star || choice.quality === 'great'
                  ? unlockOrStartSoccerTrial(nextState).state
                  : nextState;
              setSim(finalState);
              saveStateImmediately(finalState);
              if (choice.quality === 'great') soundFX.playSuccessChord();
              else if (choice.quality === 'bad') soundFX.playWarningTone();
              setSpecialPathModal({
                mode: 'result',
                emoji: choice.quality === 'great' ? '⚽' : choice.quality === 'bad' ? '😔' : '🥅',
                category: scenario.category,
                title:
                  choice.quality === 'great'
                    ? 'Scout Impressed!'
                    : choice.quality === 'bad'
                    ? 'Missed the Chance'
                    : 'Decent Drill',
                outcomeText: choice.outcomeText,
                quality: choice.quality,
                chips,
                theme: scenario.theme,
                afterCloseAction:
                  marketplace.owned.soccer_star || finalState.soccerCareer?.unlocked
                    ? 'open_soccer_hub'
                    : undefined,
              });
              return;
            }

            // Ministry scenes (volunteer / lead_youth / grow_church)
            const minAction = action ?? 'volunteer';
            const res = applyMinistrySceneOutcome(sim, {
              action: minAction,
              turnKey,
              scenarioId: scenario.id,
              scenarioTitle: scenario.title,
              outcomeText: choice.outcomeText,
              faithDelta: choice.faithDelta ?? 0,
              membersDelta: choice.membersDelta ?? 0,
              happinessDelta: choice.happinessDelta ?? 0,
              karmaDelta: choice.karmaDelta ?? 0,
              moneyDelta: choice.moneyDelta,
              quality: choice.quality,
            });
            setSim(res.state);
            saveStateImmediately(res.state);
            if (choice.quality === 'great') soundFX.playSuccessChord();
            else if (choice.quality === 'bad') soundFX.playWarningTone();
            setSpecialPathModal({
              mode: 'result',
              emoji: choice.quality === 'great' ? '🙏' : choice.quality === 'bad' ? '⚠️' : '⛪',
              category: scenario.category,
              title:
                choice.quality === 'great'
                  ? 'Faithful Choice!'
                  : choice.quality === 'bad'
                  ? 'Temptation Cost You'
                  : 'Steady Service',
              outcomeText: choice.outcomeText,
              quality: choice.quality,
              chips: res.summaryChips,
              theme: scenario.theme,
            });
          }}
          onClose={(afterCloseAction) => {
            setSpecialPathModal(null);
            if (afterCloseAction === 'open_soccer_hub') {
              if (marketplace.owned.soccer_star && !sim.soccerCareer?.active) {
                setActivePackHubId('soccer_star');
              } else {
                setSoccerCareerOpen(true);
              }
            }
          }}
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

      {/* EYE EXAM MINI-GAME (priority above popup queue, strictly 1 popup at a time) */}
      {sim.alive && sim.pendingEyeExam && !mzansiHubView && !newLifeConfirmOpen && !confirmGrowAgeOpen && (
        <EyeExamMiniGameModal
          exam={sim.pendingEyeExam}
          isAdult={sim.age >= 18}
          onResolve={(outcome) => {
            const res = resolveEyeExam(sim, outcome);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (outcome === 'pass') soundFX.playSuccessChord();
            else soundFX.playWarningTone();
            setActiveTab('LOG');
            if ((res.state.pendingPopupQueue?.length ?? 0) === 0) {
              pendingForceScrollRef.current = true;
              scrollLogToBottom();
            }
          }}
        />
      )}

      {/* POPUP QUEUE MODAL (strictly 1 popup at a time, Grow Age locked while non-empty) */}
      {sim.alive &&
        !sim.pendingEyeExam &&
        !mzansiHubView &&
        !newLifeConfirmOpen &&
        !confirmGrowAgeOpen &&
        !sim.lastBillReceipt &&
        !sim.activeFight &&
        !sim.activeCopEncounter &&
        !sim.activeCourtCase &&
        !pendingChoiceEntry &&
        !resolvedChoiceModal &&
        (sim.pendingPopupQueue?.length ?? 0) > 0 && (() => {
          const currentPopup = sim.pendingPopupQueue![0];
          const handlePopupResolve = (chosenId?: string) => {
            const res = resolveQueuedPopup(sim, currentPopup, chosenId);
            let nextState = res.state;
            if (res.resultToast) {
              nextState = {
                ...nextState,
                pendingPopupQueue: [res.resultToast, ...(nextState.pendingPopupQueue ?? [])],
              };
            }
            setSim(nextState);
            saveStateImmediately(nextState);
            if (userPrefs.vibration && typeof navigator !== 'undefined' && navigator.vibrate) {
              try {
                navigator.vibrate(15);
              } catch {
                // ignore
              }
            }
            if ((nextState.pendingPopupQueue?.length ?? 0) === 0) {
              pendingForceScrollRef.current = true;
              scrollLogToBottom();
            }
          };
          return (
            <PopupQueueModal
              popup={currentPopup}
              onChoose={(choiceId) => handlePopupResolve(choiceId)}
              onOk={() => handlePopupResolve()}
            />
          );
        })()}

      {/* MZANSI LIFE HUB (100% Free & Offline) */}
      {mzansiHubView && (
        <MzansiHubModal
          initialView={mzansiHubView}
          heirloomsOwned={sim.heirlooms ?? []}
          lastHeirloomClaimDate={sim.lastHeirloomClaimDate ?? null}
          awardedRibbons={sim.awardedRibbons ?? []}
          jobsHeldCount={(sim.jobsHeld ?? []).length}
          unlockedAchievementsCount={unlockedAchievementCount}
          totalAchievementsCount={totalAchievementCount}
          cemetery={cemetery}
          customContent={customContent}
          prefs={userPrefs}
          onClaimHeirloom={() => {
            const res = claimDailyHeirloom(sim);
            if (res.ok) {
              setSim(res.state);
              saveStateImmediately(res.state);
              soundFX.playCashSound();
            } else {
              soundFX.playWarningTone();
            }
            return { ok: res.ok, msg: res.msg };
          }}
          onUpdateCustomContent={(next) => {
            setCustomContent(next);
            saveCustomContent(next);
          }}
          onUpdatePrefs={(next) => {
            setUserPrefs(next);
            saveUserPrefs(next);
          }}
          onShareLifeStory={() => {
            const story = formatLifeStoryForShare(sim);
            navigator.clipboard?.writeText(story).then(
              () => setNotice('📋 Life story copied!'),
              () => setNotice('Life story ready to share.')
            );
          }}
          onRequestNewLife={() => {
            setMzansiHubView(null);
            setNewLifeConfirmOpen(true);
          }}
          onOpenSaveManager={() => {
            setMzansiHubView(null);
            setSaveManagerOpen(true);
          }}
          onClose={() => setMzansiHubView(null)}
        />
      )}

      {/* NEW LIFE CONFIRM DIALOG */}
      {newLifeConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Start New Life Confirmation"
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/65"
        >
          <div className="w-[90%] max-w-[330px] rounded-[16px] bg-white text-[#111827] p-5 shadow-xl text-center space-y-3">
            <div className="text-3xl leading-none">🌱</div>
            <h3 className="text-[17px] font-bold">Start a New Life?</h3>
            <p className="text-[13px] text-[#374151] leading-snug">
              Do you want to save your current life and start a new life?
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  saveStateImmediately(sim);
                  setNewLifeConfirmOpen(false);
                  handleRestart();
                }}
                className="w-full h-[46px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[14px] font-bold"
              >
                Yes — Save &amp; Start New Life
              </button>
              <button
                type="button"
                onClick={() => setNewLifeConfirmOpen(false)}
                className="w-full h-[42px] rounded-[10px] border border-[#CBD5E1] bg-white text-[#374151] text-[13.5px] font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM BEFORE GROW AGE */}
      {confirmGrowAgeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Grow Age"
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/65"
        >
          <div className="w-[90%] max-w-[310px] rounded-[16px] bg-white text-[#111827] p-5 shadow-xl text-center space-y-3">
            <div className="text-3xl leading-none">⏩</div>
            <h3 className="text-[17px] font-bold">Grow Age?</h3>
            <p className="text-[13px] text-[#374151]">
              Advance from {headerAgePart}?
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmGrowAgeOpen(false)}
                className="flex-1 h-[44px] rounded-[10px] border border-[#CBD5E1] bg-white text-[#374151] text-[13.5px] font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmGrowAgeOpen(false);
                  setPrisonOpen(false);
                  setActiveTab('LOG');
                  handleAgeUp();
                }}
                className="flex-1 h-[44px] rounded-[10px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13.5px] font-bold"
              >
                Grow Age
              </button>
            </div>
          </div>
        </div>
      )}
      {/* PHONE JOB SEARCH, INTERVIEW, OFFER, RECORD DEAL & ORDINATION POPUPS */}
      {sim.alive && sim.pendingPhoneJobPopup && !mzansiHubView && !newLifeConfirmOpen && !confirmGrowAgeOpen && (
        <PhoneJobPopupModal
          popup={sim.pendingPhoneJobPopup}
          onInterviewAction={(action) => {
            const appId = sim.pendingPhoneJobPopup?.applicationId ?? '';
            const res = respondToInterviewInvite(sim, appId, action);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (action === 'decline') soundFX.playWarningTone();
          }}
          onAnswerQuestion={(choiceId) => {
            const appId = sim.pendingPhoneJobPopup?.applicationId ?? '';
            const res = answerPhoneJobInterview(sim, appId, choiceId);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (res.accepted) soundFX.playSuccessChord();
            else soundFX.playWarningTone();
          }}
          onOfferDecision={(accept) => {
            const appId = sim.pendingPhoneJobPopup?.applicationId ?? '';
            const res = respondToPhoneJobOffer(sim, appId, accept);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (accept) {
              soundFX.playCashSound();
              setPhoneOpen(false);
              setActiveTab('LOG');
              pendingForceScrollRef.current = true;
              scrollLogToBottom();
            }
          }}
          onRecordDealDecision={(action) => {
            const res = respondToRecordDeal(sim, action);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (action === 'accept') {
              soundFX.playCashSound();
              setActiveTab('LOG');
              pendingForceScrollRef.current = true;
              scrollLogToBottom();
            }
          }}
          onOrdinationDecision={(accept) => {
            const res = respondToOrdination(sim, accept);
            setSim(res.state);
            saveStateImmediately(res.state);
            setNotice(res.msg);
            if (accept) {
              soundFX.playSuccessChord();
              setActiveTab('LOG');
              pendingForceScrollRef.current = true;
              scrollLogToBottom();
            }
          }}
          onDismiss={() => {
            const next = { ...sim, pendingPhoneJobPopup: null };
            setSim(next);
            saveStateImmediately(next);
          }}
        />
      )}
    </div>
  );
}
