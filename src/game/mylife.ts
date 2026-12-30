import { CharacterAppearance, Gender } from './types';
import { formatAgeLabel, MONTHLY_EVENTS } from './simEvents';
import {
  graduateGrade12,
  type Grade12ApplicationRecord,
  type Grade12ApplicationStatus,
} from './grade12EducationSystem';
import {
  AddictionStoryEvent,
  computeAddictionGain,
  formatAddictionGainNote,
  formatBirthTraitsLog,
  processTraitsAndAddictionTurn,
  rollBirthTraits,
  StartingTraitId,
} from './traitsAndAddiction';
import type { FamilyLifeState } from './familyTypes';
import { processFamilyLifeTurn, recordFamilyFinancialEvent } from './familyEngine';
import { advanceSimulationClock } from '../core/SimulationClock';
import {
  calculateRecurringPeriodExpensesCents,
  centsToWholeRands,
  randsToCents,
} from '../core/TransactionEngine';
import {
  checkRelationshipActionEligibility,
  normalizeRelationshipKind,
} from '../core/RelationshipEligibility';
import type { HumanityState } from '../core/HumanityTypes';
import { stepHumanityTurn } from '../core/HumanityEngine';
import type { LivingEconomyState } from './livingEconomy';
import { stepLivingEconomy } from './livingEconomy';
import type { LegacyGenerationRecord, LegacyWillPlan } from './generationalLegacy';
import { calculateLegacyScore, computeEstateSettlement } from './generationalLegacy';
import {
  ActiveStorylinesMap,
  createEmptyStorylineSlots,
  resolveStorylineLogChoice,
  stepStorylinesOnAgeUp,
} from './storylineEngine';
import type {
  ActiveStorylineInstance,
  CompletedStorylineRecord,
  PendingStorylineBeat,
  PendingStorylineTrigger,
} from './storylinesTypes';
import type { PendingUniversalScene } from './universalActionEngine';
import {
  archiveJobToHistory,
  buildCoworkersForSpecificJob,
  CareerHistoryEntry,
  ensureScriptwriterState,
  OccupationTemplateSnapshot,
  pickScriptwriterAgeUpEvent,
  resolveCareerTemplateId,
  ScriptwriterCareerState,
  syncOccupationTemplateOnState,
} from './careerTemplateEngine';
import {
  BUSINESS_UPGRADES,
  buildNewBusiness,
  BusinessListingDef,
  BusinessPriceTier,
  BusinessSupplierKind,
  BusinessUpgradeDef,
  BusinessUpgradeId,
  buyBusinessUpgrade,
  buyExistingBusiness,
  dumpExpiredStock,
  fireBusinessStaff,
  getBusinessDef,
  getBusinessOwnerHeaderTitle,
  getBusinessSellQuote,
  getSuggestedBusinessName,
  getSupplierQuote,
  hireBusinessStaff,
  normalizeOwnedBusiness,
  orderBusinessStock,
  OwnedBusinessItem,
  processOwnedBusinessesTurn,
  repairOwnedBusiness,
  SA_SHOPS,
  sellOwnedBusiness,
  setBusinessPriceTier,
  visitOwnedBusiness,
} from './businessSystem';
import {
  maybeTriggerBusinessDrama,
  PendingBusinessDramaEvent,
} from './businessDrama';
import {
  maybeTriggerBusinessWarEvent,
  type PendingBusinessWarEvent,
} from './businessStaffAndWar';
import {
  processBrokerAndAuditTurn,
  type PendingAuditEvent,
  type PendingBrokerEvent,
} from './brokerAndEmbezzle';
import { SA_FIFTY_SITUATIONS, SituationCharacter } from './saFiftySituations';
import {
  type BodyguardTier,
  type DangerState,
  ensureDangerState,
  evaluateDangerOnAgeUp,
  getMonthlyProtectionCost,
  isHighOfficeSim,
  type ProtectionItemId,
  resolveDangerEventChoice,
  setBodyguardTier,
  toggleProtectionItem,
} from './dangerAndThreatSystem';
import { buildViolenceCharacter, getViolenceTier, SA_VIOLENCE_EVENTS } from './saViolenceSystem';
import {
  ActivityCategoryId,
  ALL_ACTIVITY_STORYLINES,
  DROPOUT_COMEBACK_STORY,
  getActivityCategoryMeta,
  pickActivityStoryline,
  STORY_ACTIVITIES,
} from './activities';
import {
  CREATE_VIDEO_OPTIONS,
  createDefaultTikTokState,
  formatCompactCount,
  formatHandleFromName,
  SA_FYP_VIDEOS,
  SocialPlatformId,
  TIKTOK_DRAMA_PROMPTS,
  TIKTOK_HATE_COMMENTS,
  TIKTOK_MID_COMMENTS,
  TIKTOK_VIRAL_COMMENTS,
  TikTokAccountState,
  TikTokComment,
  TikTokDramaPrompt,
  TikTokVideoCategory,
  TikTokVideoItem,
} from './tiktok';
import {
  getSocialClassProfile,
  pickRandomSocialClass,
  SA_CLASS_EVENTS,
  SocialClassId,
} from './classSystem';
import {
  BOSS_EVENTS,
  buildRandomFightOpponent,
  DATING_DRAMA_EVENTS,
  DRUG_INTERACTIONS,
  DrugDef,
  DrugId,
  DynamicScenarioDef,
  FightMoveId,
  FightSession,
  GangDef,
  getWeaponById,
  PlayerGangState,
  resolveFightTurn,
  SA_DRUGS,
  SA_GANGS,
  SA_WEAPONS,
  WeaponDef,
  WeaponId,
} from './streetWorld';
import {
  CopEncounterState,
  CourtCaseState,
  CourtLawyerTier,
  createCopEncounter,
  createCourtCase,
  createDefaultPrisonRelationships,
  createPrisonSentence,
  ensurePrisonDetails,
  EscapeMethodId,
  formatPrisonSentenceLeft,
  PRISON_COMMISSARY_CATALOG,
  PRISON_JOBS_CATALOG,
  PrisonCatalogItemDef,
  PrisonFacilityName,
  PrisonGangId,
  PrisonInmate,
  PrisonJobDef,
  PrisonJobId,
  PrisonRelationshipPerson,
  PrisonSecurityLevel,
  PrisonState,
  SA_PRISON_SLANG_QUOTES,
  EscapeDirection,
  EscapeGridState,
  ESCAPE_GRID_COLS,
  ESCAPE_GRID_ROWS,
  ESCAPE_GRID_WALLS,
  createEscapeGridState,
  startBitlifeEscapeAttempt,
  moveBitlifeEscapePlayer,
  prisonGoodAction,
  prisonBadAction,
} from './copsAndPrison';
export {
  type EscapeDirection,
  type EscapeGridState,
  ESCAPE_GRID_COLS,
  ESCAPE_GRID_ROWS,
  ESCAPE_GRID_WALLS,
  createEscapeGridState,
  startBitlifeEscapeAttempt,
  moveBitlifeEscapePlayer,
  prisonGoodAction,
  prisonBadAction,
};
import {
  ActiveMovieStoryState,
  CompletedMovieStory,
  createActiveMovieState,
  getMovieScene,
  getMovieStorylineById,
  hasWifeAndTwoKids,
  isMovieStorylineEligible,
  MOVIE_STORYLINES_50,
  MovieDailyLifeType,
  MovieSceneData,
  MovieStorylineDef,
  pickEligibleMovieStoryline,
} from './movieStorylines';
import {
  AchievementDef,
  evaluateAchievements,
  SA_ACHIEVEMENTS,
} from './achievements';
import {
  AGE_LEVEL_UNLOCKS,
  AgeLevelUnlockDef,
  checkFeatureGate,
  checkJobGate,
  computeStudyStep,
  ensureLegacyJobQualifiedOnState,
  FeatureGateStatus,
  getExamPassChancePct,
  getFieldProgress,
  getJobQualificationRequirement,
  getLevelUnlocksCrossed,
  isFieldQualified,
  MAX_STUDY_SESSIONS_PER_PERIOD,
  QUALIFICATION_FIELDS,
  QualificationFieldId,
} from './levelProgression';
export {
  AGE_LEVEL_UNLOCKS,
  checkFeatureGate,
  checkJobGate,
  ensureLegacyJobQualifiedOnState,
  getExamPassChancePct,
  getFieldProgress,
  getJobQualificationRequirement,
  getLevelUnlocksCrossed,
  isFieldQualified,
  MAX_STUDY_SESSIONS_PER_PERIOD,
  QUALIFICATION_FIELDS,
};
export type { AgeLevelUnlockDef, FeatureGateStatus, QualificationFieldId };
import {
  awardDeathRibbons,
  claimDailyHeirloom,
  computePrimaryRibbon,
  createEyeExamState,
  enqueuePopups,
  generateQueuedLifeEvents,
  PendingEyeExamState,
  practiceMagicLesson,
  QueuedPopupItem,
  resolveEyeExam,
  resolveQueuedPopup,
  StepParentRecord,
  StepSiblingRecord,
} from './integrationSystems';
export {
  awardDeathRibbons,
  claimDailyHeirloom,
  computePrimaryRibbon,
  createEyeExamState,
  enqueuePopups,
  generateQueuedLifeEvents,
  practiceMagicLesson,
  resolveEyeExam,
  resolveQueuedPopup,
};
export type { PendingEyeExamState, QueuedPopupItem, StepParentRecord, StepSiblingRecord };
import {
  advanceMinistryAction,
  advancePhoneJobApplications,
  answerPhoneJobInterview,
  countActivePhoneApplications,
  DEFAULT_MINISTRY_STATE,
  DEFAULT_MUSIC_HOBBY,
  getEstimatedExperienceYears,
  getListingLockReason,
  isMarketNormalJob,
  isPhoneOnlyDegreeJob,
  isSpecialCareerJob,
  MAX_ACTIVE_PHONE_APPLICATIONS,
  MinistryCareerState,
  MusicHobbyState,
  PendingPhoneJobPopup,
  PHONE_JOB_CATEGORIES,
  PHONE_JOB_LISTINGS,
  PhoneJobApplication,
  PhoneJobCategory,
  PhoneJobListing,
  PoliticsCampaignState,
  practiceMusicHobby,
  releaseHobbySong,
  respondToInterviewInvite,
  respondToOrdination,
  respondToPhoneJobOffer,
  respondToRecordDeal,
  submitPhoneJobApplication,
} from './phoneJobsAndCareers';
export {
  advanceMinistryAction,
  advancePhoneJobApplications,
  answerPhoneJobInterview,
  countActivePhoneApplications,
  DEFAULT_MINISTRY_STATE,
  DEFAULT_MUSIC_HOBBY,
  getEstimatedExperienceYears,
  getListingLockReason,
  isMarketNormalJob,
  isPhoneOnlyDegreeJob,
  isSpecialCareerJob,
  MAX_ACTIVE_PHONE_APPLICATIONS,
  PHONE_JOB_CATEGORIES,
  PHONE_JOB_LISTINGS,
  practiceMusicHobby,
  releaseHobbySong,
  respondToInterviewInvite,
  respondToOrdination,
  respondToPhoneJobOffer,
  respondToRecordDeal,
  submitPhoneJobApplication,
};
export type {
  MinistryCareerState,
  MusicHobbyState,
  PendingPhoneJobPopup,
  PhoneJobApplication,
  PhoneJobCategory,
  PhoneJobListing,
  PoliticsCampaignState,
};
import {
  ActiveCourseState,
  CourseDef,
  EXPANDED_SA_JOBS,
  ExpandedJobDef,
  getCourseById,
  isExConFriendlyJob,
  isNeverExConJob,
  JobSectorId,
  LEGACY_COURSE_TO_QUALS,
  SA_COURSES,
} from './coursesAndJobs';
import {
  getJobCatalogueCounts,
  JOB_INTERACTIONS_CATALOGUE,
  pickJobInteractionForJob,
  pickJobNotificationForJob,
} from './jobCatalogue';
import {
  getSA180Counts,
  PLAYER_ROBBERIES,
  PlayerRobberyDef,
  SA_180_INTERACTIONS,
  SPEED_RACING_EVENTS,
  SpeedRaceDef,
} from './sa180Interactions';
import {
  CINEMA_MOVIES,
  CinemaMovieDef,
  FOOTBALL_FIXTURES,
  FootballMatchFixture,
  HOTEL_OPTIONS,
  HotelOptionDef,
} from './leisureAndCasino';
import {
  BillReceipt,
  computeDynamicClassId,
  DYNAMIC_CLASSES,
  DynamicClassId,
  getDynamicClassMeta,
  getLivingPlace,
  getMoveOutCost,
  getPlayerHousingCategory,
  LIVING_PLACES,
  LivingPlaceDef,
  LivingPlaceId,
} from './livingSystem';
import {
  findPrisonStorylineById,
  pickNextPrisonStoryline,
  renderPrisonStoryDescription,
} from './prisonStorylines';

import {
  ALL_LOCATION_INTERACTIONS,
  LOCATION_META,
  LocationInteractionChoice,
  LocationInteractionDef,
  LocationZoneId,
  pickLocationInteraction,
} from './locationInteractions';
import {
  BossPersonality,
  createJobTrialSession,
  INTERVIEW_QUESTION_POOL,
  InterviewBoss,
  JobTrialSession,
  RANDOM_WORK_EVENTS,
  RandomWorkEventDef,
  stepJobTrialSession,
  TrialStageStep,
} from './jobSystem';
import {
  buildPersonalNews,
  computeNewsPersonalEffect,
  generateTVBroadcast,
  NewsArticle,
  NewsCategory,
  pickNextNews,
  PSL_FAV_TEAMS,
  PSLTeamName,
  SA_NEWS_STORIES,
  TVChannelId,
  TVShowOutcome,
} from './newsSystem';
import type { LivingSocietyState } from './livingSocietyTypes';
import { createDefaultLivingSocietyState, runSocietyAgeUpStep } from './livingSocietyEngine';
import { advanceFarmingOnAgeUp, type FarmingState } from './farmingHub';
import {
  checkEventEligibility,
  createAgeUpEventTracker,
  inferEventTagsFromText,
  isCurrentTeacherContact,
  isEmployed,
  isEventEligible,
  isInPrimaryOrHighSchool,
  isInUniversity,
  isTeacherContact,
  KNOWN_EVENT_TAGS,
  markEventFired,
  matchesSandtonPrivateHospital,
  pickGenericFallbackEvent,
} from './eventEligibility';
import {
  ageUpNpcProfile,
  applyNpcSupportAction,
  ensureNpcIndividualStats,
  getNpcMoneyHelpChance,
  stylizeNpcDialogueForStats,
  type NpcIndividualProfile,
} from './npcStatsSystem';
import {
  advanceWorldStateOnce,
  computeWorldModifiers,
  createInitialWorldState,
  getLocationById,
  inferProvinceFromCityName,
  isValidWorldState,
  migrateWorldStateFromV06ToV07,
  PROVINCE_LOCATIONS,
  relocatePlayerInWorld,
  WORLD_PROVINCE_DEFS,
} from '../world/index';
import type {
  GovernmentState,
  NewsCategoryId,
  PolicyState,
  WorldGameplayModifiers,
  WorldNewsArticle,
  WorldProvinceId,
  WorldState,
} from '../world/index';
import {
  checkQualificationEligibility,
  getQualificationById,
  getQualificationCounts,
  QUALIFICATIONS_100,
  QualificationDef,
  QualificationTier,
  AcademicDiscipline,
} from './qualificationsCatalog';
import {
  ClothingItemDef,
  ClothingVisualSpec,
  ClothingVisualStyle,
  ExpandedCarDef,
  ExpandedHouseDef,
  findClothingById,
  getAllClothingItems,
  getClothingVisualSpec,
  GroceryItemDef,
  GroceryStoreDef,
  OutfitSlot,
  SA_CARS_50,
  SA_CLOTHING_LUXURY,
  SA_CLOTHING_NORMAL,
  SA_GARAGES_META,
  SA_GROCERY_STORES,
  SA_HOUSES_50,
  SA_STREET_CULTURE_ITEMS,
} from './saShoppingCatalog';
import {
  BankAccount,
  BankDef,
  BankId,
  BankLoan,
  BankTierDef,
  BankTierId,
  BankTransaction,
  checkBankTierEligibility,
  computeEffectiveRate,
  depositToBank,
  getBankById,
  getBankTierById,
  getPlayerMonthlyEarnings,
  getTotalBankBalances,
  openBankAccount,
  repayBankLoan,
  SA_BANKS,
  SA_BANK_TIERS,
  stepBankingPeriod,
  takeBankLoan,
  transferBetweenBanks,
  withdrawFromBank,
} from './bankingSystem';
import {
  ALL_LIVE_MARKETS,
  buyLiveMarketAsset,
  createInitialMarketRuntime,
  getMarketCounts,
  MARKET_BY_ID,
  MARKET_CATEGORIES,
  MarketCategoryId,
  MarketHolding,
  MarketInstrumentDef,
  MarketRuntimeState,
  sellLiveMarketAsset,
  tickLiveMarkets,
} from './liveInvestments';
import {
  calculateBusinessTax,
  calculatePayeForPeriod,
  calculateVatBreakdown,
  enactPoliticalPolicy,
  FICTIONAL_SA_PARTIES,
  FictionalPoliticalParty,
  POLITICAL_OFFICE_TRACK,
  PoliticalOfficeOption,
  PoliticalOfficeState,
  runForPoliticalOffice,
  TaxReceipt,
  voteInNationalElection,
} from './taxesAndPolitics';
import {
  collectAllDmTargets,
  createDefaultSocialAppsState,
  DmTargetSummary,
  ensureSocialAppsState,
  ensureSportsMates,
  openSocialAccount,
  postToSocialApp,
  sendDirectChat,
  SocialAppPost,
  SocialAppsState,
  UnlockedSocialPlatform,
  WhatsAppMessage,
} from './socialApps';
import {
  ALL_FIRST_NAMES,
  ALL_SA_SURNAMES,
  CulturalTradition,
  generateSouthAfricanPersonName,
} from './saNamesEngine';
import {
  getShortCourseById,
  SHORT_COURSES_CATALOG,
  ShortCourseCategory,
  ShortCourseDef,
} from './shortCoursesCatalog';
import {
  checkScheduleCompatibility,
  computeWeeklyTimeBudget,
  StudyCommitmentMode,
  WeeklyTimeBudget,
} from './timeBudget';
import {
  bookAndPerformGig,
  createInitialMusicCareer,
  MUSIC_BOOKING_TIERS,
  MusicCareerState,
  MusicGenre,
  releaseMusicProject,
  settleMusicPeriodRoyalties,
  tickMusicCareerAgeUp,
} from './musicEconomy';
import type { RefereeCareerState } from './refereeCareer';
import {
  advanceCompanyComplianceStage,
  createInitialEntrepreneurshipState,
  EntrepreneurshipState,
  foundPlayerCompany,
  injectOrDrawCompanyTreasury,
  OWNERSHIP_STRUCTURES,
  OwnershipStructure,
  pitchPrivateInvestor,
  PlayerVentureCompany,
  SA_PRIVATE_INVESTORS,
  startOrAdvanceTenderBid,
  TENDER_14_STAGES,
  TENDER_OPPORTUNITIES,
  VENTURES_50_CATALOG,
  VentureCatalogDef,
} from './entrepreneurshipEngine';
import {
  applyForeignEmbassyVisa,
  applyHomeAffairsService,
  createInitialTravelState,
  HomeAffairsServiceId,
  TravelDocumentState,
  travelToInternationalDestination,
  WORLD_COUNTRIES,
  WorldCountryDef,
} from './internationalTravel';
import {
  createInitialMiniGameStats,
  generateMiniGameChallenge,
  MINI_GAMES_CATALOG,
  MiniGameCategory,
  MiniGameDef,
  PlayerMiniGameStats,
  playInteractiveMiniGame,
} from './miniGamesEngine';
import {
  attemptExecutiveInterference,
  CABINET_PORTFOLIOS_20,
  createInitialCrimeSyndicateState,
  createInitialExpandedPolitics,
  createLedgerEntry,
  CRIME_SYNDICATES_5,
  CrimeSyndicateState,
  ExpandedPoliticsState,
  foundCustomPoliticalParty,
  LedgerCategory,
  LedgerEntry,
  ProtectedInstitution,
  SA_CELEBRITIES_DIRECTORY,
  summarizeLedger,
} from './worldLedgerAndPolitics';
import {
  CharacterMood,
  CharacterPersonalityProfile,
  createInitialOfficeStates,
  getCharacterVoiceLine,
  getMoodEmoji,
  getOfficeGreeting,
  normalizeCharacterMood,
  normalizeNpcKey,
  NpcMoodRecord,
  OfficeKind,
  OfficeNpcState,
  resolveCharacterProfile,
} from './personalityAndOffices';
import {
  buildCareerSituationCharacter,
  CAREER_WORLD_SCENARIOS,
  CareerOfficeMeta,
  CareerWorldId,
  CareerWorldMetrics,
  createDefaultCareerMetrics,
  ensureCareerMetrics,
  getCareerAvatarEmoji,
  getCareerLifestyleSummary,
  getCareerNpcTransformation,
  getCareerOfficeMeta,
  getCareerOfficeNpcState,
  getCareerWorldTransformPopup,
  getDangerLevelLabel,
  PendingCareerTransformPopup,
  performCareerOfficeAction,
  pickCareerScenario,
  resolveCareerScenarioChoice,
  resolveCareerWorldId,
} from './careerWorld';
import {
  advanceToddlerSkills,
  buildTeacherSituationCharacter,
  createInitialToddlerSkills,
  createSchoolProgressForAge,
  evaluateGradeReportCard,
  findGrowingUpScenarioById,
  getClassroomName,
  getHighSchoolOptions,
  getTeacherForGrade,
  HIGH_SCHOOL_OPTIONS,
  HighSchoolOptionId,
  pickGrowingUpScenario,
  SchoolProgressState,
  SchoolReportCard,
  SchoolTeacherProfile,
  STARTING_AGE_OPTIONS,
  StartingAgeOption,
  ToddlerSkills,
} from './growingUpSystem';
import {
  ALL_REAL_LIFE_DRAMA_SCENARIOS,
  buildDramaSituationCharacter,
  DramaCategory,
  DramaScenarioDef,
  findRealLifeDramaById,
  pickRealLifeDramaScenario,
} from './realLifeDramaScenarios';
import {
  ChildLunchChoiceId,
  ChildLunchPromptState,
  createChildLunchPrompt,
  getChildClassLabel,
  getLunchMoneyAmount,
  getTotalAgeMonths,
  shouldShowAllowancePopup,
} from './childLunchSystem';
import {
  ActionCounters,
  createInitialActionCounters,
  getLifePathDef,
  LIFE_PATH_RANK_XP,
  LIFE_PATHS_12,
  LifePathDef,
  LifePathId,
  PATH_MOVIE_EVENTS_5,
  PathMovieEventDef,
} from './lifePathsData';
import {
  checkAndSpawnLifePathOffer,
  completeLifePathDailyTask,
  createInitialLifePathState,
  ensureActionCounters,
  ensureLifePathState,
  getOccupationNpcGreeting,
  incrementActionCounter,
  leaveLifePathViaMentor,
  LifePathDailyTask,
  LifePathState,
  performTrackedWorldAction,
  recordForbiddenRuleBreak,
  resolveLifePathMovieChoice,
  resolveWorldActionScene,
  respondToLifePathOffer,
  startWorldActionScene,
  stepLifePathCycle,
  triggerLifePathMovieEvent,
  WORLD_STREET_ACTIONS,
  WorldStreetActionDef,
  WorldStreetActionId,
} from './lifePathsEngine';
import {
  getStreetHustlerRankInfo,
  PendingStreetSceneState,
} from './streetActionScenes';
import {
  computeSyndicateDemand,
  createInitialCriminalCompanyState,
  CriminalCompanyState,
  ensureCriminalCompanyState,
  getStreetRank,
  getSyndicateProduct,
  getSyndicateTerritory,
  HijackerRankId,
  runSyndicateBusinessCycle,
  SYNDICATE_CREW_ROLES,
  SyndicateCrewRoleId,
  SyndicateProductId,
  SyndicateTerritoryId,
} from './criminalCompany';
import {
  buildLeagueTable,
  createInitialSoccerCareerState,
  ensureSoccerCareerState,
  generateClubPlayer,
  getClubSalaryForRank,
  launchFootballManagerClub,
  resolveInteractiveMatchStep,
  SOCCER_RANK_NAMES,
  SoccerCareerState,
  SoccerFormation,
  SoccerPosition,
  SoccerTacticStyle,
  startInteractiveMatch,
  TransferOffer,
} from './soccerCareerEngine';


const SA_BOSS_NAMES = [
  'Mr. Naidoo',
  'Mrs. Khumalo',
  'Mr. van der Merwe',
  'Ms. Chantelle',
  'Mr. Sithole',
  'Mrs. Patel',
  'Mr. Kruger',
  'Coach Benni',
];

export {
  advanceWorldStateOnce,
  ALL_LIVE_MARKETS,
  ALL_LOCATION_INTERACTIONS,
  buildPersonalNews,
  buyLiveMarketAsset,
  calculateBusinessTax,
  calculatePayeForPeriod,
  calculateVatBreakdown,
  checkBankTierEligibility,
  checkQualificationEligibility,
  CINEMA_MOVIES,
  collectAllDmTargets,
  computeDynamicClassId,
  computeEffectiveRate,
  computeNewsPersonalEffect,
  computeWorldModifiers,
  CREATE_VIDEO_OPTIONS,
  createDefaultSocialAppsState,
  createInitialMarketRuntime,
  createInitialWorldState,
  createJobTrialSession,
  depositToBank,
  DYNAMIC_CLASSES,
  enactPoliticalPolicy,
  ensureSocialAppsState,
  ensureSportsMates,
  EXPANDED_SA_JOBS,
  FICTIONAL_SA_PARTIES,
  FOOTBALL_FIXTURES,
  formatAgeLabel,
  formatCompactCount,
  generateTVBroadcast,
  getBankById,
  getBankTierById,
  getCourseById,
  getDynamicClassMeta,
  getJobCatalogueCounts,
  getLivingPlace,
  getMoveOutCost,
  getLocationById,
  getMarketCounts,
  getPlayerMonthlyEarnings,
  getQualificationById,
  getQualificationCounts,
  getSA180Counts,
  getSocialClassProfile,
  getTotalBankBalances,
  getViolenceTier,
  getWeaponById,
  HOTEL_OPTIONS,
  inferProvinceFromCityName,
  INTERVIEW_QUESTION_POOL,
  isValidWorldState,
  LEGACY_COURSE_TO_QUALS,
  LIVING_PLACES,
  LOCATION_META,
  MARKET_BY_ID,
  MARKET_CATEGORIES,
  migrateWorldStateFromV06ToV07,
  openBankAccount,
  openSocialAccount,
  pickLocationInteraction,
  pickNextNews,
  PLAYER_ROBBERIES,
  POLITICAL_OFFICE_TRACK,
  postToSocialApp,
  PROVINCE_LOCATIONS,
  PSL_FAV_TEAMS,
  QUALIFICATIONS_100,
  RANDOM_WORK_EVENTS,
  relocatePlayerInWorld,
  repayBankLoan,
  runForPoliticalOffice,
  SA_ACHIEVEMENTS,
  SA_BANK_TIERS,
  SA_BANKS,
  SA_CARS_50,
  SA_CLOTHING_LUXURY,
  SA_CLOTHING_NORMAL,
  SA_STREET_CULTURE_ITEMS,
  getAllClothingItems,
  findClothingById,
  getClothingVisualSpec,
  SA_COURSES,
  SA_DRUGS,
  SA_GANGS,
  SA_GARAGES_META,
  SA_GROCERY_STORES,
  SA_HOUSES_50,
  SA_NEWS_STORIES,
  SA_WEAPONS,
  ALL_REAL_LIFE_DRAMA_SCENARIOS,
  findRealLifeDramaById,
  sellLiveMarketAsset,
  sendDirectChat,
  SPEED_RACING_EVENTS,
  stepBankingPeriod,
  stepJobTrialSession,
  STORY_ACTIVITIES,
  takeBankLoan,
  tickLiveMarkets,
  transferBetweenBanks,
  voteInNationalElection,
  withdrawFromBank,
  WORLD_PROVINCE_DEFS,
  ALL_FIRST_NAMES,
  ALL_SA_SURNAMES,
  generateSouthAfricanPersonName,
  SHORT_COURSES_CATALOG,
  getShortCourseById,
  computeWeeklyTimeBudget,
  checkScheduleCompatibility,
  MUSIC_BOOKING_TIERS,
  releaseMusicProject,
  bookAndPerformGig,
  VENTURES_50_CATALOG,
  OWNERSHIP_STRUCTURES,
  SA_PRIVATE_INVESTORS,
  TENDER_14_STAGES,
  TENDER_OPPORTUNITIES,
  WORLD_COUNTRIES,
  MINI_GAMES_CATALOG,
  generateMiniGameChallenge,
  CABINET_PORTFOLIOS_20,
  CRIME_SYNDICATES_5,
  SA_CELEBRITIES_DIRECTORY,
  summarizeLedger,
  createInitialOfficeStates,
  getCharacterVoiceLine,
  getMoodEmoji,
  getOfficeGreeting,
  normalizeCharacterMood,
  normalizeNpcKey,
  resolveCharacterProfile,
  SA_PRISON_SLANG_QUOTES,
  ensurePrisonDetails,
  formatPrisonSentenceLeft,
  CAREER_WORLD_SCENARIOS,
  createDefaultCareerMetrics,
  ensureCareerMetrics,
  getCareerAvatarEmoji,
  getCareerLifestyleSummary,
  getCareerNpcTransformation,
  getCareerOfficeMeta,
  getCareerOfficeNpcState,
  getCareerWorldTransformPopup,
  getDangerLevelLabel,
  performCareerOfficeAction,
  pickCareerScenario,
  resolveCareerScenarioChoice,
  resolveCareerWorldId,
  STARTING_AGE_OPTIONS,
  HIGH_SCHOOL_OPTIONS,
  getHighSchoolOptions,
  createInitialToddlerSkills,
  createSchoolProgressForAge,
  getTeacherForGrade,
  getClassroomName,
};
export type {
  StartingAgeOption,
  ToddlerSkills,
  HighSchoolOptionId,
  SchoolTeacherProfile,
  SchoolReportCard,
  SchoolProgressState,
  CareerOfficeMeta,
  CareerWorldId,
  CareerWorldMetrics,
  PendingCareerTransformPopup,
  CharacterMood,
  CharacterPersonalityProfile,
  NpcMoodRecord,
  OfficeKind,
  OfficeNpcState,
  CulturalTradition,
  ShortCourseCategory,
  ShortCourseDef,
  StudyCommitmentMode,
  WeeklyTimeBudget,
  MusicCareerState,
  MusicGenre,
  OwnershipStructure,
  EntrepreneurshipState,
  PlayerVentureCompany,
  VentureCatalogDef,
  HomeAffairsServiceId,
  TravelDocumentState,
  WorldCountryDef,
  MiniGameCategory,
  MiniGameDef,
  PlayerMiniGameStats,
  ProtectedInstitution,
  ExpandedPoliticsState,
  CrimeSyndicateState,
  LedgerCategory,
  LedgerEntry,
  AcademicDiscipline,
  AchievementDef,
  ActiveCourseState,
  ActivityCategoryId,
  BankAccount,
  BankDef,
  BankId,
  BankLoan,
  BankTierDef,
  BankTierId,
  BankTransaction,
  BillReceipt,
  BossPersonality,
  CinemaMovieDef,
  ClothingItemDef,
  CopEncounterState,
  CourseDef,
  CourtCaseState,
  CourtLawyerTier,
  DmTargetSummary,
  DrugDef,
  DrugId,
  DynamicClassId,
  ExpandedCarDef,
  ExpandedHouseDef,
  FictionalPoliticalParty,
  FightMoveId,
  FightSession,
  FootballMatchFixture,
  GangDef,
  Gender,
  GovernmentState,
  GroceryItemDef,
  GroceryStoreDef,
  HotelOptionDef,
  InterviewBoss,
  JobSectorId,
  JobTrialSession,
  LivingPlaceDef,
  LivingPlaceId,
  LocationInteractionChoice,
  LocationInteractionDef,
  LocationZoneId,
  MarketCategoryId,
  MarketHolding,
  MarketInstrumentDef,
  MarketRuntimeState,
  NewsArticle,
  NewsCategory,
  NewsCategoryId,
  PlayerGangState,
  PlayerRobberyDef,
  PolicyState,
  PoliticalOfficeOption,
  PoliticalOfficeState,
  PrisonState,
  PrisonFacilityName,
  PrisonSecurityLevel,
  PrisonInmate,
  PrisonGangId,
  EscapeMethodId,
  PrisonJobId,
  PrisonJobDef,
  PrisonCatalogItemDef,
  PrisonRelationshipPerson,
  PSLTeamName,
  QualificationDef,
  QualificationTier,
  RandomWorkEventDef,
  SituationCharacter,
  SocialAppPost,
  SocialAppsState,
  SocialClassId,
  SocialPlatformId,
  SpeedRaceDef,
  TaxReceipt,
  TikTokAccountState,
  TikTokComment,
  TikTokDramaPrompt,
  TikTokVideoCategory,
  TikTokVideoItem,
  TrialStageStep,
  TVChannelId,
  TVShowOutcome,
  UnlockedSocialPlatform,
  WeaponDef,
  WeaponId,
  WhatsAppMessage,
  WorldGameplayModifiers,
  WorldNewsArticle,
  WorldProvinceId,
  WorldState,
};
export {
  MOVIE_STORYLINES_50,
  PRISON_COMMISSARY_CATALOG,
  PRISON_JOBS_CATALOG,
  createDefaultPrisonRelationships,
  getMovieStorylineById,
  getMovieScene,
  hasWifeAndTwoKids,
  isMovieStorylineEligible,
  pickEligibleMovieStoryline,
};
export type {
  ActiveMovieStoryState,
  CompletedMovieStory,
  MovieDailyLifeType,
  MovieSceneData,
  MovieStorylineDef,
};

export type SimTab = 'LOG' | 'ASSETS' | 'JOB' | 'ACTIVITIES' | 'RELATIONSHIPS' | 'STATS';
export type MatricTier = 'NONE' | 'FAILED' | 'DIPLOMA' | 'BACHELOR';

export interface SimStats {
  health: number;
  happiness: number;
  smarts: number;
  looks: number;
}

export type RaceBackground = 'Black' | 'Coloured' | 'White' | 'Indian' | 'Asian';

export type PersonPersonality =
  | 'Feminist'
  | 'Normal'
  | 'Smart'
  | 'Foolish'
  | 'Kind'
  | 'Funny'
  | 'Aggressive'
  | 'Shy'
  | 'Popular'
  | 'Religious'
  | 'Street Smart';

export interface PersonHiddenStats {
  smartness: number; // 0-100
  kindness: number; // 0-100
  aggression: number; // 0-100
}

export interface EffectBadge {
  label: string;
  positive: boolean;
}

export interface InlineChoiceData {
  eventKey: string;
  storylineId?: string;
  crushName?: string;
  crushGender?: Gender;
  crushRace?: RaceBackground;
  contactId?: string;
  contactName?: string;
  title?: string;
  emoji?: string;
  storyText?: string;
  character?: SituationCharacter;
  friendCandidate?: {
    name: string;
    gender: Gender;
    race: RaceBackground;
    age: number;
    looks: number;
    smarts: number;
    craziness: number;
  };
  sicknessName?: string;
  choices: {
    id: string;
    label: string;
    deathRisk?: number;
    jailRisk?: number;
  }[];
}

export interface LogItem {
  id: string;
  age: number;
  months: number;
  text: string;
  tone: 'normal' | 'good' | 'bad' | 'milestone';
  isYearHeader?: boolean;
  isStorylineThread?: boolean;
  pendingChoice?: InlineChoiceData;
  effects?: EffectBadge[];
  workplaceTag?: string;
  sectionId?: import('./lifeSections').LifeSectionId;
}

export interface JobDefinition {
  id: string;
  title: string;
  sector?: JobSectorId;
  workplace: string;
  monthlySalary: number; // 0 for random-earnings gigs
  isRandomPay?: boolean;
  salaryRangeLabel?: string;
  hoursPerWeek: number;
  minAge: number;
  maxAge?: number;
  requiredStreetCred?: number;
  requiredMatric: 'NONE' | 'FAILED' | 'DIPLOMA' | 'BACHELOR' | 'SPECIAL';
  requiredCourseId?: string;
  requiredQualIds?: string[];
  requiredSmarts?: number;
  requiredLooks?: number;
  cleanRecordRequired?: boolean;
  progressionRanks?: string[];
  tagline: string;
}

export interface ActiveJob {
  id: string;
  title: string;
  sector?: JobSectorId;
  workplace: string;
  monthlySalary: number;
  isRandomPay?: boolean;
  hoursPerWeek?: number;
  promotions: number;
}

export interface ShopItem {
  id: 'phone' | 'car' | 'house';
  name: string;
  subtitle: string;
  price: number;
  happinessBoost: number;
  looksBoost?: number;
  healthBoost?: number;
}

export type PersonGroup =
  | 'Parents'
  | 'Siblings'
  | 'Extended'
  | 'Friends'
  | 'Rivals'
  | 'Partner'
  | 'Kids';

export interface SocialPerson {
  id: string;
  name: string;
  relation: string;
  group?: PersonGroup;
  status: number;
  health?: number;
  mood?: string;
  alive?: boolean;
  jobTitle?: string;
  gender?: Gender;
  race?: RaceBackground;
  ageOffset?: number;
  personality?: PersonPersonality;
  traitsLabel?: string;
  angryMonthsRemaining?: number;
  speechLine?: string;
  memoryNote?: string;
  bio?: string;
  traits?: PersonHiddenStats;
  appearance?: CharacterAppearance;
  trust?: number;
  affection?: number;
  respect?: number;
  loyalty?: number;
  resentment?: number;
  familiarity?: number;
  sharedMemories?: string[];
  originCountry?: string;
  isInternational?: boolean;
  tradition?: CulturalTradition;
  isMarried?: boolean;
  isEngaged?: boolean;
  isSick?: boolean;
  wantsRevenge?: boolean;
  revengeMeter?: number;
  revengeReason?: string;
  ignoredCount?: number;
  parentName?: string;
  isClassmate?: boolean;
  looks?: number;
  fadedTurnsRemaining?: number;
  lifePathId?: LifePathId;
  storylineId?: string;
  npcStats?: NpcIndividualProfile;
}

export interface EquippedOutfit {
  hatId?: string | null;
  topId?: string | null;
  bottomsId?: string | null;
  shoesId?: string | null;
  accessoryId?: string | null;
  glassesId?: string | null;
}

export type EquippedVisuals = Partial<Record<OutfitSlot, ClothingVisualSpec>>;
export type { ClothingVisualSpec, ClothingVisualStyle, OutfitSlot };

export interface CollegeState {
  type: 'university' | 'college';
  programName: string;
  institution: string;
  clicksDone: number;
  totalClicks: number;
}

export interface RevengeThreat {
  id: string;
  victimName: string;
  avengerId: string;
  avengerName: string;
  relationToVictim: string;
  meter: number; // 0-100
  reason: string;
  chainDepth: number;
}

export interface PendingBabyPrompt {
  id: string;
  partnerId: string;
  partnerName: string;
  gender: Gender;
  race: RaceBackground;
  suggestedFirstName: string;
  surname: string;
}

export interface SocialGiftOption {
  id: string;
  name: string;
  price: number;
  loveChance: number;
  statusBoost: number;
}

export interface SocialSubOption {
  id: string;
  label: string;
}

export type SocialActionId =
  | 'gift'
  | 'hook_up'
  | 'insult'
  | 'party'
  | 'prank'
  | 'recruit'
  | 'rumor'
  | 'compliment';

export interface CarGarageDef {
  id: 'soweto_auto' | 'sandton_luxury' | 'durban_dealers' | 'pretoria_bakkie';
  name: string;
  subtitle: string;
}

export interface CarListingDef {
  id: string;
  garageId: CarGarageDef['id'];
  name: string;
  brand?: string;
  model?: string;
  colour?: string;
  mileageKm?: number;
  year: number;
  condition: number;
  price: number;
  isNew: boolean;
  happinessBoost: number;
  looksBoost: number;
}

export interface OwnedCarItem {
  uid: string;
  id: string;
  name: string;
  brand?: string;
  model?: string;
  colour?: string;
  mileageKm?: number;
  year: number;
  condition: number;
  price: number;
  garageName: string;
}

export interface HouseListingDef {
  id: string;
  name: string;
  location: string;
  provinceId?: WorldProvinceId;
  bedrooms?: number;
  price: number;
  happinessBoost: number;
  healthBoost: number;
}

export interface OwnedHouseItem {
  uid: string;
  id: string;
  name: string;
  location: string;
  provinceId?: WorldProvinceId;
  bedrooms?: number;
  price: number;
}

export interface StockDef {
  id: string;
  ticker: string;
  name: string;
  sector: string;
  basePrice: number;
}

export const SA_STOCKS: StockDef[] = [
  { id: 'sol', ticker: 'SOL', name: 'Sasol Energy', sector: 'Energy', basePrice: 165 },
  { id: 'cpi', ticker: 'CPI', name: 'Capitec Bank', sector: 'Finance', basePrice: 420 },
  { id: 'mtn', ticker: 'MTN', name: 'MTN Group', sector: 'Telecom', basePrice: 95 },
  { id: 'shp', ticker: 'SHP', name: 'Shoprite Holdings', sector: 'Retail', basePrice: 245 },
  { id: 'npn', ticker: 'NPN', name: 'Naspers Tech', sector: 'Tech', basePrice: 380 },
];

export function createDefaultStockPrices(): Record<string, number> {
  return SA_STOCKS.reduce<Record<string, number>>((acc, s) => {
    acc[s.id] = s.basePrice;
    return acc;
  }, {});
}

export type SimActivityId =
  | 'gym'
  | 'library'
  | 'doctor'
  | 'sangoma'
  | 'braai'
  | 'powerball'
  | 'nightlife'
  | 'vacation'
  | 'hustle';

export interface SimActivityDef {
  id: SimActivityId;
  name: string;
  subtitle: string;
  cost: number;
  minAge?: number;
}

export interface SimState {
  id: string;
  name: string;
  gender: Gender;
  city: string;
  age: number;
  months: number;
  money: number;
  stats: SimStats;
  appearance: CharacterAppearance;
  matricTier: MatricTier;
  job: ActiveJob | null;
  workedHardThisYear: boolean;
  workHardCooldown: number;
  partner: string | null;
  contacts?: SocialPerson[];
  ownedAssets: { phone: number; car: number; house: number };
  ownedCars?: OwnedCarItem[];
  ownedHouses?: OwnedHouseItem[];
  ownedShops?: OwnedBusinessItem[];
  primarySchool?: string;
  highSchool?: string;
  logs: LogItem[];
  logOrder?: 'asc';
  alive: boolean;
  deathCause: string | null;
  violenceLevel?: number;
  jailCount?: number;
  smokingAddiction?: number;
  alcoholAddiction?: number;
  drugAddiction?: number;
  weedAddiction?: number;
  hardDrugAddiction?: number;
  addictionProneness?: number;
  anger?: number;
  luck?: number;
  willpower?: number;
  charisma?: number;
  startingTraitIds?: StartingTraitId[];
  usedSubstanceThisTurn?: boolean;
  completedRehabCount?: number;
  rehabMonthsRemaining?: number;
  pendingAddictionEvent?: AddictionStoryEvent | null;
  triggeredAddictionThresholds?: string[];
  familyLife?: FamilyLifeState;
  schoolBonus?: number;
  schoolDroppedOut?: boolean;
  droppedOutAge?: number;
  hasBursary?: boolean;
  reputation?: number;
  socialClass?: SocialClassId;
  birthplace?: string;
  startingHouse?: string;
  generation?: number;
  parentNote?: string;
  familyTree?: FamilyTreeMember[];
  peakHappiness?: number;
  bestGrade?: 'A' | 'B' | 'C' | 'D' | 'F';
  fightsCount?: number;
  hurtCount?: number;
  jobsHeld?: string[];
  partnersCount?: number;
  tiktok?: TikTokAccountState;
  streetCred?: number;
  ownedWeapons?: WeaponId[];
  equippedWeapon?: WeaponId;
  gang?: PlayerGangState | null;
  drugStash?: Partial<Record<DrugId, number>>;
  activeFight?: FightSession | null;
  completedCourses?: string[];
  completedQualifications?: string[];
  activeCourse?: ActiveCourseState | null;
  policeBribeCount?: number;
  hasPoliceFriend?: boolean;
  activeCopEncounter?: CopEncounterState | null;
  prison?: PrisonState | null;
  hasCriminalRecord?: boolean;
  gamblingPlaysCount?: number;
  gamblingAddiction?: number;
  casinoChips?: number;
  casinoChipsClaimed?: boolean;
  tuckInventory?: Partial<Record<import('./tuckShopAndStash').TuckItemId, number>>;
  readyJoints?: number;
  readyJointsWeak?: number;
  rollingSkill?: number;
  airtime?: number;
  hygiene?: number;
  hunger?: number;
  stress?: number;
  consecutiveSmokes?: number;
  pendingHallucination?: import('./tuckShopAndStash').HallucinationEvent | null;
  footballSkill?: number;
  scoutedForPro?: boolean;
  actorFame?: number;
  musicFame?: number;
  birthSocialClass?: SocialClassId;
  dynamicClass?: DynamicClassId;
  livingPlaceId?: LivingPlaceId;
  primaryResidenceHouseUid?: string | null;
  hasActiveRentalLease?: boolean;
  humanity?: HumanityState;
  livingEconomy?: LivingEconomyState;
  legacyPlan?: LegacyWillPlan;
  legacyHistory?: LegacyGenerationRecord[];
  evictionWarnings?: number;
  unemployedAgeUpsOutside?: number;
  jobLossEvictionPending?: boolean;
  needsLivingMoveChoice?: boolean;
  lastBillReceipt?: BillReceipt | null;
  lastClassNotice?: string | null;
  playerRace?: RaceBackground;
  karma?: number;
  workPerformance?: number;
  bossName?: string;
  bossMood?: 'Happy' | 'Strict' | 'Stressed' | 'Angry';
  coworkers?: {
    id?: string;
    name: string;
    role: string;
    race: RaceBackground;
    gender: Gender;
    personality: string;
    relation: number;
    traits?: import('./universalWorkplaceEngine').WorkmateTrait[];
    mood?: import('./universalWorkplaceEngine').WorkplaceMood;
    isRival?: boolean;
    isWorkFriend?: boolean;
    isWorkEnemy?: boolean;
    lastIncidentTurn?: number;
    addedToContacts?: boolean;
  }[];
  workplaceMeta?: import('./universalWorkplaceEngine').WorkplaceMetaState;
  pendingJobCallback?: { jobId: string; bossName: string } | null;
  seenLocations?: string[];
  usedNewsIds?: string[];
  ageUpNewsCounter?: number;
  pendingToastNews?: NewsArticle | null;
  favouriteTeam?: PSLTeamName;
  murderCount?: number;
  wantedStars?: number;
  revengeThreats?: RevengeThreat[];
  activeCourtCase?: CourtCaseState | null;
  pendingBabyPrompt?: PendingBabyPrompt | null;
  jobMonthsWorked?: number;
  jobWarnings?: number;
  workHardCountSincePromo?: number;
  timesFired?: number;
  totalPromotions?: number;
  escapedPrisonCount?: number;
  isFugitive?: boolean;
  fugitiveDanger?: number;
  kidsCount?: number;
  cheatedCaughtCount?: number;
  betrayedCount?: number;
  unlockedAchievements?: string[];
  pendingAchievementToast?: AchievementDef | null;
  pendingAchievementToastQueue?: AchievementDef[];
  achievementsSilentSeedDone?: boolean;
  lastAchievementLogPeriodKey?: string | null;
  qualifiedFields?: string[];
  studyProgressByField?: Record<string, number>;
  studySessionsUsedThisPeriod?: number;
  lastLevelUnlockLoggedAge?: number;
  pendingLevelUnlockToast?: AgeLevelUnlockDef | null;
  pendingQualificationToast?: string | null;
  pendingPopupQueue?: QueuedPopupItem[];
  pendingEyeExam?: PendingEyeExamState | null;
  eyeExamCooldownYears?: number;
  wearsGlasses?: boolean;
  magicLessonsUnlocked?: boolean;
  magicSkill?: number;
  stepParents?: StepParentRecord[];
  stepSiblings?: StepSiblingRecord[];
  stepParentTitle?: string;
  bestFriendIds?: string[];
  heirlooms?: string[];
  lastHeirloomClaimDate?: string | null;
  awardedRibbons?: string[];
  eventCooldowns?: Record<string, number>;
  parentIllnessActive?: string | null;
  parentsDivorced?: boolean;
  parentRemarried?: boolean;
  phoneJobApps?: PhoneJobApplication[];
  phoneJobCooldowns?: Record<string, number>;
  pendingPhoneJobPopup?: PendingPhoneJobPopup | null;
  musicHobby?: MusicHobbyState;
  ministryCareer?: MinistryCareerState;
  lastSoccerTryOutTurnKey?: string;
  lastSoccerScenarioId?: string;
  politicsCampaign?: PoliticsCampaignState | null;
  stockPrices?: Record<string, number>;
  stockPortfolio?: Record<string, number>;
  completedCommunityCollege?: boolean;
  universityDegree?: string | null;
  completedHigherEd?: string[];
  isRoyalty?: boolean;
  collegeState?: CollegeState | null;
  collegeDiploma?: string | null;
  pendingHighSchoolGrad?: boolean;
  pendingCollegeGradModal?: { kind: 'university' | 'college'; program: string; smartsGain: number } | null;
  pendingCollegeLifeMenu?: boolean;
  appliedCourse?: string | null;
  appliedUniversity?: string | null;
  applicationStatus?: Grade12ApplicationStatus;
  grade12Applications?: Grade12ApplicationRecord[];
  grade12AppsPopupShown?: boolean;
  pendingGrade12AppsOpen?: boolean;
  pendingGrade12Acceptance?: boolean;
  pendingPostMatricCatalog?: boolean;
  currentEducation?: string | null;
  enrolledSchool?: string | null;
  enrolledSchoolId?: string | null;
  enrolledMajor?: string | null;
  enrolledYear?: number;
  enrolledTotalYears?: number;
  yearsRemaining?: number;
  enrolledAnnualCost?: number;
  enrolledGrades?: number;
  enrolledStress?: number;
  universityPaymentMethod?: 'self' | 'parents' | 'scholarship' | 'nsfas_loan' | 'bursary';
  studentLoanDebt?: number;
  appliedBursaries?: string[];
  awardedBursary?: {
    id: string;
    name: string;
    shortCode: string;
    annualStipend: number;
    coversTuition: boolean;
    includesLaptop?: boolean;
    fieldLabel: string;
  } | null;
  srcRole?: string | null;
  srcApproval?: number;
  srcTermYears?: number;
  srcCampaignPoints?: number;
  srcBudget?: number;
  myClique?: string | null;
  isStudying?: boolean;
  droppedOutHigherEd?: string[];
  activeSickness?: string | null;
  pendingFreelanceGig?: { id: string; title: string; hourlyRate: number } | null;
  pendingAttackEncounter?: {
    targetName: string;
    targetGender: Gender;
    reason: string;
  } | null;
  pendingOpenGigs?: boolean;
  schoolType?: 'Public' | 'Private';
  schoolTeachers?: {
    id: string;
    name: string;
    role: string;
    emoji: string;
    relation: number;
  }[];
  societyState?: LivingSocietyState;
  farmingState?: FarmingState;
  worldState?: WorldState;
  bankAccounts?: BankAccount[];
  bankTransactions?: BankTransaction[];
  bankLoans?: BankLoan[];
  livePortfolio?: Record<string, MarketHolding>;
  ownedClothing?: string[];
  pantrySupplies?: number;
  socialApps?: SocialAppsState;
  sportsMates?: SocialPerson[];
  politicalOffice?: PoliticalOfficeState | null;
  totalTaxesPaid?: number;
  lastTaxReceipt?: TaxReceipt | null;
  completedShortCourses?: string[];
  studyMode?: StudyCommitmentMode;
  weeklyTimeBudget?: WeeklyTimeBudget;
  musicCareer?: MusicCareerState;
  refereeCareer?: RefereeCareerState;
  entrepreneurship?: EntrepreneurshipState;
  travelState?: TravelDocumentState;
  miniGameStats?: PlayerMiniGameStats;
  financialLedger?: LedgerEntry[];
  dangerState?: DangerState;
  homeActionCooldowns?: {
    periodKey: string;
    used: Partial<Record<'chill' | 'shower' | 'sleep' | 'cook' | 'clean', boolean>>;
  };
  lastHomeEventId?: string;
  communityPeople?: import('./communitySystem').CommunityPerson[];
  lastCommunityEventId?: string;
  ownedPhone?: {
    id: string;
    os: 'ios' | 'android';
    model: string;
    price: number;
    boughtAge: number;
    storage: string;
    color: string;
  } | null;
  ownedPhones?: {
    id: string;
    os: 'ios' | 'android';
    model: string;
    price: number;
    boughtAge: number;
    storage: string;
    color: string;
  }[];
  ownedComputer?: {
    id: string;
    os: 'macos' | 'windows';
    model: string;
    price: number;
    boughtAge: number;
    specs: string;
    color: string;
  } | null;
  ownedComputers?: {
    id: string;
    os: 'macos' | 'windows';
    model: string;
    price: number;
    boughtAge: number;
    specs: string;
    color: string;
  }[];
  payslipHistory?: {
    id: string;
    age: number;
    months: number;
    periodLabel: string;
    employer: string;
    jobTitle: string;
    monthsCovered: number;
    grossPay: number;
    payeTax: number;
    uifEmployee: number;
    uifEmployer: number;
    gepfEmployee: number;
    gepfEmployer: number;
    isPublicSector: boolean;
    netPay: number;
  }[];
  uifTotalEmployee?: number;
  uifTotalEmployer?: number;
  gepfTotalEmployee?: number;
  gepfTotalEmployer?: number;
  gepfMemberNumber?: string | null;
  ytdGrossIncome?: number;
  ytdPayePaid?: number;
  ytdUifPaid?: number;
  ytdGepfPaid?: number;
  lastTaxFilingAge?: number | null;
  hrGrievances?: { id: string; subject: string; status: string; age: number }[];
  leaveDaysRemaining?: number;
  lifetimeEarningsCents?: number;
  totalExpensesCents?: number;
  householdArrearsCents?: number;
  totalMonthsElapsed?: number;
  expandedPolitics?: ExpandedPoliticsState;
  crimeSyndicateState?: CrimeSyndicateState;
  npcMoodStates?: Record<string, NpcMoodRecord>;
  officeStates?: Record<OfficeKind, OfficeNpcState>;
  officeBankDebt?: number;
  officeBankLastDeclineReason?: string | null;
  schoolTroublePending?: boolean;
  careerWorldMetrics?: CareerWorldMetrics | null;
  pendingCareerTransformPopup?: PendingCareerTransformPopup | null;
  exConWatch?: boolean;
  exConUnemployedMonths?: number;
  completedPrisonStorylines?: number[];
  backToCrimeUnlocked?: boolean;
  isGodfather?: boolean;
  toddlerSkills?: ToddlerSkills;
  sicknessMonthsRemaining?: number;
  schoolProgress?: SchoolProgressState | null;
  pendingReportCard?: SchoolReportCard | null;
  pendingHighSchoolSelection?: { grade7Average: number } | null;
  equippedOutfit?: EquippedOutfit;
  crushCooldownMonths?: number | null;
  activeMovieStory?: ActiveMovieStoryState | null;
  completedMovieStories?: CompletedMovieStory[];
  pendingMoviePromptId?: string | null;
  stressLevel?: number;
  pendingChildLunch?: ChildLunchPromptState | null;
  lastAllowanceDecisionAgeMonths?: number | null;
  allowancePreference?: ChildLunchChoiceId | null;
  pendingStreetScene?: PendingStreetSceneState | null;
  criminalCompany?: CriminalCompanyState;
  soccerCareer?: SoccerCareerState;
  actionCounters?: ActionCounters;
  lifePathState?: LifePathState;
  pendingLifePathOffer?: LifePathId | null;
  lifePathChangedBanner?: string | null;
  pendingPathMovieEvent?: PathMovieEventDef['id'] | null;
  activeStorylines?: ActiveStorylinesMap;
  storylineThreads?: ActiveStorylineInstance[];
  completedStorylines?: CompletedStorylineRecord[];
  pendingStorylineTrigger?: PendingStorylineTrigger | null;
  pendingStorylineBeat?: PendingStorylineBeat | null;
  declinedStorylineIds?: Record<string, number>;
  usedPeriodActions?: Record<string, number>;
  pendingUniversalScene?: PendingUniversalScene | null;
  scriptwriterStats?: ScriptwriterCareerState;
  careerHistory?: CareerHistoryEntry[];
  occupationSnapshots?: Record<string, OccupationTemplateSnapshot>;
  livingAtHome?: boolean;
  pendingBusinessDrama?: PendingBusinessDramaEvent | null;
  businessDramaTurnsUntilNext?: number;
  lastBusinessDramaId?: string;
  pendingBusinessWar?: PendingBusinessWarEvent | null;
  businessWarTurnsUntilNext?: number;
  supplierDiscountTurns?: number;
  tradingSkill?: number;
  brokerTrainingDone?: string[];
  brokerLicenseRevoked?: boolean;
  brokerLicenseRevokedAgeMonths?: number;
  clientFundsManaged?: number;
  heat?: number;
  fakeBooksEnabled?: boolean;
  fakeBooksSkimmedTotal?: number;
  pendingBrokerEvent?: PendingBrokerEvent | null;
  pendingAuditEvent?: PendingAuditEvent | null;
  seenEvents: string[];
  lastEventId?: string;
}

export interface FamilyTreeMember {
  generation: number;
  id: string;
  name: string;
  gender: Gender;
  socialClass: SocialClassId;
  birthplace: string;
  ageDied: number;
  monthsDied: number;
  deathCause: string | null;
  finalMoney: number;
  parentNote?: string;
  alive: boolean;
}

export const PRETORIA_FIRST_NAMES_F = [
  'Lerato', 'Amahle', 'Zanele', 'Naledi', 'Annelize', 'Karabo', 'Thandi', 'Mieke', 'Palesa', 'Kirsten',
];
export const PRETORIA_FIRST_NAMES_M = [
  'Thabo', 'Kabelo', 'Sipho', 'Riaan', 'Tshepo', 'Bongani', 'Dewald', 'Katlego', 'Sello', 'Liam',
];
export const PRETORIA_SURNAMES = [
  'Mokoena', 'Ndlovu', 'Botha', 'Khumalo', 'Modise', 'van der Merwe', 'Mahlangu', 'Nkosi', 'Pretorius', 'Dlamini',
];

export const SA_PRIMARY_SCHOOLS = [
  'Laerskool Lynnwood',
  'Hatfield Primary School',
  'Brooklyn Primary School',
  'Laerskool Menlopark',
  'Waterkloof Primary School',
  'Mamelodi East Primary School',
  'Sunnyside Primary School',
  'Pretoria East Primary School',
];

export const SA_HIGH_SCHOOLS_COED = [
  'Hoërskool Menlopark',
  'Willowridge High School',
  'Garsfontein High School',
  'Clapham High School',
  'Sutherland High School',
  'Hoërskool Waterkloof',
  'Mamelodi Secondary School',
];

function pickHighSchool(gender: Gender): string {
  const genderSpecific = gender === 'Male' ? 'Pretoria Boys High School' : 'Pretoria High School for Girls';
  return pick([...SA_HIGH_SCHOOLS_COED, genderSpecific]);
}

export function getSouthAfricanGradeLabel(
  age: number,
  schoolProgress?: SchoolProgressState | null
): string | null {
  if (schoolProgress && schoolProgress.currentGrade <= 12) {
    const g = schoolProgress.currentGrade;
    const repTag = schoolProgress.repeatsInCurrentGrade > 0 ? ' (Repeating)' : '';
    if (g === 0) return 'Grade R';
    if (g === 1) return `Grade 1 - Primary School${repTag}`;
    if (g >= 2 && g <= 6) return `Grade ${g}${repTag}`;
    if (g === 7) return `Grade 7 - Last year of Primary School${repTag}`;
    if (g === 8) return `Grade 8 - High School${repTag}`;
    if (g >= 9 && g <= 11) return `Grade ${g}${repTag}`;
    if (g === 12) return `Grade 12 - Matric${repTag}`;
  }
  if (age === 5) return 'Grade R';
  if (age === 6) return 'Grade 1 - Primary School';
  if (age >= 7 && age <= 11) return `Grade ${age - 5}`;
  if (age === 12) return 'Grade 7 - Last year of Primary School';
  if (age === 13) return 'Grade 8 - Start High School';
  if (age >= 14 && age <= 16) return `Grade ${age - 5}`;
  if (age === 17) return 'Grade 12 - Matric';
  return null;
}

export const SA_JOBS: JobDefinition[] = EXPANDED_SA_JOBS;

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'phone',
    name: 'Buy Phone',
    subtitle: 'Smartphone · Stay online during Stage 6',
    price: 4500,
    happinessBoost: 10,
    looksBoost: 2,
  },
  {
    id: 'car',
    name: 'Buy Car',
    subtitle: 'VW Polo Vivo · Skip the morning taxi queue',
    price: 95000,
    happinessBoost: 18,
    looksBoost: 7,
  },
  {
    id: 'house',
    name: 'Buy House',
    subtitle: 'Pretoria Townhouse · Solar inverter included',
    price: 850000,
    happinessBoost: 28,
    healthBoost: 6,
  },
];

export const SA_GARAGES: CarGarageDef[] = SA_GARAGES_META;

export const SA_CARS: CarListingDef[] = SA_CARS_50;

export const SA_HOUSES: HouseListingDef[] = SA_HOUSES_50;

export const EVENT_TITLE_MAP: Record<string, string> = {
  family_move_job: 'Family Moving',
  grow_up_question: 'Future Dream',
  bully_steals_lunch: 'Lunch Bully',
  mom_wash_dishes: 'Dish Duty',
  found_r50_ground: 'Found R50',
  spelling_bee: 'Assembly Spelling Bee',
  barefoot_athletics: 'Sports Day Sprint',
  loose_tooth: 'Loose Front Tooth',
  tuckshop_queue_jumper: 'Tuckshop Queue',
  mango_tree_raid: "Neighbour's Mangoes",
  chappies_dare: 'Chappies Trivia Bet',
  stray_puppy: 'Stray Puppy',
  science_volcano: 'Science Fair Volcano',
  rainy_puddles: 'Rainy Puddle',
  chalkboard_drawing: 'Chalkboard Fun',
  jumping_castle_party: 'Jumping Castle Party',
  cartoon_loadshedding: 'Load Shedding',
  class_monitor_power: 'Class Monitor',
  grandma_bonus: "Gogo's Visit",
  hs_cigarette_offer: 'Peer Pressure',
  hs_crush_homework: 'Crush Texts You',
  hs_uniform_inspection: 'Uniform Inspection',
  hs_tiktok_quad: 'Quad Dance Battle',
  hs_derby_day: 'Derby Day',
  hs_surprise_quiz: 'Surprise Pop Quiz',
  hs_taxi_front_seat: 'Front Seat of Taxi',
  hs_phone_confiscated: 'Phone in Class',
  hs_group_slackers: 'Group Project',
  hs_valentine_rose: 'Mystery Red Rose',
  hs_hatfield_party: 'Hatfield Party',
  hs_kota_tab: 'Fresh Kotas',
  hs_loadshedding_study: 'Stage 6 Study',
  hs_glowup_hair: 'Fresh Haircut',
  hs_career_day: 'Career Day',
  hs_life_orientation: 'Life Orientation',
  hs_weekend_hustle: 'Saturday Hustle',
  hs_bunk_pavilion: 'Bunking Biology',
  adult_stage6_dinner: 'Stage 6 Dinner',
  adult_pothole_trap: 'Giant Pothole',
  adult_family_loan: 'Cousin Needs Cash',
  adult_scam_sms: 'Suspicious SMS',
  adult_boss_saturday: 'Saturday Work',
  adult_fridge_lunch_thief: 'Work Fridge Thief',
  adult_roadblock: 'Metro Roadblock',
  adult_hadeda_choir: '5 AM Hadedas',
  adult_springbok_test: 'Springbok Braai',
  adult_crypto_braai: 'Braai Crypto Pitch',
  adult_menlyn_blackfriday: 'Menlyn Sale',
  adult_petrol_wednesday: 'Petrol Price Hike',
  adult_powerball_ticket: 'PowerBall Ticket',
  adult_gym_salesman: 'Gym Salesman',
  adult_sneaker_vendor: 'Street Sneakers',
  adult_landlord_rent: 'Rent Hike',
  adult_kota_vs_salad: 'Lunch Craving',
  adult_taxi_rank_argument: 'Taxi Rank Queue',
  adult_harties_trip: 'Harties Getaway',
  sa_grade_r_fingerpaint: 'Grade R Painting',
  sa_grade7_prefect: 'Prefect Elections',
  sa_grade9_subjects: 'Subject Choices',
  sa_matric_dance: 'Matric Dance',
  matric_exams_17: 'Matric Exams',
  meet_someone: 'Someone New',
  primary_6: 'Grade 1 Begins',
  primary_12: 'Grade 7 Begins',
  person_insult_fight: 'Ready to Fight!',
  person_feminist_callout: 'Called Out!',
  person_smart_help: 'Study Offer',
  person_smart_study_group: 'Study Group Invite',
  person_smart_cheating: 'Exposed Cheating!',
  person_foolish_dare: 'Wild Dare',
  person_foolish_trouble: 'Blamed in Class',
  person_streetsmart_hustle: 'Weekend Hustle Tip',
  person_kind_vetkoek: 'Warm Vetkoek',
  person_aggressive_clash: 'Tuckshop Standoff',
  person_religious_choir: 'Sunday Invite',
  person_shy_secret: 'Quiet Moment',
  person_popular_invite: 'VIP Party Invite',
  person_funny_roast: 'Comedy Session',
};

export function getSituationPresentation(entry: LogItem): {
  emoji: string;
  title: string;
  storyText: string;
} {
  const pending = entry.pendingChoice;
  const eventKey = pending?.eventKey ?? '';

  const rawWithoutAge = entry.text.replace(/^Age [^:]+:\s*/, '').trim();
  const emojiMatch = rawWithoutAge.match(/([\p{Extended_Pictographic}\uFE0F\u200D]+)\s*$/u);
  const emoji = pending?.emoji ?? emojiMatch?.[1] ?? '✨';
  const storyText =
    pending?.storyText ??
    (emojiMatch ? rawWithoutAge.slice(0, emojiMatch.index).trim() : rawWithoutAge);

  const growMatch = findGrowingUpScenarioById(eventKey);
  const dramaMatch = !growMatch ? findRealLifeDramaById(eventKey) : undefined;
  let title = pending?.title ?? growMatch?.title ?? dramaMatch?.title ?? EVENT_TITLE_MAP[eventKey];
  if (!title && eventKey.startsWith('highschool_')) {
    const ageNum = Number(eventKey.replace('highschool_', ''));
    const grade = Number.isFinite(ageNum) ? ageNum - 5 : 8;
    title = grade === 12 ? 'Grade 12 — Matric' : grade === 8 ? 'High School Begins' : `Grade ${grade} Begins`;
  }
  if (!title) {
    title = 'Life Choice';
  }

  return { emoji: pending?.emoji ?? growMatch?.emoji ?? dramaMatch?.emoji ?? emoji, title, storyText };
}

export const SA_GIFTS: SocialGiftOption[] = [
  { id: 'kota', name: 'Kota', price: 35, loveChance: 0.85, statusBoost: 10 },
  { id: 'vetkoek_mince', name: 'Vetkoek + Mince', price: 40, loveChance: 0.85, statusBoost: 11 },
  { id: 'amapiano_airtime', name: 'Amapiano CD / Airtime R50', price: 50, loveChance: 0.82, statusBoost: 12 },
  { id: 'kfc_streetwise', name: 'KFC Streetwise 2', price: 89, loveChance: 0.9, statusBoost: 14 },
  { id: 'study_book', name: 'Study Book', price: 120, loveChance: 0.88, statusBoost: 15 },
  { id: 'soccer_ball', name: 'New Soccer Ball', price: 250, loveChance: 0.84, statusBoost: 16 },
  { id: 'all_stars', name: 'Sneakers (All Star)', price: 800, loveChance: 0.88, statusBoost: 20 },
  { id: 'gold_chain', name: 'Gold Chain', price: 2500, loveChance: 0.9, statusBoost: 24 },
  { id: 'leather_sofa', name: 'Leather Sofa', price: 4500, loveChance: 0.88, statusBoost: 26 },
  { id: 'iphone', name: 'iPhone', price: 15000, loveChance: 0.96, statusBoost: 32 },
  { id: 'toyota_tazz', name: 'Toyota Tazz', price: 20000, loveChance: 0.98, statusBoost: 38 },
];

export const SOCIAL_ACTION_OPTIONS: Record<Exclude<SocialActionId, 'gift'>, SocialSubOption[]> = {
  hook_up: [
    { id: 'bold_move', label: 'Make a bold romantic move' },
    { id: 'flirt_text', label: 'Send a late-night flirty invite' },
    { id: 'slow_dance', label: 'Ask for a slow dance after groove' },
  ],
  insult: [
    { id: 'takkies', label: 'Roast their takkies in public' },
    { id: 'hairline', label: 'Crack a joke about their hairline' },
    { id: 'braai', label: 'Say their braai meat is always dry' },
    { id: 'fake', label: 'Call them out as fake' },
  ],
  party: [
    { id: 'amapiano', label: 'Hit an Amapiano club in Hatfield' },
    { id: 'braai_groove', label: 'Throw a Pretoria backyard groove' },
    { id: 'rooftop', label: 'Rooftop drinks in Menlyn' },
  ],
  prank: [
    { id: 'hide_phone', label: 'Hide their phone under a cushion' },
    { id: 'salt_oros', label: 'Swap sugar with salt in their Oros' },
    { id: 'fake_spider', label: 'Put a plastic spider on their chair' },
  ],
  recruit: [
    { id: 'side_hustle', label: 'Invite to your weekend hustle' },
    { id: 'inner_crew', label: 'Recruit into your inner Pretoria crew' },
    { id: 'alliance', label: 'Form a loyal squad alliance' },
  ],
  rumor: [
    { id: 'maths_fail', label: 'Whisper they failed their tests' },
    { id: 'dumped', label: 'Spread gossip that they got dumped' },
    { id: 'tuckshop', label: 'Say they owe money at the kota stand' },
  ],
  compliment: [
    { id: 'style', label: 'Compliment their drip & style' },
    { id: 'smile', label: 'Say they have an amazing smile' },
    { id: 'hustle', label: 'Hype up their work ethic' },
  ],
};

export const SA_ACTIVITIES: SimActivityDef[] = [
  { id: 'gym', name: 'Virgin Active Gym', subtitle: 'Train weights & cardio (+Health, +Looks)', cost: 250, minAge: 14 },
  { id: 'library', name: 'Pretoria Public Library', subtitle: 'Study & read books (+Smarts)', cost: 0, minAge: 6 },
  { id: 'doctor', name: 'Doctor / Clinic Checkup', subtitle: 'Full health check & meds (+Health)', cost: 350 },
  { id: 'sangoma', name: 'Visit a Sangoma', subtitle: 'Traditional herbs & blessing (+Health, +Happiness)', cost: 400, minAge: 12 },
  { id: 'braai', name: 'Host Sunday Braai', subtitle: 'Chops, pap & friends (+Happiness)', cost: 300, minAge: 14 },
  { id: 'powerball', name: 'Buy PowerBall Ticket', subtitle: 'Try your luck for a jackpot', cost: 20, minAge: 18 },
  { id: 'nightlife', name: 'Hatfield Nightlife', subtitle: 'Amapiano clubbing (+Happiness)', cost: 250, minAge: 18 },
  { id: 'vacation', name: 'Cape Town Weekend Trip', subtitle: 'Table Mountain & Camps Bay (+Happiness, +Looks)', cost: 3500, minAge: 16 },
  { id: 'hustle', name: 'Weekend Side Hustle', subtitle: 'Flip snacks or wash cars (+Rand)', cost: 0, minAge: 12 },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function clampStat(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function formatRand(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toLocaleString('en-ZA');
  return amount < 0 ? `-R${formatted}` : `R${formatted}`;
}

export function canDatePerson(playerGender: Gender, targetGender?: Gender | null): boolean {
  if (!targetGender) return false;
  return playerGender !== targetGender;
}

export function getAvailableDateContacts(state: SimState): SocialPerson[] {
  return ensureContacts(state).filter(
    (c) =>
      c.alive !== false &&
      !isCloseFamilyRelation(c) &&
      getContactAge(c, state.age) >= 18 &&
      canDatePerson(state.gender, c.gender)
  );
}

export function isJobEligible(state: SimState, job: JobDefinition): boolean {
  if (state.prison?.inPrison) return false;
  if (state.age < job.minAge) return false;
  if (job.maxAge && state.age > job.maxAge) return false;

  const heldCourses = new Set(state.completedCourses ?? []);
  const heldQuals = new Set(state.completedQualifications ?? []);
  for (const cId of heldCourses) {
    const mapped = LEGACY_COURSE_TO_QUALS[cId];
    if (mapped) mapped.forEach((qid) => heldQuals.add(qid));
  }
  for (const qId of state.completedQualifications ?? []) {
    const qDef = getQualificationById(qId);
    if (qDef?.grantsLegacyCourseId) heldCourses.add(qDef.grantsLegacyCourseId);
  }

  if (job.requiredQualIds && job.requiredQualIds.length > 0) {
    if (!job.requiredQualIds.some((qid) => heldQuals.has(qid))) {
      return false;
    }
  } else if (job.requiredCourseId && !heldCourses.has(job.requiredCourseId)) {
    return false;
  }

  if (job.requiredSmarts && state.stats.smarts < job.requiredSmarts) return false;
  if (job.requiredLooks && state.stats.looks < job.requiredLooks) return false;
  if (job.requiredStreetCred && (state.streetCred ?? 10) < job.requiredStreetCred) return false;
  if (job.requiredMatric === 'NONE') return true;
  if (job.requiredMatric === 'SPECIAL') {
    if (job.sector === 'Sport' && state.scoutedForPro) return true;
    return state.stats.looks >= 70 || state.stats.smarts >= 70;
  }
  const rank: Record<MatricTier, number> = { NONE: 0, FAILED: 1, DIPLOMA: 2, BACHELOR: 3 };
  return rank[state.matricTier] >= rank[job.requiredMatric];
}

export function hasPendingChoice(state: SimState): boolean {
  return (
    Boolean(state.pendingChildLunch) ||
    Boolean(state.pendingStreetScene) ||
    Boolean(state.pendingUniversalScene) ||
    Boolean(state.soccerCareer?.pendingMatch) ||
    Boolean(state.pendingLifePathOffer) ||
    Boolean(state.pendingPathMovieEvent) ||
    state.logs.some((item) => Boolean(item.pendingChoice))
  );
}

const SA_RACE_LIST: RaceBackground[] = ['Black', 'Coloured', 'White', 'Indian', 'Asian'];

const SA_NAME_POOLS: Record<
  RaceBackground,
  { Female: string[]; Male: string[]; surnames: string[] }
> = {
  Black: {
    Female: ['Thandi', 'Naledi', 'Lerato', 'Zanele', 'Amahle', 'Palesa', 'Karabo', 'Buhle'],
    Male: ['Thato', 'Sipho', 'Kabelo', 'Tshepo', 'Bongani', 'Katlego', 'Sello', 'Thabo'],
    surnames: ['Mokoena', 'Ndlovu', 'Khumalo', 'Mahlangu', 'Nkosi', 'Dlamini', 'Modise', 'Mohlala'],
  },
  Coloured: {
    Female: ['Kayla', 'Chantelle', 'Amber', 'Tayla', 'Monique', 'Jade'],
    Male: ['Chad', 'Cheslin', 'Keegan', 'Brandon', 'Ashwin', 'Devon'],
    surnames: ['Adams', 'Hendricks', 'Petersen', 'Jacobs', 'Williams', 'Davids', 'Abrahams'],
  },
  White: {
    Female: ['Annelize', 'Mieke', 'Kirsten', 'Chane', 'Liezl', 'Megan'],
    Male: ['Pieter', 'Johan', 'Riaan', 'Dewald', 'Liam', 'Hendrik'],
    surnames: ['Botha', 'van der Merwe', 'Pretorius', 'Kruger', 'Venter', 'Steyn', 'Fourie'],
  },
  Indian: {
    Female: ['Ayesha', 'Priya', 'Kavita', 'Zainab', 'Nadia', 'Shreya'],
    Male: ['Rohan', 'Imran', 'Vikram', 'Yusuf', 'Dev', 'Aadil'],
    surnames: ['Patel', 'Naidoo', 'Pillay', 'Govender', 'Maharaj', 'Khan', 'Moodley'],
  },
  Asian: {
    Female: ['Mei', 'Lin', 'Sora', 'Chloe', 'Min-Ji', 'Hannah'],
    Male: ['Kenji', 'Wei', 'Joon', 'Ryan', 'Toma', 'Daniel'],
    surnames: ['Chen', 'Wong', 'Tan', 'Kim', 'Lin', 'Zhang', 'Ho'],
  },
};

const ALL_PERSONALITIES: PersonPersonality[] = [
  'Feminist',
  'Normal',
  'Smart',
  'Foolish',
  'Kind',
  'Funny',
  'Aggressive',
  'Shy',
  'Popular',
  'Religious',
  'Street Smart',
];

export function getContactAge(person: SocialPerson, playerAge: number): number {
  return Math.max(1, playerAge + (person.ageOffset ?? 0));
}

function makeAppearanceForRace(
  race: RaceBackground,
  gender: Gender,
  seed: number = randInt(0, 20)
): CharacterAppearance {
  const palette: Record<
    RaceBackground,
    {
      skins: string[];
      hairs: string[];
      stylesF: CharacterAppearance['hairStyle'][];
      stylesM: CharacterAppearance['hairStyle'][];
    }
  > = {
    Black: {
      skins: ['#5C3824', '#6D422B', '#7B4B2E', '#8D5838'],
      hairs: ['#1C1917', '#292524'],
      stylesF: ['braids', 'afro', 'bob'],
      stylesM: ['short', 'fade', 'afro'],
    },
    Coloured: {
      skins: ['#9C6644', '#B57C52', '#C68B59', '#D29B6B'],
      hairs: ['#1C1917', '#292524', '#442C1D'],
      stylesF: ['long', 'bob', 'afro'],
      stylesM: ['short', 'fade', 'afro'],
    },
    White: {
      skins: ['#F1C27D', '#F5D0A9', '#E8B88A'],
      hairs: ['#292524', '#442C1D', '#784F2A', '#A4713B'],
      stylesF: ['long', 'bob'],
      stylesM: ['short', 'fade'],
    },
    Indian: {
      skins: ['#8D5838', '#9C6644', '#B57C52', '#C68B59'],
      hairs: ['#1C1917', '#292524'],
      stylesF: ['long', 'bob'],
      stylesM: ['short', 'fade'],
    },
    Asian: {
      skins: ['#E0AC69', '#ECC28E', '#F1C27D'],
      hairs: ['#1C1917', '#292524'],
      stylesF: ['long', 'bob'],
      stylesM: ['short', 'fade'],
    },
  };
  const p = palette[race];
  return {
    skinTone: p.skins[seed % p.skins.length],
    hairColor: p.hairs[seed % p.hairs.length],
    hairStyle: gender === 'Female' ? p.stylesF[seed % p.stylesF.length] : p.stylesM[seed % p.stylesM.length],
    hasGlasses: seed % 4 === 2,
  };
}

function buildPersonalityTraits(
  personality: PersonPersonality,
  gender: Gender,
  firstName: string
): { traits: PersonHiddenStats; bio: string } {
  const subj = gender === 'Female' ? 'She' : 'He';
  const obj = gender === 'Female' ? 'her' : 'him';
  const poss = gender === 'Female' ? 'her' : 'his';

  switch (personality) {
    case 'Feminist':
      return {
        traits: { smartness: randInt(72, 94), kindness: randInt(58, 84), aggression: randInt(48, 76) },
        bio: `${firstName} is a Feminist. ${subj} doesn't take nonsense from anyone.`,
      };
    case 'Smart':
      return {
        traits: { smartness: randInt(84, 98), kindness: randInt(55, 82), aggression: randInt(10, 32) },
        bio: `${firstName} is Smart. ${subj}'s top of the class and always ready with notes.`,
      };
    case 'Foolish':
      return {
        traits: { smartness: randInt(16, 40), kindness: randInt(35, 65), aggression: randInt(64, 90) },
        bio: `${firstName} is Foolish. ${subj}'s always looking for trouble.`,
      };
    case 'Aggressive':
      return {
        traits: { smartness: randInt(30, 58), kindness: randInt(15, 38), aggression: randInt(80, 98) },
        bio: `${firstName} is Aggressive. ${subj} has a short temper and backs down to nobody.`,
      };
    case 'Kind':
      return {
        traits: { smartness: randInt(54, 80), kindness: randInt(84, 99), aggression: randInt(5, 20) },
        bio: `${firstName} is Kind. ${subj} always looks out for everyone around ${obj}.`,
      };
    case 'Shy':
      return {
        traits: { smartness: randInt(60, 86), kindness: randInt(70, 92), aggression: randInt(5, 18) },
        bio: `${firstName} is Shy. ${subj}'s quiet, gentle, and hates loud scenes.`,
      };
    case 'Funny':
      return {
        traits: { smartness: randInt(48, 74), kindness: randInt(65, 88), aggression: randInt(15, 42) },
        bio: `${firstName} is Funny. ${subj} turns every boring day into pure comedy.`,
      };
    case 'Popular':
      return {
        traits: { smartness: randInt(50, 78), kindness: randInt(48, 78), aggression: randInt(28, 56) },
        bio: `${firstName} is Popular. Everybody in Pretoria knows ${poss} name.`,
      };
    case 'Religious':
      return {
        traits: { smartness: randInt(56, 82), kindness: randInt(78, 96), aggression: randInt(8, 26) },
        bio: `${firstName} is Religious. ${subj}'s grounded in faith, prayer, and respect.`,
      };
    case 'Street Smart':
      return {
        traits: { smartness: randInt(74, 92), kindness: randInt(44, 74), aggression: randInt(46, 74) },
        bio: `${firstName} is Street Smart. ${subj} spots every hustle and scam a mile away.`,
      };
    case 'Normal':
    default:
      return {
        traits: { smartness: randInt(50, 76), kindness: randInt(60, 84), aggression: randInt(15, 40) },
        bio: `${firstName} is Normal. ${subj}'s easy-going, chill, and loyal.`,
      };
  }
}

function inferRaceFromName(name: string): RaceBackground {
  if (/^(Ayesha|Priya|Kavita|Zainab|Nadia|Shreya|Rohan|Imran|Vikram|Yusuf|Dev|Aadil)/i.test(name)) {
    return 'Indian';
  }
  if (/^(Mei|Lin|Sora|Chloe|Min-Ji|Hannah|Kenji|Wei|Joon|Ryan|Toma|Daniel)/i.test(name)) {
    return 'Asian';
  }
  if (/^(Kayla|Chantelle|Amber|Tayla|Monique|Jade|Chad|Cheslin|Keegan|Brandon|Ashwin|Devon)/i.test(name)) {
    return 'Coloured';
  }
  if (/^(Annelize|Mieke|Kirsten|Chane|Liezl|Megan|Pieter|Johan|Riaan|Dewald|Liam|Hendrik)/i.test(name) || /(Botha|Kruger|Pretorius|van der Merwe|Steyn|Fourie)$/i.test(name)) {
    return 'White';
  }
  return 'Black';
}

export type SkinToneBucket = 'light' | 'brown' | 'dark';

export function getSkinToneBucket(skinTone?: string, race?: RaceBackground): SkinToneBucket {
  if (skinTone) {
    const t = skinTone.toUpperCase();
    if (t === '#F1C27D' || t === '#E0AC69' || t === '#F5D0A9') return 'light';
    if (t === '#C68B59' || t === '#9C6644' || t === '#B57D4C') return 'brown';
    if (t === '#7B4B2E' || t === '#5C3824' || t === '#4A2B18') return 'dark';
  }
  if (race === 'White') return 'light';
  if (race === 'Coloured' || race === 'Indian' || race === 'Asian') return 'brown';
  return 'dark';
}

export function getPersonEmoji(
  race?: RaceBackground,
  gender?: Gender,
  skinTone?: string
): string {
  const bucket = getSkinToneBucket(skinTone, race);
  const isFemale = gender === 'Female';
  if (bucket === 'light') return isFemale ? '👩🏻' : '🧑🏻';
  if (bucket === 'brown') return isFemale ? '👩🏽' : '🧑🏽';
  return isFemale ? '👩🏿' : '🧑🏿';
}

export function getBossMoodEmoji(mood?: SimState['bossMood']): string {
  if (mood === 'Happy') return '😊';
  if (mood === 'Angry') return '😡';
  if (mood === 'Stressed') return '😤';
  return '😐';
}

export function setPlayerLook(
  prev: SimState,
  tone: SkinToneBucket,
  race: RaceBackground
): SimState {
  const next: SimState = structuredClone(prev);
  next.playerRace = race;
  next.appearance = {
    ...(next.appearance ?? {
      skinTone: '#7B4B2E',
      hairColor: '#1C1917',
      hairStyle: next.gender === 'Female' ? 'braids' : 'fade',
      hasGlasses: false,
    }),
    skinTone: tone === 'light' ? '#F1C27D' : tone === 'brown' ? '#C68B59' : '#5C3824',
  };
  return next;
}

export function setStartingAge(prev: SimState, age: number, months: number): SimState {
  const next: SimState = structuredClone(prev);
  const safeAge = Math.max(0, Math.min(4, Math.floor(age)));
  const safeMonths = Math.max(0, Math.min(11, Math.floor(months)));
  next.age = safeAge;
  next.months = safeMonths;
  next.toddlerSkills = createInitialToddlerSkills(safeAge, safeMonths);
  next.schoolProgress = null;
  next.pendingReportCard = null;
  next.pendingHighSchoolSelection = null;
  next.weeklyTimeBudget = computeWeeklyTimeBudget({
    age: safeAge,
    jobHoursPerWeek: 0,
    studyMode: 'none',
    prison: false,
  });

  if (safeAge < 14 && !next.isRoyalty) {
    next.money = 0;
  }
  const cls = getSocialClassProfile(next.socialClass);
  const agePrefix = formatAgeLabel(safeAge, safeMonths);
  if (next.logs.length > 0) {
    next.logs[0] = {
      ...next.logs[0],
      age: safeAge,
      months: safeMonths,
      text: `${agePrefix}: ${next.parentNote ? `${next.parentNote}!` : `${cls.birthHeadline}!`} House: ${
        next.startingHouse ?? cls.houseName
      } (${safeAge < 14 ? `${getChildClassLabel(next.socialClass ?? 'MIDDLE')} Family` : formatRand(next.money)}) ${cls.emoji}`,
    };
  }
  return next;
}

export function practiceToddlerSkill(
  prev: SimState,
  skill: 'crawling' | 'walking' | 'talking'
): { state: SimState; msg: string } {
  if (prev.age >= 5) {
    return { state: prev, msg: 'You are already past the toddler stage!' };
  }
  const next: SimState = structuredClone(prev);
  const baseSkills = next.toddlerSkills ?? createInitialToddlerSkills(next.age, next.months);
  const delta = skill === 'crawling' ? { crawling: 18 } : skill === 'walking' ? { walking: 16 } : { talking: 16 };
  const res = advanceToddlerSkills(baseSkills, delta);
  next.toddlerSkills = res.skills;
  next.stats.smarts = clampStat(next.stats.smarts + (skill === 'talking' ? 3 : 2));
  next.stats.health = clampStat(next.stats.health + (skill === 'talking' ? 1 : 2));
  next.stats.happiness = clampStat(next.stats.happiness + 3);

  const skillLabel = skill === 'crawling' ? 'Crawling' : skill === 'walking' ? 'Walking' : 'Talking';
  const unlockNote = res.newlyUnlocked.length > 0 ? ` 🎉 ${res.newlyUnlocked.join(' ')}` : '';
  const msg = `You practiced ${skillLabel} (${res.skills[skill]}%)! (+${skill === 'talking' ? 3 : 2} Smarts, +3 Happiness)${unlockNote}`;
  next.logs.push({
    id: `log_tot_skill_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: ${msg}`,
    tone: res.newlyUnlocked.length > 0 ? 'milestone' : 'good',
  });
  return { state: next, msg };
}

export function dismissReportCard(prev: SimState): SimState {
  if (!prev.pendingReportCard) return prev;
  const next: SimState = structuredClone(prev);
  next.pendingReportCard = null;
  return next;
}

export function selectHighSchoolOption(
  prev: SimState,
  hsId: HighSchoolOptionId
): { state: SimState; ok: boolean; msg: string } {
  const opt = HIGH_SCHOOL_OPTIONS.find((h) => h.id === hsId);
  if (!opt) {
    return { state: prev, ok: false, msg: 'Invalid High School selected.' };
  }
  const grade7Avg = prev.pendingHighSchoolSelection?.grade7Average ?? getSchoolGradesInfo(prev).score;
  if (grade7Avg < opt.minAverage) {
    return {
      state: prev,
      ok: false,
      msg: `${opt.nameForGender(prev.gender)} requires ${opt.minAverage}%+ Grade 7 Average (you achieved ${grade7Avg}%).`,
    };
  }
  if (opt.feeZar > 0 && prev.money < opt.feeZar) {
    return {
      state: prev,
      ok: false,
      msg: `${opt.nameForGender(prev.gender)} requires ${formatRand(opt.feeZar)} school fees upfront!`,
    };
  }

  const next: SimState = structuredClone(prev);
  const schoolName = opt.nameForGender(next.gender);
  if (opt.feeZar > 0) {
    next.money -= opt.feeZar;
  }
  next.highSchool = schoolName;
  next.schoolType = opt.schoolType;
  next.pendingHighSchoolSelection = null;

  const sp: SchoolProgressState = next.schoolProgress
    ? { ...next.schoolProgress }
    : createSchoolProgressForAge(13, hsId);
  sp.currentGrade = 8;
  sp.chosenHighSchoolId = hsId;
  sp.classroom = getClassroomName(8, hsId);
  sp.teacher = getTeacherForGrade(8, hsId);
  sp.gradeEventsSeen = [];
  sp.repeatsInCurrentGrade = 0;
  sp.naughtyActionsThisGrade = 0;
  sp.studyBoostThisGrade = 0;
  next.schoolProgress = sp;
  next.schoolTeachers = undefined;

  if (hsId === 'soweto_high') {
    next.footballSkill = clampStat((next.footballSkill ?? 0) + 8);
  } else if (hsId === 'sandton_private') {
    next.stats.looks = clampStat(next.stats.looks + 4);
  } else if (hsId === 'pretoria_high') {
    next.stats.smarts = clampStat(next.stats.smarts + 4);
  } else if (hsId === 'technical_high' && sp.tradeSkills) {
    sp.tradeSkills = {
      plumbing: Math.max(sp.tradeSkills.plumbing, 10),
      electrician: Math.max(sp.tradeSkills.electrician, 10),
      mechanic: Math.max(sp.tradeSkills.mechanic, 10),
    };
  }

  const msg = `Enrolled at ${schoolName} (${sp.classroom}) for Grade 8! ${opt.badge}`;
  next.logs.push({
    id: `log_hs_pick_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${formatAgeLabel(next.age, next.months)}: 🏫 ${msg}`,
    tone: 'milestone',
  });
  return { state: next, ok: true, msg };
}

function createDiversePerson(opts: {
  id: string;
  relation: string;
  group?: PersonGroup;
  status: number;
  health?: number;
  mood?: string;
  jobTitle?: string;
  gender: Gender;
  race: RaceBackground;
  ageOffset: number;
  personality: PersonPersonality;
  titlePrefix?: string;
  forcedName?: string;
  forcedSurname?: string;
  seed?: number;
  parentName?: string;
}): SocialPerson {
  const generated = generateSouthAfricanPersonName({
    gender: opts.gender,
    race: opts.race,
    forcedSurname: opts.forcedSurname,
    allowInternational: opts.group === 'Friends' || opts.group === 'Rivals',
  });
  const first = opts.forcedName ? opts.forcedName.split(' ')[0] : generated.firstName;
  const fullName =
    opts.forcedName ??
    `${opts.titlePrefix ? `${opts.titlePrefix} ` : ''}${first} ${opts.forcedSurname ?? generated.surname}`;
  const cleanFirst = opts.titlePrefix ? fullName.replace(`${opts.titlePrefix} `, '').split(' ')[0] : first;
  const { traits, bio } = buildPersonalityTraits(opts.personality, opts.gender, cleanFirst);
  const baseTrust = Math.min(95, Math.max(20, opts.status));
  const profile = resolveCharacterProfile(fullName, opts.personality);
  const normalizedMood = opts.mood ? normalizeCharacterMood(opts.mood) : profile.defaultMood;
  return {
    id: opts.id,
    name: fullName,
    relation: opts.relation,
    group: opts.group ?? 'Friends',
    status: opts.status,
    health: opts.health ?? randInt(68, 96),
    mood: normalizedMood,
    alive: true,
    jobTitle: opts.jobTitle,
    gender: opts.gender,
    race: generated.race,
    ageOffset: opts.ageOffset,
    personality: opts.personality,
    traitsLabel: profile.immutableTraits,
    speechLine: getCharacterVoiceLine(fullName, opts.personality, normalizedMood),
    bio,
    traits,
    appearance: makeAppearanceForRace(generated.race, opts.gender, opts.seed ?? randInt(0, 12)),
    parentName: opts.parentName,
    trust: baseTrust,
    affection: opts.group === 'Parents' || opts.group === 'Kids' ? Math.max(60, baseTrust) : Math.round(baseTrust * 0.7),
    respect: Math.max(40, Math.round(baseTrust * 0.85)),
    loyalty: opts.group === 'Rivals' ? 10 : Math.max(45, baseTrust),
    resentment: opts.group === 'Rivals' ? 65 : 0,
    familiarity: opts.group === 'Parents' || opts.group === 'Siblings' ? 85 : 35,
    sharedMemories: [],
    originCountry: generated.originCountry,
    isInternational: generated.isInternational,
    tradition: generated.tradition,
  };
}

function buildDefaultContacts(
  age: number,
  familySurname?: string,
  playerRace: RaceBackground = 'Black'
): SocialPerson[] {
  const extraPersonalities: PersonPersonality[] = ['Kind', 'Funny', 'Popular', 'Religious', 'Street Smart', 'Shy'];
  const surname = familySurname ?? pick(SA_NAME_POOLS[playerRace].surnames);

  const mom = createDiversePerson({
    id: 'c_mom',
    relation: 'Mama',
    group: 'Parents',
    status: randInt(82, 96),
    health: randInt(76, 96),
    mood: 'Neutral',
    gender: 'Female',
    race: playerRace,
    ageOffset: 26,
    personality: 'Kind',
    forcedName: `Mama ${surname}`,
    seed: 11,
  });
  mom.traitsLabel = 'Loving + Strict + Tired';
  mom.speechLine = 'My child, did you eat? Wash those dishes!';

  const dad = createDiversePerson({
    id: 'c_dad',
    relation: 'Papa',
    group: 'Parents',
    status: randInt(78, 94),
    health: randInt(74, 94),
    mood: 'Neutral',
    gender: 'Male',
    race: playerRace,
    ageOffset: 28,
    personality: 'Funny',
    forcedName: `Papa ${surname}`,
    seed: 12,
  });
  dad.traitsLabel = 'Quiet + Hardworking + Funny';
  dad.speechLine = 'Aweh, come help me fix this car.';

  const gogo = createDiversePerson({
    id: 'c_gogo',
    relation: 'Gogo (Grandma)',
    group: 'Extended',
    status: randInt(84, 98),
    health: randInt(66, 86),
    mood: 'Happy',
    gender: 'Female',
    race: playerRace,
    ageOffset: 58,
    personality: 'Smart',
    forcedName: `Gogo ${surname}`,
    seed: 20,
  });
  gogo.traitsLabel = 'Wise + Funny + Strict';
  gogo.speechLine = "In my days, we didn't have phones!";

  const littleBro = createDiversePerson({
    id: 'c_brother',
    relation: 'Little Brother',
    group: 'Siblings',
    status: randInt(68, 86),
    gender: 'Male',
    race: playerRace,
    ageOffset: -1,
    personality: 'Funny',
    forcedName: `Little Brother (${pick(SA_NAME_POOLS[playerRace].Male)})`,
    seed: 13,
  });
  littleBro.traitsLabel = 'Annoying + Funny';
  littleBro.speechLine = 'Hehe, I borrowed your charger — come catch me!';

  const bigSis = createDiversePerson({
    id: 'c_sister',
    relation: 'Big Sister',
    group: 'Siblings',
    status: randInt(72, 90),
    gender: 'Female',
    race: playerRace,
    ageOffset: 3,
    personality: 'Feminist',
    forcedName: `Big Sister (${pick(SA_NAME_POOLS[playerRace].Female)})`,
    seed: 4,
  });
  bigSis.traitsLabel = 'Bossy + Protective';
  bigSis.speechLine = 'Finish your chores before I tell Mama everything you did!';

  const coolCousin = createDiversePerson({
    id: 'c_cousin_2',
    relation: 'Cousin',
    group: 'Extended',
    status: randInt(72, 90),
    gender: 'Male',
    race: playerRace,
    ageOffset: 1,
    personality: 'Street Smart',
    forcedName: `Cousin ${pick(SA_NAME_POOLS[playerRace].Male)}`,
    seed: 14,
  });
  coolCousin.traitsLabel = 'Cool + Street Smart';
  coolCousin.speechLine = 'Aweh cuz, groove tonight — put on your cleanest kicks!';

  const list: SocialPerson[] = [
    mom,
    dad,
    gogo,
    littleBro,
    bigSis,
    createDiversePerson({
      id: 'c_cousin_1',
      relation: 'Cousin',
      group: 'Extended',
      status: randInt(62, 84),
      gender: 'Female',
      race: 'Coloured',
      ageOffset: 1,
      personality: pick(['Shy', 'Normal', 'Kind']),
      seed: 5,
    }),
    coolCousin,
    createDiversePerson({
      id: 'c_uncle_1',
      relation: 'Uncle',
      group: 'Extended',
      status: randInt(54, 78),
      gender: 'Male',
      race: playerRace,
      ageOffset: 29,
      personality: pick(['Funny', 'Religious', 'Street Smart']),
      seed: 15,
    }),
    createDiversePerson({
      id: 'c_aunt_1',
      relation: 'Aunt',
      group: 'Extended',
      status: randInt(66, 88),
      gender: 'Female',
      race: playerRace,
      ageOffset: 24,
      personality: pick(['Kind', 'Religious', 'Feminist']),
      seed: 17,
    }),
    createDiversePerson({
      id: 'c_childhood_friend',
      relation: 'Childhood Friend',
      group: 'Friends',
      status: 84,
      gender: 'Male',
      race: 'Black',
      ageOffset: 0,
      personality: 'Kind',
      seed: 18,
    }),
    createDiversePerson({
      id: 'c_friend',
      relation: 'Best Friend',
      group: 'Friends',
      status: 82,
      gender: 'Male',
      race: 'Black',
      ageOffset: 0,
      personality: 'Smart',
      seed: 1,
    }),
    createDiversePerson({
      id: 'c_peer',
      relation: 'School Friend',
      group: 'Friends',
      status: 74,
      gender: 'Female',
      race: 'Indian',
      ageOffset: 0,
      personality: 'Feminist',
      seed: 2,
    }),
    createDiversePerson({
      id: 'c_asian_mate',
      relation: 'Work Friend',
      group: 'Friends',
      status: 66,
      gender: 'Male',
      race: 'Asian',
      ageOffset: 1,
      personality: pick(['Street Smart', 'Funny', 'Smart']),
      seed: 6,
    }),
    createDiversePerson({
      id: 'c_enemy',
      relation: 'School Rival',
      group: 'Rivals',
      status: 16,
      gender: 'Male',
      race: 'White',
      ageOffset: 0,
      personality: 'Aggressive',
      seed: 3,
    }),
    createDiversePerson({
      id: 'c_street_rival',
      relation: 'Street Rival',
      group: 'Rivals',
      status: 14,
      gender: Math.random() > 0.4 ? 'Male' : 'Female',
      race: pick(SA_RACE_LIST),
      ageOffset: 1,
      personality: 'Foolish',
      seed: 19,
    }),
    createDiversePerson({
      id: 'c_teacher',
      relation: 'Teacher',
      group: 'Extended',
      status: 62,
      gender: Math.random() > 0.5 ? 'Female' : 'Male',
      race: pick(SA_RACE_LIST),
      ageOffset: age >= 18 ? 22 : 26,
      personality: pick(['Smart', 'Religious', 'Kind']),
      titlePrefix: Math.random() > 0.5 ? 'Mrs.' : 'Mr.',
      seed: 7,
    }),
    createDiversePerson({
      id: 'c_stranger',
      relation: 'Stranger',
      group: 'Friends',
      status: 45,
      gender: Math.random() > 0.5 ? 'Female' : 'Male',
      race: pick(SA_RACE_LIST),
      ageOffset: randInt(0, 6),
      personality: pick(extraPersonalities),
      seed: 8,
    }),
  ];

  return list;
}

function inferGroupFromRelation(rel: string): PersonGroup {
  const r = rel.toLowerCase();
  if (r.includes('mom') || r.includes('mama') || r.includes('dad') || r.includes('papa') || r.includes('mother') || r.includes('father')) return 'Parents';
  if (r.includes('brother') || r.includes('sister') || r === 'family') return 'Siblings';
  if (r.includes('gogo') || r.includes('cousin') || r.includes('uncle') || r.includes('aunt') || r.includes('teacher')) return 'Extended';
  if (r.includes('enemy') || r.includes('rival')) return 'Rivals';
  if (r.includes('girlfriend') || r.includes('boyfriend') || r.includes('partner') || r.includes('spouse')) return 'Partner';
  if (r.includes('son') || r.includes('daughter') || r.includes('child') || r.includes('baby')) return 'Kids';
  return 'Friends';
}

export function ensureContacts(state: SimState): SocialPerson[] {
  const surname = state.name.trim().split(/\s+/).slice(1).join(' ') || undefined;
  const pRace: RaceBackground = state.playerRace ?? inferRaceFromName(state.name);
  const base: SocialPerson[] =
    Array.isArray(state.contacts) && state.contacts.length > 0
      ? state.contacts.map((c, idx) => {
          const inferredGender: Gender =
            c.gender ??
            (/^(Naledi|Lerato|Thandi|Amahle|Zanele|Annelize|Karabo|Mieke|Palesa|Kirsten|Ayesha|Priya|Kayla|Mei|Lin|Mama|Gogo|Big Sister|Mrs\.)/i.test(c.name)
              ? 'Female'
              : 'Male');
          const race: RaceBackground = c.race ?? inferRaceFromName(c.name);
          const defaultPersonality: PersonPersonality =
            c.relation.toLowerCase().includes('enemy') || c.relation.toLowerCase().includes('rival')
              ? 'Aggressive'
              : c.relation.toLowerCase().includes('sister') || c.relation.toLowerCase() === 'family'
              ? 'Feminist'
              : idx === 0
              ? 'Smart'
              : inferredGender === 'Female'
              ? 'Normal'
              : 'Street Smart';
          const personality: PersonPersonality = c.personality ?? defaultPersonality;
          const cleanFirst = c.name.replace(/^(Mr\.|Mrs\.|Ms\.)\s+/i, '').split(' ')[0];
          const built = buildPersonalityTraits(personality, inferredGender, cleanFirst);
          const profile = resolveCharacterProfile(c.name, personality);
          const normMood = c.mood ? normalizeCharacterMood(c.mood) : profile.defaultMood;
          const npcStats = ensureNpcIndividualStats(
            {
              ...c,
              gender: inferredGender,
              personality,
              group: c.group ?? inferGroupFromRelation(c.relation),
              traits: c.traits ?? built.traits,
            },
            state.age
          );
          const syncedMood = c.angryMonthsRemaining && c.angryMonthsRemaining > 0
            ? normMood
            : npcStats.mood;
          const baseSpeech = c.speechLine ?? getCharacterVoiceLine(c.name, personality, syncedMood);
          return {
            ...c,
            group: c.group ?? inferGroupFromRelation(c.relation),
            health: c.health ?? npcStats.coreStats.health,
            looks: c.looks ?? npcStats.coreStats.looks,
            mood: syncedMood,
            alive: c.alive ?? true,
            gender: inferredGender,
            race,
            ageOffset:
              c.ageOffset ??
              (c.relation === 'Teacher'
                ? 24
                : c.relation.includes('Gogo')
                ? 58
                : c.relation === 'Mom' || c.relation === 'Mama' || c.relation === 'Dad' || c.relation === 'Papa'
                ? 27
                : c.relation.includes('Sister') || c.relation === 'Family'
                ? 3
                : 0),
            personality,
            traitsLabel: c.traitsLabel ?? npcStats.traitTags.join(' · '),
            speechLine: stylizeNpcDialogueForStats(baseSpeech, npcStats),
            bio: c.bio ?? built.bio,
            traits: c.traits ?? built.traits,
            appearance: c.appearance ?? makeAppearanceForRace(race, inferredGender, idx),
            trust:
              c.trust ??
              (c.wantsRevenge || c.group === 'Rivals'
                ? 15
                : c.group === 'Parents' || c.group === 'Partner' || c.group === 'Kids'
                ? 82
                : 68),
            npcStats,
          };
        })
      : buildDefaultContacts(state.age, surname, pRace);

  // Upgrade legacy saves seamlessly by ensuring Mama, Papa, Gogo, Little Brother, Big Sister, Cousin, Uncle, Aunt & Rivals exist
  const defaults = buildDefaultContacts(state.age, surname, pRace);
  if (!base.some((c) => c.relation === 'Mom' || c.relation === 'Mama' || c.id === 'c_mom')) {
    const mom = defaults.find((d) => d.id === 'c_mom');
    if (mom) base.unshift(mom);
  }
  if (!base.some((c) => c.relation === 'Dad' || c.relation === 'Papa' || c.id === 'c_dad')) {
    const dad = defaults.find((d) => d.id === 'c_dad');
    if (dad) base.splice(1, 0, dad);
  }
  if (!base.some((c) => c.relation.toLowerCase().includes('gogo') || c.id === 'c_gogo')) {
    const gogo = defaults.find((d) => d.id === 'c_gogo');
    if (gogo) base.splice(2, 0, gogo);
  }
  if (!base.some((c) => c.relation.toLowerCase().includes('brother') || c.id === 'c_brother')) {
    const bro = defaults.find((d) => d.id === 'c_brother');
    if (bro) base.push(bro);
  }
  if (!base.some((c) => c.relation.toLowerCase().includes('sister') || c.id === 'c_sister')) {
    const sis = defaults.find((d) => d.id === 'c_sister');
    if (sis) base.push(sis);
  }
  if (!base.some((c) => c.relation.toLowerCase().includes('cousin'))) {
    const cuz = defaults.find((d) => d.id === 'c_cousin_2');
    if (cuz) base.push(cuz);
  }
  if (!base.some((c) => c.relation === 'Uncle')) {
    const unc = defaults.find((d) => d.id === 'c_uncle_1');
    if (unc) base.push(unc);
  }
  if (!base.some((c) => c.relation === 'Aunt')) {
    const aunt = defaults.find((d) => d.id === 'c_aunt_1');
    if (aunt) base.push(aunt);
  }
  if (!base.some((c) => c.group === 'Rivals' || c.relation.toLowerCase() === 'enemy' || c.relation.toLowerCase().includes('rival'))) {
    const rival = defaults.find((d) => d.id === 'c_enemy');
    if (rival) base.push(rival);
  }
  if (!base.some((c) => c.relation.toLowerCase() === 'teacher')) {
    const t = defaults.find((d) => d.id === 'c_teacher');
    if (t) base.push(t);
  }
  if (!base.some((c) => c.relation.toLowerCase() === 'stranger')) {
    const st = defaults.find((d) => d.id === 'c_stranger');
    if (st) base.push(st);
  }

  if (state.partner && !base.some((c) => c.id === 'c_partner' || c.name === state.partner)) {
    const partnerGender: Gender = /^(Naledi|Lerato|Thandi|Amahle|Zanele|Annelize|Karabo|Mieke|Palesa|Kirsten|Ayesha|Priya|Kayla|Chantelle|Mei|Lin)/i.test(
      state.partner
    )
      ? 'Female'
      : 'Male';
    const partnerRace = inferRaceFromName(state.partner);
    base.unshift(
      createDiversePerson({
        id: 'c_partner',
        relation: partnerGender === 'Female' ? 'Girlfriend' : 'Boyfriend',
        group: 'Partner',
        status: 86,
        gender: partnerGender,
        race: partnerRace,
        ageOffset: 0,
        personality:
          partnerGender === 'Female'
            ? pick(['Feminist', 'Kind', 'Normal', 'Funny'])
            : pick(['Kind', 'Smart', 'Funny', 'Street Smart']),
        forcedName: state.partner,
        seed: 5,
      })
    );
  }

  // Guarantee unique contact IDs even for saves that already stored duplicate IDs
  const seenIds = new Set<string>();
  const seenKeyPairs = new Set<string>();
  const deduped: SocialPerson[] = [];
  for (let i = 0; i < base.length; i++) {
    const person = base[i];
    const pairKey = `${person.id}::${person.name.toLowerCase()}`;
    if (seenKeyPairs.has(pairKey)) continue;
    seenKeyPairs.add(pairKey);
    if (seenIds.has(person.id)) {
      const uniqueId = `${person.id}_${i}`;
      seenIds.add(uniqueId);
      deduped.push({ ...person, id: uniqueId });
    } else {
      seenIds.add(person.id);
      deduped.push(person);
    }
  }
  return deduped;
}

export function getCurrentHouseLabel(sim: SimState): string {
  const livingId = sim.livingPlaceId ?? 'parents_free';
  if (livingId === 'parents_free' || livingId === 'parents_paid') {
    const birthplace =
      sim.birthplace || getSocialClassProfile(sim.birthSocialClass ?? sim.socialClass).birthplace;
    const baseName = `Parents' House in ${birthplace}`;
    return livingId === 'parents_free'
      ? `${baseName} - Living with Parents - Free`
      : `${baseName} - Living with Parents`;
  }
  if (livingId === 'homeless') {
    return getLivingPlace('homeless').name;
  }
  if (Array.isArray(sim.ownedHouses) && sim.ownedHouses.length > 0 && sim.primaryResidenceHouseUid) {
    const primary = sim.ownedHouses.find((h) => h.uid === sim.primaryResidenceHouseUid);
    if (primary) return primary.name;
  }
  return getLivingPlace(livingId).name;
}

export function syncDynamicClass(next: SimState, opts?: { silent?: boolean }): string | null {
  const prevCls: DynamicClassId =
    next.dynamicClass ??
    computeDynamicClassId({
      money: next.money,
      livingPlaceId: next.livingPlaceId,
      monthlySalary: next.job?.monthlySalary ?? 0,
      ownedHousesCount: next.ownedHouses?.length ?? 0,
    });

  // Protect childhood home stability: whether born Rich, Middle Class, or Poor, home is still home while under 18 with parents
  const isChildAtHome =
    next.age < 18 && (!next.livingPlaceId || next.livingPlaceId === 'parents_free');

  let computedCls = computeDynamicClassId({
    money: next.money,
    livingPlaceId: next.livingPlaceId,
    monthlySalary: next.job?.monthlySalary ?? 0,
    ownedHousesCount: next.ownedHouses?.length ?? 0,
  });

  if (isChildAtHome && next.money < 200000) {
    const birthCls = next.birthSocialClass ?? next.socialClass ?? 'MIDDLE';
    computedCls =
      birthCls === 'RICH'
        ? 'RICH'
        : birthCls === 'MIDDLE'
        ? 'MIDDLE_CLASS'
        : 'BROKE';
  }

  next.dynamicClass = computedCls;
  next.socialClass =
    computedCls === 'MILLIONAIRE' || computedCls === 'RICH' || computedCls === 'UPPER_MIDDLE'
      ? 'RICH'
      : computedCls === 'MIDDLE_CLASS' || computedCls === 'WORKING_CLASS'
      ? 'MIDDLE'
      : 'BROKE';

  if (next.alive && (next.stats.health <= 0 || next.age >= 100)) {
    next.alive = false;
    next.stats.health = 0;
    if (!next.deathCause) {
      next.deathCause = next.age >= 100 ? 'Old Age' : pickRandomDeathCause(next.age);
    }
    next.logs.push({
      id: `log_dead_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months,
      text: `${formatAgeLabel(next.age, next.months)}: You died 💀 (${next.deathCause})`,
      tone: 'bad',
    });
  }

  if (computedCls === prevCls || opts?.silent || next.age < 1) {
    return null;
  }

  const oldMeta = getDynamicClassMeta(prevCls);
  const newMeta = getDynamicClassMeta(computedCls);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const alreadyLoggedThisTurn = next.logs.some(
    (l) =>
      l.age === next.age &&
      (l.months ?? 0) === next.months &&
      (l.text.includes(`-> ${newMeta.label}`) || l.text.includes(`-> Broke`))
  );
  if (alreadyLoggedThisTurn) {
    return null;
  }

  let noticeText = '';
  const classEffects: EffectBadge[] = [];

  if (computedCls === 'BROKE') {
    next.stats.happiness = clampStat(next.stats.happiness - 20);
    next.reputation = clampStat((next.reputation ?? 50) - 10);
    noticeText = `You lost all your money and fell from ${oldMeta.label} -> Broke! 📉`;
    classEffects.push({ label: 'Happiness -20', positive: false }, { label: 'Rep -10', positive: false });
    next.logs.push({
      id: `log_cls_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${noticeText}`,
      tone: 'bad',
      effects: classEffects,
    });
  } else if (newMeta.rank > oldMeta.rank) {
    if (computedCls === 'RICH') {
      next.reputation = clampStat((next.reputation ?? 50) + 20);
      noticeText = `CONGRATS! You moved from ${oldMeta.label} -> Rich! 💎`;
      classEffects.push({ label: 'Reputation +20', positive: true });
    } else if (computedCls === 'MILLIONAIRE') {
      next.reputation = clampStat((next.reputation ?? 50) + 25);
      next.actorFame = clampStat((next.actorFame ?? 0) + 30);
      next.musicFame = clampStat((next.musicFame ?? 0) + 30);
      if (next.tiktok) next.tiktok.followers += 5000;
      noticeText = `CONGRATS! You moved from ${oldMeta.label} -> Millionaire! 👑`;
      classEffects.push({ label: 'Reputation +25', positive: true }, { label: 'Fame +30', positive: true });
    } else {
      noticeText = `CONGRATS! You moved from ${oldMeta.label} -> ${newMeta.label}! ${newMeta.emoji}`;
    }
    next.logs.push({
      id: `log_cls_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${noticeText}`,
      tone: 'milestone',
      effects: classEffects.length > 0 ? classEffects : undefined,
    });
  } else {
    noticeText = `You dropped from ${oldMeta.label} -> ${newMeta.label} ${newMeta.emoji}`;
    next.logs.push({
      id: `log_cls_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${noticeText}`,
      tone: 'bad',
    });
  }

  next.lastClassNotice = noticeText;
  return noticeText;
}

export interface JobAvailabilityResult {
  unlocked: boolean;
  label?: string;
  reason?: string;
}

export function getJobAvailability(
  job: { id: string; sector?: string; minAge?: number; requiredMatric?: string },
  ageYears: number,
  hasGraduated: boolean
): JobAvailabilityResult {
  const isStreetHustler = job.id === 'street_hustler_boss';
  const isPartTime = job.sector === 'Teen & Youth';

  if (ageYears < 18) {
    if (isStreetHustler) {
      if (ageYears < 12) {
        return {
          unlocked: false,
          label: '🔒 12+',
          reason: 'Too young to hustle. Wait until 12.',
        };
      }
      return { unlocked: true };
    }
    if (isPartTime) {
      if (ageYears < 14) {
        return {
          unlocked: false,
          label: '🔒 14+',
          reason: 'You must be 14 for part-time work.',
        };
      }
      return { unlocked: true };
    }
    return {
      unlocked: false,
      label: '🔒 18+',
      reason: 'You must be 18 and have graduated secondary school. Focus on school for now.',
    };
  }

  if (!hasGraduated) {
    if (isStreetHustler || isPartTime) {
      return { unlocked: true };
    }
    if (job.requiredMatric && job.requiredMatric !== 'NONE') {
      return {
        unlocked: false,
        label: '🔒 Diploma',
        reason: 'You need a secondary school diploma. Go to Education > Get Golden Diploma.',
      };
    }
  }
  return { unlocked: true };
}

export interface StartIdentityCandidate {
  id: string;
  gender: Gender;
  firstName: string;
  surname: string;
  fullName: string;
  race: RaceBackground;
  socialClass: SocialClassId;
  city: string;
}

export function rollStartIdentityCandidates(gender: Gender): StartIdentityCandidate[] {
  const used = new Set<string>();
  const out: StartIdentityCandidate[] = [];
  for (let i = 0; i < 3; i++) {
    let gen = generateSouthAfricanPersonName({ gender, allowInternational: false });
    let attempts = 0;
    while (used.has(`${gen.firstName} ${gen.surname}`) && attempts < 10) {
      gen = generateSouthAfricanPersonName({ gender, allowInternational: false });
      attempts++;
    }
    const fullName = `${gen.firstName} ${gen.surname}`;
    used.add(fullName);
    const sc = pickRandomSocialClass();
    const prof = getSocialClassProfile(sc);
    out.push({
      id: `cand_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
      gender,
      firstName: gen.firstName,
      surname: gen.surname,
      fullName,
      race: gen.race,
      socialClass: sc,
      city: prof.birthplace,
    });
  }
  return out;
}

export function createInitialLife(preset?: {
  gender?: Gender;
  firstName?: string;
  surname?: string;
  race?: RaceBackground;
  socialClass?: SocialClassId;
}): SimState {
  const gender: Gender = preset?.gender ?? (Math.random() > 0.5 ? 'Female' : 'Male');
  const generatedName = generateSouthAfricanPersonName({ gender, allowInternational: false });
  const first = preset?.firstName ?? generatedName.firstName;
  const surname = preset?.surname ?? generatedName.surname;
  const socialClass = preset?.socialClass ?? pickRandomSocialClass();
  const cls = getSocialClassProfile(socialClass);
  const playerRace = preset?.race ?? generatedName.race;
  const initialSkin =
    playerRace === 'White'
      ? pick(['#F1C27D', '#E0AC69'])
      : playerRace === 'Black'
      ? pick(['#5C3824', '#7B4B2E'])
      : pick(['#9C6644', '#C68B59']);

  const bt = rollBirthTraits();
  const birthTraitLogs = formatBirthTraitsLog(bt, cls.birthplace).map((txt, i) => ({
    id: `log_0_trait_${Date.now()}_${i}`,
    age: 1,
    months: 0,
    text: `${formatAgeLabel(1, 0)}: 🧬 ${txt}`,
    tone: bt.addictionProneness >= 70 && i > 0 ? ('bad' as const) : ('normal' as const),
  }));

  return {
    id: `sim_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: `${first} ${surname}`,
    gender,
    playerRace,
    city: `${cls.birthplace}, South Africa`,
    age: 1,
    months: 0,
    money: 0,
    stats: {
      health: cls.startStats.health,
      happiness: cls.startStats.happiness,
      smarts: cls.startStats.smarts,
      looks: cls.startStats.looks,
    },
    appearance: {
      skinTone: initialSkin,
      hairColor: pick(['#1C1917', '#292524', '#442C1D', '#784F2A']),
      hairStyle: gender === 'Female' ? pick(['braids', 'afro', 'long', 'bob']) : pick(['short', 'fade', 'afro']),
      hasGlasses: false,
    },
    matricTier: 'NONE',
    job: null,
    workedHardThisYear: false,
    workHardCooldown: 0,
    partner: null,
    contacts: buildDefaultContacts(1, surname, playerRace),
    ownedAssets: { phone: 0, car: 0, house: 0 },
    ownedCars: [],
    ownedHouses: [],
    ownedShops: [],
    primarySchool: pick(SA_PRIMARY_SCHOOLS),
    highSchool: pickHighSchool(gender),
    logs: [
      {
        id: `log_0_${Date.now()}`,
        age: 1,
        months: 0,
        text: `${formatAgeLabel(1, 0)}: ${cls.birthHeadline}! House: ${cls.houseName} (${getChildClassLabel(socialClass)} Family) ${cls.emoji}`,
        tone: 'milestone',
      },
      ...birthTraitLogs,
    ],
    logOrder: 'asc',
    alive: true,
    deathCause: null,
    violenceLevel: 0,
    jailCount: 0,
    smokingAddiction: 0,
    alcoholAddiction: 0,
    drugAddiction: 0,
    weedAddiction: 0,
    hardDrugAddiction: 0,
    addictionProneness: bt.addictionProneness,
    anger: bt.anger,
    luck: bt.luck,
    willpower: bt.willpower,
    charisma: bt.charisma,
    startingTraitIds: bt.startingTraitIds,
    usedSubstanceThisTurn: false,
    completedRehabCount: 0,
    rehabMonthsRemaining: 0,
    pendingAddictionEvent: null,
    triggeredAddictionThresholds: [],
    schoolBonus: 0,
    schoolDroppedOut: false,
    hasBursary: false,
    reputation: 50,
    karma: 50,
    workPerformance: 65,
    bossName: undefined,
    bossMood: 'Happy',
    coworkers: [],
    pendingJobCallback: null,
    seenLocations: [],
    usedNewsIds: [],
    ageUpNewsCounter: 0,
    pendingToastNews: null,
    favouriteTeam: pick(PSL_FAV_TEAMS),
    stockPrices: createDefaultStockPrices(),
    stockPortfolio: {},
    murderCount: 0,
    wantedStars: 0,
    revengeThreats: [],
    activeCourtCase: null,
    pendingBabyPrompt: null,
    jobMonthsWorked: 0,
    jobWarnings: 0,
    workHardCountSincePromo: 0,
    timesFired: 0,
    totalPromotions: 0,
    escapedPrisonCount: 0,
    kidsCount: 0,
    cheatedCaughtCount: 0,
    betrayedCount: 0,
    unlockedAchievements: [],
    pendingAchievementToast: null,
    pendingAchievementToastQueue: [],
    achievementsSilentSeedDone: true,
    lastAchievementLogPeriodKey: null,
    qualifiedFields: [],
    studyProgressByField: {},
    studySessionsUsedThisPeriod: 0,
    lastLevelUnlockLoggedAge: 0,
    pendingLevelUnlockToast: null,
    pendingQualificationToast: null,
    pendingPopupQueue: [],
    pendingEyeExam: null,
    eyeExamCooldownYears: 0,
    wearsGlasses: false,
    magicLessonsUnlocked: false,
    magicSkill: 0,
    stepParents: [],
    stepSiblings: [],
    bestFriendIds: [],
    heirlooms: [],
    lastHeirloomClaimDate: null,
    awardedRibbons: [],
    eventCooldowns: {},
    parentIllnessActive: null,
    parentsDivorced: false,
    parentRemarried: false,
    phoneJobApps: [],
    phoneJobCooldowns: {},
    pendingPhoneJobPopup: null,
    musicHobby: { ...DEFAULT_MUSIC_HOBBY, songs: [] },
    ministryCareer: { ...DEFAULT_MINISTRY_STATE },
    politicsCampaign: null,
    socialClass,
    birthplace: cls.birthplace,
    startingHouse: cls.houseName,
    generation: 1,
    familyTree: [],
    peakHappiness: cls.startStats.happiness,
    fightsCount: 0,
    hurtCount: 0,
    jobsHeld: [],
    partnersCount: 0,
    tiktok: createDefaultTikTokState(`${first} ${surname}`),
    streetCred: 10,
    ownedWeapons: ['fists'],
    equippedWeapon: 'fists',
    gang: null,
    drugStash: { weed: 0, lean: 0, mandrax: 0, tik: 0, nyaope: 0, pills: 0, coke: 0 },
    activeFight: null,
    completedCourses: [],
    completedQualifications: [],
    activeCourse: null,
    policeBribeCount: 0,
    hasPoliceFriend: false,
    activeCopEncounter: null,
    prison: null,
    hasCriminalRecord: false,
    isFugitive: false,
    fugitiveDanger: 0,
    gamblingPlaysCount: 0,
    gamblingAddiction: 0,
    footballSkill: 0,
    scoutedForPro: false,
    actorFame: 0,
    musicFame: 0,
    birthSocialClass: socialClass,
    dynamicClass:
      socialClass === 'RICH'
        ? 'RICH'
        : socialClass === 'MIDDLE'
        ? 'MIDDLE_CLASS'
        : 'BROKE',
    livingPlaceId: 'parents_free',
    evictionWarnings: 0,
    unemployedAgeUpsOutside: 0,
    jobLossEvictionPending: false,
    needsLivingMoveChoice: false,
    lastBillReceipt: null,
    lastClassNotice: null,
    completedCommunityCollege: false,
    universityDegree: null,
    completedHigherEd: [],
    isRoyalty: false,
    collegeState: null,
    collegeDiploma: null,
    pendingHighSchoolGrad: false,
    pendingCollegeGradModal: null,
    pendingCollegeLifeMenu: false,
    activeSickness: null,
    pendingFreelanceGig: null,
    pendingAttackEncounter: null,
    pendingOpenGigs: false,
    schoolType: 'Public',
    societyState: createDefaultLivingSocietyState(`${first} ${surname}`),
    worldState: createInitialWorldState({
      seed: `${first}_${surname}_${cls.birthplace}`,
      cityName: cls.birthplace,
      startYear: 2026,
    }),
    bankAccounts: [],
    bankTransactions: [],
    bankLoans: [],
    livePortfolio: {},
    ownedClothing: [...cls.starterClothingIds],
    equippedOutfit: {
      topId: cls.starterClothingIds.find((id) => {
        const it = findClothingById(id);
        return it?.category === 'Tops' || it?.category === 'Outerwear';
      }) ?? null,
      bottomsId: cls.starterClothingIds.find((id) => findClothingById(id)?.category === 'Bottoms') ?? null,
      shoesId: cls.starterClothingIds.find((id) => findClothingById(id)?.category === 'Footwear') ?? null,
    },
    pantrySupplies: cls.startPantry,
    socialApps: createDefaultSocialAppsState(`${first} ${surname}`),
    sportsMates: ensureSportsMates({} as SimState),
    politicalOffice: null,
    totalTaxesPaid: 0,
    lastTaxReceipt: null,
    completedShortCourses: [],
    studyMode: 'none',
    weeklyTimeBudget: computeWeeklyTimeBudget({ age: 0, jobHoursPerWeek: 0, studyMode: 'none', prison: false }),
    musicCareer: createInitialMusicCareer(),
    entrepreneurship: createInitialEntrepreneurshipState(),
    travelState: createInitialTravelState(),
    miniGameStats: createInitialMiniGameStats(),
    financialLedger: [],
    expandedPolitics: createInitialExpandedPolitics(),
    crimeSyndicateState: createInitialCrimeSyndicateState(),
    npcMoodStates: {},
    officeStates: createInitialOfficeStates(false),
    officeBankDebt: 0,
    officeBankLastDeclineReason: null,
    schoolTroublePending: false,
    careerWorldMetrics: null,
    pendingCareerTransformPopup: null,
    exConWatch: false,
    exConUnemployedMonths: 0,
    completedPrisonStorylines: [],
    backToCrimeUnlocked: false,
    isGodfather: false,
    toddlerSkills: createInitialToddlerSkills(1, 0),
    sicknessMonthsRemaining: 0,
    schoolProgress: null,
    pendingReportCard: null,
    pendingHighSchoolSelection: null,
    crushCooldownMonths: null,
    activeMovieStory: null,
    completedMovieStories: [],
    pendingMoviePromptId: null,
    pendingChildLunch: null,
    lastAllowanceDecisionAgeMonths: null,
    allowancePreference: null,
    pendingStreetScene: null,
    criminalCompany: createInitialCriminalCompanyState(`${first} ${surname}`),
    soccerCareer: createInitialSoccerCareerState(),
    actionCounters: createInitialActionCounters(),
    lifePathState: createInitialLifePathState(),
    pendingLifePathOffer: null,
    lifePathChangedBanner: null,
    pendingPathMovieEvent: null,
    activeStorylines: createEmptyStorylineSlots(),
    completedStorylines: [],
    pendingStorylineTrigger: null,
    pendingStorylineBeat: null,
    declinedStorylineIds: {},
    usedPeriodActions: {},
    pendingUniversalScene: null,
    careerHistory: [],
    occupationSnapshots: {},
    livingAtHome: true,
    seenEvents: [],
  };
}

const EARLY_YEAR_FLAVOR: { minAge: number; maxAge: number; text: string; tone: LogItem['tone'] }[] = [
  { minAge: 0, maxAge: 1, text: 'You babbled happily during load shedding by candlelight 🕯️', tone: 'normal' },
  { minAge: 0, maxAge: 1, text: 'You giggled whenever the hadedas shouted outside your window 😄', tone: 'good' },
  { minAge: 0, maxAge: 4, text: 'You learned to say "eish" every time you dropped your bottle 😄', tone: 'normal' },
  { minAge: 1, maxAge: 4, text: 'You chased guinea fowl across the yard in Pretoria 🐦', tone: 'good' },
  { minAge: 1, maxAge: 4, text: 'You giggled at the loud hadedas outside your window 😄', tone: 'normal' },
  { minAge: 1, maxAge: 4, text: 'You fell in love with peanut butter sandwiches 😋', tone: 'good' },
];

const QUIET_MONTH_FLAVOR: { minAge: number; maxAge: number; text: string; tone: LogItem['tone'] }[] = [
  { minAge: 5, maxAge: 12, text: 'You traded Chappies bubblegum wrappers with your desk mate 🍬', tone: 'good' },
  { minAge: 5, maxAge: 12, text: 'You finished a colouring book during a rainy afternoon 🎨', tone: 'normal' },
  { minAge: 13, maxAge: 18, text: 'You spent the months listening to Amapiano with friends 🎶', tone: 'good' },
  { minAge: 13, maxAge: 18, text: 'Purple jacaranda petals covered your shoes on the walk home 🌸', tone: 'normal' },
  { minAge: 18, maxAge: 95, text: 'You enjoyed a quiet Sunday braai with friends in Pretoria 🔥', tone: 'good' },
  { minAge: 18, maxAge: 95, text: 'You survived Pretoria traffic and family WhatsApp voice notes 📱', tone: 'normal' },
];

export function ageUpLife(prev: SimState): { state: SimState; hasChoice: boolean } {
  if (!prev.alive || hasPendingChoice(prev) || prev.pendingReportCard || prev.pendingHighSchoolSelection) {
    return { state: prev, hasChoice: false };
  }

  const next: SimState = structuredClone(prev);
  // Anti-spam: reset once-per-period interaction lock on every +6 MONTHS press
  next.usedPeriodActions = {};
  // Reset Study to Qualify fatigue counter (max 2 sessions per 6-month period)
  next.studySessionsUsedThisPeriod = 0;
  const prevAge = next.age;
  const prevMonths = Math.max(0, Math.floor(next.months ?? 0));
  // Unified SimulationClock: under 12 = +12 months; 12+ = +6 months
  const clockStep = advanceSimulationClock(prevAge, prevMonths);
  const periodMonths = clockStep.elapsedMonths;
  next.age = clockStep.next.ageYears;
  next.months = clockStep.next.monthsRemainder;
  next.totalMonthsElapsed = (next.totalMonthsElapsed ?? clockStep.prev.totalMonths) + periodMonths;

  const age = next.age;
  const months = next.months;
  const crossedNewYear = clockStep.crossedNewYear;
  const agePrefix = formatAgeLabel(age, months);

  // Level Unlock milestones (Gate 1): announce once when crossing 6, 13, 16, 18, 21, 25, 30, 40, 60
  const crossedLevels = getLevelUnlocksCrossed(prevAge, age).filter(
    (lvl) => lvl.age > (next.lastLevelUnlockLoggedAge ?? 0)
  );
  if (crossedLevels.length > 0) {
    const latest = crossedLevels[crossedLevels.length - 1];
    next.lastLevelUnlockLoggedAge = latest.age;
    const summaryList = latest.unlocks.slice(0, 3).join(', ');
    next.logs.push({
      id: `log_lvl_${latest.age}_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: 🎉 Level Unlocked: Age ${latest.age}!`,
      tone: 'milestone',
    });
    next.logs.push({
      id: `log_lvl_desc_${latest.age}_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: New features unlocked: ${summaryList}. Study to qualify for skilled careers.`,
      tone: 'normal',
    });
    next.pendingLevelUnlockToast = latest;
  }

  // Decrement eye exam cooldown yearly & queue Mzansi life events in priority order
  if (crossedNewYear && (next.eyeExamCooldownYears ?? 0) > 0) {
    next.eyeExamCooldownYears = Math.max(0, (next.eyeExamCooldownYears ?? 0) - 1);
  }
  const queuedBatch = generateQueuedLifeEvents(
    next as Parameters<typeof generateQueuedLifeEvents>[0],
    crossedNewYear
  );
  next.eventCooldowns = queuedBatch.nextCooldowns;
  next.parentIllnessActive = queuedBatch.nextParentIllness;
  for (const line of queuedBatch.logLines) {
    next.logs.push({
      id: `log_int_${age}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      age,
      months,
      text: `${agePrefix}: ${line.text}`,
      tone: line.tone ?? 'normal',
    });
  }
  if (queuedBatch.triggerEyeExam && !next.pendingEyeExam) {
    next.pendingEyeExam = queuedBatch.triggerEyeExam;
  }
  if (queuedBatch.popups.length > 0) {
    next.pendingPopupQueue = enqueuePopups(next.pendingPopupQueue, queuedBatch.popups);
  }
  const advancedPhone = advancePhoneJobApplications(next);
  next.phoneJobApps = advancedPhone.phoneJobApps;
  if (advancedPhone.pendingPhoneJobPopup && !next.pendingPhoneJobPopup) {
    next.pendingPhoneJobPopup = advancedPhone.pendingPhoneJobPopup;
  }
  if (advancedPhone.logs.length > next.logs.length) {
    next.logs = advancedPhone.logs as SimState['logs'];
  }

  // Auto-end Teen & Youth part-time job on turning 18 (keep all earnings!)
  if (prevAge < 18 && age >= 18 && next.job && next.job.sector === 'Teen & Youth') {
    const oldPt = next.job.title;
    archiveJobToHistory(next);
    next.job = null;
    next.logs.push({
      id: `log_pt_18_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: I quit my part-time job (${oldPt}) to look for full-time work. All earnings stayed in my bank!`,
      tone: 'milestone',
    });
  }

  // School penalty for working / hustling while under 18 and enrolled
  if (age < 18 && !next.schoolDroppedOut && next.job && (next.job.sector === 'Teen & Youth' || next.job.id === 'street_hustler_boss' || /street hustler/i.test(next.job.title))) {
    next.schoolBonus = Math.max(-40, (next.schoolBonus ?? 0) - 5);
    if (next.schoolProgress) {
      next.schoolProgress.studyBoostThisGrade = Math.max(
        -30,
        (next.schoolProgress.studyBoostThisGrade ?? 0) - 5
      );
    }
    next.stats.happiness = clampStat(next.stats.happiness - 3);
    next.logs.push({
      id: `log_teen_work_pen_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: ⚠️ Working as ${next.job.title} while in school hurt your Grades (-5) and added Stress (+15).`,
      tone: 'bad',
    });
  }

  // CHILD ALLOWANCE / LUNCH MONEY (Ages 5-13):
  // Show popup ONLY every 1 Year & 5 Months (17 months); auto-apply saved preference silently between popups!
  if (age >= 5 && age <= 13 && !next.prison?.inPrison) {
    const childCls = next.socialClass ?? 'MIDDLE';
    const lunch = getLunchMoneyAmount(age, childCls);
    next.money += lunch;
    if (shouldShowAllowancePopup(age, months, next.lastAllowanceDecisionAgeMonths)) {
      next.pendingChildLunch = createChildLunchPrompt(age, months, childCls);
      next.logs.push({
        id: `log_lunch_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        age,
        months,
        text: `${agePrefix}: 🥪 Lunch money this term (${getChildClassLabel(childCls)} Family): ${formatRand(lunch)}. Pick how to use it!`,
        tone: 'normal',
      });
    } else {
      next.pendingChildLunch = null;
      const pref: ChildLunchChoiceId = next.allowancePreference ?? 'spend_lunch';
      if (pref === 'spend_lunch') {
        next.money = Math.max(0, next.money - lunch);
        next.stats.health = clampStat(next.stats.health + 5);
        next.logs.push({
          id: `log_lunch_auto_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: 🥪 Auto-applied lunch choice (Spend on Lunch ${formatRand(lunch)}): Health +5.`,
          tone: 'good',
        });
      } else if (pref === 'save_it') {
        next.stats.health = clampStat(next.stats.health - 2);
        next.logs.push({
          id: `log_lunch_auto_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: 🐷 Auto-saved term lunch money (+${formatRand(lunch)} saved, Health -2).`,
          tone: 'good',
        });
      } else if (pref === 'buy_sweets') {
        next.money = Math.max(0, next.money - lunch);
        next.stats.happiness = clampStat(next.stats.happiness + 10);
        next.stats.health = clampStat(next.stats.health - 3);
        next.logs.push({
          id: `log_lunch_auto_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: 🍬 Auto-spent ${formatRand(lunch)} on sweets & chips (Happiness +10, Health -3).`,
          tone: 'good',
        });
      } else {
        next.money = Math.max(0, next.money - lunch);
        const contacts = ensureContacts(next);
        const friend =
          contacts.find((c) => c.group === 'Friends' && c.alive !== false) ??
          contacts.find((c) => c.alive !== false);
        if (friend) {
          friend.status = clampStat(friend.status + 10);
          next.contacts = contacts;
        }
        next.logs.push({
          id: `log_lunch_auto_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: 🤝 Auto-shared ${formatRand(lunch)} lunch with ${friend?.name ?? 'friend'} (Relationship +10).`,
          tone: 'good',
        });
      }
    }
  } else if (prevAge <= 13 && age > 13) {
    next.pendingChildLunch = null;
    if (!next.isRoyalty && next.money < 50) {
      const startTeenAllowance =
        next.socialClass === 'RICH' ? 5000 : next.socialClass === 'MIDDLE' ? 500 : 50;
      next.money += startTeenAllowance;
    }
    next.logs.push({
      id: `log_teen_unlock_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: 🎒 Age 14! School lunch money ended — Teen allowance & job system unlocked!`,
      tone: 'milestone',
    });
  }

  if (next.workHardCooldown > 0) {
    next.workHardCooldown = Math.max(0, next.workHardCooldown - periodMonths);
  }
  next.workedHardThisYear = next.workHardCooldown > 0;

  // Step temporary sickness timer (e.g. toddler Tummy Bug = 1 month)
  if ((next.sicknessMonthsRemaining ?? 0) > 0) {
    const remSick = (next.sicknessMonthsRemaining ?? 0) - periodMonths;
    if (remSick <= 0) {
      const recoveredFrom = next.activeSickness;
      next.sicknessMonthsRemaining = 0;
      next.activeSickness = null;
      if (recoveredFrom) {
        next.logs.push({
          id: `log_sick_clear_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          age,
          months,
          text: `${agePrefix}: 💚 You recovered from ${recoveredFrom}!`,
          tone: 'good',
        });
      }
    } else {
      next.sicknessMonthsRemaining = remSick;
    }
  }

  // Step NPC persistent mood timers (e.g. 3-month anger decay) and Office baselines
  if (next.npcMoodStates) {
    const updatedMoods: Record<string, NpcMoodRecord> = {};
    for (const [k, rec] of Object.entries(next.npcMoodStates)) {
      if (rec.mood === 'Angry' && typeof rec.angryMonthsRemaining === 'number') {
        const rem = rec.angryMonthsRemaining - periodMonths;
        if (rem <= 0) {
          updatedMoods[k] = { ...rec, mood: 'Neutral', angryMonthsRemaining: 0 };
        } else {
          updatedMoods[k] = { ...rec, angryMonthsRemaining: rem };
        }
      } else {
        updatedMoods[k] = rec;
      }
    }
    next.npcMoodStates = updatedMoods;
  }

  // Step post-breakup new-crush timer (new crush appears after 3+ months)
  if (!next.partner && typeof next.crushCooldownMonths === 'number' && next.crushCooldownMonths > 0) {
    next.crushCooldownMonths = Math.max(0, next.crushCooldownMonths - periodMonths);
  } else if (next.partner && next.crushCooldownMonths !== null) {
    next.crushCooldownMonths = null;
  }

  // Ensure officeStates exist and sync persistent rules
  next.officeStates = ensureOfficeStates(next);
  if (next.officeStates.bank.wasRudeToThem) {
    next.officeStates.bank.mood = 'Angry';
  }
  if (next.schoolTroublePending && age >= 5 && age <= 18) {
    next.officeStates.principal.mood = 'Angry';
  }

  // Ensure worldState exists (for legacy saves) and compute single-pass modifiers
  if (!next.worldState || !isValidWorldState(next.worldState)) {
    next.worldState = migrateWorldStateFromV06ToV07(next).state.worldState;
  }
  const activeWorld = next.worldState!;
  const worldMods = computeWorldModifiers(activeWorld);

  // Gentle stat drift across the step
  if (age < 5) {
    next.stats.health = clampStat(next.stats.health + randInt(-1, 2));
    next.stats.happiness = clampStat(next.stats.happiness + randInt(-1, 3));
    next.stats.smarts = clampStat(next.stats.smarts + randInt(-1, 2));
    next.stats.looks = clampStat(next.stats.looks + randInt(-1, 2));
  } else {
    if (Math.random() < 0.5) {
      next.stats.health = clampStat(next.stats.health + randInt(-1, 1) - (age > 65 && crossedNewYear ? randInt(1, 3) : 0));
    }
    if (Math.random() < 0.5) {
      next.stats.happiness = clampStat(next.stats.happiness + randInt(-1, 1));
    }
    if (age > 60 && crossedNewYear) {
      next.stats.health = clampStat(next.stats.health - randInt(1, 3));
      next.stats.looks = clampStat(next.stats.looks - 1);
    }
  }

  const newLogs: LogItem[] = [];
  const pushLog = (text: string, tone: LogItem['tone'] = 'normal', pendingChoice?: InlineChoiceData) => {
    newLogs.push({
      id: `log_${age}_${months}_${Math.random().toString(36).slice(2, 7)}`,
      age,
      months,
      text,
      tone,
      pendingChoice,
    });
  };

  // Long-term Smoking / Drinking / Drugs Addiction effects every +5 MONTHS
  next.consecutiveSmokes = 0;
  processTraitsAndAddictionTurn(next);
  const familyTurnResult = processFamilyLifeTurn(next, Math.random, periodMonths);
  if (familyTurnResult.playerPaidCents > 0) {
    next.totalExpensesCents = (next.totalExpensesCents ?? 0) + familyTurnResult.playerPaidCents;
  }
  if (next.familyLife?.household) {
    next.householdArrearsCents = next.familyLife.household.arrearsCents;
  }
  const humanityTurnResult = stepHumanityTurn(next, periodMonths);
  for (const deadNpc of humanityTurnResult.deaths) {
    pushLog(
      `${agePrefix}: 🕊️ ${deadNpc.fullName} (${deadNpc.relationToPlayer}) passed away at age ${deadNpc.deathAgeYears ?? '?'}.`,
      'bad'
    );
  }
  stepLivingEconomy(next, periodMonths);
  const smokeLvl = next.smokingAddiction ?? 0;
  const drinkLvl = next.alcoholAddiction ?? 0;
  const drugLvl = next.drugAddiction ?? 0;
  if (smokeLvl >= 15 || drinkLvl >= 15 || drugLvl >= 15) {
    const healthDrain = Math.min(9, Math.ceil((smokeLvl + drinkLvl + drugLvl * 1.4) / 35));
    const smartsDrain = Math.min(4, Math.ceil((smokeLvl + drinkLvl + drugLvl) / 45));
    const habitCost = Math.max(
      0,
      Math.min(
        next.money,
        (smokeLvl >= 15 ? 30 : 0) + (drinkLvl >= 15 ? 45 : 0) + (drugLvl >= 15 ? 70 : 0)
      )
    );
    next.stats.health = clampStat(next.stats.health - healthDrain);
    next.stats.smarts = clampStat(next.stats.smarts - smartsDrain);
    if (smokeLvl >= 20) next.schoolBonus = Math.max(-40, (next.schoolBonus ?? 0) - 2);
    next.money -= habitCost;
    if (smokeLvl >= 20 || drinkLvl >= 20 || drugLvl >= 20) {
      pushLog(
        `${agePrefix}: 🚬 Addiction craving drained -${healthDrain} Health, -${smartsDrain} Smarts${
          habitCost > 0 ? `, and ${formatRand(habitCost)}` : ''
        }`,
        'bad'
      );
    }
    if (age >= 15 && drugLvl >= 75 && Math.random() < 0.14) {
      next.alive = false;
      next.stats.health = 0;
      next.deathCause = 'Fatal drug & alcohol overdose';
      pushLog(`${agePrefix}: You died 💀 (${next.deathCause})`, 'bad');
      next.logs = [...next.logs, ...newLogs];
      if (next.worldState) {
        next.worldState = advanceWorldStateOnce(next.worldState, { monthsAdvanced: periodMonths });
      }
      return { state: next, hasChoice: false };
    }
  }

  // Prison Time Progression (when jailed — Serve Time / +6 MONTHS deducts actual periodMonths)
  let freeMonthsThisTurn = periodMonths;
  if (next.prison?.inPrison) {
    const p = ensurePrisonDetails(next.prison);
    const facility = p.facilityName ?? 'Kgosi Mampuru';

    // Clear 1-month hospital or solitary hold after serving a step
    const clearedHospital = (p.hospitalMonthsLeft ?? 0) > 0;
    const clearedSolitary = (p.solitaryMonthsLeft ?? 0) > 0;
    if (clearedHospital) p.hospitalMonthsLeft = Math.max(0, (p.hospitalMonthsLeft ?? 1) - 1);
    if (clearedSolitary) p.solitaryMonthsLeft = Math.max(0, (p.solitaryMonthsLeft ?? 1) - 1);

    if (p.lastEscapeAttemptAgeYear !== age) {
      p.lastEscapeAttemptAgeYear = age;
      p.escapeAttemptsThisYear = 0;
    }

    const servedBefore = p.monthsServed ?? 0;
    p.monthsServed = p.isLifeSentence
      ? servedBefore + periodMonths
      : Math.min(p.sentenceMonths, servedBefore + periodMonths);
    const servedThisTurn = Math.max(0, p.monthsServed - servedBefore);
    if (!p.isLifeSentence && p.monthsServed >= p.sentenceMonths) {
      freeMonthsThisTurn = Math.max(0, periodMonths - servedThisTurn);
    } else {
      freeMonthsThisTurn = 0;
    }

    // BitLife Good / Bad Behaviour sentence adjustments on GROW Age
    if (!p.isLifeSentence) {
      if (p.conduct >= 80) {
        p.monthsServed = Math.min(p.sentenceMonths, (p.monthsServed ?? 0) + 2);
        newLogs.push({
          id: `log_bgood_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: Good behaviour: Sentence reduced by 2 extra months.`,
          tone: 'good',
        });
      } else if (p.conduct <= 20) {
        p.sentenceMonths += 6;
        newLogs.push({
          id: `log_bbad_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: Bad behaviour: 6 months added to sentence.`,
          tone: 'bad',
        });
      }
    }

    p.tunnelDaysProgress = (p.tunnelDaysProgress ?? 0) + (p.prisonJob === 'Laundry' ? 15 : 10);
    if (p.isLifeSentence || p.sentenceMonths >= 300) {
      p.gangStorylineFailed = true;
    }

    const remainingMonths = p.isLifeSentence
      ? 300
      : Math.max(0, p.sentenceMonths - p.monthsServed);
    p.yearsLeft = remainingMonths <= 0 ? 0 : Math.ceil(remainingMonths / 12);

    next.stats.happiness = clampStat(next.stats.happiness - (p.conduct >= 75 ? 2 : 4));
    next.stats.health = clampStat(next.stats.health - (clearedSolitary ? 4 : 2));

    if (Array.isArray(next.revengeThreats) && next.revengeThreats.length > 0) {
      next.revengeThreats = next.revengeThreats.map((rt) => ({
        ...rt,
        meter: Math.max(10, rt.meter - 10),
      }));
    }

    if (!p.isLifeSentence && remainingMonths <= 0) {
      const doneCharge = p.charge;
      const studiedInside = p.didPrisonCourse;
      const leftoverCommissary = p.commissaryMoney ?? 0;
      next.prison = null;
      next.hasCriminalRecord = true;
      next.exConWatch = true;
      next.exConUnemployedMonths = 0;
      next.isFugitive = false;
      next.fugitiveDanger = 0;
      next.money += leftoverCommissary;
      next.stats.health = clampStat(Math.max(10, next.stats.health - 10));
      next.stats.happiness = clampStat(next.stats.happiness + 18);
      if (studiedInside) next.stats.smarts = clampStat(next.stats.smarts + 8);
      newLogs.push({
        id: `log_rel_${Date.now()}`,
        age,
        months,
        text: `${agePrefix}: 🕊️ Released from ${facility} Prison after serving your sentence for ${doneCharge}! (+${formatRand(leftoverCommissary)} commissary cash, +18 Happiness${studiedInside ? ', +8 Smarts' : ''}).`,
        tone: 'milestone',
      });
    } else {
      // Every 1 year (12 months served), trigger a Parole Hearing
      const yearsServedNow = Math.floor(p.monthsServed / 12);
      if (yearsServedNow > (p.lastParoleYearChecked ?? 0)) {
        p.lastParoleYearChecked = yearsServedNow;
        const baseOdds = p.conduct >= 75 ? 68 : p.conduct >= 55 ? 42 : 16;
        const eduBonus = p.prisonEducation === 'Prison Degree' ? 14 : p.prisonEducation === 'Prison GED' ? 8 : 0;
        const riotPenalty = (p.riotsJoined ?? 0) * 10;
        const lifePenalty = p.isLifeSentence ? 22 : 0;
        const odds = Math.max(5, Math.min(90, baseOdds + eduBonus + (next.hasPoliceFriend ? 12 : 0) - riotPenalty - lifePenalty));
        if (p.conduct >= 60) {
          p.commissaryMoney = (p.commissaryMoney ?? 0) + 200;
          newLogs.push({
            id: `log_pbonus_${Date.now()}`,
            age: next.age,
            months: next.months,
            text: `${agePrefix}: 💰 +R200 Commissary for good behaviour (Behaviour ${p.conduct}%).`,
            tone: 'good',
          });
        }
        p.pendingParoleHearing = { yearNumber: yearsServedNow, odds };
      }

      // Interactive inmate / gang / boss events when serving time
      const bigJoe = p.inmates?.find((i) => i.id === 'big_joe');
      const boss = p.inmates?.find((i) => i.id === 'prison_boss');
      const isFirstServe = p.monthsServed <= periodMonths;

      if (!p.pendingParoleHearing && !p.pendingBigJoeEvent && (isFirstServe || (!p.hasProtection && bigJoe?.status !== 'Friend' && Math.random() < 0.28))) {
        p.pendingBigJoeEvent = {
          message: 'New fish, give me your food or I beat you',
        };
      } else if (!p.pendingParoleHearing && !p.pendingGangOrder && p.prisonGang && Math.random() < 0.3) {
        const rival = p.prisonGang === 'Numbers Gang' ? 'Americans' : 'Numbers Gang';
        p.pendingGangOrder = {
          rivalGang: rival,
          description: `Your ${p.prisonGang} captains ordered you to attack a ${rival} heavyweight in the yard right now!`,
        };
      } else if (
        !p.pendingParoleHearing &&
        !p.pendingBossJob &&
        (boss?.status === 'Friend' || boss?.status === 'Protector') &&
        Math.random() < 0.3
      ) {
        const bossJob = pick([
          {
            id: 'smuggle_phones',
            title: 'Smuggle Burner Phones',
            description: 'Prison Boss wants you to hide 2 contraband phones in the laundry basket during shift check.',
          },
          {
            id: 'collect_debt',
            title: 'Collect Canteen Debt',
            description: 'Prison Boss ordered you to shake down a debtor in Block B for his commissary balance.',
          },
        ]);
        p.pendingBossJob = bossJob;
      } else if (p.staySolo && !p.hasProtection && Math.random() < 0.25) {
        next.stats.health = clampStat(Math.max(5, next.stats.health - 10));
        p.lastEventText = '⚠️ Walking solo is dangerous — 2 inmates cornered you in the shower block (-10 Health)!';
      }

      const leftDisplay = formatPrisonSentenceLeft(p);
      const statusSuffix = clearedHospital
        ? ' Released from Prison Hospital back to your cell.'
        : clearedSolitary
        ? ' Released from Solitary Confinement.'
        : '';

      if (!p.lastEventText || (!clearedHospital && !clearedSolitary && Math.random() < 0.6)) {
        const randomEvents = [
          `Served ${periodMonths} month${periodMonths === 1 ? '' : 's'} in ${facility}. ${p.warderName ?? 'Warder Nkosi'} ran morning cell inspection.`,
          `Small Thabo shared canteen stories while ${p.prisonBossName ?? 'Prison Boss'} watched the yard.`,
          `Lights out at 21:00 in ${facility} (${p.securityLevel} Security).${statusSuffix}`,
        ];
        p.lastEventText = `${pick(randomEvents)} (Sentence Left: ${leftDisplay})`;
      } else if (statusSuffix) {
        p.lastEventText = `${statusSuffix.trim()} (Sentence Left: ${leftDisplay})`;
      }

      newLogs.push({
        id: `log_pris_${Date.now()}`,
        age,
        months,
        text: `${agePrefix}: 🔒 Served ${periodMonths} month${periodMonths === 1 ? '' : 's'} in ${facility} (${leftDisplay} left on ${p.charge}).`,
        tone: 'bad',
      });

      // Trigger Inside Prison Storylines (#1 to #10)
      let insideStoryTriggered = false;
      const insideStory = pickNextPrisonStoryline({
        inPrison: true,
        isExCon: false,
        unemployedMonths: 0,
        backToCrimeActive: false,
        completedNumbers: next.completedPrisonStorylines ?? [],
        lastEventId: next.lastEventId,
      });
      if (insideStory) {
        insideStoryTriggered = true;
        next.lastEventId = insideStory.id;
        const storyDesc = renderPrisonStoryDescription(insideStory, {
          playerGender: next.gender,
          partnerName: next.partner,
        });
        pushLog(`${agePrefix}: ${insideStory.emoji} ${storyDesc}`, 'normal', {
          eventKey: insideStory.id,
          title: insideStory.title,
          emoji: insideStory.emoji,
          storyText: storyDesc,
          choices: insideStory.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }

      if (
        !familyTurnResult.householdBilled &&
        age >= 18 &&
        next.livingPlaceId &&
        next.livingPlaceId !== 'parents_free' &&
        next.livingPlaceId !== 'homeless'
      ) {
        const prisonPlace = getLivingPlace(next.livingPlaceId);
        const isLivingInOwnedHomePrison =
          Boolean(next.primaryResidenceHouseUid) &&
          (next.ownedHouses ?? []).some((h) => h.uid === next.primaryResidenceHouseUid) &&
          !next.hasActiveRentalLease;
        const ownsHomeOutrightPrison =
          isLivingInOwnedHomePrison && next.livingPlaceId !== 'parents_paid';
        const rentMultPrison = next.worldState
          ? computeWorldModifiers(next.worldState).rentCostMultiplier
          : 1;
        const monthlyRentPrison = ownsHomeOutrightPrison
          ? 0
          : Math.round(prisonPlace.monthlyRent * rentMultPrison);
        const prisonRentCents = randsToCents(monthlyRentPrison) * periodMonths;
        const prisonRentRands = centsToWholeRands(prisonRentCents);
        next.money -= prisonRentRands;
        next.totalExpensesCents = (next.totalExpensesCents ?? 0) + prisonRentCents;
        next.lastBillReceipt = {
          id: `bill_prison_${Date.now()}`,
          age,
          months,
          periodIncome: 0,
          monthlyIncome: 0,
          livingName: prisonPlace.name,
          rent: prisonRentRands,
          groceries: 0,
          transport: 0,
          totalBills: prisonRentRands,
          moneyAfter: next.money,
          wentIntoDebt: next.money < 0,
          jobCoversRent: false,
          landlordWarning: '🔒 Imprisoned: contractual housing continues; groceries & commute suspended.',
        };
        if (prisonRentRands > 0) {
          pushLog(
            `${agePrefix}: 🔒 Contractual housing in prison (${prisonPlace.name}): -${formatRand(
              prisonRentRands
            )} (groceries & commute suspended). Left: ${formatRand(next.money)}.`,
            next.money < 0 ? 'bad' : 'normal'
          );
        }
      }
      if (next.stats.health <= 0) {
        next.alive = false;
        next.stats.health = 0;
        next.deathCause = `Collapsed inside ${facility} Prison`;
      }
      if (crossedNewYear && !newLogs.some((item) => item.age === next.age)) {
        pushLog(`${agePrefix}: Another year passed in custody.`, 'normal');
      }
      if (next.lastBillReceipt) {
        next.lastBillReceipt.age = next.age;
        next.lastBillReceipt.months = next.months;
      }
      next.logs = [...next.logs, ...newLogs];
      if (next.worldState) {
        next.worldState = advanceWorldStateOnce(next.worldState, { monthsAdvanced: periodMonths });
      }
      stepLifePathCycle(next, { allowMovieEvent: false });
      syncAchievements(next);
      return { state: next, hasChoice: insideStoryTriggered };
    }
  }

  // Active Course / Qualification Progression (+5 months)
  if (next.activeCourse && !next.prison?.inPrison) {
    next.activeCourse.monthsCompleted += periodMonths;
    if (next.activeCourse.monthsCompleted >= next.activeCourse.durationMonths) {
      const qualDef = next.activeCourse.qualificationId
        ? getQualificationById(next.activeCourse.qualificationId)
        : undefined;
      const courseDef = getCourseById(next.activeCourse.courseId);

      if (qualDef) {
        const qSet = new Set(next.completedQualifications ?? []);
        qSet.add(qualDef.id);
        next.completedQualifications = Array.from(qSet);
        if (qualDef.grantsLegacyCourseId) {
          const cSet = new Set(next.completedCourses ?? []);
          cSet.add(qualDef.grantsLegacyCourseId);
          next.completedCourses = Array.from(cSet);
        }
        if (qualDef.tier === 'bachelor' || qualDef.tier === 'honours' || qualDef.tier === 'masters' || qualDef.tier === 'phd') {
          next.matricTier = 'BACHELOR';
          if (!next.universityDegree) next.universityDegree = qualDef.name;
        } else if (qualDef.tier === 'diploma' && next.matricTier !== 'BACHELOR') {
          next.matricTier = 'DIPLOMA';
        }
      } else {
        const completedSet = new Set(next.completedCourses ?? []);
        completedSet.add(next.activeCourse.courseId);
        next.completedCourses = Array.from(completedSet);
      }

      const boost = qualDef?.smartsBoost ?? courseDef?.smartsBoost ?? 8;
      next.stats.smarts = clampStat(next.stats.smarts + boost);
      next.stats.happiness = clampStat(next.stats.happiness + 10);
      newLogs.push({
        id: `log_course_${Date.now()}`,
        age,
        months,
        text: `${agePrefix}: 🎓 Graduated! Earned "${next.activeCourse.name}" (+${boost} Smarts). New SA careers unlocked in Job tab!`,
        tone: 'milestone',
      });
      next.activeCourse = null;
    } else {
      newLogs.push({
        id: `log_study_${Date.now()}`,
        age,
        months,
        text: `${agePrefix}: 📚 Studied ${next.activeCourse.name} (${next.activeCourse.monthsCompleted}/${next.activeCourse.durationMonths} months complete).`,
        tone: 'good',
      });
    }
  }

  // Police Friend Raid Warning Perk
  if (next.hasPoliceFriend && (next.gang || next.job?.sector === 'Criminal' || (next.streetCred ?? 0) >= 55) && Math.random() < 0.22) {
    newLogs.push({
      id: `log_baba_warn_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: 🚨 Officer Baba Sithole texted you: "My laaitie, lay low this weekend — SAPS Tactical unit is sweeping your block!"`,
      tone: 'good',
    });
  }

  // Gambling addiction urge check
  if ((next.gamblingAddiction ?? 0) >= 35 && Math.random() < 0.3) {
    next.stats.happiness = clampStat(next.stats.happiness - 5);
    newLogs.push({
      id: `log_gamble_urge_${Date.now()}`,
      age,
      months,
      text: `${agePrefix}: 🎰 Gambling urges hit hard (${next.gamblingAddiction}% addicted). Happiness -5.`,
      tone: 'bad',
    });
  }

  // Pending Job Callback (2/3 interview result resolves next Age Up)
  if (next.pendingJobCallback && !next.prison?.inPrison) {
    const cb = next.pendingJobCallback;
    next.pendingJobCallback = null;
    const cbJob = EXPANDED_SA_JOBS.find((j) => j.id === cb.jobId);
    if (cbJob && !next.job && isJobEligible(next, cbJob) && Math.random() < 0.55) {
      const hiredRes = pickJob(next, cbJob);
      if (hiredRes.ok && hiredRes.state.job) {
        next.job = hiredRes.state.job;
        next.jobsHeld = hiredRes.state.jobsHeld;
        next.unemployedAgeUpsOutside = 0;
        next.jobLossEvictionPending = false;
        next.workPerformance = 70;
        next.bossName = cb.bossName;
        next.bossMood = 'Happy';
        next.coworkers = buildCoworkersForJob(cbJob.sector);
        next.stats.happiness = clampStat(next.stats.happiness + 18);
        newLogs.push({
          id: `log_cb_yes_${Date.now()}`,
          age,
          months,
          text: `${agePrefix}: 📞 CALLBACK HIRED!! ${cb.bossName} called back: "We'd love you as ${cbJob.title}!" (+18 Happiness) 💼🎉`,
          tone: 'milestone',
        });
      }
    } else if (cbJob) {
      next.stats.happiness = clampStat(next.stats.happiness - 6);
      newLogs.push({
        id: `log_cb_no_${Date.now()}`,
        age,
        months,
        text: `${agePrefix}: 📩 HR Email from ${cb.bossName}: "Thank you for interviewing for ${cbJob.title}, unfortunately we moved forward with another candidate." (-6 Happiness)`,
        tone: 'bad',
      });
    }
  }

  // Contacts individual stats, Health, Mental Health & Mood evolution on Age Up
  if (Array.isArray(next.contacts) && next.contacts.length > 0) {
    const yearsElapsed = Math.max(0.5, periodMonths / 12);
    next.contacts = next.contacts.map((c) => {
      if (c.alive === false) return c;
      const baseProfile = ensureNpcIndividualStats(c, age);
      const npcAge = Math.max(0, age + (c.ageOffset ?? 0));
      const evolved = ageUpNpcProfile(baseProfile, npcAge, c.gender, yearsElapsed);

      const rem = typeof c.angryMonthsRemaining === 'number' ? c.angryMonthsRemaining - periodMonths : 0;
      let nextMood: CharacterMood = normalizeCharacterMood(evolved.mood);
      let nextRem = c.angryMonthsRemaining;
      if (normalizeCharacterMood(c.mood) === 'Angry' && typeof c.angryMonthsRemaining === 'number') {
        if (rem <= 0) {
          nextMood = normalizeCharacterMood(evolved.mood);
          nextRem = 0;
        } else {
          nextMood = 'Angry';
          nextRem = rem;
        }
      }
      const pers = c.personality ?? 'Normal';
      return {
        ...c,
        health: evolved.coreStats.health,
        looks: evolved.coreStats.looks,
        mood: nextMood,
        angryMonthsRemaining: nextRem,
        traitsLabel: evolved.traitTags.join(' · '),
        speechLine: stylizeNpcDialogueForStats(getCharacterVoiceLine(c.name, pers, nextMood), evolved),
        npcStats: evolved,
      };
    });
    if (age > 13 && Math.random() < 0.24) {
      const fam = pick(
        next.contacts.filter((c) => c.alive !== false && (c.group === 'Parents' || c.group === 'Extended' || c.group === 'Siblings'))
      );
      if (fam) {
        const helpChance = fam.npcStats ? getNpcMoneyHelpChance(fam.npcStats) : 0.45;
        const giftAmt = fam.status >= 65 && Math.random() < helpChance ? randInt(100, 450) : 0;
        if (giftAmt > 0) {
          next.money += giftAmt;
          fam.status = clampStat(fam.status + 3);
          newLogs.push({
            id: `log_fam_${Date.now()}`,
            age,
            months,
            text: `${agePrefix}: 📞 ${fam.relation} (${fam.name}) checked in and eWallet'd you ${formatRand(giftAmt)} for groceries & data! ❤️`,
            tone: 'good',
          });
        } else {
          newLogs.push({
            id: `log_fam_${Date.now()}`,
            age,
            months,
            text: `${agePrefix}: 💬 ${fam.relation} (${fam.name}) sent a WhatsApp voice note asking how Pretoria is treating you.`,
            tone: 'normal',
          });
        }
      }
    }
  }

  // Pending Freelance Gig payout on + Age
  if (next.pendingFreelanceGig && !next.prison?.inPrison) {
    const gig = next.pendingFreelanceGig;
    next.pendingFreelanceGig = null;
    const hours = gig.id === 'lawn_mower' ? 7 : randInt(4, 10);
    const earned = gig.hourlyRate * hours;
    next.money += earned;
    next.stats.happiness = clampStat(next.stats.happiness + 4);
    next.stats.health = clampStat(next.stats.health - 1);
    const clientLine =
      gig.id === 'lawn_mower'
        ? `A jockey named Brad hired you as a lawn mower for ${hours} hours. Earnings ${formatRand(earned)}`
        : `${pick(['Mrs. Dlamini', 'A local shop owner', 'Mr. Botha', 'Coach Themba'])} hired you as a ${gig.title.toLowerCase()} for ${hours} hours. Earnings ${formatRand(earned)}`;
    pushLog(`${agePrefix} - 💼 ${clientLine}`, 'good');
  }

  // Salary payout for the period step (Teen 13+, Youth 16-18, Adult 18+) — paused while in prison
  let periodPayEarned = 0;
  let periodGrossSalaryEarned = 0;
  let periodMusicRoyalties = 0;
  let payeTaxDeducted = 0;
  let payeEffectivePct = 0;
  if (next.musicCareer && freeMonthsThisTurn > 0) {
    const musTick = tickMusicCareerAgeUp(next.musicCareer, {
      age,
      musicFame: next.musicFame ?? 0,
      money: next.money,
      monthsElapsed: freeMonthsThisTurn,
    });
    next.musicCareer = musTick.nextCareer;
    next.musicFame = musTick.nextFame;
    if (musTick.moneyDelta !== 0) {
      next.money += musTick.moneyDelta;
    }
    for (const line of musTick.logLines) {
      pushLog(`${agePrefix}: 🎵 ${line}`, 'normal');
    }
    const isCurrentlyIndieJob = Boolean(next.job && next.job.sector === 'Music' && next.job.monthlySalary === 0);
    if (!isCurrentlyIndieJob && next.musicCareer.releases.length > 0 && !next.prison?.inPrison) {
      const catRoy = settleMusicPeriodRoyalties(next.musicCareer, {
        fame: next.musicFame ?? 0,
        months: freeMonthsThisTurn,
      });
      next.musicCareer = catRoy.nextCareer;
      if (catRoy.royaltiesZar > 0) {
        periodMusicRoyalties += catRoy.royaltiesZar;
        next.money += catRoy.royaltiesZar;
        next.lifetimeEarningsCents = (next.lifetimeEarningsCents ?? 0) + randsToCents(catRoy.royaltiesZar);
        next.financialLedger = [
          createLedgerEntry(
            age,
            months,
            'Music Royalties & Gigs',
            `Catalog royalties (${catRoy.newStreams.toLocaleString('en-ZA')} streams)`,
            catRoy.royaltiesZar,
            next.money
          ),
          ...(next.financialLedger ?? []).slice(0, 140),
        ];
        pushLog(
          `${agePrefix}: 🎶 Catalog streaming royalties: +${formatRand(catRoy.royaltiesZar)} (${catRoy.newStreams.toLocaleString('en-ZA')} streams).`,
          'good'
        );
      }
    }
  }
  if (age >= 13 && next.job && !next.prison?.inPrison && freeMonthsThisTurn > 0) {
    const monthsWorked = prevAge >= 13 ? freeMonthsThisTurn : Math.max(1, Math.min(freeMonthsThisTurn, months || freeMonthsThisTurn));
    const isIndependentMusic = next.job.sector === 'Music' && next.job.monthlySalary === 0;
    const isFarmerSelfEmployed = next.job.id === 'farmer' && next.job.monthlySalary === 0;
    let rawPeriodPay = next.job.monthlySalary * monthsWorked;
    if (isFarmerSelfEmployed) {
      // Farmer earns income on harvest in Farming Hub, not fixed monthly salary.
      rawPeriodPay = 0;
    } else if (isIndependentMusic) {
      // Independent musicians NEVER receive a fixed monthly salary: earn via bookings & streaming royalties
      rawPeriodPay = 0;
      const musicCareer = next.musicCareer ?? createInitialMusicCareer();
      const royaltyRes = settleMusicPeriodRoyalties(musicCareer, {
        fame: next.musicFame ?? 10,
        months: monthsWorked,
      });
      next.musicCareer = royaltyRes.nextCareer;
      if (royaltyRes.royaltiesZar > 0) {
        periodMusicRoyalties = royaltyRes.royaltiesZar;
        next.money += royaltyRes.royaltiesZar;
        next.lifetimeEarningsCents = (next.lifetimeEarningsCents ?? 0) + randsToCents(royaltyRes.royaltiesZar);
        next.financialLedger = [
          createLedgerEntry(
            age,
            months,
            'Music Royalties & Gigs',
            `${royaltyRes.newStreams.toLocaleString('en-ZA')} streams royalty payout`,
            royaltyRes.royaltiesZar,
            next.money
          ),
          ...(next.financialLedger ?? []).slice(0, 140),
        ];
        pushLog(
          `${agePrefix}: 🎶 Collected ${formatRand(royaltyRes.royaltiesZar)} in streaming royalties (${royaltyRes.newStreams.toLocaleString('en-ZA')} streams).`,
          'good'
        );
      }
    } else if (next.job.isRandomPay) {
      rawPeriodPay = 0;
      for (let m = 0; m < monthsWorked; m++) {
        rawPeriodPay +=
          next.job.id === 'influencer'
            ? (Math.random() < 0.2 ? 1500 : randInt(3000, 15000))
            : randInt(Math.round(next.job.monthlySalary * 0.6), Math.round(next.job.monthlySalary * 1.6));
      }
    }
    const worldAdjustedPay = Math.round(rawPeriodPay * worldMods.salaryMultiplier);
    periodGrossSalaryEarned = worldAdjustedPay;
    const payeMult = activeWorld.government.policies.payeTaxMultiplier ?? 1;
    const payeRes = calculatePayeForPeriod(worldAdjustedPay, monthsWorked, payeMult);
    payeTaxDeducted = payeRes.tax;
    payeEffectivePct = payeRes.effectivePct;

    // Realistic SA payroll deductions: UIF (1% capped at R177.12/mo) + GEPF (7.5% emp / 13% er for public sector)
    const uifMonthlyCap = 177.12;
    const avgMonthlyGross = monthsWorked > 0 ? worldAdjustedPay / monthsWorked : 0;
    const uifEmp = Math.round(Math.min(uifMonthlyCap, avgMonthlyGross * 0.01) * monthsWorked);
    const uifEr = uifEmp;
    const sectorLow = (next.job.sector ?? '').toLowerCase();
    const titleLow = (next.job.title ?? '').toLowerCase();
    const placeLow = (next.job.workplace ?? '').toLowerCase();
    const isPublicSector =
      sectorLow.includes('public') ||
      sectorLow.includes('gov') ||
      sectorLow.includes('education') ||
      sectorLow.includes('health') ||
      titleLow.includes('teacher') ||
      titleLow.includes('police') ||
      titleLow.includes('soldier') ||
      titleLow.includes('nurse') ||
      titleLow.includes('doctor') ||
      placeLow.includes('saps') ||
      placeLow.includes('sandf') ||
      placeLow.includes('department of') ||
      placeLow.includes('hospital') ||
      placeLow.includes('municipality');
    const gepfEmp = isPublicSector ? Math.round(worldAdjustedPay * 0.075) : 0;
    const gepfEr = isPublicSector ? Math.round(worldAdjustedPay * 0.13) : 0;

    periodPayEarned = Math.max(0, Math.round(worldAdjustedPay - payeTaxDeducted - uifEmp - gepfEmp));

    next.uifTotalEmployee = (next.uifTotalEmployee ?? 0) + uifEmp;
    next.uifTotalEmployer = (next.uifTotalEmployer ?? 0) + uifEr;
    if (isPublicSector) {
      next.gepfTotalEmployee = (next.gepfTotalEmployee ?? 0) + gepfEmp;
      next.gepfTotalEmployer = (next.gepfTotalEmployer ?? 0) + gepfEr;
      if (!next.gepfMemberNumber) {
        next.gepfMemberNumber = `GEPF-${String(Math.floor(10000000 + Math.random() * 89999999))}`;
      }
    }

    if (crossedNewYear) {
      next.ytdGrossIncome = worldAdjustedPay;
      next.ytdPayePaid = payeTaxDeducted;
      next.ytdUifPaid = uifEmp;
      next.ytdGepfPaid = gepfEmp;
      next.leaveDaysRemaining = 21;
    } else {
      next.ytdGrossIncome = (next.ytdGrossIncome ?? 0) + worldAdjustedPay;
      next.ytdPayePaid = (next.ytdPayePaid ?? 0) + payeTaxDeducted;
      next.ytdUifPaid = (next.ytdUifPaid ?? 0) + uifEmp;
      next.ytdGepfPaid = (next.ytdGepfPaid ?? 0) + gepfEmp;
    }

    if (worldAdjustedPay > 0) {
      const slipRecord = {
        id: `slip_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        age,
        months,
        periodLabel: `Age ${age} · Month ${months}`,
        employer: next.job.workplace || next.job.sector || 'South African Employer',
        jobTitle: next.job.title,
        monthsCovered: monthsWorked,
        grossPay: worldAdjustedPay,
        payeTax: payeTaxDeducted,
        uifEmployee: uifEmp,
        uifEmployer: uifEr,
        gepfEmployee: gepfEmp,
        gepfEmployer: gepfEr,
        isPublicSector,
        netPay: periodPayEarned,
      };
      next.payslipHistory = [slipRecord, ...(next.payslipHistory ?? []).slice(0, 35)];
    }

    next.money += periodPayEarned;
    if (periodPayEarned > 0) {
      next.lifetimeEarningsCents = (next.lifetimeEarningsCents ?? 0) + randsToCents(periodPayEarned);
      next.financialLedger = [
        createLedgerEntry(age, months, 'Salary', `${next.job.title} net pay (${monthsWorked} mo)`, periodPayEarned, next.money),
        ...(next.financialLedger ?? []).slice(0, 140),
      ];
      // Also reflect salary on the primary bank statement if the player owns an account
      if (next.bankAccounts && next.bankAccounts.length > 0) {
        const primary = next.bankAccounts[0];
        next.bankTransactions = [
          ...(next.bankTransactions ?? []),
          {
            id: `tx_sal_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            accountId: primary.id,
            bankName: primary.bankName,
            type: 'deposit' as const,
            amount: periodPayEarned,
            balanceAfter: primary.balance,
            note: `PAYROLL: ${next.job.title} (${monthsWorked}mo Net)`,
            age,
            months,
          },
        ].slice(-120);
      }
    }
    next.jobMonthsWorked = (next.jobMonthsWorked ?? 0) + monthsWorked;
    next.workPerformance = clampStat((next.workPerformance ?? 65) + randInt(-3, 5));
    if (Math.random() < 0.35) {
      next.bossMood = pick(['Happy', 'Strict', 'Stressed', 'Happy']);
    }
    if (!next.bossName) {
      next.bossName = pick(SA_BOSS_NAMES);
    }
    if (!next.coworkers || next.coworkers.length === 0) {
      next.coworkers = buildCoworkersForJob(next.job.sector);
    }

    // Monthly Review: Low performance or angry boss risks a warning (3 fails = FIRED!)
    if ((next.workPerformance ?? 65) < 42 || (next.bossMood === 'Angry' && Math.random() < 0.45)) {
      next.jobWarnings = (next.jobWarnings ?? 0) + 1;
      if (next.jobWarnings >= 3) {
        const lostTitle = next.job.title;
        next.job = null;
        next.jobWarnings = 0;
        next.workHardCountSincePromo = 0;
        next.timesFired = (next.timesFired ?? 0) + 1;
        next.stats.happiness = clampStat(next.stats.happiness - 22);
        pushLog(
          `${agePrefix}: 📦 FIRED!! After 3 failed monthly boss reviews, ${next.bossName} fired you from ${lostTitle}! (-22 Happiness)`,
          'bad'
        );
      } else {
        pushLog(
          `${agePrefix}: ⚠️ Monthly Review Failed! ${next.bossName} gave you Warning ${next.jobWarnings}/3 for low performance (${next.workPerformance}%).`,
          'bad'
        );
      }
    }

    if (crossedNewYear && next.job) {
      pushLog(
        periodPayEarned > 0
          ? `${agePrefix}: Salary! Earned ${formatRand(periodPayEarned)} net (${monthsWorked} mo as ${next.job.title}${
              payeTaxDeducted > 0 ? `, SARS PAYE -${formatRand(payeTaxDeducted)}` : ''
            }) 💰`
          : `${agePrefix}: Quiet algorithm stretch as ${next.job.title} 📱`,
        periodPayEarned > 0 ? 'good' : 'normal'
      );
    }

    // Batch 1 Job Notification event
    const jNot = next.job ? pickJobNotificationForJob(next.job.id) : null;
    if (jNot && Math.random() < 0.35) {
      if (jNot.moneyDelta) next.money = next.money + jNot.moneyDelta;
      if (jNot.happinessDelta) next.stats.happiness = clampStat(next.stats.happiness + jNot.happinessDelta);
      newLogs.push({
        id: `log_jn_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        age,
        months,
        text: `${agePrefix}: [${jNot.title}] ${jNot.text}`,
        tone: jNot.tone,
      });
    }
  }

  // Ex-Con Jobless Duration Tracker
  if (next.job) {
    next.exConUnemployedMonths = 0;
  } else if ((next.exConWatch || next.hasCriminalRecord) && !next.prison?.inPrison && age >= 18) {
    next.exConUnemployedMonths = (next.exConUnemployedMonths ?? 0) + periodMonths;
  }

  // Gang period cut payout
  if (next.gang && age >= 13) {
    const gangCut = next.gang.weeklyMoney;
    next.money += gangCut;
    next.streetCred = clampStat((next.streetCred ?? 10) + 2);
    pushLog(
      `${agePrefix}: ${next.gang.name} paid your crew cut of ${formatRand(gangCut)} (+2 Street Cred) 😈`,
      'good'
    );
  }

  // Owned Shops / Businesses Monthly Economy P&L, construction ticks, wholesale deliveries & interactive Business Drama
  const corpRate = activeWorld.government.policies.corporateTaxRate ?? 0.27;
  const vatRate = activeWorld.government.policies.vatRate ?? 0.15;
  const hasOperationalShop = (next.ownedShops ?? []).some((s) => s.isBuilt !== false);
  const canCheckDrama =
    hasOperationalShop && !next.prison?.inPrison && !next.pendingBusinessDrama && next.alive;
  const willTriggerDramaThisTurn =
    canCheckDrama &&
    typeof next.businessDramaTurnsUntilNext === 'number' &&
    next.businessDramaTurnsUntilNext <= 1;

  const { grossBizProfit, bizTaxDeducted, netBizProfit } = processOwnedBusinessesTurn(next, {
    periodMonths,
    worldRevenueMult: worldMods.businessRevenueMultiplier,
    corpTaxRate: corpRate,
    agePrefix,
    suppressRandomEvents: willTriggerDramaThisTurn,
  });
  if (netBizProfit > 0) {
    next.lifetimeEarningsCents = (next.lifetimeEarningsCents ?? 0) + randsToCents(netBizProfit);
  }

  if (canCheckDrama) {
    maybeTriggerBusinessDrama(next);
  }
  if (hasOperationalShop && !next.prison?.inPrison && !next.pendingBusinessDrama && !next.pendingBusinessWar && next.alive) {
    maybeTriggerBusinessWarEvent(next);
  }
  if (next.alive && !next.prison?.inPrison) {
    processBrokerAndAuditTurn(next);
  }

  const totalPeriodTax = payeTaxDeducted + bizTaxDeducted;
  if (totalPeriodTax > 0) {
    next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + totalPeriodTax;
    next.lastTaxReceipt = {
      age,
      months,
      grossSalary: periodGrossSalaryEarned,
      payeTax: payeTaxDeducted,
      grossBusinessProfit: grossBizProfit,
      businessTax: bizTaxDeducted,
      totalTaxPaid: totalPeriodTax,
      effectivePayePct: payeEffectivePct,
      corporateRatePct: Math.round(corpRate * 100),
      vatRatePct: Math.round(vatRate * 100),
    };
    next.financialLedger = [
      createLedgerEntry(age, months, 'Taxes (SARS)', `PAYE & Corporate Tax Assessment`, -totalPeriodTax, next.money),
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
  }

  // Recompute 168-Hour Weekly Time Budget & apply Fatigue / Burnout consequences
  const currentStudyMode: StudyCommitmentMode =
    next.collegeState
      ? 'full_time_university'
      : next.activeCourse
      ? next.activeCourse.qualificationId
        ? next.studyMode && next.studyMode !== 'none'
          ? next.studyMode
          : 'part_time_evening'
        : 'short_course'
      : age >= 6 && age <= 18 && !next.schoolDroppedOut
      ? 'full_time_university'
      : 'none';
  next.studyMode = currentStudyMode;
  const weeklyBudget = computeWeeklyTimeBudget({
    age,
    jobHoursPerWeek: next.job?.hoursPerWeek ?? 0,
    studyMode: currentStudyMode,
    prison: Boolean(next.prison?.inPrison),
  });
  next.weeklyTimeBudget = weeklyBudget;
  if (weeklyBudget.fatigueRisk === 'burnout') {
    next.stats.health = clampStat(next.stats.health - 6);
    next.stats.happiness = clampStat(next.stats.happiness - 7);
    if (next.job) next.workPerformance = clampStat((next.workPerformance ?? 65) - 6);
    pushLog(`${agePrefix}: 😫 Burnout Warning (${weeklyBudget.workHours + weeklyBudget.studyHours}h/wk Work+Study) — Health -6, Happiness -7.`, 'bad');
  } else if (weeklyBudget.fatigueRisk === 'high') {
    next.stats.happiness = clampStat(next.stats.happiness - 2);
  }

  // Reset per-period adult responsible play wager counter
  if (next.miniGameStats) {
    next.miniGameStats.adultDailyWageredTokens = 0;
  }

  // Political office term countdown
  if (next.politicalOffice && crossedNewYear) {
    next.politicalOffice.termYearsLeft = Math.max(0, next.politicalOffice.termYearsLeft - 1);
    if (next.politicalOffice.termYearsLeft === 0) {
      pushLog(
        `${agePrefix}: 🏛️ Your elected term as ${next.politicalOffice.title} concluded! Run for re-election or higher office in Politics.`,
        'milestone'
      );
      next.politicalOffice = null;
    }
  }

  // Advance SA Bank Accounts interest & loan installments once per Age-Up
  if ((next.bankAccounts?.length ?? 0) > 0 || (next.bankLoans?.length ?? 0) > 0) {
    const bankStep = stepBankingPeriod(next, periodMonths);
    if (bankStep.interestEarned > 0 || bankStep.loanPaid > 0) {
      pushLog(
        `${agePrefix}: 🏦 Bank Update — Savings Interest: +${formatRand(bankStep.interestEarned)}${
          bankStep.loanPaid > 0 ? `, Loan Repaid: -${formatRand(bankStep.loanPaid)}` : ''
        }`,
        'normal'
      );
    }
  }

  // Mrs. Naidoo Bank Office Loan Debt overdue rule: -30 Happiness every age-up until paid back!
  if ((next.officeBankDebt ?? 0) > 0 && age >= 16) {
    next.stats.happiness = clampStat(next.stats.happiness - 30);
    pushLog(
      `${agePrefix}: 🏦 Bank Office Overdue Loan! You still owe Mrs. Naidoo ${formatRand(
        next.officeBankDebt ?? 0
      )} — Happiness -30 until paid back!`,
      'bad'
    );
  }

  // JSE Stock Market price movement every +6 Months
  const currentPrices = { ...createDefaultStockPrices(), ...(next.stockPrices ?? {}) };
  for (const s of SA_STOCKS) {
    const cur = currentPrices[s.id] ?? s.basePrice;
    const pctShift = (Math.random() * 0.28) - 0.13; // -13% to +15%
    currentPrices[s.id] = Math.max(15, Math.round(cur * (1 + pctShift)));
  }
  next.stockPrices = currentPrices;

  // Living & 6-Month Bills System (Age 18+ once living post-graduation)
  next.lastBillReceipt = null;
  next.lastClassNotice = null;
  let triggeredBillDebtChoice = false;
  if (age < 18) {
    next.livingPlaceId = 'parents_free';
  } else if (
    !familyTurnResult.householdBilled &&
    !(crossedNewYear && age === 18) &&
    next.livingPlaceId &&
    next.livingPlaceId !== 'parents_free'
  ) {
    const place = getLivingPlace(next.livingPlaceId);
    const isLivingInOwnedHome =
      Boolean(next.primaryResidenceHouseUid) &&
      (next.ownedHouses ?? []).some((h) => h.uid === next.primaryResidenceHouseUid) &&
      !next.hasActiveRentalLease;
    const ownsHomeOutright =
      isLivingInOwnedHome &&
      next.livingPlaceId !== 'parents_paid' &&
      next.livingPlaceId !== 'homeless';
    const prisonMonthsThisTurn = Math.max(0, periodMonths - freeMonthsThisTurn);
    const monthlyIncome =
      freeMonthsThisTurn > 0
        ? next.job
          ? Math.round((periodPayEarned + periodMusicRoyalties) / freeMonthsThisTurn)
          : Math.round(netBizProfit / freeMonthsThisTurn) + (next.gang?.weeklyMoney ?? 0)
        : 0;
    // Do NOT charge landlord rent when actually living in an owned home without an active rental lease!
    // Owning a property in another province while renting a flat MUST still pay rent.
    const monthlyRent = ownsHomeOutright ? 0 : Math.round(place.monthlyRent * worldMods.rentCostMultiplier);
    const monthlyGroceries =
      freeMonthsThisTurn > 0
        ? Math.round(Math.max(0, monthlyIncome) * 0.15 * worldMods.groceryCostMultiplier)
        : 0;
    const monthlyTransport =
      freeMonthsThisTurn > 0
        ? next.job
          ? Math.round(500 * worldMods.groceryCostMultiplier)
          : 200
        : 0;

    // Free months charge full recurring expenses; prison months charge contractual rent ONLY (suspend groceries & commute)
    const freeExp =
      freeMonthsThisTurn > 0
        ? calculateRecurringPeriodExpensesCents({
            monthlyRentCents: randsToCents(monthlyRent),
            monthlyGroceriesCents: randsToCents(monthlyGroceries),
            monthlyTransportCents: randsToCents(monthlyTransport),
            elapsedMonths: freeMonthsThisTurn,
          })
        : { periodRentCents: 0, periodGroceriesCents: 0, periodTransportCents: 0, periodTotalCents: 0 };
    const prisonRentCents =
      prisonMonthsThisTurn > 0 && next.livingPlaceId !== 'homeless'
        ? randsToCents(monthlyRent) * prisonMonthsThisTurn
        : 0;

    const monthlyProtection =
      freeMonthsThisTurn > 0 && next.dangerState
        ? getMonthlyProtectionCost(ensureDangerState(next).protection, isHighOfficeSim(next))
        : 0;
    const protectionCents = randsToCents(monthlyProtection) * freeMonthsThisTurn;
    const totalRentCents = freeExp.periodRentCents + prisonRentCents;
    const totalBillsCents = freeExp.periodTotalCents + prisonRentCents + protectionCents;
    const rent = centsToWholeRands(totalRentCents);
    const groceries = centsToWholeRands(freeExp.periodGroceriesCents);
    const transport = centsToWholeRands(freeExp.periodTransportCents);
    const protection = centsToWholeRands(protectionCents);
    const totalBills = centsToWholeRands(totalBillsCents);
    next.money -= totalBills;
    next.totalExpensesCents = (next.totalExpensesCents ?? 0) + totalBillsCents;

    let landlordWarning: string | undefined;
    let jobCoversRent = false;

    if (freeMonthsThisTurn > 0 && next.livingPlaceId === 'homeless') {
      next.stats.health = clampStat(next.stats.health - 20);
      next.stats.happiness = clampStat(next.stats.happiness - 30);
      next.streetCred = clampStat((next.streetCred ?? 10) + 10);
      if (Math.random() < 0.5) {
        if (next.money > 100 && Math.random() < 0.5) {
          const stolen = Math.round(next.money * 0.5);
          next.money -= stolen;
          landlordWarning = `🚨 Mugged on the streets while homeless! Lost ${formatRand(stolen)}.`;
        } else {
          next.stats.health = clampStat(next.stats.health - 10);
          landlordWarning = '🤒 Sleeping in the cold left you sick on the street (-10 extra Health).';
        }
      } else {
        landlordWarning = '⛺ Sleeping homeless drained -20 Health, -30 Happiness (+10 Street Cred).';
      }
    } else if (freeMonthsThisTurn > 0) {
      if (place.happinessDelta !== 0) {
        next.stats.happiness = clampStat(next.stats.happiness + Math.round(place.happinessDelta / 3));
      }
      if (place.healthDelta !== 0) {
        next.stats.health = clampStat(next.stats.health + Math.round(place.healthDelta / 3));
      }
      if (next.job || netBizProfit > 0) {
        next.unemployedAgeUpsOutside = 0;
        next.jobLossEvictionPending = false;
        jobCoversRent = true;
        next.stats.happiness = clampStat(next.stats.happiness + 3);
      } else if (next.livingPlaceId !== 'parents_paid') {
        if (next.jobLossEvictionPending) {
          next.evictionWarnings = (next.evictionWarnings ?? 0) + 1;
          landlordWarning = `🚨 You still have no job after losing your last one! Eviction Warning ${next.evictionWarnings}/3!`;
        } else {
          next.unemployedAgeUpsOutside = (next.unemployedAgeUpsOutside ?? 0) + 1;
          if (next.unemployedAgeUpsOutside >= 2) {
            landlordWarning = '😠 Landlord: "No job for 2 periods — Pay or leave!"';
            next.stats.happiness = clampStat(next.stats.happiness - 8);
          }
        }
      }
    } else if (prisonMonthsThisTurn > 0) {
      landlordWarning = '🔒 Imprisoned: contractual housing continues; groceries & commute suspended.';
    }

    const receipt: BillReceipt = {
      id: `bill_${Date.now()}`,
      age,
      months,
      periodIncome: periodPayEarned + periodMusicRoyalties + netBizProfit + (next.gang?.weeklyMoney ?? 0),
      monthlyIncome,
      livingName: place.name,
      rent,
      groceries,
      transport,
      protection,
      totalBills,
      moneyAfter: next.money,
      wentIntoDebt: next.money < 0,
      jobCoversRent,
      landlordWarning,
    };
    next.lastBillReceipt = receipt;

    if (totalBills > 0 || freeMonthsThisTurn > 0) {
      pushLog(
        `${agePrefix}: 🧾 ${periodMonths} MONTHS BILLS (${place.name}) — Net Income: ${formatRand(monthlyIncome)}/mo, Rent: -${formatRand(
          rent
        )}, Groceries: -${formatRand(groceries)}, Transport: -${formatRand(transport)}, Left: ${formatRand(
          next.money
        )}${jobCoversRent ? ' · 💼 Your job covers your rent!' : ''}${landlordWarning ? ` · ${landlordWarning}` : ''}`,
        next.money < 0 || landlordWarning ? 'bad' : 'normal'
      );
    }

    if ((next.evictionWarnings ?? 0) >= 3 && next.livingPlaceId !== 'homeless') {
      next.livingPlaceId = 'homeless';
      next.evictionWarnings = 0;
      next.jobLossEvictionPending = false;
      next.stats.health = clampStat(next.stats.health - 15);
      next.stats.happiness = clampStat(next.stats.happiness - 25);
      next.stats.smarts = clampStat(next.stats.smarts - 5);
      next.stats.looks = clampStat(next.stats.looks - 10);
      next.reputation = clampStat((next.reputation ?? 50) - 15);
      pushLog(
        `${agePrefix}: 🚨 EVICTED! After 3 eviction warnings you were locked out and became HOMELESS! All stats dropped! ⛺`,
        'bad'
      );
    } else if (next.money < 0 && next.livingPlaceId !== 'homeless') {
      triggeredBillDebtChoice = true;
      const nextWarn = (next.evictionWarnings ?? 0) + 1;
      pushLog(
        `${agePrefix}: 💸 You can't pay rent! Your balance dropped to ${formatRand(next.money)}.`,
        'bad',
        {
          eventKey: 'unpaid_rent_choice',
          title: "You Can't Pay Rent!",
          emoji: '🏚️',
          storyText: `Bills pushed you into debt (${formatRand(next.money)}). Your landlord is knocking at the door!`,
          choices: [
            { id: 'ask_parents', label: 'Ask Parents for help 🙏' },
            { id: 'ask_friend', label: 'Ask Friend 🤝' },
            { id: 'dont_pay', label: `Don't Pay - Eviction Warning ${nextWarn}/3 ⚠️` },
          ],
        }
      );
    }
  }

  if (!next.primarySchool) next.primarySchool = pick(SA_PRIMARY_SCHOOLS);
  if (!next.highSchool) next.highSchool = pickHighSchool(next.gender);
  const primarySchool = next.primarySchool;
  const highSchool = next.highSchool;

  // Real Growing Up School Progression (Grade R -> Grades 1-7 -> Choose High School -> Grades 8-12 -> Varsity)
  let managedSchoolProgress = false;
  if (
    age >= 5 &&
    !next.schoolDroppedOut &&
    !next.prison?.inPrison &&
    !next.collegeState &&
    !next.universityDegree
  ) {
    if (!next.schoolProgress) {
      if (age <= 18) {
        next.schoolProgress = createSchoolProgressForAge(age, null);
        if (next.schoolProgress.currentGrade === 0) {
          pushLog(
            `${agePrefix}: You started Grade R at ${primarySchool} (${next.schoolProgress.classroom}) 🎒`,
            'milestone'
          );
        } else if (next.schoolProgress.currentGrade === 1) {
          pushLog(
            `${agePrefix}: You started Grade 1 at ${primarySchool} (${next.schoolProgress.classroom}) with ${next.schoolProgress.teacher.name} 📚`,
            'milestone'
          );
        }
        managedSchoolProgress = true;
      }
    } else if (next.schoolProgress.currentGrade <= 12) {
      managedSchoolProgress = true;
      const sp = next.schoolProgress;
      if (crossedNewYear) {
        if (sp.currentGrade === 0) {
          sp.currentGrade = 1;
          sp.classroom = getClassroomName(1, sp.chosenHighSchoolId);
          sp.teacher = getTeacherForGrade(1, sp.chosenHighSchoolId);
          sp.gradeEventsSeen = [];
          sp.repeatsInCurrentGrade = 0;
          sp.naughtyActionsThisGrade = 0;
          sp.studyBoostThisGrade = 0;
          pushLog(
            `${agePrefix}: You passed Grade R and started Grade 1 at ${primarySchool} (${sp.classroom}) with ${sp.teacher.name} 🎓`,
            'milestone'
          );
        } else {
          const evalGrade = sp.currentGrade;
          const schoolNameForCard = evalGrade <= 7 ? primarySchool : highSchool;
          const report = evaluateGradeReportCard({
            grade: evalGrade,
            schoolName: schoolNameForCard,
            smarts: next.stats.smarts,
            studyBoost: sp.studyBoostThisGrade,
            naughtyCount: sp.naughtyActionsThisGrade,
            teacher: sp.teacher,
            highSchoolId: sp.chosenHighSchoolId,
            repeatedBefore: sp.repeatsInCurrentGrade,
          });
          next.stats.smarts = clampStat(Math.round(next.stats.smarts * 0.5 + report.average * 0.5));
          sp.lastReportCard = report;
          sp.reportHistory = [...(sp.reportHistory ?? []), report];
          next.pendingReportCard = report;

          if (!report.passed) {
            sp.repeatsInCurrentGrade += 1;
            sp.studyBoostThisGrade = 0;
            sp.naughtyActionsThisGrade = 0;
            sp.gradeEventsSeen = [];
            next.stats.happiness = clampStat(next.stats.happiness - 10);
            pushLog(
              `${agePrefix}: 📉 Report Card: Average ${report.average}% (below 40%) — FAILED Grade ${evalGrade}! You must repeat Grade ${evalGrade} at ${schoolNameForCard}.`,
              'bad'
            );
          } else {
            if (report.topAchiever) {
              next.stats.happiness = clampStat(next.stats.happiness + 20);
              next.money += 200;
              pushLog(
                `${agePrefix}: 🏆 TOP ACHIEVER in Grade ${evalGrade} (${report.average}%)! Happiness +20 & Parents gave you R200!`,
                'milestone'
              );
            }
            if (evalGrade === 7) {
              sp.currentGrade = 8;
              sp.repeatsInCurrentGrade = 0;
              sp.naughtyActionsThisGrade = 0;
              sp.studyBoostThisGrade = 0;
              sp.gradeEventsSeen = [];
              next.pendingHighSchoolSelection = { grade7Average: report.average };
              pushLog(
                `${agePrefix}: 🎓 You passed Grade 7 (${report.average}%) and finished Primary School! Choose your High School now!`,
                'milestone'
              );
            } else if (evalGrade === 12) {
              sp.currentGrade = 13;
              sp.repeatsInCurrentGrade = 0;
              sp.naughtyActionsThisGrade = 0;
              sp.studyBoostThisGrade = 0;
              if (report.average >= 70) {
                next.matricTier = 'BACHELOR';
                if (report.average >= 80 && !next.hasBursary) {
                  next.hasBursary = true;
                  next.money += 15000;
                  pushLog(
                    `${agePrefix}: Matric Distinctions (${report.average}%) from ${highSchool}! Won a R15,000 Bursary & Bachelor's Pass! 🎓💰`,
                    'milestone'
                  );
                } else {
                  pushLog(
                    `${agePrefix}: Matric Results from ${highSchool} (${report.average}%) — Passed with Bachelor's! Varsity is unlocked 🎓`,
                    'milestone'
                  );
                }
              } else {
                next.matricTier = 'DIPLOMA';
                pushLog(
                  `${agePrefix}: Matric Results from ${highSchool} (${report.average}%) — Passed with Diploma Pass! 🎓`,
                  'good'
                );
              }
              if (sp.chosenHighSchoolId === 'technical_high') {
                const cSet = new Set(next.completedCourses ?? []);
                cSet.add('course_trades_artisan');
                next.completedCourses = Array.from(cSet);
              }
              const g12Res = graduateGrade12(next);
              next.pendingHighSchoolGrad = false;
              next.pendingGrade12AppsOpen = g12Res.state.pendingGrade12AppsOpen;
              next.pendingGrade12Acceptance = g12Res.state.pendingGrade12Acceptance;
              next.pendingPostMatricCatalog = g12Res.state.pendingPostMatricCatalog;
              next.applicationStatus = g12Res.state.applicationStatus;
              next.grade12Applications = g12Res.state.grade12Applications;
              next.appliedCourse = g12Res.state.appliedCourse;
              next.appliedUniversity = g12Res.state.appliedUniversity;
              if (!g12Res.hasApplications) {
                pushLog(
                  `${agePrefix}: Qualifications are now available! Choose a degree, diploma or trade.`,
                  'milestone'
                );
              }
            } else {
              const nextGrade = evalGrade + 1;
              sp.currentGrade = nextGrade;
              sp.classroom = getClassroomName(nextGrade, sp.chosenHighSchoolId);
              sp.teacher = getTeacherForGrade(nextGrade, sp.chosenHighSchoolId);
              sp.repeatsInCurrentGrade = 0;
              sp.naughtyActionsThisGrade = 0;
              sp.studyBoostThisGrade = 0;
              sp.gradeEventsSeen = [];
              if (nextGrade === 12 && !next.grade12AppsPopupShown) {
                next.pendingGrade12AppsOpen = true;
                next.grade12AppsPopupShown = true;
              }
              pushLog(
                `${agePrefix}: Passed Grade ${evalGrade} (${report.average}%) and started Grade ${nextGrade} (${sp.classroom}) with ${sp.teacher.name} 📚`,
                'good'
              );
            }
          }
        }
      }
    }
  }

  // Fallback school milestone logs when schoolProgress is not managing the grade
  if (crossedNewYear && !managedSchoolProgress && !next.schoolProgress) {
    if (age === 5) {
      pushLog(`${agePrefix}: You started Grade R at ${primarySchool} 🎒`, 'milestone');
    } else if (age === 6) {
      pushLog(`${agePrefix}: You passed Grade R! 🎓`, 'good');
    } else if (age >= 7 && age <= 11) {
      const prevGrade = age - 6;
      const newGrade = age - 5;
      pushLog(`${agePrefix}: You passed Grade ${prevGrade} and started Grade ${newGrade} at ${primarySchool} 📚`, 'good');
    } else if (age === 12) {
      pushLog(`${agePrefix}: You passed Grade 6! 🎓`, 'good');
    } else if (age === 13) {
      pushLog(`${agePrefix}: You passed Grade 7 and finished Primary School! 🎓`, 'milestone');
    } else if (age >= 14 && age <= 16) {
      const prevGrade = age - 6;
      const newGrade = age - 5;
      pushLog(`${agePrefix}: You passed Grade ${prevGrade} and moved up to Grade ${newGrade} at ${highSchool} 📚`, 'good');
    } else if (age === 17) {
      if (!next.grade12AppsPopupShown) {
        next.pendingGrade12AppsOpen = true;
        next.grade12AppsPopupShown = true;
      }
      pushLog(`${agePrefix}: You passed Grade 11 and entered Grade 12 — Matric Year at ${highSchool}! 🎓`, 'milestone');
    } else if (age === 18) {
      const gradeInfo = getSchoolGradesInfo(next);
      if (next.schoolDroppedOut) {
        next.matricTier = 'FAILED';
        pushLog(`${agePrefix}: You dropped out before Matric — find entry jobs in the Job tab or hustle! 💼`, 'bad');
      } else if (gradeInfo.score >= 70) {
        next.matricTier = 'BACHELOR';
        if (gradeInfo.score >= 80 && !next.hasBursary) {
          next.hasBursary = true;
          next.money += 15000;
          pushLog(
            `${agePrefix}: Matric Distinctions (${gradeInfo.letter}) from ${highSchool}! You won a R15,000 Bursary & Bachelor's Pass 🎓💰`,
            'milestone'
          );
        } else {
          pushLog(`${agePrefix}: Matric Results from ${highSchool} are in — You passed with Bachelor's! Top jobs are now unlocked in the Job tab 🎓`, 'milestone');
        }
      } else if (gradeInfo.score >= 50) {
        next.matricTier = 'DIPLOMA';
        pushLog(`${agePrefix}: Matric Results from ${highSchool} are in — You passed with a Diploma! New jobs are unlocked in the Job tab 🎓`, 'good');
      } else {
        next.matricTier = 'FAILED';
        pushLog(`${agePrefix}: Matric Results from ${highSchool} are in — You failed Matric 😢 You can still find entry jobs in the Job tab.`, 'bad');
      }
    }
  }

  // Health === 0 or Age >= 100 death
  if (next.stats.health <= 0 || age >= 100) {
    next.alive = false;
    next.stats.health = 0;
    next.deathCause = age >= 100 ? 'Old Age' : pickRandomDeathCause(age);
    pushLog(`${agePrefix}: You died 💀 (${next.deathCause})`, 'bad');
    next.logs = [...next.logs, ...newLogs];
    return { state: next, hasChoice: false };
  }

  let hasChoice = triggeredBillDebtChoice;

  // Active University / College Progression (1 year per GROW Age when isStudying = true)
  let justGraduatedHigherEd = false;
  if (crossedNewYear && next.isStudying && next.enrolledSchool && !next.prison?.inPrison) {
    const yrCost = Math.max(0, next.enrolledAnnualCost ?? 0);
    const totalYrs = Math.max(1, next.enrolledTotalYears ?? 4);
    const finishedYr = Math.max(1, next.enrolledYear ?? 1);
    const prevRem = typeof next.yearsRemaining === 'number' ? next.yearsRemaining : totalYrs;
    const newRem = Math.max(0, prevRem - 1);
    const paidExternally =
      next.enrolledSchoolId === 'university' &&
      (next.universityPaymentMethod === 'parents' ||
        next.universityPaymentMethod === 'scholarship' ||
        next.universityPaymentMethod === 'nsfas_loan' ||
        next.universityPaymentMethod === 'bursary');

    if (yrCost > 0 && !paidExternally) {
      next.money -= yrCost;
    }

    // Annual bursary stipend credit (for active university students funded by an awarded bursary)
    const activeBursaryStipend =
      next.enrolledSchoolId === 'university' &&
      next.universityPaymentMethod === 'bursary' &&
      next.awardedBursary &&
      next.awardedBursary.annualStipend > 0
        ? next.awardedBursary.annualStipend
        : 0;
    if (activeBursaryStipend > 0 && next.awardedBursary) {
      next.money += activeBursaryStipend;
      pushLog(
        `${agePrefix}: ${next.awardedBursary.shortCode} bursary paid my annual stipend (+${formatRand(activeBursaryStipend)}).`,
        'good'
      );
    }

    // Track SRC term year if holding office at university
    if (next.enrolledSchoolId === 'university' && next.srcRole) {
      next.srcTermYears = (next.srcTermYears ?? 0) + 1;
    }

    if (newRem <= 0) {
      justGraduatedHigherEd = true;
      const gradSchoolName = next.enrolledSchool;
      const gradSchoolId = next.enrolledSchoolId;
      const gradMajor = next.enrolledMajor;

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
      if (gradSchoolId === 'university' && next.srcRole) {
        pushLog(
          `${agePrefix}: My term as SRC ${next.srcRole} ended upon graduation.`,
          'normal'
        );
        next.srcRole = null;
        next.srcTermYears = 0;
      }
      next.collegeState = null;
      next.pendingCollegeLifeMenu = false;

      next.stats.smarts = clampStat(next.stats.smarts + 12);
      next.stats.happiness = clampStat(next.stats.happiness + 12);

      const done = new Set(next.completedCourses ?? []);
      const doneQuals = new Set(next.completedQualifications ?? []);
      const edSet = new Set(next.completedHigherEd ?? []);

      if (gradSchoolId === 'community_college') {
        next.completedCommunityCollege = true;
        if (next.matricTier === 'NONE' || next.matricTier === 'FAILED') {
          next.matricTier = 'DIPLOMA';
        }
      } else if (gradSchoolId === 'university') {
        next.universityDegree = gradMajor || gradSchoolName;
        next.matricTier = 'BACHELOR';
        const matchedQual = QUALIFICATIONS_100.find(
          (q) => q.name.toLowerCase() === (gradMajor || gradSchoolName).toLowerCase()
        );
        if (matchedQual) {
          doneQuals.add(matchedQual.id);
          if (matchedQual.grantsLegacyCourseId) done.add(matchedQual.grantsLegacyCourseId);
        }
      } else if (gradSchoolId) {
        edSet.add(gradSchoolId);
        const sDef = BITLIFE_EDUCATION_SCHOOLS.find((s) => s.id === gradSchoolId);
        if (sDef?.unlockCourseId) done.add(sDef.unlockCourseId);
        if (sDef?.unlockQualId) doneQuals.add(sDef.unlockQualId);
      }

      next.completedCourses = Array.from(done);
      next.completedQualifications = Array.from(doneQuals);
      next.completedHigherEd = Array.from(edSet);

      pushLog(
        gradSchoolId === 'university' && gradMajor
          ? `${agePrefix}: I graduated from University with ${gradMajor}!`
          : `${agePrefix}: I graduated from ${gradSchoolName}! (+12 Smarts, +12 Happiness) 🎓`,
        'milestone'
      );
      syncDynamicClass(next);
      syncAchievements(next);
    } else {
      next.yearsRemaining = newRem;
      next.enrolledYear = Math.min(totalYrs, finishedYr + 1);
      if (next.collegeState) {
        next.collegeState.clicksDone = finishedYr * 2;
      }
      pushLog(
        `${agePrefix}: I completed Year ${finishedYr} of ${totalYrs} in ${next.enrolledSchool}.${
          yrCost > 0 && !paidExternally ? ` (Tuition: -${formatRand(yrCost)})` : ''
        }`,
        'good'
      );
    }
  } else if (next.collegeState && !next.isStudying && !next.prison?.inPrison) {
    next.collegeState.clicksDone += 1;
    const cs = next.collegeState;
    if (cs.clicksDone >= cs.totalClicks) {
      justGraduatedHigherEd = true;
      next.collegeState = null;
      next.pendingCollegeLifeMenu = false;
      if (cs.type === 'university') {
        next.universityDegree = cs.programName;
        next.matricTier = 'BACHELOR';
        next.stats.smarts = clampStat(next.stats.smarts + 15);
        next.stats.happiness = clampStat(next.stats.happiness + 12);
        const done = new Set(next.completedCourses ?? []);
        const doneQuals = new Set(next.completedQualifications ?? []);
        if (cs.programName === 'Business') {
          done.add('course_commerce_ca');
          doneQuals.add('bsc_bcom_accounting');
        }
        if (cs.programName === 'Computer Science') {
          done.add('course_it_bootcamp');
          doneQuals.add('bsc_comp_sci');
        }
        if (cs.programName === 'Law') {
          done.add('course_law_llb');
          doneQuals.add('bach_llb_law');
        }
        if (cs.programName === 'Medicine') {
          doneQuals.add('bach_mbchb_medicine');
        }
        if (cs.programName === 'Biology') {
          doneQuals.add('hc_auxiliary_nursing');
        }
        if (cs.programName === 'Nursing') {
          done.add('course_nursing');
          doneQuals.add('bach_bnurs');
        }
        if (cs.programName === 'Psychology') {
          done.add('course_education_bed');
          doneQuals.add('bach_ba_psychology');
        }
        const matchedQual = QUALIFICATIONS_100.find(
          (q) => q.name.toLowerCase() === cs.programName.toLowerCase()
        );
        if (matchedQual) {
          doneQuals.add(matchedQual.id);
          if (matchedQual.grantsLegacyCourseId) done.add(matchedQual.grantsLegacyCourseId);
        }
        next.completedCourses = Array.from(done);
        next.completedQualifications = Array.from(doneQuals);
        next.pendingCollegeGradModal = {
          kind: 'university',
          program: cs.programName,
          smartsGain: 15,
        };
        pushLog(
          `${agePrefix} - You graduated with a degree in ${cs.programName}! (+15 Smarts) 🎓`,
          'milestone'
        );
      } else {
        next.completedCommunityCollege = true;
        next.collegeDiploma = cs.programName;
        if (next.matricTier === 'NONE' || next.matricTier === 'FAILED') {
          next.matricTier = 'DIPLOMA';
        }
        next.stats.smarts = clampStat(next.stats.smarts + 8);
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        const done = new Set(next.completedCourses ?? []);
        done.add('course_hospitality');
        done.add('course_trades_artisan');
        done.add('course_transport_pdp');
        next.completedCourses = Array.from(done);
        next.pendingCollegeGradModal = {
          kind: 'college',
          program: cs.programName,
          smartsGain: 8,
        };
        pushLog(`${agePrefix} - You got your Diploma! (${cs.programName}, +8 Smarts) 📜`, 'milestone');
      }
    } else {
      next.pendingCollegeLifeMenu = true;
      pushLog(
        `${agePrefix} - Attended ${cs.type === 'university' ? 'University' : 'College'} (${cs.programName} · Term ${cs.clicksDone}/${cs.totalClicks}) 📚`,
        'good'
      );
    }
  }

  // Legacy Age 18 High School Graduation Choice Pop-up (only when schoolProgress didn't manage it)
  if (
    !next.schoolProgress &&
    crossedNewYear &&
    age === 18 &&
    !next.collegeState &&
    !next.universityDegree
  ) {
    const g12Res = graduateGrade12(next);
    next.pendingHighSchoolGrad = false;
    next.pendingGrade12AppsOpen = g12Res.state.pendingGrade12AppsOpen;
    next.pendingGrade12Acceptance = g12Res.state.pendingGrade12Acceptance;
    next.pendingPostMatricCatalog = g12Res.state.pendingPostMatricCatalog;
    next.applicationStatus = g12Res.state.applicationStatus;
    next.grade12Applications = g12Res.state.grade12Applications;
    next.appliedCourse = g12Res.state.appliedCourse;
    next.appliedUniversity = g12Res.state.appliedUniversity;
    if (!g12Res.hasApplications) {
      pushLog(
        `${agePrefix}: Qualifications are now available! Choose a degree, diploma or trade.`,
        'milestone'
      );
    }
  }

  // Age 19+ Living Situation Choice if still on free parents housing (3 outcomes: Charge Rent, Kick Out, Free Stay)
  if (
    crossedNewYear &&
    age >= 19 &&
    !hasChoice &&
    !next.pendingHighSchoolGrad &&
    !next.pendingGrade12Acceptance &&
    !next.pendingPostMatricCatalog &&
    !next.pendingReportCard &&
    !next.pendingHighSchoolSelection &&
    !next.pendingCollegeLifeMenu &&
    !justGraduatedHigherEd &&
    !next.seenEvents.includes('grad_housing_checked') &&
    (!next.schoolProgress || next.schoolProgress.currentGrade >= 13) &&
    (!next.livingPlaceId || next.livingPlaceId === 'parents_free')
  ) {
    hasChoice = true;
    next.seenEvents.push('grad_housing_checked');
    const roll = Math.random();
    const outcomeType: 'charge_rent' | 'kick_out' | 'free_stay' =
      roll < 0.34 ? 'kick_out' : roll < 0.68 ? 'charge_rent' : 'free_stay';

    if (outcomeType === 'free_stay') {
      pushLog(
        `${agePrefix}: Your parents say: "Take your time, you can stay at home for free for now!" 🏡`,
        'good',
        {
          eventKey: 'grad_housing_free',
          title: 'Living Situation',
          emoji: '🏡',
          storyText:
            'Your parents sat you down and said: "We know jobs are tough — you can stay at home for free for now."',
          choices: [
            { id: 'stay_free', label: 'Thank Mama & Stay Free 🏡' },
            { id: 'move_out', label: 'Move Out Anyway (Deposit + Rent) 🚚' },
          ],
        }
      );
    } else {
      const kickedOut = outcomeType === 'kick_out';
      pushLog(
        kickedOut
          ? `${agePrefix}: Your parents kicked you out! You need to find a place NOW! 🏠`
          : `${agePrefix}: Your parents say: "You can stay home for now, but pay R500/month to help." 🏠`,
        'milestone',
        {
          eventKey: kickedOut ? 'grad_housing_kicked' : 'grad_housing_offer',
          title: 'Living Situation',
          emoji: '🏠',
          storyText: kickedOut
            ? 'Your parents kicked you out! "You are an adult now — pack your bags and find your own place NOW!"'
            : 'Your parents say: "You can stay home for now, but pay R500/month to help out."',
          choices: [
            { id: 'stay_parents', label: 'Stay with Parents - R500/mo 🏠' },
            { id: 'move_out', label: 'Move Out (Deposit + 1st Month Rent) 🚚' },
            { id: 'beg_stay', label: 'Beg to Stay - Happiness -20 🙏' },
          ],
        }
      );
    }
  }

  if (age < 5) {
    // Realistic Toddler Stage (Ages 0-4): Grow Crawling / Walking / Talking skills, ZERO adult/violence events
    const prevTot = next.toddlerSkills ?? createInitialToddlerSkills(prevAge, prev.months ?? 0);
    const totStep = advanceToddlerSkills(prevTot, {
      crawling: 14,
      walking: age >= 1 ? 14 : 5,
      talking: age >= 1 ? 12 : 4,
    });
    next.toddlerSkills = totStep.skills;
    if (totStep.newlyUnlocked.length > 0) {
      pushLog(`${agePrefix}: 🎉 Toddler Milestone! ${totStep.newlyUnlocked.join(' · ')}`, 'milestone');
    }

    const totScen =
      Math.random() < 0.82
        ? pickGrowingUpScenario({
            age,
            months,
            seenIds: next.seenEvents,
            lastEventId: next.lastEventId,
          })
        : null;

    if (totScen) {
      next.seenEvents.push(totScen.id);
      next.lastEventId = totScen.id;
      hasChoice = true;
      pushLog(`${agePrefix}: ${totScen.description}`, 'normal', {
        eventKey: totScen.id,
        title: totScen.title,
        emoji: totScen.emoji,
        storyText: totScen.description,
        choices: totScen.choices.map((c) => ({ id: c.id, label: c.label })),
      });
    } else {
      const gentleTotPool = MONTHLY_EVENTS.filter(
        (ev) => ev.id.startsWith('tot_') && age >= ev.minAge && age <= ev.maxAge && ev.id !== next.lastEventId
      );
      if (gentleTotPool.length > 0 && Math.random() < 0.65) {
        const ev = pick(gentleTotPool);
        next.seenEvents.push(ev.id);
        next.lastEventId = ev.id;
        hasChoice = true;
        pushLog(`${agePrefix}: ${ev.description}`, 'normal', {
          eventKey: ev.id,
          title: ev.title,
          choices: ev.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      } else {
        const earlyPool = EARLY_YEAR_FLAVOR.filter((f) => age >= f.minAge && age <= f.maxAge);
        const chosen = earlyPool.length > 0 ? pick(earlyPool) : null;
        const line = chosen ? chosen.text : `Growing up fast in ${next.birthplace ?? 'Pretoria'} 🍼`;
        pushLog(`${agePrefix}: ${line}`, chosen ? chosen.tone : 'normal');
      }
    }
  } else if (!next.schoolProgress && crossedNewYear && (age === 6 || age === 12)) {
    hasChoice = true;
    const prompt =
      age === 6
        ? `${agePrefix}: You started Grade 1 (Primary School) at ${primarySchool}! What kind of learner will you be? 📚`
        : `${agePrefix}: Welcome to Grade 7 — your last year of Primary School at ${primarySchool}! How do you want to spend it? 🏫`;
    pushLog(prompt, 'milestone', {
      eventKey: `primary_${age}`,
      choices: [
        { id: 'study', label: 'Study hard 📚' },
        { id: 'sports', label: 'Play sports ⚽' },
        { id: 'naughty', label: 'Be naughty 😈' },
      ],
    });
  } else if (!next.schoolProgress && crossedNewYear && age >= 13 && age <= 17) {
    hasChoice = true;
    const grade = age - 5;
    const prompt =
      age === 13
        ? `${agePrefix}: You started High School in Grade 8 at ${highSchool}! How will you focus this year? 🏫`
        : age === 17
        ? `${agePrefix}: Grade 12 (Matric) begins at ${highSchool}! How will you tackle your Matric year? 🏫`
        : `${agePrefix}: Grade ${grade} begins at ${highSchool}! How will you focus in High School this year? 🏫`;
    pushLog(prompt, 'milestone', {
      eventKey: `highschool_${age}`,
      choices: [
        { id: 'study_hard', label: 'Study hard 📚' },
        { id: 'play_sports', label: 'Play sports / Rugby / Soccer ⚽' },
        { id: 'bunk_classes', label: 'Be naughty / Bunk classes 😈' },
      ],
    });
  } else if (!next.schoolProgress && age === 17 && !crossedNewYear && months >= 6 && !next.seenEvents.includes('matric_exams_17')) {
    next.seenEvents.push('matric_exams_17');
    hasChoice = true;
    pushLog(
      `${agePrefix}: You wrote your Matric exams at ${highSchool}! How did exam season go? 📝`,
      'milestone',
      {
        eventKey: 'matric_exams_17',
        choices: [
          { id: 'cram_papers', label: 'Grind past papers 📚' },
          { id: 'stay_calm', label: 'Stay calm & paced 😌' },
          { id: 'matric_party', label: 'Celebrate early 🎉' },
        ],
      }
    );
  } else if (
    age >= 5 &&
    !(crossedNewYear && (age === 5 || (age === 18 && !next.schoolProgress))) &&
    !next.pendingCollegeLifeMenu &&
    !justGraduatedHigherEd &&
    !next.pendingHighSchoolGrad &&
    !next.pendingReportCard &&
    !next.pendingHighSchoolSelection
  ) {
    const contacts = ensureContacts(next);
    next.contacts = contacts;

    const activeCareerWorld = resolveCareerWorldId(next);
    if (!hasChoice && activeCareerWorld) {
      next.careerWorldMetrics = ensureCareerMetrics(next);
    }

    // Ex-Con Coming Out & Back To Crime Storylines (#11 to #35)
    const isExConLife = Boolean((next.exConWatch || next.hasCriminalRecord) && !next.prison?.inPrison && age >= 18);
    const doneStorylines = next.completedPrisonStorylines ?? [];
    const stealOrStarvePending = isExConLife && !next.job && (next.exConUnemployedMonths ?? 0) >= 5 && !doneStorylines.includes(21);
    if (!hasChoice && isExConLife && (stealOrStarvePending || Math.random() < 0.56)) {
      const pStory = pickNextPrisonStoryline({
        inPrison: false,
        isExCon: true,
        unemployedMonths: next.exConUnemployedMonths ?? 0,
        backToCrimeActive: Boolean(next.backToCrimeUnlocked),
        completedNumbers: doneStorylines,
        lastEventId: next.lastEventId,
      });
      if (pStory) {
        hasChoice = true;
        next.lastEventId = pStory.id;
        const storyDesc = renderPrisonStoryDescription(pStory, {
          playerGender: next.gender,
          partnerName: next.partner,
        });
        pushLog(`${agePrefix}: ${pStory.emoji} ${storyDesc}`, pStory.number === 21 ? 'bad' : 'normal', {
          eventKey: pStory.id,
          title: pStory.title,
          emoji: pStory.emoji,
          storyText: storyDesc,
          choices: pStory.choices
            .filter((c) => !c.requiresMinMoney || next.money >= c.requiresMinMoney)
            .map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    // Scriptwriter Awards Season (SAFTAs / DIFF / Cannes / Oscars), Media & Ratings Events
    if (!hasChoice && !next.prison?.inPrison && next.job && resolveCareerTemplateId(next.job) === 'scriptwriter') {
      const sw = ensureScriptwriterState(next);
      next.scriptwriterStats = sw;
      const swEv = pickScriptwriterAgeUpEvent(sw, age, next.months, next.job.title);
      if (swEv && next.lastEventId !== swEv.eventKey) {
        hasChoice = true;
        next.lastEventId = swEv.eventKey;
        pushLog(`${agePrefix}: ${swEv.emoji} ${swEv.logText}`, 'milestone', {
          eventKey: swEv.eventKey,
          title: swEv.title,
          emoji: swEv.emoji,
          storyText: swEv.storyText,
          choices: swEv.choices,
        });
      }
    }

    // Housing-Specific Event Rule (Parents House strictly ONLY if livingAtHome && age < 21 & not rich adult; Own Place gets Landlord/Agent/Producer/Partner/Neighbour!)
    let playerHousingCat = getPlayerHousingCategory(next.livingPlaceId, next.ownedHouses?.length ?? 0);
    if (age >= 20 && (next.dynamicClass === 'RICH' || next.dynamicClass === 'MILLIONAIRE') && next.livingPlaceId === 'parents_free') {
      next.livingPlaceId = 'one_bed_flat';
      next.livingAtHome = false;
      playerHousingCat = 'Own Place';
    }
    const isActuallyAtHome =
      playerHousingCat === 'Parents House' &&
      (age < 21 && next.livingAtHome !== false);

    if (!hasChoice && !next.prison?.inPrison && age >= 16 && Math.random() < 0.24) {
      if (isActuallyAtHome && next.lastEventId !== 'parent_noise_room') {
        hasChoice = true;
        next.lastEventId = 'parent_noise_room';
        pushLog(
          `${agePrefix}: 🔊 Mom and Dad walked straight into your room making noise while you were trying to rest!`,
          'bad',
          {
            eventKey: 'parent_noise_room',
            title: 'Parents Walked Into Your Room!',
            emoji: '🚪',
            storyText:
              'Mom and Dad opened your bedroom door without knocking and started making noise while you were trying to sleep!',
            choices: [
              { id: 'argue', label: 'Argue with them 🗣️' },
              { id: 'ignore', label: 'Ignore & pull blanket over head 😴' },
              { id: 'leave_house', label: 'Leave the house for fresh air 🚶' },
            ],
          }
        );
      } else if (playerHousingCat === 'Own Place') {
        const adultPool = [
          {
            key: 'adult_landlord_visit',
            title: 'Landlord Knocked at Your Gate',
            emoji: '🏠',
            story: 'Your landlord popped by unannounced complaining about water pressure and a noisy gate latch at your place.',
            choices: [
              { id: 'pay_fix', label: 'Handle it politely & split R450 maintenance cleanly 🤝' },
              { id: 'push_back', label: 'Demand they fix their own building properly 🗣️' },
            ],
          },
          {
            key: 'adult_talent_agent',
            title: 'Talent Agent Called Your Apartment',
            emoji: '💼',
            story: `${next.scriptwriterStats?.agentName ?? 'Your Talent Agent'} buzzed your intercom with an urgent new contract offer on the table!`,
            choices: [
              { id: 'review_deal', label: 'Invite them up & negotiate stronger terms 📈' },
              { id: 'ask_later', label: 'Tell them to email the contract over tonight 📧' },
            ],
          },
          {
            key: 'adult_producer_call',
            title: 'Producer Midnight Script Call',
            emoji: '🎬',
            story: `Producer ${next.bossName ?? 'Mr. Naidoo'} called your flat asking for a punchier Act 3 twist before 8 AM tomorrow!`,
            choices: [
              { id: 'deliver_twist', label: 'Brew rooibos & nail the late-night rewrite (+Bonus) ✍️' },
              { id: 'set_boundary', label: 'Protect sleep & promise clean pages at 9 AM 😴' },
            ],
          },
          {
            key: 'adult_partner_visit',
            title: next.partner ? `${next.partner} Stopped By` : 'Warm Date Night Drop-In',
            emoji: '❤️',
            story: next.partner
              ? `${next.partner} unlocked the gate with takeaway Nando’s and wine to celebrate your quiet evening in your own place.`
              : `Someone you’ve been seeing texted from downstairs holding warm bunny chows at your gate.`,
            choices: [
              { id: 'host_warm', label: 'Open up & enjoy a relaxed night in ❤️' },
              { id: 'rain_check', label: 'Stay focused on personal peace tonight 🕯️' },
            ],
          },
          {
            key: 'adult_neighbour_knock',
            title: 'Neighbour Asked About Load-Shedding Noise',
            emoji: '🔌',
            story: 'Your next-door neighbour knocked smiling apologetically: "Eish, my inverter is buzzing — got an extension lead I could borrow?"',
            choices: [
              { id: 'help_neighbour', label: 'Lend a hand & build good street goodwill 🤝' },
              { id: 'decline_politely', label: 'Sorry, running my laptop right now 🙂' },
            ],
          },
          {
            key: 'parent_phone_call',
            title: 'Dad Is Calling...',
            emoji: '📱',
            story: 'You are chilling peacefully in your own place when your phone buzzes: "Dad is calling...". What do you do?',
            choices: [
              { id: 'answer', label: 'Answer 📞' },
              { id: 'ignore', label: 'Ignore 📵' },
            ],
          },
        ];
        const eligTracker = createAgeUpEventTracker();
        const eligibleAdult = adultPool.filter(
          (ev) =>
            ev.key !== next.lastEventId &&
            isEventEligible(
              next,
              KNOWN_EVENT_TAGS[ev.key] ?? inferEventTagsFromText(ev.key, `${ev.title} ${ev.story}`, 18, 120),
              ev.key,
              eligTracker
            )
        );
        if (eligibleAdult.length > 0) {
          const chosenAdult = eligibleAdult[Math.floor(Math.random() * eligibleAdult.length)];
          const chosenTags =
            KNOWN_EVENT_TAGS[chosenAdult.key] ??
            inferEventTagsFromText(chosenAdult.key, `${chosenAdult.title} ${chosenAdult.story}`, 18, 120);
          next.eventCooldowns = markEventFired(
            next.eventCooldowns,
            chosenTags,
            chosenAdult.key,
            age,
            eligTracker
          );
          hasChoice = true;
          next.lastEventId = chosenAdult.key;
          pushLog(`${agePrefix}: ${chosenAdult.emoji} ${chosenAdult.title}`, 'normal', {
            eventKey: chosenAdult.key,
            title: chosenAdult.title,
            emoji: chosenAdult.emoji,
            storyText: chosenAdult.story,
            choices: chosenAdult.choices,
          });
        }
      }
    }

    // 62% Career World Priority Rule (>=50% of interactions are about your job / lifestyle world!)
    if (!hasChoice && (activeCareerWorld || (next.exConWatch && Math.random() < 0.25)) && Math.random() < 0.62) {
      const careerScen = pickCareerScenario(next);
      if (careerScen) {
        hasChoice = true;
        next.seenEvents.push(careerScen.id);
        next.lastEventId = careerScen.id;
        pushLog(`${agePrefix}: [${careerScen.character.role}] ${careerScen.description}`, 'normal', {
          eventKey: careerScen.id,
          title: careerScen.title,
          emoji: careerScen.emoji,
          storyText: careerScen.description,
          character: buildCareerSituationCharacter(careerScen, next),
          choices: careerScen.choices,
        });
      }
    }

    const crushCooldownReady = !next.partner && next.crushCooldownMonths === 0;

    // Grade-specific Classroom, Teacher & High School Lifestyle Choice Boxes (Grades 1-12)
    if (
      !hasChoice &&
      !crushCooldownReady &&
      next.schoolProgress &&
      next.schoolProgress.currentGrade >= 1 &&
      next.schoolProgress.currentGrade <= 12 &&
      !next.schoolDroppedOut &&
      activeCareerWorld !== 'crime' &&
      Math.random() < 0.72
    ) {
      const growScen = pickGrowingUpScenario({
        age,
        months,
        schoolProgress: next.schoolProgress,
        seenIds: next.schoolProgress.gradeEventsSeen ?? [],
        lastEventId: next.lastEventId,
      });
      if (growScen) {
        hasChoice = true;
        next.schoolProgress.gradeEventsSeen = [...(next.schoolProgress.gradeEventsSeen ?? []), growScen.id];
        next.seenEvents.push(growScen.id);
        next.lastEventId = growScen.id;
        pushLog(`${agePrefix}: [${next.schoolProgress.classroom}] ${growScen.description}`, 'normal', {
          eventKey: growScen.id,
          title: growScen.title,
          emoji: growScen.emoji,
          storyText: growScen.description,
          character: growScen.usesTeacher
            ? buildTeacherSituationCharacter(next.schoolProgress.teacher, age)
            : undefined,
          choices: growScen.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    // Real Family, Friends, Partner/Crush & Street Culture Drama Scenarios
    if (
      !hasChoice &&
      ((crushCooldownReady && age >= 13) || Math.random() < (activeCareerWorld === 'crime' ? 0.42 : 0.62))
    ) {
      const equippedShoes = next.equippedOutfit?.shoesId ? findClothingById(next.equippedOutfit.shoesId) : undefined;
      const ownedShoes = (next.ownedClothing ?? [])
        .map((cid) => findClothingById(cid))
        .find((it) => it?.category === 'Footwear');
      const streetShoesName = equippedShoes?.name ?? ownedShoes?.name ?? null;

      let dramaEv = pickRealLifeDramaScenario({
        age,
        hasPartner: Boolean(next.partner),
        playerGender: next.gender,
        money: next.money,
        ownedClothing: next.ownedClothing ?? [],
        streetShoesName,
        crushReadyAfterBreakup: crushCooldownReady,
        seenEvents: next.seenEvents,
        lastEventId: next.lastEventId,
      });
      if (activeCareerWorld === 'crime' && dramaEv?.id === 'fr_copy_hw') {
        dramaEv = null;
      }
      // Parents CANNOT spawn inside your house when you live in your Own Place!
      if (playerHousingCat === 'Own Place' && dramaEv?.category === 'parent') {
        dramaEv = null;
      }

      if (dramaEv) {
        hasChoice = true;
        next.seenEvents.push(dramaEv.id);
        next.lastEventId = dramaEv.id;

        const matchContactForTarget = (): SocialPerson | undefined => {
          const t = dramaEv!.characterTarget;
          if (t === 'mama') return contacts.find((c) => c.relation.toLowerCase().includes('mama') || c.relation.toLowerCase().includes('mother') || c.name.startsWith('Mama'));
          if (t === 'papa') return contacts.find((c) => c.relation.toLowerCase().includes('papa') || c.relation.toLowerCase().includes('father') || c.name.startsWith('Papa'));
          if (t === 'gogo') return contacts.find((c) => c.relation.toLowerCase().includes('gogo') || c.name.startsWith('Gogo'));
          if (t === 'little_brother') return contacts.find((c) => c.id === 'c_brother' || c.relation.toLowerCase().includes('little brother'));
          if (t === 'big_sister') return contacts.find((c) => c.id === 'c_sister' || c.relation.toLowerCase().includes('big sister'));
          if (t === 'cousin') return contacts.find((c) => c.id === 'c_cousin_2') ?? contacts.find((c) => c.relation.toLowerCase().includes('cousin'));
          if (t === 'friend') return contacts.find((c) => c.group === 'Friends' && c.alive !== false);
          if (t === 'partner') {
            return (
              contacts.find((c) => (c.group === 'Partner' || c.name === next.partner) && canDatePerson(next.gender, c.gender)) ??
              contacts.find((c) => ['girlfriend', 'boyfriend', 'partner', 'spouse'].includes(c.relation.toLowerCase()) && canDatePerson(next.gender, c.gender))
            );
          }
          if (t === 'crush') {
            return contacts.find((c) => c.relation.toLowerCase() === 'crush' && c.alive !== false && canDatePerson(next.gender, c.gender));
          }
          return undefined;
        };

        const matchedContact = matchContactForTarget();
        const fallbackRace = dramaEv.fallbackCharacter.race;
        const resolvedForChar = matchedContact
          ? {
              name: matchedContact.name,
              gender: matchedContact.gender ?? dramaEv.fallbackCharacter.gender,
              race: (matchedContact.race ?? fallbackRace) as 'Black' | 'White' | 'Coloured' | 'Indian' | 'Asian',
              personality: (matchedContact.personality ?? dramaEv.fallbackCharacter.personality) as PersonPersonality,
              ageOffset: matchedContact.ageOffset ?? dramaEv.fallbackCharacter.ageOffset,
              mood:
                next.npcMoodStates?.[normalizeNpcKey(matchedContact.name)]?.mood ??
                matchedContact.mood,
              traitsLabel: matchedContact.traitsLabel,
              speechLine: matchedContact.speechLine,
            }
          : dramaEv.characterTarget === 'crush'
          ? (() => {
              const cGender: Gender = next.gender === 'Male' ? 'Female' : 'Male';
              const cGen = generateSouthAfricanPersonName({ gender: cGender, allowInternational: false });
              return {
                name: cGen.fullName,
                gender: cGender,
                race: cGen.race as 'Black' | 'White' | 'Coloured' | 'Indian' | 'Asian',
                personality: dramaEv.fallbackCharacter.personality,
                ageOffset: 0,
              };
            })()
          : undefined;

        const charSnapshot = buildDramaSituationCharacter(dramaEv, age, resolvedForChar);
        const storyText =
          typeof dramaEv.description === 'function'
            ? dramaEv.description({
                age,
                hasPartner: Boolean(next.partner),
                playerGender: next.gender,
                money: next.money,
                ownedClothing: next.ownedClothing ?? [],
                streetShoesName,
                crushReadyAfterBreakup: crushCooldownReady,
                seenEvents: next.seenEvents,
                lastEventId: next.lastEventId,
              })
            : dramaEv.description;

        pushLog(`${agePrefix}: ${storyText}`, 'normal', {
          eventKey: dramaEv.id,
          contactId: matchedContact?.id,
          contactName: charSnapshot.name,
          title: dramaEv.title,
          emoji: dramaEv.emoji,
          storyText,
          character: charSnapshot,
          choices: dramaEv.choices.map((c) => ({
            id: c.id,
            label: c.label,
            deathRisk: c.deathRisk,
            jailRisk: c.jailRisk,
          })),
        });
      }
    }

    // 30% chance BitLife random pop-up pool (strict eligibility + 3-year fever/illness cooldown)
    if (!hasChoice && Math.random() < 0.3) {
      const blPool: string[] = ['bl_mischief_maker'];
      if (isEventEligible(next, KNOWN_EVENT_TAGS.bl_sickness, 'bl_sickness')) {
        blPool.push('bl_sickness');
      }
      if (isInPrimaryOrHighSchool(next) && activeCareerWorld !== 'crime') {
        blPool.push('bl_bully', 'bl_troublemaker', 'bl_new_friend');
        if (age <= 17) blPool.push('bl_magic_lessons');
      }
      if (age >= 10 && contacts.some((c) => c.group === 'Friends' && c.alive !== false)) {
        blPool.push('bl_unfriended');
      }
      if (age >= 13) {
        blPool.push('bl_freelance_gig');
      }
      const candidates = blPool.filter((id) => id !== next.lastEventId);
      const pickedKey = pick(candidates.length > 0 ? candidates : blPool);
      next.lastEventId = pickedKey;
      hasChoice = true;

      if (pickedKey === 'bl_mischief_maker') {
        pushLog(`${agePrefix} - You're wondering how much trouble you'll get into tonight...`, 'normal', {
          eventKey: 'bl_mischief_maker',
          title: 'Mischief Maker',
          emoji: '😈',
          storyText: "You're wondering how much trouble you'll get into around the neighbourhood...",
          choices: [
            { id: 'cause_trouble', label: 'Cause some trouble' },
            { id: 'ignore', label: 'Ignore' },
          ],
        });
      } else if (pickedKey === 'bl_bully') {
        const bullyName = pick(['Thabo', 'Brad', 'Kieran', 'Bongani', 'Tyler']);
        pushLog(`${agePrefix} - Your classmate ${bullyName} started bullying you at school!`, 'bad', {
          eventKey: 'bl_bully',
          contactName: bullyName,
          title: 'Bully',
          emoji: '😠',
          storyText: `Your classmate ${bullyName} shoved you against the lockers and demanded your lunch money!`,
          choices: [
            { id: 'big_brother', label: 'Tell my big brother' },
            { id: 'do_nothing', label: 'Do nothing' },
            { id: 'report', label: 'Report' },
            { id: 'attack_him', label: 'Attack him' },
          ],
        });
      } else if (pickedKey === 'bl_troublemaker') {
        const tmName = pick(['Jessica', 'Amahle', 'Chantelle', 'Kayla', 'Zanele']);
        pushLog(`${agePrefix} - Your classmate ${tmName} ripped your textbook in half!`, 'bad', {
          eventKey: 'bl_troublemaker',
          contactName: tmName,
          title: 'Troublemaker',
          emoji: '📖',
          storyText: `Your classmate ${tmName} grabbed your favourite textbook right off your desk and ripped it!`,
          choices: [
            { id: 'report', label: 'Report' },
            { id: 'ignore', label: 'Ignore' },
            { id: 'attack', label: 'Attack' },
            { id: 'laugh', label: 'Laugh' },
          ],
        });
      } else if (pickedKey === 'bl_sickness') {
        const sicknessName = pick(['Chicken Pox', 'Cough', 'Whooping Cough', 'Flu']);
        next.activeSickness = sicknessName;
        next.eventCooldowns = markEventFired(
          next.eventCooldowns,
          KNOWN_EVENT_TAGS.bl_sickness,
          'bl_sickness',
          age
        );
        pushLog(`${agePrefix} - You are suffering from ${sicknessName}. 🤒`, 'bad', {
          eventKey: 'bl_sickness',
          sicknessName,
          title: sicknessName,
          emoji: '🤒',
          storyText: `You are suffering from ${sicknessName}. What will you do?`,
          choices: [
            { id: 'see_doctor', label: `See doctor (${formatRand(age < 18 ? 150 : 450)})` },
            { id: 'ignore', label: 'Ignore' },
          ],
        });
      } else if (pickedKey === 'bl_new_friend') {
        const candGender: Gender = Math.random() > 0.5 ? 'Male' : 'Female';
        const candName =
          candGender === 'Male'
            ? pick(['Garth', 'Kyle', 'Lethabo', 'Liam', 'Sipho'])
            : pick(['Hannah', 'Naledi', 'Chloe', 'Palesa', 'Mieke']);
        const candAge = Math.max(5, age + randInt(0, 1));
        const looks = randInt(38, 95);
        const smarts = randInt(35, 95);
        const craziness = randInt(15, 90);
        pushLog(`${agePrefix} - Your classmate ${candName} wants to become friends.`, 'good', {
          eventKey: 'bl_new_friend',
          title: 'New Friend',
          emoji: '🤝',
          storyText: `Your classmate ${candName} wants to become friends with you.`,
          friendCandidate: {
            name: candName,
            gender: candGender,
            race: pick(SA_RACE_LIST),
            age: candAge,
            looks,
            smarts,
            craziness,
          },
          choices: [
            { id: 'accept', label: 'Accept' },
            { id: 'decline', label: 'Decline' },
          ],
        });
      } else if (pickedKey === 'bl_unfriended') {
        const friends = contacts.filter((c) => c.group === 'Friends');
        const target = friends.length > 0 ? pick(friends) : null;
        const fname = target ? target.name : 'Victoria';
        pushLog(`${agePrefix} - Your friend ${fname} has unfriended you.`, 'bad', {
          eventKey: 'bl_unfriended',
          contactId: target?.id,
          contactName: fname,
          title: 'Unfriended',
          emoji: '💔',
          storyText: `Your friend ${fname} has unfriended you out of nowhere.`,
          choices: [
            { id: 'insult', label: 'Insult' },
            { id: 'salvage', label: 'Try to salvage' },
            { id: 'let_go', label: `Let ${target?.gender === 'Male' ? 'him' : 'her'} go` },
          ],
        });
      } else if (pickedKey === 'bl_magic_lessons') {
        pushLog(`${agePrefix} - You see a sign for magic lessons after school.`, 'normal', {
          eventKey: 'bl_magic_lessons',
          title: 'Magic Lessons',
          emoji: '🪄',
          storyText: 'You see a colorful sign for after-school Magic Lessons at the community centre!',
          choices: [
            { id: 'ask_permission', label: 'Ask for permission' },
            { id: 'ignore', label: 'Ignore' },
          ],
        });
      } else if (pickedKey === 'bl_freelance_gig') {
        pushLog(`${agePrefix} - You're looking at your bank account and thinking about extra cash.`, 'normal', {
          eventKey: 'bl_freelance_gig',
          title: 'Freelance Gig',
          emoji: '💵',
          storyText: "You're looking at your bank account and wondering if you should pick up a quick side gig.",
          choices: [
            { id: 'check_gigs', label: 'Check gigs' },
            { id: 'nothing', label: 'Nothing' },
          ],
        });
      }
    }

    const shouldMeetSomeone = !hasChoice && age >= 16 && !next.partner && Math.random() < 0.14;
    if (shouldMeetSomeone) {
      hasChoice = true;
      const crushGender: Gender = next.gender === 'Male' ? 'Female' : 'Male';
      const crushGen = generateSouthAfricanPersonName({ gender: crushGender, allowInternational: true });
      const crushRace: RaceBackground = crushGen.race;
      const first = crushGen.firstName;
      const fullName = crushGen.fullName;
      const spots = ['at Hatfield Square', 'in a taxi queue', 'at Menlyn Mall', 'at a Sunday braai', 'outside the kota stand'];
      pushLog(
        `${agePrefix}: You met ${fullName} ${pick(spots)} and they smiled at you 😊`,
        'milestone',
        {
          eventKey: 'meet_someone',
          crushName: fullName,
          crushGender,
          crushRace,
          choices: [
            { id: 'ask_out', label: `Ask ${first} out ❤️` },
            { id: 'ignore', label: 'Ignore 🚶' },
          ],
        }
      );
    } else if (!hasChoice && age >= 6 && Math.random() < (age >= 10 ? 0.24 : 0.34)) {
      // Trigger a personality-driven choice box ONLY from living, currently relevant contacts (no deceased / ex-teachers!)
      const eligibleContacts = contacts.filter((c) => {
        if (c.alive === false) return false;
        if (isTeacherContact(c)) return isCurrentTeacherContact(next, c);
        return true;
      });
      if (eligibleContacts.length > 0) {
        const person = pick(eligibleContacts);
        const first = person.name.replace(/^(Mr\.|Mrs\.|Ms\.)\s+/i, '').split(' ')[0];
        const pType = person.personality ?? 'Normal';
        const candidateKey =
          pType === 'Feminist'
            ? 'person_feminist_callout'
            : pType === 'Smart'
            ? 'person_smart_group'
            : pType === 'Foolish'
            ? 'person_foolish_group'
            : `person_${pType.toLowerCase().replace(/\s+/g, '_')}`;

        const inSchoolNow = isInPrimaryOrHighSchool(next);
        const inAnyStudyNow = inSchoolNow || isInUniversity(next);
        const smartAllowed = pType !== 'Smart' || inAnyStudyNow;
        const foolishAllowed = pType !== 'Foolish' || (age >= 5 && age <= 17);

        if (next.lastEventId !== candidateKey && smartAllowed && foolishAllowed) {
          hasChoice = true;

          if (pType === 'Feminist') {
            next.lastEventId = 'person_feminist_callout';
            pushLog(
              `${agePrefix}: ${first} called you out in front of everyone for a sexist joke 🗣️`,
              'normal',
              {
                eventKey: 'person_feminist_callout',
                contactId: person.id,
                contactName: person.name,
                title: `${first} Challenged You!`,
                emoji: '🗣️',
                storyText: `${person.name} challenged you right in front of everybody for making a disrespectful joke.`,
                choices: [
                  { id: 'apologize', label: 'Apologize 🙏' },
                  { id: 'argue', label: 'Argue Back 🗣️' },
                ],
              }
            );
          } else if (pType === 'Smart') {
            next.lastEventId = 'person_smart_group';
            const rollSmart = Math.random();
            if (inSchoolNow && rollSmart < 0.32) {
              pushLog(
                `${agePrefix}: ${first} spotted your crib notes and exposed your cheating! 😳`,
                'bad',
                {
                  eventKey: 'person_smart_cheating',
                  contactId: person.id,
                  contactName: person.name,
                  title: 'Exposed by Smart Mate!',
                  emoji: '😳',
                  storyText: `${person.name} caught you peeking at hidden notes and told the teacher.`,
                  choices: [
                    { id: 'own_up', label: 'Own up & study 🙏' },
                    { id: 'ignore_him', label: 'Ignore & stay salty 🙄' },
                  ],
                }
              );
            } else if (rollSmart < 0.66) {
              pushLog(
                `${agePrefix}: ${first} invited you to a sharp study group at the Pretoria library 📚`,
                'good',
                {
                  eventKey: 'person_smart_study_group',
                  contactId: person.id,
                  contactName: person.name,
                  title: 'Study Group Invite',
                  emoji: '📚',
                  storyText: `${person.name} invited you to join their focused study group with snacks & past papers.`,
                  choices: [
                    { id: 'join_group', label: 'Join study group 🧠' },
                    { id: 'skip_group', label: 'Skip & chill instead 📱' },
                  ],
                }
              );
            } else {
              pushLog(
                `${agePrefix}: ${first} offered to help you study so you pass your tests 📚`,
                'good',
                {
                  eventKey: 'person_smart_help',
                  contactId: person.id,
                  contactName: person.name,
                  title: 'Study Help Offer',
                  emoji: '📚',
                  storyText: `${person.name} brought neat revision notes and offered to help you study.`,
                  choices: [
                    { id: 'thank', label: `Thank ${person.gender === 'Female' ? 'her' : 'him'} 😊` },
                    { id: 'ignore', label: 'Ignore & scroll TikTok 📱' },
                  ],
                }
              );
            }
          } else if (pType === 'Foolish') {
            next.lastEventId = 'person_foolish_group';
            const getInTrouble = inSchoolNow && Math.random() < 0.48;
            if (getInTrouble) {
              pushLog(
                `${agePrefix}: ${first} dragged you into trouble with the teacher! 😬`,
                'bad',
                {
                  eventKey: 'person_foolish_trouble',
                  contactId: person.id,
                  contactName: person.name,
                  title: 'Dragged Into Trouble!',
                  emoji: '😬',
                  storyText: `${person.name} pulled a wild stunt and dragged you straight into trouble with the teacher.`,
                  choices: [
                    { id: 'cover', label: 'Cover for them 😅' },
                    { id: 'walk_away', label: 'Tell the truth & walk away 🚶' },
                  ],
                }
              );
            } else {
              pushLog(
                `${agePrefix}: ${first} dared you to bunk and raid ripe mangoes over a wall 🥭`,
                'normal',
                {
                  eventKey: 'person_foolish_dare',
                  contactId: person.id,
                  contactName: person.name,
                  title: `${first}'s Wild Dare`,
                  emoji: '😈',
                  storyText: `${person.name} grinned and dared you to bunk and join their wild scheme.`,
                  choices: [
                    { id: 'join', label: `Join ${person.gender === 'Female' ? 'her' : 'him'} 😈` },
                    { id: 'walk', label: 'Walk away 🚶' },
                  ],
                }
              );
            }
        } else if (pType === 'Street Smart') {
          next.lastEventId = candidateKey;
          pushLog(
            `${agePrefix}: ${first} tipped you off about a smart weekend sneaker hustle 👟`,
            'good',
            {
              eventKey: 'person_streetsmart_hustle',
              contactId: person.id,
              contactName: person.name,
              title: 'Street Smart Hustle',
              emoji: '👟',
              storyText: `${person.name} showed you a quick way to flip clean sneakers for cash.`,
              choices: [
                { id: 'join_hustle', label: 'Join the hustle 💰' },
                { id: 'pass', label: 'Pass on it 🚶' },
              ],
            }
          );
        } else if (pType === 'Aggressive') {
          next.lastEventId = candidateKey;
          pushLog(
            `${agePrefix}: ${first} got fired up and challenged you to settle an argument 🔥`,
            'bad',
            {
              eventKey: 'person_aggressive_clash',
              contactId: person.id,
              contactName: person.name,
              title: `${first} Wants Action`,
              emoji: '🔥',
              storyText: `${person.name} stepped up aggressively and told you not to look away.`,
              choices: [
                { id: 'stand_ground', label: 'Stand your ground 🥊' },
                { id: 'calm_down', label: 'Calm it down 🤝' },
              ],
            }
          );
        } else if (pType === 'Religious') {
          next.lastEventId = candidateKey;
          pushLog(
            `${agePrefix}: ${first} invited you to Sunday youth choir and community lunch ⛪`,
            'good',
            {
              eventKey: 'person_religious_choir',
              contactId: person.id,
              contactName: person.name,
              title: 'Sunday Invite',
              emoji: '⛪',
              storyText: `${person.name} warmly invited you to join Sunday fellowship and lunch.`,
              choices: [
                { id: 'attend', label: 'Go along 😊' },
                { id: 'skip', label: 'Stay home 🛋️' },
              ],
            }
          );
        } else {
          next.lastEventId = candidateKey;
          pushLog(
            `${agePrefix}: ${first} brought warm vetkoek and saved the biggest one for you 😋`,
            'good',
            {
              eventKey: 'person_kind_vetkoek',
              contactId: person.id,
              contactName: person.name,
              title: 'Warm Vetkoek Treat',
              emoji: '😋',
              storyText: `${person.name} smiled and shared fresh hot vetkoek with you.`,
              choices: [
                { id: 'enjoy', label: 'Accept & chill ❤️' },
                { id: 'tip', label: 'Give them R50 back 💵' },
              ],
            }
          );
        }
        }
      }
    }

    if (!hasChoice && age >= 13 && age <= 17 && !next.schoolDroppedOut && next.stats.smarts < 20) {
      hasChoice = true;
      pushLog(
        `${agePrefix}: Your Smarts crashed below 20% — You dropped out of school at Age ${age} 📉`,
        'bad',
        {
          eventKey: 'dropout_trigger_choice',
          title: 'School Drop-Out!',
          emoji: '📉',
          storyText: `The principal called your mama: your Smarts fell below 20% and you dropped out of school at Age ${age}. What will you do now?`,
          choices: [
            { id: 'try_go_back', label: 'Try go back & study 📚' },
            { id: 'stay_hustle', label: 'Stay dropped out & hustle 💰' },
          ],
        }
      );
    }

    // Gang War Choice Box (when player belongs to a gang)
    if (!hasChoice && next.gang && age >= 13 && Math.random() < 0.28) {
      hasChoice = true;
      next.lastEventId = 'gang_war_choice';
      pushLog(
        `${agePrefix}: Rival gang spotted in ${next.gang.territory}! Go to war? 🔥`,
        'bad',
        {
          eventKey: 'gang_war_choice',
          title: 'Rival Gang in Our Hood!',
          emoji: '😈',
          storyText: `Your crew (${next.gang.name}) sent an urgent WhatsApp: "Rival gang is flexing on our corner in ${next.gang.territory}! Go to war?"`,
          choices: [
            { id: 'go_to_war', label: 'Go to war (Turn-based fight) 🔥' },
            { id: 'stay_home', label: 'Stay home (Lose respect) 🏠' },
          ],
        }
      );
    }

    // Boss Event Choice Box ONLY when currently employed
    if (!hasChoice && isEmployed(next) && age >= 13 && Math.random() < 0.24) {
      const bossEv = pick(BOSS_EVENTS);
      if (next.lastEventId !== bossEv.id) {
        hasChoice = true;
        next.lastEventId = bossEv.id;
        pushLog(`${agePrefix}: [${next.job!.title}] ${bossEv.description} ${bossEv.emoji}`, 'normal', {
          eventKey: bossEv.id,
          title: bossEv.title,
          emoji: bossEv.emoji,
          storyText: bossEv.description,
          choices: bossEv.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    // Random Dating Drama or Drug Interaction at Age 13+
    if (!hasChoice && age >= 13 && (next.partner || (next.drugAddiction ?? 0) >= 15) && Math.random() < 0.22) {
      const useDrugPool =
        (next.drugAddiction ?? 0) >= 15 && (Math.random() < 0.5 || !next.partner);
      const scen = useDrugPool ? pick(DRUG_INTERACTIONS) : pick(DATING_DRAMA_EVENTS);
      if (next.lastEventId !== scen.id && (useDrugPool || age >= 16)) {
        hasChoice = true;
        next.lastEventId = scen.id;
        pushLog(`${agePrefix}: ${scen.description} ${scen.emoji}`, 'normal', {
          eventKey: scen.id,
          title: scen.title,
          emoji: scen.emoji,
          storyText: scen.description,
          choices: scen.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    // Batch 1 Structured Job Interaction Check
    if (!hasChoice && age >= 18 && isEmployed(next) && next.job && Math.random() < 0.32) {
      const jInt = pickJobInteractionForJob(next.job.id, next.seenEvents);
      if (jInt && jInt.id !== next.lastEventId) {
        hasChoice = true;
        next.seenEvents.push(jInt.id);
        next.lastEventId = jInt.id;
        pushLog(`${agePrefix}: [${jInt.jobTitle}] ${jInt.description} ${jInt.emoji}`, 'normal', {
          eventKey: jInt.id,
          title: jInt.title,
          emoji: jInt.emoji,
          storyText: jInt.description,
          choices: jInt.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    // 185+ Distinct General SA Interactions Pool (strictly filtered by eligibility tags & illness cooldown)
    if (!hasChoice && Math.random() < 0.44) {
      const saBracket = SA_180_INTERACTIONS.filter(
        (ev) =>
          age >= ev.minAge &&
          age <= ev.maxAge &&
          checkEventEligibility(
            next,
            inferEventTagsFromText(ev.id, `${ev.title} ${ev.description}`, ev.minAge, ev.maxAge),
            ev.id
          ).eligible
      );
      const saNonRepeat = saBracket.filter((ev) => ev.id !== next.lastEventId);
      const saPool = saNonRepeat.length > 0 ? saNonRepeat : saBracket;
      let unseenSa = saPool.filter((ev) => !next.seenEvents.includes(ev.id));
      if (unseenSa.length === 0 && saPool.length > 0) {
        const saIds = new Set(saBracket.map((e) => e.id));
        next.seenEvents = next.seenEvents.filter((id) => !saIds.has(id));
        unseenSa = saPool;
      }
      if (unseenSa.length > 0) {
        const saEv = pick(unseenSa);
        const saTags = inferEventTagsFromText(saEv.id, `${saEv.title} ${saEv.description}`, saEv.minAge, saEv.maxAge);
        next.eventCooldowns = markEventFired(next.eventCooldowns, saTags, saEv.id, age);
        next.seenEvents.push(saEv.id);
        next.lastEventId = saEv.id;
        hasChoice = true;
        pushLog(`${agePrefix}: ${saEv.description} ${saEv.emoji}`, 'normal', {
          eventKey: saEv.id,
          title: saEv.title,
          emoji: saEv.emoji,
          storyText: saEv.description,
          choices: saEv.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    if (!hasChoice) {
      const vLevel = next.violenceLevel ?? 0;
      const violenceChance =
        age >= 15
          ? 0.34 + (vLevel >= 40 ? 0.1 : 0)
          : age >= 13
          ? 0.38 + (vLevel >= 30 ? 0.08 : 0)
          : 0.3;
      const violBracket = SA_VIOLENCE_EVENTS.filter((v) => age >= v.minAge && age <= v.maxAge);
      if (violBracket.length > 0 && Math.random() < violenceChance) {
        const violNonRepeat = violBracket.filter((v) => v.id !== next.lastEventId);
        const violPool = violNonRepeat.length > 0 ? violNonRepeat : violBracket;
        let unseenViol = violPool.filter((v) => !next.seenEvents.includes(v.id));
        if (unseenViol.length === 0) {
          const violIds = new Set(violBracket.map((v) => v.id));
          next.seenEvents = next.seenEvents.filter((id) => !violIds.has(id));
          unseenViol = violPool;
        }
        if (unseenViol.length > 0) {
          const vEv = pick(unseenViol);
          next.seenEvents.push(vEv.id);
          next.lastEventId = vEv.id;
          hasChoice = true;
          pushLog(`${agePrefix}: ${vEv.description}`, 'normal', {
            eventKey: vEv.id,
            title: vEv.title,
            emoji: vEv.emoji,
            storyText: vEv.description,
            character: buildViolenceCharacter(vEv.character, age),
            choices: vEv.choices.map((c) => ({
              id: c.id,
              label: c.label,
              deathRisk: c.deathRisk,
              jailRisk: c.jailRisk,
            })),
          });
        }
      }
    }

    if (!hasChoice && Math.random() < 0.45) {
      const pCls: SocialClassId = next.socialClass ?? 'MIDDLE';
      const clsBracket = SA_CLASS_EVENTS.filter(
        (ev) =>
          age >= ev.minAge &&
          age <= ev.maxAge &&
          ev.allowedClasses.includes(pCls) &&
          checkEventEligibility(
            next,
            KNOWN_EVENT_TAGS[ev.id] ?? inferEventTagsFromText(ev.id, `${ev.title} ${ev.getDescription(pCls)}`, ev.minAge, ev.maxAge),
            ev.id
          ).eligible
      );
      const clsNonRepeat = clsBracket.filter((ev) => ev.id !== next.lastEventId);
      const clsPool = clsNonRepeat.length > 0 ? clsNonRepeat : clsBracket;
      let unseenCls = clsPool.filter((ev) => !next.seenEvents.includes(ev.id));
      if (unseenCls.length === 0 && clsPool.length > 0) {
        const clsIds = new Set(clsBracket.map((e) => e.id));
        next.seenEvents = next.seenEvents.filter((id) => !clsIds.has(id));
        unseenCls = clsPool;
      }
      if (unseenCls.length > 0) {
        const cEv = pick(unseenCls);
        const cTags =
          KNOWN_EVENT_TAGS[cEv.id] ??
          inferEventTagsFromText(cEv.id, `${cEv.title} ${cEv.getDescription(pCls)}`, cEv.minAge, cEv.maxAge);
        next.eventCooldowns = markEventFired(next.eventCooldowns, cTags, cEv.id, age);
        next.seenEvents.push(cEv.id);
        next.lastEventId = cEv.id;
        hasChoice = true;
        // Sandton family / private hospital text only when player actually matches Sandton / medical aid / rich family
        const effectiveCls: SocialClassId =
          cEv.id === 'cls_shared_sick' && pCls === 'RICH' && !matchesSandtonPrivateHospital(next)
            ? 'MIDDLE'
            : pCls;
        const desc = cEv.getDescription(effectiveCls);
        pushLog(`${agePrefix}: ${desc}`, 'normal', {
          eventKey: cEv.id,
          title: cEv.title,
          emoji: cEv.emoji,
          storyText: desc,
          choices: cEv.getChoices(effectiveCls).map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    if (!hasChoice && age >= 10 && Math.random() < 0.65) {
      const fiftyBracket = SA_FIFTY_SITUATIONS.filter(
        (s) =>
          age >= s.minAge &&
          age <= s.maxAge &&
          !(activeCareerWorld === 'crime' && /bully|bullied|school/i.test(`${s.id} ${s.title} ${s.description}`)) &&
          checkEventEligibility(
            next,
            inferEventTagsFromText(s.id, `${s.title} ${s.description}`, s.minAge, s.maxAge),
            s.id
          ).eligible
      );
      const fiftyNonRepeat = fiftyBracket.filter((s) => s.id !== next.lastEventId);
      const fiftyPool = fiftyNonRepeat.length > 0 ? fiftyNonRepeat : fiftyBracket;
      let unseenFifty = fiftyPool.filter((s) => !next.seenEvents.includes(s.id));

      if (unseenFifty.length === 0 && fiftyPool.length > 0) {
        const fiftyIds = new Set(fiftyBracket.map((s) => s.id));
        next.seenEvents = next.seenEvents.filter((id) => !fiftyIds.has(id));
        unseenFifty = fiftyPool;
      }

      if (unseenFifty.length > 0) {
        const sit = pick(unseenFifty);
        next.seenEvents.push(sit.id);
        next.lastEventId = sit.id;
        hasChoice = true;
        const sitProfile = resolveCharacterProfile(
          sit.character.isSelf ? next.name : sit.character.name,
          sit.character.personality
        );
        const npcRecKey = normalizeNpcKey(sit.character.isSelf ? next.name : sit.character.name);
        const persistedMood =
          next.npcMoodStates?.[npcRecKey]?.mood ??
          next.npcMoodStates?.[sitProfile.key]?.mood ??
          sitProfile.defaultMood;
        const charSnapshot: SituationCharacter = sit.character.isSelf
          ? {
              name: next.name,
              gender: next.gender,
              age,
              race: inferRaceFromName(next.name),
              personality: sit.character.personality,
              traitsLabel: sitProfile.immutableTraits,
              mood: persistedMood,
              speechLine: getCharacterVoiceLine(next.name, sit.character.personality, persistedMood),
              appearance: next.appearance,
            }
          : {
              name: sit.character.name,
              gender: sit.character.gender,
              age: Math.max(10, Math.min(90, age + (sit.character.ageOffset ?? 0))),
              race: sit.character.race,
              personality: sit.character.personality,
              traitsLabel: sitProfile.immutableTraits,
              mood: persistedMood,
              speechLine: getCharacterVoiceLine(sit.character.name, sit.character.personality, persistedMood),
              appearance: sit.character.appearance,
            };
        pushLog(`${agePrefix}: ${sit.description}`, 'normal', {
          eventKey: sit.id,
          title: sit.title,
          emoji: sit.emoji,
          storyText: sit.description,
          character: charSnapshot,
          choices: sit.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    if (!hasChoice) {
      const bracketPool = MONTHLY_EVENTS.filter(
        (ev) =>
          age >= ev.minAge &&
          age <= ev.maxAge &&
          !(activeCareerWorld === 'crime' && /bully|bullied|school/i.test(`${ev.id} ${ev.title} ${ev.description}`)) &&
          checkEventEligibility(
            next,
            KNOWN_EVENT_TAGS[ev.id] ?? inferEventTagsFromText(ev.id, `${ev.title} ${ev.description}`, ev.minAge, ev.maxAge),
            ev.id
          ).eligible
      );
      const nonRepeatPool = bracketPool.filter((ev) => ev.id !== next.lastEventId);
      const activePool = nonRepeatPool.length > 0 ? nonRepeatPool : bracketPool;
      let unseen = activePool.filter((ev) => !next.seenEvents.includes(ev.id));

      if (unseen.length === 0 && activePool.length > 0) {
        const bracketIds = new Set(bracketPool.map((e) => e.id));
        next.seenEvents = next.seenEvents.filter((id) => !bracketIds.has(id));
        unseen = activePool;
      }

      if (unseen.length > 0) {
        const ev = pick(unseen);
        const evTags =
          KNOWN_EVENT_TAGS[ev.id] ??
          inferEventTagsFromText(ev.id, `${ev.title} ${ev.description}`, ev.minAge, ev.maxAge);
        next.eventCooldowns = markEventFired(next.eventCooldowns, evTags, ev.id, age);
        next.seenEvents.push(ev.id);
        next.lastEventId = ev.id;
        hasChoice = true;
        pushLog(`${agePrefix}: ${ev.description}`, 'normal', {
          eventKey: ev.id,
          title: ev.title,
          choices: ev.choices.map((c) => ({ id: c.id, label: c.label })),
        });
      }
    }

    // Job Challenge random events (ONLY when employed)
    if (!hasChoice && isEmployed(next) && next.job && age >= 13 && Math.random() < 0.22) {
      const challengeRoll = pick(['job_challenge_sleep', 'job_challenge_snitch', 'job_challenge_deadline'] as const);
      hasChoice = true;
      next.lastEventId = challengeRoll;
      if (challengeRoll === 'job_challenge_sleep') {
        pushLog(`${agePrefix}: 😴 Boss caught you sleeping on the job at ${next.job.workplace}!`, 'bad', {
          eventKey: 'job_challenge_sleep',
          title: 'Boss Caught You Sleeping!',
          emoji: '😴',
          storyText: `${next.bossName ?? 'Your boss'} walked straight past your desk while you were fast asleep!`,
          choices: [
            { id: 'apologise', label: 'Apologise & stay late 🙏' },
            { id: 'lie_sick', label: 'Blame flu meds 🤒' },
            { id: 'clap_back', label: 'Say you were thinking hard 😤' },
          ],
        });
      } else if (challengeRoll === 'job_challenge_snitch') {
        pushLog(`${agePrefix}: 🐍 A co-worker reported you to HR at ${next.job.workplace}!`, 'bad', {
          eventKey: 'job_challenge_snitch',
          title: 'Co-Worker Reported You!',
          emoji: '🐍',
          storyText: 'Someone on your team snitched to management about your late arrivals and side hustles.',
          choices: [
            { id: 'defend_calm', label: 'Show your output stats calmly 📊' },
            { id: 'confront_coworker', label: 'Confront the snitch directly 😡' },
          ],
        });
      } else {
        pushLog(`${agePrefix}: ⏰ You missed a major deadline at ${next.job.workplace}!`, 'bad', {
          eventKey: 'job_challenge_deadline',
          title: 'Missed Major Deadline!',
          emoji: '⏰',
          storyText: 'The client presentation is due in 10 minutes and your slides are half empty!',
          choices: [
            { id: 'all_nighter', label: 'Pull crazy crunch & deliver ⚡' },
            { id: 'own_up', label: 'Own up & ask for 1 day 🤝' },
          ],
        });
      }
    }

    // Generic age-appropriate fallback if no special event qualified (never force an ineligible event)
    if (!hasChoice && age >= 5 && !next.prison?.inPrison && Math.random() < 0.28) {
      const fb = pickGenericFallbackEvent(next);
      hasChoice = true;
      next.lastEventId = fb.eventKey;
      pushLog(`${agePrefix}: ${fb.emoji} ${fb.storyText}`, 'normal', {
        eventKey: fb.eventKey,
        title: fb.title,
        emoji: fb.emoji,
        storyText: fb.storyText,
        choices: fb.choices,
      });
    }

    // Revenge System Escalation & Random Threats when free
    if (Array.isArray(next.revengeThreats) && next.revengeThreats.length > 0 && !next.prison?.inPrison) {
      next.revengeThreats = next.revengeThreats.map((rt) => ({
        ...rt,
        meter: Math.min(100, rt.meter + randInt(10, 18)),
      }));
      const syncedContacts = ensureContacts(next).map((c) => {
        const threat = next.revengeThreats!.find((r) => r.avengerId === c.id);
        return threat ? { ...c, wantsRevenge: true, revengeMeter: threat.meter, revengeReason: threat.reason } : c;
      });
      next.contacts = syncedContacts;

      const hottestThreat = [...next.revengeThreats].sort((a, b) => b.meter - a.meter)[0];
      if (!hasChoice && hottestThreat && (hottestThreat.meter >= 60 || Math.random() < 0.4)) {
        const revRoll = Math.random();
        if (revRoll < 0.3) {
          hasChoice = true;
          pushLog(
            `${agePrefix}: 🔴 ${hottestThreat.avengerName} is looking for you at the mall! (${hottestThreat.reason})`,
            'bad',
            {
              eventKey: 'revenge_mall_ambush',
              contactId: hottestThreat.avengerId,
              contactName: hottestThreat.avengerName,
              title: `${hottestThreat.avengerName.split(' ')[0]} Spotted You at the Mall!`,
              emoji: '🔴',
              storyText: `${hottestThreat.avengerName} (${hottestThreat.meter}% Revenge) blocked the mall exit screaming about ${hottestThreat.victimName}!`,
              choices: [
                { id: 'run', label: '🏃 Run for the exit' },
                { id: 'fight', label: '👊 Fight them right here' },
                { id: 'hide', label: '🥷 Slip into a store & hide' },
              ],
            }
          );
        } else if (revRoll < 0.55) {
          next.stats.health = clampStat(next.stats.health - 20);
          next.stats.happiness = clampStat(next.stats.happiness - 14);
          const repair = Math.min(next.money, 1200);
          next.money = Math.max(0, next.money - repair);
          pushLog(
            `${agePrefix}: 💥 DRIVE-BY! Someone tied to ${hottestThreat.avengerName} shot at your house last night! (-20 Health, House damaged${repair > 0 ? `, -${formatRand(repair)} repairs` : ''})`,
            'bad'
          );
        } else if (revRoll < 0.8) {
          next.activeFight = {
            id: `fight_rev_${Date.now()}`,
            reason: `Ambushed by ${hottestThreat.avengerName}'s crew on the street!`,
            opponent: {
              name: hottestThreat.avengerName,
              role: `Avenger (${hottestThreat.reason})`,
              emoji: '🔴',
              maxHealth: 110,
              health: 110,
              minDmg: 12,
              maxDmg: 22,
              cashDrop: randInt(400, 1500),
              streetGain: 15,
              isFatalCapable: true,
              avengerId: hottestThreat.avengerId,
            },
            playerHealth: Math.max(35, next.stats.health),
            playerMaxHealth: 100,
            round: 1,
            logs: [`🔴 Your enemy ${hottestThreat.avengerName} jumped you on the street!`],
            finished: false,
            weaponUsed: false,
            gunFired: false,
            gangBackupUsed: false,
          };
          pushLog(`${agePrefix}: 🔴 ${hottestThreat.avengerName} jumped you on the street!`, 'bad');
        } else {
          // Hired hitman (50% shot!)
          if (Math.random() < 0.5) {
            next.stats.health = clampStat(next.stats.health - 35);
            next.stats.happiness = clampStat(next.stats.happiness - 20);
            pushLog(
              `${agePrefix}: 🔫 ${hottestThreat.avengerName} hired a HITMAN! You took a bullet grazing your shoulder (-35 Health)!`,
              'bad'
            );
          } else {
            next.stats.happiness = clampStat(next.stats.happiness - 8);
            pushLog(
              `${agePrefix}: 🔫 ${hottestThreat.avengerName} hired a hitman, but you spotted the dark tinted Polo and escaped!`,
              'normal'
            );
          }
        }
      }
    }

    // WANTED Manhunt when Murder Count > 3
    if ((next.murderCount ?? 0) > 3 && !next.prison?.inPrison && !next.activeCopEncounter && Math.random() < 0.35) {
      maybeTriggerCopEncounter(next, 'WANTED Murder Warrant', 100, true);
    }

    // Kids Growth / Sickness / Requests + Trust Betrayals
    if (Array.isArray(next.contacts) && next.contacts.length > 0 && !next.prison?.inPrison) {
      const kids = next.contacts.filter((c) => c.group === 'Kids');
      if (kids.length > 0 && !hasChoice && Math.random() < 0.28) {
        const kid = pick(kids);
        const kRoll = Math.random();
        if (kRoll < 0.4) {
          kid.isSick = true;
          hasChoice = true;
          pushLog(`${agePrefix}: 🤒 Your child ${kid.name} came down with a high fever!`, 'bad', {
            eventKey: 'kid_sick_choice',
            contactId: kid.id,
            contactName: kid.name,
            title: `${kid.name} Is Sick!`,
            emoji: '🤒',
            storyText: `${kid.name} is burning up with a high fever and needs clinic care.`,
            choices: [
              { id: 'doctor', label: 'Take to Doctor (-R500) 🏥' },
              { id: 'ignore', label: 'Hope it passes (-Rel, -Trust) 😒' },
            ],
          });
        } else if (kRoll < 0.8) {
          hasChoice = true;
          pushLog(`${agePrefix}: 🎒 ${kid.name} asked for R200 for school trip & snacks.`, 'normal', {
            eventKey: 'kid_allowance_choice',
            contactId: kid.id,
            contactName: kid.name,
            title: `${kid.name} Needs R200`,
            emoji: '🎒',
            storyText: `Your child ${kid.name} is smiling hopefully asking for R200.`,
            choices: [
              { id: 'give_200', label: 'Give R200 ❤️' },
              { id: 'refuse', label: 'Say No 😒' },
            ],
          });
        } else if (kid.status < 35) {
          kid.status = clampStat(kid.status - 10);
          kid.trust = clampStat((kid.trust ?? 70) - 12);
          next.stats.happiness = clampStat(next.stats.happiness - 8);
          pushLog(`${agePrefix}: 💔 ${kid.name} says you ignore them and stopped answering your calls!`, 'bad');
        }
      }

      // Betrayal check when any trusted person's Trust drops low (< 35)
      const lowTrustList = next.contacts.filter(
        (c) => (c.trust ?? 70) < 35 && !c.wantsRevenge && c.group !== 'Rivals'
      );
      if (lowTrustList.length > 0 && Math.random() < 0.28) {
        const traitor = pick(lowTrustList);
        const bRoll = Math.random();
        next.betrayedCount = (next.betrayedCount ?? 0) + 1;
        if (traitor.group === 'Partner' && !hasChoice) {
          hasChoice = true;
          pushLog(`${agePrefix}: 💔 BETRAYAL! ${traitor.name} cheated on you behind your back!`, 'bad', {
            eventKey: 'partner_betrayal_choice',
            contactId: traitor.id,
            contactName: traitor.name,
            title: `${traitor.name} Cheated On You!`,
            emoji: '💔',
            storyText: `Your partner ${traitor.name} had low trust (${traitor.trust ?? 25}%) and betrayed you with someone else!`,
            choices: [
              { id: 'dump', label: 'Break Up / Divorce Now 🚪' },
              { id: 'forgive', label: 'Try to Forgive (-20 Pride) 😢' },
            ],
          });
        } else if (bRoll < 0.4 && next.money >= 500) {
          const stolen = Math.min(next.money, randInt(500, 2500));
          next.money -= stolen;
          traitor.status = clampStat(traitor.status - 30);
          traitor.trust = 0;
          pushLog(
            `${agePrefix}: 🐍 BETRAYAL! ${traitor.name} (${traitor.relation}) stole ${formatRand(stolen)} from your bag because Trust was low!`,
            'bad'
          );
        } else if (bRoll < 0.72 && ((next.streetCred ?? 10) >= 25 || (next.murderCount ?? 0) > 0 || next.gang)) {
          traitor.trust = 0;
          maybeTriggerCopEncounter(next, `Anonymous tip from ${traitor.name}`, 100, (next.murderCount ?? 0) > 0);
          pushLog(
            `${agePrefix}: 🚨 BETRAYAL! Your ${traitor.relation} ${traitor.name} snitched on you to SAPS!!`,
            'bad'
          );
        } else if (next.job) {
          next.workHardCountSincePromo = 0;
          next.workPerformance = clampStat((next.workPerformance ?? 65) - 12);
          pushLog(
            `${agePrefix}: 🐍 BETRAYAL! Someone spread office rumours and stole your promotion track! (-12% Performance)`,
            'bad'
          );
        }
      }
    }

    // Fugitive Manhunt Police Chase after Escaping Prison
    if (next.isFugitive && next.alive && !next.prison?.inPrison && !next.activeCopEncounter && !next.activeCourtCase) {
      next.fugitiveDanger = 100;
      const spotted = maybeTriggerCopEncounter(next, 'ESCAPED PRISON FUGITIVE MANHUNT', 68, true);
      if (spotted) {
        pushLog(
          `${agePrefix}: 🚨 FUGITIVE ALERT! You are on SAPS Most Wanted (Danger 100) — police spotted you and gave chase!`,
          'bad'
        );
      } else if (Math.random() < 0.5) {
        pushLog(
          `${agePrefix}: 🕶️ Still on the run as an escaped fugitive (Danger 100) — staying out of sight of SAPS roadblocks.`,
          'bad'
        );
      }
    }

    if (newLogs.length === 0) {
      if (age >= 18 && next.job) {
        pushLog(
          `${agePrefix}: You worked smoothly as ${next.job.title} and earned ${formatRand(next.job.monthlySalary * 6)} 💰`,
          'normal'
        );
      } else {
        const quietPool = QUIET_MONTH_FLAVOR.filter((f) => age >= f.minAge && age <= f.maxAge);
        const line = quietPool.length > 0 ? pick(quietPool).text : 'Another peaceful stretch in Pretoria 😊';
        pushLog(`${agePrefix}: ${line}`, 'normal');
      }
    }
  }

  next.peakHappiness = Math.max(next.peakHappiness ?? 0, next.stats.happiness);
  if (age >= 6 && age <= 18 && !next.schoolDroppedOut) {
    const gRank: Record<'A' | 'B' | 'C' | 'D' | 'F', number> = { A: 5, B: 4, C: 3, D: 2, F: 1 };
    const currG = getSchoolGradesInfo(next).letter;
    if (!next.bestGrade || gRank[currG] > gRank[next.bestGrade]) {
      next.bestGrade = currG;
    }
  }

  // Periodic SA Breaking News (~1 every 2–3 Age Ups, never spammy, never 2 at once)
  if (next.age >= 5 && next.alive && !next.pendingToastNews) {
    const counter = (next.ageUpNewsCounter ?? 0) + 1;
    if (counter >= 3 || (counter === 2 && Math.random() < 0.55)) {
      const picked = pickNextNews(next.usedNewsIds ?? [], {
        birthplace: next.birthplace,
        city: next.city,
        favTeam: next.favouriteTeam,
      });
      next.pendingToastNews = picked.article;
      next.usedNewsIds = picked.nextUsedIds;
      next.ageUpNewsCounter = 0;
    } else {
      next.ageUpNewsCounter = counter;
    }
  }

  const socAgeStep = runSocietyAgeUpStep(next);
  for (const sLog of socAgeStep.logs) {
    pushLog(sLog, 'normal');
  }

  advanceFarmingOnAgeUp(next, periodMonths);

  // Evaluate Danger, Warnings, Protection & Attacks on Age Up
  if (next.alive) {
    const dangerStep = evaluateDangerOnAgeUp(next, Math.max(0.4, periodMonths / 12));
    next.dangerState = dangerStep.dangerState;
    for (const dLog of dangerStep.newLogs) {
      pushLog(`${agePrefix}: ${dLog}`, 'bad');
    }
    if (dangerStep.dangerState.pendingEvent) {
      pushLog(
        `${agePrefix}: ⚠️ DANGER ALERT — ${dangerStep.dangerState.pendingEvent.title}`,
        'bad'
      );
    }
  }

  // Advance Living Nation WorldState strictly ONCE per valid Age-Up
  if (next.worldState) {
    next.worldState = advanceWorldStateOnce(next.worldState, { monthsAdvanced: periodMonths });
  }

  // Step Street Hustler passive crew earnings + Criminal Company cycle on +5 MONTHS
  const hustlerCrimes = next.actionCounters?.crimesCommittedCount ?? 0;
  const hustlerInfo = getStreetHustlerRankInfo(hustlerCrimes);
  if (hustlerInfo.passiveIncomePer5M > 0 && !next.prison?.inPrison) {
    next.money += hustlerInfo.passiveIncomePer5M;
    pushLog(
      `${agePrefix}: 🕶️ ${hustlerInfo.title} street sales brought in +${formatRand(hustlerInfo.passiveIncomePer5M)}.`,
      'good'
    );
  }
  if (next.criminalCompany?.coolHeatCooldownMonths && next.criminalCompany.coolHeatCooldownMonths > 0) {
    next.criminalCompany.coolHeatCooldownMonths = Math.max(
      0,
      next.criminalCompany.coolHeatCooldownMonths - periodMonths
    );
  }
  if (next.criminalCompany?.founded && !next.prison?.inPrison) {
    const cyc = runSyndicateBusinessCycle(next.criminalCompany);
    next.criminalCompany = cyc.next;
    pushLog(`${agePrefix}: 💼 ${next.criminalCompany.companyName}: ${cyc.summaryText}`, cyc.netProfit >= 0 ? 'good' : 'bad');
    const streetRank = getStreetRank(next.criminalCompany.reputation);
    if (streetRank.passiveMonthlyIncome > 0) {
      const empirePay = streetRank.passiveMonthlyIncome * periodMonths;
      next.criminalCompany.companyCash += empirePay;
      pushLog(
        `${agePrefix}: 👑 Kingpin Empire passive income: +${formatRand(empirePay)} (${formatRand(streetRank.passiveMonthlyIncome)}/mo).`,
        'milestone'
      );
    }
  }

  // Step Soccer Career sponsors, injury recovery & age curve
  if (next.soccerCareer?.active && !next.soccerCareer.retired && !next.prison?.inPrison) {
    const sc = ensureSoccerCareerState(next.soccerCareer);
    if (sc.injuryMonths > 0) {
      sc.injuryMonths = Math.max(0, sc.injuryMonths - periodMonths);
      if (sc.injuryMonths === 0) {
        pushLog(`${agePrefix}: ⚽ Cleared by club physios — fully fit to play matches again!`, 'good');
      }
    }
    if (sc.sponsorMonthly > 0) {
      const sponPay = sc.sponsorMonthly * periodMonths;
      next.money += sponPay;
      pushLog(`${agePrefix}: 👟 ${sc.sponsorName} paid +${formatRand(sponPay)} sponsor income.`, 'good');
    }
    if (crossedNewYear && next.age >= 30) {
      sc.attrs.pace = Math.max(35, sc.attrs.pace - 2);
      if (next.age >= 35) {
        pushLog(`${agePrefix}: ⚽ Age ${next.age} — Coach Themba advises considering Football Manager / Club Owner transition!`, 'normal');
      }
    }
    next.soccerCareer = sc;
  }

  if (crossedNewYear && !newLogs.some((item) => item.age === next.age)) {
    pushLog(`${agePrefix}: Another year began.`, 'normal');
  }
  if (next.lastBillReceipt) {
    next.lastBillReceipt.age = next.age;
    next.lastBillReceipt.months = next.months;
  }
  next.logs = [...next.logs, ...newLogs];
  stepLifePathCycle(next, {
    allowMovieEvent: !hasChoice && !next.pendingChildLunch && !next.pendingLifePathOffer,
  });
  stepStorylinesOnAgeUp(
    next,
    !hasChoice &&
      !next.pendingChildLunch &&
      !next.pendingLifePathOffer &&
      !next.pendingPathMovieEvent
  );
  syncDynamicClass(next);
  syncAchievements(next);
  return {
    state: next,
    hasChoice:
      hasChoice ||
      Boolean(next.pendingChildLunch) ||
      Boolean(next.pendingLifePathOffer) ||
      Boolean(next.pendingPathMovieEvent) ||
      next.logs.some((item) => Boolean(item.pendingChoice)),
  };
}

export function resolveInlineChoice(prev: SimState, logId: string, choiceId: string): SimState {
  const next: SimState = structuredClone(prev);
  const targetIndex = next.logs.findIndex((item) => item.id === logId && item.pendingChoice);
  if (targetIndex === -1) return next;

  const pending = next.logs[targetIndex].pendingChoice!;
  const eventKey = pending.eventKey;

  if (eventKey === 'storyline_thread') {
    return resolveStorylineLogChoice(next, logId, choiceId);
  }

  let logText = '';
  let tone: LogItem['tone'] = 'normal';
  let stats: Partial<SimStats> | undefined;
  let moneyDelta = 0;
  let contactDelta = 0;
  let outcomeRelDelta = 0;
  let violenceDelta = 0;
  let smokingDelta = 0;
  let alcoholDelta = 0;
  let drugDelta = 0;
  let schoolBonusDelta = 0;
  let fatalViolence = false;
  let arrestedInJail = false;

  const activityEv =
    eventKey === DROPOUT_COMEBACK_STORY.id
      ? DROPOUT_COMEBACK_STORY
      : ALL_ACTIVITY_STORYLINES.find((a) => a.id === eventKey);
  const violEv = !activityEv ? SA_VIOLENCE_EVENTS.find((v) => v.id === eventKey) : undefined;
  const classEv = !activityEv && !violEv ? SA_CLASS_EVENTS.find((c) => c.id === eventKey) : undefined;
  const fiftySit = !activityEv && !violEv && !classEv ? SA_FIFTY_SITUATIONS.find((s) => s.id === eventKey) : undefined;
  const growEv = !activityEv && !violEv && !classEv && !fiftySit ? findGrowingUpScenarioById(eventKey) : undefined;
  const dramaEv = !activityEv && !violEv && !classEv && !fiftySit && !growEv ? findRealLifeDramaById(eventKey) : undefined;
  const dynScenario: DynamicScenarioDef | undefined =
    !activityEv && !violEv && !classEv && !fiftySit && !growEv && !dramaEv
      ? [...BOSS_EVENTS, ...DRUG_INTERACTIONS, ...DATING_DRAMA_EVENTS].find((s) => s.id === eventKey)
      : undefined;
  const prisonEv =
    !activityEv && !violEv && !classEv && !fiftySit && !growEv && !dramaEv && !dynScenario
      ? findPrisonStorylineById(eventKey)
      : undefined;

  if (eventKey === 'grad_housing_free') {
    const moveCost = getMoveOutCost(getLivingPlace('backroom'));
    if (choiceId === 'stay_free') {
      next.livingPlaceId = 'parents_free';
      next.evictionWarnings = 0;
      logText = 'You thanked Mama and stayed living at home for free! 🏡';
      tone = 'good';
      stats = { happiness: 5 };
    } else if (next.money >= moveCost) {
      next.money -= moveCost;
      next.livingPlaceId = 'backroom';
      next.needsLivingMoveChoice = true;
      logText = `You moved out into your own Backroom (Paid ${formatRand(moveCost)}: Deposit + 1st Month Rent)! No more parents walking in! 🚚`;
      tone = 'milestone';
      stats = { happiness: 8 };
    } else {
      next.livingPlaceId = 'parents_free';
      logText = `❌ You need ${formatRand(moveCost)} (R800 deposit + R800 first month rent) to move out! Staying home for now.`;
      tone = 'bad';
      stats = { happiness: -4 };
    }
  } else if (eventKey === 'grad_housing_offer' || eventKey === 'grad_housing_kicked') {
    const kicked = eventKey === 'grad_housing_kicked';
    const moveCost = getMoveOutCost(getLivingPlace('backroom'));
    if (choiceId === 'stay_parents') {
      if (kicked && Math.random() < 0.5) {
        if (next.money >= moveCost) {
          next.money -= moveCost;
          next.livingPlaceId = 'backroom';
        } else {
          next.livingPlaceId = 'homeless';
        }
        next.needsLivingMoveChoice = true;
        logText = 'Your parents refused! "No way — go pick your own place right now!" 🚚';
        tone = 'bad';
        stats = { happiness: -8 };
      } else {
        next.livingPlaceId = 'parents_paid';
        next.evictionWarnings = 0;
        logText = 'You agreed to pay R500/month and stayed living with your parents (+5 Happiness, no freedom). 🏠';
        tone = 'good';
        stats = { happiness: 5 };
      }
    } else if (choiceId === 'move_out') {
      if (next.money >= moveCost) {
        next.money -= moveCost;
        next.livingPlaceId = 'backroom';
        next.evictionWarnings = 0;
        next.needsLivingMoveChoice = true;
        logText = `MOVE OUT! Paid ${formatRand(moveCost)} (Deposit + 1st Month Rent) and stopped paying parents R500/mo! 🚚`;
        tone = 'milestone';
        stats = { happiness: 8 };
      } else if (kicked) {
        next.livingPlaceId = 'homeless';
        next.needsLivingMoveChoice = true;
        logText = `❌ You need ${formatRand(moveCost)} to move out! Parents locked the gate — pick a place fast! ⛺`;
        tone = 'bad';
        stats = { happiness: -12 };
      } else {
        next.livingPlaceId = 'parents_paid';
        logText = `❌ You need ${formatRand(moveCost)} (R800 deposit + R800 first month rent) to move out! Paying R500/month at home until saved.`;
        tone = 'bad';
        stats = { happiness: -4 };
      }
    } else {
      next.stats.happiness = clampStat(next.stats.happiness - 20);
      if (kicked && Math.random() < 0.4) {
        next.livingPlaceId = 'homeless';
        next.needsLivingMoveChoice = true;
        logText = 'You begged on your knees (-20 Happiness), but your parents locked the gate! Find a place fast! 😢';
        tone = 'bad';
      } else {
        next.livingPlaceId = 'parents_paid';
        logText = 'You begged to stay (-20 Happiness) — your parents sighed and let you stay for R500/month. 🙏';
        tone = 'normal';
      }
    }
  } else if (eventKey === 'parent_noise_room') {
    const contacts = ensureContacts(next);
    const parents = contacts.filter((c) => c.group === 'Parents');
    if (choiceId === 'argue') {
      parents.forEach((p) => {
        p.status = clampStat(p.status - 5);
      });
      next.contacts = contacts;
      outcomeRelDelta = -5;
      stats = { happiness: -4 };
      logText = 'You argued with Mom and Dad about bursting into your room! 🗣️';
      tone = 'bad';
    } else if (choiceId === 'ignore') {
      stats = { happiness: -5 };
      logText = 'You pulled the blanket over your ears and tried to ignore their noise. 😴';
      tone = 'normal';
    } else {
      stats = { health: 2, happiness: 2 };
      logText = 'You left the house for some quiet air away from the noise. 🚶';
      tone = 'normal';
    }
  } else if (eventKey === 'parent_phone_call') {
    const contacts = ensureContacts(next);
    const dad = contacts.find((c) => c.group === 'Parents' && c.gender === 'Male') ?? contacts.find((c) => c.group === 'Parents');
    if (choiceId === 'answer') {
      stats = { happiness: -4 };
      logText = 'You answered Dad’s call — another long argument on the phone! Good thing you have your own place to hang up in peace. 📞';
      tone = 'bad';
    } else {
      if (dad) {
        dad.status = clampStat(dad.status - 5);
        next.contacts = contacts;
      }
      outcomeRelDelta = -5;
      logText = 'You ignored Dad’s phone call in your own place. 📵';
      tone = 'normal';
    }
  } else if (eventKey.startsWith('adult_')) {
    if (eventKey === 'adult_landlord_visit') {
      if (choiceId === 'pay_fix') {
        moneyDelta = next.money >= 450 ? -450 : 0;
        stats = { happiness: 3 };
        logText = 'I handled the landlord’s repair split calmly and kept peace at my place. 🤝';
        tone = 'good';
      } else {
        stats = { happiness: -3 };
        logText = 'I stood my ground and told the landlord to maintain their building properly. 🗣️';
        tone = 'normal';
      }
    } else if (eventKey === 'adult_talent_agent') {
      if (choiceId === 'review_deal') {
        moneyDelta = 5500;
        stats = { happiness: 8 };
        next.reputation = clampStat((next.reputation ?? 50) + 4);
        logText = 'My talent agent and I closed a lucrative side consulting deal right at my dining table! 💼';
        tone = 'milestone';
      } else {
        stats = { happiness: 2 };
        logText = 'I asked my talent agent to send the paperwork through cleanly for morning review. 📧';
        tone = 'normal';
      }
    } else if (eventKey === 'adult_producer_call') {
      if (choiceId === 'deliver_twist') {
        moneyDelta = 3800;
        next.workPerformance = clampStat((next.workPerformance ?? 70) + 8);
        stats = { happiness: 4, health: -2 };
        logText = 'I nailed the midnight rewrite for my producer before sunrise! ✍️';
        tone = 'milestone';
      } else {
        stats = { health: 4, happiness: 3 };
        logText = 'I protected my sleep and delivered clean pages first thing in the morning. 😴';
        tone = 'good';
      }
    } else if (eventKey === 'adult_partner_visit') {
      if (choiceId === 'host_warm') {
        stats = { happiness: 9 };
        outcomeRelDelta = 6;
        logText = 'I hosted a warm, unbothered evening in my own place with good food and laughter! ❤️';
        tone = 'good';
      } else {
        stats = { happiness: 2 };
        logText = 'I kept my apartment quiet for a peaceful solo night recharging. 🕯️';
        tone = 'normal';
      }
    } else {
      if (choiceId === 'help_neighbour') {
        stats = { happiness: 5 };
        next.reputation = clampStat((next.reputation ?? 50) + 3);
        logText = 'Lending my neighbour an extension cord made the whole complex warmer. 🤝';
        tone = 'good';
      } else {
        stats = { happiness: 1 };
        logText = 'I wished my neighbour good luck and got back to work quietly. 🙂';
        tone = 'normal';
      }
    }
  } else if (eventKey.startsWith('sw_award_season:')) {
    const awardName = eventKey.split(':')[1] ?? 'SAFTAs Golden Horn';
    const sw = ensureScriptwriterState(next);
    next.scriptwriterStats = sw;
    const wonAward = (sw.writingSkill + sw.industryRespect) >= 95 || Math.random() < 0.55;
    if (wonAward && !sw.awardsWon.includes(awardName)) {
      sw.awardsWon.push(awardName);
      sw.industryRespect = clampStat(sw.industryRespect + 10);
      sw.fame = clampStat(sw.fame + 8);
      next.actorFame = clampStat((next.actorFame ?? 0) + 8);
      const topProj = sw.projects.find((p) => p.dealStatus === 'Full Series' || p.dealStatus === 'Commissioned Pilot') ?? sw.projects[0];
      if (topProj && !topProj.awards.includes(awardName)) topProj.awards.push(awardName);
      moneyDelta = awardName.includes('Oscars') || awardName.includes('Cannes') ? 75000 : 22000;
      stats = { happiness: 15 };
      logText = `🏆 WINNER! My name echoed across ${awardName}! (${choiceId === 'bold_call' ? 'Stood up for writer royalties live on air!' : 'Thanked my SA team!'})`;
      tone = 'milestone';
    } else {
      sw.industryRespect = clampStat(sw.industryRespect + 4);
      stats = { happiness: 5 };
      logText = `🌟 Honoured as Official Nominee at ${awardName} — critics circled my next project!`;
      tone = 'good';
    }
  } else if (eventKey.startsWith('sw_media_') || eventKey.startsWith('sw_ratings_')) {
    const sw = ensureScriptwriterState(next);
    next.scriptwriterStats = sw;
    if (choiceId === 'spill_tea' || choiceId === 'own_twist' || choiceId === 'social_clip' || choiceId === 'keep_edge') {
      sw.socialBuzz = clampStat(sw.socialBuzz + 15);
      sw.fame = clampStat(sw.fame + 6);
      next.actorFame = clampStat((next.actorFame ?? 0) + 6);
      moneyDelta = 6500;
      stats = { happiness: 7 };
      logText = 'My interview & ratings blitz dominated Mzansi Twitter/X and lifted our 8 PM audience! 📈';
      tone = 'milestone';
    } else {
      sw.industryRespect = clampStat(sw.industryRespect + 6);
      sw.producerMood = 'Happy';
      stats = { happiness: 5 };
      logText = 'Smooth diplomacy calmed sponsors, broadcasters, and fans alike cleanly! 📺';
      tone = 'good';
    }
  } else if (prisonEv) {
    const doneSet = new Set(next.completedPrisonStorylines ?? []);
    doneSet.add(prisonEv.number);
    next.completedPrisonStorylines = Array.from(doneSet);
    const contacts = ensureContacts(next);
    const mama = contacts.find((c) => c.group === 'Parents' && c.gender === 'Female') ?? contacts.find((c) => c.group === 'Parents');
    const p = next.prison ? ensurePrisonDetails(next.prison) : null;

    switch (prisonEv.number) {
      case 1: {
        if (choiceId === 'fight') {
          const won = (p?.strength ?? 45) >= 48 || Math.random() < 0.55;
          if (p) {
            p.respect = clampStat((p.respect ?? 25) + (won ? 14 : 4));
            p.conduct = clampStat((p.conduct ?? 60) - 8);
          }
          stats = won ? { health: -6, happiness: 6 } : { health: -16, happiness: -6 };
          logText = won
            ? 'You stood up and dropped the cell bully in front of the whole block! (+Respect) 👊'
            : 'The cell bully overpowered you (-16 Health), but nobody calls you soft anymore. 🩸';
          tone = won ? 'good' : 'bad';
        } else if (choiceId === 'give_food') {
          if (p) p.respect = clampStat((p.respect ?? 25) - 6);
          stats = { health: -4, happiness: -6 };
          logText = 'You handed over your supper tray quietly to survive your first week. 🍲';
        } else {
          if (p) p.respect = clampStat((p.respect ?? 25) + 10);
          stats = { happiness: 4 };
          logText = 'The Prison Boss stepped in and warned the bully off your bunk! 🤝';
          tone = 'good';
        }
        break;
      }
      case 2: {
        if (choiceId === 'pray') {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 12);
          next.karma = clampStat((next.karma ?? 50) + 10);
          stats = { happiness: 7 };
          logText = 'You prayed with Pastor Dlamini and felt real peace behind bars (+Behaviour, +Karma). 🙏';
          tone = 'good';
        } else if (choiceId === 'listen') {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 4);
          next.karma = clampStat((next.karma ?? 50) + 4);
          logText = 'You listened quietly to Pastor Dlamini’s message of second chances. 😌';
        } else {
          if (p) p.conduct = clampStat((p.conduct ?? 60) - 2);
          logText = 'You walked out to the prison yard and kept your guard up. 🚶';
        }
        break;
      }
      case 3: {
        if (choiceId === 'use_phone') {
          const busted = Math.random() < 0.35;
          if (p) p.conduct = clampStat((p.conduct ?? 60) - (busted ? 15 : 4));
          next.streetCred = clampStat((next.streetCred ?? 10) + 6);
          stats = { happiness: busted ? -8 : 8 };
          logText = busted
            ? 'A warder caught the glowing screen! Confiscated phone and behaviour docked! 🚨'
            : 'You whispered to family on the smuggled phone before lights out! 📱';
          tone = busted ? 'bad' : 'good';
        } else if (choiceId === 'report_phone') {
          if (p) {
            p.conduct = clampStat((p.conduct ?? 60) + 15);
            p.respect = clampStat((p.respect ?? 25) - 10);
          }
          logText = 'You tipped off the warder (+15 Behaviour), though inmates eye you with suspicion. 🚨';
        } else {
          if (p) p.respect = clampStat((p.respect ?? 25) + 4);
          logText = 'You rolled over and minded your own business under the blanket. 😶';
        }
        break;
      }
      case 4: {
        if (choiceId === 'accept_gang') {
          if (p) {
            p.prisonGang = 'Numbers Gang';
            p.hasProtection = true;
            p.staySolo = false;
            p.respect = clampStat((p.respect ?? 25) + 18);
            p.conduct = clampStat((p.conduct ?? 60) - 15);
          }
          next.streetCred = clampStat((next.streetCred ?? 10) + 10);
          logText = 'You took the Numbers Gang initiation! Protected inside, watched closer by warders. 🔱';
          tone = 'milestone';
        } else {
          stats = { health: -22, happiness: -6 };
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 8);
          next.karma = clampStat((next.karma ?? 50) + 8);
          logText = 'You refused the gang and took a brutal beating (-22 Health), keeping your soul clean! 🩸';
          tone = 'bad';
        }
        break;
      }
      case 5: {
        if (choiceId === 'help_appeal') {
          next.karma = clampStat((next.karma ?? 50) + 12);
          stats = { smarts: 8, happiness: 6 };
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 8);
          logText = 'You helped Sizwe draft his High Court appeal in the library! He walked free thanks to you! ⚖️';
          tone = 'milestone';
        } else {
          stats = { happiness: -2 };
          logText = 'You kept your head down and focused strictly on your own sentence. 😐';
        }
        break;
      }
      case 6: {
        if (choiceId === 'hide_bunks') {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 10);
          logText = 'You hid quietly under the steel bunk until tactical warders ended the riot (+10 Behaviour). 🛡️';
          tone = 'good';
        } else if (choiceId === 'join_riot') {
          if (p) {
            p.respect = clampStat((p.respect ?? 25) + 18);
            p.conduct = clampStat((p.conduct ?? 60) - 20);
          }
          stats = { health: -15, happiness: -4 };
          logText = 'You charged into the prison riot! Tear gas burned your lungs (-15 Health, +Respect). 🔥';
          tone = 'bad';
        } else {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 18);
          next.karma = clampStat((next.karma ?? 50) + 8);
          logText = 'You dragged an injured warder behind a locked gate (+18 Behaviour)! 👮';
          tone = 'milestone';
        }
        break;
      }
      case 7: {
        if (choiceId === 'pass_note') {
          const nurseGender: Gender = next.gender === 'Male' ? 'Female' : 'Male';
          stats = { happiness: 14 };
          logText = `You slipped a sweet note to the ${nurseGender.toLowerCase()} clinic nurse — their eyes lit up! 💘`;
          tone = 'milestone';
        } else if (choiceId === 'smile_promise') {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 8);
          stats = { happiness: 8 };
          logText = 'You promised to stay out of trouble and see them properly once you are free! 😊';
          tone = 'good';
        } else {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 4);
          logText = 'You thanked the nurse respectfully and returned to your block. 🤝';
        }
        break;
      }
      case 8: {
        if (choiceId === 'promise_mama') {
          if (mama) mama.status = clampStat(mama.status + 14);
          next.karma = clampStat((next.karma ?? 50) + 12);
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 10);
          stats = { happiness: 6 };
          logText = 'You gripped the visiting phone and promised Mama you would turn your life around ❤️';
          tone = 'good';
        } else if (choiceId === 'act_tough') {
          if (mama) mama.status = clampStat(mama.status - 10);
          stats = { happiness: -8 };
          logText = 'You acted cold so Mama wouldn’t see you break down — she left in tears. 🧊';
          tone = 'bad';
        } else {
          if (p) p.commissaryMoney = (p.commissaryMoney ?? 0) + 300;
          if (mama) mama.status = clampStat(mama.status - 4);
          logText = 'Mama scraped together R300 for your prison commissary account. 💸';
        }
        break;
      }
      case 9: {
        if (choiceId === 'learn_welding') {
          stats = { smarts: 8, happiness: 5 };
          next.completedCourses = Array.from(new Set([...(next.completedCourses ?? []), 'course_trades_artisan']));
          logText = 'Certified in Prison Welding & Metalwork! (+8 Smarts, Artisan Trade Certificate unlocked) 🔥';
          tone = 'milestone';
        } else if (choiceId === 'learn_cooking') {
          stats = { health: 6, smarts: 6, happiness: 5 };
          next.completedCourses = Array.from(new Set([...(next.completedCourses ?? []), 'course_hospitality']));
          logText = 'Certified in Industrial Cooking! (+6 Health, +6 Smarts, Hospitality Certificate) 🍲';
          tone = 'milestone';
        } else {
          if (p) p.strength = clampStat((p.strength ?? 45) + 10);
          stats = { health: 6 };
          logText = 'You skipped class to pump iron in the yard (+10 Strength). 💪';
        }
        break;
      }
      case 10: {
        if (choiceId === 'tell_truth') {
          if (p) p.conduct = clampStat((p.conduct ?? 60) + 14);
          next.karma = clampStat((next.karma ?? 50) + 6);
          logText = 'The Parole Board nodded at your honest remorse (+14 Behaviour towards parole)! ⚖️';
          tone = 'good';
        } else if (choiceId === 'lie_blame') {
          if (p) p.conduct = clampStat((p.conduct ?? 60) - 8);
          logText = 'The Board saw straight through your excuses (-8 Behaviour). 🎭';
          tone = 'bad';
        } else {
          if (p) p.respect = clampStat((p.respect ?? 25) + 4);
          logText = 'You stood silently and accepted the remaining sentence. 😶';
        }
        break;
      }
      case 11: {
        if (choiceId === 'catch_taxi') {
          moneyDelta = -Math.min(next.money, 50);
          stats = { happiness: 3 };
          logText = 'You spent your last R50 on a minibus taxi back into town with fresh air on your face. 🚐';
        } else {
          stats = { health: 3, happiness: -4 };
          logText = 'You walked kilometres through the sun with your plastic bag, swearing never to return inside. 🚶';
        }
        break;
      }
      case 12: {
        if (choiceId === 'wave_off') {
          next.karma = clampStat((next.karma ?? 50) + 10);
          stats = { happiness: 5 };
          logText = 'You waved the tinted Golf GTI away — determined to build an honest life! 🕊️';
          tone = 'good';
        } else {
          next.streetCred = clampStat((next.streetCred ?? 10) + 12);
          moneyDelta = 600;
          next.backToCrimeUnlocked = true;
          logText = 'You hopped into the Golf GTI with your old crew (+R600, +12 Street Cred)! 🚘';
          tone = 'bad';
        }
        break;
      }
      case 13: {
        if (choiceId === 'respect_space') {
          next.karma = clampStat((next.karma ?? 50) + 8);
          stats = { happiness: -4 };
          logText = 'You swallowed the heartbreak and promised to earn back their trust properly. 🙏';
        } else if (choiceId === 'send_support') {
          moneyDelta = -500;
          next.karma = clampStat((next.karma ?? 50) + 10);
          if (mama) mama.status = clampStat(mama.status + 8);
          logText = 'You quietly left R500 for groceries at the gate (-R500, +10 Karma). 💵';
          tone = 'good';
        } else {
          stats = { happiness: -10 };
          logText = 'You shouted at the gate until neighbours peered out (-10 Happiness). 😡';
          tone = 'bad';
        }
        break;
      }
      case 14: {
        if (choiceId === 'explain_changed') {
          stats = { smarts: 4 };
          logText = 'HR rejected you over the record, so you noted Car Wash, Construction & Taxi jobs still hire ex-cons! 🗣️';
        } else {
          stats = { happiness: -8 };
          logText = 'You stormed out of the office humiliated by the ID background check (-8 Happiness). 😤';
          tone = 'bad';
        }
        break;
      }
      case 15: {
        if (choiceId === 'offer_double' && next.money >= 3000) {
          moneyDelta = -3000;
          next.livingPlaceId = 'one_bed_flat';
          stats = { happiness: 10 };
          logText = 'The landlord pocketed the R3,000 extra cash assurance and handed you the flat keys! 🏠';
          tone = 'milestone';
        } else {
          stats = { happiness: -5 };
          logText = 'You walked away from the flat hunt and looked at township backrooms where landlords don’t run SAPS checks. 🏚️';
          tone = 'bad';
        }
        break;
      }
      case 16: {
        if (choiceId === 'fight_enemy') {
          const won = Math.random() < 0.6;
          stats = won ? { health: -6, happiness: 6 } : { health: -18, happiness: -8 };
          next.streetCred = clampStat((next.streetCred ?? 10) + 10);
          logText = won ? 'You dropped your old enemy outside the spaza! (+10 Street Cred) 🥊' : 'Your old enemy caught you with a heavy hook (-18 Health)! 🩸';
          tone = won ? 'good' : 'bad';
        } else if (choiceId === 'pay_peace' && next.money >= 800) {
          moneyDelta = -800;
          logText = 'You handed over R800 to squash the street beef and walk away in one piece. 💸';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 8);
          stats = { happiness: 4 };
          logText = 'You held your composure and walked away from old blood (+8 Karma). 🕊️';
          tone = 'good';
        }
        break;
      }
      case 17: {
        if (choiceId === 'pull_brother') {
          next.karma = clampStat((next.karma ?? 50) + 12);
          const sib = contacts.find((c) => c.group === 'Siblings');
          if (sib) sib.status = clampStat(sib.status + 12);
          next.contacts = contacts;
          stats = { happiness: 8 };
          logText = 'You pulled your younger brother off the corner before SAPS could take his future too! 🫂';
          tone = 'milestone';
        } else {
          next.streetCred = clampStat((next.streetCred ?? 10) + 10);
          next.karma = clampStat((next.karma ?? 50) - 10);
          logText = 'You taught him how to spot plainclothes detectives on the corner (+10 Street Cred, -10 Karma). 🕶️';
          tone = 'bad';
        }
        break;
      }
      case 18: {
        if (choiceId === 'demand_pay') {
          moneyDelta = 600;
          next.streetCred = clampStat((next.streetCred ?? 10) + 6);
          stats = { happiness: 6 };
          logText = 'You stood your ground and got your full R600 car wash wages! 💪';
          tone = 'good';
        } else if (choiceId === 'swallow_pride') {
          moneyDelta = 300;
          stats = { happiness: -6 };
          logText = 'You took the stolen half-pay (R300) with clenched teeth so you could eat tonight. 😔';
          tone = 'bad';
        } else {
          moneyDelta = 900;
          next.backToCrimeUnlocked = true;
          maybeTriggerCopEncounter(next, 'Stole R900 from Car Wash Boss cashbox', 45);
          logText = 'You snatched R900 from his unlocked cashbox and vanished down the alley! (+R900) 😈';
          tone = 'bad';
        }
        break;
      }
      case 19: {
        if (choiceId === 'cooperate_calm') {
          stats = { happiness: -3 };
          logText = 'You kept your hands visible until they got bored and drove off (-3 Happiness). ✅';
        } else if (choiceId === 'bribe_200' && next.money >= 200) {
          moneyDelta = -200;
          next.policeBribeCount = (next.policeBribeCount ?? 0) + 1;
          logText = 'You slipped the constable R200 and walked home without hassle (-R200). 💸';
        } else {
          stats = { happiness: -6 };
          maybeTriggerCopEncounter(next, 'Disputing Ex-Con Police Stop', 60);
          logText = 'You argued back — the constable called for backup on the radio! 🚓';
          tone = 'bad';
        }
        break;
      }
      case 20: {
        const partnerGender: Gender = next.gender === 'Male' ? 'Female' : 'Male';
        const partnerGen = generateSouthAfricanPersonName({ gender: partnerGender });
        if (choiceId === 'tell_honest' || choiceId === 'hide_past') {
          const accepted = choiceId === 'hide_past' || Math.random() < 0.65;
          if (accepted && !next.partner) {
            next.partner = partnerGen.fullName;
            next.partnersCount = (next.partnersCount ?? 0) + 1;
            contacts.unshift(
              createDiversePerson({
                id: `c_church_${Date.now()}`,
                relation: partnerGender === 'Female' ? 'Girlfriend' : 'Boyfriend',
                group: 'Partner',
                status: choiceId === 'tell_honest' ? 84 : 76,
                gender: partnerGender,
                race: partnerGen.race,
                ageOffset: 0,
                personality: 'Religious',
                forcedName: partnerGen.fullName,
              })
            );
            next.contacts = contacts;
            stats = { happiness: 14 };
            logText =
              choiceId === 'tell_honest'
                ? `You told ${partnerGen.fullName} everything — they held your hand and gave you a real chance! ❤️`
                : `You kept quiet over tea and started dating ${partnerGen.fullName}! 🤐`;
            tone = 'milestone';
          } else {
            next.karma = clampStat((next.karma ?? 50) + 6);
            stats = { happiness: -4 };
            logText = `${partnerGen.firstName} respected your honesty, though they weren’t ready for the past. 🙏`;
          }
        } else {
          next.karma = clampStat((next.karma ?? 50) + 4);
          logText = 'You politely declined tea to stay focused on getting back on your feet. 🙏';
        }
        break;
      }
      case 21: {
        if (choiceId === 'steal') {
          moneyDelta = 2500;
          next.backToCrimeUnlocked = true;
          next.streetCred = clampStat((next.streetCred ?? 10) + 12);
          next.karma = clampStat((next.karma ?? 50) - 12);
          next.wantedStars = Math.max(next.wantedStars ?? 0, 1);
          stats = { happiness: 6 };
          logText = 'STEAL OR STARVE: Hungry and rejected everywhere, you hit a late-night score (+R2,500) — BACK TO CRIME! 🕶️';
          tone = 'milestone';
        } else {
          stats = { health: -20, happiness: -15 };
          next.karma = clampStat((next.karma ?? 50) + 10);
          logText = 'You went to bed starving with an aching stomach (-20 Health, -15 Happiness), refusing to break the law. 🙏';
          tone = 'bad';
        }
        break;
      }
      case 22: {
        if (choiceId === 'join_hijack') {
          moneyDelta = 18000;
          next.backToCrimeUnlocked = true;
          next.streetCred = clampStat((next.streetCred ?? 10) + 14);
          next.karma = clampStat((next.karma ?? 50) - 16);
          maybeTriggerCopEncounter(next, 'Sandton Luxury SUV Hijacking', 45);
          logText = 'Your crew jammed the tracker and flipped the Sandton SUV for an R18,000 split! 🚙';
          tone = 'bad';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 5);
          logText = 'You passed on the Sandton hijacking — too many cameras in that area. ✋';
        }
        break;
      }
      case 23: {
        if (choiceId === 'drive_getaway') {
          moneyDelta = 9500;
          next.backToCrimeUnlocked = true;
          next.streetCred = clampStat((next.streetCred ?? 10) + 10);
          maybeTriggerCopEncounter(next, 'Mall Heist Getaway Driver', 35);
          logText = 'You floored the Polo out of the mall basement and took R9,500 cut! 💨';
          tone = 'bad';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 10);
          logText = 'You tossed the keys back on the table and walked away (+10 Karma). 🔑';
          tone = 'good';
        }
        break;
      }
      case 24: {
        if (choiceId === 'flip_phones') {
          moneyDelta = 4500;
          next.backToCrimeUnlocked = true;
          next.streetCred = clampStat((next.streetCred ?? 10) + 8);
          maybeTriggerCopEncounter(next, 'Selling Stolen Phones at Taxi Rank', 30);
          logText = 'Moved all 6 phones at Marabastad rank before lunch (+R4,500)! 📲';
          tone = 'bad';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 5);
          logText = 'You left the stolen backpack and walked past the taxi rank. 🚶';
        }
        break;
      }
      case 25: {
        if (choiceId === 'run_shebeen') {
          moneyDelta = 6000;
          stats = { happiness: 8 };
          maybeTriggerCopEncounter(next, 'Operating Unlicensed Shebeen', 35);
          logText = 'Your backyard Amapiano shebeen packed out all weekend (+R6,000)! 🍺';
          tone = 'good';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 6);
          logText = 'You kept your yard quiet and refused to run an illegal tavern. 🏠';
        }
        break;
      }
      case 26: {
        if (choiceId === 'enforcer_fee') {
          moneyDelta = 3000;
          next.streetCred = clampStat((next.streetCred ?? 10) + 8);
          logText = 'You chased off the tsotsis and collected R3,000 protection money from the spaza! 🏏';
          tone = 'good';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 15);
          next.reputation = clampStat((next.reputation ?? 50) + 10);
          logText = 'You protected the spaza shop for free — the whole street respects you (+10 Rep, +15 Karma)! 🤝';
          tone = 'milestone';
        }
        break;
      }
      case 27: {
        if (choiceId === 'do_errand') {
          moneyDelta = 1500;
          next.streetCred = clampStat((next.streetCred ?? 10) + 10);
          maybeTriggerCopEncounter(next, 'Running Package for Prison Boss', 30);
          logText = 'You delivered the sealed crate for your old Prison Boss (+R1,500, Debt Cleared). 📦';
          tone = 'bad';
        } else if (choiceId === 'pay_debt_boss' && next.money >= 3500) {
          moneyDelta = -3500;
          stats = { happiness: 6 };
          logText = 'You paid off Prison Boss R3,500 cash to buy your clean break! 💸';
        } else {
          stats = { health: -16 };
          next.streetCred = clampStat((next.streetCred ?? 10) + 14);
          logText = 'You fought your old Prison Boss in the alley — bloody knuckles (-16 Health), nobody owns you! 🥊';
          tone = 'bad';
        }
        break;
      }
      case 28: {
        if (choiceId === 'pay_po_bribe' && next.money >= 800) {
          moneyDelta = -800;
          next.policeBribeCount = (next.policeBribeCount ?? 0) + 1;
          logText = 'You paid your corrupt parole officer R800 to keep your docket clean (-R800). 💼';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 10);
          maybeTriggerCopEncounter(next, 'Parole Violation Report Retaliation', 40);
          logText = 'You refused the extortion and reported the officer (+10 Karma)! ⚖️';
          tone = 'good';
        }
        break;
      }
      case 29: {
        if (choiceId === 'attend_funeral') {
          stats = { happiness: -15 };
          next.karma = clampStat((next.karma ?? 50) + 12);
          logText = 'You stood at the graveside in silence, swearing off blood money (-15 Happiness, +12 Karma). ⚰️';
          tone = 'bad';
        } else {
          stats = { happiness: -15 };
          next.streetCred = clampStat((next.streetCred ?? 10) + 6);
          logText = 'You snapped your SIM card in half and vanished off the grid (-15 Happiness). 🕶️';
          tone = 'bad';
        }
        break;
      }
      case 30: {
        if (choiceId === 'save_child') {
          next.reputation = clampStat((next.reputation ?? 50) + 20);
          next.karma = clampStat((next.karma ?? 50) + 15);
          stats = { happiness: 12 };
          logText = 'You stepped between the muggers and the schoolchild — a true hero on the street! (+20 Rep, +15 Karma) 🦸';
          tone = 'milestone';
        } else {
          next.karma = clampStat((next.karma ?? 50) + 6);
          next.reputation = clampStat((next.reputation ?? 50) + 5);
          logText = 'Your shout drew the community patrol and scared the muggers off (+6 Karma). 📢';
          tone = 'good';
        }
        break;
      }
      case 31: {
        if (choiceId === 'snitch_deal') {
          const cleared = Math.random() < 0.65;
          if (cleared) {
            next.hasCriminalRecord = false;
            next.exConWatch = false;
            next.exConUnemployedMonths = 0;
          }
          moneyDelta = 2000;
          next.streetCred = clampStat((next.streetCred ?? 10) - 20);
          logText = cleared
            ? 'You fed the Hawks syndicate names — your criminal record was quietly wiped! (+R2,000, -Street Cred) 🕵️'
            : 'You took the informant cash (+R2,000), though the docket isn’t cleared yet! 🕵️';
          tone = 'bad';
        } else {
          next.streetCred = clampStat((next.streetCred ?? 10) + 15);
          logText = 'You stayed solid and gave the detective nothing (+15 Street Cred). 🤐';
          tone = 'milestone';
        }
        break;
      }
      case 32: {
        if (choiceId === 'open_cover' && next.money >= 4000) {
          moneyDelta = -4000;
          next.reputation = clampStat((next.reputation ?? 50) + 12);
          stats = { happiness: 10 };
          next.ownedShops = [
            ...(next.ownedShops ?? []).map(normalizeOwnedBusiness),
            normalizeOwnedBusiness({
              uid: `shop_cover_${Date.now()}`,
              id: 'car_wash',
              name: 'Kasi Shine Car Wash',
              businessType: 'Car Wash',
              customName: 'Kasi Shine Car Wash',
              acquisitionMode: 'buy',
              isBuilt: true,
              buildTurnsRemaining: 0,
              price: 4000,
              monthlyIncome: 1800,
              stock: 35,
              staffCount: 1,
              reputation: 2.8,
              condition: 78,
              distributor: 'Local',
              unitPrice: 60,
            }),
          ];
          logText = 'You opened Kasi Shine Car Wash (-R4,000) to wash both taxis and street receipts cleanly! 🚗';
          tone = 'milestone';
        } else {
          next.streetCred = clampStat((next.streetCred ?? 10) + 4);
          logText = 'You hid the cash under your mattress and kept moving low-key. 💵';
        }
        break;
      }
      case 33: {
        if (choiceId === 'pay_legit_5k' && next.money >= 5000) {
          moneyDelta = -5000;
          if (mama) mama.status = clampStat(mama.status + 16);
          next.contacts = contacts;
          next.karma = clampStat((next.karma ?? 50) + 15);
          stats = { happiness: 12 };
          logText = 'You paid Mama’s R5,000 private clinic tests immediately — she recovered safely! ❤️';
          tone = 'milestone';
        } else if (choiceId === 'fast_score_5k') {
          moneyDelta = 5000;
          next.backToCrimeUnlocked = true;
          maybeTriggerCopEncounter(next, 'Midnight Heist for Hospital Money', 45);
          logText = 'Desperate for Mama’s hospital money, you pulled a midnight heist (+R5,000, SAPS on tail)! 🔫';
          tone = 'bad';
        } else {
          if (mama) mama.status = clampStat(mama.status - 6);
          next.contacts = contacts;
          stats = { happiness: -8 };
          logText = 'You waited with Mama in the overnight public clinic queue (-8 Happiness). 🏥';
          tone = 'bad';
        }
        break;
      }
      case 34: {
        if (choiceId === 'bolt_fence' && Math.random() < 0.5) {
          next.streetCred = clampStat((next.streetCred ?? 10) + 10);
          next.wantedStars = Math.min(5, (next.wantedStars ?? 1) + 1);
          logText = 'You vaulted the razor-wire wall at 4am and escaped into the dark! 🚨';
          tone = 'bad';
        } else {
          next.jailCount = (next.jailCount ?? 0) + 1;
          next.activeCourtCase = createCourtCase('Repeat Offence - Ex-Con Warrant', false);
          stats = choiceId === 'bolt_fence' ? { health: -20, happiness: -15 } : { happiness: -12 };
          logText = '🚨 CAUGHT AGAIN! Handcuffed on a harsh 2nd offence — straight to High Court! ⚖️';
          tone = 'bad';
        }
        break;
      }
      case 35: {
        if (choiceId === 'claim_godfather') {
          next.isGodfather = true;
          next.streetCred = 100;
          moneyDelta = 50000;
          stats = { happiness: 25 };
          logText = '👑 YOU CLAIMED THE GODFATHER CROWN! Every crew in Pretoria answers to you (+R50,000)!';
          tone = 'milestone';
        } else if (choiceId === 'escape_province') {
          next.birthplace = 'Cape Town';
          next.city = 'Cape Town, South Africa';
          next.wantedStars = 0;
          next.exConWatch = false;
          stats = { happiness: 15 };
          logText = '🌊 You caught a midnight coach to Cape Town and left your criminal past behind!';
          tone = 'milestone';
        } else {
          next.karma = 100;
          next.reputation = clampStat((next.reputation ?? 50) + 30);
          next.exConWatch = false;
          stats = { happiness: 20 };
          logText = '🕊️ You went clean and started mentoring township youth to stay out of Pollsmoor!';
          tone = 'milestone';
        }
        break;
      }
      default: {
        logText = 'You handled the situation and moved forward.';
      }
    }
  } else if (eventKey === 'unpaid_rent_choice') {
    if (choiceId === 'ask_parents') {
      if (Math.random() < 0.65) {
        const help = randInt(2200, 4000);
        moneyDelta = help;
        logText = `Mama & Papa sent ${formatRand(help)} eWallet so you didn’t lose your roof! (-5 Happiness pride) 🙏`;
        tone = 'good';
        stats = { happiness: -5 };
      } else {
        next.evictionWarnings = (next.evictionWarnings ?? 0) + 1;
        logText = `Your parents couldn't spare cash this month! Eviction Warning ${next.evictionWarnings}/3! ⚠️`;
        tone = 'bad';
        stats = { happiness: -10 };
      }
    } else if (choiceId === 'ask_friend') {
      if (Math.random() < 0.55) {
        const loan = randInt(1500, 3200);
        moneyDelta = loan;
        logText = `Your best friend came through with ${formatRand(loan)} to save you from the landlord! 🤝`;
        tone = 'good';
        stats = { happiness: 2 };
      } else {
        next.evictionWarnings = (next.evictionWarnings ?? 0) + 1;
        logText = `Your friend is also broke until payday! Eviction Warning ${next.evictionWarnings}/3! ⚠️`;
        tone = 'bad';
        stats = { happiness: -10 };
      }
    } else {
      next.evictionWarnings = (next.evictionWarnings ?? 0) + 1;
      logText = `You ignored the landlord! Eviction Warning ${next.evictionWarnings}/3 issued! ⚠️`;
      tone = 'bad';
      stats = { happiness: -12 };
    }
    if ((next.evictionWarnings ?? 0) >= 3 && next.livingPlaceId !== 'homeless') {
      next.livingPlaceId = 'homeless';
      next.evictionWarnings = 0;
      next.jobLossEvictionPending = false;
      stats = { health: -15, happiness: -25, smarts: -5, looks: -10 };
      next.reputation = clampStat((next.reputation ?? 50) - 15);
      logText = `${logText} 🚨 3 EVICTION WARNINGS REACHED -> YOU WERE EVICTED & BECAME HOMELESS! All stats dropped! ⛺`;
      tone = 'bad';
    }
  } else if (eventKey === 'dropout_trigger_choice') {
    if (choiceId === 'try_go_back') {
      next.schoolDroppedOut = false;
      logText = 'Respect!! You fought back into class, apologized to the principal, and started studying 📚';
      tone = 'good';
      stats = { smarts: 10, happiness: 4 };
      schoolBonusDelta = 12;
    } else {
      next.schoolDroppedOut = true;
      next.droppedOutAge = next.age;
      next.matricTier = 'FAILED';
      moneyDelta = 350;
      logText = `You officially dropped out at Age ${next.age} and hit the streets hustling for R350 💰`;
      tone = 'bad';
      stats = { happiness: -5, smarts: -4 };
    }
  } else if (activityEv) {
    const choice = activityEv.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      money: next.money,
      health: next.stats.health,
      smarts: next.stats.smarts,
      looks: next.stats.looks,
      happiness: next.stats.happiness,
      smokingAddiction: next.smokingAddiction ?? 0,
      alcoholAddiction: next.alcoholAddiction ?? 0,
      drugAddiction: next.drugAddiction ?? 0,
      violenceLevel: next.violenceLevel ?? 0,
      schoolDroppedOut: Boolean(next.schoolDroppedOut),
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;
    violenceDelta = outcome.violenceDelta ?? 0;
    smokingDelta = outcome.smokingDelta ?? 0;
    alcoholDelta = outcome.alcoholDelta ?? 0;
    drugDelta = outcome.drugDelta ?? 0;
    schoolBonusDelta = outcome.schoolBonusDelta ?? 0;

    if (eventKey === DROPOUT_COMEBACK_STORY.id && choiceId === 'go_back_school') {
      next.schoolDroppedOut = false;
    }
    if (outcome.triggerBursary) {
      next.hasBursary = true;
    }

    if (next.age >= 15 && outcome.deathRisk && outcome.deathRisk > 0 && Math.random() * 100 < outcome.deathRisk) {
      fatalViolence = true;
      next.stats.health = 0;
      next.alive = false;
      next.deathCause = outcome.deathCause ?? 'Died during a risky street incident';
      logText = outcome.deathLogText ?? `💀 FATAL! ${next.deathCause}`;
      tone = 'bad';
    } else if (
      next.age >= 15 &&
      outcome.jailRisk &&
      outcome.jailRisk > 0 &&
      Math.random() * 100 < outcome.jailRisk
    ) {
      arrestedInJail = true;
      next.jailCount = (next.jailCount ?? 0) + 1;
      const bailFine = Math.min(next.money, 1500);
      moneyDelta -= bailFine;
      if (next.job) next.job = null;
      stats = { ...stats, happiness: (stats?.happiness ?? 0) - 10 };
      violenceDelta += 8;
      logText = `${outcome.jailLogText ?? '🚓 SAPS arrested you!'}${
        bailFine > 0 ? ` Paid ${formatRand(bailFine)} bail.` : ''
      }`;
      tone = 'bad';
    }

    if (outcome.relationshipDelta && outcome.relationshipDelta !== 0) {
      outcomeRelDelta = outcome.relationshipDelta;
      const contacts = ensureContacts(next);
      const relFilter = outcome.targetRelation ?? 'any';
      const candidates = contacts.filter((c) => {
        const r = c.relation.toLowerCase();
        if (relFilter === 'family') return r === 'family' || r === 'sister';
        if (relFilter === 'friend') return r === 'friend' || r === 'best friend';
        if (relFilter === 'partner') return r === 'girlfriend' || r === 'boyfriend' || r === 'partner';
        return r !== 'enemy';
      });
      const target = candidates.length > 0 ? pick(candidates) : contacts[0];
      if (target) {
        target.status = clampStat(target.status + outcome.relationshipDelta);
        next.contacts = contacts;
      }
    }
  } else if (violEv) {
    const choice = violEv.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      money: next.money,
      health: next.stats.health,
      smarts: next.stats.smarts,
      violenceLevel: next.violenceLevel ?? 0,
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;
    violenceDelta = outcome.violenceDelta ?? 0;

    // Age 15+ Death Risk roll
    if (next.age >= 15 && outcome.deathRisk && outcome.deathRisk > 0 && Math.random() * 100 < outcome.deathRisk) {
      fatalViolence = true;
      next.stats.health = 0;
      next.alive = false;
      next.deathCause = outcome.deathCause ?? 'Killed in a violent incident';
      logText = outcome.deathLogText ?? `💀 FATAL! ${next.deathCause}`;
      tone = 'bad';
    } else if (
      next.age >= 15 &&
      outcome.jailRisk &&
      outcome.jailRisk > 0 &&
      Math.random() * 100 < outcome.jailRisk
    ) {
      arrestedInJail = true;
      next.jailCount = (next.jailCount ?? 0) + 1;
      const bailFine = Math.min(next.money, 1500);
      moneyDelta -= bailFine;
      if (next.job) next.job = null;
      stats = {
        ...stats,
        happiness: (stats?.happiness ?? 0) - 10,
      };
      violenceDelta += 8;
      logText = `${outcome.jailLogText ?? '🚓 SAPS arrested you for violent crime!'}${
        bailFine > 0 ? ` Paid ${formatRand(bailFine)} bail.` : ''
      }`;
      tone = 'bad';
    }

    if (outcome.relationshipDelta && outcome.relationshipDelta !== 0) {
      outcomeRelDelta = outcome.relationshipDelta;
      const contacts = ensureContacts(next);
      const relFilter = outcome.targetRelation ?? 'any';
      const candidates = contacts.filter((c) => {
        const r = c.relation.toLowerCase();
        if (relFilter === 'family') return r === 'family' || r === 'sister';
        if (relFilter === 'friend') return r === 'friend' || r === 'best friend';
        if (relFilter === 'partner') return r === 'girlfriend' || r === 'boyfriend' || r === 'partner';
        return r !== 'enemy';
      });
      const target = candidates.length > 0 ? pick(candidates) : contacts[0];
      if (target) {
        target.status = clampStat(target.status + outcome.relationshipDelta);
        next.contacts = contacts;
      }
    }
  } else if (classEv) {
    const pCls: SocialClassId = next.socialClass ?? 'MIDDLE';
    const choice = classEv.getChoices(pCls).find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({ cls: pCls, money: next.money });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;
    if (next.age <= 13 && moneyDelta > 0) {
      // Children age 5-13 only keep term lunch money — turn family grant/windfall into home food & happiness
      moneyDelta = 0;
      stats = {
        ...(stats ?? {}),
        happiness: (stats?.happiness ?? 0) + 4,
        health: (stats?.health ?? 0) + 3,
      };
    }
  } else if (fiftySit) {
    const choice = fiftySit.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      money: next.money,
      smarts: next.stats.smarts,
      looks: next.stats.looks,
      health: next.stats.health,
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;

    if (outcome.setPartnerName) {
      next.partner = outcome.setPartnerName;
      const contacts = ensureContacts(next);
      if (!contacts.some((c) => c.name === outcome.setPartnerName)) {
        const partnerId = contacts.some((c) => c.id === 'c_partner')
          ? `c_partner_${Date.now()}`
          : 'c_partner';
        contacts.unshift(
          createDiversePerson({
            id: partnerId,
            relation: fiftySit.character.gender === 'Female' ? 'Girlfriend' : 'Boyfriend',
            group: 'Partner',
            status: 85,
            gender: fiftySit.character.gender,
            race: fiftySit.character.race,
            ageOffset: fiftySit.character.ageOffset ?? 0,
            personality: fiftySit.character.personality === 'Foolish' ? 'Foolish' : 'Popular',
            forcedName: outcome.setPartnerName,
          })
        );
        next.contacts = contacts;
      }
    }

    if (outcome.relationshipDelta && outcome.relationshipDelta !== 0) {
      outcomeRelDelta = outcome.relationshipDelta;
      const contacts = ensureContacts(next);
      const firstToken = fiftySit.character.name.replace(/^(Mr\.|Mrs\.|Ms\.|Gogo|Uncle)\s+/i, '').split(' ')[0].toLowerCase();
      const matched = contacts.find(
        (c) =>
          c.name.toLowerCase() === fiftySit.character.name.toLowerCase() ||
          c.name.toLowerCase().includes(firstToken)
      );
      const relFilter = outcome.targetRelation ?? 'any';
      const candidates = contacts.filter((c) => {
        const r = c.relation.toLowerCase();
        if (relFilter === 'family') return r === 'family' || r === 'sister';
        if (relFilter === 'friend') return r === 'friend' || r === 'best friend';
        if (relFilter === 'partner') return r === 'girlfriend' || r === 'boyfriend' || r === 'partner';
        return r !== 'enemy';
      });
      const target = matched ?? (candidates.length > 0 ? pick(candidates) : contacts[0]);
      if (target) {
        target.status = clampStat(target.status + outcome.relationshipDelta);
        next.contacts = contacts;
      }
    }

    // Update persistent character mood (e.g. Thandi Angry for 3 months if laughed at/betrayed, Happy if stood up for)
    if (!fiftySit.character.isSelf) {
      const charKey = normalizeNpcKey(fiftySit.character.name);
      const isNegativeOutcome =
        outcome.tone === 'bad' || (outcome.relationshipDelta ?? 0) < 0 || choiceId.includes('laugh') || choiceId.includes('walk');
      const isPositiveOutcome =
        (outcome.relationshipDelta ?? 0) > 0 || outcome.tone === 'good' || outcome.tone === 'milestone';
      const newMood: CharacterMood = isNegativeOutcome
        ? 'Angry'
        : isPositiveOutcome
        ? 'Happy'
        : 'Neutral';
      if (!next.npcMoodStates) next.npcMoodStates = {};
      const moodRec: NpcMoodRecord = {
        mood: newMood,
        angryMonthsRemaining: newMood === 'Angry' ? 3 : 0,
        memoryNote: outcome.logText,
      };
      next.npcMoodStates[charKey] = moodRec;
      const sitProfile = resolveCharacterProfile(fiftySit.character.name, fiftySit.character.personality);
      if (sitProfile.key && sitProfile.key !== charKey) {
        next.npcMoodStates[sitProfile.key] = moodRec;
      }
      if (Array.isArray(next.contacts)) {
        const firstToken = fiftySit.character.name.replace(/^(Mr\.|Mrs\.|Ms\.|Gogo|Uncle)\s+/i, '').split(' ')[0].toLowerCase();
        next.contacts = next.contacts.map((c) => {
          if (c.name.toLowerCase() === fiftySit.character.name.toLowerCase() || c.name.toLowerCase().includes(firstToken)) {
            return {
              ...c,
              mood: newMood,
              angryMonthsRemaining: newMood === 'Angry' ? 3 : 0,
              speechLine: getCharacterVoiceLine(c.name, c.personality ?? 'Normal', newMood),
            };
          }
          return c;
        });
      }
    }
  } else if (eventKey.startsWith('primary_')) {
    if (choiceId === 'study') {
      logText = 'You listened closely in class and got gold stars in your book 😊';
      tone = 'good';
      stats = { smarts: 10, happiness: -3 };
    } else if (choiceId === 'sports') {
      logText = 'You ran barefoot on sports day and played soccer every break ⚽';
      tone = 'good';
      stats = { health: 8, looks: 5, happiness: 5 };
    } else {
      logText = 'You hid the teacher’s chalk and made the whole class laugh 😈';
      tone = 'bad';
      stats = { happiness: 8, smarts: -5 };
    }
  } else if (eventKey.startsWith('highschool_')) {
    if (choiceId === 'study_hard') {
      logText = 'You stayed up late studying past exam papers 📚';
      tone = 'good';
      stats = { smarts: 8, happiness: -4 };
    } else if (choiceId === 'play_sports') {
      logText = 'You gave everything on the rugby and soccer fields after school ⚽';
      tone = 'good';
      stats = { health: 7, looks: 5, happiness: 5 };
    } else {
      const caught = Math.random() < 0.45;
      if (caught) {
        logText = 'You bunked Maths near the tuckshop and Mr. Nkosi caught you! Detention 😢';
        tone = 'bad';
        stats = { smarts: -6, happiness: -4 };
      } else {
        logText = 'You snuck out behind the sports pavilion with friends and never got caught 😏';
        tone = 'normal';
        stats = { happiness: 8, smarts: -6 };
      }
    }
  } else if (eventKey === 'matric_exams_17') {
    if (choiceId === 'cram_papers') {
      logText = 'You wrote your Matric exams after grinding past papers every night! You feel sharp 📚';
      tone = 'good';
      stats = { smarts: 7, happiness: -3 };
    } else if (choiceId === 'stay_calm') {
      logText = 'You wrote your Matric exams calmly with steady sleep and rooibos tea 😌';
      tone = 'good';
      stats = { smarts: 4, health: 4, happiness: 3 };
    } else {
      logText = 'You wrote your Matric exams and celebrated straight away with the matric crew! 🎉';
      tone = 'normal';
      stats = { happiness: 9, smarts: -4 };
    }
  } else if (eventKey === 'meet_someone') {
    const fullName = pending.crushName ?? 'them';
    const pGender = pending.crushGender ?? (next.gender === 'Male' ? 'Female' : 'Male');
    if (choiceId === 'ask_out') {
      if (!canDatePerson(next.gender, pGender)) {
        logText = `❌ You can't date ${fullName}. In this game: Men date Women, Women date Men.`;
        tone = 'bad';
      } else {
        const success = next.stats.looks + next.stats.happiness > 85 || Math.random() > 0.35;
        if (success) {
          next.partner = fullName;
          const contacts = ensureContacts(next);
          const pRace = pending.crushRace ?? inferRaceFromName(fullName);
          if (!contacts.some((c) => c.name === fullName)) {
          const partnerId = contacts.some((c) => c.id === 'c_partner')
            ? `c_partner_${Date.now()}`
            : 'c_partner';
          contacts.unshift(
            createDiversePerson({
              id: partnerId,
              relation: pGender === 'Female' ? 'Girlfriend' : 'Boyfriend',
              group: 'Partner',
              status: 86,
              gender: pGender,
              race: pRace,
              ageOffset: 0,
              personality: pick(ALL_PERSONALITIES),
              forcedName: fullName,
            })
          );
          next.contacts = contacts;
        }
        logText = `You asked ${fullName} out and they said yes! You are officially dating ❤️`;
        tone = 'milestone';
        stats = { happiness: 14 };
        } else {
          logText = `You asked ${fullName} out, but they said they are focusing on themselves 💔`;
          tone = 'bad';
          stats = { happiness: -6 };
        }
      }
    } else {
      logText = `You kept your headphones on and walked past ${fullName} 🚶`;
      tone = 'normal';
      stats = { smarts: 1 };
    }
  } else if (eventKey === 'person_insult_fight') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'fight') {
      const won = Math.random() > 0.45;
      if (won) {
        logText = `You threw hands with ${cName} and came out on top, though your knuckles hurt 🥊`;
        tone = 'bad';
        stats = { health: -6, happiness: 4, looks: -2 };
        contactDelta = -15;
      } else {
        logText = `${cName} landed a heavy punch and knocked you down! Eish 🤕`;
        tone = 'bad';
        stats = { health: -14, happiness: -10, looks: -4 };
        contactDelta = -10;
      }
    } else {
      logText = `You turned around and sprinted away from ${cName} before punches flew 🏃`;
      tone = 'normal';
      stats = { health: 2, happiness: -4, looks: -3 };
      contactDelta = -5;
    }
  } else if (eventKey === 'person_feminist_callout') {
    const cName = pending.contactName ?? 'She';
    if (choiceId === 'apologize') {
      logText = `You genuinely apologized to ${cName}. She nodded and respected you for owning it 🙏`;
      tone = 'good';
      stats = { smarts: 3, happiness: 4 };
      contactDelta = 12;
    } else {
      logText = `You argued back with ${cName}, and she dismantled your point in front of everybody! Relationship -25%, Reputation -8 🗣️`;
      tone = 'bad';
      stats = { happiness: -6, looks: -5 };
      contactDelta = -25;
    }
  } else if (eventKey === 'person_smart_help') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'thank') {
      logText = `You thanked ${cName} and studied together! You smashed the work 📚 (+8 Smarts)`;
      tone = 'good';
      stats = { smarts: 8, happiness: 5 };
      contactDelta = 15;
    } else {
      logText = `You ignored ${cName} and scrolled videos instead 📱`;
      tone = 'normal';
      stats = { smarts: -2, happiness: 2 };
      contactDelta = -8;
    }
  } else if (eventKey === 'person_smart_study_group') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'join_group') {
      logText = `Sharp sharp! You crushed past papers with ${cName}’s study group 📚 (+9 Smarts)`;
      tone = 'good';
      stats = { smarts: 9, happiness: 5 };
      contactDelta = 15;
    } else {
      logText = `You skipped ${cName}’s study group and scrolled all afternoon 📱`;
      tone = 'normal';
      stats = { happiness: 3, smarts: -2 };
      contactDelta = -6;
    }
  } else if (eventKey === 'person_smart_cheating') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'own_up') {
      logText = `You owned up, tore up the crib notes, and promised ${cName} you'll study properly 🙏`;
      tone = 'normal';
      stats = { smarts: 4, happiness: -3 };
      contactDelta = 5;
    } else {
      logText = `You got mad at ${cName}, landed in detention anyway, and lost trust 😬`;
      tone = 'bad';
      stats = { smarts: -4, happiness: -6 };
      contactDelta = -18;
    }
  } else if (eventKey === 'person_foolish_dare') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'join') {
      const busted = Math.random() < 0.5;
      if (busted) {
        logText = `You joined ${cName} and got chased off the wall by the neighbour's boerboel! 😂`;
        tone = 'bad';
        stats = { health: -6, happiness: 6, smarts: -3 };
      } else {
        logText = `You and ${cName} got away laughing with armfuls of sweet mangoes! 🥭`;
        tone = 'good';
        stats = { happiness: 10, health: 3, smarts: -2 };
      }
      contactDelta = 14;
    } else {
      logText = `You walked away from ${cName}'s crazy dare and stayed out of trouble 🚶`;
      tone = 'normal';
      stats = { smarts: 3 };
      contactDelta = -6;
    }
  } else if (eventKey === 'person_foolish_trouble') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'cover') {
      logText = `You covered for ${cName} and got kept after school, but they owe you big time 😅`;
      tone = 'normal';
      stats = { smarts: -3, happiness: 2 };
      contactDelta = 15;
    } else {
      logText = `You told the teacher the truth and walked away while ${cName} got detention 🚶`;
      tone = 'normal';
      stats = { smarts: 3 };
      contactDelta = -16;
    }
  } else if (eventKey === 'person_streetsmart_hustle') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'join_hustle') {
      const profit = randInt(400, 1800);
      moneyDelta = profit;
      logText = `You teamed up with ${cName} and made ${formatRand(profit)} flipping sneakers! 💰`;
      tone = 'good';
      stats = { smarts: 4, happiness: 7 };
      contactDelta = 14;
    } else {
      logText = `You passed on ${cName}'s hustle and chilled at home 🛋️`;
      tone = 'normal';
      stats = { happiness: 2 };
    }
  } else if (eventKey === 'person_aggressive_clash') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'stand_ground') {
      logText = `You refused to blink against ${cName}, and they respected your courage! 🔥`;
      tone = 'normal';
      stats = { happiness: 4, health: -3 };
      contactDelta = 6;
    } else {
      logText = `You stayed calm and cooled the tension down with ${cName} 🤝`;
      tone = 'good';
      stats = { smarts: 3, happiness: 3 };
      contactDelta = 10;
    }
  } else if (eventKey === 'person_religious_choir') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'attend') {
      logText = `You sang with ${cName}'s youth choir and enjoyed a huge plate of seven-colours Sunday lunch ⛪`;
      tone = 'good';
      stats = { happiness: 9, health: 3 };
      contactDelta = 16;
    } else {
      logText = `You stayed home and slept in instead of joining ${cName} 🛋️`;
      tone = 'normal';
      stats = { health: 2 };
      contactDelta = -4;
    }
  } else if (eventKey === 'person_kind_vetkoek') {
    const cName = pending.contactName ?? 'They';
    if (choiceId === 'tip' && next.money >= 50) {
      moneyDelta = -50;
      logText = `You enjoyed the warm vetkoek and handed ${cName} R50 for kindness ❤️`;
      tone = 'good';
      stats = { happiness: 9, health: 2 };
      contactDelta = 16;
    } else {
      logText = `You ate the warm vetkoek with ${cName} and had a lekker chat 😋`;
      tone = 'good';
      stats = { happiness: 8, health: 2 };
      contactDelta = 10;
    }
  } else if (eventKey === 'gang_war_choice') {
    if (choiceId === 'go_to_war') {
      const opp = buildRandomFightOpponent(next.age, next.streetCred ?? 10, {
        isGangWar: true,
        customRole: 'Rival Gang Enforcer',
      });
      next.activeFight = {
        id: `fight_${Date.now()}`,
        reason: `Rival gang invaded ${next.gang?.territory ?? 'your block'}!`,
        opponent: opp,
        playerHealth: Math.max(40, next.stats.health),
        playerMaxHealth: 100,
        round: 1,
        logs: [`🔥 Gang War! You squared up against ${opp.name} (${opp.role})!`],
        finished: false,
        weaponUsed: false,
        gunFired: false,
        gangBackupUsed: false,
      };
      logText = `You stepped up to defend ${next.gang?.name ?? 'your hood'} in a gang war fight! 🔥`;
      tone = 'bad';
    } else {
      next.streetCred = clampStat((next.streetCred ?? 10) - 12);
      logText = `You stayed home during the gang war. Your crew lost respect (-12 Street Cred) 🏠`;
      tone = 'bad';
      stats = { happiness: -10 };
    }
  } else if (eventKey === 'police_kill_arrest') {
    if (choiceId === 'hire_lawyer') {
      if (next.money >= 3000) {
        moneyDelta = -3000;
        logText = 'Your top Pretoria lawyer got the charges thrown out on self-defence! ⚖️';
        tone = 'good';
        stats = { happiness: 6 };
      } else {
        next.jailCount = (next.jailCount ?? 0) + 1;
        if (next.job) next.job = null;
        logText = 'You couldn’t afford R3,000 for the lawyer — spent 10 months in Sun City jail! 🚓';
        tone = 'bad';
        stats = { happiness: -25, health: -10 };
      }
    } else if (choiceId === 'bribe_cop') {
      if (next.money >= 1500 && Math.random() < 0.72) {
        moneyDelta = -1500;
        logText = 'The docket mysteriously vanished after R1,500 changed hands... Free man! 💸';
        tone = 'normal';
        stats = { happiness: 4 };
      } else {
        next.jailCount = (next.jailCount ?? 0) + 1;
        if (next.job) next.job = null;
        const fine = Math.min(next.money, 1500);
        moneyDelta = -fine;
        logText = 'Bribe rejected! SAPS locked you up and threw bribery charges on top! 🚓';
        tone = 'bad';
        stats = { happiness: -28 };
      }
    } else if (choiceId === 'run_police') {
      if (Math.random() < 0.45) {
        logText = 'You jumped out the back of the SAPS van and disappeared into the township! 🏃';
        tone = 'normal';
        next.streetCred = clampStat((next.streetCred ?? 10) + 12);
        stats = { health: -8, happiness: 5 };
      } else {
        next.jailCount = (next.jailCount ?? 0) + 1;
        if (next.job) next.job = null;
        logText = 'Police tackled you outside the court gates! Locked up hard 🚓';
        tone = 'bad';
        stats = { health: -18, happiness: -25 };
      }
    } else {
      next.jailCount = (next.jailCount ?? 0) + 1;
      if (next.job) next.job = null;
      logText = 'You pleaded guilty and served tough time in prison before getting out 🚓';
      tone = 'bad';
      stats = { happiness: -22, health: -8 };
    }
  } else if (eventKey === 'cinema_noisy_talker') {
    if (choiceId === 'tell_quiet') {
      logText = 'You turned around and gave a sharp "Shhh!" — the row went whisper-quiet so you enjoyed the whole film! 🎬';
      tone = 'good';
      stats = { happiness: 10, smarts: 2 };
    } else if (choiceId === 'move_seats') {
      logText = 'You moved up to empty front-VIP seats with zero distractions! 🍿';
      tone = 'good';
      stats = { happiness: 8 };
    } else {
      logText = 'Things boiled over in the cinema aisle over talking during the movie!';
      tone = 'bad';
      next.activeFight = {
        id: `fight_${Date.now()}`,
        reason: 'Loud cinema talker shoved your popcorn!',
        opponent: buildRandomFightOpponent(next.age, next.streetCred ?? 10, { customName: 'Loud Cinema Guy', customRole: 'Noisy Viewer' }),
        playerHealth: Math.max(40, next.stats.health),
        playerMaxHealth: 100,
        round: 1,
        logs: ['🥊 Cinema aisle fight started!'],
        finished: false,
        weaponUsed: false,
        gunFired: false,
        gangBackupUsed: false,
      };
    }
  } else if (eventKey === 'football_fan_fight') {
    if (choiceId === 'join_brawl') {
      logText = 'You charged into the rival supporters outside the gates!';
      tone = 'bad';
      next.activeFight = {
        id: `fight_${Date.now()}`,
        reason: 'Stadium rivalry boiled over after full time!',
        opponent: buildRandomFightOpponent(next.age, next.streetCred ?? 10, { customName: 'Rival Ultra', customRole: 'Stadium Brawler' }),
        playerHealth: Math.max(40, next.stats.health),
        playerMaxHealth: 100,
        round: 1,
        logs: ['⚽ Stadium gate brawl erupted!'],
        finished: false,
        weaponUsed: false,
        gunFired: false,
        gangBackupUsed: false,
      };
    } else if (choiceId === 'film_tiktok') {
      const gained = randInt(250, 1200);
      if (next.tiktok) {
        next.tiktok.followers += gained;
        next.tiktok.totalLikes += gained * 4;
      }
      logText = `📱 You filmed the stadium chaos cleanly from safe ground and gained +${gained} TikTok followers!`;
      tone = 'milestone';
      stats = { happiness: 12, smarts: 3 };
    } else {
      logText = 'You dipped out the side gate calmly avoiding flying bottles 🏃';
      tone = 'normal';
      stats = { smarts: 4, health: 2 };
    }
  } else if (SA_180_INTERACTIONS.some((e) => e.id === eventKey)) {
    const saEv = SA_180_INTERACTIONS.find((e) => e.id === eventKey)!;
    const ch = saEv.choices.find((c) => c.id === choiceId);
    if (!ch) return next;
    const res = ch.apply({
      age: next.age,
      money: next.money,
      smarts: next.stats.smarts,
      streetCred: next.streetCred ?? 10,
      health: next.stats.health,
    });
    logText = res.logText;
    tone = res.tone;
    stats = res.stats;
    moneyDelta = res.moneyDelta ?? 0;
    violenceDelta = res.violenceDelta ?? 0;
    drugDelta = res.drugDelta ?? 0;
    smokingDelta = res.smokingDelta ?? 0;
    alcoholDelta = res.alcoholDelta ?? 0;
    if (res.streetCredDelta) {
      next.streetCred = clampStat((next.streetCred ?? 10) + res.streetCredDelta);
    }
    if (res.copRisk && res.copRisk > 0) {
      maybeTriggerCopEncounter(next, res.copReason ?? saEv.title, res.copRisk);
    }
    if (res.startFight) {
      const sf = res.startFight;
      next.activeFight = {
        id: `fight_${Date.now()}`,
        reason: sf.reason,
        opponent: {
          name: sf.opponentName,
          role: sf.opponentRole,
          emoji: sf.isGangWar ? '😈' : '🥊',
          maxHealth: sf.hp,
          health: sf.hp,
          minDmg: sf.minDmg,
          maxDmg: sf.maxDmg,
          cashDrop: sf.cashDrop,
          streetGain: sf.isGangWar ? 16 : 10,
          isGangWar: sf.isGangWar,
          isFatalCapable: next.age >= 15,
        },
        playerHealth: Math.max(40, next.stats.health),
        playerMaxHealth: 100,
        round: 1,
        logs: [`🥊 Fight started: ${sf.reason}`],
        finished: false,
        weaponUsed: false,
        gunFired: false,
        gangBackupUsed: false,
      };
    }
  } else if (JOB_INTERACTIONS_CATALOGUE.some((e) => e.id === eventKey)) {
    const jEv = JOB_INTERACTIONS_CATALOGUE.find((e) => e.id === eventKey)!;
    const ch = jEv.choices.find((c) => c.id === choiceId);
    if (!ch) return next;
    logText = ch.outcomeText;
    tone = ch.tone;
    stats = {
      health: ch.healthDelta,
      happiness: ch.happinessDelta,
      smarts: ch.smartsDelta,
      looks: ch.looksDelta,
    };
    moneyDelta = ch.moneyDelta ?? 0;
    if (ch.streetCredDelta) {
      next.streetCred = clampStat((next.streetCred ?? 10) + ch.streetCredDelta);
    }
    if (ch.copRisk && ch.copRisk > 0) {
      maybeTriggerCopEncounter(next, ch.copReason ?? jEv.title, ch.copRisk);
    }
  } else if (dynScenario) {
    const choice = dynScenario.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      money: next.money,
      smarts: next.stats.smarts,
      streetCred: next.streetCred ?? 10,
      partner: next.partner,
      jobTitle: next.job?.title,
      gangName: next.gang?.name,
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;
    drugDelta = outcome.drugAddictionDelta ?? 0;
    if (outcome.streetCredDelta) {
      next.streetCred = clampStat((next.streetCred ?? 10) + outcome.streetCredDelta);
    }
    if (outcome.quitJob || outcome.fired) {
      next.job = null;
      if (next.age >= 18 && next.livingPlaceId && !['parents_free', 'parents_paid', 'homeless'].includes(next.livingPlaceId)) {
        next.jobLossEvictionPending = true;
        logText = `${logText} 🚨 You lost your job! How will you pay rent? You have 3 months to find a new job or be evicted!`;
      }
    }
    if (outcome.breakUp) {
      next.partner = null;
      next.crushCooldownMonths = 3;
      stats = {
        ...stats,
        happiness: Math.min(stats?.happiness ?? 0, -30),
      };
      const contacts = ensureContacts(next);
      contacts.forEach((c) => {
        if (['girlfriend', 'boyfriend', 'partner'].includes(c.relation.toLowerCase())) {
          c.group = 'Friends';
          c.relation = 'Ex';
          c.status = Math.max(0, c.status - 35);
          c.mood = 'Heartbroken';
        }
      });
      next.contacts = contacts;
    }
    if (outcome.relationshipDelta) {
      outcomeRelDelta = outcome.relationshipDelta;
      const contacts = ensureContacts(next);
      const target =
        contacts.find((c) => ['girlfriend', 'boyfriend', 'partner'].includes(c.relation.toLowerCase())) ??
        contacts[0];
      if (target) {
        target.status = clampStat(target.status + outcome.relationshipDelta);
        next.contacts = contacts;
      }
    }
    if (next.age >= 15 && outcome.deathRisk && outcome.deathRisk > 0 && Math.random() * 100 < outcome.deathRisk) {
      fatalViolence = true;
      next.stats.health = 0;
      next.alive = false;
      next.deathCause = outcome.deathCause ?? 'Died in a street incident';
      logText = `💀 FATAL! ${next.deathCause}`;
      tone = 'bad';
    } else if (next.age >= 15 && outcome.jailRisk && outcome.jailRisk > 0 && Math.random() * 100 < outcome.jailRisk) {
      maybeTriggerCopEncounter(next, dynScenario.title, 100);
      logText = `${logText} 🚨 SAPS sirens right behind you!`;
      tone = 'bad';
    }
    if (!fatalViolence && outcome.startFight) {
      const sf = outcome.startFight;
      next.activeFight = {
        id: `fight_${Date.now()}`,
        reason: sf.reason,
        opponent: {
          name: sf.opponentName,
          role: sf.opponentRole,
          emoji: sf.isGangWar ? '😈' : '🥊',
          maxHealth: sf.hp,
          health: sf.hp,
          minDmg: sf.minDmg,
          maxDmg: sf.maxDmg,
          cashDrop: sf.cashDrop,
          streetGain: sf.isGangWar ? 16 : 10,
          isGangWar: sf.isGangWar,
          isFatalCapable: next.age >= 15,
        },
        playerHealth: Math.max(40, next.stats.health),
        playerMaxHealth: 100,
        round: 1,
        logs: [`🥊 Fight started: ${sf.reason}`],
        finished: false,
        weaponUsed: false,
        gunFired: false,
        gangBackupUsed: false,
      };
    }
  } else if (eventKey === 'job_challenge_sleep' || eventKey === 'job_challenge_snitch' || eventKey === 'job_challenge_deadline') {
    if (eventKey === 'job_challenge_sleep') {
      if (choiceId === 'apologise') {
        next.workPerformance = clampStat((next.workPerformance ?? 65) + 4);
        logText = 'You apologised sincerely and stayed 2 hours late finishing tasks (+4% Performance).';
        tone = 'good';
        stats = { happiness: -4 };
      } else if (choiceId === 'lie_sick') {
        next.bossMood = 'Strict';
        logText = 'Boss raised an eyebrow at your flu excuse, but let you off with a warning glare.';
        tone = 'normal';
      } else {
        next.jobWarnings = (next.jobWarnings ?? 0) + 1;
        next.bossMood = 'Angry';
        next.workPerformance = clampStat((next.workPerformance ?? 65) - 12);
        logText = `Boss hated your attitude! Job Warning ${next.jobWarnings}/3 issued!`;
        tone = 'bad';
        stats = { happiness: -8 };
      }
    } else if (eventKey === 'job_challenge_snitch') {
      if (choiceId === 'defend_calm') {
        next.workPerformance = clampStat((next.workPerformance ?? 65) + 8);
        logText = 'You showed clean deliverables to HR — boss sided with you! (+8% Performance)';
        tone = 'good';
        stats = { happiness: 6 };
      } else {
        next.jobWarnings = (next.jobWarnings ?? 0) + 1;
        next.betrayedCount = (next.betrayedCount ?? 0) + 1;
        logText = `Office shouting match! HR issued Warning ${next.jobWarnings}/3.`;
        tone = 'bad';
        stats = { happiness: -10 };
      }
    } else {
      if (choiceId === 'all_nighter') {
        next.workPerformance = clampStat((next.workPerformance ?? 65) + 12);
        logText = 'Clutch recovery!! Delivered the deck right on the dot (+12% Performance)! ⚡';
        tone = 'milestone';
        stats = { happiness: 6, health: -4 };
      } else {
        next.jobWarnings = (next.jobWarnings ?? 0) + 1;
        logText = `Client frowned at the delay — Boss issued Warning ${next.jobWarnings}/3.`;
        tone = 'bad';
        stats = { happiness: -6 };
      }
    }
    if (next.job && (next.jobWarnings ?? 0) >= 3) {
      const firedJob = next.job.title;
      next.job = null;
      next.jobWarnings = 0;
      next.timesFired = (next.timesFired ?? 0) + 1;
      logText = `${logText} 📦 3 Warnings Reached -> FIRED from ${firedJob}!`;
      tone = 'bad';
    }
  } else if (eventKey === 'revenge_mall_ambush') {
    const threat = (next.revengeThreats ?? []).find((r) => r.avengerId === pending.contactId);
    if (choiceId === 'run') {
      if (Math.random() < 0.65) {
        logText = `You sprinted out the mall parking lot and escaped ${pending.contactName}!`;
        tone = 'good';
      } else {
        stats = { health: -18, happiness: -12 };
        logText = `${pending.contactName} caught your jacket near the escalators and landed heavy shots! (-18 Health)`;
        tone = 'bad';
      }
    } else if (choiceId === 'fight') {
      next.activeFight = {
        id: `fight_mall_${Date.now()}`,
        reason: `Mall showdown with ${pending.contactName}`,
        opponent: {
          name: pending.contactName ?? 'Avenger',
          role: `Avenger (${threat?.reason ?? 'Revenge'})`,
          emoji: '🔴',
          maxHealth: 105,
          health: 105,
          minDmg: 11,
          maxDmg: 21,
          cashDrop: randInt(400, 1400),
          streetGain: 16,
          isFatalCapable: true,
          avengerId: pending.contactId,
        },
        playerHealth: Math.max(35, next.stats.health),
        playerMaxHealth: 100,
        round: 1,
        logs: [`🔴 Faced ${pending.contactName} in the mall!`],
        finished: false,
        weaponUsed: false,
        gunFired: false,
        gangBackupUsed: false,
      };
      logText = `You squared up to fight ${pending.contactName} at the mall! 👊`;
      tone = 'bad';
    } else {
      if (Math.random() < 0.72) {
        logText = `You ducked inside a clothing store and lost ${pending.contactName} cleanly.`;
        tone = 'normal';
      } else {
        stats = { health: -15 };
        logText = `${pending.contactName} spotted you behind the racks and threw a bottle! (-15 Health)`;
        tone = 'bad';
      }
    }
  } else if (eventKey === 'kid_sick_choice') {
    const contacts = ensureContacts(next);
    const kid = contacts.find((c) => c.id === pending.contactId);
    if (choiceId === 'doctor' && next.money >= 500) {
      moneyDelta = -500;
      if (kid) {
        kid.isSick = false;
        kid.health = 96;
        kid.status = clampStat(kid.status + 14);
        kid.trust = clampStat((kid.trust ?? 70) + 12);
      }
      logText = `Took ${pending.contactName} to the doctor (-R500) — recovered fast! ❤️`;
      tone = 'good';
      stats = { happiness: 10 };
    } else {
      if (kid) {
        kid.health = Math.max(25, (kid.health ?? 80) - 25);
        kid.status = clampStat(kid.status - 18);
        kid.trust = clampStat((kid.trust ?? 70) - 20);
      }
      logText = `You ignored ${pending.contactName} while sick — Relationship & Trust plunged! 😢`;
      tone = 'bad';
      stats = { happiness: -12 };
    }
    next.contacts = contacts;
  } else if (eventKey === 'kid_allowance_choice') {
    const contacts = ensureContacts(next);
    const kid = contacts.find((c) => c.id === pending.contactId);
    if (choiceId === 'give_200' && next.money >= 200) {
      moneyDelta = -200;
      if (kid) {
        kid.status = clampStat(kid.status + 12);
        kid.trust = clampStat((kid.trust ?? 70) + 10);
      }
      logText = `Gave ${pending.contactName} R200 for the school trip! (+12% Rel, +10 Trust) 🎒`;
      tone = 'good';
      stats = { happiness: 6 };
    } else {
      if (kid) {
        kid.status = clampStat(kid.status - 10);
        kid.trust = clampStat((kid.trust ?? 70) - 8);
      }
      logText = `Told ${pending.contactName} there’s no money for trips right now.`;
      tone = 'bad';
    }
    next.contacts = contacts;
  } else if (eventKey === 'partner_betrayal_choice') {
    const contacts = ensureContacts(next);
    const p = contacts.find((c) => c.id === pending.contactId);
    if (choiceId === 'dump') {
      next.partner = null;
      if (p) {
        p.relation = 'Ex';
        p.group = 'Rivals';
        p.isMarried = false;
        p.status = 5;
        p.trust = 0;
      }
      logText = `You dumped ${pending.contactName} on the spot after catching their betrayal! 🚪`;
      tone = 'bad';
      stats = { happiness: -10 };
    } else {
      if (p) {
        p.status = clampStat(p.status - 20);
        p.trust = clampStat((p.trust ?? 40) - 20);
      }
      logText = `You forgave ${pending.contactName}, though trust is hanging by a thread...`;
      tone = 'bad';
      stats = { happiness: -18 };
    }
    next.contacts = contacts;
  } else if (eventKey === 'bl_mischief_maker') {
    if (choiceId === 'cause_trouble') {
      if (Math.random() < 0.55) {
        const loot = randInt(25, 140);
        moneyDelta = loot;
        stats = { happiness: 10, smarts: -2 };
        next.karma = clampStat((next.karma ?? 50) - 8);
        logText = `You pulled off a wild prank and pocketed ${formatRand(loot)} before sprinting home! 😈`;
        tone = 'milestone';
      } else {
        stats = { happiness: -8, health: -4 };
        next.karma = clampStat((next.karma ?? 50) - 10);
        logText = 'You got busted egging a neighbour’s gate and got grounded all weekend! 😬';
        tone = 'bad';
      }
    } else {
      stats = { smarts: 2 };
      next.karma = clampStat((next.karma ?? 50) + 3);
      logText = 'You decided to stay out of trouble and walked straight home.';
      tone = 'normal';
    }
  } else if (eventKey === 'bl_bully') {
    const bullyName = pending.contactName ?? 'Thabo';
    if (choiceId === 'attack_him') {
      next.pendingAttackEncounter = {
        targetName: bullyName,
        targetGender: 'Male',
        reason: `${bullyName} cornered you and demanded your lunch money`,
      };
      logText = `You stepped up to ${bullyName} — pick your attack move! 👊`;
      tone = 'bad';
    } else if (choiceId === 'big_brother') {
      stats = { happiness: 6 };
      logText = `Your big brother pulled up after school and scared ${bullyName} off for good! 💪`;
      tone = 'good';
    } else if (choiceId === 'report') {
      stats = { smarts: 3, happiness: 2 };
      logText = `You reported ${bullyName} to the principal and he got 3 days detention!`;
      tone = 'good';
    } else {
      stats = { happiness: -8 };
      logText = `You stood frozen and let ${bullyName} push you around (-8 Happiness).`;
      tone = 'bad';
    }
  } else if (eventKey === 'bl_troublemaker') {
    const tmName = pending.contactName ?? 'Jessica';
    if (choiceId === 'attack') {
      next.pendingAttackEncounter = {
        targetName: tmName,
        targetGender: 'Female',
        reason: `${tmName} ripped your textbook in half`,
      };
      logText = `You snapped at ${tmName} — pick your attack move! 👊`;
      tone = 'bad';
    } else if (choiceId === 'report') {
      stats = { smarts: 4, happiness: 3 };
      logText = `You reported ${tmName} to the teacher and she had to replace your textbook!`;
      tone = 'good';
    } else if (choiceId === 'laugh') {
      stats = { happiness: 4 };
      logText = `You laughed it off and asked ${tmName} if she feels better now 😂`;
      tone = 'normal';
    } else {
      stats = { happiness: -4 };
      logText = `You ignored ${tmName} and taped your textbook back together.`;
      tone = 'normal';
    }
  } else if (eventKey === 'bl_sickness') {
    const sickName = pending.sicknessName ?? next.activeSickness ?? 'Flu';
    const cost = next.age < 18 ? 150 : 450;
    if (choiceId === 'see_doctor') {
      if (next.age < 18 || next.money >= cost) {
        if (next.age >= 18) moneyDelta = -cost;
        next.activeSickness = null;
        stats = { health: 16, happiness: 6 };
        logText = `You visited the doctor (${next.age < 18 ? 'covered by parents' : formatRand(cost)}) and cured your ${sickName}! 🏥`;
        tone = 'good';
      } else {
        stats = { health: -6 };
        logText = `You couldn't afford the ${formatRand(cost)} doctor fee — still suffering from ${sickName}.`;
        tone = 'bad';
      }
    } else {
      stats = { health: -7, happiness: -4 };
      logText = `You ignored your ${sickName} and tried to sleep it off (-7 Health). 🤒`;
      tone = 'bad';
    }
  } else if (eventKey === 'bl_new_friend') {
    const cand = pending.friendCandidate;
    if (choiceId === 'accept' && cand) {
      const contacts = ensureContacts(next);
      contacts.push({
        id: `c_blf_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        name: cand.name,
        relation: 'Friend',
        group: 'Friends',
        status: randInt(62, 82),
        gender: cand.gender,
        race: cand.race,
        ageOffset: cand.age - next.age,
        personality: 'Popular',
        traits: {
          smartness: cand.smarts,
          kindness: randInt(48, 88),
          aggression: Math.round(cand.craziness * 0.6),
        },
        looks: cand.looks,
      });
      next.contacts = contacts;
      stats = { happiness: 8 };
      logText = `You accepted ${cand.name}'s friend request! They are now in your Friends list 🤝`;
      tone = 'good';
    } else {
      logText = `You declined ${cand?.name ?? 'your classmate'}'s friend request.`;
      tone = 'normal';
    }
  } else if (eventKey === 'bl_unfriended') {
    const fname = pending.contactName ?? 'Victoria';
    const contacts = ensureContacts(next);
    const target = contacts.find((c) => c.id === pending.contactId || c.name === fname);
    if (choiceId === 'salvage') {
      if (Math.random() < 0.55) {
        if (target) target.status = clampStat(target.status + 12);
        stats = { happiness: 6 };
        logText = `You talked things out with ${fname} and saved the friendship! ❤️`;
        tone = 'good';
      } else {
        if (target) target.group = 'Rivals';
        stats = { happiness: -8 };
        logText = `You tried to salvage things with ${fname}, but they left you on read 😢`;
        tone = 'bad';
      }
    } else if (choiceId === 'insult') {
      if (target) {
        target.group = 'Rivals';
        target.status = 5;
      }
      stats = { happiness: -4 };
      logText = `You roasted ${fname} right back before blocking their number! 🔥`;
      tone = 'bad';
    } else {
      if (target) {
        next.contacts = contacts.filter((c) => c.id !== target.id);
      }
      stats = { happiness: -5 };
      logText = `You decided to let ${fname} go and move on peacefully.`;
      tone = 'normal';
    }
  } else if (eventKey === 'bl_magic_lessons') {
    if (choiceId === 'ask_permission') {
      if (Math.random() < 0.65) {
        stats = { smarts: 6, happiness: 8 };
        logText = 'Your parents said yes! You mastered card tricks and amazed your class (+6 Smarts, +8 Happiness) 🪄';
        tone = 'milestone';
      } else {
        stats = { happiness: -5 };
        logText = 'Your parents laughed and said magic lessons are a waste of money 😢';
        tone = 'bad';
      }
    } else {
      logText = 'You walked past the magic lessons poster.';
      tone = 'normal';
    }
  } else if (eventKey === 'bl_freelance_gig') {
    if (choiceId === 'check_gigs') {
      next.pendingOpenGigs = true;
      logText = 'You opened the Freelance Gigs board to look for quick cash! 💵';
      tone = 'good';
    } else {
      logText = 'You closed your banking app and took a nap instead.';
      tone = 'normal';
    }
  } else if (growEv) {
    const choice = growEv.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      months: next.months,
      smarts: next.stats.smarts,
      health: next.stats.health,
      money: next.money,
      schoolProgress: next.schoolProgress ?? undefined,
      toddlerSkills: next.toddlerSkills,
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;

    if (outcome.setSickMonths && outcome.setSickMonths > 0) {
      next.sicknessMonthsRemaining = outcome.setSickMonths;
      next.activeSickness = outcome.setSickName ?? 'Tummy Bug';
    }
    if (outcome.toddlerSkillDelta) {
      const baseTot = next.toddlerSkills ?? createInitialToddlerSkills(next.age, next.months);
      const totRes = advanceToddlerSkills(baseTot, outcome.toddlerSkillDelta);
      next.toddlerSkills = totRes.skills;
      if (totRes.newlyUnlocked.length > 0) {
        logText = `${logText} 🎉 ${totRes.newlyUnlocked.join(' ')}`;
        tone = 'milestone';
      }
    }
    if (next.schoolProgress) {
      if (outcome.studyDelta) {
        next.schoolProgress.studyBoostThisGrade = Math.max(
          -20,
          Math.min(30, next.schoolProgress.studyBoostThisGrade + outcome.studyDelta)
        );
        schoolBonusDelta = outcome.studyDelta;
      }
      if (outcome.naughtyDelta) {
        next.schoolProgress.naughtyActionsThisGrade += outcome.naughtyDelta;
        next.schoolProgress.teacher.naughtyCount += outcome.naughtyDelta;
      }
      if (outcome.rememberNaughty) {
        next.schoolProgress.teacher.remembersNaughty = true;
      }
      if (outcome.teacherMood) {
        next.schoolProgress.teacher.mood = outcome.teacherMood;
      }
      if (outcome.tradeDelta && next.schoolProgress.tradeSkills) {
        next.schoolProgress.tradeSkills = {
          plumbing: clampStat(next.schoolProgress.tradeSkills.plumbing + (outcome.tradeDelta.plumbing ?? 0)),
          electrician: clampStat(next.schoolProgress.tradeSkills.electrician + (outcome.tradeDelta.electrician ?? 0)),
          mechanic: clampStat(next.schoolProgress.tradeSkills.mechanic + (outcome.tradeDelta.mechanic ?? 0)),
        };
      }
    }
    if (outcome.footballDelta) {
      next.footballSkill = clampStat((next.footballSkill ?? 0) + outcome.footballDelta);
    }
  } else if (dramaEv) {
    const choice = dramaEv.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      money: next.money,
      smarts: next.stats.smarts,
      looks: next.stats.looks,
      health: next.stats.health,
      playerGender: next.gender,
      partnerName: next.partner,
      characterName: pending.contactName ?? dramaEv.fallbackCharacter.name,
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats ? { ...outcome.stats } : undefined;
    moneyDelta = outcome.moneyDelta ?? 0;
    if (outcome.streetCredDelta) {
      next.streetCred = clampStat((next.streetCred ?? 10) + outcome.streetCredDelta);
    }

    const contacts = ensureContacts(next);
    const targetName = pending.contactName ?? dramaEv.fallbackCharacter.name;
    let target =
      (pending.contactId ? contacts.find((c) => c.id === pending.contactId) : undefined) ??
      contacts.find((c) => c.name.toLowerCase() === targetName.toLowerCase());

    if (outcome.relationshipDelta && target) {
      outcomeRelDelta = outcome.relationshipDelta;
      target.status = clampStat(target.status + outcome.relationshipDelta);
    } else if (outcome.relationshipDelta) {
      outcomeRelDelta = outcome.relationshipDelta;
    }

    const resultingMood: CharacterMood =
      outcome.npcMood ??
      (outcome.tone === 'bad' || (outcome.relationshipDelta ?? 0) < 0
        ? 'Angry'
        : outcome.tone === 'good' || outcome.tone === 'milestone' || (outcome.relationshipDelta ?? 0) > 0
        ? 'Happy'
        : 'Neutral');

    if (!next.npcMoodStates) next.npcMoodStates = {};
    const moodRec: NpcMoodRecord = {
      mood: resultingMood,
      angryMonthsRemaining: resultingMood === 'Angry' ? 3 : 0,
      memoryNote: outcome.memoryNote ?? outcome.logText,
    };
    next.npcMoodStates[normalizeNpcKey(targetName)] = moodRec;

    if (target) {
      target.mood = resultingMood;
      target.angryMonthsRemaining = resultingMood === 'Angry' ? 3 : 0;
      target.memoryNote = outcome.memoryNote ?? outcome.logText;
      target.speechLine = getCharacterVoiceLine(target.name, target.personality ?? 'Normal', resultingMood);
    }

    if (outcome.startDating) {
      const candidateGender = target?.gender ?? (next.gender === 'Male' ? 'Female' : 'Male');
      if (!canDatePerson(next.gender, candidateGender)) {
        logText = `❌ You can't date ${targetName}. In this game: Men date Women, Women date Men.`;
        tone = 'bad';
      } else {
        next.crushCooldownMonths = null;
        contacts.forEach((c) => {
          if (c.group === 'Partner' && c.name.toLowerCase() !== targetName.toLowerCase()) {
            c.group = 'Friends';
            c.relation = 'Ex';
            c.isMarried = false;
            c.isEngaged = false;
          }
        });
        if (!target) {
          const pGender: Gender = next.gender === 'Male' ? 'Female' : 'Male';
          const pRace = inferRaceFromName(targetName);
          target = createDiversePerson({
            id: `c_partner_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            relation: pGender === 'Female' ? 'Girlfriend' : 'Boyfriend',
            group: 'Partner',
            status: clampStat(74 + (outcome.relationshipDelta ?? 10)),
            gender: pGender,
            race: pRace,
            ageOffset: 0,
            personality: dramaEv.fallbackCharacter.personality as PersonPersonality,
            forcedName: targetName,
            seed: randInt(1, 20),
          });
          contacts.unshift(target);
        } else {
          target.group = 'Partner';
          target.relation = (target.gender ?? 'Female') === 'Female' ? 'Girlfriend' : 'Boyfriend';
          target.status = clampStat(Math.max(72, target.status + (outcome.relationshipDelta ?? 10)));
        }
        target.mood = 'Happy';
        target.memoryNote = outcome.memoryNote ?? `Started dating at Age ${next.age}.`;
        next.partner = target.name;
        next.partnersCount = (next.partnersCount ?? 0) + 1;
      }
    }

    if (outcome.breakUp) {
      next.partner = null;
      next.crushCooldownMonths = 3;
      stats = {
        ...stats,
        happiness: Math.min(stats?.happiness ?? 0, -30),
      };
      contacts.forEach((c) => {
        if (c.group === 'Partner' || (target && c.id === target.id)) {
          c.group = 'Friends';
          c.relation = 'Ex';
          c.isMarried = false;
          c.isEngaged = false;
          c.status = clampStat(c.status - 35);
          c.mood = 'Heartbroken';
        }
      });
    }

    if (outcome.triggerPregnancy && !next.pendingBabyPrompt) {
      const partnerContact =
        contacts.find((c) => c.group === 'Partner' || c.name === next.partner) ?? target;
      const kidGender: Gender = Math.random() > 0.5 ? 'Female' : 'Male';
      const kidRace: RaceBackground = next.playerRace ?? partnerContact?.race ?? 'Black';
      const surname =
        next.name.trim().split(/\s+/).slice(1).join(' ') || pick(SA_NAME_POOLS[kidRace].surnames);
      const suggestedFirstName = pick(
        kidGender === 'Female' ? SA_NAME_POOLS[kidRace].Female : SA_NAME_POOLS[kidRace].Male
      );
      next.pendingBabyPrompt = {
        id: `baby_${Date.now()}`,
        partnerId: partnerContact?.id ?? `partner_${Date.now()}`,
        partnerName: partnerContact?.name ?? next.partner ?? targetName,
        gender: kidGender,
        race: kidRace,
        suggestedFirstName,
        surname,
      };
    }

    if (outcome.grantClothingId) {
      const granted = findClothingById(outcome.grantClothingId);
      next.ownedClothing = Array.from(new Set([...(next.ownedClothing ?? []), outcome.grantClothingId]));
      if (granted) {
        const spec = getClothingVisualSpec(granted);
        next.equippedOutfit = {
          ...(next.equippedOutfit ?? {}),
          [spec.slot === 'hat'
            ? 'hatId'
            : spec.slot === 'top'
            ? 'topId'
            : spec.slot === 'bottoms'
            ? 'bottomsId'
            : spec.slot === 'shoes'
            ? 'shoesId'
            : spec.slot === 'glasses'
            ? 'glassesId'
            : 'accessoryId']: granted.id,
        };
      }
    }

    if (outcome.removeShoesId) {
      const prevShoeId = next.equippedOutfit?.shoesId;
      if (prevShoeId) {
        next.ownedClothing = (next.ownedClothing ?? []).filter((cid) => cid !== prevShoeId);
      }
      next.equippedOutfit = {
        ...(next.equippedOutfit ?? {}),
        shoesId: null,
      };
    }

    if (next.age >= 15 && choice.deathRisk && choice.deathRisk > 0 && Math.random() * 100 < choice.deathRisk) {
      fatalViolence = true;
      next.stats.health = 0;
      next.alive = false;
      next.deathCause = 'Killed during a street confrontation';
      logText = `💀 FATAL! ${next.deathCause}`;
      tone = 'bad';
    } else if (next.age >= 15 && choice.jailRisk && choice.jailRisk > 0 && Math.random() * 100 < choice.jailRisk) {
      maybeTriggerCopEncounter(next, dramaEv.title, 100);
      logText = `${logText} 🚨 SAPS showed up!`;
      tone = 'bad';
    }

    next.contacts = contacts;
  } else if (CAREER_WORLD_SCENARIOS.some((s) => s.id === eventKey)) {
    const cwRes = resolveCareerScenarioChoice(next, eventKey, choiceId);
    if (!cwRes.handled) return next;
    logText = cwRes.logText;
    tone = cwRes.tone;
    moneyDelta = cwRes.moneyDelta;
    stats = cwRes.stats;
    if (cwRes.fatal) {
      fatalViolence = true;
    }
  } else if (eventKey.startsWith('fallback_')) {
    if (eventKey === 'fallback_job_hunt') {
      stats = choiceId === 'send_cv' ? { smarts: 2, happiness: 2 } : { happiness: 3 };
      logText =
        choiceId === 'send_cv'
          ? 'You sent out fresh CV applications and tightened your profile. Opportunities are warming up! 📄'
          : 'You messaged contacts about casual weekend shifts and got a few leads. 🤝';
      tone = 'good';
    } else if (eventKey === 'fallback_braai') {
      stats = choiceId === 'go_braai' ? { happiness: 6, health: 1 } : { happiness: 2 };
      logText =
        choiceId === 'go_braai'
          ? 'You pulled through for Mama’s relaxed Sunday braai with chakalaka and warm laughter! 🔥'
          : 'You sent love to Mama and promised to catch up soon. ❤️';
      tone = 'good';
    } else if (eventKey === 'fallback_health_check') {
      stats = { health: choiceId === 'walk' ? 4 : 3, happiness: 2 };
      logText =
        choiceId === 'walk'
          ? 'Your brisk 20-minute walk left your head clear and energy lifted! 🚶'
          : 'Early rest and plenty of water helped you recharge smoothly. 💧';
      tone = 'good';
    } else {
      stats = { happiness: 2 };
      logText = 'You handled the quiet moment calmly and moved on with your day. 😊';
      tone = 'normal';
    }
  } else {
    const ev = MONTHLY_EVENTS.find((e) => e.id === eventKey);
    const choice = ev?.choices.find((c) => c.id === choiceId);
    if (!choice) return next;
    const outcome = choice.apply({
      age: next.age,
      months: next.months,
      money: next.money,
      smarts: next.stats.smarts,
      looks: next.stats.looks,
      health: next.stats.health,
    });
    logText = outcome.logText;
    tone = outcome.tone;
    stats = outcome.stats;
    moneyDelta = outcome.moneyDelta ?? 0;

    if (outcome.relationshipDelta && outcome.relationshipDelta !== 0) {
      outcomeRelDelta = outcome.relationshipDelta;
      const contacts = ensureContacts(next);
      const relFilter = outcome.targetRelation ?? 'any';
      const candidates = contacts.filter((c) => {
        const r = c.relation.toLowerCase();
        if (relFilter === 'family') return r === 'family' || r === 'sister';
        if (relFilter === 'friend') return r === 'friend' || r === 'best friend';
        if (relFilter === 'partner') return r === 'girlfriend' || r === 'boyfriend' || r === 'partner';
        return r !== 'enemy';
      });
      const target = candidates.length > 0 ? pick(candidates) : contacts[0];
      if (target) {
        target.status = clampStat(target.status + outcome.relationshipDelta);
        next.contacts = contacts;
      }
    }
  }

  // Update contact status if a specific contact triggered this event
  if (pending.contactId && contactDelta !== 0) {
    const contacts = ensureContacts(next);
    const person = contacts.find((c) => c.id === pending.contactId);
    if (person) {
      person.status = clampStat(person.status + contactDelta);
      next.contacts = contacts;
    }
  }

  // Apply stat, violence & money changes
  if (!fatalViolence && stats) {
    if (stats.health) next.stats.health = clampStat(next.stats.health + stats.health);
    if (stats.happiness) next.stats.happiness = clampStat(next.stats.happiness + stats.happiness);
    if (stats.smarts) next.stats.smarts = clampStat(next.stats.smarts + stats.smarts);
    if (stats.looks) next.stats.looks = clampStat(next.stats.looks + stats.looks);
  }
  if (violenceDelta !== 0) {
    next.violenceLevel = clampStat((next.violenceLevel ?? 0) + violenceDelta);
  }
  if (smokingDelta !== 0) {
    next.smokingAddiction = clampStat((next.smokingAddiction ?? 0) + smokingDelta);
  }
  if (alcoholDelta !== 0) {
    next.alcoholAddiction = clampStat((next.alcoholAddiction ?? 0) + alcoholDelta);
  }
  if (drugDelta !== 0) {
    next.drugAddiction = clampStat((next.drugAddiction ?? 0) + drugDelta);
  }
  if (schoolBonusDelta !== 0) {
    next.schoolBonus = Math.max(-40, Math.min(40, (next.schoolBonus ?? 0) + schoolBonusDelta));
  }
  if (moneyDelta !== 0) {
    next.money = eventKey === 'unpaid_rent_choice' ? next.money + moneyDelta : Math.max(0, next.money + moneyDelta);
  }

  // Automatic Drop-out / Warning check for ages 13-17
  let triggeredGradeDropWarning = false;
  if (!fatalViolence && next.age >= 13 && next.age <= 17 && !next.schoolDroppedOut) {
    const gInfo = getSchoolGradesInfo(next);
    if (next.stats.smarts < 20) {
      triggeredGradeDropWarning = true;
      logText = `${logText} 📉 Your Smarts fell below 20% — Principal warns you're dropping out at Age ${next.age}!`;
    } else if (gInfo.riskOfDropOut && (smokingDelta > 0 || schoolBonusDelta < 0 || (stats?.smarts ?? 0) < 0)) {
      triggeredGradeDropWarning = true;
      logText = `${logText} ⚠️ Your grades are SLAPPING DOWN — Risk of DROPPING OUT!`;
    }
  }

  const effects: EffectBadge[] = [];
  if (fatalViolence) {
    effects.push({ label: 'Health -100 (FATAL 💀)', positive: false });
  } else if (stats?.health) {
    effects.push({ label: `Health ${stats.health > 0 ? '+' : ''}${stats.health}`, positive: stats.health > 0 });
  }
  if (!fatalViolence && stats?.happiness) {
    effects.push({ label: `Happiness ${stats.happiness > 0 ? '+' : ''}${stats.happiness}`, positive: stats.happiness > 0 });
  }
  if (!fatalViolence && stats?.smarts) {
    effects.push({ label: `Smarts ${stats.smarts > 0 ? '+' : ''}${stats.smarts}`, positive: stats.smarts > 0 });
  }
  if (!fatalViolence && stats?.looks) {
    effects.push({ label: `Looks ${stats.looks > 0 ? '+' : ''}${stats.looks}`, positive: stats.looks > 0 });
  }
  if (moneyDelta !== 0) {
    effects.push({
      label: `Money ${moneyDelta > 0 ? '+' : '-'}${formatRand(Math.abs(moneyDelta))}`,
      positive: moneyDelta > 0,
    });
  }
  const netRel = contactDelta || outcomeRelDelta;
  if (netRel !== 0) {
    effects.push({ label: `Relationship ${netRel > 0 ? '+' : ''}${netRel}%`, positive: netRel > 0 });
  }
  if (!fatalViolence && smokingDelta !== 0) {
    effects.push({
      label: `Smoking ${smokingDelta > 0 ? '+' : ''}${smokingDelta}%`,
      positive: smokingDelta < 0,
    });
  }
  if (!fatalViolence && alcoholDelta !== 0) {
    effects.push({
      label: `Drinking ${alcoholDelta > 0 ? '+' : ''}${alcoholDelta}%`,
      positive: alcoholDelta < 0,
    });
  }
  if (!fatalViolence && schoolBonusDelta !== 0 && next.age >= 6 && next.age <= 18) {
    effects.push({
      label: `Grades ${schoolBonusDelta > 0 ? 'Up 📈' : 'Down 📉'}`,
      positive: schoolBonusDelta > 0,
    });
  }
  if (!fatalViolence && next.age >= 13 && violenceDelta !== 0) {
    effects.push({
      label: `Violence ${violenceDelta > 0 ? '+' : ''}${violenceDelta}%`,
      positive: violenceDelta < 0,
    });
  }
  if (triggeredGradeDropWarning) {
    effects.push({ label: 'Risk of Drop Out ⚠️', positive: false });
  }
  if (arrestedInJail) {
    effects.push({ label: 'Arrested (SAPS Jail 🚓)', positive: false });
  }

  // Remove inline buttons from that entry and append plain-text outcome line right below
  delete next.logs[targetIndex].pendingChoice;
  next.logs.splice(targetIndex + 1, 0, {
    id: `log_res_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: logText,
    tone,
    effects: effects.length > 0 ? effects : undefined,
  });

  if (next.stats.health <= 0 || next.age >= 100) {
    next.alive = false;
    next.stats.health = 0;
    if (!next.deathCause) {
      next.deathCause = next.age >= 100 ? 'Old Age' : pickRandomDeathCause(next.age);
    }
    next.logs.push({
      id: `log_dead_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${formatAgeLabel(next.age, next.months)}: You died 💀 (${next.deathCause})`,
      tone: 'bad',
    });
  }

  // Track cumulative life recap metrics
  next.peakHappiness = Math.max(next.peakHappiness ?? 0, next.stats.happiness);
  if (next.age >= 6 && next.age <= 18 && !next.schoolDroppedOut) {
    const gRank: Record<'A' | 'B' | 'C' | 'D' | 'F', number> = { A: 5, B: 4, C: 3, D: 2, F: 1 };
    const currG = getSchoolGradesInfo(next).letter;
    if (!next.bestGrade || gRank[currG] > gRank[next.bestGrade]) {
      next.bestGrade = currG;
    }
  }
  if (violEv || eventKey === 'person_insult_fight' || eventKey === 'person_aggressive_clash') {
    next.fightsCount = (next.fightsCount ?? 0) + 1;
  }
  if ((stats?.health ?? 0) < 0 || fatalViolence) {
    next.hurtCount = (next.hurtCount ?? 0) + 1;
  }
  if (next.partner && !prev.partner) {
    next.partnersCount = (next.partnersCount ?? 0) + 1;
  }

  syncDynamicClass(next);
  syncAchievements(next);
  return next;
}

export function buildCoworkersForJob(
  sector?: JobSectorId,
  job?: { id: string; title: string; sector?: JobSectorId } | null
): NonNullable<SimState['coworkers']> {
  const custom = buildCoworkersForSpecificJob(job ?? (sector ? { id: sector.toLowerCase(), title: sector, sector } : null));
  if (custom) return custom;

  const rolesBySector: Record<string, string[]> = {
    Technology: ['Junior Dev', 'QA Tester', 'Product Lead'],
    Healthcare: ['Staff Nurse', 'Lab Tech', 'Resident Doctor'],
    Criminal: ['Lookout', 'Driver', 'Enforcer'],
    Entertainment: ['Camera Crew', 'Co-Star', 'Talent Agent'],
    Music: ['Beatmaker', 'Sound Engineer', 'Manager'],
  };
  const roles = rolesBySector[sector ?? ''] ?? ['Shift Mate', 'Teammate', 'Desk Neighbour'];
  return roles.map((role, idx) => {
    const gender: Gender = idx % 2 === 0 ? 'Female' : 'Male';
    const gen = generateSouthAfricanPersonName({ gender, allowInternational: true });
    return {
      name: gen.fullName,
      role,
      race: gen.race,
      gender,
      personality: pick(['Friendly', 'Gossipy', 'Focused', 'Ambitious', 'Chill']),
      relation: randInt(48, 78),
    };
  });
}

export function computePromotionChance(sim: SimState): number {
  if (!sim.job) return 0;
  const perf = sim.workPerformance ?? 65;
  const bossBonus = sim.bossMood === 'Happy' ? 14 : sim.bossMood === 'Strict' ? -6 : sim.bossMood === 'Angry' ? -16 : 0;
  const smartsBonus = Math.round((sim.stats.smarts - 50) * 0.25);
  return Math.max(8, Math.min(92, Math.round(perf * 0.55 + bossBonus + smartsBonus)));
}

export function evaluateExConBackgroundCheck(
  state: SimState,
  job: JobDefinition
): { allowed: boolean; msg: string } {
  if (!state.hasCriminalRecord || job.sector === 'Criminal') {
    return { allowed: true, msg: '' };
  }
  if (isNeverExConJob(job)) {
    return {
      allowed: false,
      msg: '❌ REJECTED: We did a background check. We can’t hire you because of your criminal record.',
    };
  }
  if (isExConFriendlyJob(job)) {
    return { allowed: true, msg: '' };
  }
  // 80% chance normal jobs reject because of criminal record
  if (Math.random() < 0.8) {
    return {
      allowed: false,
      msg: '❌ Boss: "We will do a background check..." — REJECTED: Sorry, we can’t hire you because of your criminal record.',
    };
  }
  return { allowed: true, msg: '' };
}

export function pickJob(
  prev: SimState,
  job: JobDefinition,
  skipBgCheck = false
): { state: SimState; ok: boolean; msg: string } {
  if (prev.lifePathState?.activePathId) {
    const def = getLifePathDef(prev.lifePathState.activePathId);
    return {
      state: prev,
      ok: false,
      msg: `You are locked into ${def?.occupationName ?? 'your Life Path'}! Talk to ${def?.mentorName ?? 'your Mentor'} twice to leave first.`,
    };
  }
  const next: SimState = structuredClone(prev);
  if (!isJobEligible(next, job)) {
    return { state: next, ok: false, msg: `You don’t meet the requirement for ${job.title}.` };
  }
  if (!skipBgCheck) {
    const bg = evaluateExConBackgroundCheck(next, job);
    if (!bg.allowed) {
      const agePrefix = formatAgeLabel(next.age, next.months);
      next.stats.happiness = clampStat(next.stats.happiness - 6);
      next.logs.push({
        id: `log_bg_rej_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: ${bg.msg} (${job.title})`,
        tone: 'bad',
      });
      return { state: next, ok: false, msg: bg.msg };
    }
  }
  const activeStudyMode: StudyCommitmentMode = next.collegeState
    ? 'full_time_university'
    : next.activeCourse
    ? next.studyMode && next.studyMode !== 'none'
      ? next.studyMode
      : 'part_time_evening'
    : 'none';
  const sched = checkScheduleCompatibility(job.hoursPerWeek, activeStudyMode);
  if (!sched.allowed) {
    return { state: prev, ok: false, msg: sched.reason ?? 'Schedule conflict in 168-hour weekly budget.' };
  }
  next.job = {
    id: job.id,
    title: job.title,
    sector: job.sector,
    workplace: job.workplace,
    monthlySalary: job.monthlySalary,
    isRandomPay: job.isRandomPay,
    hoursPerWeek: job.hoursPerWeek,
    promotions: 0,
  };
  const prevJobs = Array.isArray(next.jobsHeld) ? next.jobsHeld : [];
  if (!prevJobs.includes(job.title)) {
    next.jobsHeld = [...prevJobs, job.title];
  }
  next.workedHardThisYear = false;
  next.workHardCooldown = 0;
  next.workPerformance = 70;
  next.bossName = pick(SA_BOSS_NAMES);
  next.bossMood = 'Happy';
  next.coworkers = buildCoworkersForJob(job.sector, job);
  if (resolveCareerTemplateId(job) === 'scriptwriter') {
    next.scriptwriterStats = ensureScriptwriterState(next);
  }
  next.officeStates = ensureOfficeStates(next);
  syncOccupationTemplateOnState(next);
  next.stats.happiness = clampStat(next.stats.happiness + 6);
  const salaryText = job.salaryRangeLabel ?? `${formatRand(job.monthlySalary)}/month`;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_job_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You got hired as ${job.title} (${salaryText} · ${job.hoursPerWeek} hrs/wk) 💼`,
    tone: 'milestone',
  });
  next.unemployedAgeUpsOutside = 0;
  next.exConUnemployedMonths = 0;
  next.jobLossEvictionPending = false;
  if (job.id === 'street_hustler_boss') {
    const comp = ensureCriminalCompanyState(
      next.criminalCompany,
      next.name,
      next.actionCounters?.crimesCommittedCount ?? 0
    );
    comp.unlocked = true;
    comp.founded = true;
    next.criminalCompany = comp;
  } else if (job.sector === 'Sport') {
    const sc = ensureSoccerCareerState(next.soccerCareer);
    sc.unlocked = true;
    sc.active = true;
    sc.trialCompleted = true;
    sc.contractSalary = job.monthlySalary;
    next.soccerCareer = sc;
  }
  const cwId = resolveCareerWorldId(next);
  if (cwId) {
    const jobKey = `${cwId}:${job.id}`;
    next.careerWorldMetrics = createDefaultCareerMetrics(cwId, job.title, jobKey, next.careerWorldMetrics ?? undefined);
    next.pendingCareerTransformPopup = getCareerWorldTransformPopup(job.title, cwId, jobKey);
  }
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: `Hired as ${job.title}!` };
}

export function workHardAtJob(prev: SimState): { state: SimState; ok: boolean; promoted: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  if (!next.job) return { state: next, ok: false, promoted: false, msg: 'You need a job first.' };
  if (next.workHardCooldown > 0) {
    return {
      state: next,
      ok: false,
      promoted: false,
      msg: `Available again in ${next.workHardCooldown} ${next.workHardCooldown === 1 ? 'month' : 'months'}.`,
    };
  }

  next.workHardCooldown = 3;
  next.workedHardThisYear = true;
  next.workPerformance = clampStat((next.workPerformance ?? 65) + 10);
  next.workHardCountSincePromo = (next.workHardCountSincePromo ?? 0) + 1;
  if (next.bossMood === 'Strict' || next.bossMood === 'Angry') {
    next.bossMood = 'Happy';
  }
  next.stats.happiness = clampStat(next.stats.happiness - 2);
  const agePrefix = formatAgeLabel(next.age, next.months);

  const promoOdds = computePromotionChance(next) / 100;
  const promoted = (next.workHardCountSincePromo ?? 0) >= 5 || Math.random() < promoOdds;
  if (promoted) {
    next.workHardCountSincePromo = 0;
    next.job.promotions += 1;
    next.totalPromotions = (next.totalPromotions ?? 0) + 1;
    if (next.job.isRandomPay) {
      const bonus = randInt(8000, 35000);
      next.money += bonus;
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      next.logs.push({
        id: `log_promo_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: Your hard work went viral! You landed a ${formatRand(bonus)} deal 💰`,
        tone: 'good',
      });
      syncDynamicClass(next);
      syncAchievements(next);
      return { state: next, ok: true, promoted: true, msg: `Viral bonus: ${formatRand(bonus)}!` };
    }

    const raise = Math.max(1500, Math.round(next.job.monthlySalary * 0.2));
    next.job.monthlySalary += raise;
    if (!next.job.title.startsWith('Senior ') && next.job.promotions === 1) {
      next.job.title = `Senior ${next.job.title}`;
    } else if (next.job.promotions === 2) {
      next.job.title = next.job.title.replace(/^Senior /, 'Lead ');
    }
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    next.logs.push({
      id: `log_promo_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: You got promoted to ${next.job.title} (${formatRand(next.job.monthlySalary)}/mo)! 🎉`,
      tone: 'milestone',
    });
    syncDynamicClass(next);
    syncAchievements(next);
    return {
      state: next,
      ok: true,
      promoted: true,
      msg: `Promoted to ${next.job.title}!`,
    };
  }

  next.logs.push({
    id: `log_work_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: I worked extra hard as ${next.job.title} under ${next.bossName ?? 'my manager'}. Work Performance +10% (${next.workHardCountSincePromo}/5) 💪`,
    tone: 'normal',
  });
  syncOccupationTemplateOnState(next);
  return { state: next, ok: true, promoted: false, msg: `Worked hard! Performance ${next.workPerformance}% (${next.workHardCountSincePromo}/5)` };
}

export function quitCurrentJob(prev: SimState): { state: SimState; msg: string } {
  if (prev.lifePathState?.activePathId) {
    const def = getLifePathDef(prev.lifePathState.activePathId);
    return {
      state: prev,
      msg: `You cannot quit ${def?.occupationName ?? 'your Life Path'} from a menu button! Talk to ${def?.mentorName ?? 'your Mentor'} and say "I want to leave this life" twice.`,
    };
  }
  const next: SimState = structuredClone(prev);
  if (!next.job) return { state: next, msg: 'No active job.' };
  const old = next.job.title;
  archiveJobToHistory(next);
  next.job = null;
  next.workedHardThisYear = false;
  next.workHardCooldown = 0;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const rentingOutside =
    next.age >= 18 &&
    next.livingPlaceId &&
    !['parents_free', 'parents_paid', 'homeless'].includes(next.livingPlaceId);
  if (rentingOutside) {
    next.jobLossEvictionPending = true;
  }
  next.logs.push({
    id: `log_quit_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: rentingOutside
      ? `${agePrefix}: You quit ${old}! 🚨 You lost your job! How will you pay rent? 3 months to find a new job or be evicted!`
      : `${agePrefix}: You quit your job as ${old} 👋`,
    tone: rentingOutside ? 'bad' : 'normal',
  });
  syncDynamicClass(next);
  return {
    state: next,
    msg: rentingOutside ? 'You lost your job! How will you pay rent? Find a job fast!' : `Quit ${old}.`,
  };
}

export function askForRaise(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (!prev.job) return { state: prev, ok: false, msg: 'You need a job first.' };
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const boss = next.bossName ?? 'my manager';
  const raiseKey = `career:${next.job!.id}:ask_raise`;
  const usedRaise = next.usedPeriodActions?.[raiseKey] ?? 0;
  next.usedPeriodActions = { ...(next.usedPeriodActions ?? {}), [raiseKey]: usedRaise + 1 };

  if (usedRaise >= 1) {
    const msg = `I already asked ${boss} for a raise this term — they told me to wait till next quarter.`;
    next.logs.push({ id: `log_raise_rep_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'normal' });
    return { state: next, ok: true, msg };
  }

  if (next.job!.isRandomPay) {
    const bonus = randInt(2500, 12000);
    next.money += bonus;
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    const msg = `I negotiated a bigger cut with ${boss}!`;
    next.logs.push({
      id: `log_raise_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${msg}`,
      tone: 'good',
      effects: [{ label: `+${formatRand(bonus)}`, positive: true }, { label: 'Happiness +8', positive: true }],
    });
    syncDynamicClass(next);
    syncOccupationTemplateOnState(next);
    return { state: next, ok: true, msg: `${msg} (+${formatRand(bonus)})` };
  }

  if (next.job && next.job.sector === 'Music' && next.job.monthlySalary === 0) {
    return {
      state: prev,
      ok: false,
      msg: 'Independent artists earn through bookings, streams & releases — not fixed salary raises.',
    };
  }
  const approvalChance = next.stats.smarts >= 70 ? 0.55 : 0.4;
  if (Math.random() < approvalChance) {
    const raise = Math.max(800, Math.round(next.job!.monthlySalary * (0.1 + Math.random() * 0.08)));
    next.job!.monthlySalary += raise;
    next.job!.promotions += 1;
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    next.bossMood = 'Happy';
    const msg = `${boss} approved my +${formatRand(raise)}/mo raise! Salary now ${formatRand(next.job!.monthlySalary)}/mo.`;
    next.logs.push({
      id: `log_raise_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${msg}`,
      tone: 'milestone',
      effects: [{ label: `+${formatRand(raise)}/mo`, positive: true }, { label: 'Happiness +8', positive: true }],
    });
    syncDynamicClass(next);
    syncOccupationTemplateOnState(next);
    return { state: next, ok: true, msg };
  }

  next.stats.happiness = clampStat(next.stats.happiness - 4);
  next.bossMood = 'Strict';
  const msg = `${boss} declined my raise request ("Tight budget this quarter").`;
  next.logs.push({
    id: `log_raise_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone: 'bad',
    effects: [{ label: 'Happiness -4', positive: false }],
  });
  return { state: next, ok: true, msg };
}

export function buyShopItem(prev: SimState, item: ShopItem): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  if (next.money < item.price) {
    return { state: next, ok: false, msg: `You need ${formatRand(item.price)} to ${item.name.toLowerCase()}.` };
  }
  next.money -= item.price;
  next.ownedAssets[item.id] += 1;
  next.stats.happiness = clampStat(next.stats.happiness + item.happinessBoost);
  if (item.looksBoost) next.stats.looks = clampStat(next.stats.looks + item.looksBoost);
  if (item.healthBoost) next.stats.health = clampStat(next.stats.health + item.healthBoost);

  const agePrefix = formatAgeLabel(next.age, next.months);
  const emoji = item.id === 'phone' ? '📱' : item.id === 'car' ? '🚗' : '🏠';
  next.logs.push({
    id: `log_buy_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You bought a ${item.name.replace('Buy ', '').toLowerCase()} for ${formatRand(item.price)} ${emoji}`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Purchased ${item.name.replace('Buy ', '')}!` };
}

export function performSocialAction(
  prev: SimState,
  personId: string,
  actionId: SocialActionId,
  optionId?: string
): {
  state: SimState;
  ok: boolean;
  feedback: string;
  resultTitle?: string;
  resultDetail?: string;
  statusDelta: number;
  tone: LogItem['tone'];
  triggeredChoice?: boolean;
} {
  if (!prev.alive) {
    return {
      state: prev,
      ok: false,
      feedback: 'Start a new life to interact with people.',
      statusDelta: 0,
      tone: 'normal',
    };
  }

  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const idx = contacts.findIndex((c) => c.id === personId);
  const target = idx >= 0 ? contacts[idx] : contacts[0];
  const firstName = target.name.replace(/^(Mr\.|Mrs\.|Ms\.)\s+/i, '').split(' ')[0];
  const subj = target.gender === 'Female' ? 'She' : 'He';
  const obj = target.gender === 'Female' ? 'her' : 'him';
  const isEnemy = target.relation.toLowerCase() === 'enemy';
  const personality: PersonPersonality = target.personality ?? 'Normal';
  const agePrefix = formatAgeLabel(next.age, next.months);

  let logText = '';
  let feedback = '';
  let resultTitle = '';
  let resultDetail = '';
  let tone: LogItem['tone'] = 'normal';
  let statusDelta = 0;
  let triggeredChoice = false;
  let extraPendingChoice: InlineChoiceData | undefined;

  switch (actionId) {
    case 'gift': {
      const gift = SA_GIFTS.find((g) => g.id === optionId) ?? SA_GIFTS[0];
      if (next.money < gift.price) {
        return {
          state: prev,
          ok: false,
          feedback: `You need ${formatRand(gift.price)} for a ${gift.name}.`,
          statusDelta: 0,
          tone: 'bad',
        };
      }
      next.money -= gift.price;

      // Personality-specific gift reactions
      if (personality === 'Smart' && gift.id === 'study_book') {
        statusDelta = 30;
        next.stats.smarts = clampStat(next.stats.smarts + 8);
        next.stats.happiness = clampStat(next.stats.happiness + 4);
        resultTitle = `${firstName} loved the Study Book!`;
        resultDetail = `Relationship +30% · ${subj} helped you study (+8% Smarts)`;
        logText = `You gifted ${target.name} a Study Book (${formatRand(gift.price)}) — ${subj.toLowerCase()} loved it and helped you study! (+30% Relationship, +8% Smarts) 📚`;
        feedback = `${resultTitle} ${resultDetail}`;
        tone = 'milestone';
        break;
      }

      if (personality === 'Foolish' && gift.id === 'soccer_ball') {
        statusDelta = 24;
        next.stats.health = clampStat(next.stats.health + 5);
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        resultTitle = `${firstName} hyped up your Soccer Ball!`;
        resultDetail = `Relationship +24% · Invited you to street soccer!`;
        logText = `You gave ${target.name} a New Soccer Ball — ${subj.toLowerCase()} immediately invited you to play street soccer! (+24% Relationship, +5% Health) ⚽`;
        feedback = `${resultTitle} ${resultDetail}`;
        tone = 'good';
        break;
      }

      let loveOdds = isEnemy ? Math.min(0.68, gift.loveChance * 0.65) : gift.loveChance;
      if (personality === 'Kind' || personality === 'Normal' || personality === 'Religious') {
        loveOdds = Math.min(0.98, loveOdds + 0.08);
      } else if (personality === 'Popular' && gift.price < 100) {
        loveOdds *= 0.72;
      }

      const loved = Math.random() < loveOdds;
      if (loved) {
        const extraBoost = personality === 'Kind' ? 4 : personality === 'Popular' && gift.price >= 800 ? 6 : 0;
        statusDelta = gift.statusBoost + extraBoost;
        next.stats.happiness = clampStat(next.stats.happiness + 7);
        resultTitle = `${firstName} loved your gift!`;
        resultDetail = `Relationship +${statusDelta}%`;
        logText = `You gave ${target.name} a ${gift.name} (${formatRand(gift.price)}) — ${firstName} loved it! (+${statusDelta}% Relationship) 🎁`;
        feedback = `${resultTitle} ${resultDetail}`;
        tone = gift.price >= 2500 ? 'milestone' : 'good';
      } else {
        statusDelta = -10;
        next.stats.happiness = clampStat(next.stats.happiness - 4);
        resultTitle = `${firstName} hated it!`;
        resultDetail = `${subj} threw it away! Relationship -10%`;
        logText = `You gave ${target.name} a ${gift.name} (${formatRand(gift.price)}), but ${subj.toLowerCase()} threw it away! (-10% Relationship) 😒`;
        feedback = `${resultTitle} ${resultDetail}`;
        tone = 'bad';
      }
      break;
    }
    case 'hook_up': {
      const targetAge = getContactAge(target, next.age);
      if (isCloseFamilyRelation(target) || next.age < 18 || targetAge < 18) {
        return {
          state: prev,
          ok: false,
          feedback: 'Blocked: Romantic and intimate actions are restricted to consenting adults outside immediate or extended family.',
          statusDelta: 0,
          tone: 'bad',
        };
      }
      if (!canDatePerson(next.gender, target.gender)) {
        return {
          state: prev,
          ok: false,
          feedback: `You can't date ${target.name}. In this game: Men date Women, Women date Men.`,
          statusDelta: 0,
          tone: 'bad',
        };
      }
      if (personality === 'Religious' && target.relation !== 'Girlfriend' && target.relation !== 'Boyfriend' && target.relation !== 'Partner') {
        statusDelta = -12;
        next.stats.happiness = clampStat(next.stats.happiness - 4);
        resultTitle = `${firstName} politely turned you down!`;
        resultDetail = `Respect ${target.gender === 'Female' ? 'her' : 'his'} boundaries. Relationship -12%`;
        logText = `${target.name} turned down your move out of personal values 🙏`;
        feedback = `${target.name} turned you down`;
        tone = 'bad';
        break;
      }
      if (!isEnemy && (target.status >= 55 || next.stats.looks >= 65 || Math.random() > 0.35)) {
        statusDelta = 14;
        next.stats.happiness = clampStat(next.stats.happiness + 10);
        next.stats.looks = clampStat(next.stats.looks + 2);
        resultTitle = `Sparks flew with ${firstName}!`;
        resultDetail = `Relationship +${statusDelta}%`;
        logText = `Sparks flew! You and ${target.name} hooked up after a late night out 🔥`;
        feedback = `Hooked up with ${target.name} 🔥`;
        tone = 'milestone';
      } else {
        statusDelta = -10;
        next.stats.happiness = clampStat(next.stats.happiness - 5);
        resultTitle = `${firstName} turned you down!`;
        resultDetail = `${subj} wasn't into it. Relationship -10%`;
        logText = `${target.name} turned you down and walked away 😬`;
        feedback = `${target.name} turned you down`;
        tone = 'bad';
      }
      break;
    }
    case 'insult': {
      const roast =
        SOCIAL_ACTION_OPTIONS.insult.find((o) => o.id === optionId)?.label.toLowerCase() ??
        'roasted their takkies';

      if (personality === 'Feminist') {
        statusDelta = -30;
        next.stats.looks = clampStat(next.stats.looks - 6);
        next.stats.happiness = clampStat(next.stats.happiness - 4);
        contacts.forEach((c) => {
          if (c.id !== target.id && (c.relation === 'Friend' || c.relation === 'Best Friend')) {
            c.status = clampStat(c.status - 5);
          }
        });
        resultTitle = `${firstName} fired straight back!`;
        resultDetail = `Relationship -30% · Reputation -10`;
        logText = `You insulted ${target.name} (${roast}). ${subj} fired back in front of everybody! Relationship -30%, Reputation -10 🗣️`;
        feedback = `${firstName} fired back! Relationship -30%, Reputation -10`;
        tone = 'bad';
      } else if (personality === 'Foolish' || personality === 'Aggressive') {
        statusDelta = -24;
        triggeredChoice = true;
        extraPendingChoice = {
          eventKey: 'person_insult_fight',
          contactId: target.id,
          contactName: target.name,
          title: `${firstName} Wants to Fight!`,
          emoji: '🥊',
          storyText: `You insulted ${target.name} and ${subj.toLowerCase()} snapped! ${subj} stepped right into your face looking for a fight.`,
          choices: [
            { id: 'fight', label: 'Fight 🥊' },
            { id: 'run', label: 'Run 🏃' },
          ],
        };
        resultTitle = `${firstName} wants to fight!`;
        resultDetail = `Relationship -24%`;
        logText = `You chose to ${roast} at ${target.name} — ${subj.toLowerCase()} snapped and wants to fight! 🥊`;
        feedback = `${firstName} wants to fight!`;
        tone = 'bad';
      } else if (personality === 'Shy') {
        statusDelta = -22;
        next.stats.happiness = clampStat(next.stats.happiness - 5);
        resultTitle = `${firstName} looked hurt!`;
        resultDetail = `Relationship -22%`;
        logText = `You chose to ${roast} at ${target.name}. ${subj} went quiet and looked crushed 😢`;
        feedback = `Hurt ${target.name}'s feelings`;
        tone = 'bad';
      } else {
        statusDelta = -15;
        next.stats.happiness = clampStat(next.stats.happiness - 2);
        resultTitle = `${firstName} looked furious!`;
        resultDetail = `Relationship -15%`;
        logText = `You chose to ${roast} at ${target.name}! ${subj} glared back furiously 🔥`;
        feedback = `Insulted ${target.name}`;
        tone = 'bad';
      }
      break;
    }
    case 'party': {
      const venue =
        SOCIAL_ACTION_OPTIONS.party.find((o) => o.id === optionId)?.label ?? 'Amapiano groove';
      if (personality === 'Religious' && optionId === 'amapiano') {
        statusDelta = -4;
        next.stats.happiness = clampStat(next.stats.happiness + 2);
        resultTitle = `${firstName} left the club early!`;
        resultDetail = `Not their scene. Relationship -4%`;
        logText = `You invited ${target.name} to an Amapiano club, but ${subj.toLowerCase()} prefers quiet evenings 🙏`;
        feedback = `${firstName} left early`;
        tone = 'normal';
      } else if (personality === 'Popular') {
        statusDelta = 20;
        next.stats.happiness = clampStat(next.stats.happiness + 11);
        next.stats.looks = clampStat(next.stats.looks + 3);
        next.stats.health = clampStat(next.stats.health - 2);
        resultTitle = `${firstName} lit up the whole party!`;
        resultDetail = `Relationship +20% · +3 Looks`;
        logText = `You and ${target.name} owned the night (${venue}) and made new connections 🪩`;
        feedback = `Iconic night with ${target.name}!`;
        tone = 'milestone';
      } else {
        statusDelta = 12;
        next.stats.happiness = clampStat(next.stats.happiness + 9);
        next.stats.health = clampStat(next.stats.health - 2);
        resultTitle = `${firstName} had the best night!`;
        resultDetail = `Relationship +${statusDelta}%`;
        logText = `You and ${target.name} went out (${venue}) and danced till late 🪩`;
        feedback = `Partied with ${target.name}!`;
        tone = 'good';
      }
      break;
    }
    case 'prank': {
      const prankDesc =
        SOCIAL_ACTION_OPTIONS.prank.find((o) => o.id === optionId)?.label.toLowerCase() ??
        'pulled a cheeky prank';
      if (personality === 'Shy') {
        statusDelta = -25;
        next.stats.happiness = clampStat(next.stats.happiness - 6);
        contacts.forEach((c) => {
          if (c.id !== target.id && (c.relation === 'Friend' || c.relation === 'Best Friend')) {
            c.status = clampStat(c.status - 10);
          }
        });
        resultTitle = `${firstName} started crying!`;
        resultDetail = `Relationship -25% · You lost friends (-10%)`;
        logText = `Your prank made ${target.name} cry in public! Your friends got angry with you (-10% with friends) 😢`;
        feedback = `${firstName} cried! You lost friends.`;
        tone = 'bad';
      } else if (personality === 'Funny' || personality === 'Foolish' || (Math.random() > 0.38 && !isEnemy && personality !== 'Aggressive')) {
        statusDelta = personality === 'Funny' || personality === 'Foolish' ? 14 : 7;
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        resultTitle = `${firstName} burst out laughing!`;
        resultDetail = `Relationship +${statusDelta}%`;
        logText = `You decided to ${prankDesc} on ${target.name}, and ${subj.toLowerCase()} laughed hard 😂`;
        feedback = `Pranked ${target.name} 😂`;
        tone = 'good';
      } else {
        statusDelta = personality === 'Aggressive' ? -20 : -10;
        next.stats.happiness = clampStat(next.stats.happiness - 2);
        resultTitle = `${firstName} wasn't amused!`;
        resultDetail = `${subj} got annoyed! Relationship ${statusDelta}%`;
        logText = `Your prank (${prankDesc}) backfired on ${target.name}! ${subj} gave you the silent treatment 😅`;
        feedback = `${target.name} wasn't amused`;
        tone = 'bad';
      }
      break;
    }
    case 'recruit': {
      if (target.status >= 60 || personality === 'Street Smart') {
        statusDelta = personality === 'Street Smart' ? 16 : 8;
        next.stats.smarts = clampStat(next.stats.smarts + 3);
        next.stats.happiness = clampStat(next.stats.happiness + 4);
        if (personality === 'Street Smart') {
          next.money += 1000;
          resultDetail = `Relationship +16% · Hustle bonus +R1,000`;
          logText = `You recruited Street Smart ${target.name} into your Pretoria crew and pulled in R1,000 together! 🤝`;
        } else {
          resultDetail = `Relationship +${statusDelta}%`;
          logText = `You recruited ${target.name} into your Pretoria crew 🤝`;
        }
        resultTitle = `${firstName} joined your crew!`;
        feedback = `Recruited ${target.name}!`;
        tone = 'milestone';
      } else {
        statusDelta = -4;
        resultTitle = `${firstName} turned you down!`;
        resultDetail = `Build status higher first. Relationship -4%`;
        logText = `${target.name} declined to join your crew — improve your status with ${obj} first 🤔`;
        feedback = `${target.name} declined for now`;
        tone = 'normal';
      }
      break;
    }
    case 'rumor': {
      const rumorPick =
        SOCIAL_ACTION_OPTIONS.rumor.find((o) => o.id === optionId)?.label.toLowerCase() ??
        'spread wild gossip';
      if (personality === 'Street Smart') {
        statusDelta = -22;
        next.stats.looks = clampStat(next.stats.looks - 4);
        next.stats.happiness = clampStat(next.stats.happiness - 5);
        resultTitle = `${firstName} traced it straight to you!`;
        resultDetail = `Relationship -22% · Reputation -4`;
        logText = `${target.name} is too Street Smart and exposed you in the group chat for spreading that rumour! 👀`;
        feedback = `${firstName} exposed your rumour!`;
      } else {
        statusDelta = personality === 'Religious' ? -24 : -14;
        next.stats.happiness = clampStat(next.stats.happiness + 2);
        resultTitle = `The rumour spread fast!`;
        resultDetail = `${firstName} found out! Relationship ${statusDelta}%`;
        logText = `You decided to ${rumorPick} about ${target.name} in the group chat 👀`;
        feedback = `Spread rumour about ${target.name}`;
      }
      tone = 'bad';
      break;
    }
    case 'compliment': {
      const compPick =
        SOCIAL_ACTION_OPTIONS.compliment.find((o) => o.id === optionId)?.label.toLowerCase() ??
        'complimented their style';
      if (personality === 'Feminist') {
        statusDelta = 25;
        next.stats.happiness = clampStat(next.stats.happiness + 6);
        resultTitle = `${firstName} appreciated your respect!`;
        resultDetail = `Relationship +25%`;
        logText = `You respectfully praised ${target.name} (${compPick}) and ${subj.toLowerCase()} warmly appreciated it! (+25% Relationship) 😊`;
      } else if (personality === 'Kind' || personality === 'Normal' || personality === 'Religious' || personality === 'Shy') {
        statusDelta = isEnemy ? 10 : 16;
        next.stats.happiness = clampStat(next.stats.happiness + 5);
        resultTitle = `${firstName} smiled brightly!`;
        resultDetail = `Relationship +${statusDelta}%`;
        logText = `You ${compPick} and made ${target.name}’s whole day 😊`;
      } else {
        statusDelta = isEnemy ? 6 : 10;
        next.stats.happiness = clampStat(next.stats.happiness + 5);
        resultTitle = `${firstName} smiled brightly!`;
        resultDetail = `Relationship +${statusDelta}%`;
        logText = `You ${compPick} and made ${target.name}’s whole day 😊`;
      }
      feedback = `Complimented ${target.name}`;
      tone = 'good';
      break;
    }
  }

  target.status = clampStat(target.status + statusDelta);
  const resultingMood: CharacterMood =
    actionId === 'insult' || actionId === 'rumor' || (actionId === 'prank' && tone === 'bad')
      ? 'Angry'
      : statusDelta > 0
      ? 'Happy'
      : tone === 'bad'
      ? 'Sad'
      : normalizeCharacterMood(target.mood);
  target.mood = resultingMood;
  target.angryMonthsRemaining = resultingMood === 'Angry' ? 3 : 0;
  target.speechLine = getCharacterVoiceLine(target.name, personality, resultingMood);
  if (!next.npcMoodStates) next.npcMoodStates = {};
  next.npcMoodStates[normalizeNpcKey(target.name)] = {
    mood: resultingMood,
    angryMonthsRemaining: target.angryMonthsRemaining,
  };
  next.contacts = contacts;
  next.logs.push({
    id: `log_soc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${logText}`,
    tone,
    pendingChoice: extraPendingChoice,
  });

  syncDynamicClass(next);
  return { state: next, ok: true, feedback, resultTitle, resultDetail, statusDelta, tone, triggeredChoice };
}

export function buyCarListing(
  prev: SimState,
  car: CarListingDef
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  const carGate = checkFeatureGate(prev, { unlockAge: 21, field: 'Learners' });
  if (carGate.state !== 'qualified' && carGate.state !== 'active') {
    return { state: prev, ok: false, msg: carGate.reasonText };
  }
  const vatRate = prev.worldState?.government.policies.vatRate ?? 0.15;
  const vatInfo = calculateVatBreakdown(car.price, vatRate);
  if (prev.money < vatInfo.totalWithVat) {
    return { state: prev, ok: false, msg: `Need ${formatRand(vatInfo.totalWithVat)} incl. VAT.` };
  }
  const next: SimState = structuredClone(prev);
  const garageName = SA_GARAGES.find((g) => g.id === car.garageId)?.name ?? 'Pretoria Auto';
  next.money -= vatInfo.totalWithVat;
  next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + vatInfo.vatAmount;
  next.ownedAssets.car += 1;
  next.ownedCars = [
    ...(next.ownedCars ?? []),
    {
      uid: `car_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      id: car.id,
      name: car.name,
      brand: car.brand,
      model: car.model,
      colour: car.colour,
      mileageKm: car.mileageKm,
      year: car.year,
      condition: car.condition,
      price: car.price,
      garageName,
    },
  ];
  next.stats.happiness = clampStat(next.stats.happiness + car.happinessBoost);
  next.stats.looks = clampStat(next.stats.looks + car.looksBoost);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_car_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Bought a ${car.year} ${car.name}${car.colour ? ` (${car.colour})` : ''} from ${garageName} for ${formatRand(vatInfo.totalWithVat)} (incl. ${formatRand(vatInfo.vatAmount)} VAT) 🚗`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Purchased ${car.name} for ${formatRand(vatInfo.totalWithVat)} incl. VAT!` };
}

export function buyHouseListing(
  prev: SimState,
  house: HouseListingDef
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (prev.age < 18) {
    return { state: prev, ok: false, msg: `🔒 Locked - Age 18. You are Age ${prev.age}.` };
  }
  const worldMods = prev.worldState ? computeWorldModifiers(prev.worldState) : null;
  const scaledPrice = Math.round(house.price * (worldMods?.propertyPriceMultiplier ?? 1));
  const vatRate = prev.worldState?.government.policies.vatRate ?? 0.15;
  const transferDuty = scaledPrice > 1100000 ? Math.round((scaledPrice - 1100000) * 0.04) : 0;
  const totalCost = scaledPrice + transferDuty;

  if (prev.money < totalCost) {
    return { state: prev, ok: false, msg: `Need ${formatRand(totalCost)} (incl. SARS transfer fees).` };
  }
  const next: SimState = structuredClone(prev);
  next.money -= totalCost;
  next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + transferDuty;
  next.ownedAssets.house += 1;
  next.ownedHouses = [
    ...(next.ownedHouses ?? []),
    {
      uid: `house_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      id: house.id,
      name: house.name,
      location: house.location,
      provinceId: house.provinceId,
      bedrooms: house.bedrooms,
      price: scaledPrice,
    },
  ];
  next.stats.happiness = clampStat(next.stats.happiness + house.happinessBoost);
  next.stats.health = clampStat(next.stats.health + house.healthBoost);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_house_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Bought ${house.name} (${house.location}) for ${formatRand(totalCost)}${
      transferDuty > 0 ? ` (incl. ${formatRand(transferDuty)} SARS Transfer Duty, VAT ${Math.round(vatRate * 100)}%)` : ''
    } 🏠`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Bought ${house.name} for ${formatRand(totalCost)}! Added to My Houses.` };
}

export function buyBusinessListing(
  prev: SimState,
  shop: BusinessListingDef
): { state: SimState; ok: boolean; msg: string } {
  const res = buyExistingBusiness(prev, shop);
  if (!res.ok) return { state: res.state, ok: false, msg: res.msg };
  const next = res.state;
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Business & Tenders', `Bought existing ${shop.name}`, -shop.price, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function buildBusinessListing(
  prev: SimState,
  shop: BusinessListingDef,
  customName: string
): { state: SimState; ok: boolean; msg: string } {
  const res = buildNewBusiness(prev, shop, customName);
  if (!res.ok) return { state: res.state, ok: false, msg: res.msg };
  const next = res.state;
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Business & Tenders', `Started building ${customName.trim()} (${shop.name})`, -shop.buildPrice, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function sellCarListing(prev: SimState, carUid: string): { state: SimState; ok: boolean; msg: string } {
  const cars = prev.ownedCars ?? [];
  const target = cars.find((c) => c.uid === carUid);
  if (!target) return { state: prev, ok: false, msg: 'Car not found.' };
  const next: SimState = structuredClone(prev);
  const resale = Math.round(target.price * 0.8);
  next.ownedCars = (next.ownedCars ?? []).filter((c) => c.uid !== carUid);
  next.ownedAssets.car = Math.max(0, (next.ownedAssets.car ?? 1) - 1);
  next.money += resale;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `Sold ${target.year} ${target.name} for ${formatRand(resale)}!`;
  next.logs.push({
    id: `log_sellcar_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You did Sell Car - ${msg} 🚗`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg };
}

export function sellHouseListing(prev: SimState, houseUid: string): { state: SimState; ok: boolean; msg: string } {
  const houses = prev.ownedHouses ?? [];
  const target = houses.find((h) => h.uid === houseUid);
  if (!target) return { state: prev, ok: false, msg: 'House not found.' };
  const next: SimState = structuredClone(prev);
  const resale = Math.round(target.price * 0.85);
  next.ownedHouses = (next.ownedHouses ?? []).filter((h) => h.uid !== houseUid);
  if (next.primaryResidenceHouseUid === houseUid) {
    next.primaryResidenceHouseUid = null;
  }
  next.ownedAssets.house = Math.max(0, (next.ownedAssets.house ?? 1) - 1);
  next.money += resale;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `Sold ${target.name} (${target.location}) for ${formatRand(resale)}!`;
  next.logs.push({
    id: `log_sellhouse_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You did Sell House - ${msg} 🏠`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg };
}

/** Explicitly move into an owned house as primary residence, ending any active rental lease. */
export function moveIntoOwnedHouse(prev: SimState, houseUid: string): { state: SimState; ok: boolean; msg: string } {
  const target = (prev.ownedHouses ?? []).find((h) => h.uid === houseUid);
  if (!target) return { state: prev, ok: false, msg: 'Owned property not found.' };
  const next: SimState = structuredClone(prev);
  next.primaryResidenceHouseUid = target.uid;
  next.hasActiveRentalLease = false;
  next.livingPlaceId = 'suburb_house';
  next.livingAtHome = false;
  next.evictionWarnings = 0;
  next.jobLossEvictionPending = false;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_moveown_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Moved into owned home ${target.name} (${target.location}). Rental lease ended! 🏠`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Moved into ${target.name}. You no longer pay landlord rent!` };
}

export function sellBusinessListing(prev: SimState, shopUid: string): { state: SimState; ok: boolean; msg: string } {
  const res = sellOwnedBusiness(prev, shopUid);
  if (!res.ok) return { state: res.state, ok: false, msg: res.msg };
  const next = res.state;
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function performSimActivity(
  prev: SimState,
  activity: SimActivityDef
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.alive) {
    return { state: prev, ok: false, msg: 'Start a new life first.', tone: 'normal' };
  }
  if (activity.minAge && prev.age < activity.minAge) {
    return {
      state: prev,
      ok: false,
      msg: `Available from Age ${activity.minAge}+.`,
      tone: 'normal',
    };
  }
  if (activity.cost > 0 && prev.money < activity.cost) {
    return { state: prev, ok: false, msg: "You can't afford this", tone: 'bad' };
  }

  const next: SimState = structuredClone(prev);
  next.money -= activity.cost;
  const agePrefix = formatAgeLabel(next.age, next.months);

  let text = '';
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  switch (activity.id) {
    case 'gym':
      next.stats.health = clampStat(next.stats.health + 7);
      next.stats.looks = clampStat(next.stats.looks + 4);
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      text = 'You hit a solid weights & cardio session at Virgin Active 💪';
      msg = '+7 Health, +4 Looks, +4 Happiness';
      break;
    case 'library':
      next.stats.smarts = clampStat(next.stats.smarts + 6);
      next.stats.happiness = clampStat(next.stats.happiness - 1);
      text = 'You spent hours reading and studying at the Pretoria library 📚';
      msg = '+6 Smarts';
      break;
    case 'doctor':
      next.stats.health = clampStat(next.stats.health + 12);
      text = 'You got a clean medical checkup and vitamins at the clinic 🏥';
      msg = '+12 Health';
      break;
    case 'sangoma':
      next.stats.health = clampStat(next.stats.health + 5);
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      text = 'You visited a Sangoma for spiritual balance and herbal tea 🌿';
      msg = '+5 Health, +8 Happiness';
      break;
    case 'braai':
      next.stats.happiness = clampStat(next.stats.happiness + 9);
      text = 'You hosted a lekker Sunday braai with boerewors and chakalaka 🔥';
      msg = '+9 Happiness';
      break;
    case 'powerball': {
      const roll = Math.random();
      if (roll < 0.04) {
        next.money += 25000;
        next.stats.happiness = clampStat(next.stats.happiness + 20);
        text = 'JACKPOT! Your PowerBall numbers hit R25,000 cash!! 🎟️🤑';
        msg = 'Won R25,000!';
        tone = 'milestone';
      } else if (roll < 0.18) {
        next.money += 1500;
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        text = 'Nice! You matched 3 PowerBall numbers and won R1,500 🎟️';
        msg = 'Won R1,500!';
      } else {
        next.stats.happiness = clampStat(next.stats.happiness - 1);
        text = 'No luck on tonight’s PowerBall draw 😅';
        msg = 'Better luck next time';
        tone = 'normal';
      }
      break;
    }
    case 'nightlife':
      next.stats.happiness = clampStat(next.stats.happiness + 9);
      next.stats.looks = clampStat(next.stats.looks + 2);
      next.stats.health = clampStat(next.stats.health - 3);
      text = 'You danced till 2 AM to Amapiano in Hatfield 🎶';
      msg = '+9 Happiness, +2 Looks';
      break;
    case 'vacation':
      next.stats.happiness = clampStat(next.stats.happiness + 16);
      next.stats.looks = clampStat(next.stats.looks + 4);
      text = 'Unforgettable weekend escape to Camps Bay and Table Mountain ✈️';
      msg = '+16 Happiness, +4 Looks';
      tone = 'milestone';
      break;
    case 'hustle': {
      const earned = randInt(250, 900);
      next.money += earned;
      next.stats.smarts = clampStat(next.stats.smarts + 2);
      next.stats.health = clampStat(next.stats.health - 3);
      text = `You ran a weekend hustle around Pretoria and earned ${formatRand(earned)} 💰`;
      msg = `Earned ${formatRand(earned)}!`;
      break;
    }
  }

  next.logs.push({
    id: `log_act_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${text}`,
    tone,
  });

  let finalState = next;
  if (activity.id === 'library') {
    finalState = incrementActionCounter(finalState, { booksStudiedCount: 1 });
  } else if (activity.id === 'doctor') {
    finalState = incrementActionCounter(finalState, { patientsHelpedCount: 1 });
  } else if (activity.id === 'sangoma') {
    finalState = incrementActionCounter(finalState, { sangomaVisitsCount: 1 });
  } else if (activity.id === 'gym') {
    finalState = incrementActionCounter(finalState, { trainingCount: 1 });
  } else if (activity.id === 'hustle') {
    finalState = incrementActionCounter(finalState, { spazaHelpedCount: 1 });
  } else if (activity.id === 'braai') {
    finalState = recordForbiddenRuleBreak(finalState, 'eat_meat', 'Sunday Braai').state;
  } else if (activity.id === 'nightlife') {
    finalState = recordForbiddenRuleBreak(finalState, 'clubbing', 'Hatfield Nightlife').state;
    finalState = recordForbiddenRuleBreak(finalState, 'drink_alcohol', 'Club Drinks').state;
  }

  syncDynamicClass(finalState);
  return { state: finalState, ok: true, msg, tone };
}

export function getSchoolGradesInfo(sim: SimState): {
  letter: 'A' | 'B' | 'C' | 'D' | 'F';
  score: number;
  riskOfDropOut: boolean;
  droppedOut: boolean;
  label: string;
} {
  const penalty = Math.round(
    (sim.smokingAddiction ?? 0) * 0.25 +
      (sim.alcoholAddiction ?? 0) * 0.15 +
      (sim.drugAddiction ?? 0) * 0.3
  );
  const spBoost = sim.schoolProgress?.studyBoostThisGrade ?? 0;
  const spNaughty = (sim.schoolProgress?.naughtyActionsThisGrade ?? 0) * 4;
  const score = clampStat(sim.stats.smarts + (sim.schoolBonus ?? 0) + spBoost - spNaughty - penalty);
  const letter: 'A' | 'B' | 'C' | 'D' | 'F' =
    score >= 80 ? 'A' : score >= 65 ? 'B' : score >= 45 ? 'C' : score >= 30 ? 'D' : 'F';
  const droppedOut = Boolean(sim.schoolDroppedOut);
  const riskOfDropOut = !droppedOut && sim.age >= 6 && sim.age <= 18 && (score < 40 || sim.stats.smarts < 25);
  const gradeLabelPrefix =
    sim.schoolProgress && sim.schoolProgress.currentGrade >= 0 && sim.schoolProgress.currentGrade <= 12
      ? sim.schoolProgress.currentGrade === 0
        ? 'Grade R'
        : `Grade ${sim.schoolProgress.currentGrade}${
            sim.schoolProgress.repeatsInCurrentGrade > 0 ? ' (Repeating)' : ''
          }`
      : null;
  const label = droppedOut
    ? `Dropped Out (Age ${sim.droppedOutAge ?? sim.age})`
    : gradeLabelPrefix
    ? `${gradeLabelPrefix} · ${letter}${riskOfDropOut ? ' (Repeat Risk)' : ''}`
    : riskOfDropOut
    ? `${letter} - Risk of Drop Out`
    : letter;

  return { letter, score, riskOfDropOut, droppedOut, label };
}

export function triggerStoryActivity(
  prev: SimState,
  category: ActivityCategoryId
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) {
    return { state: prev, ok: false, msg: 'Start a new life first.' };
  }
  if (hasPendingChoice(prev)) {
    return { state: prev, ok: false, msg: 'Finish your current Choice Box first.' };
  }
  const meta = getActivityCategoryMeta(category);
  if (meta && prev.age < meta.minAge) {
    return {
      state: prev,
      ok: false,
      msg: `${meta.name} unlocks at Age ${meta.minAge}+.`,
    };
  }

  const next: SimState = structuredClone(prev);
  const { story, resetPoolIds } = pickActivityStoryline(category, {
    age: next.age,
    smokingAddiction: next.smokingAddiction ?? 0,
    alcoholAddiction: next.alcoholAddiction ?? 0,
    schoolDroppedOut: Boolean(next.schoolDroppedOut),
    seenIds: next.seenEvents,
    lastEventId: next.lastEventId,
  });

  if (resetPoolIds) {
    next.seenEvents = next.seenEvents.filter((id) => !resetPoolIds.has(id));
  }
  if (!next.seenEvents.includes(story.id)) {
    next.seenEvents.push(story.id);
  }
  next.lastEventId = story.id;

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_storyact_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${story.description}`,
    tone: 'normal',
    pendingChoice: {
      eventKey: story.id,
      title: story.title,
      emoji: story.emoji,
      storyText: story.description,
      choices: story.choices.map((c) => ({
        id: c.id,
        label: c.label,
        deathRisk: c.deathRisk,
        jailRisk: c.jailRisk,
      })),
    },
  });

  return { state: next, ok: true, msg: '' };
}

export interface TikTokPostOutcome {
  video: TikTokVideoItem;
  tier: 'viral' | 'solid' | 'flop';
  followersGained: number;
  summaryTitle: string;
  summaryText: string;
  effects: EffectBadge[];
  dramaPrompt: TikTokDramaPrompt | null;
}

export function ensureTikTokState(state: SimState): TikTokAccountState {
  if (!state.tiktok || !Array.isArray(state.tiktok.videos) || state.tiktok.videos.length === 0) {
    return createDefaultTikTokState(state.name);
  }
  const existingIds = new Set(state.tiktok.videos.map((v) => v.id));
  const missingFyp = SA_FYP_VIDEOS.filter((v) => !existingIds.has(v.id)).map((v) => ({
    ...v,
    comments: v.comments.map((c) => ({ ...c })),
  }));
  return {
    ...state.tiktok,
    videos: missingFyp.length > 0 ? [...state.tiktok.videos, ...missingFyp] : state.tiktok.videos,
  };
}

export function postTikTokVideo(
  prev: SimState,
  category: TikTokVideoCategory
): { state: SimState; outcome: TikTokPostOutcome } {
  const next: SimState = structuredClone(prev);
  const tt = ensureTikTokState(next);
  const template = CREATE_VIDEO_OPTIONS.find((o) => o.id === category) ?? CREATE_VIDEO_OPTIONS[0];
  const agePrefix = formatAgeLabel(next.age, next.months);

  const looksBonus = (next.stats.looks - 50) * 0.0025;
  const repBonus = ((next.reputation ?? 50) - 50) * 0.0025;
  const roll = Math.random() + looksBonus + repBonus;

  let tier: 'viral' | 'solid' | 'flop';
  let views: number;
  let likes: number;
  let shares: number;
  let followersGained: number;
  let sampleCommentTexts: string[];
  let summaryTitle: string;
  let summaryText: string;
  const effects: EffectBadge[] = [];

  if (roll >= 0.68) {
    tier = 'viral';
    views = randInt(120_000, 1_000_000);
    likes = Math.round(views * (0.11 + Math.random() * 0.08));
    shares = Math.round(likes * 0.14);
    followersGained = randInt(1800, 18500);
    sampleCommentTexts = [
      pick(TIKTOK_VIRAL_COMMENTS),
      pick(TIKTOK_VIRAL_COMMENTS.filter((_, i) => i % 2 === 1)),
      'Follow back? 🔥🇿🇦',
    ];
    next.stats.happiness = clampStat(next.stats.happiness + 30);
    next.money += 500;
    next.stats.looks = clampStat(next.stats.looks + 10);
    next.reputation = clampStat((next.reputation ?? 50) + 20);
    summaryTitle = 'YOUR VIDEO WENT VIRAL!! 🚀🔥';
    summaryText = `${formatCompactCount(views)} views! A Mzansi brand slid in with a R500 promo deal!`;
    effects.push(
      { label: 'Happiness +30', positive: true },
      { label: 'Money +R500', positive: true },
      { label: 'Looks +10', positive: true },
      { label: 'Reputation +20', positive: true }
    );
  } else if (roll >= 0.30) {
    tier = 'solid';
    views = randInt(900, 48_000);
    likes = Math.round(views * (0.08 + Math.random() * 0.06));
    shares = Math.round(likes * 0.07);
    followersGained = randInt(28, 640);
    sampleCommentTexts = [pick(TIKTOK_MID_COMMENTS), 'Eish this guy 😂', 'W video bro 🔥'];
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    next.reputation = clampStat((next.reputation ?? 50) + 4);
    summaryTitle = 'Lekker Engagement! 📱';
    summaryText = `Your ${template.label} clip hit ${formatCompactCount(views)} views on the Pretoria For You Page.`;
    effects.push(
      { label: 'Happiness +8', positive: true },
      { label: 'Reputation +4', positive: true }
    );
  } else {
    tier = 'flop';
    views = randInt(10, 260);
    likes = Math.max(1, Math.round(views * 0.04));
    shares = 0;
    followersGained = randInt(0, 4);
    sampleCommentTexts = [pick(TIKTOK_HATE_COMMENTS), 'Bro delete this 💀'];
    next.stats.happiness = clampStat(next.stats.happiness - 20);
    next.reputation = clampStat((next.reputation ?? 50) - 6);
    summaryTitle = 'Video Flopped + Hate Comments 💀';
    summaryText = `Only ${views} views and trolls flooded your comments section.`;
    effects.push(
      { label: 'Happiness -20', positive: false },
      { label: 'Reputation -6', positive: false }
    );
  }

  const fakeAuthors = ['@sipho_012', '@naledi_dances', '@kayle_kaap', '@thabo_soweto', '@tumi_pta'];
  const comments: TikTokComment[] = sampleCommentTexts.map((txt, idx) => ({
    id: `ttc_${Date.now()}_${idx}`,
    author: fakeAuthors[(idx + randInt(0, fakeAuthors.length - 1)) % fakeAuthors.length],
    text: txt,
    likes: tier === 'viral' ? randInt(40, 820) : randInt(1, 24),
  }));

  const newVideo: TikTokVideoItem = {
    id: `mytt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    creatorHandle: tt.handle,
    creatorName: next.name,
    avatarEmoji: next.gender === 'Female' ? '👧🏽' : '🧑🏽',
    sceneEmoji: template.emoji,
    sceneBadge: template.label,
    caption: pick(template.captionPool),
    soundTitle: template.soundTitle,
    gradientClass: template.gradientClass,
    views,
    likes,
    shares,
    comments,
    isOwnVideo: true,
    isViral: tier === 'viral',
    isFlop: tier === 'flop',
  };

  tt.followers += followersGained;
  tt.totalLikes += likes;
  tt.videosPosted += 1;
  tt.videos = [newVideo, ...tt.videos];
  next.tiktok = tt;
  if (tier === 'viral' && !next.pendingToastNews) {
    next.pendingToastNews = buildPersonalNews(
      'fame',
      next.name,
      `a "${template.label}" TikTok hitting ${formatCompactCount(views)} views`
    );
  }

  next.logs.push({
    id: `log_tt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text:
      tier === 'viral'
        ? `${agePrefix}: Your TikTok "${template.label}" went VIRAL with ${formatCompactCount(views)} views (+R500 brand deal)! 📱🔥`
        : tier === 'flop'
        ? `${agePrefix}: Your TikTok "${template.label}" flopped (${views} views) and caught hate comments 😬`
        : `${agePrefix}: You posted a "${template.label}" TikTok and got ${formatCompactCount(views)} views! 📱`,
    tone: tier === 'viral' ? 'milestone' : tier === 'flop' ? 'bad' : 'good',
    effects,
  });

  const shouldTriggerDrama = Math.random() < (tier === 'viral' ? 0.45 : 0.30);
  const rawDrama = shouldTriggerDrama ? pick(TIKTOK_DRAMA_PROMPTS) : null;
  const dramaPrompt: TikTokDramaPrompt | null = rawDrama
    ? { ...rawDrama, targetPostId: newVideo.id }
    : null;

  syncDynamicClass(next);
  return {
    state: next,
    outcome: {
      video: newVideo,
      tier,
      followersGained,
      summaryTitle,
      summaryText,
      effects,
      dramaPrompt,
    },
  };
}

export function toggleLikeTikTokVideo(prev: SimState, videoId: string): SimState {
  const next: SimState = structuredClone(prev);
  const tt = ensureTikTokState(next);
  const alreadyLiked = tt.likedVideoIds.includes(videoId);
  tt.likedVideoIds = alreadyLiked
    ? tt.likedVideoIds.filter((id) => id !== videoId)
    : [...tt.likedVideoIds, videoId];

  tt.videos = tt.videos.map((v) => {
    if (v.id !== videoId) return v;
    const delta = alreadyLiked ? -1 : 1;
    if (v.isOwnVideo) {
      tt.totalLikes = Math.max(0, tt.totalLikes + delta);
    }
    return {
      ...v,
      likedByMe: !alreadyLiked,
      likes: Math.max(0, v.likes + delta),
    };
  });

  next.tiktok = tt;
  return next;
}

export function toggleFollowTikTokCreator(prev: SimState, handle: string): SimState {
  const next: SimState = structuredClone(prev);
  const tt = ensureTikTokState(next);
  if (handle === tt.handle) return next;
  const isFollowing = tt.followingHandles.includes(handle);
  tt.followingHandles = isFollowing
    ? tt.followingHandles.filter((h) => h !== handle)
    : [...tt.followingHandles, handle];
  tt.following = Math.max(0, tt.following + (isFollowing ? -1 : 1));
  next.tiktok = tt;
  return next;
}

export function addTikTokComment(prev: SimState, videoId: string, commentText: string): SimState {
  const cleaned = commentText.trim();
  if (!cleaned) return prev;
  const next: SimState = structuredClone(prev);
  const tt = ensureTikTokState(next);
  tt.videos = tt.videos.map((v) =>
    v.id !== videoId
      ? v
      : {
          ...v,
          comments: [
            {
              id: `mycmt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
              author: tt.handle,
              text: cleaned,
              likes: randInt(1, 14),
            },
            ...v.comments,
          ],
        }
  );
  next.tiktok = tt;
  return next;
}

export function shareTikTokVideo(prev: SimState, videoId: string): SimState {
  const next: SimState = structuredClone(prev);
  const tt = ensureTikTokState(next);
  tt.videos = tt.videos.map((v) =>
    v.id !== videoId ? v : { ...v, shares: v.shares + 1 }
  );
  next.tiktok = tt;
  return next;
}

export function resolveTikTokDrama(
  prev: SimState,
  drama: TikTokDramaPrompt,
  choiceId: 'clap_back' | 'ignore' | 'delete_video'
): {
  state: SimState;
  title: string;
  text: string;
  effects: EffectBadge[];
  wonDrama: boolean;
} {
  const next: SimState = structuredClone(prev);
  const tt = ensureTikTokState(next);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const effects: EffectBadge[] = [];
  let title = '';
  let text = '';
  let wonDrama = true;

  if (choiceId === 'clap_back') {
    const won = Math.random() < 0.58;
    wonDrama = won;
    if (won) {
      next.stats.happiness = clampStat(next.stats.happiness + 18);
      next.reputation = clampStat((next.reputation ?? 50) + 15);
      tt.followers += randInt(250, 2400);
      title = 'You Cooked Them in the Clapback!! 🔥';
      text = `Your stitch destroyed ${drama.dissHandle}! Mzansi sided with you and flooded your page with follows.`;
      effects.push(
        { label: 'Happiness +18', positive: true },
        { label: 'Reputation +15', positive: true }
      );
    } else {
      next.stats.happiness = clampStat(next.stats.happiness - 18);
      next.reputation = clampStat((next.reputation ?? 50) - 12);
      title = 'Ratioed on TikTok 💀';
      text = `Your clapback sounded salty and ${drama.dissHandle}'s fans ratioed your comments!`;
      effects.push(
        { label: 'Happiness -18', positive: false },
        { label: 'Reputation -12', positive: false }
      );
    }
  } else if (choiceId === 'ignore') {
    next.stats.happiness = clampStat(next.stats.happiness + 6);
    next.stats.smarts = clampStat(next.stats.smarts + 4);
    next.reputation = clampStat((next.reputation ?? 50) + 5);
    title = 'Unbothered Energy 😌';
    text = `You ignored ${drama.dissHandle}'s clout-chasing duet and stayed focused. Fans respected the maturity!`;
    effects.push(
      { label: 'Happiness +6', positive: true },
      { label: 'Reputation +5', positive: true },
      { label: 'Smarts +4', positive: true }
    );
  } else {
    wonDrama = false;
    next.stats.happiness = clampStat(next.stats.happiness - 12);
    next.reputation = clampStat((next.reputation ?? 50) - 8);
    if (drama.targetPostId) {
      tt.videos = tt.videos.filter((v) => v.id !== drama.targetPostId);
    }
    title = 'Video Deleted 🗑️';
    text = `You panicked and deleted the post. ${drama.dissHandle} screenshotted it and teased you a bit.`;
    effects.push(
      { label: 'Happiness -12', positive: false },
      { label: 'Reputation -8', positive: false }
    );
  }

  next.tiktok = tt;
  next.logs.push({
    id: `log_ttdrama_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: TikTok Drama with ${drama.dissHandle} — ${text}`,
    tone: wonDrama ? 'good' : 'bad',
    effects,
  });

  return { state: next, title, text, effects, wonDrama };
}

export function renameCharacter(prev: SimState, firstNameInput: string, surnameInput: string): SimState {
  const first = firstNameInput.trim().replace(/\s+/g, ' ');
  const last = surnameInput.trim().replace(/\s+/g, ' ');
  const fullName = [first, last].filter(Boolean).join(' ');
  if (!fullName) return prev;

  const next: SimState = structuredClone(prev);
  const oldHandle = next.tiktok?.handle;
  next.name = fullName;

  if (next.tiktok) {
    const newHandle = formatHandleFromName(fullName);
    next.tiktok.handle = newHandle;
    next.tiktok.videos = next.tiktok.videos.map((v) => ({
      ...v,
      creatorName: v.isOwnVideo ? fullName : v.creatorName,
      creatorHandle: v.isOwnVideo ? newHandle : v.creatorHandle,
      comments: v.comments.map((c) =>
        oldHandle && c.author === oldHandle ? { ...c, author: newHandle } : c
      ),
    }));
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_rename_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You changed your name to ${fullName} ✏️`,
    tone: 'normal',
  });

  return next;
}

export function reincarnateAsChild(prev: SimState): SimState {
  const nameParts = prev.name.trim().split(/\s+/);
  const childGender: Gender = Math.random() > 0.5 ? 'Female' : 'Male';
  const genName = generateSouthAfricanPersonName({
    gender: childGender,
    race: prev.playerRace,
    forcedSurname: nameParts.length > 1 ? nameParts.slice(1).join(' ') : undefined,
    allowInternational: false,
  });
  const surname = genName.surname;
  const childFirst = genName.firstName;
  const childName = `${childFirst} ${surname}`;

  const houses = prev.ownedHouses ?? [];
  const shops = prev.ownedShops ?? [];
  const housesValueZar = houses.reduce((s, h) => s + (h.price ?? 0), 0);
  const businessesValueZar = shops.reduce((s, b) => s + ((b as any).price ?? (b as any).value ?? 0), 0);
  const kidsCount = Math.max(prev.kidsCount ?? 0, (prev.contacts ?? []).filter((c) => c.group === 'Kids').length);
  const settlement = computeEstateSettlement({
    cashZar: prev.money,
    housesCount: houses.length,
    housesValueZar,
    businessesCount: shops.length,
    businessesValueZar,
    kidsCount,
    hasPartner: Boolean(prev.partner),
    will: prev.legacyPlan,
  });
  const inheritedMoney = settlement.heirShareZar;
  const legacyScore = calculateLegacyScore({
    netWorthZar: settlement.grossEstateZar,
    age: prev.age,
    generation: prev.generation ?? 1,
    achievementsCount: (prev.unlockedAchievements ?? []).length,
    kidsCount,
    fame: Math.max(prev.musicFame ?? 0, prev.actorFame ?? 0),
    businessesCount: shops.length,
    propertiesCount: houses.length,
    educationLevelBonus: prev.universityDegree ? 300 : prev.matricTier === 'BACHELOR' ? 150 : 0,
    hasPoliticalOffice: Boolean(prev.politicalOffice),
    hasCriminalRecord: Boolean(prev.hasCriminalRecord),
  });
  const prevLegacyHistory = Array.isArray(prev.legacyHistory) ? prev.legacyHistory : [];
  const parentLegacyRecord: LegacyGenerationRecord = {
    generation: prev.generation ?? 1,
    name: prev.name,
    ageDied: prev.age,
    deathCause: prev.deathCause ?? 'Natural causes',
    finalNetWorthZar: settlement.grossEstateZar,
    estateDutyPaidZar: settlement.estateDutyZar,
    inheritedByChildZar: inheritedMoney,
    businessesPassedCount: settlement.businessesPassedCount,
    propertiesPassedCount: settlement.propertiesPassedCount,
    legacyScore,
    achievementsCount: (prev.unlockedAchievements ?? []).length,
    careerTitle: prev.job?.title ?? 'Citizen',
  };
  const nextGen = (prev.generation ?? 1) + 1;
  const parentRole = childGender === 'Male' ? 'Son' : 'Daughter';
  const parentNote = `${parentRole} of ${prev.name}`;

  const parentClass: SocialClassId = prev.socialClass ?? 'MIDDLE';
  const childClass: SocialClassId =
    inheritedMoney >= 25000
      ? 'RICH'
      : inheritedMoney >= 2500
      ? 'MIDDLE'
      : parentClass;
  const cls = getSocialClassProfile(childClass);

  const prevTree = Array.isArray(prev.familyTree) ? prev.familyTree : [];
  const parentRecord: FamilyTreeMember = {
    generation: prev.generation ?? 1,
    id: prev.id,
    name: prev.name,
    gender: prev.gender,
    socialClass: parentClass,
    birthplace: prev.birthplace ?? getSocialClassProfile(parentClass).birthplace,
    ageDied: prev.age,
    monthsDied: prev.months,
    deathCause: prev.deathCause,
    finalMoney: prev.money,
    parentNote: prev.parentNote,
    alive: prev.alive,
  };

  const childRace: RaceBackground = prev.playerRace ?? inferRaceFromName(prev.name);
  const carriedEconomy: LivingEconomyState | undefined = prev.livingEconomy
    ? {
        ...prev.livingEconomy,
        creditScore: 620,
        retirementFundZar: 0,
        monthlyRetirementContributionZar: 0,
        lastProcessedPeriodKey: null,
        history: [...(prev.livingEconomy.history ?? [])],
        periodsVisitedProvinces: [...(prev.livingEconomy.periodsVisitedProvinces ?? [])],
      }
    : undefined;
  return {
    id: `sim_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: childName,
    gender: childGender,
    playerRace: childRace,
    city: `${cls.birthplace}, South Africa`,
    age: 1,
    months: 0,
    money: inheritedMoney,
    stats: {
      health: cls.startStats.health,
      happiness: cls.startStats.happiness,
      smarts: cls.startStats.smarts,
      looks: cls.startStats.looks,
    },
    appearance: {
      skinTone: prev.appearance?.skinTone ?? '#7B4B2E',
      hairColor: prev.appearance?.hairColor ?? '#1C1917',
      hairStyle:
        childGender === 'Female' ? pick(['braids', 'afro', 'long', 'bob']) : pick(['short', 'fade', 'afro']),
      hasGlasses: false,
    },
    matricTier: 'NONE',
    job: null,
    workedHardThisYear: false,
    workHardCooldown: 0,
    partner: null,
    contacts: buildDefaultContacts(1, surname, childRace),
    ownedAssets: {
      phone: 0,
      car: 0,
      house: settlement.propertiesPassedCount > 0 ? houses.length : 0,
    },
    ownedCars: [],
    ownedHouses: settlement.propertiesPassedCount > 0 ? houses : [],
    ownedShops: settlement.businessesPassedCount > 0 ? shops : [],
    primarySchool: pick(SA_PRIMARY_SCHOOLS),
    highSchool: pickHighSchool(childGender),
    toddlerSkills: createInitialToddlerSkills(1, 0),
    sicknessMonthsRemaining: 0,
    schoolProgress: null,
    pendingReportCard: null,
    pendingHighSchoolSelection: null,
    logs: [
      {
        id: `log_0_${Date.now()}`,
        age: 1,
        months: 0,
        text: `${formatAgeLabel(1, 0)}: Born as ${childName} (${parentNote} · Generation ${nextGen})! Inherited ${formatRand(inheritedMoney)}${
          settlement.estateDutyZar > 0 ? ` (after ${formatRand(settlement.estateDutyZar)} SA Estate Duty)` : ''
        }${settlement.propertiesPassedCount > 0 ? ` · ${settlement.propertiesPassedCount} propert${settlement.propertiesPassedCount === 1 ? 'y' : 'ies'}` : ''}${
          settlement.businessesPassedCount > 0 ? ` · ${settlement.businessesPassedCount} business${settlement.businessesPassedCount === 1 ? '' : 'es'}` : ''
        }. ${settlement.familyDisputeSummary} 👶`,
        tone: 'milestone',
      },
    ],
    logOrder: 'asc',
    alive: true,
    deathCause: null,
    violenceLevel: 0,
    jailCount: 0,
    smokingAddiction: 0,
    alcoholAddiction: 0,
    drugAddiction: 0,
    schoolBonus: 0,
    schoolDroppedOut: false,
    hasBursary: false,
    reputation: 50,
    karma: 50,
    workPerformance: 65,
    coworkers: [],
    pendingJobCallback: null,
    seenLocations: [],
    socialClass: childClass,
    birthplace: cls.birthplace,
    startingHouse: cls.houseName,
    generation: nextGen,
    parentNote,
    familyTree: [...prevTree, parentRecord],
    legacyHistory: [...prevLegacyHistory, parentLegacyRecord],
    legacyPlan: prev.legacyPlan,
    livingEconomy: carriedEconomy,
    peakHappiness: cls.startStats.happiness,
    fightsCount: 0,
    hurtCount: 0,
    jobsHeld: [],
    partnersCount: 0,
    tiktok: createDefaultTikTokState(childName),
    streetCred: 10,
    ownedWeapons: ['fists'],
    equippedWeapon: 'fists',
    gang: null,
    drugStash: { weed: 0, lean: 0, mandrax: 0, tik: 0, nyaope: 0, pills: 0, coke: 0 },
    activeFight: null,
    completedCourses: [],
    completedQualifications: [],
    activeCourse: null,
    policeBribeCount: 0,
    hasPoliceFriend: false,
    activeCopEncounter: null,
    prison: null,
    hasCriminalRecord: false,
    isFugitive: false,
    fugitiveDanger: 0,
    stockPrices: createDefaultStockPrices(),
    stockPortfolio: {},
    gamblingPlaysCount: 0,
    gamblingAddiction: 0,
    footballSkill: 0,
    scoutedForPro: false,
    actorFame: 0,
    musicFame: 0,
    birthSocialClass: childClass,
    dynamicClass:
      childClass === 'RICH'
        ? 'RICH'
        : childClass === 'MIDDLE'
        ? 'MIDDLE_CLASS'
        : 'BROKE',
    livingPlaceId: 'parents_free',
    usedNewsIds: [],
    ageUpNewsCounter: 0,
    pendingToastNews: null,
    favouriteTeam: pick(PSL_FAV_TEAMS),
    murderCount: 0,
    wantedStars: 0,
    revengeThreats: [],
    activeCourtCase: null,
    pendingBabyPrompt: null,
    jobMonthsWorked: 0,
    jobWarnings: 0,
    workHardCountSincePromo: 0,
    timesFired: 0,
    totalPromotions: 0,
    escapedPrisonCount: 0,
    kidsCount: 0,
    cheatedCaughtCount: 0,
    betrayedCount: 0,
    unlockedAchievements: Array.from(new Set(prev.unlockedAchievements ?? [])),
    pendingAchievementToast: null,
    pendingAchievementToastQueue: [],
    achievementsSilentSeedDone: true,
    lastAchievementLogPeriodKey: null,
    qualifiedFields: [],
    studyProgressByField: {},
    studySessionsUsedThisPeriod: 0,
    lastLevelUnlockLoggedAge: 0,
    pendingLevelUnlockToast: null,
    pendingQualificationToast: null,
    pendingPopupQueue: [],
    pendingEyeExam: null,
    eyeExamCooldownYears: 0,
    wearsGlasses: false,
    magicLessonsUnlocked: false,
    magicSkill: 0,
    stepParents: [],
    stepSiblings: [],
    bestFriendIds: [],
    heirlooms: prev.heirlooms ? [...prev.heirlooms] : [],
    lastHeirloomClaimDate: prev.lastHeirloomClaimDate ?? null,
    awardedRibbons: prev.awardedRibbons ? [...prev.awardedRibbons] : [],
    eventCooldowns: {},
    parentIllnessActive: null,
    parentsDivorced: false,
    parentRemarried: false,
    phoneJobApps: [],
    phoneJobCooldowns: {},
    pendingPhoneJobPopup: null,
    musicHobby: { ...DEFAULT_MUSIC_HOBBY, songs: [] },
    ministryCareer: { ...DEFAULT_MINISTRY_STATE },
    politicsCampaign: null,
    evictionWarnings: 0,
    unemployedAgeUpsOutside: 0,
    jobLossEvictionPending: false,
    needsLivingMoveChoice: false,
    lastBillReceipt: null,
    lastClassNotice: null,
    worldState: prev.worldState ?? createInitialWorldState({ seed: `${childName}_${nextGen}`, cityName: cls.birthplace }),
    bankAccounts: [],
    bankTransactions: [],
    bankLoans: [],
    livePortfolio: {},
    ownedClothing: [...cls.starterClothingIds],
    equippedOutfit: {
      topId:
        cls.starterClothingIds.find((id) => {
          const it = findClothingById(id);
          return it?.category === 'Tops' || it?.category === 'Outerwear';
        }) ?? null,
      bottomsId: cls.starterClothingIds.find((id) => findClothingById(id)?.category === 'Bottoms') ?? null,
      shoesId: cls.starterClothingIds.find((id) => findClothingById(id)?.category === 'Footwear') ?? null,
    },
    pantrySupplies: cls.startPantry,
    crushCooldownMonths: null,
    socialApps: createDefaultSocialAppsState(childName),
    sportsMates: ensureSportsMates({} as SimState),
    politicalOffice: null,
    totalTaxesPaid: 0,
    lastTaxReceipt: null,
    lastAllowanceDecisionAgeMonths: null,
    allowancePreference: null,
    pendingStreetScene: null,
    criminalCompany: createInitialCriminalCompanyState(childName),
    soccerCareer: createInitialSoccerCareerState(),
    activeStorylines: createEmptyStorylineSlots(),
    completedStorylines: [],
    pendingStorylineTrigger: null,
    pendingStorylineBeat: null,
    declinedStorylineIds: {},
    usedPeriodActions: {},
    pendingUniversalScene: null,
    careerHistory: [],
    occupationSnapshots: {},
    livingAtHome: true,
    seenEvents: [],
  };
}

export interface DeathRecapSummary {
  title: string;
  subtitle: string;
  bornLabel: string;
  diedLabel: string;
  lifespanLabel: string;
  bestMoments: string[];
  worstMoments: string[];
  totals: {
    friends: number;
    partners: number;
    fights: number;
    jobs: number;
    videosPosted: number;
  };
  timeline: LogItem[];
  familyTreeWithSelf: FamilyTreeMember[];
}

export function buildDeathRecapSummary(sim: SimState): DeathRecapSummary {
  const cls = getSocialClassProfile(sim.birthSocialClass ?? sim.socialClass);
  const birthplace = sim.birthplace ?? cls.birthplace;
  const ageDiedLabel = formatAgeLabel(sim.age, sim.months);
  const upperName = sim.name.toUpperCase();
  const title = sim.age >= 50 ? `${upperName} — A LIFE WELL LIVED` : `R.I.P. ${upperName}`;
  const subtitle =
    sim.age >= 50
      ? 'Remembered across South Africa 🕊️'
      : `Gone too soon at ${ageDiedLabel} 🕊️`;

  const bestMoments: string[] = [];
  const peakHap = Math.max(sim.peakHappiness ?? 0, sim.stats.happiness);
  bestMoments.push(`Peak Happiness: ${peakHap}%`);
  if (sim.bestGrade) bestMoments.push(`Best School Grade: ${sim.bestGrade}`);
  if (sim.matricTier === 'BACHELOR') bestMoments.push("Passed Matric with Bachelor's Pass 🎓");
  else if (sim.matricTier === 'DIPLOMA') bestMoments.push('Passed Matric with Diploma 🎓');
  if (sim.hasBursary) bestMoments.push('Won a R15,000 Matric Bursary 💰');
  const viralCount = (sim.tiktok?.videos ?? []).filter((v) => v.isOwnVideo && v.isViral).length;
  if (viralCount > 0) bestMoments.push(`${viralCount} Viral TikTok${viralCount > 1 ? 's' : ''} 🔥`);
  if (sim.job) bestMoments.push(`Final Career: ${sim.job.title}`);
  if ((sim.ownedCars?.length ?? 0) > 0) {
    bestMoments.push(`Owned ${sim.ownedCars?.length} Car${(sim.ownedCars?.length ?? 0) > 1 ? 's' : ''} 🚗`);
  }

  const worstMoments: string[] = [];
  if ((sim.hurtCount ?? 0) > 0) {
    worstMoments.push(`Got hurt ${sim.hurtCount} time${(sim.hurtCount ?? 0) > 1 ? 's' : ''} 🤕`);
  }
  if ((sim.fightsCount ?? 0) > 0) {
    worstMoments.push(`Fought in ${sim.fightsCount} brawl${(sim.fightsCount ?? 0) > 1 ? 's' : ''} 🥊`);
  }
  if ((sim.jailCount ?? 0) > 0) {
    worstMoments.push(`Arrested by SAPS ${sim.jailCount} time${(sim.jailCount ?? 0) > 1 ? 's' : ''} 🚓`);
  }
  if (sim.schoolDroppedOut) worstMoments.push('Dropped out of school 📉');
  if ((sim.smokingAddiction ?? 0) >= 30) {
    worstMoments.push(`Smoking addiction reached ${sim.smokingAddiction}% 🚬`);
  }
  if (sim.deathCause) worstMoments.push(`Final Cause: ${sim.deathCause} 💀`);
  if (worstMoments.length === 0) worstMoments.push('Lived a peaceful life without major trouble ✨');

  const friendsCount = (sim.contacts ?? []).filter((c) => {
    const r = c.relation.toLowerCase();
    return r === 'friend' || r === 'best friend';
  }).length;
  const partnersTotal = Math.max(sim.partnersCount ?? 0, sim.partner ? 1 : 0);
  const jobsTotal = Math.max(sim.jobsHeld?.length ?? 0, sim.job ? 1 : 0);

  const timeline = sim.logs.filter(
    (entry) =>
      entry.tone === 'milestone' ||
      entry.tone === 'good' ||
      entry.tone === 'bad' ||
      entry.id.startsWith('log_0_')
  );

  const prevTree = Array.isArray(sim.familyTree) ? sim.familyTree : [];
  const selfRecord: FamilyTreeMember = {
    generation: sim.generation ?? 1,
    id: sim.id,
    name: sim.name,
    gender: sim.gender,
    socialClass: sim.socialClass ?? 'MIDDLE',
    birthplace,
    ageDied: sim.age,
    monthsDied: sim.months,
    deathCause: sim.deathCause,
    finalMoney: sim.money,
    parentNote: sim.parentNote,
    alive: sim.alive,
  };

  return {
    title,
    subtitle,
    bornLabel: `${cls.label} — ${birthplace}`,
    diedLabel: `${ageDiedLabel} — ${sim.deathCause ?? 'Natural causes'}`,
    lifespanLabel: `0 – ${sim.age} ${sim.age === 1 ? 'year' : 'years'}`,
    bestMoments,
    worstMoments,
    totals: {
      friends: friendsCount,
      partners: partnersTotal,
      fights: sim.fightsCount ?? 0,
      jobs: jobsTotal,
      videosPosted: sim.tiktok?.videosPosted ?? 0,
    },
    timeline: timeline.length > 0 ? timeline : sim.logs,
    familyTreeWithSelf: [...prevTree, selfRecord],
  };
}

// ==========================================
// WEAPONS, TURN-BASED FIGHTING, GANGS, DRUGS & DRAMA
// ==========================================

export function buyOrEquipWeapon(
  prev: SimState,
  weapon: WeaponDef
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const owned = new Set<WeaponId>(['fists', ...(next.ownedWeapons ?? [])]);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (owned.has(weapon.id)) {
    next.equippedWeapon = weapon.id;
    return { state: next, ok: true, msg: `Equipped ${weapon.name}!` };
  }

  if (next.money < weapon.price) {
    return { state: next, ok: false, msg: `You need ${formatRand(weapon.price)} for ${weapon.name}.` };
  }

  next.money -= weapon.price;
  owned.add(weapon.id);
  next.ownedWeapons = Array.from(owned);
  next.equippedWeapon = weapon.id;
  next.streetCred = clampStat((next.streetCred ?? 10) + (weapon.illegal ? 6 : 2));
  next.logs.push({
    id: `log_wep_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You bought & equipped a ${weapon.name} for ${formatRand(weapon.price)} ${weapon.emoji}`,
    tone: weapon.illegal ? 'bad' : 'normal',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Bought & equipped ${weapon.name}!` };
}

export function startStreetFight(
  prev: SimState,
  opts?: { isGangWar?: boolean; reason?: string }
): SimState {
  if (!prev.alive) return prev;
  const next: SimState = structuredClone(prev);
  const opp = buildRandomFightOpponent(next.age, next.streetCred ?? 10, opts);
  const reason =
    opts?.reason ??
    (opts?.isGangWar
      ? `Rival gang war in ${next.gang?.territory ?? 'the hood'}!`
      : pick([
          `${opp.name} bumped your shoulder and talked smack!`,
          `${opp.name} tried to take your money at the corner!`,
          `Heated beef broke out with ${opp.name}!`,
        ]));
  next.activeFight = {
    id: `fight_${Date.now()}`,
    reason,
    opponent: opp,
    playerHealth: Math.max(40, next.stats.health),
    playerMaxHealth: 100,
    round: 1,
    logs: [`🥊 Fight started: ${reason}`],
    finished: false,
    weaponUsed: false,
    gunFired: false,
    gangBackupUsed: false,
  };
  return next;
}

export function stepFightTurn(prev: SimState, move: FightMoveId): SimState {
  if (!prev.activeFight || prev.activeFight.finished) return prev;
  const next: SimState = structuredClone(prev);
  const weapon = getWeaponById(next.equippedWeapon);
  next.activeFight = resolveFightTurn(next.activeFight!, move, weapon, Boolean(next.gang));
  return next;
}

export function finishFightSession(prev: SimState): { state: SimState; msg: string } {
  const fight = prev.activeFight;
  if (!fight) return { state: prev, msg: '' };
  let next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const weapon = getWeaponById(next.equippedWeapon);
  next.activeFight = null;
  next.fightsCount = (next.fightsCount ?? 0) + 1;
  next = incrementActionCounter(next, { fightsStartedCount: 1 });
  next = recordForbiddenRuleBreak(next, 'fight', 'Street Fight').state;

  let msg = '';
  let triggerPoliceChoice = false;

  if (fight.outcome === 'win' || fight.outcome === 'killed') {
    const killed = fight.outcome === 'killed';
    const cash = fight.opponent.cashDrop;
    const streetGain = fight.opponent.streetGain + (killed ? 8 : 0);
    next.money += cash;
    next.streetCred = clampStat((next.streetCred ?? 10) + streetGain);
    next.stats.happiness = clampStat(next.stats.happiness + 14);
    next.stats.health = clampStat(Math.max(15, fight.playerHealth));
    next.violenceLevel = clampStat((next.violenceLevel ?? 0) + (killed ? 18 : 8));
    if (fight.opponent.isGangWar && next.gang) {
      next.gang.warsWon += 1;
      next.gang.territoryPct = Math.min(100, next.gang.territoryPct + 12);
    }

    if (killed) {
      registerMurderRevenge(next, fight.opponent.name, fight.opponent.avengerId);
    }

    const policeRoll = killed ? 0.65 : 0.5;
    triggerPoliceChoice = next.age >= 14 && Math.random() < policeRoll;

    next.logs.push({
      id: `log_fight_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: killed
        ? `${agePrefix}: 💀 You fatally defeated ${fight.opponent.name} with your ${weapon.name}! Dropped ${formatRand(cash)} (+${streetGain} Street Cred)`
        : `${agePrefix}: 🏆 You beat ${fight.opponent.name} in a fight! Looted ${formatRand(cash)} (+${streetGain} Street Cred, +14 Happiness)`,
      tone: killed ? 'bad' : 'milestone',
      effects: [
        { label: `Money +${formatRand(cash)}`, positive: true },
        { label: `Street Cred +${streetGain}`, positive: true },
        { label: 'Happiness +14', positive: true },
      ],
    });
    if (triggerPoliceChoice) {
      maybeTriggerCopEncounter(
        next,
        killed ? `Murder / Fatal fight against ${fight.opponent.name}` : `Street fight (${fight.reason})`,
        100,
        killed
      );
    }
    msg = triggerPoliceChoice
      ? '🚨 SAPS pulled up after the fight!'
      : killed
      ? 'Opponent killed — watch your back for revenge!'
      : `Won fight! +${formatRand(cash)} & +${streetGain} Street Cred`;
  } else if (fight.outcome === 'escaped') {
    next.stats.health = clampStat(Math.max(10, fight.playerHealth));
    next.logs.push({
      id: `log_fight_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 🏃 You escaped from ${fight.opponent.name} safely.`,
      tone: 'normal',
    });
    msg = 'Escaped the fight!';
  } else {
    // LOST FIGHT -> Health -40, Happiness -30, go to hospital!
    next.hurtCount = (next.hurtCount ?? 0) + 1;
    next.stats.happiness = clampStat(next.stats.happiness - 30);
    if (fight.opponent.isGangWar && next.age >= 15 && Math.random() < 0.25) {
      next.stats.health = 0;
      next.alive = false;
      next.deathCause = `Killed in a gang war by ${fight.opponent.name}`;
      next.logs.push({
        id: `log_fight_dead_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 💀 You lost the gang war fight against ${fight.opponent.name} and died!`,
        tone: 'bad',
      });
      msg = 'Killed in gang war!';
    } else {
      next.stats.health = clampStat(Math.max(5, prev.stats.health - 40));
      next.logs.push({
        id: `log_fight_lose_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 🏥 ${fight.opponent.name} knocked you out! Rushed to Pretoria hospital (-40 Health, -30 Happiness)`,
        tone: 'bad',
        effects: [
          { label: 'Health -40', positive: false },
          { label: 'Happiness -30', positive: false },
        ],
      });
      msg = 'Lost fight — Rushed to hospital!';
    }
  }

  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, msg };
}

export function joinGang(prev: SimState, gang: GangDef): { state: SimState; ok: boolean; msg: string } {
  const streetCred = prev.streetCred ?? 10;
  if (streetCred < gang.requiredStreetCred) {
    return { state: prev, ok: false, msg: `Requires ${gang.requiredStreetCred}% Street Cred!` };
  }
  const next: SimState = structuredClone(prev);
  next.gang = {
    id: gang.id,
    name: gang.name,
    isCustom: false,
    power: gang.power,
    territory: gang.territory,
    territoryPct: 35,
    weeklyMoney: gang.weeklyMoney,
    recruitedIds: [],
    recruitedNames: [],
    warsWon: 0,
  };
  next.streetCred = clampStat(streetCred + gang.streetGain);
  next.violenceLevel = clampStat((next.violenceLevel ?? 0) + 12);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_gang_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You joined the ${gang.name} (${gang.territory})! Crew protection & ${formatRand(gang.weeklyMoney)} cut unlocked 😈`,
    tone: 'milestone',
  });
  const jobKey = `crime:gang_${gang.id}`;
  next.careerWorldMetrics = createDefaultCareerMetrics('crime', `${gang.name} Member`, jobKey, next.careerWorldMetrics ?? undefined);
  next.pendingCareerTransformPopup = getCareerWorldTransformPopup(`${gang.name} Member`, 'crime', jobKey);
  return { state: next, ok: true, msg: `Joined ${gang.name}!` };
}

export function createCustomGang(prev: SimState, gangName: string): { state: SimState; ok: boolean; msg: string } {
  const streetCred = prev.streetCred ?? 10;
  if (streetCred < 80) {
    return { state: prev, ok: false, msg: 'You need 80% Street Cred to create your own gang!' };
  }
  const cleanName = gangName.trim();
  if (!cleanName) return { state: prev, ok: false, msg: 'Enter a gang name first.' };
  const next: SimState = structuredClone(prev);
  next.gang = {
    id: `custom_${Date.now()}`,
    name: cleanName,
    isCustom: true,
    power: 70,
    territory: next.birthplace ?? 'Pretoria CBD',
    territoryPct: 25,
    weeklyMoney: 1200,
    recruitedIds: [],
    recruitedNames: [],
    warsWon: 0,
  };
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_gang_new_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 👑 You founded your own gang "${cleanName}" in ${next.gang.territory}!`,
    tone: 'milestone',
  });
  const jobKey = `crime:gang_${next.gang.id}`;
  next.careerWorldMetrics = createDefaultCareerMetrics('crime', `${cleanName} Boss`, jobKey, next.careerWorldMetrics ?? undefined);
  next.pendingCareerTransformPopup = getCareerWorldTransformPopup(`${cleanName} Boss`, 'crime', jobKey);
  return { state: next, ok: true, msg: `Founded ${cleanName}!` };
}

export function recruitFriendToGang(
  prev: SimState,
  person: SocialPerson
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.gang) return { state: prev, ok: false, msg: 'Join or create a gang first.' };
  const next: SimState = structuredClone(prev);
  const gang = next.gang!;
  if (gang.recruitedIds.includes(person.id)) {
    return { state: next, ok: false, msg: `${person.name} is already in your crew.` };
  }
  gang.recruitedIds.push(person.id);
  gang.recruitedNames.push(person.name);
  gang.power = Math.min(100, gang.power + 6);
  gang.territoryPct = Math.min(100, gang.territoryPct + 8);
  gang.weeklyMoney += 250;
  next.streetCred = clampStat((next.streetCred ?? 10) + 4);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_gang_rec_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Recruited ${person.name} into ${gang.name}! (+8% Territory, +R250 gang cut) 😈`,
    tone: 'good',
  });
  return { state: next, ok: true, msg: `Recruited ${person.name}!` };
}

export function runGangHustle(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (!prev.gang) return { state: prev, ok: false, msg: 'Join a gang first.' };
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const payout = randInt(500, 1800) + next.gang!.recruitedNames.length * 150;
  next.money += payout;
  next.streetCred = clampStat((next.streetCred ?? 10) + 5);
  next.gang!.territoryPct = Math.min(100, next.gang!.territoryPct + 5);
  next.logs.push({
    id: `log_gang_hus_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Hit a smooth ${next.gang!.name} territory job for ${formatRand(payout)} (+5 Street Cred) 💰`,
    tone: 'good',
  });
  const cops = maybeTriggerCopEncounter(next, `${next.gang!.name} territory hustle`, 50);
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: cops ? `Earned ${formatRand(payout)} — 🚨 SAPS PULLED UP!` : `Earned ${formatRand(payout)}!`,
  };
}

export function leaveGang(prev: SimState): { state: SimState; msg: string } {
  if (!prev.gang) return { state: prev, msg: '' };
  const next: SimState = structuredClone(prev);
  const name = next.gang!.name;
  next.gang = null;
  next.streetCred = clampStat((next.streetCred ?? 10) - 8);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_gang_leave_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You walked away from ${name}. (-8 Street Cred) 🚪`,
    tone: 'normal',
  });
  return { state: next, msg: `Left ${name}.` };
}

export function buyDrugItem(prev: SimState, drug: DrugDef): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 13) return { state: prev, ok: false, msg: 'Unlocks at Age 13+.' };
  if (prev.money < drug.buyPrice) return { state: prev, ok: false, msg: `Need ${formatRand(drug.buyPrice)}.` };
  const next: SimState = structuredClone(prev);
  const stash: Record<DrugId, number> = {
    weed: 0,
    lean: 0,
    mandrax: 0,
    tik: 0,
    nyaope: 0,
    pills: 0,
    coke: 0,
    ...(next.drugStash ?? {}),
  };
  next.money -= drug.buyPrice;
  stash[drug.id] = (stash[drug.id] ?? 0) + 1;
  next.drugStash = stash;
  const papersOwned = next.tuckInventory?.rolling_papers ?? 0;
  const pipesOwned = next.tuckInventory?.pipe ?? 0;
  const noPapersNote =
    drug.id === 'weed' && papersOwned <= 0 && pipesOwned <= 0
      ? ' You have weed but NO papers. Go to Tuck Shop.'
      : '';
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_drug_buy_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${drug.emoji} Bought 1 ${drug.name} (${formatRand(drug.buyPrice)}). It is now in your stash at home.${noPapersNote}`,
    tone: 'bad',
  });
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: `Bought 1 ${drug.name} (${formatRand(drug.buyPrice)}). Added to your HOME STASH. Go to Home > Stash to use it.${noPapersNote}`,
  };
}

export function useDrugItem(prev: SimState, drug: DrugDef): { state: SimState; ok: boolean; msg: string } {
  if ((prev.rehabMonthsRemaining ?? 0) > 0) {
    return {
      state: prev,
      ok: false,
      msg: `🏥 You are in rehab (${prev.rehabMonthsRemaining} month(s) left). Substances are blocked while recovering.`,
    };
  }
  const stash: Record<DrugId, number> = {
    weed: 0,
    lean: 0,
    mandrax: 0,
    tik: 0,
    nyaope: 0,
    pills: 0,
    coke: 0,
    ...(prev.drugStash ?? {}),
  };
  if ((stash[drug.id] ?? 0) <= 0) {
    return { state: prev, ok: false, msg: `You have no ${drug.name} in your stash.` };
  }
  const next: SimState = structuredClone(prev);
  const nextStash = { ...stash, [drug.id]: stash[drug.id] - 1 };
  next.drugStash = nextStash;
  next.stats.happiness = clampStat(next.stats.happiness + drug.happinessBoost);
  next.stats.health = clampStat(next.stats.health - drug.healthCost);
  next.stats.smarts = clampStat(next.stats.smarts - drug.smartsCost);

  const proneness = next.addictionProneness ?? 50;
  const relapsed = (next.completedRehabCount ?? 0) > 0;
  const isHard = drug.id === 'tik' || drug.id === 'coke' || drug.id === 'nyaope' || drug.id === 'mandrax';
  const scaledGain = computeAddictionGain(proneness, isHard ? 'hard_drug' : 'weed', {
    relapsedAfterRehab: relapsed,
  });
  if (isHard) {
    next.hardDrugAddiction = clampStat((next.hardDrugAddiction ?? 0) + scaledGain);
  } else {
    next.weedAddiction = clampStat((next.weedAddiction ?? next.drugAddiction ?? 0) + scaledGain);
  }
  next.drugAddiction = clampStat(Math.max(next.weedAddiction ?? 0, next.hardDrugAddiction ?? 0));
  next.usedSubstanceThisTurn = true;
  const addNote = formatAddictionGainNote(isHard ? 'Tik / Coke' : 'Weed', scaledGain, proneness, relapsed);

  const agePrefix = formatAgeLabel(next.age, next.months);
  if (next.stats.health <= 0) {
    next.alive = false;
    next.stats.health = 0;
    next.deathCause = `Overdosed using ${drug.name}`;
    next.logs.push({
      id: `log_drug_od_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 💀 Overdosed using ${drug.name}!`,
      tone: 'bad',
    });
    return { state: next, ok: true, msg: `Overdosed on ${drug.name}!` };
  }

  next.logs.push({
    id: `log_drug_use_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Used ${drug.name} ${drug.emoji} (+${drug.happinessBoost} Happiness, -${drug.healthCost} Health, -${drug.smartsCost} Smarts) · ${addNote}`,
    tone: 'bad',
  });
  return { state: next, ok: true, msg: `Used ${drug.name}: +${drug.happinessBoost} Happy, -${drug.healthCost} Health. ${addNote}` };
}

export function sellDrugItem(prev: SimState, drug: DrugDef): { state: SimState; ok: boolean; msg: string } {
  const stash: Record<DrugId, number> = {
    weed: 0,
    lean: 0,
    mandrax: 0,
    tik: 0,
    nyaope: 0,
    pills: 0,
    coke: 0,
    ...(prev.drugStash ?? {}),
  };
  if ((stash[drug.id] ?? 0) <= 0) {
    return { state: prev, ok: false, msg: `You have no ${drug.name} to sell.` };
  }
  const next: SimState = structuredClone(prev);
  next.drugStash = { ...stash, [drug.id]: stash[drug.id] - 1 };
  const agePrefix = formatAgeLabel(next.age, next.months);

  const price = randInt(drug.sellMin, drug.sellMax);
  next.money += price;
  next.streetCred = clampStat((next.streetCred ?? 10) + 4);
  next.logs.push({
    id: `log_drug_sell_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: Sold ${drug.name} on the block for ${formatRand(price)} (+4 Street Cred) 💰`,
    tone: 'good',
  });
  let finalState = incrementActionCounter(next, { crimesCommittedCount: 1, drugsSoldCount: 1 });
  finalState = recordForbiddenRuleBreak(finalState, 'steal', `Selling ${drug.name}`).state;
  const cops = maybeTriggerCopEncounter(finalState, `Selling illegal ${drug.name}`, 50);
  syncDynamicClass(finalState);
  return {
    state: finalState,
    ok: true,
    msg: cops ? `Sold ${drug.name} for ${formatRand(price)} — 🚨 SAPS ARRIVED!` : `Sold ${drug.name} for ${formatRand(price)}!`,
  };
}

export function rehabFromDrugs(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (prev.money < 500) return { state: prev, ok: false, msg: 'Need R500 for rehab clinic.' };
  const next: SimState = structuredClone(prev);
  next.money -= 500;
  next.drugAddiction = clampStat((next.drugAddiction ?? 0) - 45);
  next.stats.health = clampStat(next.stats.health + 12);
  next.stats.smarts = clampStat(next.stats.smarts + 6);
  next.stats.happiness = clampStat(next.stats.happiness + 8);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_rehab_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🏥 Completed a Pretoria rehab session! Addiction dropped -45%.`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: 'Completed Rehab! Addiction -45%' };
}

export function triggerDynamicScenario(
  prev: SimState,
  category: 'drug' | 'dating' | 'boss'
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (hasPendingChoice(prev)) {
    return { state: prev, ok: false, msg: 'Finish your current Choice Box first.' };
  }
  if (prev.age < 13) {
    return { state: prev, ok: false, msg: 'Unlocks at Age 13+.' };
  }
  const pool =
    category === 'drug'
      ? DRUG_INTERACTIONS
      : category === 'dating'
      ? DATING_DRAMA_EVENTS
      : BOSS_EVENTS;
  const nonRepeat = pool.filter((p) => p.id !== prev.lastEventId);
  const scen = pick(nonRepeat.length > 0 ? nonRepeat : pool);

  const next: SimState = structuredClone(prev);
  next.lastEventId = scen.id;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_dyn_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${scen.description} ${scen.emoji}`,
    tone: 'normal',
    pendingChoice: {
      eventKey: scen.id,
      title: scen.title,
      emoji: scen.emoji,
      storyText: scen.description,
      choices: scen.choices.map((c) => ({ id: c.id, label: c.label })),
    },
  });
  return { state: next, ok: true, msg: '' };
}

// ==========================================
// SA COPS (BRIBABLE + POLICE FRIEND) & PRISON
// ==========================================

export function maybeTriggerCopEncounter(
  next: SimState,
  reason: string,
  chancePct = 50,
  isMurderCharge = false
): boolean {
  if (!next.alive || next.age < 14 || next.prison?.inPrison || next.activeCopEncounter || next.activeCourtCase) {
    return false;
  }
  if (Math.random() * 100 >= chancePct) return false;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (next.hasPoliceFriend && (next.murderCount ?? 0) <= 3 && !isMurderCharge && Math.random() < 0.55) {
    next.logs.push({
      id: `log_baba_save_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 🚓 SAPS arrived over "${reason}", but Officer Baba Sithole waved the van past: "Leave my laaitie alone, sharp sharp!" 🤝`,
      tone: 'good',
    });
    return false;
  }

  next.activeCopEncounter = createCopEncounter(
    reason,
    Boolean(next.hasPoliceFriend),
    next.murderCount ?? 0,
    isMurderCharge
  );
  return true;
}

export function resolveCopChoice(
  prev: SimState,
  choiceId:
    | 'run'
    | 'beg'
    | 'bribe_200'
    | 'bribe_500'
    | 'bribe_1000'
    | 'bribe_5000'
    | 'bribe_10000'
    | 'bribe_greedy'
    | 'fight_cop'
    | 'surrender'
): SimState {
  const cop = prev.activeCopEncounter;
  if (!cop || cop.resolvedOutcome) return prev;
  const next: SimState = structuredClone(prev);
  const nextCop = next.activeCopEncounter!;
  const agePrefix = formatAgeLabel(next.age, next.months);

  const sendToCourt = (charge: string, fine = 0) => {
    if (fine > 0) next.money = Math.max(0, next.money - fine);
    next.jailCount = (next.jailCount ?? 0) + 1;
    next.activeCourtCase = createCourtCase(charge, Boolean(cop.isMurderCharge));
    nextCop.resolvedOutcome = 'arrested';
  };

  if (choiceId === 'run') {
    const escOdds = nextCop.wantedLocked ? 0.28 : 0.4;
    if (Math.random() < escOdds) {
      nextCop.resolvedOutcome = 'escaped';
      nextCop.resolvedText = '💨 You vaulted two yard fences and slipped cleanly away from SAPS! (+6 Street Cred)';
      next.streetCred = clampStat((next.streetCred ?? 10) + 6);
      next.logs.push({ id: `log_cop_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 💨 Outran SAPS over "${cop.reason}"!`, tone: 'good' });
    } else {
      sendToCourt(cop.reason, Math.min(next.money, 500));
      nextCop.resolvedText = '🚓 Caught after 200m sprint! Handcuffed, fined R500 & booked for High Court trial!';
      next.stats.happiness = clampStat(next.stats.happiness - 15);
      next.logs.push({ id: `log_cop_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🚓 Caught running from SAPS! Sent to Court.`, tone: 'bad' });
    }
  } else if (choiceId === 'beg') {
    if (!nextCop.wantedLocked && Math.random() < 0.2) {
      nextCop.resolvedOutcome = 'begged';
      nextCop.resolvedText = '🙏 The officer sighed, shook their head, and let you off with a stern warning!';
      next.logs.push({ id: `log_cop_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🙏 Begged SAPS officer successfully and walked free.`, tone: 'normal' });
    } else {
      next.stats.happiness = clampStat(next.stats.happiness - 20);
      sendToCourt(cop.reason);
      nextCop.resolvedText = '🙏 Officer ignored your begging ("Tsek! Tell it to the Judge!"), -20 Happiness & arrested!';
      next.logs.push({ id: `log_cop_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🚓 Begging failed (-20 Happiness) — arrested for Court.`, tone: 'bad' });
    }
  } else if (choiceId.startsWith('bribe_')) {
    if (nextCop.wantedLocked || (next.murderCount ?? 0) > 3) {
      sendToCourt(`${cop.reason} + WANTED Murder Bribe Attempt`);
      nextCop.resolvedText = '🚨 YOU ARE WANTED (4+ Murders)! SAPS refuses all bribes — cuffed straight to Court!';
      next.logs.push({ id: `log_bribe_w_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🚨 WANTED! Bribe rejected immediately — arrested for Court.`, tone: 'bad' });
      syncDynamicClass(next);
      return next;
    }

    if (nextCop.copType === 'strict') {
      sendToCourt(`${cop.reason} + Attempting to Bribe Strict SAPS`);
      nextCop.resolvedText = `🚨 "I don't take bribes!!" ${cop.officerName} is STRICT — cuffed immediately for Court!`;
      next.stats.happiness = clampStat(next.stats.happiness - 20);
      next.logs.push({ id: `log_bribe_str_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🚨 Strict cop "${cop.officerName}" refused bribe — off to Court!`, tone: 'bad' });
      syncDynamicClass(next);
      return next;
    }

    const amount =
      choiceId === 'bribe_200'
        ? 200
        : choiceId === 'bribe_500'
        ? 500
        : choiceId === 'bribe_1000'
        ? 1000
        : choiceId === 'bribe_5000'
        ? 5000
        : choiceId === 'bribe_10000'
        ? 10000
        : nextCop.greedyBribeAmount;

    if (nextCop.copType === 'greedy' && amount < nextCop.greedyBribeAmount) {
      nextCop.resolvedText = `😠 ${cop.officerName} laughed: "Only ${formatRand(amount)}?! Corrupt cops aren't cheap — I want ${formatRand(nextCop.greedyBribeAmount)}+ or you go to Court!"`;
      sendToCourt(`${cop.reason} + Cheap Bribe`);
      syncDynamicClass(next);
      return next;
    }

    if (next.money < amount) {
      sendToCourt(`${cop.reason} + Broke Bribe Attempt`);
      nextCop.resolvedText = `💸 You reached for ${formatRand(amount)} with empty pockets! Arrested for Court!`;
      syncDynamicClass(next);
      return next;
    }

    const chance =
      amount >= 10000 ? 0.99 : amount >= 5000 ? 0.95 : amount >= 1000 ? 0.88 : amount >= 500 ? 0.78 : 0.65;

    if (Math.random() < chance) {
      next.money -= amount;
      next.policeBribeCount = (next.policeBribeCount ?? 0) + 1;
      const unlockedFriendNow = next.policeBribeCount >= 3 && !next.hasPoliceFriend;
      if (unlockedFriendNow) next.hasPoliceFriend = true;

      nextCop.resolvedOutcome = 'bribed';
      nextCop.resolvedText = unlockedFriendNow
        ? `🤝 ${formatRand(amount)} landed! Officer Baba Sithole is now your POLICE FRIEND! "Sharp my laaitie, I've got your back!"`
        : nextCop.copType === 'greedy'
        ? `💸 ${cop.officerName} grinned counting ${formatRand(amount)}: "Sharp sharp big boss — vanish before backup arrives!"`
        : `💸 ${cop.officerName} pocketed ${formatRand(amount)}: "Sharp sharp, go, don't let me see you again!"`;
      next.logs.push({
        id: `log_bribe_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 💸 Bribed SAPS ${formatRand(amount)} (${unlockedFriendNow ? 'POLICE FRIEND UNLOCKED! 🤝' : 'walked free'})`,
        tone: unlockedFriendNow ? 'milestone' : 'normal',
      });
      const ruleHit = recordForbiddenRuleBreak(next, 'take_bribe', 'Bribing Police Officer');
      Object.assign(next, ruleHit.state);
    } else {
      sendToCourt(`${cop.reason} + Bribery Charge`, Math.min(next.money, 400));
      nextCop.resolvedText = `🚨 "This cop is NOT corrupt!!" ${cop.officerName} slapped cuffs on you for Court!`;
      next.stats.happiness = clampStat(next.stats.happiness - 22);
      next.logs.push({
        id: `log_bribe_fail_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 🚨 Tried to bribe ${cop.officerName} — arrested for Court!`,
        tone: 'bad',
      });
    }
  } else if (choiceId === 'fight_cop') {
    if (Math.random() < 0.1) {
      nextCop.resolvedOutcome = 'fought_win';
      nextCop.resolvedText = '🥊 Unbelievable! You floored the officer and bolted away (+15 Street Cred)!';
      next.streetCred = clampStat((next.streetCred ?? 10) + 15);
      next.violenceLevel = clampStat((next.violenceLevel ?? 0) + 14);
      next.logs.push({ id: `log_cop_win_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🥊 Fought SAPS officer and escaped! (+15 Street Cred)`, tone: 'bad' });
    } else {
      next.stats.health = clampStat(next.stats.health - 50);
      next.stats.happiness = clampStat(next.stats.happiness - 25);
      next.violenceLevel = clampStat((next.violenceLevel ?? 0) + 16);
      if (next.stats.health <= 0) {
        next.alive = false;
        next.stats.health = 0;
        next.deathCause = 'Fatally injured fighting SAPS officers';
        nextCop.resolvedOutcome = 'arrested';
        nextCop.resolvedText = '💀 Brutal takedown fighting armed police (-50+ Health) — you died on scene!';
      } else {
        sendToCourt(`${cop.reason} + Assaulting SAPS`, 0);
        nextCop.resolvedText = '🤕 Four officers swarmed & beat you with tonfas (-50 Health)! Sent straight to Court!';
      }
      next.logs.push({ id: `log_cop_beat_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🤕 Fought SAPS and got beaten badly (-50 Health) & sent to Court!`, tone: 'bad' });
    }
  } else {
    sendToCourt(cop.reason);
    nextCop.resolvedText = '🙌 You put your hands up calmly and stepped into the SAPS van for High Court trial.';
    next.logs.push({ id: `log_cop_surr_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🙌 Surrendered calmly to SAPS — scheduled for Court.`, tone: 'bad' });
  }

  syncDynamicClass(next);
  syncAchievements(next);
  return next;
}

export function dismissCopEncounter(prev: SimState): SimState {
  if (!prev.activeCopEncounter) return prev;
  const next: SimState = structuredClone(prev);
  next.activeCopEncounter = null;
  return next;
}

export function payPrisonBail(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const bail = prev.prison.bailAmount;
  if (prev.money < bail) return { state: prev, ok: false, msg: `Need ${formatRand(bail)} for bail!` };
  const next: SimState = structuredClone(prev);
  next.money -= bail;
  next.prison = null;
  next.hasCriminalRecord = true;
  next.exConWatch = true;
  next.stats.happiness = clampStat(next.stats.happiness + 12);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_bail_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 💰 Paid ${formatRand(bail)} bail and walked out of court free (Ex-Con record noted).`,
    tone: 'normal',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Paid ${formatRand(bail)} bail — You’re free!` };
}

export function servePrisonFiveMonths(prev: SimState): { state: SimState; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, msg: 'Not in prison.' };
  const prevTotalMonths = prev.age * 12 + (prev.months ?? 0);
  const res = ageUpLife(prev);
  const elapsed = res.state.age * 12 + (res.state.months ?? 0) - prevTotalMonths;
  if (elapsed <= 0) {
    return { state: res.state, msg: 'Resolve the pending event before serving time.' };
  }
  if (!res.state.prison) {
    return { state: res.state, msg: '🕊️ Sentence complete — You are free!' };
  }
  const p = ensurePrisonDetails(res.state.prison);
  return {
    state: res.state,
    msg: `Served ${elapsed} month${elapsed === 1 ? '' : 's'} (${formatPrisonSentenceLeft(p)} left).`,
  };
}

export function attemptPrisonEscapeWithMethod(
  prev: SimState,
  method: EscapeMethodId
): { state: SimState; ok: boolean; msg: string; learnedKnowledge?: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  if ((p.hospitalMonthsLeft ?? 0) > 0 || (p.solitaryMonthsLeft ?? 0) > 0) {
    return {
      state: prev,
      ok: false,
      msg:
        (p.hospitalMonthsLeft ?? 0) > 0
          ? 'You are in the Prison Hospital for 1 month — Serve Time first!'
          : 'You are in Solitary Confinement for 1 month — Serve Time first!',
    };
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  if (p.lastEscapeAttemptAgeYear !== next.age) {
    p.lastEscapeAttemptAgeYear = next.age;
    p.escapeAttemptsThisYear = 0;
  }
  if ((p.escapeAttemptsThisYear ?? 0) >= 2) {
    const capMsg = 'You cannot attempt to escape again this year.';
    p.lastEventText = capMsg;
    next.logs.push({
      id: `log_esc_cap_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${capMsg}`,
      tone: 'bad',
    });
    return { state: next, ok: false, msg: capMsg };
  }
  p.escapeAttemptsThisYear = (p.escapeAttemptsThisYear ?? 0) + 1;

  const tools = new Set(p.tools ?? []);
  const knowledge = [...(p.knowledge ?? [])];
  const learn = (fact: string) => {
    if (!knowledge.includes(fact)) knowledge.push(fact);
    return fact;
  };

  const thaboRel = p.prisonRelationships?.find((r) => r.id === 'small_thabo');
  const thaboInmate = p.inmates?.find((i) => i.id === 'small_thabo');
  const thaboFriend =
    thaboInmate?.status === 'Friend' ||
    thaboRel?.status === 'Friend' ||
    (thaboRel?.relation ?? 0) >= 68;
  const strength = p.strength ?? 45;
  const tunnelDays = p.tunnelDaysProgress ?? 0;

  let methodLabel = 'Climb Fence';
  let failureReason = '';
  let newKnowledge: string | undefined;

  if (method === 'climb_fence') {
    methodLabel = 'Climb Fence';
    if (!tools.has('Wire Cutter')) {
      failureReason = 'Fence razor wire blocked you — you had no Wire Cutter!';
      newKnowledge = learn('Fence needs Wire Cutter');
    } else if (strength < 60) {
      failureReason = `Fence too high — Strength ${strength}/60 wasn’t enough to scale it!`;
      newKnowledge = learn('Fence climb needs Strength 60+ (Exercise Yard)');
    } else if (!tools.has('Civilian Clothes')) {
      failureReason = 'Spotted in bright orange uniform right outside the fence!';
      newKnowledge = learn('Fence weak on north side — wear Civilian Clothes');
    }
  } else if (method === 'dig_tunnel') {
    methodLabel = 'Dig Tunnel';
    if (!tools.has('Spoon')) {
      failureReason = 'Concrete under your bunk wouldn’t budge with bare hands — needed a Spoon!';
      newKnowledge = learn('Tunnel needs Spoon');
    } else if (tunnelDays < 30) {
      failureReason = `Tunnel collapsed short (${tunnelDays}/30 days dug)!`;
      newKnowledge = learn('Tunnel takes 30+ days of digging');
    } else if (p.prisonJob !== 'Laundry') {
      failureReason = 'Tunnel hit solid pipe — no access beneath the Laundry wing!';
      newKnowledge = learn('Tunnel exit connects under Laundry Room job');
    }
  } else if (method === 'bribe_warder') {
    methodLabel = 'Bribe Warder (R2,000)';
    const hasBribeEnvelope = tools.has('Bribe Money');
    const totalCash = (p.commissaryMoney ?? 0) + Math.max(0, next.money);
    if (!hasBribeEnvelope && totalCash < 2000) {
      failureReason = 'You did not have R2,000 (or Bribe Money) to pay off the warder!';
      newKnowledge = learn('Bribe needs R2,000 cash or Bribe Money tool');
    } else if (p.warderName === 'Warder Van Der Merwe') {
      if (hasBribeEnvelope) tools.delete('Bribe Money');
      else {
        const fromComm = Math.min(p.commissaryMoney ?? 0, 2000);
        p.commissaryMoney = (p.commissaryMoney ?? 0) - fromComm;
        const rem = 2000 - fromComm;
        if (rem > 0) next.money = Math.max(0, next.money - rem);
      }
      // Rotate warder after betrayal so player isn't permanently locked
      p.warderName = 'Warder Nkosi';
      failureReason = 'Warder Van Der Merwe pocketed your R2,000 and immediately blew the whistle!';
      newKnowledge = learn('Van Der Merwe takes bribe and snitches');
    } else {
      if (hasBribeEnvelope) {
        tools.delete('Bribe Money');
      } else {
        const fromComm = Math.min(p.commissaryMoney ?? 0, 2000);
        p.commissaryMoney = (p.commissaryMoney ?? 0) - fromComm;
        const rem = 2000 - fromComm;
        if (rem > 0) next.money = Math.max(0, next.money - rem);
      }
    }
  } else {
    methodLabel = 'Hide in Laundry Truck';
    if (p.prisonJob !== 'Laundry') {
      failureReason = 'Guards caught you near the loading bay without a Laundry job!';
      newKnowledge = learn('Need Laundry job to hide in the Laundry Truck');
    } else if (!thaboFriend) {
      failureReason = 'Driver checked the baskets — nobody covered for you!';
      newKnowledge = learn('Need Small Thabo as Friend for Laundry Truck escape');
    } else if (!tools.has('Civilian Clothes')) {
      failureReason = 'Truck leaves Tuesday 6am, but orange overalls gave you away!';
      newKnowledge = learn('Truck leaves Tuesday 6am — need Civilian Clothes');
    }
  }

  // If prerequisites passed, roll Trial-and-Error escape (50% base + 15% per knowledge learned!)
  if (!failureReason) {
    const knowledgeBonus = knowledge.length * 0.15;
    const toolBonus = (tools.has('Smuggled Phone') ? 0.08 : 0) + (tools.has('Fake ID') ? 0.08 : 0);
    const escapeChance = Math.min(0.92, 0.5 + knowledgeBonus + toolBonus);

    if (Math.random() < escapeChance) {
      next.prison = null;
      next.hasCriminalRecord = true;
      next.exConWatch = true;
      next.isFugitive = true;
      next.fugitiveDanger = 100;
      next.escapedPrisonCount = (next.escapedPrisonCount ?? 0) + 1;
      next.wantedStars = 5;
      next.streetCred = clampStat((next.streetCred ?? 10) + 25);
      next.stats.happiness = clampStat(next.stats.happiness + 20);
      const msg = `🏃 ESCAPED PRISON via ${methodLabel}!! Free-man mode restored — Fugitive Status Active (Police Chase Risk: 100%)!`;
      next.logs.push({
        id: `log_escape_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: ${msg}`,
        tone: 'milestone',
      });
      syncAchievements(next);
      return { state: next, ok: true, msg };
    }

    failureReason = `Alarms tripped near the outer gate during ${methodLabel}!`;
    newKnowledge = learn(`Learned guard patrol timing from ${methodLabel} trial`);
  }

  // FAIL CONSEQUENCE (Trial-and-Error): +5 Years, Solitary 1 mo, Health -20, LOSE tools & job, KEEP knowledge
  p.escapeAttemptsCount = (p.escapeAttemptsCount ?? 0) + 1;
  p.isLifeSentence = p.isLifeSentence || false;
  p.yearsLeft = (p.yearsLeft ?? 5) + 5;
  p.sentenceYears = (p.sentenceYears ?? 5) + 5;
  p.sentenceMonths += 60;
  if (p.sentenceMonths >= 300 || p.isLifeSentence) {
    p.gangStorylineFailed = true;
  }
  p.solitaryMonthsLeft = 1;
  p.conduct = Math.max(0, p.conduct - 25);
  p.tools = []; // Wipe escape tools on catch
  p.prisonJob = null; // Lose prison job
  p.knowledge = knowledge; // Keep all learned escape knowledge!
  next.stats.health = clampStat(Math.max(5, next.stats.health - 20));
  next.stats.happiness = clampStat(next.stats.happiness - 18);
  const knowledgeSuffix = newKnowledge ? ` 🧠 Learned: "${newKnowledge}".` : '';
  const failMsg = `🚨 Escape failed (${methodLabel}): ${failureReason} +5 Years, Solitary (1 Mo), Health -20, lost Tools & Job.${knowledgeSuffix}`;
  p.lastEventText = failMsg;
  next.logs.push({
    id: `log_esc_fail_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${failMsg}`,
    tone: 'bad',
  });
  return { state: next, ok: false, msg: failMsg, learnedKnowledge: newKnowledge };
}

export function attemptPrisonEscape(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  return attemptPrisonEscapeWithMethod(prev, 'climb_fence');
}

export function resolveBigJoeEncounter(
  prev: SimState,
  choice: 'give_food' | 'fight' | 'give_money' | 'snitch'
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const bigJoe = p.inmates?.find((i) => i.id === 'big_joe');
  p.pendingBigJoeEvent = null;

  let msg = '';
  let tone: LogItem['tone'] = 'normal';

  if (choice === 'give_food') {
    p.respect = Math.max(0, p.respect - 6);
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    if (bigJoe) bigJoe.relation = Math.min(100, bigJoe.relation + 8);
    msg = '🍲 You handed Big Joe your tray. He laughed: "Good new fish." (-6 Respect, -6 Happiness)';
    tone = 'bad';
  } else if (choice === 'give_money') {
    const paid = Math.min(p.commissaryMoney ?? 0, 100);
    if ((p.commissaryMoney ?? 0) < 50) {
      next.stats.health = clampStat(Math.max(5, next.stats.health - 15));
      msg = '💸 You didn’t have enough commissary money! Big Joe shoved you against the locker (-15 Health).';
      tone = 'bad';
    } else {
      p.commissaryMoney = (p.commissaryMoney ?? 0) - paid;
      if (bigJoe) bigJoe.relation = Math.min(100, bigJoe.relation + 12);
      msg = `💸 Paid Big Joe R${paid} commissary money. He backed off and told the cell to leave your tray alone.`;
      tone = 'normal';
    }
  } else if (choice === 'snitch') {
    p.conduct = Math.min(100, p.conduct + 10);
    p.respect = Math.max(0, p.respect - 16);
    p.fear = Math.max(0, p.fear - 10);
    if (bigJoe) {
      bigJoe.status = 'Enemy';
      bigJoe.relation = 0;
    }
    next.stats.health = clampStat(Math.max(5, next.stats.health - 12));
    msg = '🚨 You snitched to the Warder! (+10 Behaviour, -16 Respect — Big Joe is now your ENEMY and inmates cornered you: -12 Health).';
    tone = 'bad';
  } else {
    // Fight Big Joe
    const winOdds = Math.min(0.85, Math.max(0.25, 0.35 + ((p.strength ?? 45) - 45) * 0.008));
    if (Math.random() < winOdds) {
      p.respect = Math.min(100, p.respect + 30);
      p.fear = Math.min(100, p.fear + 35);
      p.conduct = Math.max(0, p.conduct - 8);
      if (bigJoe) {
        bigJoe.status = 'Neutral';
        bigJoe.relation = 45;
        bigJoe.quote = '"Respect, sharp sharp — I won’t touch your plate again."';
      }
      msg = '👊💥 YOU KNOCKED BIG JOE OUT COLD!! (+30 Respect, +35 Fear — Other inmates fear you now!)';
      tone = 'milestone';
    } else {
      next.stats.health = clampStat(Math.max(5, next.stats.health - 30));
      p.hospitalMonthsLeft = 1;
      p.respect = Math.max(0, p.respect - 8);
      msg = '🩸 Big Joe crushed you in the canteen! Health -30 — Sent to Prison Hospital for 1 month!';
      tone = 'bad';
    }
  }

  p.lastEventText = msg;
  next.logs.push({ id: `log_bigjoe_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone });
  syncDynamicClass(next);
  return { state: next, msg, tone };
}

export function socializePrisonInmate(
  prev: SimState,
  inmateId: PrisonInmate['id'],
  mode: 'talk' | 'befriend' | 'gift'
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  if ((p.hospitalMonthsLeft ?? 0) > 0 || (p.solitaryMonthsLeft ?? 0) > 0) {
    return { state: prev, msg: 'Cannot socialize while in Hospital or Solitary — Serve Time first!', tone: 'bad' };
  }
  const inmate = p.inmates?.find((i) => i.id === inmateId);
  if (!inmate) return { state: prev, msg: 'Inmate not found.', tone: 'normal' };

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  if (mode === 'gift') {
    if ((p.commissaryMoney ?? 0) < 50) {
      return { state: prev, msg: 'Need R50 commissary money to buy snacks/airtime for a gift.', tone: 'bad' };
    }
    p.commissaryMoney = (p.commissaryMoney ?? 0) - 50;
    inmate.relation = Math.min(100, inmate.relation + 22);
  } else if (mode === 'befriend') {
    const success = inmateId === 'big_joe' ? Math.random() < 0.55 : Math.random() < 0.8;
    if (success) {
      inmate.relation = Math.min(100, inmate.relation + 18);
    } else {
      inmate.relation = Math.max(0, inmate.relation - 8);
      msg = `😠 ${inmate.name} brushed you off: "Don't waste my time!"`;
      p.lastEventText = msg;
      return { state: next, msg, tone: 'bad' };
    }
  } else {
    inmate.relation = Math.min(100, inmate.relation + 10);
  }

  next.stats.happiness = clampStat(next.stats.happiness + 6);
  if (inmate.id === 'prison_boss' && inmate.relation >= 68) {
    inmate.status = 'Protector';
    p.hasProtection = true;
    inmate.quote = '"You’re under my wing now. No one touches you — just do jobs for me when I call."';
    if (!p.pendingBossJob) {
      p.pendingBossJob = {
        id: 'boss_intro_job',
        title: 'Hold Contraband Package',
        description: 'Prison Boss protected you: "No one touches you, laaitie — hide this package for me until tomorrow!"',
      };
    }
    msg = `🛡️ Befriended ${inmate.name}! He protects you ("No one touches you"), but you must do jobs for him!`;
    tone = 'milestone';
  } else if (inmate.relation >= 65) {
    inmate.status = 'Friend';
    p.respect = Math.min(100, p.respect + 6);
    msg = `🤝 ${inmate.name} (${inmate.crime} · ${inmate.personality}) is now your Friend! (+6 Respect, +6 Happiness)`;
  } else {
    msg = `🗣️ Talked with ${inmate.name}: ${inmate.quote} (Bond ${inmate.relation}%)`;
  }

  p.lastEventText = msg;
  next.logs.push({ id: `log_soc_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone });
  return { state: next, msg, tone };
}

export function choosePrisonGang(
  prev: SimState,
  choice: PrisonGangId | 'Stay Solo'
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (choice === 'Stay Solo') {
    p.prisonGang = null;
    p.staySolo = true;
    p.hasProtection = false;
    const msg = '🚶 Chose to Stay Solo. No gang orders, but higher ambush danger in the block!';
    p.lastEventText = msg;
    next.logs.push({ id: `log_gang_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'normal' });
    return { state: next, msg, tone: 'normal' };
  }

  p.prisonGang = choice;
  p.staySolo = false;
  p.hasProtection = true;
  p.respect = Math.min(100, p.respect + 16);
  p.fear = Math.min(100, p.fear + 14);
  p.conduct = Math.max(0, p.conduct - 10);
  const rival = choice === 'Numbers Gang' ? 'Americans' : 'Numbers Gang';
  const msg = `😈 Joined "${choice}"! You got Gang Protection — but you MUST fight ${rival} when they say so! (+16 Respect, +14 Fear)`;
  p.lastEventText = msg;
  next.logs.push({ id: `log_gang_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone: 'milestone' });
  return { state: next, msg, tone: 'milestone' };
}

export function resolvePrisonBossJob(
  prev: SimState,
  accept: boolean
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison || !prev.prison.pendingBossJob) {
    return { state: prev, msg: 'No active Prison Boss job.', tone: 'normal' };
  }
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const job = p.pendingBossJob!;
  p.pendingBossJob = null;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const boss = p.inmates?.find((i) => i.id === 'prison_boss');

  if (accept) {
    p.respect = Math.min(100, p.respect + 14);
    p.commissaryMoney = (p.commissaryMoney ?? 0) + 150;
    p.conduct = Math.max(0, p.conduct - 8);
    p.hasProtection = true;
    const msg = `🤝 Completed Prison Boss job ("${job.title}")! Boss protection locked +R150 commissary (+14 Respect).`;
    p.lastEventText = msg;
    next.logs.push({ id: `log_bossj_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
    return { state: next, msg, tone: 'milestone' };
  }

  p.hasProtection = false;
  if (boss) {
    boss.status = 'Enemy';
    boss.relation = Math.max(0, boss.relation - 40);
  }
  next.stats.health = clampStat(Math.max(5, next.stats.health - 18));
  const msg = `🚨 Refused Prison Boss's job ("${job.title}")! Protection REVOKED and his boys jumped you (-18 Health)!`;
  p.lastEventText = msg;
  next.logs.push({ id: `log_bossj_no_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'bad' });
  return { state: next, msg, tone: 'bad' };
}

export function resolvePrisonGangOrder(
  prev: SimState,
  fightNow: boolean
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison || !prev.prison.pendingGangOrder) {
    return { state: prev, msg: 'No pending gang order.', tone: 'normal' };
  }
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const order = p.pendingGangOrder!;
  p.pendingGangOrder = null;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (fightNow) {
    const winOdds = Math.min(0.88, 0.45 + ((p.strength ?? 45) - 40) * 0.007);
    if (Math.random() < winOdds) {
      p.respect = Math.min(100, p.respect + 18);
      p.fear = Math.min(100, p.fear + 16);
      p.conduct = Math.max(0, p.conduct - 12);
      next.stats.health = clampStat(Math.max(5, next.stats.health - 8));
      const msg = `⚔️ Fought the ${order.rivalGang} for ${p.prisonGang}! Knocked out their fighter (+18 Respect, +16 Fear, -8 Health).`;
      p.lastEventText = msg;
      next.logs.push({ id: `log_gangwar_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
      return { state: next, msg, tone: 'milestone' };
    } else {
      next.stats.health = clampStat(Math.max(5, next.stats.health - 24));
      p.conduct = Math.max(0, p.conduct - 12);
      const msg = `🩸 Stepped up against ${order.rivalGang} and took heavy hits (-24 Health), but ${p.prisonGang} respects your loyalty (+10 Respect).`;
      p.respect = Math.min(100, p.respect + 10);
      p.lastEventText = msg;
      next.logs.push({ id: `log_gangwar_l_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'bad' });
      return { state: next, msg, tone: 'bad' };
    }
  }

  p.prisonGang = null;
  p.hasProtection = false;
  next.stats.health = clampStat(Math.max(5, next.stats.health - 20));
  const msg = `🚨 You refused to fight ${order.rivalGang}! Your gang kicked you out & beat you (-20 Health)!`;
  p.lastEventText = msg;
  next.logs.push({ id: `log_gang_kick_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'bad' });
  return { state: next, msg, tone: 'bad' };
}

export function doPrisonConductAction(
  prev: SimState,
  action: 'behave' | 'workout' | 'rehab' | 'course' | 'visit'
): { state: SimState; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, msg: 'Not in prison.' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  let msg = '';

  if (action === 'behave') {
    p.conduct = Math.min(100, p.conduct + 15);
    msg = `🤝 Kept your head down cleanly (+15 Behaviour -> ${p.conduct}%).`;
  } else if (action === 'workout') {
    next.stats.health = clampStat(next.stats.health + 10);
    p.strength = clampStat((p.strength ?? 45) + 10);
    msg = '💪 Push-ups in the yard (Health +10, Strength +10)!';
  } else if (action === 'rehab') {
    p.completedRehab = true;
    next.drugAddiction = clampStat((next.drugAddiction ?? 0) - 35);
    next.smokingAddiction = clampStat((next.smokingAddiction ?? 0) - 25);
    next.alcoholAddiction = clampStat((next.alcoholAddiction ?? 0) - 35);
    next.gamblingAddiction = clampStat((next.gamblingAddiction ?? 0) - 30);
    next.stats.happiness = clampStat(next.stats.happiness + 6);
    msg = '🕊️ Completed prison rehab program! Addictions dropped sharply!';
  } else if (action === 'course') {
    p.studyCredits = (p.studyCredits ?? 0) + 1;
    p.didPrisonCourse = true;
    next.stats.smarts = clampStat(next.stats.smarts + 10);
    if ((p.studyCredits ?? 0) >= 4) {
      p.prisonEducation = 'Prison Degree';
      const qSet = new Set(next.completedQualifications ?? []);
      qSet.add('prison_degree');
      next.completedQualifications = Array.from(qSet);
      next.matricTier = 'BACHELOR';
      msg = '🎓 Studied in prison library (+10 Smarts) — Earned your PRISON DEGREE!';
    } else if ((p.studyCredits ?? 0) >= 2 && p.prisonEducation !== 'Prison GED') {
      p.prisonEducation = 'Prison GED';
      msg = '📜 Studied in prison library (+10 Smarts) — Earned your PRISON GED! (2 more for Degree)';
    } else {
      msg = `📚 Studied in prison library (+10 Smarts · Progress ${p.studyCredits}/4 toward Degree)!`;
    }
  } else {
    next.stats.happiness = clampStat(next.stats.happiness + 12);
    msg = '📞 Mama & family visited with warm home-cooked food (+12 Happiness) ❤️';
  }

  p.lastEventText = msg;
  return { state: next, msg };
}

export function applyForPrisonParole(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const oddsFromPrompt = p.pendingParoleHearing?.odds;
  p.pendingParoleHearing = null;
  const baseChance = oddsFromPrompt
    ? oddsFromPrompt / 100
    : Math.min(0.9, (p.conduct >= 65 ? 0.65 : p.conduct >= 45 ? 0.35 : 0.15) + (next.hasPoliceFriend ? 0.15 : 0));

  if (Math.random() < baseChance) {
    const leftoverCommissary = p.commissaryMoney ?? 0;
    const fac = p.facilityName ?? 'Kgosi Mampuru';
    next.prison = null;
    next.hasCriminalRecord = true;
    next.exConWatch = true;
    next.isFugitive = false;
    next.fugitiveDanger = 0;
    next.money += leftoverCommissary;
    next.stats.happiness = clampStat(next.stats.happiness + 20);
    const msg = `⚖️ Parole GRANTED! You walked out of ${fac} early (+${formatRand(leftoverCommissary)} commissary cash)!`;
    next.logs.push({
      id: `log_parole_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${msg}`,
      tone: 'milestone',
    });
    return { state: next, ok: true, msg };
  }

  next.stats.happiness = clampStat(next.stats.happiness - 6);
  const msg = '⚖️ Parole Hearing DENIED! Board told you to improve your Good Behaviour and wait until next year.';
  p.lastEventText = msg;
  next.logs.push({
    id: `log_parole_fail_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone: 'bad',
  });
  return { state: next, ok: false, msg };
}

// ==========================================
// COURSES & QUALIFICATIONS
// ==========================================

export function enrollInCourse(prev: SimState, course: CourseDef): { state: SimState; ok: boolean; msg: string } {
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Use Prison Study inside jail.' };
  if (prev.activeCourse) return { state: prev, ok: false, msg: `Finish "${prev.activeCourse.name}" first!` };
  const sched = checkScheduleCompatibility(prev.job?.hoursPerWeek ?? 0, 'part_time_evening');
  if (!sched.allowed) return { state: prev, ok: false, msg: sched.reason ?? '168h time budget exceeded.' };
  if ((prev.completedCourses ?? []).includes(course.id)) {
    return { state: prev, ok: false, msg: `You already completed ${course.name}.` };
  }
  if (prev.age < course.minAge) return { state: prev, ok: false, msg: `Unlocks at Age ${course.minAge}+.` };
  if (prev.stats.smarts < course.minSmarts) return { state: prev, ok: false, msg: `Need ${course.minSmarts}% Smarts.` };
  const tierRank: Record<MatricTier, number> = { NONE: 0, FAILED: 1, DIPLOMA: 2, BACHELOR: 3 };
  const reqRank = course.requiresMatric === 'BACHELOR' ? 3 : course.requiresMatric === 'DIPLOMA' ? 2 : 0;
  if (tierRank[prev.matricTier] < reqRank) {
    return { state: prev, ok: false, msg: `Requires Matric ${course.requiresMatric} Pass.` };
  }
  if (prev.money < course.cost) return { state: prev, ok: false, msg: `Need ${formatRand(course.cost)} tuition.` };

  const next: SimState = structuredClone(prev);
  next.money -= course.cost;
  next.activeCourse = {
    courseId: course.id,
    name: course.name,
    monthsCompleted: 0,
    durationMonths: course.durationMonths,
  };
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_enr_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🎓 Enrolled in "${course.name}" at ${course.institution} for ${formatRand(course.cost)} (${course.durationMonths} months).`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Enrolled in ${course.name}! Tap Study Course or +6 MONTHS.` };
}

export function studyActiveCourse(prev: SimState): { state: SimState; ok: boolean; completed: boolean; msg: string } {
  if (!prev.activeCourse) return { state: prev, ok: false, completed: false, msg: 'Enroll in a course first.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, completed: false, msg: 'Not while in prison.' };

  const next: SimState = structuredClone(prev);
  const active = next.activeCourse!;
  const course = getCourseById(active.courseId);
  const agePrefix = formatAgeLabel(next.age, next.months);

  active.monthsCompleted = Math.min(active.durationMonths, active.monthsCompleted + 2);
  next.stats.smarts = clampStat(next.stats.smarts + 3);

  if (active.monthsCompleted >= active.durationMonths) {
    const doneList = new Set(next.completedCourses ?? []);
    doneList.add(active.courseId);
    next.completedCourses = Array.from(doneList);
    const boost = course?.smartsBoost ?? 8;
    next.stats.smarts = clampStat(next.stats.smarts + boost);
    next.stats.happiness = clampStat(next.stats.happiness + 10);
    next.reputation = clampStat((next.reputation ?? 50) + 6);
    next.activeCourse = null;
    const msg = `GRADUATED! Completed "${active.name}" (+${boost + 3} Smarts, +10 Happiness) — New jobs unlocked!`;
    next.logs.push({
      id: `log_course_done_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: You did Complete Course - ${msg} 🎓`,
      tone: 'milestone',
    });
    syncDynamicClass(next);
    const updated = incrementActionCounter(next, { booksStudiedCount: 1, examsPassedCount: 1 });
    return { state: updated, ok: true, completed: true, msg };
  }

  const msg = `Studied "${active.name}" (${active.monthsCompleted}/${active.durationMonths} progress, +3 Smarts)!`;
  next.logs.push({
    id: `log_course_study_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: You did Study Course - ${msg} 📖`,
    tone: 'good',
  });
  const updated = incrementActionCounter(next, { booksStudiedCount: 1 });
  return { state: updated, ok: true, completed: false, msg };
}

export function computeStatEffects(prev: SimState, next: SimState): EffectBadge[] {
  const effects: EffectBadge[] = [];
  const moneyDiff = next.money - prev.money;
  if (moneyDiff !== 0) {
    effects.push({
      label: moneyDiff > 0 ? `Money +${formatRand(moneyDiff)}` : `Money -${formatRand(Math.abs(moneyDiff))}`,
      positive: moneyDiff > 0,
    });
  }
  const healthDiff = next.stats.health - prev.stats.health;
  if (healthDiff !== 0) {
    effects.push({ label: `Health ${healthDiff > 0 ? `+${healthDiff}` : healthDiff}`, positive: healthDiff > 0 });
  }
  const happyDiff = next.stats.happiness - prev.stats.happiness;
  if (happyDiff !== 0) {
    effects.push({ label: `Happiness ${happyDiff > 0 ? `+${happyDiff}` : happyDiff}`, positive: happyDiff > 0 });
  }
  const smartsDiff = next.stats.smarts - prev.stats.smarts;
  if (smartsDiff !== 0) {
    effects.push({ label: `Smarts ${smartsDiff > 0 ? `+${smartsDiff}` : smartsDiff}`, positive: smartsDiff > 0 });
  }
  const looksDiff = next.stats.looks - prev.stats.looks;
  if (looksDiff !== 0) {
    effects.push({ label: `Looks ${looksDiff > 0 ? `+${looksDiff}` : looksDiff}`, positive: looksDiff > 0 });
  }
  const streetDiff = (next.streetCred ?? 10) - (prev.streetCred ?? 10);
  if (streetDiff !== 0) {
    effects.push({ label: `Street Cred ${streetDiff > 0 ? `+${streetDiff}` : streetDiff}`, positive: streetDiff > 0 });
  }
  const repDiff = (next.reputation ?? 50) - (prev.reputation ?? 50);
  if (repDiff !== 0) {
    effects.push({ label: `Reputation ${repDiff > 0 ? `+${repDiff}` : repDiff}`, positive: repDiff > 0 });
  }
  const prevFame = Math.max(prev.actorFame ?? 0, prev.musicFame ?? 0);
  const nextFame = Math.max(next.actorFame ?? 0, next.musicFame ?? 0);
  const fameDiff = nextFame - prevFame;
  if (fameDiff !== 0) {
    effects.push({ label: `Fame ${fameDiff > 0 ? `+${fameDiff}` : fameDiff}`, positive: fameDiff > 0 });
  }
  const fbDiff = (next.footballSkill ?? 0) - (prev.footballSkill ?? 0);
  if (fbDiff !== 0) {
    effects.push({ label: `Football Skill ${fbDiff > 0 ? `+${fbDiff}` : fbDiff}`, positive: fbDiff > 0 });
  }
  const drugAddDiff = (next.drugAddiction ?? 0) - (prev.drugAddiction ?? 0);
  if (drugAddDiff !== 0) {
    effects.push({
      label: `Addiction ${drugAddDiff > 0 ? `+${drugAddDiff}%` : `${drugAddDiff}%`}`,
      positive: drugAddDiff < 0,
    });
  }
  const gambleAddDiff = (next.gamblingAddiction ?? 0) - (prev.gamblingAddiction ?? 0);
  if (gambleAddDiff !== 0) {
    effects.push({
      label: `Gambling Addiction ${gambleAddDiff > 0 ? `+${gambleAddDiff}%` : `${gambleAddDiff}%`}`,
      positive: gambleAddDiff < 0,
    });
  }
  return effects;
}

// ==========================================
// PLAYER ROBBERIES & FICTIONAL SPEED RACING
// ==========================================

export function performPlayerRobbery(
  prev: SimState,
  robbery: PlayerRobberyDef
): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < robbery.minAge) return { state: prev, ok: false, msg: `Unlocks at Age ${robbery.minAge}+.` };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'You are in prison!' };

  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const success = Math.random() < robbery.successRate;

  if (success) {
    const loot = randInt(robbery.cashMin, robbery.cashMax);
    next.money += loot;
    next.streetCred = clampStat((next.streetCred ?? 10) + robbery.streetGain);
    next.violenceLevel = clampStat((next.violenceLevel ?? 0) + 10);
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    next.logs.push({
      id: `log_rob_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${robbery.emoji} ${robbery.title} succeeded! Escaped with ${formatRand(loot)} (+${robbery.streetGain} Street Cred).`,
      tone: 'bad',
    });
    let finalState = incrementActionCounter(next, { crimesCommittedCount: 1 });
    finalState = recordForbiddenRuleBreak(finalState, 'steal', robbery.title).state;
    const copsCame = maybeTriggerCopEncounter(finalState, robbery.title, robbery.copChance);
    syncDynamicClass(finalState);
    return {
      state: finalState,
      ok: true,
      msg: copsCame ? `Grabbed ${formatRand(loot)} — 🚨 SAPS RIGHT BEHIND YOU!` : `Grabbed ${formatRand(loot)}!`,
    };
  }

  // Failed -> Starts turn-based fight or mob injury + SAPS chance
  next.violenceLevel = clampStat((next.violenceLevel ?? 0) + 10);
  next.activeFight = {
    id: `fight_rob_${Date.now()}`,
    reason: `Caught trying to ${robbery.title.toLowerCase()}!`,
    opponent: {
      name: robbery.failOpponent.name,
      role: robbery.failOpponent.role,
      emoji: '😡',
      maxHealth: robbery.failOpponent.hp,
      health: robbery.failOpponent.hp,
      minDmg: robbery.failOpponent.minDmg,
      maxDmg: robbery.failOpponent.maxDmg,
      cashDrop: robbery.failOpponent.cashDrop,
      streetGain: 10,
      isFatalCapable: next.age >= 15,
    },
    playerHealth: Math.max(40, next.stats.health),
    playerMaxHealth: 100,
    round: 1,
    logs: [`🚨 Victims fought back against your ${robbery.title}!`],
    finished: false,
    weaponUsed: false,
    gunFired: false,
    gangBackupUsed: false,
  };
  next.logs.push({
    id: `log_robfail_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🚨 ${robbery.title} went sideways — ${robbery.failOpponent.name} swung right back!`,
    tone: 'bad',
  });
  return { state: next, ok: false, msg: 'Robbery failed — Fight for survival!' };
}

export function runSpeedRace(prev: SimState, race: SpeedRaceDef): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < race.minAge) return { state: prev, ok: false, msg: `Unlocks at Age ${race.minAge}+.` };
  if (prev.money < race.entryCost) return { state: prev, ok: false, msg: `Need ${formatRand(race.entryCost)} entry/fuel.` };
  if ((prev.ownedCars?.length ?? 0) === 0 && (prev.ownedAssets?.car ?? 0) === 0 && race.isIllegalStreet) {
    return { state: prev, ok: false, msg: 'Buy a car in Assets first for underground racing!' };
  }

  const next: SimState = structuredClone(prev);
  next.money -= race.entryCost;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (Math.random() * 100 < race.crashRisk) {
    const dmg = randInt(22, 42);
    next.stats.health = clampStat(next.stats.health - dmg);
    next.stats.happiness = clampStat(next.stats.happiness - 15);
    if (next.stats.health <= 0) {
      next.alive = false;
      next.stats.health = 0;
      next.deathCause = `High-speed crash during ${race.title}`;
    }
    next.logs.push({
      id: `log_crash_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 💥 Crashed out during ${race.title}! -${dmg} Health.`,
      tone: 'bad',
    });
    if (next.alive && race.copChance > 0) maybeTriggerCopEncounter(next, race.title, race.copChance);
    syncDynamicClass(next);
    return { state: next, ok: false, msg: `💥 Crashed during ${race.title}! (-${dmg} Health)` };
  }

  const won = Math.random() < 0.58;
  if (won) {
    const prize = randInt(race.prizeMin, race.prizeMax);
    next.money += prize;
    next.stats.happiness = clampStat(next.stats.happiness + 18);
    next.stats.looks = clampStat(next.stats.looks + 2);
    next.streetCred = clampStat((next.streetCred ?? 10) + (race.isIllegalStreet ? 8 : 3));
    next.logs.push({
      id: `log_race_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${race.emoji} WON 1st Place at ${race.title}! Collected ${formatRand(prize)} prize!`,
      tone: 'milestone',
    });
    if (race.copChance > 0) maybeTriggerCopEncounter(next, `Illegal street race (${race.title})`, race.copChance);
    syncDynamicClass(next);
    return { state: next, ok: true, msg: `🏆 WON ${race.title}! +${formatRand(prize)}` };
  }

  next.stats.happiness = clampStat(next.stats.happiness + 4);
  next.logs.push({
    id: `log_race2_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${race.emoji} Finished P4 in ${race.title} — burning tyres & pure adrenaline!`,
    tone: 'normal',
  });
  if (race.copChance > 0) maybeTriggerCopEncounter(next, `Street race (${race.title})`, race.copChance);
  syncDynamicClass(next);
  return { state: next, ok: false, msg: `Finished 4th in ${race.title}.` };
}

// ==========================================
// CINEMA, HOTELS, CASINO & FOOTBALL
// ==========================================

export function goToCinema(
  prev: SimState,
  movie: CinemaMovieDef,
  mode: 'ticket' | 'sneak'
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (mode === 'ticket') {
    if (next.money < movie.price) return { state: prev, ok: false, msg: `Need ${formatRand(movie.price)} for cinema ticket.` };
    next.money -= movie.price;
    next.stats.happiness = clampStat(next.stats.happiness + movie.happinessBoost);
    if (next.partner) {
      const contacts = ensureContacts(next);
      const p = contacts.find((c) => ['girlfriend', 'boyfriend', 'partner'].includes(c.relation.toLowerCase()));
      if (p) {
        p.status = clampStat(p.status + 12);
        next.contacts = contacts;
      }
    }
    const roll = Math.random();
    if (roll < 0.35 && !hasPendingChoice(next)) {
      next.logs.push({
        id: `log_cin_ev_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: ${movie.emoji} Watching "${movie.title}" — loud guy two rows back keeps talking on speakerphone!`,
        tone: 'normal',
        pendingChoice: {
          eventKey: 'cinema_noisy_talker',
          title: 'Cinema Talker Drama!',
          emoji: '🍿',
          storyText: `Someone right behind you keeps shouting spoilers during "${movie.title}"!`,
          choices: [
            { id: 'tell_quiet', label: 'Say "Shhh!" loudly 🤫' },
            { id: 'move_seats', label: 'Move to front VIP seats 🍿' },
            { id: 'fight_talker', label: 'Confront & throw hands! 👊' },
          ],
        },
      });
      syncDynamicClass(next);
      return { state: next, ok: true, msg: `Bought ticket (-R100, +25 Happy) — Cinema drama popped up!` };
    }
    if (roll < 0.6 && !next.partner && next.age >= 15) {
      const crushes = ['Thandi', 'Karabo', 'Amahle', 'Keegan', 'Naledi', 'Liam'];
      const newCrush = pick(crushes);
      next.partner = `${newCrush} Mokoena`;
      next.partnersCount = (next.partnersCount ?? 0) + 1;
      const contacts = ensureContacts(next);
      const partnerId = contacts.some((c) => c.id === 'c_partner')
        ? `c_partner_${Date.now()}`
        : 'c_partner';
      contacts.unshift(createDiversePerson({
        id: partnerId,
        relation: 'Partner',
        group: 'Partner',
        status: 78,
        gender: Math.random() > 0.5 ? 'Female' : 'Male',
        race: 'Black',
        ageOffset: 0,
        personality: 'Kind',
        forcedName: next.partner,
      }));
      next.contacts = contacts;
      next.logs.push({
        id: `log_cin_love_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: ${movie.emoji} Watched "${movie.title}"! Met cute ${next.partner} sharing popcorn — started dating! ❤️`,
        tone: 'milestone',
      });
      syncDynamicClass(next);
      return { state: next, ok: true, msg: `🎬 Watched "${movie.title}" & started dating ${next.partner}!` };
    }
    next.logs.push({
      id: `log_cin_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${movie.emoji} Watched "${movie.title}" at Ster-Kinekor (-R100, +25 Happiness${next.partner ? ', +Love ❤️' : ''})`,
      tone: 'good',
    });
    syncDynamicClass(next);
    return { state: next, ok: true, msg: `Watched "${movie.title}" (+25 Happiness)!` };
  }

  // Sneak in without ticket (30% caught!)
  if (Math.random() < 0.3) {
    next.stats.happiness = clampStat(next.stats.happiness - 10);
    next.logs.push({
      id: `log_cin_snk_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 🚨 Caught sneaking into "${movie.title}" without a ticket! Ushers kicked you out (-10 Happiness).`,
      tone: 'bad',
    });
    return { state: next, ok: false, msg: '🚨 Caught sneaking in! Kicked out (-10 Happiness).' };
  }
  next.stats.happiness = clampStat(next.stats.happiness + 18);
  next.logs.push({
    id: `log_cin_free_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🤫 Snuck cleanly into "${movie.title}" for free! (+18 Happiness)`,
    tone: 'good',
  });
  return { state: next, ok: true, msg: `Snuck in free for "${movie.title}" (+18 Happiness)!` };
}

export function stayAtHotel(prev: SimState, hotel: HotelOptionDef): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 16) return { state: prev, ok: false, msg: 'Hotels unlock at Age 16+.' };
  if (prev.money < hotel.price) return { state: prev, ok: false, msg: `Need ${formatRand(hotel.price)}.` };

  const next: SimState = structuredClone(prev);
  next.money -= hotel.price;
  next.stats.happiness = clampStat(next.stats.happiness + hotel.happinessBoost);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (next.partner) {
    const contacts = ensureContacts(next);
    const p = contacts.find((c) => ['girlfriend', 'boyfriend', 'partner'].includes(c.relation.toLowerCase()));
    if (p) {
      p.status = clampStat(p.status + hotel.loveBoost);
      next.contacts = contacts;
    }
  }

  let extra = '';
  if (hotel.id === 'cheap_lodge' && Math.random() < 0.3) {
    next.stats.health = clampStat(next.stats.health - 5);
    extra = ' 🪳 Eish! Cockroaches crawled across the floor (-5 Health)!';
  } else if (hotel.id === 'mid_hotel' && Math.random() < 0.2) {
    next.stats.happiness = clampStat(next.stats.happiness - 10);
    extra = ' 😱 Your Ex bumped straight into you at the breakfast buffet — awkward drama!';
  } else if (hotel.id === 'five_star') {
    next.stats.health = clampStat(next.stats.health + 4);
    next.stats.looks = clampStat(next.stats.looks + 3);
    extra = ' 🥂 Infinity pool, spa steam & champagne buffet!';
  }

  next.logs.push({
    id: `log_hotel_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${hotel.emoji} Checked into ${hotel.name} (-${formatRand(hotel.price)}, +${hotel.happinessBoost} Happy${next.partner ? `, +${hotel.loveBoost} Love` : ''}).${extra}`,
    tone: extra.includes('Cockroaches') || extra.includes('Ex bumped') ? 'normal' : 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Checked into ${hotel.name}!${extra}` };
}

export function resolveCasinoResult(
  prev: SimState,
  gameName: string,
  bet: number,
  payout: number,
  summary: string
): { state: SimState; msg: string } {
  if ((prev.rehabMonthsRemaining ?? 0) > 0) {
    return {
      state: prev,
      msg: `🏥 You are in rehab (${prev.rehabMonthsRemaining} month(s) left). Gambling is blocked while recovering.`,
    };
  }
  let next: SimState = structuredClone(prev);
  const net = payout - bet;
  next.money = Math.max(0, next.money + net);
  next.gamblingPlaysCount = (next.gamblingPlaysCount ?? 0) + 1;
  next.usedSubstanceThisTurn = true;
  const agePrefix = formatAgeLabel(next.age, next.months);

  const proneness = next.addictionProneness ?? 50;
  const relapsed = (next.completedRehabCount ?? 0) > 0;
  const gambGain = computeAddictionGain(proneness, 'gambling', { relapsedAfterRehab: relapsed });
  next.gamblingAddiction = clampStat((next.gamblingAddiction ?? 0) + gambGain);
  let addictionNote = ` · ${formatAddictionGainNote('Gambling', gambGain, proneness, relapsed)}`;
  if (next.gamblingPlaysCount % 5 === 0) {
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    addictionNote += ` ⚠️ (-6 Happiness)`;
  }

  if (net > 0) {
    next.stats.happiness = clampStat(next.stats.happiness + 10);
  } else if (net < 0) {
    next.stats.happiness = clampStat(next.stats.happiness - 4);
    next = recordFamilyFinancialEvent(next, 'gambling_loss', Math.abs(net), `${gameName}: ${summary}`);
  }

  next.logs.push({
    id: `log_cas_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🎰 ${gameName}: ${summary} (${net >= 0 ? `+${formatRand(net)}` : formatRand(net)} net)${addictionNote}`,
    tone: net > 0 ? 'good' : 'normal',
  });

  syncDynamicClass(next);
  return { state: next, msg: `${summary}${addictionNote}` };
}

export function rehabGambling(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (prev.money < 400) return { state: prev, ok: false, msg: 'Need R400 for gambling support clinic.' };
  const next: SimState = structuredClone(prev);
  next.money -= 400;
  next.gamblingAddiction = clampStat((next.gamblingAddiction ?? 0) - 35);
  next.stats.happiness = clampStat(next.stats.happiness + 8);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_g_rehab_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🏥 Gambling recovery counselling cleared cravings (-35% Addiction).`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: 'Gambling Addiction -35%!' };
}

export function watchFootballMatch(
  prev: SimState,
  venue: 'stadium' | 'shebeen'
): { state: SimState; ok: boolean; msg: string } {
  const cost = venue === 'stadium' ? 200 : 0;
  if (prev.money < cost) return { state: prev, ok: false, msg: 'Need R200 for FNB/Loftus Stadium ticket.' };

  const next: SimState = structuredClone(prev);
  next.money -= cost;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const fixture = pick(FOOTBALL_FIXTURES);
  const teamWon = Math.random() < 0.56;
  const hapBase = venue === 'stadium' ? 20 : 12;
  const hapOutcome = venue === 'stadium' ? (teamWon ? 20 : -20) : (teamWon ? 13 : -10);
  const totalHap = hapBase + hapOutcome;
  next.stats.happiness = clampStat(next.stats.happiness + totalHap);

  const fanFight = Math.random() < 0.4 && !hasPendingChoice(next);
  next.logs.push({
    id: `log_fb_w_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ⚽ Watched ${fixture.homeTeam} vs ${fixture.awayTeam} (${venue === 'stadium' ? 'Stadium -R200' : 'Shebeen Free'}) — Your side ${
      teamWon ? 'WON 2-1!! 🎉' : 'LOST 0-1 😢'
    } (${totalHap >= 0 ? `+${totalHap}` : totalHap} Happiness)`,
    tone: teamWon ? 'good' : 'normal',
    pendingChoice: fanFight
      ? {
          eventKey: 'football_fan_fight',
          title: 'Stadium Fan Clash!',
          emoji: '⚽',
          storyText: 'Rival fans outside the gate are throwing insults and bottles after the whistle!',
          choices: [
            { id: 'join_brawl', label: 'Join the fight! 👊' },
            { id: 'film_tiktok', label: 'Film for TikTok (+Followers!) 📱' },
            { id: 'run_clear', label: 'Slip away safely 🏃' },
          ],
        }
      : undefined,
  });
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: `${teamWon ? 'Your team WON!' : 'Your team lost!'} (${totalHap >= 0 ? `+${totalHap}` : totalHap} Happy)`,
  };
}

export function playFootballMatch(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 6) return { state: prev, ok: false, msg: 'Football unlocks at Age 6+.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not while in prison.' };

  const next: SimState = structuredClone(prev);
  next.stats.smarts = clampStat(next.stats.smarts + 5);
  next.stats.health = clampStat(next.stats.health + 10);
  next.stats.happiness = clampStat(next.stats.happiness + 10);
  next.footballSkill = clampStat((next.footballSkill ?? 0) + 10);
  const agePrefix = formatAgeLabel(next.age, next.months);

  let scoutMsg = '';
  if (!next.scoutedForPro && next.age >= 14 && (next.footballSkill >= 45 || Math.random() < 0.25)) {
    next.scoutedForPro = true;
    scoutMsg = ' 🌟 PSL SCOUT SPOTTED YOUR FOOTWORK!! Pro Soccer Player unlocked at Age 18!';
  }

  next.logs.push({
    id: `log_fb_p_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ⚽ Played intense football training (+10 Health, +5 Smarts, Skill ${next.footballSkill}%).${scoutMsg}`,
    tone: scoutMsg ? 'milestone' : 'good',
  });
  const updated = incrementActionCounter(next, { soccerGoalsCount: 1, trainingCount: 1 });
  return {
    state: updated,
    ok: true,
    msg: scoutMsg ? '🌟 SCOUT SPOTTED YOU! Pro Soccer unlocked at 18!' : `⚽ Great session (+10 Health, +5 Smarts, Skill ${next.footballSkill}%)`,
  };
}

export function performSpecialCareerGig(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  const sector = prev.job?.sector;
  const isEnt = sector === 'Entertainment' || sector === 'Music';
  if (!prev.job || !isEnt) {
    return { state: prev, ok: false, msg: 'Take an Entertainment or Music job first!' };
  }
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const fameBoost = randInt(8, 18);

  if (sector === 'Entertainment') {
    next.actorFame = clampStat((next.actorFame ?? 0) + fameBoost);
    const fee = randInt(3500, 18000);
    next.money += fee;
    next.stats.happiness = clampStat(next.stats.happiness + 12);
    next.logs.push({
      id: `log_act_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: 🎬 Auditioned & filmed prime SA scene! Earned ${formatRand(fee)} (Actor Fame: ${next.actorFame}%)`,
      tone: 'milestone',
    });
    syncDynamicClass(next);
    return { state: next, ok: true, msg: `🎬 Audition landed ${formatRand(fee)}! (Fame ${next.actorFame}%)` };
  }

  const gigRes = bookAndPerformGig(next.musicCareer ?? createInitialMusicCareer(), {
    fame: next.musicFame ?? 15,
    negotiationSkill: next.stats.smarts,
  });
  next.musicCareer = gigRes.nextCareer;
  next.musicFame = clampStat((next.musicFame ?? 0) + gigRes.fameDelta);
  next.money += gigRes.netProfit;
  next.stats.happiness = clampStat(next.stats.happiness + 12);
  if (next.tiktok) {
    next.tiktok.followers += randInt(150, 900);
  }
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Music Royalties & Gigs', `${gigRes.tier.name} gig net`, gigRes.netProfit, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const gigSummary = `Performed ${gigRes.tier.name} (${gigRes.tier.crowdLabel}): Gross ${formatRand(gigRes.grossFee)} - Expenses ${formatRand(gigRes.expenses)} = Net ${gigRes.netProfit >= 0 ? '+' : ''}${formatRand(gigRes.netProfit)}`;
  next.logs.push({
    id: `log_mus_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🎤 ${gigSummary} (Music Fame: ${next.musicFame}%)`,
    tone: gigRes.netProfit >= 0 ? 'milestone' : 'normal',
  });
  syncDynamicClass(next);
  syncAchievements(next);
  const updated = incrementActionCounter(next, { songsMadeCount: 1, gigsPlayedCount: 1 });
  return { state: updated, ok: true, msg: `${gigSummary} (Fame ${next.musicFame}%)` };
}

// ==========================================
// LIVING SYSTEM + DYNAMIC CLASS ACTIONS
// ==========================================

export function selectLivingPlace(
  prev: SimState,
  placeId: LivingPlaceId,
  confirmDebt = false
): { state: SimState; ok: boolean; needsConfirmDebt?: boolean; msg: string } {
  if (prev.age < 18) {
    return { state: prev, ok: false, msg: 'Living choices unlock at Age 18+ after high school!' };
  }
  const place = getLivingPlace(placeId);
  const currentDyn = prev.dynamicClass ?? computeDynamicClassId({
    money: prev.money,
    livingPlaceId: prev.livingPlaceId,
    monthlySalary: prev.job?.monthlySalary ?? 0,
    ownedHousesCount: prev.ownedHouses?.length ?? 0,
  });

  if (place.richOnly && currentDyn !== 'RICH' && currentDyn !== 'MILLIONAIRE' && prev.money < 200000) {
    return { state: prev, ok: false, msg: '🏰 Mansion is Rich Only! Reach Rich class or R200,000+ first.' };
  }

  const moveCost = getMoveOutCost(place);
  if (place.isOwnPlace && prev.money < moveCost) {
    return {
      state: prev,
      ok: false,
      msg: `You need ${formatRand(moveCost)} to move out (Deposit ${formatRand(place.deposit)} + 1st Month Rent ${formatRand(place.monthlyRent)}).`,
    };
  }

  if (!place.isOwnPlace && place.monthlyRent > 0 && prev.money < place.monthlyRent && !confirmDebt) {
    return {
      state: prev,
      ok: false,
      needsConfirmDebt: true,
      msg: 'You cannot afford this! You will go into debt!',
    };
  }

  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const wasPayingParents = next.livingPlaceId === 'parents_paid';
  next.livingPlaceId = place.id;
  next.primaryResidenceHouseUid = null;
  next.hasActiveRentalLease = place.id !== 'parents_free' && place.id !== 'homeless';
  next.livingAtHome = place.id === 'parents_free' || place.id === 'parents_paid';
  next.needsLivingMoveChoice = false;
  next.evictionWarnings = 0;
  next.unemployedAgeUpsOutside = 0;
  next.jobLossEvictionPending = false;

  if (moveCost > 0) {
    next.money -= moveCost;
  }

  const wentIntoDebt = next.money < 0;
  if (wentIntoDebt) {
    next.stats.happiness = clampStat(next.stats.happiness - 12);
    next.evictionWarnings = 1;
    next.logs.push({
      id: `log_live_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${place.emoji} Moved into ${place.name} in DEBT (${formatRand(next.money)})! Landlord threatens eviction (Warning 1/3)!`,
      tone: 'bad',
    });
    syncDynamicClass(next);
    return {
      state: next,
      ok: true,
      msg: `Moved into ${place.name} in DEBT! Landlord threatens eviction!`,
    };
  }

  if (place.happinessDelta !== 0) next.stats.happiness = clampStat(next.stats.happiness + place.happinessDelta);
  if (place.healthDelta !== 0) next.stats.health = clampStat(next.stats.health + place.healthDelta);
  if (place.streetDelta !== 0) next.streetCred = clampStat((next.streetCred ?? 10) + place.streetDelta);
  if (place.reputationDelta !== 0) next.reputation = clampStat((next.reputation ?? 50) + place.reputationDelta);
  if (place.fameDelta > 0) {
    next.actorFame = clampStat((next.actorFame ?? 0) + place.fameDelta);
    next.musicFame = clampStat((next.musicFame ?? 0) + place.fameDelta);
    if (next.tiktok) next.tiktok.followers += 1500;
  }

  const moveMsg = place.isOwnPlace
    ? `${place.emoji} Moved out into ${place.name} (Paid ${formatRand(place.deposit)} deposit + ${formatRand(place.monthlyRent)} first month rent = ${formatRand(moveCost)}).${wasPayingParents ? ' Stopped paying parents R500/mo!' : ''}`
    : `${place.emoji} Moved into ${place.name} (${place.monthlyRent === 0 ? 'R0/mo' : `${formatRand(place.monthlyRent)}/mo`}).`;

  next.logs.push({
    id: `log_live_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${moveMsg}`,
    tone: place.id === 'homeless' || place.id === 'backroom' ? 'normal' : 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: moveMsg };
}

export function hostSharedFlatParty(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (prev.livingPlaceId !== 'shared_flat') {
    return { state: prev, ok: false, msg: 'You need to be Sharing Flat with Friends to host flat parties!' };
  }
  if (prev.money < 300) {
    return { state: prev, ok: false, msg: 'Need R300 for drinks, snacks & speakers.' };
  }
  const next: SimState = structuredClone(prev);
  next.money -= 300;
  next.stats.happiness = clampStat(next.stats.happiness + 14);
  next.reputation = clampStat((next.reputation ?? 50) + 6);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const noiseDrama = Math.random() < 0.25;
  if (noiseDrama) {
    next.stats.happiness = clampStat(next.stats.happiness - 4);
  }
  next.logs.push({
    id: `log_party_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🎉 Hosted an epic flat party with roommates (-R300, +14 Happiness)${
      noiseDrama ? ' — Neighbours banged on the wall at 2 AM!' : '!'
    }`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: '🎉 Hosted an epic flat party!' };
}

export function dismissBillReceipt(prev: SimState): SimState {
  if (!prev.lastBillReceipt && !prev.lastClassNotice) return prev;
  const next: SimState = structuredClone(prev);
  next.lastBillReceipt = null;
  next.lastClassNotice = null;
  return next;
}

// ==========================================
// 150+ LOCATION INTERACTIONS, PEOPLE HUB & JOB TRIALS
// ==========================================

export function resolveLocationInteractionChoice(
  prev: SimState,
  interaction: LocationInteractionDef,
  choiceId: string
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  const choice = interaction.choices.find((c) => c.id === choiceId) ?? interaction.choices[0];
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (choice.moneyDelta) {
    next.money = Math.max(0, next.money + choice.moneyDelta);
  }
  if (choice.healthDelta) next.stats.health = clampStat(next.stats.health + choice.healthDelta);
  if (choice.happinessDelta) next.stats.happiness = clampStat(next.stats.happiness + choice.happinessDelta);
  if (choice.smartsDelta) next.stats.smarts = clampStat(next.stats.smarts + choice.smartsDelta);
  if (choice.looksDelta) next.stats.looks = clampStat(next.stats.looks + choice.looksDelta);
  if (choice.karmaDelta) next.karma = clampStat((next.karma ?? 50) + choice.karmaDelta);
  if (choice.streetCredDelta) next.streetCred = clampStat((next.streetCred ?? 10) + choice.streetCredDelta);
  if (choice.reputationDelta) next.reputation = clampStat((next.reputation ?? 50) + choice.reputationDelta);

  let extraNote = '';
  if (choice.unlockScout && next.age >= 12) {
    next.scoutedForPro = true;
    next.footballSkill = clampStat((next.footballSkill ?? 0) + 12);
    extraNote += ' 🌟 Pro Soccer Scout unlocked!';
  }
  if (choice.giveCrushBonus) {
    const contacts = ensureContacts(next);
    const partnerContact = contacts.find((c) => c.group === 'Partner');
    if (partnerContact) {
      partnerContact.status = clampStat(partnerContact.status + 12);
      next.contacts = contacts;
    }
    next.stats.happiness = clampStat(next.stats.happiness + 6);
  }

  const seenSet = new Set(next.seenLocations ?? []);
  seenSet.add(interaction.id);
  next.seenLocations = Array.from(seenSet);

  const tone: LogItem['tone'] =
    choice.startFight || (choice.healthDelta ?? 0) < -5 || (choice.moneyDelta ?? 0) < -500
      ? 'bad'
      : choice.unlockScout || (choice.moneyDelta ?? 0) >= 800 || (choice.happinessDelta ?? 0) >= 14
      ? 'milestone'
      : (choice.karmaDelta ?? 0) < 0 && (choice.moneyDelta ?? 0) <= 0
      ? 'normal'
      : choice.tone ?? 'good';

  const locEmoji = LOCATION_META[interaction.zone].emoji;
  const resultMsg = `${choice.outcomeText}${extraNote}`;
  next.logs.push({
    id: `log_loc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${locEmoji} [${interaction.title}] ${resultMsg}`,
    tone,
  });

  if (choice.startFight && next.age >= 8) {
    const sf = choice.startFight;
    const npcEmoji = getPersonEmoji(interaction.npcRace, interaction.npcGender);
    next.activeFight = {
      id: `fight_loc_${Date.now()}`,
      reason: sf.reason || `Trouble at ${LOCATION_META[interaction.zone].label} with ${interaction.npcName}`,
      opponent: {
        name: sf.opponentName || interaction.npcName,
        role: sf.opponentRole || LOCATION_META[interaction.zone].label,
        emoji: npcEmoji,
        maxHealth: sf.hp || 85,
        health: sf.hp || 85,
        minDmg: sf.minDmg || 8,
        maxDmg: sf.maxDmg || 17,
        cashDrop: sf.cashDrop || randInt(120, 480),
        streetGain: 10,
        isFatalCapable: next.age >= 15,
      },
      playerHealth: Math.max(35, next.stats.health),
      playerMaxHealth: 100,
      round: 1,
      logs: [`${npcEmoji} ${sf.opponentName || interaction.npcName} squared up at ${LOCATION_META[interaction.zone].label}!`],
      finished: false,
      weaponUsed: false,
      gunFired: false,
      gangBackupUsed: false,
    };
  } else if (choice.copRisk && choice.copRisk > 0) {
    maybeTriggerCopEncounter(next, choice.copReason ?? `${interaction.title} (${LOCATION_META[interaction.zone].label})`, choice.copRisk);
  }

  if (next.stats.health <= 0) {
    next.alive = false;
    next.stats.health = 0;
    next.deathCause = `Injuries during ${interaction.title}`;
  }

  syncDynamicClass(next);
  return { state: next, ok: true, msg: resultMsg, tone };
}

export type PersonHubActionId = 'call' | 'advice' | 'borrow' | 'help_money' | 'hangout' | 'have_kid';

export function performPersonHubAction(
  prev: SimState,
  personId: string,
  action: PersonHubActionId
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const person = contacts.find((c) => c.id === personId);
  if (!person) return { state: prev, ok: false, msg: 'Person not found.', tone: 'bad' };

  const agePrefix = formatAgeLabel(next.age, next.months);
  const first = person.name.replace(/^(Mr\.|Mrs\.|Ms\.)\s+/i, '').split(' ')[0];
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  // Low relationship rejection
  if (person.status < 25 && (action === 'borrow' || action === 'advice' || action === 'hangout')) {
    person.status = clampStat(person.status - 4);
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    if (Math.random() < 0.35 && next.age >= 8 && person.group === 'Rivals') {
      next.activeFight = startStreetFight(next, { reason: `Beef with ${person.name}` }).activeFight;
      msg = `${person.name} ignored your words and threw a punch!`;
      tone = 'bad';
    } else {
      msg = `${first} left you on blue ticks (Relationship ${person.status}% is too low)! Improve status first.`;
      tone = 'bad';
    }
    next.contacts = contacts;
    next.logs.push({ id: `log_p_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone });
    return { state: next, ok: false, msg, tone };
  }

  switch (action) {
    case 'call': {
      person.status = clampStat(person.status + 8);
      person.mood = 'Happy';
      next.stats.happiness = clampStat(next.stats.happiness + 6);
      msg = `Called ${person.name} (${person.relation}) for a lekker catch-up! (+8% Relationship, +6 Happiness)`;
      break;
    }
    case 'advice': {
      person.status = clampStat(person.status + 5);
      next.stats.smarts = clampStat(next.stats.smarts + 5);
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      const tips =
        person.group === 'Parents'
          ? '"Never waste your salary on flex before paying rent, my child."'
          : person.group === 'Extended'
          ? '"Keep your head down, finish a course, and stack cash silently."'
          : '"Watch who claps when you win — stay sharp!"';
      msg = `Asked ${first} for advice: ${tips} (+5 Smarts, +5% Relationship)`;
      break;
    }
    case 'borrow': {
      if (person.status < 65) {
        person.status = clampStat(person.status - 3);
        msg = `${first} said eish, times are tight right now (Need 65%+ Relationship to borrow cash).`;
        tone = 'bad';
      } else {
        const amt =
          person.group === 'Parents'
            ? randInt(400, 1800)
            : person.group === 'Extended'
            ? randInt(250, 950)
            : randInt(150, 650);
        next.money += amt;
        person.status = clampStat(person.status - 4);
        next.stats.happiness = clampStat(next.stats.happiness + 5);
        msg = `${person.name} helped you out with ${formatRand(amt)} eWallet! 💸`;
        tone = 'milestone';
      }
      break;
    }
    case 'help_money': {
      const gift = 200;
      if (next.money < gift) {
        return { state: prev, ok: false, msg: `Need ${formatRand(gift)} to send cash help.`, tone: 'bad' };
      }
      next.money -= gift;
      person.status = clampStat(person.status + 16);
      person.mood = 'Grateful';
      next.karma = clampStat((next.karma ?? 50) + 10);
      next.reputation = clampStat((next.reputation ?? 50) + 4);
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      msg = `Sent ${formatRand(gift)} to ${person.name}! They were deeply grateful (+16% Relationship, +10 Karma). ❤️`;
      tone = 'milestone';
      break;
    }
    case 'hangout': {
      person.status = clampStat(person.status + 11);
      person.mood = 'Happy';
      next.stats.happiness = clampStat(next.stats.happiness + 10);
      if (person.group === 'Friends') {
        msg = `Chilled at a kota & shisanyama spot with ${person.name} (+11% Relationship, +10 Happiness)! 🍗`;
      } else if (person.group === 'Rivals') {
        msg = `Called a truce and grabbed cold drinks with ${person.name} (+11% Relationship)! 🤝`;
      } else {
        msg = `Spent quality family time with ${person.name} (+11% Relationship, +10 Happiness)! 🏡`;
      }
      break;
    }
    case 'have_kid': {
      if (next.age < 18) {
        return { state: prev, ok: false, msg: 'Trying for a baby unlocks at Age 18+.', tone: 'normal' };
      }
      if (person.group !== 'Partner' && person.status < 70) {
        return { state: prev, ok: false, msg: 'Get a Partner (or 70%+ status) first!', tone: 'normal' };
      }
      const kidGender: Gender = Math.random() > 0.5 ? 'Female' : 'Male';
      const kidRace: RaceBackground = next.playerRace ?? person.race ?? 'Black';
      const surname = next.name.trim().split(/\s+/).slice(1).join(' ') || pick(SA_NAME_POOLS[kidRace].surnames);
      const kidFirst = pick(kidGender === 'Female' ? SA_NAME_POOLS[kidRace].Female : SA_NAME_POOLS[kidRace].Male);
      const baby = createDiversePerson({
        id: `c_kid_${Date.now()}`,
        relation: kidGender === 'Female' ? 'Daughter' : 'Son',
        group: 'Kids',
        status: 96,
        health: 95,
        mood: 'Happy',
        gender: kidGender,
        race: kidRace,
        ageOffset: -next.age,
        personality: pick(['Kind', 'Funny', 'Smart', 'Normal']),
        forcedName: `${kidFirst} ${surname}`,
        seed: randInt(1, 20),
        parentName: person.name,
      });
      contacts.unshift(baby);
      next.kidsCount = (next.kidsCount ?? 0) + 1;
      person.status = clampStat(person.status + 12);
      next.stats.happiness = clampStat(next.stats.happiness + 24);
      next.reputation = clampStat((next.reputation ?? 50) + 6);
      msg = `👶 WELCOME BABY ${baby.name.toUpperCase()}!! You and ${first} welcomed a healthy ${
        kidGender === 'Female' ? 'baby girl' : 'baby boy'
      }! (+24 Happiness) 🎉`;
      tone = 'milestone';
      break;
    }
  }

  next.contacts = contacts;
  next.logs.push({
    id: `log_phub_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone,
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg, tone };
}

export function completeJobTrial(
  prev: SimState,
  session: JobTrialSession
): { state: SimState; hired: boolean; callbackPending: boolean; msg: string; tone: LogItem['tone'] } {
  const job = session.job;
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);

  // DANGEROUS / CRIMINAL TEST
  if (session.mode === 'DANGEROUS_TEST') {
    if (session.score >= 2) {
      const hiredRes = pickJob(next, job);
      const hiredState = hiredRes.state;
      hiredState.streetCred = clampStat((hiredState.streetCred ?? 10) + 12);
      hiredState.bossName = session.boss.name;
      hiredState.bossMood = 'Strict';
      hiredState.logs.push({
        id: `log_jt_d_${Date.now()}`,
        age: hiredState.age,
        months: hiredState.months,
        text: `${agePrefix}: ⚠️ Passed ${session.boss.name}'s underworld test (${session.score}/3)! Started as ${job.title} (+12 Street Cred).`,
        tone: 'milestone',
      });
      syncDynamicClass(hiredState);
      return {
        state: hiredState,
        hired: true,
        callbackPending: false,
        msg: `⚠️ Crew accepted you! Now working as ${job.title} (+12 Street Cred).`,
        tone: 'milestone',
      };
    }

    next.stats.health = clampStat(next.stats.health - 18);
    next.stats.happiness = clampStat(next.stats.happiness - 14);
    if (next.stats.health <= 0) {
      next.alive = false;
      next.stats.health = 0;
      next.deathCause = `Eliminated during ${job.title} underworld initiation`;
    }
    const lostCash = Math.min(next.money, 400);
    next.money -= lostCash;
    const msg = `Failed ${session.boss.name}'s street test (${session.score}/3)! Crew beat you up (-18 Health${lostCash > 0 ? `, -${formatRand(lostCash)}` : ''})!`;
    next.logs.push({ id: `log_jt_df_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ⚠️ ${msg}`, tone: 'bad' });
    maybeTriggerCopEncounter(next, `Underworld test for ${job.title}`, 45);
    syncDynamicClass(next);
    return { state: next, hired: false, callbackPending: false, msg, tone: 'bad' };
  }

  // SPECIAL / ENTERTAINMENT / SPORT / MUSIC TRIAL
  if (session.mode === 'AUDITION') {
    if (session.score >= 2 || session.likeScore >= 72) {
      const bg = evaluateExConBackgroundCheck(next, job);
      if (!bg.allowed) {
        next.stats.happiness = clampStat(next.stats.happiness - 10);
        next.logs.push({ id: `log_jt_bg_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${bg.msg} (${job.title})`, tone: 'bad' });
        syncDynamicClass(next);
        return { state: next, hired: false, callbackPending: false, msg: bg.msg, tone: 'bad' };
      }
      const hiredRes = pickJob(next, job, true);
      const hiredState = hiredRes.state;
      hiredState.stats.happiness = clampStat(hiredState.stats.happiness + 18);
      hiredState.reputation = clampStat((hiredState.reputation ?? 50) + 12);
      if (job.sector === 'Entertainment') hiredState.actorFame = clampStat((hiredState.actorFame ?? 0) + 15);
      if (job.sector === 'Music') hiredState.musicFame = clampStat((hiredState.musicFame ?? 0) + 15);
      if (job.sector === 'Sport') hiredState.footballSkill = clampStat((hiredState.footballSkill ?? 0) + 15);
      hiredState.bossName = session.boss.name;
      hiredState.bossMood = 'Happy';
      hiredState.pendingToastNews = buildPersonalNews(
        'fame',
        hiredState.name,
        `signing a big contract as ${job.title}`
      );
      syncDynamicClass(hiredState);
      return {
        state: hiredState,
        hired: true,
        callbackPending: false,
        msg: `🌟 NAILED THE TRIAL (${session.score}/3)! Signed contract as ${job.title} (+18 Happy, +12 Rep)!`,
        tone: 'milestone',
      };
    }

    next.stats.happiness = clampStat(next.stats.happiness - 12);
    next.reputation = clampStat((next.reputation ?? 50) - 4);
    const msg = `Missed the cut for ${job.title} (${session.score}/3). ${session.boss.name} said: "Keep grinding and come back sharper!" (-12 Happy)`;
    next.logs.push({ id: `log_jt_sf_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🎬 ${msg}`, tone: 'bad' });
    syncDynamicClass(next);
    return { state: next, hired: false, callbackPending: false, msg, tone: 'bad' };
  }

  // NORMAL JOB 3-QUESTION INTERVIEW
  if (session.score === 3 || (session.score >= 2 && session.likeScore >= 80)) {
    const bg = evaluateExConBackgroundCheck(next, job);
    if (!bg.allowed) {
      next.stats.happiness = clampStat(next.stats.happiness - 12);
      next.logs.push({ id: `log_jt_bg_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${bg.msg} (${job.title})`, tone: 'bad' });
      syncDynamicClass(next);
      return { state: next, hired: false, callbackPending: false, msg: bg.msg, tone: 'bad' };
    }
    const hiredRes = pickJob(next, job, true);
    const hiredState = hiredRes.state;
    hiredState.stats.happiness = clampStat(hiredState.stats.happiness + 20);
    hiredState.bossName = session.boss.name;
    hiredState.bossMood = 'Happy';
    syncDynamicClass(hiredState);
    return {
      state: hiredState,
      hired: true,
      callbackPending: false,
      msg: `🎉 YOU GOT THE JOB (${session.score}/3)! ${session.boss.name} hired you as ${job.title}! (+20 Happiness)`,
      tone: 'milestone',
    };
  }

  if (session.score === 2) {
    next.pendingJobCallback = { jobId: job.id, bossName: session.boss.name };
    next.stats.happiness = clampStat(next.stats.happiness + 4);
    const msg = `2/3 Interview Score — ${session.boss.name} said: "Solid answers! We'll call you back after +6 MONTHS (50% chance)!" 📞`;
    next.logs.push({ id: `log_jt_cb_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 💼 ${msg}`, tone: 'good' });
    return { state: next, hired: false, callbackPending: true, msg, tone: 'good' };
  }

  next.stats.happiness = clampStat(next.stats.happiness - 15);
  next.reputation = clampStat((next.reputation ?? 50) - 5);
  const reason =
    session.likeScore < 35
      ? `${session.boss.name} hated your attitude — "Don't waste my time!"`
      : `${session.boss.name} felt you lacked confidence for ${job.title}.`;
  const msg = `REJECTED (${session.score}/3)! ${reason} (-15 Happiness, -5 Reputation)`;
  next.logs.push({ id: `log_jt_rej_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ❌ ${msg}`, tone: 'bad' });
  return { state: next, hired: false, callbackPending: false, msg, tone: 'bad' };
}

export function takeJobLeave(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (!prev.job) return { state: prev, ok: false, msg: 'You need a job first.' };
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const leaveKey = `career:${next.job!.id}:take_leave`;
  const usedLeave = next.usedPeriodActions?.[leaveKey] ?? 0;
  next.usedPeriodActions = { ...(next.usedPeriodActions ?? {}), [leaveKey]: usedLeave + 1 };
  if (usedLeave >= 1) {
    const msg = `I already took annual leave this term — back at ${next.job!.workplace}.`;
    next.logs.push({ id: `log_leave_rep_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'normal' });
    return { state: next, ok: true, msg };
  }

  next.stats.health = clampStat(next.stats.health + 10);
  next.stats.happiness = clampStat(next.stats.happiness + 12);
  next.workPerformance = clampStat((next.workPerformance ?? 65) - 4);
  if (next.bossMood === 'Strict' || next.bossMood === 'Angry') {
    next.bossMood = 'Angry';
  }
  const msg = `I took paid annual leave from ${next.job!.workplace} and rested properly.`;
  next.logs.push({
    id: `log_leave_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🌴 ${msg}`,
    tone: 'good',
    effects: [
      { label: 'Health +10', positive: true },
      { label: 'Happiness +12', positive: true },
      { label: 'Perf -4%', positive: false },
    ],
  });
  return { state: next, ok: true, msg };
}

export function resolveRandomWorkEvent(
  prev: SimState,
  event: RandomWorkEventDef,
  choiceId: string
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.job) return { state: prev, msg: 'You have no job right now.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const ch = event.choices.find((c) => c.id === choiceId) ?? event.choices[0];

  if (ch.moneyDelta) next.money = Math.max(0, next.money + ch.moneyDelta);
  if (ch.happinessDelta) next.stats.happiness = clampStat(next.stats.happiness + ch.happinessDelta);
  if (ch.healthDelta) next.stats.health = clampStat(next.stats.health + ch.healthDelta);
  if (ch.performanceDelta) next.workPerformance = clampStat((next.workPerformance ?? 65) + ch.performanceDelta);
  if (ch.reputationDelta) next.reputation = clampStat((next.reputation ?? 50) + ch.reputationDelta);
  if (ch.bossMood) next.bossMood = ch.bossMood;

  const tone: LogItem['tone'] = ch.tone ?? 'good';

  next.logs.push({
    id: `log_wev_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${event.emoji} [${event.title}] ${ch.outcomeText}`,
    tone,
  });
  syncDynamicClass(next);
  return { state: next, msg: ch.outcomeText, tone };
}

// ==========================================
// NEWS NOTIFICATIONS, HOME & WATCH TV SYSTEM
// ==========================================

export function dismissPendingToastNews(prev: SimState): SimState {
  if (!prev.pendingToastNews) return prev;
  const next: SimState = structuredClone(prev);
  next.pendingToastNews = null;
  return next;
}

export function resolveNewsImpact(
  prev: SimState,
  article: NewsArticle
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.pendingToastNews = null;

  const used = new Set(next.usedNewsIds ?? []);
  used.add(article.id);
  next.usedNewsIds = Array.from(used);

  const effect = computeNewsPersonalEffect(article, {
    birthplace: next.birthplace,
    city: next.city,
    favTeam: next.favouriteTeam,
  });

  if (effect.happinessDelta !== 0) {
    next.stats.happiness = clampStat(next.stats.happiness + effect.happinessDelta);
  }
  const sign = effect.happinessDelta >= 0 ? '+' : '';
  const summary = `${article.headline}${effect.personalNote ? ` (${effect.personalNote})` : ''} · Happiness ${sign}${effect.happinessDelta}`;
  const tone: LogItem['tone'] =
    effect.happinessDelta >= 4 ? 'good' : effect.happinessDelta <= -3 ? 'bad' : 'normal';

  next.logs.push({
    id: `log_news_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${article.emoji} Read News — ${summary}`,
    tone,
  });
  return { state: next, msg: `${article.body}\n\n${effect.personalNote ?? `Reaction: Happiness ${sign}${effect.happinessDelta}`}`, tone };
}

export function performHomeActivity(
  prev: SimState,
  action: 'rest' | 'cook' | 'games'
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const homeName = getCurrentHouseLabel(next);
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  if (action === 'rest') {
    next.stats.health = clampStat(next.stats.health + 12);
    next.stats.happiness = clampStat(next.stats.happiness + 6);
    msg = `Took a deep afternoon nap at ${homeName} (+12 Health, +6 Happiness) 🛋️`;
  } else if (action === 'cook') {
    const cost = next.money >= 50 ? 50 : 0;
    next.money = Math.max(0, next.money - cost);
    next.stats.health = clampStat(next.stats.health + 8);
    next.stats.happiness = clampStat(next.stats.happiness + 9);
    msg =
      cost > 0
        ? `Cooked hot pap, wors & chakalaka in your kitchen (-R50, +8 Health, +9 Happiness) 🍳`
        : `Cooked warm pantry noodles & eggs at home (+8 Health, +9 Happiness) 🍳`;
  } else {
    next.stats.happiness = clampStat(next.stats.happiness + 14);
    msg = `Played FIFA & GTA sessions at home (+14 Happiness) 🎮`;
  }

  next.logs.push({
    id: `log_home_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone,
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg, tone };
}

export function watchTVChannel(
  prev: SimState,
  broadcast: TVShowOutcome,
  nextUsedIds?: string[]
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (nextUsedIds) {
    next.usedNewsIds = nextUsedIds;
  } else if (broadcast.newsArticle) {
    const used = new Set(next.usedNewsIds ?? []);
    used.add(broadcast.newsArticle.id);
    next.usedNewsIds = Array.from(used);
  }

  if (broadcast.happinessDelta !== 0) {
    next.stats.happiness = clampStat(next.stats.happiness + broadcast.happinessDelta);
  }

  let gossipDetail = '';
  if (broadcast.channel === 'soapie' && broadcast.gossipNote) {
    const contacts = ensureContacts(next);
    const kin = contacts.filter((c) => c.group === 'Extended' || c.group === 'Friends' || c.group === 'Siblings');
    if (kin.length > 0) {
      const target = pick(kin);
      target.status = clampStat(target.status + 5);
      next.contacts = contacts;
      gossipDetail = ` · Messaged ${target.name} about the episode (+5% Relationship)!`;
    }
  }

  const sign = broadcast.happinessDelta >= 0 ? '+' : '';
  const summary = `Watched TV (${broadcast.channelTitle}) — ${broadcast.headline} (Happiness ${sign}${broadcast.happinessDelta})${gossipDetail}`;
  const tone: LogItem['tone'] =
    broadcast.happinessDelta >= 5 ? 'good' : broadcast.happinessDelta < 0 ? 'bad' : 'normal';

  next.logs.push({
    id: `log_tv_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 📺 ${summary}`,
    tone,
  });

  return {
    state: next,
    msg: `${broadcast.body}${gossipDetail}`,
    tone,
  };
}

// ==========================================
// ACHIEVEMENTS, REVENGE, COURT, REAL PRISON & RELATIONSHIPS
// ==========================================

const ACHIEVEMENT_LOG_REGEX = /🏆\s*Achievement:/i;

export function cleanAchievementSpamFromLogs(logs: LogItem[]): LogItem[] {
  if (!Array.isArray(logs) || logs.length === 0) return [];
  // Deduplicate exact log IDs first so no entry can render twice
  const seenIds = new Set<string>();
  const deduped: LogItem[] = [];
  for (const item of logs) {
    if (!item || typeof item.id !== 'string' || seenIds.has(item.id)) continue;
    seenIds.add(item.id);
    deduped.push(item);
  }
  // Count achievement lines per age group; if any age has > 3 achievement lines, keep only the FIRST 1
  const achCountByAge = new Map<number, number>();
  for (const item of deduped) {
    if (ACHIEVEMENT_LOG_REGEX.test(item.text || '')) {
      achCountByAge.set(item.age, (achCountByAge.get(item.age) ?? 0) + 1);
    }
  }
  const keptAchByAge = new Set<number>();
  return deduped.filter((item) => {
    if (!ACHIEVEMENT_LOG_REGEX.test(item.text || '')) return true;
    const totalForAge = achCountByAge.get(item.age) ?? 0;
    if (totalForAge <= 3) return true;
    if (keptAchByAge.has(item.age)) return false;
    keptAchByAge.add(item.age);
    return true;
  });
}

function runEvaluateAchievements(next: SimState) {
  const ent = next.entrepreneurship;
  const mus = next.musicCareer;
  const existing = Array.from(new Set(next.unlockedAchievements ?? []));
  return evaluateAchievements({
    ...next,
    unlockedAchievements: existing,
    entrepreneurship: ent
      ? {
          companies: ent.companies.map((c) => ({
            staffCount: c.employeesCount,
            valuationZar: Math.max(c.treasuryBalanceZar, c.monthlyRevenueZar * 18),
          })),
          tendersAwardedCount: ent.companies.reduce((sum, c) => sum + c.tendersWon, 0),
          investorDeals: ent.companies.flatMap((c) =>
            c.investorBackers.map((b) => ({ fundingZar: b.investedZar }))
          ),
        }
      : undefined,
    musicCareer: mus
      ? {
          releases: mus.releases.map((r) => ({ streamsTotal: r.streams })),
          gigsPerformed: mus.gigsPlayed,
          royaltiesEarnedZar: mus.releases.reduce((sum, r) => sum + r.lifetimeRoyaltiesZar, 0),
          tourUnlocked: mus.tierId === 'regional_event' || mus.tierId === 'major_festival' || mus.gigsPlayed >= 5,
        }
      : undefined,
  });
}

export function seedRetroactiveAchievementsSilently(next: SimState): SimState {
  const { nextUnlocked } = runEvaluateAchievements(next);
  next.unlockedAchievements = Array.from(new Set(nextUnlocked));
  next.achievementsSilentSeedDone = true;
  next.pendingAchievementToast = null;
  next.pendingAchievementToastQueue = [];
  return next;
}

function syncAchievements(next: SimState, opts?: { silent?: boolean }): void {
  const prevSet = new Set(next.unlockedAchievements ?? []);
  const { nextUnlocked, newlyUnlocked } = runEvaluateAchievements(next);
  next.unlockedAchievements = Array.from(new Set(nextUnlocked));

  // Strictly block duplicates: only truly never-before-seen IDs may notify
  const fresh = newlyUnlocked.filter((ach) => !prevSet.has(ach.id));
  if (fresh.length === 0) return;

  // Silent catch-up on older existing saves (no retroactive dump of age 6/13/18 trophies!)
  if (opts?.silent || (!next.achievementsSilentSeedDone && next.age >= 18)) {
    next.achievementsSilentSeedDone = true;
    return;
  }

  // Max 1 achievement line in Life Log per age-up / period.
  const periodKey = `Y${next.age}M${next.months ?? 0}`;
  const alreadyLoggedThisPeriod = next.lastAchievementLogPeriodKey === periodKey;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);

  let toToast: AchievementDef[] = fresh;
  if (!alreadyLoggedThisPeriod) {
    const primary = fresh[0];
    next.lastAchievementLogPeriodKey = periodKey;
    next.logs.push({
      id: `log_ach_${primary.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix} - 🏆 Achievement: ${primary.title} - ${primary.description}`,
      tone: 'milestone',
    });
    toToast = fresh.slice(1);
    if (!next.pendingAchievementToast) {
      next.pendingAchievementToast = primary;
    } else {
      toToast = [primary, ...toToast];
    }
  }

  if (toToast.length > 0) {
    const queue = Array.isArray(next.pendingAchievementToastQueue)
      ? [...next.pendingAchievementToastQueue]
      : [];
    const seenQueueIds = new Set(queue.map((a) => a.id));
    if (next.pendingAchievementToast) seenQueueIds.add(next.pendingAchievementToast.id);
    for (const ach of toToast) {
      if (!next.pendingAchievementToast) {
        next.pendingAchievementToast = ach;
        seenQueueIds.add(ach.id);
      } else if (!seenQueueIds.has(ach.id)) {
        queue.push(ach);
        seenQueueIds.add(ach.id);
      }
    }
    next.pendingAchievementToastQueue = queue.slice(0, 8);
  }
}

export function dismissPendingAchievement(prev: SimState): SimState {
  const queue = Array.isArray(prev.pendingAchievementToastQueue)
    ? [...prev.pendingAchievementToastQueue]
    : [];
  if (!prev.pendingAchievementToast && queue.length === 0) return prev;
  const next: SimState = structuredClone(prev);
  const nextItem = queue.shift() ?? null;
  next.pendingAchievementToast = nextItem;
  next.pendingAchievementToastQueue = queue;
  return next;
}

export function studyQualificationField(
  prev: SimState,
  field: QualificationFieldId,
  rng?: () => number
): {
  state: SimState;
  ok: boolean;
  tired?: boolean;
  readyForExam?: boolean;
  progressPct: number;
  msg: string;
} {
  if (!prev.alive) {
    return { state: prev, ok: false, progressPct: 0, msg: 'Start a new life first.' };
  }
  const def = QUALIFICATION_FIELDS[field];
  if (prev.age < def.unlockAge) {
    return {
      state: prev,
      ok: false,
      progressPct: 0,
      msg: `🔒 Unlocks at Age ${def.unlockAge}. You are Age ${prev.age}.`,
    };
  }
  if (isFieldQualified(prev, field)) {
    return {
      state: prev,
      ok: true,
      progressPct: 100,
      msg: `✅ Already qualified in ${def.shortLabel}!`,
    };
  }

  const currentProgress = getFieldProgress(prev, field);
  const sessionsUsed = prev.studySessionsUsedThisPeriod ?? 0;
  const step = computeStudyStep({
    field,
    smarts: prev.stats.smarts,
    currentProgress,
    sessionsUsed,
    rng,
  });

  if (!step.ok) {
    return {
      state: prev,
      ok: false,
      tired: step.tired,
      readyForExam: step.readyForExam,
      progressPct: currentProgress,
      msg: step.logText,
    };
  }

  const next: SimState = structuredClone(prev);
  next.studyProgressByField = { ...(next.studyProgressByField ?? {}), [field]: step.nextProgress };
  next.studySessionsUsedThisPeriod = step.sessionsUsed;
  next.stats.smarts = clampStat(next.stats.smarts + step.smartsDelta);
  next.stats.happiness = clampStat(next.stats.happiness + step.happinessDelta);

  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_study_${field}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${step.logText}`,
    tone: 'normal',
  });

  return {
    state: next,
    ok: true,
    readyForExam: step.readyForExam,
    progressPct: step.nextProgress,
    msg: step.logText,
  };
}

export function writeQualificationExam(
  prev: SimState,
  field: QualificationFieldId,
  rng?: () => number
): {
  state: SimState;
  passed: boolean;
  passChancePct: number;
  progressPct: number;
  msg: string;
} {
  if (!prev.alive) {
    return { state: prev, passed: false, passChancePct: 0, progressPct: 0, msg: 'Start a new life first.' };
  }
  const def = QUALIFICATION_FIELDS[field];
  const curProgress = getFieldProgress(prev, field);
  if (isFieldQualified(prev, field)) {
    return {
      state: prev,
      passed: true,
      passChancePct: 100,
      progressPct: 100,
      msg: `Already qualified in ${def.shortLabel}.`,
    };
  }
  if (curProgress < 100) {
    return {
      state: prev,
      passed: false,
      passChancePct: 0,
      progressPct: curProgress,
      msg: `Need 100% study progress in ${def.shortLabel} first (currently ${curProgress}%).`,
    };
  }

  const passChancePct = getExamPassChancePct(prev.stats.smarts, curProgress);
  const roll = (rng ? rng() : Math.random()) * 100;
  const passed = roll <= passChancePct;
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);

  if (passed) {
    const qSet = new Set<string>(next.qualifiedFields ?? []);
    qSet.add(field);
    next.qualifiedFields = Array.from(qSet);
    next.studyProgressByField = { ...(next.studyProgressByField ?? {}), [field]: 100 };
    next.pendingQualificationToast = `🎓 Qualification Unlocked: ${def.shortLabel}`;
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    next.stats.smarts = clampStat(next.stats.smarts + 3);
    const msg = `I passed my ${def.shortLabel} final exam! I am now qualified to work as a ${def.exampleRole}.`;
    next.logs.push({
      id: `log_exam_pass_${field}_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: ${msg}`,
      tone: 'milestone',
    });
    return { state: next, passed: true, passChancePct, progressPct: 100, msg };
  }

  next.studyProgressByField = { ...(next.studyProgressByField ?? {}), [field]: 70 };
  next.stats.happiness = clampStat(next.stats.happiness - 6);
  const msg = `I failed my ${def.shortLabel} exam. I need to study more.`;
  next.logs.push({
    id: `log_exam_fail_${field}_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix}: ${msg}`,
    tone: 'bad',
  });
  return { state: next, passed: false, passChancePct, progressPct: 70, msg };
}

export function dismissQualificationToast(prev: SimState): SimState {
  if (!prev.pendingQualificationToast) return prev;
  return { ...prev, pendingQualificationToast: null };
}

export function dismissLevelUnlockToast(prev: SimState): SimState {
  if (!prev.pendingLevelUnlockToast) return prev;
  return { ...prev, pendingLevelUnlockToast: null };
}

function registerMurderRevenge(next: SimState, victimName: string, killedAvengerId?: string): void {
  next.murderCount = (next.murderCount ?? 0) + 1;
  next.wantedStars = Math.min(5, Math.max(next.wantedStars ?? 0, next.murderCount > 3 ? 3 + Math.min(2, next.murderCount - 4) : 1));
  const agePrefix = formatAgeLabel(next.age, next.months);

  const prevThreats = Array.isArray(next.revengeThreats) ? [...next.revengeThreats] : [];
  let chainDepth = 1;
  let updatedThreats = prevThreats;
  if (killedAvengerId) {
    const prevAvenger = prevThreats.find((t) => t.avengerId === killedAvengerId);
    if (prevAvenger) chainDepth = prevAvenger.chainDepth + 1;
    updatedThreats = prevThreats.filter((t) => t.avengerId !== killedAvengerId);
    if (Array.isArray(next.contacts)) {
      next.contacts = next.contacts.filter((c) => c.id !== killedAvengerId);
    }
  }

  const avGender: Gender = Math.random() > 0.2 ? 'Male' : 'Female';
  const avRace: RaceBackground = pick(SA_RACE_LIST);
  const pool = SA_NAME_POOLS[avRace];
  const surname = victimName.trim().split(/\s+/).slice(1).join(' ') || pick(pool.surnames);
  const first = pick(avGender === 'Female' ? pool.Female : pool.Male);
  const avengerName = `${first} ${surname}`;
  const relToVictim = chainDepth > 1 ? 'Cousin' : avGender === 'Female' ? 'Sister' : pick(['Brother', 'Cousin', 'Gang Brother']);
  const avengerId = `c_avenger_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
  const startMeter = randInt(48, 68);
  const reason = `Killed ${relToVictim === 'Brother' ? 'his brother' : relToVictim === 'Sister' ? 'her brother' : `their ${relToVictim.toLowerCase()}`} (${victimName})`;

  updatedThreats.push({
    id: `rev_${Date.now()}`,
    victimName,
    avengerId,
    avengerName,
    relationToVictim: relToVictim,
    meter: startMeter,
    reason,
    chainDepth,
  });
  next.revengeThreats = updatedThreats;

  const contacts = ensureContacts(next);
  contacts.unshift(
    createDiversePerson({
      id: avengerId,
      relation: 'Avenger',
      group: 'Rivals',
      status: 0,
      health: 95,
      mood: 'Furious',
      gender: avGender,
      race: avRace,
      ageOffset: 1,
      personality: 'Aggressive',
      forcedName: avengerName,
    })
  );
  contacts[0].trust = 0;
  contacts[0].wantsRevenge = true;
  contacts[0].revengeMeter = startMeter;
  contacts[0].revengeReason = reason;
  next.contacts = contacts;

  next.logs.push({
    id: `log_rev_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🔴 You killed ${victimName}. ${relToVictim} ${avengerName} wants REVENGE (${startMeter}%)!`,
    tone: 'bad',
  });

  // 80% chance murder hits the Breaking News
  if (Math.random() < 0.8) {
    next.pendingToastNews = buildPersonalNews(
      'murder',
      next.name,
      `fatal confrontation involving ${victimName}`,
      next.birthplace ?? 'Soweto'
    );
  }
}

export function resolveRevengeContactAction(
  prev: SimState,
  personId: string,
  action: 'apologise' | 'pay_family' | 'fight_avenger'
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  const next: SimState = structuredClone(prev);
  const threats = [...(next.revengeThreats ?? [])];
  const idx = threats.findIndex((t) => t.avengerId === personId);
  if (idx === -1) return { state: prev, ok: false, msg: 'No active revenge threat found.', tone: 'normal' };

  const threat = threats[idx];
  const contacts = ensureContacts(next);
  const contact = contacts.find((c) => c.id === personId);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (action === 'fight_avenger') {
    next.activeFight = {
      id: `fight_av_${Date.now()}`,
      reason: `Settling blood feud with ${threat.avengerName}`,
      opponent: {
        name: threat.avengerName,
        role: `Avenger (${threat.reason})`,
        emoji: '🔴',
        maxHealth: 112,
        health: 112,
        minDmg: 12,
        maxDmg: 22,
        cashDrop: randInt(400, 1500),
        streetGain: 18,
        isFatalCapable: true,
        avengerId: personId,
      },
      playerHealth: Math.max(35, next.stats.health),
      playerMaxHealth: 100,
      round: 1,
      logs: [`🔴 Confronted ${threat.avengerName} directly!`],
      finished: false,
      weaponUsed: false,
      gunFired: false,
      gangBackupUsed: false,
    };
    return { state: next, ok: true, msg: `Started fight against ${threat.avengerName}!`, tone: 'bad' };
  }

  let msg = '';
  let tone: LogItem['tone'] = 'good';
  if (action === 'apologise') {
    if (Math.random() < 0.65) {
      threat.meter = Math.max(0, threat.meter - randInt(25, 35));
      next.karma = clampStat((next.karma ?? 50) + 6);
      msg = `Apologised humbly to ${threat.avengerName}. Revenge dropped to ${threat.meter}% 🙏`;
    } else {
      threat.meter = Math.max(0, threat.meter - 8);
      next.stats.happiness = clampStat(next.stats.happiness - 6);
      msg = `${threat.avengerName} spat on the floor ("Words don't bring back the dead!"), Revenge now ${threat.meter}%.`;
      tone = 'bad';
    }
  } else {
    const cost = 5000;
    if (next.money < cost) {
      return { state: prev, ok: false, msg: `Need ${formatRand(cost)} to pay family compensation!`, tone: 'bad' };
    }
    next.money -= cost;
    threat.meter = Math.max(0, threat.meter - 55);
    next.karma = clampStat((next.karma ?? 50) + 10);
    msg = `Paid ${formatRand(cost)} peace compensation to ${threat.avengerName}'s family! Revenge dropped to ${threat.meter}% 💸`;
  }

  if (threat.meter <= 0) {
    threats.splice(idx, 1);
    next.contacts = contacts.filter((c) => c.id !== personId);
    msg += ' Blood feud ended cleanly!';
  } else {
    if (contact) contact.revengeMeter = threat.meter;
    next.contacts = contacts;
  }
  next.revengeThreats = threats;
  next.logs.push({ id: `log_revact_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone });
  syncDynamicClass(next);
  return { state: next, ok: true, msg, tone };
}

export function selectCourtLawyer(
  prev: SimState,
  tier: CourtLawyerTier
): { state: SimState; ok: boolean; msg: string } {
  const court = prev.activeCourtCase;
  if (!court || court.verdict) return { state: prev, ok: false, msg: 'No active court trial.' };
  const cost = tier === 'good' ? 20000 : tier === 'cheap' ? 5000 : 0;
  if (cost > 0 && prev.money < cost) {
    return { state: prev, ok: false, msg: `Need ${formatRand(cost)} for this lawyer.` };
  }

  const next: SimState = structuredClone(prev);
  const nextCourt = next.activeCourtCase!;
  next.money -= cost;
  nextCourt.lawyerTier = tier;
  nextCourt.lawyerCost = cost;

  if (tier === 'guilty') {
    const years = court.isMurderCharge ? pick([5, 10]) : pick([2, 5]);
    nextCourt.baseWinChance = 0;
    nextCourt.questionIndex = 3;
    nextCourt.verdict = 'guilty';
    nextCourt.sentenceYears = years;
    nextCourt.isLifeSentence = false;
    nextCourt.verdictText = `Guilty! You are sentenced to ${years} Years`;
    return { state: next, ok: true, msg: nextCourt.verdictText };
  }

  nextCourt.baseWinChance = tier === 'good' ? 75 : tier === 'cheap' ? 52 : 18;
  return {
    state: next,
    ok: true,
    msg:
      tier === 'good'
        ? 'Hired Senior Advocate (-R20,000).'
        : tier === 'cheap'
        ? 'Hired Defence Lawyer (-R5,000) — Better chance!'
        : 'Plead Not Guilty — Representing yourself (higher sentence risk).',
  };
}

export function answerCourtQuestion(
  prev: SimState,
  answerId: 'calm_deny' | 'remorse' | 'defend' | 'arrogant'
): SimState {
  const court = prev.activeCourtCase;
  if (!court || court.verdict || !court.lawyerTier) return prev;
  const next: SimState = structuredClone(prev);
  const nc = next.activeCourtCase!;

  const delta = answerId === 'remorse' ? 8 : answerId === 'calm_deny' ? 6 : answerId === 'defend' ? 4 : -10;
  nc.scoreAdjust += delta;
  nc.answers.push(answerId);
  nc.questionIndex += 1;

  if (nc.questionIndex >= 3) {
    const winPct = Math.max(5, Math.min(88, nc.baseWinChance + nc.scoreAdjust));
    const won = Math.random() * 100 < winPct;
    if (won) {
      nc.verdict = 'not_guilty';
      nc.verdictText = 'NOT GUILTY — You walk free!';
    } else {
      const sentenceRoll: number | 'life' = nc.isMurderCharge
        ? pick([10, 10, 'life'])
        : nc.lawyerTier === 'none'
        ? pick([5, 10, 10, 'life'])
        : pick([2, 5, 5, 10]);
      const isLife = sentenceRoll === 'life';
      const years = isLife ? 25 : sentenceRoll;
      nc.verdict = 'guilty';
      nc.sentenceYears = years;
      nc.isLifeSentence = isLife;
      nc.verdictText = isLife
        ? 'Guilty! You are sentenced to Life'
        : `Guilty! You are sentenced to ${years} Years`;
    }
  }
  return next;
}

export function finishCourtVerdict(prev: SimState): { state: SimState; msg: string; tone: LogItem['tone'] } {
  const court = prev.activeCourtCase;
  if (!court || !court.verdict) return { state: prev, msg: '', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.activeCourtCase = null;

  if (court.verdict === 'not_guilty') {
    next.stats.happiness = clampStat(next.stats.happiness + 18);
    next.wantedStars = Math.max(0, (next.wantedStars ?? 0) - 1);
    next.isFugitive = false;
    next.fugitiveDanger = 0;
    const msg = `⚖️ NOT GUILTY on "${court.charge}"! You walked free from High Court!`;
    next.logs.push({ id: `log_crt_win_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
    syncDynamicClass(next);
    return { state: next, msg, tone: 'milestone' };
  }

  const years = court.sentenceYears ?? 5;
  const isLife = Boolean(court.isLifeSentence);
  if (next.job) next.job = null;
  next.hasCriminalRecord = true;
  next.isFugitive = false;
  next.fugitiveDanger = 0;
  next.prison = createPrisonSentence(court.charge, years, isLife);
  next.stats.happiness = clampStat(next.stats.happiness - 25);
  next.pendingToastNews = buildPersonalNews('prison', next.name, court.charge);
  if (Array.isArray(next.revengeThreats) && next.revengeThreats.length > 0) {
    next.revengeThreats = next.revengeThreats.map((r) => ({ ...r, meter: Math.max(10, r.meter - 25) }));
  }
  const sentenceStr = isLife ? 'Life' : `${years} Years`;
  const fac = next.prison.facilityName ?? 'Kgosi Mampuru';
  const msg = `⚖️ Guilty! Sentenced to ${sentenceStr} at ${fac} (${next.prison.securityLevel} Security) for ${court.charge}.`;
  next.logs.push({ id: `log_crt_lose_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'bad' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, msg, tone: 'bad' };
}

export type PrisonTabActionId =
  | 'behave'
  | 'tattoo'
  | 'bribe_guard'
  | 'fight_inmate'
  | 'fight_for_food'
  | 'befriend_inmate'
  | 'join_gang'
  | 'workout'
  | 'get_protection'
  | 'riot'
  | 'eat_canteen'
  | 'trade_food'
  | 'canteen_fight'
  | 'work_clean'
  | 'work_cook'
  | 'work_laundry'
  | 'visit_mom'
  | 'visit_friend'
  | 'visit_partner'
  | 'course'
  | 'rehab';

export function performPrisonTabAction(
  prev: SimState,
  action: PrisonTabActionId
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);

  if ((p.hospitalMonthsLeft ?? 0) > 0) {
    return {
      state: prev,
      msg: '🏥 You are recovering in the Prison Hospital for 1 month — tap Serve Time (-6 months) first!',
      tone: 'bad',
    };
  }
  if ((p.solitaryMonthsLeft ?? 0) > 0) {
    return {
      state: prev,
      msg: '🔒 Locked in Solitary Confinement for 1 month — tap Serve Time (-6 months) to return to general block!',
      tone: 'bad',
    };
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: LogItem['tone'] = 'normal';

  switch (action) {
    case 'behave':
      p.conduct = Math.min(100, p.conduct + 12);
      msg = `🤝 Kept your head down in cell block (+12 Good Behaviour -> ${p.conduct}%).`;
      tone = 'good';
      break;
    case 'tattoo': {
      const ink = pick(['Crown & Barbed Wire', '26s Number Star', 'Mzansi Eagle', 'Mama’s Initials']);
      if (!p.tattoos.includes(ink)) p.tattoos.push(ink);
      p.respect = Math.min(100, p.respect + 8);
      p.fear = Math.min(100, p.fear + 7);
      next.stats.health = clampStat(next.stats.health - 4);
      msg = `💉 Got homemade prison tattoo "${ink}"! (+8 Respect, +7 Fear, -4 Health)`;
      break;
    }
    case 'bribe_guard':
      if ((p.commissaryMoney ?? 0) < 500 && next.money < 500) {
        return { state: prev, msg: 'Need R500 to bribe a warder.', tone: 'bad' };
      }
      if ((p.commissaryMoney ?? 0) >= 500) p.commissaryMoney = (p.commissaryMoney ?? 0) - 500;
      else next.money -= 500;
      p.conduct = Math.min(100, p.conduct + 12);
      p.hasProtection = true;
      msg = '💸 Paid warder R500 for block protection!';
      tone = 'good';
      break;
    case 'fight_inmate':
    case 'fight_for_food':
    case 'canteen_fight': {
      const winOdds = Math.min(0.85, 0.48 + ((p.strength ?? 45) - 45) * 0.008);
      if (Math.random() < winOdds) {
        p.respect = Math.min(100, p.respect + 20);
        p.fear = Math.min(100, p.fear + 18);
        p.conduct = Math.max(0, p.conduct - 12);
        next.stats.health = clampStat(Math.max(5, next.stats.health - 5));
        msg = `👊 Knocked out a loud inmate in the yard! (+20 Respect, +18 Fear, -12 Behaviour)`;
        tone = 'good';
      } else {
        next.stats.health = clampStat(Math.max(5, next.stats.health - 24));
        p.conduct = Math.max(0, p.conduct - 10);
        p.respect = Math.max(0, p.respect - 6);
        msg = '🩸 Lost the yard fight (-24 Health, -10 Behaviour)!';
        tone = 'bad';
      }
      break;
    }
    case 'befriend_inmate':
      return socializePrisonInmate(prev, 'small_thabo', 'befriend');
    case 'join_gang':
      return choosePrisonGang(prev, 'Numbers Gang');
    case 'workout':
      next.stats.health = clampStat(next.stats.health + 10);
      p.strength = clampStat((p.strength ?? 45) + 10);
      p.respect = Math.min(100, p.respect + 4);
      msg = `💪 Did push-ups in the yard (+10 Health -> ${next.stats.health}%, +10 Strength -> ${p.strength})!`;
      tone = 'good';
      break;
    case 'get_protection':
      p.hasProtection = true;
      msg = '🛡️ Secured block protection!';
      tone = 'good';
      break;
    case 'riot':
      p.riotsJoined += 1;
      p.fear = Math.min(100, p.fear + 20);
      p.respect = Math.min(100, p.respect + 15);
      if (Math.random() * 100 > 70) {
        p.conduct = Math.max(0, p.conduct - 30);
        msg = 'You started a riot. Chaos in C-Block.';
        tone = 'milestone';
      } else {
        p.conduct = Math.max(0, p.conduct - 10);
        p.sentenceMonths += 6;
        p.yearsLeft = Math.ceil(Math.max(0, p.sentenceMonths - (p.monthsServed ?? 0)) / 12);
        p.solitaryMonthsLeft = Math.max(p.solitaryMonthsLeft ?? 0, 1);
        msg = 'Riot failed. Solitary confinement. +6 months.';
        tone = 'bad';
      }
      break;
    case 'eat_canteen':
      next.stats.health = clampStat(next.stats.health + 5);
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      msg = '🍲 Ate warm pap & stew in the prison canteen (+5 Health, +4 Happiness).';
      tone = 'good';
      break;
    case 'trade_food':
      p.commissaryMoney = (p.commissaryMoney ?? 0) + 40;
      p.respect = Math.min(100, p.respect + 5);
      msg = '🚬 Traded rations for R40 commissary money (+5 Respect).';
      tone = 'good';
      break;
    case 'work_clean':
    case 'work_cook':
    case 'work_laundry': {
      p.commissaryMoney = (p.commissaryMoney ?? 0) + 50;
      p.conduct = Math.min(100, p.conduct + 8);
      p.jobsDone += 1;
      const role =
        action === 'work_clean'
          ? 'Clean Toilets & Block'
          : action === 'work_cook'
          ? 'Prison Kitchen'
          : 'Prison Laundry';
      msg = `🧹 Worked shift (${role}): Earned +R50 commissary money (now R${p.commissaryMoney}) & +8 Behaviour!`;
      tone = 'good';
      break;
    }
    case 'visit_mom':
    case 'visit_friend':
    case 'visit_partner': {
      const contacts = ensureContacts(next);
      const grp = action === 'visit_mom' ? 'Parents' : action === 'visit_partner' ? 'Partner' : 'Friends';
      const person = contacts.find((c) => c.group === grp) ?? contacts[0];
      if (person) {
        person.status = clampStat(person.status + 12);
        next.contacts = contacts;
        next.stats.happiness = clampStat(next.stats.happiness + 14);
        msg = `🗣️ ${person.name} (${person.relation}) visited you behind the glass! (+14 Happiness)`;
        tone = 'good';
      }
      break;
    }
    case 'course': {
      p.studyCredits = (p.studyCredits ?? 0) + 1;
      p.didPrisonCourse = true;
      next.stats.smarts = clampStat(next.stats.smarts + 10);
      p.conduct = Math.min(100, p.conduct + 6);
      if ((p.studyCredits ?? 0) >= 4) {
        p.prisonEducation = 'Prison Degree';
        const qSet = new Set(next.completedQualifications ?? []);
        qSet.add('prison_degree');
        next.completedQualifications = Array.from(qSet);
        next.matricTier = 'BACHELOR';
        msg = '🎓 Studied in Prison Library (+10 Smarts, +6 Behaviour) — Earned PRISON DEGREE!';
        tone = 'milestone';
      } else if ((p.studyCredits ?? 0) >= 2 && p.prisonEducation !== 'Prison GED') {
        p.prisonEducation = 'Prison GED';
        msg = '📜 Studied in Prison Library (+10 Smarts, +6 Behaviour) — Earned PRISON GED!';
        tone = 'milestone';
      } else {
        msg = `📚 Studied in Prison Library (+10 Smarts, +6 Behaviour · ${p.studyCredits}/4 toward Degree)!`;
        tone = 'good';
      }
      break;
    }
    case 'rehab':
      p.completedRehab = true;
      next.drugAddiction = clampStat((next.drugAddiction ?? 0) - 35);
      next.smokingAddiction = clampStat((next.smokingAddiction ?? 0) - 25);
      next.alcoholAddiction = clampStat((next.alcoholAddiction ?? 0) - 35);
      p.conduct = Math.min(100, p.conduct + 10);
      msg = '🕊️ Completed Prison Rehab (+10 Good Behaviour)!';
      tone = 'good';
      break;
  }

  p.lastEventText = msg;
  next.logs.push({ id: `log_prisact_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone });
  syncDynamicClass(next);
  return { state: next, msg, tone };
}

export type RelationshipActionId =
  | 'date'
  | 'propose'
  | 'marry'
  | 'divorce'
  | 'spend_night'
  | 'cheat'
  | 'kid_doctor'
  | 'kid_money'
  | 'betray_friend';

export function isCloseFamilyRelation(person: SocialPerson): boolean {
  if (
    person.group === 'Parents' ||
    person.group === 'Siblings' ||
    person.group === 'Kids' ||
    person.group === 'Extended'
  ) {
    return true;
  }
  const kind = normalizeRelationshipKind(person.relation);
  const familyKinds = new Set([
    'mother', 'father', 'guardian', 'sibling', 'half_sibling', 'step_sibling',
    'grandparent', 'child', 'grandchild', 'cousin', 'aunt', 'uncle', 'niece', 'nephew', 'in_law',
  ]);
  return familyKinds.has(kind);
}

function recordRelationshipMemory(person: SocialPerson, playerAge: number, note: string): void {
  person.familiarity = clampStat((person.familiarity ?? 45) + 4);
  const list = Array.isArray(person.sharedMemories) ? person.sharedMemories : [];
  person.sharedMemories = [`Age ${playerAge}: ${note}`, ...list].slice(0, 12);
}

export function performRelationshipAction(
  prev: SimState,
  personId: string,
  action: RelationshipActionId
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const person = contacts.find((c) => c.id === personId);
  if (!person) return { state: prev, ok: false, msg: 'Person not found.', tone: 'bad' };
  if (person.alive === false) {
    return { state: prev, ok: false, msg: `${person.name} has passed away.`, tone: 'normal' };
  }
  const targetAge = getContactAge(person, next.age);
  const isRomanticAction = action === 'date' || action === 'propose' || action === 'marry' || action === 'spend_night';
  if (isRomanticAction) {
    const eligibility = checkRelationshipActionEligibility({
      playerAge: next.age,
      targetAge,
      relationshipKind: normalizeRelationshipKind(person.relation),
      action: action === 'spend_night' ? 'intimate' : action,
      isBloodOrLegalRelative: isCloseFamilyRelation(person),
      consenting: true,
    });
    if (!eligibility.allowed) {
      return {
        state: prev,
        ok: false,
        msg: eligibility.reason ?? 'Blocked: Romantic and marriage actions are strictly restricted to consenting adults outside immediate or extended family.',
        tone: 'bad',
      };
    }
  }
  if (isRomanticAction && !canDatePerson(next.gender, person.gender)) {
    return {
      state: prev,
      ok: false,
      msg: `You can't date ${person.name}. In this game: Men date Women, Women date Men.`,
      tone: 'bad',
    };
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  const first = person.name.split(' ')[0];
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  switch (action) {
    case 'date': {
      const cost = Math.min(next.money, 250);
      next.money -= cost;
      person.status = clampStat(person.status + 14);
      person.trust = clampStat((person.trust ?? 70) + 10);
      person.affection = clampStat((person.affection ?? 60) + 12);
      recordRelationshipMemory(person, next.age, 'Romantic evening out');
      next.stats.happiness = clampStat(next.stats.happiness + 12);
      msg = `💑 Took ${person.name} on a romantic date in Pretoria (-${formatRand(cost)}, +14% Rel, +10 Trust, +12 Happiness)!`;
      break;
    }
    case 'propose': {
      if (next.age < 18) return { state: prev, ok: false, msg: 'Marriage proposals unlock at Age 18+.', tone: 'normal' };
      if (next.money < 1500) return { state: prev, ok: false, msg: 'Need R1,500 for an engagement ring.', tone: 'bad' };
      if (person.status < 70 || (person.trust ?? 70) < 55) {
        person.status = clampStat(person.status - 10);
        return { state: prev, ok: false, msg: `${first} said it’s too soon (Need 70%+ Rel & 55%+ Trust).`, tone: 'bad' };
      }
      next.money -= 1500;
      person.isEngaged = true;
      person.relation = 'Fiancé';
      person.status = clampStat(person.status + 15);
      person.trust = clampStat((person.trust ?? 70) + 12);
      next.stats.happiness = clampStat(next.stats.happiness + 20);
      msg = `💍 ${person.name} said YES!! You are officially engaged! (-R1,500, +20 Happiness)`;
      tone = 'milestone';
      break;
    }
    case 'marry': {
      if (next.age < 18) return { state: prev, ok: false, msg: 'Marriage unlocks at Age 18+.', tone: 'normal' };
      if (next.money < 3500) return { state: prev, ok: false, msg: 'Need R3,500 for lobola / wedding celebration.', tone: 'bad' };
      next.money -= 3500;
      person.isMarried = true;
      person.isEngaged = false;
      person.relation = 'Spouse';
      person.status = clampStat(person.status + 18);
      person.trust = clampStat((person.trust ?? 70) + 15);
      next.stats.happiness = clampStat(next.stats.happiness + 25);
      next.reputation = clampStat((next.reputation ?? 50) + 10);
      msg = `💒 WEDDING BELLS!! Married ${person.name} in front of family & friends! (-R3,500, +25 Happiness) 🎉`;
      tone = 'milestone';
      break;
    }
    case 'divorce': {
      const splitLoss = Math.round(Math.max(0, next.money) * 0.3);
      next.money = Math.max(0, next.money - splitLoss);
      next.partner = null;
      next.crushCooldownMonths = 3;
      person.isMarried = false;
      person.isEngaged = false;
      person.relation = 'Ex';
      person.status = clampStat(person.status - 55);
      person.trust = clampStat((person.trust ?? 50) - 45);
      next.stats.happiness = clampStat(next.stats.happiness - 30);
      msg = `💔 Divorced ${person.name}! Asset split cost ${formatRand(splitLoss)} (-30 Happiness).`;
      tone = 'bad';
      break;
    }
    case 'spend_night': {
      if (next.age < 16) return { state: prev, ok: false, msg: 'Unlocks at Age 16+.', tone: 'normal' };
      person.status = clampStat(person.status + 12);
      person.trust = clampStat((person.trust ?? 70) + 8);
      next.stats.happiness = clampStat(next.stats.happiness + 14);
      msg = `🌙 You and ${person.name} spent a warm, close night together (+12% Rel, +14 Happiness).`;
      if (next.age >= 18 && person.gender !== next.gender && Math.random() < 0.4) {
        const kidGender: Gender = Math.random() > 0.5 ? 'Female' : 'Male';
        const kidRace: RaceBackground = next.playerRace ?? person.race ?? 'Black';
        const surname = next.name.trim().split(/\s+/).slice(1).join(' ') || pick(SA_NAME_POOLS[kidRace].surnames);
        const suggestedFirstName = pick(kidGender === 'Female' ? SA_NAME_POOLS[kidRace].Female : SA_NAME_POOLS[kidRace].Male);
        next.pendingBabyPrompt = {
          id: `baby_${Date.now()}`,
          partnerId: person.id,
          partnerName: person.name,
          gender: kidGender,
          race: kidRace,
          suggestedFirstName,
          surname,
        };
        msg = `🤰 Big News! Your partner ${person.name} is pregnant! Time to name your baby!`;
        tone = 'milestone';
      }
      break;
    }
    case 'cheat': {
      if (next.age < 16) return { state: prev, ok: false, msg: 'Unlocks at Age 16+.', tone: 'normal' };
      const caught = Math.random() < 0.5;
      if (caught) {
        next.cheatedCaughtCount = (next.cheatedCaughtCount ?? 0) + 1;
        person.status = clampStat(person.status - 80);
        person.trust = 0;
        person.isMarried = false;
        person.relation = 'Ex';
        person.group = 'Rivals';
        person.wantsRevenge = true;
        person.revengeMeter = 55;
        person.revengeReason = 'Cheated and got caught!';
        next.partner = null;
        next.stats.happiness = clampStat(next.stats.happiness - 25);
        next.revengeThreats = [
          ...(next.revengeThreats ?? []),
          {
            id: `rev_cheat_${Date.now()}`,
            victimName: `${person.name}'s heart`,
            avengerId: person.id,
            avengerName: person.name,
            relationToVictim: 'Ex-Partner',
            meter: 55,
            reason: 'Cheated & caught red-handed',
            chainDepth: 1,
          },
        ];
        msg = `💔 CAUGHT CHEATING! ${person.name} caught you in 4K! (-80% Rel, Broke Up / Divorced, ${first} wants Revenge!)`;
        tone = 'bad';
      } else {
        person.trust = clampStat((person.trust ?? 70) - 14);
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        msg = `😈 You snuck out behind ${first}'s back and got away with it (+8 Happiness, -14 Trust)...`;
        tone = 'bad';
      }
      break;
    }
    case 'kid_doctor': {
      if (next.money < 500) return { state: prev, ok: false, msg: 'Need R500 for doctor visit.', tone: 'bad' };
      next.money -= 500;
      person.isSick = false;
      person.health = 96;
      person.status = clampStat(person.status + 14);
      person.trust = clampStat((person.trust ?? 70) + 10);
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      msg = `🏥 Took ${person.name} to the clinic (-R500) — healthy & smiling again! (+14% Rel)`;
      break;
    }
    case 'kid_money': {
      if (next.money < 200) return { state: prev, ok: false, msg: 'Need R200 pocket money.', tone: 'bad' };
      next.money -= 200;
      person.status = clampStat(person.status + 12);
      person.trust = clampStat((person.trust ?? 70) + 10);
      next.stats.happiness = clampStat(next.stats.happiness + 6);
      msg = `🎒 Gave ${person.name} R200 pocket money (+12% Rel, +10 Trust)!`;
      break;
    }
    case 'betray_friend': {
      const cashGain = randInt(1200, 3500);
      next.money += cashGain;
      person.status = clampStat(person.status - 65);
      person.trust = 0;
      next.karma = clampStat((next.karma ?? 50) - 20);
      next.betrayedCount = (next.betrayedCount ?? 0) + 1;
      msg = `🐍 You betrayed ${person.name} and pocketed ${formatRand(cashGain)} behind their back! (Trust dropped to 0%)`;
      tone = 'bad';
      break;
    }
  }

  next.contacts = contacts;
  next.logs.push({ id: `log_relact_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg, tone };
}

export function confirmNameBaby(
  prev: SimState,
  customFirstName: string
): { state: SimState; msg: string; tone: LogItem['tone'] } {
  const prompt = prev.pendingBabyPrompt;
  if (!prompt) return { state: prev, msg: '', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const agePrefix = formatAgeLabel(next.age, next.months);

  const cleanFirst = customFirstName.trim() || prompt.suggestedFirstName;
  const fullName = `${cleanFirst} ${prompt.surname}`.trim();
  const baby = createDiversePerson({
    id: `c_kid_${Date.now()}`,
    relation: prompt.gender === 'Female' ? 'Daughter' : 'Son',
    group: 'Kids',
    status: 96,
    health: 95,
    mood: 'Happy',
    gender: prompt.gender,
    race: prompt.race,
    ageOffset: -next.age,
    personality: pick(['Kind', 'Funny', 'Smart', 'Normal']),
    forcedName: fullName,
    seed: randInt(1, 20),
    parentName: prompt.partnerName,
  });
  baby.trust = 90;
  contacts.unshift(baby);
  next.contacts = contacts;
  next.pendingBabyPrompt = null;
  next.kidsCount = (next.kidsCount ?? 0) + 1;
  next.stats.happiness = clampStat(next.stats.happiness + 24);

  const msg = `👶 WELCOME BABY ${fullName.toUpperCase()}!! You and ${prompt.partnerName} welcomed a healthy ${
    prompt.gender === 'Female' ? 'baby girl' : 'baby boy'
  }! (+24 Happiness) 🎉`;
  next.logs.push({ id: `log_baby_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, msg, tone: 'milestone' };
}

export function dismissBabyPrompt(prev: SimState): SimState {
  if (!prev.pendingBabyPrompt) return prev;
  const next: SimState = structuredClone(prev);
  next.pendingBabyPrompt = null;
  return next;
}

export function buyStockShares(
  prev: SimState,
  stockId: string,
  qty: number
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.', tone: 'bad' };
  const invGate = checkFeatureGate(prev, { unlockAge: 18, field: 'Finance' });
  if (invGate.state !== 'qualified' && invGate.state !== 'active') {
    return { state: prev, ok: false, msg: invGate.reasonText, tone: 'bad' };
  }
  const def = SA_STOCKS.find((s) => s.id === stockId);
  if (!def || qty <= 0) return { state: prev, ok: false, msg: 'Invalid stock.', tone: 'bad' };
  const prices = { ...createDefaultStockPrices(), ...(prev.stockPrices ?? {}) };
  const price = prices[stockId] ?? def.basePrice;
  const cost = price * qty;
  if (prev.money < cost) {
    return { state: prev, ok: false, msg: `Need ${formatRand(cost)} to buy ${qty} ${def.ticker} shares.`, tone: 'bad' };
  }
  const next: SimState = structuredClone(prev);
  next.money -= cost;
  next.stockPrices = prices;
  next.stockPortfolio = { ...(next.stockPortfolio ?? {}) };
  next.stockPortfolio[stockId] = (next.stockPortfolio[stockId] ?? 0) + qty;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `Bought ${qty} ${def.ticker} (${def.name}) shares @ ${formatRand(price)} each (-${formatRand(cost)}) 📈`;
  next.logs.push({ id: `log_stk_b_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'good' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg, tone: 'good' };
}

export function sellStockShares(
  prev: SimState,
  stockId: string,
  qty: number
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.', tone: 'bad' };
  const def = SA_STOCKS.find((s) => s.id === stockId);
  const owned = prev.stockPortfolio?.[stockId] ?? 0;
  if (!def || owned <= 0 || qty <= 0) {
    return { state: prev, ok: false, msg: 'No shares owned to sell.', tone: 'bad' };
  }
  const sellQty = Math.min(owned, qty);
  const prices = { ...createDefaultStockPrices(), ...(prev.stockPrices ?? {}) };
  const price = prices[stockId] ?? def.basePrice;
  const payout = price * sellQty;
  const next: SimState = structuredClone(prev);
  next.money += payout;
  next.stockPrices = prices;
  next.stockPortfolio = { ...(next.stockPortfolio ?? {}) };
  next.stockPortfolio[stockId] = Math.max(0, owned - sellQty);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `Sold ${sellQty} ${def.ticker} shares @ ${formatRand(price)} (+${formatRand(payout)}) 💰`;
  next.logs.push({ id: `log_stk_s_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'good' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg, tone: 'good' };
}

export function manageOwnedBusiness(
  prev: SimState,
  shopUid: string,
  action: 'buy_stock' | 'cycle_distributor' | 'raise_price' | 'run_day'
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  let res: { state: SimState; ok: boolean; msg: string; tone?: LogItem['tone'] };
  if (action === 'buy_stock') {
    res = orderBusinessStock(prev, shopUid, 'local');
  } else if (action === 'cycle_distributor') {
    res = orderBusinessStock(prev, shopUid, 'wholesale');
  } else if (action === 'raise_price') {
    const shops = (prev.ownedShops ?? []).map(normalizeOwnedBusiness);
    const cur = shops.find((s) => s.uid === shopUid);
    const order: BusinessPriceTier[] = ['Cheap', 'Normal', 'Expensive'];
    const curTier = cur?.priceTier ?? 'Normal';
    const nextTier = order[(order.indexOf(curTier) + 1) % order.length];
    res = setBusinessPriceTier(prev, shopUid, nextTier);
  } else {
    res = visitOwnedBusiness(prev, shopUid);
  }
  if (!res.ok) return { state: prev, ok: false, msg: res.msg, tone: 'bad' };
  const next = res.state;
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg, tone: res.tone ?? 'good' };
}

export function meetNewPerson(
  prev: SimState,
  kind: 'Friend' | 'Date' = 'Friend'
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.', tone: 'bad' };
  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const oppositeGender: Gender = next.gender === 'Male' ? 'Female' : 'Male';
  const gender: Gender = kind === 'Date' ? oppositeGender : (Math.random() > 0.5 ? 'Female' : 'Male');
  const race: RaceBackground = pick(SA_RACE_LIST);
  const isCrush =
    canDatePerson(next.gender, gender) &&
    next.age >= 15 &&
    !next.partner &&
    (kind === 'Date' || Math.random() < 0.4);
  const newPerson = createDiversePerson({
    id: `c_met_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    relation: isCrush ? 'Crush' : 'Friend',
    group: 'Friends',
    status: kind === 'Date' ? randInt(58, 76) : randInt(42, 68),
    gender,
    race,
    ageOffset: randInt(-2, 3),
    personality: pick(['Funny', 'Kind', 'Smart', 'Popular', 'Street Smart', 'Shy']),
    seed: randInt(1, 20),
  });
  newPerson.trust = randInt(55, 78);
  const newNpcStats = ensureNpcIndividualStats(newPerson, next.age);
  newPerson.npcStats = newNpcStats;
  newPerson.health = newNpcStats.coreStats.health;
  newPerson.looks = newNpcStats.coreStats.looks;
  newPerson.mood = newNpcStats.mood;
  newPerson.traitsLabel = newNpcStats.traitTags.join(' · ');
  newPerson.speechLine = stylizeNpcDialogueForStats(
    newPerson.speechLine ?? getCharacterVoiceLine(newPerson.name, newPerson.personality ?? 'Normal', newNpcStats.mood),
    newNpcStats
  );
  contacts.unshift(newPerson);
  next.contacts = contacts;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const rareTag = newNpcStats.isRareGem ? ' ✨ Rare Catch!' : '';
  const msg =
    kind === 'Date'
      ? `💘 You met ${newPerson.name} (${newPerson.gender}, Crush · Looks ${newNpcStats.coreStats.looks}% · Smarts ${newNpcStats.coreStats.smarts}%)${rareTag}`
      : `You met ${newPerson.name} (${newPerson.relation}) around town!${rareTag} 👋`;
  next.logs.push({ id: `log_meet_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'good' });
  return { state: next, ok: true, msg, tone: 'good' };
}

export type BitlifePersonActionId =
  | 'call'
  | 'chat'
  | 'compliment'
  | 'insult'
  | 'prank'
  | 'sabotage'
  | 'make_love'
  | 'ask_out'
  | 'break_up'
  | 'fight'
  | 'give_gift'
  | 'ask_money';

export interface BitlifePersonActionOutcome {
  state: SimState;
  ok: boolean;
  title: string;
  msg: string;
  tone: LogItem['tone'];
  badges: string[];
  babyBorn?: boolean;
}

export function performBitlifePersonAction(
  prev: SimState,
  personId: string,
  action: BitlifePersonActionId
): BitlifePersonActionOutcome {
  if (!prev.alive) {
    return {
      state: prev,
      ok: false,
      title: 'Unavailable',
      msg: 'Start a new life first.',
      tone: 'normal',
      badges: [],
    };
  }

  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const person = contacts.find((c) => c.id === personId);
  if (!person) {
    return {
      state: prev,
      ok: false,
      title: 'Not Found',
      msg: 'Person not found.',
      tone: 'bad',
      badges: [],
    };
  }
  if (person.alive === false) {
    return {
      state: prev,
      ok: false,
      title: 'Unavailable',
      msg: `${person.name} has passed away.`,
      tone: 'normal',
      badges: [],
    };
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  const first = person.name.replace(/^(Mr\.|Mrs\.|Ms\.)\s+/i, '').split(' ')[0];
  const prevStatus = person.status;
  let title = '';
  let msg = '';
  let tone: LogItem['tone'] = 'good';
  const badges: string[] = [];
  let babyBorn = false;
  const logEffects: EffectBadge[] = [];

  // Hard constitutional & safety guard: NEVER allow intimate/romance actions with close/extended family, minors, or same gender
  if (action === 'make_love' || action === 'ask_out') {
    const targetAge = getContactAge(person, next.age);
    const eligibility = checkRelationshipActionEligibility({
      playerAge: next.age,
      targetAge,
      relationshipKind: normalizeRelationshipKind(person.relation),
      action: action === 'make_love' ? 'intimate' : 'date',
      isBloodOrLegalRelative: isCloseFamilyRelation(person),
      consenting: true,
    });
    if (!eligibility.allowed) {
      return {
        state: prev,
        ok: false,
        title: 'Action Blocked',
        msg: eligibility.reason ?? 'Romance & intimacy are restricted to consenting adults outside immediate or extended family.',
        tone: 'bad',
        badges: ['Blocked'],
      };
    }
    if (!canDatePerson(next.gender, person.gender)) {
      return {
        state: prev,
        ok: false,
        title: 'Dating Blocked',
        msg: `You can't date ${person.name}. In this game: Men date Women, Women date Men.`,
        tone: 'bad',
        badges: ['Blocked'],
      };
    }
  }

  switch (action) {
    case 'call': {
      const lines = [
        `"Heyy what's up?" You and ${first} had a lekker catch-up call!`,
        `"Heyy what's up? Long time!" ${first} sounded excited to hear your voice.`,
        `"Heyy what's up, fam?" You and ${first} talked on the phone for 20 minutes.`,
      ];
      person.status = clampStat(person.status + 4);
      person.respect = clampStat((person.respect ?? 60) + 2);
      recordRelationshipMemory(person, next.age, 'Phone catch-up call');
      person.mood = 'Happy';
      title = `Called ${first}`;
      msg = pick(lines);
      tone = 'good';
      break;
    }
    case 'chat': {
      const chatLines = [
        `You and ${person.name} had a good chat about life and laughed together.`,
        `You sat down with ${person.name} and caught up on everything going on.`,
        `You and ${first} shared stories and vibed together.`,
      ];
      person.status = clampStat(person.status + 5);
      person.loyalty = clampStat((person.loyalty ?? 60) + 3);
      recordRelationshipMemory(person, next.age, 'Heartfelt conversation');
      person.mood = 'Chill';
      title = `Chatted with ${first}`;
      msg = pick(chatLines);
      tone = 'good';
      break;
    }
    case 'compliment': {
      person.status = clampStat(person.status + 8);
      person.affection = clampStat((person.affection ?? 55) + 6);
      person.mood = 'Flattered';
      title = 'Compliment';
      msg = `They blushed! 😊 You gave ${person.name} a genuine compliment.`;
      tone = 'good';
      break;
    }
    case 'insult': {
      person.status = clampStat(person.status - 10);
      person.resentment = clampStat((person.resentment ?? 0) + 12);
      person.respect = clampStat((person.respect ?? 60) - 8);
      person.mood = 'Annoyed';
      title = `Insulted ${first}`;
      msg = `You insulted ${person.name} right to their face! They frowned and pulled away.`;
      tone = 'bad';
      break;
    }
    case 'prank': {
      const pranks = [
        `You swapped ${first}'s sugar with salt and filmed their reaction! It went mini-viral!`,
        `You hid a fake rubber snake in ${first}'s bag — they screamed and jumped sky high!`,
        `You put tape over the TV remote sensor and watched ${first} lose their mind!`,
        `You sent ${first} a fake voice note pretending to be a radio DJ!`,
      ];
      person.status = clampStat(person.status - 5);
      person.resentment = clampStat((person.resentment ?? 0) + 4);
      next.actorFame = clampStat((next.actorFame ?? 0) + 2);
      next.musicFame = clampStat((next.musicFame ?? 0) + 2);
      title = 'Prank Pulled!';
      msg = pick(pranks);
      tone = 'normal';
      badges.push('Fame +2');
      logEffects.push({ label: 'Fame +2', positive: true });
      break;
    }
    case 'sabotage': {
      person.status = clampStat(person.status - 20);
      person.resentment = clampStat((person.resentment ?? 0) + 25);
      person.trust = clampStat((person.trust ?? 50) - 25);
      person.loyalty = clampStat((person.loyalty ?? 50) - 20);
      person.mood = 'Furious';
      next.streetCred = clampStat((next.streetCred ?? 10) + 5);
      title = 'Sabotage!';
      msg = `You sabotaged their job / reputation! Word about your ruthless move spread around town.`;
      tone = 'bad';
      badges.push('Street Rep +5');
      logEffects.push({ label: 'Street Rep +5', positive: true });
      break;
    }
    case 'make_love': {
      const hasBaby = Math.random() < 0.5;
      if (hasBaby) {
        const kidGender: Gender = Math.random() > 0.5 ? 'Female' : 'Male';
        const kidRace: RaceBackground = next.playerRace ?? person.race ?? 'Black';
        const surname =
          next.name.trim().split(/\s+/).slice(1).join(' ') || pick(SA_NAME_POOLS[kidRace].surnames);
        const kidFirst = generateSouthAfricanPersonName({
          gender: kidGender,
          race: kidRace,
          familySurname: surname,
        }).firstName;
        const baby = createDiversePerson({
          id: `c_kid_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          relation: kidGender === 'Female' ? 'Daughter' : 'Son',
          group: 'Kids',
          status: 96,
          health: 95,
          mood: 'Happy',
          gender: kidGender,
          race: kidRace,
          ageOffset: -next.age,
          personality: pick(['Kind', 'Funny', 'Smart', 'Normal']),
          forcedName: `${kidFirst} ${surname}`,
          seed: randInt(1, 20),
          parentName: person.name,
        });
        baby.trust = 90;
        contacts.unshift(baby);
        next.kidsCount = (next.kidsCount ?? 0) + 1;
        next.stats.happiness = clampStat(next.stats.happiness + 20);
        recordRelationshipMemory(person, next.age, `Welcomed baby ${baby.name}`);
        title = 'Baby born!';
        msg = `Baby born! 👶 You and ${person.name} welcomed baby ${baby.name} (${
          kidGender === 'Female' ? 'Girl' : 'Boy'
        })!`;
        tone = 'milestone';
        babyBorn = true;
        badges.push('👶 Baby Born!', 'Happiness +20');
        logEffects.push({ label: 'Baby Born 👶', positive: true });
      } else {
        person.status = clampStat(person.status + 10);
        person.affection = clampStat((person.affection ?? 65) + 10);
        person.mood = 'Happy';
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        title = 'Romantic Moment';
        msg = `You and ${person.name} made love! No baby this time.`;
        tone = 'good';
      }
      break;
    }
    case 'ask_out': {
      const alreadyDating = person.group === 'Partner' && next.partner === person.name;
      if (!alreadyDating) {
        contacts.forEach((c) => {
          if (c.id !== person.id && c.group === 'Partner') {
            c.group = 'Friends';
            c.relation = 'Ex';
            c.isMarried = false;
            c.isEngaged = false;
          }
        });
        next.partner = person.name;
        person.group = 'Partner';
        if (!person.isMarried && !person.isEngaged) {
          person.relation = person.gender === 'Female' ? 'Girlfriend' : 'Boyfriend';
        }
        next.partnersCount = (next.partnersCount ?? 0) + 1;
      }
      person.status = clampStat(person.status + 8);
      person.mood = 'Happy';
      title = 'Dating!';
      msg = `You are now dating ${person.name}! 💘`;
      tone = 'milestone';
      badges.push('Partner: ' + person.name);
      break;
    }
    case 'break_up': {
      const wasPartner = person.group === 'Partner' || next.partner === person.name;
      next.partner = null;
      contacts.forEach((c) => {
        if (c.group === 'Partner') {
          c.group = 'Friends';
          c.relation = 'Ex';
          c.isMarried = false;
          c.isEngaged = false;
        }
      });
      if (wasPartner) {
        person.group = 'Friends';
        person.relation = 'Ex';
        person.isMarried = false;
        person.isEngaged = false;
        person.status = clampStat(person.status - 25);
      } else {
        if (person.relation.toLowerCase() === 'crush') {
          person.relation = 'Friend';
        }
        person.status = clampStat(person.status - 15);
      }
      person.mood = 'Heartbroken';
      next.stats.happiness = clampStat(next.stats.happiness - 30);
      next.crushCooldownMonths = 3;
      title = 'Broke Up';
      msg = `You broke up with ${person.name} (-30 Happiness). Partner is now None.`;
      tone = 'bad';
      badges.push('Partner: None', 'Happiness -30');
      logEffects.push({ label: 'Happiness -30', positive: false });
      break;
    }
    case 'fight': {
      person.status = clampStat(person.status - 15);
      person.mood = 'Angry';
      next.fightsCount = (next.fightsCount ?? 0) + 1;
      title = `Fought ${first}`;
      msg = `You got into a heated fight with ${person.name}! Hands flew and tempers flared.`;
      tone = 'bad';
      break;
    }
    case 'give_gift': {
      if (next.money < 100) {
        return {
          state: prev,
          ok: false,
          title: 'Not Enough Money',
          msg: `You need ${formatRand(100)} to buy a gift for ${person.name}.`,
          tone: 'bad',
          badges: [],
        };
      }
      next.money -= 100;
      person.status = clampStat(person.status + 10);
      person.mood = 'Grateful';
      title = 'Gift Given!';
      msg = `You gave ${person.name} a thoughtful gift worth ${formatRand(100)}!`;
      tone = 'good';
      badges.push(`-${formatRand(100)}`);
      logEffects.push({ label: `Money -${formatRand(100)}`, positive: false });
      break;
    }
    case 'ask_money': {
      const saidYes = Math.random() < 0.5;
      if (saidYes) {
        next.money += 200;
        person.mood = 'Generous';
        title = `${first} Said Yes!`;
        msg = `${person.name} agreed and handed you ${formatRand(200)}!`;
        tone = 'milestone';
        badges.push(`+${formatRand(200)}`);
        logEffects.push({ label: `Money +${formatRand(200)}`, positive: true });
      } else {
        person.status = clampStat(person.status - 5);
        person.mood = 'Annoyed';
        title = `${first} Said No`;
        msg = `${person.name} refused to give you money and looked annoyed.`;
        tone = 'bad';
      }
      break;
    }
  }

  const relDelta = person.status - prevStatus;
  if (relDelta !== 0) {
    const relStr = `Rel ${relDelta > 0 ? `+${relDelta}` : relDelta}%`;
    badges.unshift(relStr);
    logEffects.unshift({ label: relStr, positive: relDelta > 0 });
  }

  const normalizedActionMood = normalizeCharacterMood(person.mood);
  person.mood = normalizedActionMood;
  person.angryMonthsRemaining = normalizedActionMood === 'Angry' ? 3 : 0;
  person.speechLine = getCharacterVoiceLine(person.name, person.personality ?? 'Normal', normalizedActionMood);
  if (!next.npcMoodStates) next.npcMoodStates = {};
  next.npcMoodStates[normalizeNpcKey(person.name)] = {
    mood: normalizedActionMood,
    angryMonthsRemaining: person.angryMonthsRemaining,
  };

  next.contacts = contacts;
  next.logs.push({
    id: `log_bitlife_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}${badges.length > 0 ? ` (${badges.join(', ')})` : ''}`,
    tone,
    effects: logEffects.length > 0 ? logEffects : undefined,
  });

  syncDynamicClass(next);
  syncAchievements(next);

  return {
    state: next,
    ok: true,
    title,
    msg,
    tone,
    badges,
    babyBorn,
  };
}

export function pickRandomDeathCause(age: number): string {
  if (age >= 95) {
    return pick(['Old Age', 'Peaceful Sleep (Old Age)', 'Natural Causes']);
  }
  if (age >= 60) {
    return pick(['Heart Attack', 'Old Age', 'Stroke', 'Car Crash', 'Pneumonia', 'Kidney Failure']);
  }
  if (age >= 18) {
    return pick(['Heart Attack', 'Car Crash', 'Got Shot', 'Fatal Illness', 'Taxi Crash', 'Stroke']);
  }
  return pick(['Fatal Illness', 'Car Crash', 'Heart Defect', 'Severe Accident']);
}

export const BITLIFE_UNIVERSITY_MAJORS = [
  'Psychology',
  'Business',
  'Biology',
  'Computer Science',
  'Law',
  'Medicine',
  'Nursing',
] as const;

export const BITLIFE_COLLEGE_PROGRAMS = [
  'Diploma',
  'Certificate',
  'NQF Courses',
] as const;

export type BitlifeEducationId =
  | 'community_college'
  | 'university'
  | 'graduate_school'
  | 'business_school'
  | 'dental_school'
  | 'law_school'
  | 'medical_school'
  | 'nursing_school'
  | 'pharmacy_school'
  | 'veterinary_school';

export interface BitlifeEducationSchoolDef {
  id: BitlifeEducationId;
  emoji: string;
  title: string;
  subtitle: string;
  cost: number;
  years: number;
  requiresLabel: string;
  requiresUniversity: boolean;
  unlockCourseId?: string;
  unlockQualId?: string;
}

export const BITLIFE_EDUCATION_SCHOOLS: BitlifeEducationSchoolDef[] = [
  {
    id: 'community_college',
    emoji: '🏫',
    title: 'Community College',
    subtitle: 'Take some local classes',
    cost: 8500,
    years: 2,
    requiresLabel: 'High School',
    requiresUniversity: false,
  },
  {
    id: 'university',
    emoji: '🏛️',
    title: 'University',
    subtitle: 'Get a college degree',
    cost: 45000,
    years: 4,
    requiresLabel: 'High School',
    requiresUniversity: false,
  },
  {
    id: 'graduate_school',
    emoji: '🎓',
    title: 'Graduate School',
    subtitle: 'Continue your university focus',
    cost: 55000,
    years: 4,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockCourseId: 'course_education_bed',
  },
  {
    id: 'business_school',
    emoji: '📊',
    title: 'Business School',
    subtitle: 'Study to be a business leader',
    cost: 85000,
    years: 4,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockCourseId: 'course_commerce_ca',
    unlockQualId: 'bsc_bcom_accounting',
  },
  {
    id: 'dental_school',
    emoji: '🦷',
    title: 'Dental School',
    subtitle: 'Study to be a dentist (HPCSA clinical track)',
    cost: 120000,
    years: 5,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockQualId: 'bach_mbchb_medicine',
  },
  {
    id: 'law_school',
    emoji: '⚖️',
    title: 'Law School',
    subtitle: 'Study to be a lawyer',
    cost: 110000,
    years: 4,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockCourseId: 'course_law_llb',
    unlockQualId: 'bach_llb_law',
  },
  {
    id: 'medical_school',
    emoji: '🚑',
    title: 'Medical School (MBChB 6-Yr)',
    subtitle: 'Full 6-Year MBChB to become a Doctor',
    cost: 140000,
    years: 6,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockQualId: 'bach_mbchb_medicine',
  },
  {
    id: 'nursing_school',
    emoji: '🎀',
    title: 'Nursing School',
    subtitle: 'Study to be a registered nurse',
    cost: 60000,
    years: 4,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockCourseId: 'course_nursing',
    unlockQualId: 'bach_bnurs',
  },
  {
    id: 'pharmacy_school',
    emoji: '💊',
    title: 'Pharmacy School',
    subtitle: 'Study BPharm Clinical Pharmacy',
    cost: 95000,
    years: 4,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockQualId: 'bach_bpharm',
  },
  {
    id: 'veterinary_school',
    emoji: '🐱',
    title: 'Veterinary School',
    subtitle: 'Study to be a veterinarian',
    cost: 105000,
    years: 5,
    requiresLabel: 'University Degree',
    requiresUniversity: true,
    unlockCourseId: 'course_agric_ranger',
    unlockQualId: 'bach_agric_vet',
  },
];

export function enrollInBitlifeEducation(
  prev: SimState,
  schoolId: BitlifeEducationId,
  major?: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'You are no longer alive.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Cannot enroll while in prison.' };

  const school = BITLIFE_EDUCATION_SCHOOLS.find((s) => s.id === schoolId);
  if (!school) return { state: prev, ok: false, msg: 'School not found.' };

  if (prev.isStudying && prev.enrolledSchoolId === schoolId) {
    return {
      state: prev,
      ok: false,
      msg: `You are already in Year ${prev.enrolledYear ?? 1} of ${prev.enrolledTotalYears ?? school.years} in ${prev.enrolledSchool ?? school.title}.`,
    };
  }
  if (schoolId === 'community_college' && prev.completedCommunityCollege) {
    return { state: prev, ok: false, msg: 'You already finished Community College!' };
  }
  if (school.requiresUniversity && !prev.universityDegree) {
    return { state: prev, ok: false, msg: 'You need a University degree first!' };
  }
  if (school.requiresUniversity && prev.universityDegree) {
    const degLow = prev.universityDegree.toLowerCase();
    const isHealthOrBio = /mbchb|med|nurs|pharm|dent|bio|chem|phys|sci|agri|vet|health|psych/.test(degLow);
    const isLawOrHum = /law|llb|pol|pub|gov|hist|eng|soc|media|psych|edu|bcom|acc|fin|econ/.test(degLow);
    const isBizTrack = /bcom|bba|acc|fin|econ|market|bus|eng|comp|it|math|data|actuar|law|llb|phys/.test(degLow);
    if (
      (schoolId === 'medical_school' ||
        schoolId === 'dental_school' ||
        schoolId === 'nursing_school' ||
        schoolId === 'pharmacy_school' ||
        schoolId === 'veterinary_school') &&
      !isHealthOrBio
    ) {
      return {
        state: prev,
        ok: false,
        msg: `${school.title} requires a relevant Science, Biology, or Health degree (your degree: ${prev.universityDegree}).`,
      };
    }
    if (schoolId === 'law_school' && !isLawOrHum) {
      return {
        state: prev,
        ok: false,
        msg: `Law School requires a compatible Law, Humanities, or Commerce degree (your degree: ${prev.universityDegree}).`,
      };
    }
    if (schoolId === 'business_school' && !isBizTrack) {
      return {
        state: prev,
        ok: false,
        msg: `Business School requires a compatible Commerce, STEM, or Law degree (your degree: ${prev.universityDegree}).`,
      };
    }
  }
  if (school.requiresUniversity && (prev.completedHigherEd ?? []).includes(schoolId)) {
    return { state: prev, ok: false, msg: `You already completed ${school.title}!` };
  }

  const next: SimState = structuredClone(prev);
  const annualCost = school.cost;
  const yearsTotal = Math.max(1, school.years);

  // Deduct ONLY 1 year tuition on enrolment (real multi-year study!)
  next.money -= annualCost;
  next.stats.smarts = clampStat(next.stats.smarts + 4);

  // Do NOT mark Completed yet — player studies Year 1 of N
  next.isStudying = true;
  next.enrolledSchool = school.title;
  next.enrolledSchoolId = schoolId;
  next.enrolledMajor = schoolId === 'university' ? major || 'Business' : null;
  next.enrolledYear = 1;
  next.enrolledTotalYears = yearsTotal;
  next.yearsRemaining = yearsTotal;
  next.enrolledAnnualCost = annualCost;
  next.enrolledGrades = 50;
  next.enrolledStress = 20;
  next.universityPaymentMethod = 'self';
  next.droppedOutHigherEd = (next.droppedOutHigherEd ?? []).filter((id) => id !== schoolId);

  const agePrefix = formatAgeLabel(next.age, next.months);
  const logText =
    schoolId === 'university'
      ? `${agePrefix}: Enrolled in University (${major || 'Business'}) - Year 1 of ${yearsTotal} (-${formatRand(annualCost)}/year).`
      : `${agePrefix}: Enrolled in ${school.title} - Year 1 of ${yearsTotal} (-${formatRand(annualCost)}/year).`;

  next.logs.push({
    id: `log_ed_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: logText,
    tone: 'milestone',
    effects: [
      { label: `Year 1 Tuition -${formatRand(annualCost)}`, positive: false },
      { label: 'Smarts +4', positive: true },
    ],
  });

  syncDynamicClass(next);
  syncAchievements(next);

  const msg = `Enrolled in ${school.title} - Year 1 of ${yearsTotal} (${formatRand(annualCost)}/year)`;

  return { state: next, ok: true, msg };
}

export interface CustomLifeConfig {
  firstName: string;
  surname: string;
  gender: Gender;
  race: RaceBackground;
  city: string;
  socialClass: SocialClassId;
  isRoyalty: boolean;
  famousParentLabel?: string | null;
  health: number;
  happiness: number;
  smarts: number;
  looks: number;
  startingTraitIds?: StartingTraitId[];
}

export function createCustomLife(config: CustomLifeConfig): SimState {
  const base = createInitialLife();
  const cleanFirst = config.firstName.trim() || (config.gender === 'Female' ? 'Amahle' : 'Thabo');
  const cleanLast = config.surname.trim() || 'Modise';
  const fullName = `${cleanFirst} ${cleanLast}`;
  const skin =
    config.race === 'White'
      ? '#F1C27D'
      : config.race === 'Black'
      ? '#5C3824'
      : '#C68B59';

  const cls = getSocialClassProfile(config.isRoyalty || config.famousParentLabel ? 'RICH' : config.socialClass);
  const startMoney = config.isRoyalty ? 25000000 : config.famousParentLabel ? 150000 : 0;
  const birthplace = config.city.trim() || cls.birthplace;
  const contacts = buildDefaultContacts(1, cleanLast, config.race);
  if (config.famousParentLabel) {
    contacts.unshift({
      id: `c_famous_parent_${Date.now()}`,
      name: `${cleanLast} Senior (${config.famousParentLabel})`,
      relation: 'Famous Parent',
      group: 'Parents',
      status: 92,
      trust: 90,
      ageOffset: 28,
      gender: config.gender === 'Female' ? 'Male' : 'Female',
      race: config.race,
      personality: 'Popular',
      jobTitle: config.famousParentLabel,
    });
  }

  return {
    ...base,
    id: `sim_god_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: fullName,
    gender: config.gender,
    playerRace: config.race,
    city: `${birthplace}, South Africa`,
    birthplace,
    socialClass: config.isRoyalty || config.famousParentLabel ? 'RICH' : config.socialClass,
    birthSocialClass: config.isRoyalty || config.famousParentLabel ? 'RICH' : config.socialClass,
    dynamicClass: config.isRoyalty
      ? 'MILLIONAIRE'
      : config.famousParentLabel || config.socialClass === 'RICH'
      ? 'RICH'
      : config.socialClass === 'MIDDLE'
      ? 'MIDDLE_CLASS'
      : 'BROKE',
    isRoyalty: config.isRoyalty,
    reputation: config.famousParentLabel ? 80 : base.reputation,
    money: startMoney,
    stats: {
      health: clampStat(config.health),
      happiness: clampStat(config.happiness),
      smarts: clampStat(config.smarts),
      looks: clampStat(config.looks),
    },
    appearance: {
      ...base.appearance!,
      skinTone: skin,
      hairStyle: config.gender === 'Female' ? 'long' : 'fade',
    },
    contacts,
    ownedClothing: [...cls.starterClothingIds],
    equippedOutfit: {
      topId:
        cls.starterClothingIds.find((id) => {
          const it = findClothingById(id);
          return it?.category === 'Tops' || it?.category === 'Outerwear';
        }) ?? null,
      bottomsId: cls.starterClothingIds.find((id) => findClothingById(id)?.category === 'Bottoms') ?? null,
      shoesId: cls.starterClothingIds.find((id) => findClothingById(id)?.category === 'Footwear') ?? null,
    },
    pantrySupplies: cls.startPantry,
    crushCooldownMonths: null,
    tiktok: createDefaultTikTokState(fullName),
    toddlerSkills: createInitialToddlerSkills(1, 0),
    sicknessMonthsRemaining: 0,
    schoolProgress: null,
    pendingReportCard: null,
    pendingHighSchoolSelection: null,
    ...(() => {
      const customBt = rollBirthTraits(config.startingTraitIds ?? []);
      return {
        logs: [
          {
            id: `log_0_god_${Date.now()}`,
            age: 1,
            months: 0,
            text: config.isRoyalty
              ? `${formatAgeLabel(1, 0)}: 👑 Born into South African Royalty in ${birthplace}! Royal Trust: ${formatRand(startMoney)}`
              : config.famousParentLabel
              ? `${formatAgeLabel(1, 0)}: ⭐ Born as the child of a famous SA ${config.famousParentLabel} in ${birthplace}! Trust Fund: ${formatRand(startMoney)}`
              : `${formatAgeLabel(1, 0)}: Custom Life created in ${birthplace} (${formatRand(startMoney)}).`,
            tone: 'milestone' as const,
          },
          ...formatBirthTraitsLog(customBt, birthplace).map((txt, i) => ({
            id: `log_0_trait_${Date.now()}_${i}`,
            age: 1,
            months: 0,
            text: `${formatAgeLabel(1, 0)}: 🧬 ${txt}`,
            tone: customBt.addictionProneness >= 70 && i > 0 ? ('bad' as const) : ('normal' as const),
          })),
        ],
        addictionProneness: customBt.addictionProneness,
        anger: customBt.anger,
        luck: customBt.luck,
        willpower: customBt.willpower,
        charisma: customBt.charisma,
        startingTraitIds: customBt.startingTraitIds,
      };
    })(),
  };
}

function generateSixClassmates(playerAge: number): SocialPerson[] {
  const bios = [
    'Always brings an extra pen and energy drink to 8am lectures.',
    'Lives at the campus library during exam week.',
    'Knows every party promoter from Hatfield to Braamfontein.',
    'Top of the tutorial group and always willing to trade notes.',
    'Runs a side hustle selling sneakers between lectures.',
    'Super competitive on assignments but secretly very loyal.',
  ];
  const personalities: PersonPersonality[] = ['Funny', 'Smart', 'Popular', 'Kind', 'Street Smart', 'Shy'];
  const list: SocialPerson[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < 6; i++) {
    const gender: Gender = i % 2 === 0 ? 'Female' : 'Male';
    let gen = generateSouthAfricanPersonName({ gender, allowInternational: true });
    let guard = 0;
    while (usedNames.has(gen.fullName) && guard < 12) {
      gen = generateSouthAfricanPersonName({ gender, allowInternational: true });
      guard++;
    }
    usedNames.add(gen.fullName);
    const offset = randInt(0, 2);
    list.push({
      id: `classmate_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
      name: gen.fullName,
      relation: 'Classmate',
      group: 'Friends',
      status: randInt(38, 66),
      health: randInt(78, 98),
      mood: pick(['Chill', 'Stressed', 'Happy', 'Hyped']),
      alive: true,
      gender,
      race: gen.race,
      ageOffset: offset,
      personality: personalities[i % personalities.length],
      bio: `${bios[i % bios.length]} (Age ${playerAge + offset})`,
      traits: {
        smartness: randInt(52, 96),
        kindness: randInt(40, 92),
        aggression: randInt(15, 65),
      },
      looks: randInt(45, 95),
      isClassmate: true,
      originCountry: gen.originCountry,
      isInternational: gen.isInternational,
    });
  }
  return list;
}

export function startCollegeOrUniversity(
  prev: SimState,
  type: 'university' | 'college',
  programName: string
): SimState {
  const sched = checkScheduleCompatibility(prev.job?.hoursPerWeek ?? 0, 'full_time_university');
  if (!sched.allowed) {
    const blockedState: SimState = structuredClone(prev);
    const agePrefix = formatAgeLabel(blockedState.age, blockedState.months);
    blockedState.logs.push({
      id: `log_sched_${Date.now()}`,
      age: blockedState.age,
      months: blockedState.months,
      text: `${agePrefix}: ⚠️ ${sched.reason}`,
      tone: 'bad',
    });
    return blockedState;
  }
  const next: SimState = structuredClone(prev);
  next.pendingHighSchoolGrad = false;
  next.pendingCollegeLifeMenu = false;

  const tuition = type === 'university' ? 12000 : 5500;
  if (next.money >= tuition) {
    next.money -= tuition;
  }

  // Keep older classmates in contacts (carry-over!) but mark new batch as active Classmates
  const existingContacts = ensureContacts(next).map((c) =>
    c.isClassmate ? { ...c, isClassmate: false } : c
  );
  const newClassmates = generateSixClassmates(next.age);
  next.contacts = [...existingContacts, ...newClassmates];

  const institution =
    type === 'university'
      ? pick(['University of Pretoria', 'Wits University', 'UCT', 'University of Johannesburg'])
      : pick(['Tshwane TVET College', 'Central Johannesburg College', 'Boston City Campus']);

  next.collegeState = {
    type,
    programName,
    institution,
    clicksDone: 0,
    totalClicks: type === 'university' ? 8 : 4,
  };

  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_start_ed_${Date.now()}`,
    age: next.age,
    months: next.months,
    text:
      type === 'university'
        ? `${agePrefix} - I started University (${programName} at ${institution})`
        : `${agePrefix} - I started College (${programName} at ${institution})`,
    tone: 'milestone',
  });

  syncDynamicClass(next);
  return next;
}

export function resolveHighSchoolSkipOrGap(
  prev: SimState,
  mode: 'skip' | 'gap'
): SimState {
  const next: SimState = structuredClone(prev);
  next.pendingHighSchoolGrad = false;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (mode === 'gap') {
    next.stats.happiness = clampStat(next.stats.happiness + 5);
    next.logs.push({
      id: `log_gap_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix} - Took a Gap Year after High School to figure out my next move! (+5 Happiness)`,
      tone: 'good',
    });
  } else {
    next.logs.push({
      id: `log_skip_ed_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix} - Skipped University & College to go straight to work! 💼`,
      tone: 'normal',
    });
  }
  return next;
}

export function performCollegeLifeMenuAction(
  prev: SimState,
  action: 'study' | 'party' | 'skip' | 'hangout' | 'dropout'
): { state: SimState; msg: string } {
  const next: SimState = structuredClone(prev);
  next.pendingCollegeLifeMenu = false;
  const cs = next.collegeState;
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';

  if (action === 'study') {
    next.stats.smarts = clampStat(next.stats.smarts + 4);
    next.stats.happiness = clampStat(next.stats.happiness - 2);
    msg = `Hit the library hard for ${cs?.programName ?? 'class'} (+4 Smarts, -2 Happiness).`;
  } else if (action === 'party') {
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    next.stats.smarts = clampStat(next.stats.smarts - 2);
    msg = `Turned up at the Hatfield campus party! (+8 Happiness, -2 Smarts).`;
  } else if (action === 'hangout') {
    next.stats.happiness = clampStat(next.stats.happiness + 5);
    next.contacts = ensureContacts(next).map((c) =>
      c.isClassmate ? { ...c, status: clampStat(c.status + 6) } : c
    );
    msg = `Hung out between lectures with your 6 classmates (+6 Rel with all classmates, +5 Happiness).`;
  } else if (action === 'skip') {
    next.stats.happiness = clampStat(next.stats.happiness + 4);
    next.stats.smarts = clampStat(next.stats.smarts - 1);
    msg = `Skipped lectures to sleep in and watch Netflix (+4 Happiness, -1 Smarts).`;
  } else if (action === 'dropout') {
    const label = cs?.type === 'university' ? 'University' : 'College';
    next.collegeState = null;
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    msg = `Dropped out of ${label} (${cs?.programName ?? ''}).`;
  }

  next.logs.push({
    id: `log_clm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone: action === 'dropout' ? 'bad' : 'good',
  });

  return { state: next, msg };
}

export type ClassmateActionId =
  | 'chat'
  | 'study'
  | 'party'
  | 'cheat'
  | 'ask_out'
  | 'fight'
  | 'compliment';

export function performClassmateAction(
  prev: SimState,
  personId: string,
  action: ClassmateActionId
): {
  state: SimState;
  ok: boolean;
  title: string;
  msg: string;
  tone: 'good' | 'bad' | 'milestone' | 'normal';
  badges: string[];
} {
  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const idx = contacts.findIndex((c) => c.id === personId);
  if (idx === -1) {
    return { state: prev, ok: false, title: 'Classmate', msg: 'Classmate not found.', tone: 'normal', badges: [] };
  }

  const person = contacts[idx];
  const prevStatus = person.status;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const badges: string[] = [];
  const logEffects: EffectBadge[] = [];
  let title = person.name;
  let msg = '';
  let tone: 'good' | 'bad' | 'milestone' | 'normal' = 'good';

  if (action === 'chat') {
    const lines = [
      'Bro that exam was hard!',
      'Did you actually read chapter 7 or are we winging it?',
      'Campus Wi-Fi went down right before my upload!',
      'Let us grab kotas after this lecture!',
    ];
    person.status = clampStat(person.status + 5);
    title = `Chatting with ${person.name}`;
    msg = `${person.name}: "${pick(lines)}"`;
    tone = 'good';
  } else if (action === 'study') {
    next.stats.smarts = clampStat(next.stats.smarts + 3);
    person.status = clampStat(person.status + 5);
    badges.push('Smarts +3');
    logEffects.push({ label: 'Smarts +3', positive: true });
    title = 'Studied Together';
    msg = `You and ${person.name} shared notes and crushed past papers!`;
    tone = 'good';
  } else if (action === 'party') {
    next.stats.happiness = clampStat(next.stats.happiness + 10);
    next.stats.smarts = clampStat(next.stats.smarts - 2);
    person.status = clampStat(person.status + 8);
    badges.push('Happiness +10', 'Smarts -2');
    logEffects.push(
      { label: 'Happiness +10', positive: true },
      { label: 'Smarts -2', positive: false }
    );
    title = 'Campus Party';
    msg = `You and ${person.name} danced all night at the student res party!`;
    tone = 'good';
  } else if (action === 'cheat') {
    if (Math.random() < 0.5) {
      next.stats.smarts = clampStat(next.stats.smarts - 10);
      person.status = clampStat(person.status - 10);
      badges.push('Smarts -10');
      logEffects.push({ label: 'Smarts -10', positive: false });
      title = 'You got caught!';
      msg = `You got caught! The lecturer spotted you copying off ${person.name} and tore up your script.`;
      tone = 'bad';
    } else {
      next.stats.smarts = clampStat(next.stats.smarts + 5);
      badges.push('Smarts +5');
      logEffects.push({ label: 'Smarts +5', positive: true });
      title = 'Clean Cheat!';
      msg = `You copied ${person.name}'s answers without getting caught and aced the test!`;
      tone = 'milestone';
    }
  } else if (action === 'ask_out') {
    const targetAge = getContactAge(person, next.age);
    if (isCloseFamilyRelation(person) || next.age < 18 || targetAge < 18) {
      return {
        state: prev,
        ok: false,
        title: 'Action Blocked',
        msg: 'Romance is restricted to consenting adults outside immediate or extended family.',
        tone: 'bad',
        badges: ['Blocked'],
      };
    }
    if (!canDatePerson(next.gender, person.gender)) {
      return {
        state: prev,
        ok: false,
        title: 'Dating Blocked',
        msg: `You can't date ${person.name}. In this game: Men date Women, Women date Men.`,
        tone: 'bad',
        badges: ['Blocked'],
      };
    }
    if (next.partner && next.partner !== person.name) {
      return {
        state: prev,
        ok: false,
        title: 'Already Dating',
        msg: `You are already dating ${next.partner}. Break up first before asking out ${person.name}.`,
        tone: 'bad',
        badges: [],
      };
    }
    person.group = 'Partner';
    person.relation = person.gender === 'Female' ? 'Girlfriend' : 'Boyfriend';
    person.status = clampStat(Math.max(person.status + 12, 72));
    next.partner = person.name;
    next.partnersCount = (next.partnersCount ?? 0) + 1;
    next.stats.happiness = clampStat(next.stats.happiness + 12);
    badges.push('Happiness +12');
    logEffects.push({ label: 'Happiness +12', positive: true });
    title = 'New Relationship!';
    msg = `You are now dating ${person.name}! ❤️`;
    tone = 'milestone';
  } else if (action === 'fight') {
    person.status = clampStat(person.status - 15);
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    badges.push('Happiness -6');
    logEffects.push({ label: 'Happiness -6', positive: false });
    title = 'Campus Fight!';
    msg = `You traded punches with ${person.name} outside the lecture hall!`;
    tone = 'bad';
  } else if (action === 'compliment') {
    person.status = clampStat(person.status + 8);
    next.stats.happiness = clampStat(next.stats.happiness + 3);
    badges.push('Happiness +3');
    logEffects.push({ label: 'Happiness +3', positive: true });
    title = 'Complimented';
    msg = `You complimented ${person.name}'s outfit and they beamed with a huge smile!`;
    tone = 'good';
  }

  const relDelta = person.status - prevStatus;
  if (relDelta !== 0) {
    const relLabel = `Rel ${relDelta > 0 ? `+${relDelta}` : relDelta}%`;
    badges.unshift(relLabel);
    logEffects.unshift({ label: relLabel, positive: relDelta > 0 });
  }

  next.contacts = contacts;
  next.logs.push({
    id: `log_cm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone,
    effects: logEffects.length > 0 ? logEffects : undefined,
  });

  syncAchievements(next);
  return { state: next, ok: true, title, msg, tone, badges };
}

export function dismissPendingChoice(prev: SimState, logId: string): SimState {
  const next: SimState = structuredClone(prev);
  const target = next.logs.find((l) => l.id === logId && l.pendingChoice);
  if (!target) return prev;
  target.pendingChoice = undefined;
  return next;
}

export function resolveAttackMove(
  prev: SimState,
  move: string,
  targetPart: string
): { state: SimState; title: string; msg: string; tone: 'good' | 'bad' } {
  const next: SimState = structuredClone(prev);
  const enc = next.pendingAttackEncounter;
  next.pendingAttackEncounter = null;
  const targetName = enc?.targetName ?? 'your classmate';
  const pronoun = enc?.targetGender === 'Female' ? 'her' : 'him';
  const verbPast =
    move === 'Pound'
      ? 'pounded'
      : move === 'Slap'
      ? 'slapped'
      : move === 'Headbutt'
      ? 'headbutted'
      : move === 'Uppercut'
      ? 'uppercut'
      : 'roundhouse kicked';
  const cleanPart = targetPart.replace(/^(Her|His)\s+/i, '').toLowerCase();
  const success = Math.random() < 0.72;
  const agePrefix = formatAgeLabel(next.age, next.months);

  let msg = '';
  let title = '';
  let tone: 'good' | 'bad' = 'good';

  if (success) {
    next.stats.happiness = clampStat(next.stats.happiness + 6);
    next.stats.health = clampStat(next.stats.health - 3);
    next.violenceLevel = (next.violenceLevel ?? 0) + 1;
    next.fightsCount = (next.fightsCount ?? 0) + 1;
    next.karma = clampStat((next.karma ?? 50) - 6);
    title = 'Attack Landed!';
    msg = `You ${verbPast} your classmate's ${cleanPart}! Then pummeled ${pronoun} until the teacher pulled you off! (+6 Happiness, -3 Health)`;
    tone = 'good';
  } else {
    next.stats.health = clampStat(next.stats.health - 12);
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    next.fightsCount = (next.fightsCount ?? 0) + 1;
    title = 'Countered!';
    msg = `You swung a ${move.toLowerCase()} at ${targetName}'s ${cleanPart}, missed, and caught an elbow back! (-12 Health, -6 Happiness)`;
    tone = 'bad';
  }

  next.logs.push({
    id: `log_atk_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone,
  });
  return { state: next, title, msg, tone };
}

export function ensureSchoolTeachers(sim: SimState) {
  if (sim.schoolTeachers && sim.schoolTeachers.length > 0) return sim.schoolTeachers;
  return [
    { id: 't_principal', name: 'Principal Dlamini', role: 'Principal', emoji: '👩‍🏫', relation: 60 },
    { id: 't_math', name: 'Mr. van der Merwe', role: 'Mathematics Teacher', emoji: '👨‍🏫', relation: 58 },
    { id: 't_sci', name: 'Ms. Naidoo', role: 'Natural Science Teacher', emoji: '👩‍🔬', relation: 64 },
    { id: 't_eng', name: 'Mrs. Nkosi', role: 'English Teacher', emoji: '📚', relation: 66 },
    { id: 't_coach', name: 'Coach Benni', role: 'Sports Coach', emoji: '⚽', relation: 70 },
  ];
}

export function interactWithTeacher(
  prev: SimState,
  teacherId: string,
  action: 'compliment' | 'insult' | 'help'
): { state: SimState; msg: string; tone: 'good' | 'bad' } {
  const next: SimState = structuredClone(prev);
  const teachers = ensureSchoolTeachers(next).map((t) => ({ ...t }));
  const foundInList = teachers.find((item) => item.id === teacherId);
  const gradeTeacher = next.schoolProgress?.teacher;
  const isActiveGradeTeacher =
    Boolean(gradeTeacher) &&
    (teacherId === 'active_grade_teacher' || teacherId === gradeTeacher?.id);

  let t = foundInList;
  if (!t && isActiveGradeTeacher && gradeTeacher) {
    t = {
      id: 'active_grade_teacher',
      name: gradeTeacher.name,
      role: `Grade ${next.schoolProgress?.currentGrade ?? 1} Teacher`,
      emoji: gradeTeacher.emoji,
      relation: gradeTeacher.remembersNaughty ? 40 : 65,
    };
  }
  if (!t) return { state: prev, msg: 'Teacher not found.', tone: 'bad' };

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: 'good' | 'bad' = 'good';

  if (action === 'compliment') {
    t.relation = clampStat(t.relation + 10);
    next.schoolBonus = Math.min(35, (next.schoolBonus ?? 0) + 3);
    next.stats.happiness = clampStat(next.stats.happiness + 3);
    if (next.schoolProgress) {
      next.schoolProgress.studyBoostThisGrade = Math.min(30, next.schoolProgress.studyBoostThisGrade + 2);
      if (t.id === next.schoolProgress.teacher.id || isActiveGradeTeacher) {
        next.schoolProgress.teacher.mood = 'Happy';
      }
    }
    msg = `You complimented ${t.name} (${t.role}). They beamed with pride! (+10% Respect, Grades up)`;
    tone = 'good';
  } else if (action === 'help') {
    t.relation = clampStat(t.relation + 5);
    next.stats.smarts = clampStat(next.stats.smarts + 4);
    next.schoolBonus = Math.min(35, (next.schoolBonus ?? 0) + 5);
    if (next.schoolProgress) {
      next.schoolProgress.studyBoostThisGrade = Math.min(30, next.schoolProgress.studyBoostThisGrade + 4);
      if (t.id === next.schoolProgress.teacher.id || isActiveGradeTeacher) {
        next.schoolProgress.teacher.mood = 'Happy';
      }
    }
    msg = `${t.name} stayed after class to tutor you! (+4 Smarts, Grades +5%)`;
    tone = 'good';
  } else {
    t.relation = clampStat(t.relation - 18);
    next.schoolBonus = Math.max(-35, (next.schoolBonus ?? 0) - 5);
    next.stats.happiness = clampStat(next.stats.happiness - 3);
    next.schoolTroublePending = true;
    if (next.schoolProgress) {
      next.schoolProgress.naughtyActionsThisGrade += 1;
      next.schoolProgress.teacher.naughtyCount += 1;
      next.schoolProgress.teacher.remembersNaughty = true;
      next.schoolProgress.teacher.mood = 'Angry';
    }
    next.officeStates = ensureOfficeStates(next);
    next.officeStates.principal.mood = 'Angry';
    next.officeStates.principal.lastMemory = `Sent to the Principal's Office for insulting ${t.name}!`;
    msg = `You insulted ${t.name} in front of the class! Sent straight to the Principal's Office (-18% Respect).`;
    tone = 'bad';
  }

  next.schoolTeachers = teachers;
  next.logs.push({
    id: `log_teach_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone,
  });
  return { state: next, msg, tone };
}

export function visitSchoolNurse(prev: SimState): { state: SimState; msg: string; tone: 'good' | 'normal' } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: 'good' | 'normal' = 'good';

  if (next.activeSickness) {
    const cured = next.activeSickness;
    next.activeSickness = null;
    next.sicknessMonthsRemaining = 0;
    next.stats.health = clampStat(next.stats.health + 14);
    next.stats.happiness = clampStat(next.stats.happiness + 5);
    msg = `The school nurse treated your ${cured}! You feel much better (+14 Health). 🩺`;
    tone = 'good';
  } else {
    next.stats.health = clampStat(next.stats.health + 4);
    msg = 'The school nurse gave you an ice pack and a quick check-up (+4 Health). 🩹';
    tone = 'normal';
  }

  next.logs.push({
    id: `log_nurse_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone,
  });
  return { state: next, msg, tone };
}

export function studyHarderAtSchool(prev: SimState): { state: SimState; msg: string } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.stats.smarts = clampStat(next.stats.smarts + 5);
  next.stats.health = clampStat(next.stats.health - 2);
  next.schoolBonus = Math.min(35, (next.schoolBonus ?? 0) + 6);
  if (next.schoolProgress) {
    next.schoolProgress.studyBoostThisGrade = Math.min(30, next.schoolProgress.studyBoostThisGrade + 5);
  }
  const msg = 'You studied extra hard after school! (+5 Smarts, -2 Health, Grades boosted) 📚';
  next.logs.push({
    id: `log_sh_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone: 'good',
  });
  return { state: next, msg };
}

export function changePlayerSchool(
  prev: SimState,
  newSchoolName: string,
  schoolType: 'Public' | 'Private'
): { state: SimState; agreed: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const agreed = schoolType === 'Public' || next.socialClass !== 'BROKE' || Math.random() < 0.72;

  if (agreed) {
    if (next.age <= 12) next.primarySchool = newSchoolName;
    else next.highSchool = newSchoolName;
    next.schoolType = schoolType;
    next.stats.happiness = clampStat(next.stats.happiness + 6);
    next.schoolTeachers = undefined;
    const msg = `Your father agreed to transfer you to ${newSchoolName} (${schoolType} School)!`;
    next.logs.push({
      id: `log_chg_sch_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix} - ${msg}`,
      tone: 'good',
    });
    return { state: next, agreed: true, msg };
  }

  next.stats.happiness = clampStat(next.stats.happiness - 5);
  const msg = `Your parents couldn't afford the fees for ${newSchoolName} right now.`;
  next.logs.push({
    id: `log_chg_sch_no_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone: 'bad',
  });
  return { state: next, agreed: false, msg };
}

export function dropOutOfSchool(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 14) {
    return { state: prev, ok: false, msg: 'You must be at least 14 years old to legally drop out of school!' };
  }
  const next: SimState = structuredClone(prev);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.schoolDroppedOut = true;
  next.droppedOutAge = next.age;
  next.matricTier = 'FAILED';
  next.stats.happiness = clampStat(next.stats.happiness + 4);
  const msg = 'You walked out of the gate and dropped out of school! 🚪';
  next.logs.push({
    id: `log_drop_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - ${msg}`,
    tone: 'bad',
  });
  return { state: next, ok: true, msg };
}

export function ensureSchoolClassmates(prev: SimState): SimState {
  const contacts = ensureContacts(prev);
  const existing = contacts.filter((c) => c.isClassmate || c.group === 'Friends');
  if (existing.length >= 4) {
    if (!prev.contacts) return { ...prev, contacts };
    return prev;
  }
  const next: SimState = structuredClone(prev);
  const batch = generateSixClassmates(next.age);
  next.contacts = [...ensureContacts(next), ...batch];
  return next;
}

export interface FreelanceGigDef {
  id: string;
  title: string;
  emoji: string;
  defaultRate: number;
  minRate: number;
  maxRate: number;
}

export const FREELANCE_GIGS_LIST: FreelanceGigDef[] = [
  { id: 'handyman', title: 'Handyman', emoji: '🔧', defaultRate: 20, minRate: 12, maxRate: 35 },
  { id: 'tutor', title: 'Tutor', emoji: '📚', defaultRate: 15, minRate: 10, maxRate: 28 },
  { id: 'caretaker', title: 'Caretaker', emoji: '🧹', defaultRate: 10, minRate: 6, maxRate: 20 },
  { id: 'lawn_mower', title: 'Lawn Mower', emoji: '🌿', defaultRate: 10, minRate: 6, maxRate: 18 },
  { id: 'babysitter', title: 'Babysitter', emoji: '👶', defaultRate: 8, minRate: 5, maxRate: 16 },
  { id: 'dog_walker', title: 'Dog Walker', emoji: '🐕', defaultRate: 8, minRate: 5, maxRate: 15 },
  { id: 'pet_sitter', title: 'Pet Sitter', emoji: '🐈', defaultRate: 8, minRate: 5, maxRate: 15 },
];

export function postFreelanceGigAd(
  prev: SimState,
  gig: FreelanceGigDef,
  hourlyRate: number
): { state: SimState; msg: string } {
  const next: SimState = structuredClone(prev);
  next.pendingFreelanceGig = {
    id: gig.id,
    title: gig.title,
    hourlyRate,
  };
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `You posted a ${gig.title} ad at ${formatRand(hourlyRate)}/hour! Tap + Age to see who hires you.`;
  next.logs.push({
    id: `log_gig_ad_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix} - 📣 Posted a ${gig.title} ad at ${formatRand(hourlyRate)}/hour.`,
    tone: 'good',
  });
  return { state: next, msg };
}

// ==========================================
// 100 QUALIFICATIONS, SHOPPING & GROCERIES, RELOCATION & WORK/SPORTS PEOPLE
// ==========================================

export function enrollInQualification(
  prev: SimState,
  qualId: string,
  studyMode: StudyCommitmentMode = 'part_time_evening'
): { state: SimState; ok: boolean; msg: string } {
  const qual = getQualificationById(qualId);
  if (!qual) return { state: prev, ok: false, msg: 'Qualification not found.' };
  const sched = checkScheduleCompatibility(prev.job?.hoursPerWeek ?? 0, studyMode);
  if (!sched.allowed) {
    return { state: prev, ok: false, msg: sched.reason ?? '168-Hour Schedule Conflict: switch to Part-Time Evening or resign from full-time work.' };
  }
  const elig = checkQualificationEligibility(qual, {
    age: prev.age,
    smarts: prev.stats.smarts,
    matricTier: prev.matricTier,
    completedIds: prev.completedQualifications ?? [],
    hasActiveCourse: Boolean(prev.activeCourse),
    inPrison: Boolean(prev.prison?.inPrison),
  });
  if (!elig.eligible) {
    return { state: prev, ok: false, msg: elig.reason ?? 'Not eligible for this qualification.' };
  }

  const vatRate = prev.worldState?.government.policies.vatRate ?? 0.15;
  const totalCost = qual.cost;
  if (prev.money < totalCost) {
    return { state: prev, ok: false, msg: `Need ${formatRand(totalCost)} tuition (incl. ${Math.round(vatRate * 100)}% VAT benchmark).` };
  }

  const next: SimState = structuredClone(prev);
  next.money -= totalCost;
  next.studyMode = studyMode;
  next.activeCourse = {
    courseId: qual.id,
    qualificationId: qual.id,
    name: qual.name,
    monthsCompleted: 0,
    durationMonths: qual.durationMonths,
  };
  next.weeklyTimeBudget = computeWeeklyTimeBudget({
    age: next.age,
    jobHoursPerWeek: next.job?.hoursPerWeek ?? 0,
    studyMode,
    prison: Boolean(next.prison?.inPrison),
  });
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Education', `Tuition: ${qual.name}`, -totalCost, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_qual_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🎓 Enrolled in NQF-${qual.nqfLevel} ${qual.name} at ${qual.institution} (${formatRand(totalCost)}, ${qual.durationMonths} mo).`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: `Enrolled in ${qual.name} (${qual.durationMonths} months)! Tap Study or +6 MONTHS.`,
  };
}

export function buyClothingItem(
  prev: SimState,
  item: ClothingItemDef
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  const worldMods = prev.worldState ? computeWorldModifiers(prev.worldState) : null;
  const netPrice = Math.round(item.price * (worldMods?.groceryCostMultiplier ?? 1));
  const vatRate = prev.worldState?.government.policies.vatRate ?? 0.15;
  const vatInfo = calculateVatBreakdown(netPrice, vatRate);

  if (prev.money < vatInfo.totalWithVat) {
    return { state: prev, ok: false, msg: `Need ${formatRand(vatInfo.totalWithVat)} incl. VAT.` };
  }

  const next: SimState = structuredClone(prev);
  next.money -= vatInfo.totalWithVat;
  next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + vatInfo.vatAmount;
  next.ownedClothing = Array.from(new Set([...(next.ownedClothing ?? []), item.id]));
  const spec = getClothingVisualSpec(item);
  const slotKey: keyof EquippedOutfit =
    spec.slot === 'hat'
      ? 'hatId'
      : spec.slot === 'top'
      ? 'topId'
      : spec.slot === 'bottoms'
      ? 'bottomsId'
      : spec.slot === 'shoes'
      ? 'shoesId'
      : spec.slot === 'glasses'
      ? 'glassesId'
      : 'accessoryId';
  next.equippedOutfit = { ...(next.equippedOutfit ?? {}), [slotKey]: item.id };
  next.stats.looks = clampStat(next.stats.looks + item.looksBoost);
  next.stats.happiness = clampStat(next.stats.happiness + item.happinessBoost);
  if (item.fameBoost) {
    next.actorFame = clampStat((next.actorFame ?? 0) + item.fameBoost);
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_cloth_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 👕 Bought & put on ${item.name} (${item.storeOrBrand}) for ${formatRand(vatInfo.totalWithVat)} incl. VAT (+${item.looksBoost} Looks).`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: `Bought & wearing ${item.name} (${formatRand(vatInfo.totalWithVat)} incl. ${formatRand(vatInfo.vatAmount)} VAT)! Looks +${item.looksBoost}`,
  };
}

export function equipClothingItem(
  prev: SimState,
  item: ClothingItemDef
): { state: SimState; msg: string } {
  if (!prev.alive) return { state: prev, msg: 'Start a new life first.' };
  const owned = new Set(prev.ownedClothing ?? []);
  if (!owned.has(item.id)) {
    return { state: prev, msg: `Buy ${item.name} first to wear it.` };
  }
  const spec = getClothingVisualSpec(item);
  const slotKey: keyof EquippedOutfit =
    spec.slot === 'hat'
      ? 'hatId'
      : spec.slot === 'top'
      ? 'topId'
      : spec.slot === 'bottoms'
      ? 'bottomsId'
      : spec.slot === 'shoes'
      ? 'shoesId'
      : spec.slot === 'glasses'
      ? 'glassesId'
      : 'accessoryId';

  const next: SimState = structuredClone(prev);
  const current = next.equippedOutfit?.[slotKey];
  const isRemoving = current === item.id;
  next.equippedOutfit = {
    ...(next.equippedOutfit ?? {}),
    [slotKey]: isRemoving ? null : item.id,
  };
  return {
    state: next,
    msg: isRemoving ? `Took off ${item.name}.` : `Now wearing ${item.name}! 👟✨`,
  };
}

export function getEquippedVisuals(
  sim: Pick<SimState, 'equippedOutfit' | 'ownedClothing' | 'age' | 'careerWorldMetrics' | 'prison' | 'job' | 'schoolDroppedOut'>
): EquippedVisuals {
  const out: EquippedVisuals = {};
  if (sim.prison?.inPrison) return out;
  const outfit = sim.equippedOutfit ?? {};

  const assignFromId = (slot: OutfitSlot, itemId?: string | null) => {
    if (!itemId) return;
    const found = findClothingById(itemId);
    if (found) {
      out[slot] = getClothingVisualSpec(found);
    }
  };

  assignFromId('hat', outfit.hatId);
  assignFromId('top', outfit.topId);
  assignFromId('bottoms', outfit.bottomsId);
  assignFromId('shoes', outfit.shoesId);
  assignFromId('accessory', outfit.accessoryId);
  assignFromId('glasses', outfit.glassesId);

  // School uniform default for learners aged 6-18 if no explicit streetwear/luxury top equipped
  if (!out.top && sim.age >= 6 && sim.age <= 18 && !sim.schoolDroppedOut) {
    const uni = findClothingById('cl_street_school_uniform');
    if (uni) out.top = getClothingVisualSpec(uni);
  }

  return out;
}

export function buyGroceryItem(
  prev: SimState,
  store: GroceryStoreDef,
  item: GroceryItemDef
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  const worldMods = prev.worldState ? computeWorldModifiers(prev.worldState) : null;
  const scaled = Math.round(item.price * (worldMods?.groceryCostMultiplier ?? 1));
  const vatRate = prev.worldState?.government.policies.vatRate ?? 0.15;
  const vatInfo = calculateVatBreakdown(scaled, vatRate);

  if (prev.money < vatInfo.totalWithVat) {
    return { state: prev, ok: false, msg: `Need ${formatRand(vatInfo.totalWithVat)} at ${store.name}.` };
  }

  const next: SimState = structuredClone(prev);
  next.money -= vatInfo.totalWithVat;
  next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + vatInfo.vatAmount;
  next.pantrySupplies = (next.pantrySupplies ?? 0) + item.pantryUnits;
  next.stats.health = clampStat(next.stats.health + item.healthBoost);
  next.stats.happiness = clampStat(next.stats.happiness + item.happinessBoost);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_groc_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${store.emoji} Shopped at ${store.name}: ${item.name} (${formatRand(vatInfo.totalWithVat)} incl. VAT, +${item.healthBoost} Health).`,
    tone: 'good',
  });
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: `Bought ${item.name} at ${store.name} for ${formatRand(vatInfo.totalWithVat)}! Pantry: ${next.pantrySupplies}`,
  };
}

export function relocatePlayerLocation(
  prev: SimState,
  locationId: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Cannot relocate while imprisoned.' };
  const movingFee = prev.age >= 18 ? 1500 : 0;
  if (prev.money < movingFee) {
    return { state: prev, ok: false, msg: `Need ${formatRand(movingFee)} for provincial relocation transport.` };
  }
  const next: SimState = structuredClone(prev);
  const ws = next.worldState ?? createInitialWorldState({ seed: next.id, cityName: next.birthplace });
  const moved = relocatePlayerInWorld(ws, locationId);
  next.worldState = moved.world;
  next.money -= movingFee;
  next.birthplace = moved.cityLabel.split(',')[0];
  next.city = `${moved.cityLabel}, South Africa`;
  next.stats.happiness = clampStat(next.stats.happiness + 6);
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_move_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🧳 Relocated to ${moved.cityLabel}${movingFee > 0 ? ` (-${formatRand(movingFee)})` : ''}!`,
    tone: 'milestone',
  });
  syncDynamicClass(next);
  return { state: next, ok: true, msg: `Moved to ${moved.cityLabel}!` };
}

export function interactWithCoworker(
  prev: SimState,
  coworkerIndex: number,
  action: 'chat' | 'compliment' | 'gossip' | 'prank' | 'ask_out'
): { state: SimState; ok: boolean; msg: string; tone: 'good' | 'bad' | 'milestone' } {
  if (!prev.job || !prev.coworkers || !prev.coworkers[coworkerIndex]) {
    return { state: prev, ok: false, msg: 'Coworker not found.', tone: 'bad' };
  }
  const next: SimState = structuredClone(prev);
  const cw = next.coworkers![coworkerIndex];
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: 'good' | 'bad' | 'milestone' = 'good';

  if (action === 'chat') {
    cw.relation = clampStat(cw.relation + 6);
    next.stats.happiness = clampStat(next.stats.happiness + 4);
    msg = `Grabbed coffee with ${cw.name} (${cw.role}) in the breakroom (+6% Relation, +4 Happy).`;
  } else if (action === 'compliment') {
    cw.relation = clampStat(cw.relation + 9);
    next.reputation = clampStat((next.reputation ?? 50) + 3);
    msg = `Praised ${cw.name}'s work on the last shift — they smiled warmly (+9% Relation).`;
  } else if (action === 'gossip') {
    cw.relation = clampStat(cw.relation + 3);
    next.workPerformance = clampStat((next.workPerformance ?? 65) - 2);
    msg = `Shared office tea with ${cw.name} about ${next.bossName ?? 'the boss'} (+3% Relation, -2% Perf).`;
  } else if (action === 'prank') {
    cw.relation = clampStat(cw.relation - 8);
    next.stats.happiness = clampStat(next.stats.happiness + 7);
    msg = `Taped over ${cw.name}'s mouse sensor — hilarious office moment! (-8% Relation, +7 Happy)`;
    tone = 'bad';
  } else if (action === 'ask_out') {
    if (!canDatePerson(next.gender, cw.gender)) {
      return {
        state: prev,
        ok: false,
        msg: `You can't date ${cw.name}. In this game: Men date Women, Women date Men.`,
        tone: 'bad',
      };
    }
    if (next.partner) {
      return { state: prev, ok: false, msg: `You are already dating ${next.partner}.`, tone: 'bad' };
    }
    if (cw.relation >= 58 || Math.random() < 0.55) {
      next.partner = cw.name;
      next.partnersCount = (next.partnersCount ?? 0) + 1;
      cw.relation = clampStat(cw.relation + 15);
      const contacts = ensureContacts(next);
      contacts.unshift({
        id: `c_cw_${Date.now()}`,
        name: cw.name,
        relation: cw.gender === 'Female' ? 'Girlfriend' : 'Boyfriend',
        group: 'Partner',
        status: cw.relation,
        gender: cw.gender,
        race: cw.race,
        ageOffset: 0,
        personality: 'Kind',
      });
      next.contacts = contacts;
      msg = `💘 ${cw.name} said YES!! Office romance unlocked!`;
      tone = 'milestone';
    } else {
      cw.relation = clampStat(cw.relation - 10);
      msg = `${cw.name} gently declined: "Let's keep it strictly professional." (-10% Relation)`;
      tone = 'bad';
    }
  }

  next.logs.push({ id: `log_cw_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 💼 ${msg}`, tone });
  return { state: next, ok: true, msg, tone };
}

export function interactWithBoss(
  prev: SimState,
  action: 'compliment' | 'coffee' | 'ask_help' | 'stand_up'
): { state: SimState; ok: boolean; msg: string; tone: 'good' | 'bad' } {
  if (!prev.job) return { state: prev, ok: false, msg: 'No active job.', tone: 'bad' };
  const next: SimState = structuredClone(prev);
  const boss = next.bossName ?? 'Your Boss';
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: 'good' | 'bad' = 'good';

  if (action === 'compliment') {
    next.bossMood = 'Happy';
    next.workPerformance = clampStat((next.workPerformance ?? 65) + 4);
    msg = `Complimented ${boss}'s leadership — ${boss} looks genuinely pleased (+4% Perf).`;
  } else if (action === 'coffee') {
    if (next.money < 65) return { state: prev, ok: false, msg: 'Need R65 for Vida e Caffè treat.', tone: 'bad' };
    next.money -= 65;
    next.bossMood = 'Happy';
    next.workPerformance = clampStat((next.workPerformance ?? 65) + 6);
    msg = `Brought ${boss} a flat white (-R65) — Boss Mood is now Happy (+6% Perf)! ☕`;
  } else if (action === 'ask_help') {
    next.stats.smarts = clampStat(next.stats.smarts + 2);
    next.workPerformance = clampStat((next.workPerformance ?? 65) + 5);
    msg = `Asked ${boss} for mentorship on quarterly KPIs (+2 Smarts, +5% Perf).`;
  } else {
    next.reputation = clampStat((next.reputation ?? 50) + 5);
    next.bossMood = Math.random() < 0.5 ? 'Strict' : 'Angry';
    msg = `Pushed back firmly on unfair overtime with ${boss} (+5 Reputation, Boss now ${next.bossMood}).`;
    tone = next.bossMood === 'Angry' ? 'bad' : 'good';
  }

  next.logs.push({ id: `log_boss_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 👔 ${msg}`, tone });
  return { state: next, ok: true, msg, tone };
}

export function interactWithSportsMate(
  prev: SimState,
  mateId: string,
  action: 'train' | 'chat' | 'hangout' | 'compete'
): { state: SimState; ok: boolean; msg: string; tone: 'good' | 'bad' | 'milestone' } {
  const next: SimState = structuredClone(prev);
  const mates = ensureSportsMates(next).map((m) => ({ ...m }));
  const target = mates.find((m) => m.id === mateId);
  if (!target) return { state: prev, ok: false, msg: 'Sports mate not found.', tone: 'bad' };

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: 'good' | 'bad' | 'milestone' = 'good';

  if (action === 'train') {
    target.status = clampStat(target.status + 8);
    next.stats.health = clampStat(next.stats.health + 5);
    next.footballSkill = clampStat((next.footballSkill ?? 0) + 6);
    msg = `Did intense drills & sprints with ${target.name} (+5 Health, +6 Sport Skill, +8% Rel). ⚽`;
  } else if (action === 'chat') {
    target.status = clampStat(target.status + 5);
    next.stats.happiness = clampStat(next.stats.happiness + 4);
    msg = `Talked tactics and PSL fixtures with ${target.name} (+5% Rel, +4 Happiness).`;
  } else if (action === 'hangout') {
    target.status = clampStat(target.status + 9);
    next.stats.happiness = clampStat(next.stats.happiness + 7);
    msg = `Chilled after practice with ${target.name} (+9% Rel, +7 Happiness).`;
  } else {
    const won = Math.random() < 0.62;
    if (won) {
      next.footballSkill = clampStat((next.footballSkill ?? 0) + 5);
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      msg = `Won a fierce 1v1 challenge against ${target.name}! (+5 Sport Skill, +8 Happy) 🏆`;
      tone = 'milestone';
    } else {
      target.status = clampStat(target.status + 2);
      msg = `${target.name} edged the 1v1 match cleanly — great motivation (+2% Rel).`;
    }
  }

  next.sportsMates = mates;
  next.logs.push({ id: `log_sportm_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone });
  return { state: next, ok: true, msg, tone };
}

// ==========================================
// MZANSILIFE v1.0 REAL WORLD SUBSYSTEM WRAPPERS
// ==========================================

export function enrollInShortCourse(
  prev: SimState,
  shortCourseId: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.alive) return { state: prev, ok: false, msg: 'Start a new life first.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Cannot enroll while incarcerated.' };
  const course = getShortCourseById(shortCourseId);
  if (!course) return { state: prev, ok: false, msg: 'Short course not found.' };
  if ((prev.completedShortCourses ?? []).includes(course.id)) {
    return { state: prev, ok: false, msg: `Already completed ${course.name}.` };
  }
  if (prev.age < course.minAge) return { state: prev, ok: false, msg: `Requires Age ${course.minAge}+.` };
  if (prev.stats.smarts < course.minSmarts) return { state: prev, ok: false, msg: `Requires ${course.minSmarts}% Smarts.` };
  if (prev.money < course.cost) return { state: prev, ok: false, msg: `Need ${formatRand(course.cost)} tuition.` };

  const sched = checkScheduleCompatibility(prev.job?.hoursPerWeek ?? 0, 'short_course');
  if (!sched.allowed) return { state: prev, ok: false, msg: sched.reason ?? '168h time conflict.' };

  const next: SimState = structuredClone(prev);
  next.money -= course.cost;
  next.completedShortCourses = Array.from(new Set([...(next.completedShortCourses ?? []), course.id]));
  next.stats.smarts = clampStat(next.stats.smarts + course.smartsBoost);
  next.stats.happiness = clampStat(next.stats.happiness + 3);
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Education', `Short Course: ${course.name}`, -course.cost, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_sc_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 📘 Completed Short Course "${course.name}" (${course.durationWeeks}w · ${course.hoursPerWeek}h/wk, Skills Cert Only — +${course.smartsBoost} Smarts).`,
    tone: 'good',
  });
  syncAchievements(next);
  return { state: next, ok: true, msg: `Completed ${course.name}! (+${course.smartsBoost} Smarts)` };
}

export function performDeepRelationshipAction(
  prev: SimState,
  personId: string,
  action: 'deep_talk' | 'quality_time' | 'apologize' | 'adopt_surname' | 'support_mental' | 'fund_therapy'
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const contacts = ensureContacts(next);
  const person = contacts.find((c) => c.id === personId);
  if (!person) return { state: prev, ok: false, msg: 'Person not found.' };

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  const profile = ensureNpcIndividualStats(person, next.age);

  if (action === 'deep_talk') {
    person.trust = clampStat((person.trust ?? 60) + 10);
    person.loyalty = clampStat((person.loyalty ?? 60) + 8);
    person.familiarity = clampStat((person.familiarity ?? 45) + 12);
    person.status = clampStat(person.status + 7);
    person.npcStats = applyNpcSupportAction(profile, 'support');
    person.mood = person.npcStats.mood;
    recordRelationshipMemory(person, next.age, 'Open heart-to-heart talk');
    msg = `Had a deep conversation with ${person.name} (+10 Trust, +12 Familiarity, +8 Loyalty, +Mental Health).`;
  } else if (action === 'quality_time') {
    person.affection = clampStat((person.affection ?? 60) + 10);
    person.respect = clampStat((person.respect ?? 60) + 6);
    person.status = clampStat(person.status + 8);
    next.stats.happiness = clampStat(next.stats.happiness + 6);
    person.npcStats = applyNpcSupportAction(profile, 'support');
    person.mood = person.npcStats.mood;
    recordRelationshipMemory(person, next.age, 'Unplugged quality time together');
    msg = `Spent meaningful quality time with ${person.name} (+10 Affection, +6 Respect, +6 Happiness).`;
  } else if (action === 'apologize') {
    person.resentment = clampStat((person.resentment ?? 0) - 22);
    person.trust = clampStat((person.trust ?? 60) + 6);
    person.status = clampStat(person.status + 6);
    recordRelationshipMemory(person, next.age, 'Sincere apology & peace made');
    msg = `Offered a genuine apology to ${person.name} (-22 Resentment, +6 Trust).`;
  } else if (action === 'support_mental') {
    person.npcStats = applyNpcSupportAction(profile, 'support');
    person.mood = person.npcStats.mood;
    person.trust = clampStat((person.trust ?? 60) + 8);
    person.status = clampStat(person.status + 8);
    next.stats.happiness = clampStat(next.stats.happiness + 4);
    recordRelationshipMemory(person, next.age, 'Supported them through a tough mental health patch');
    msg = `Checked in and supported ${person.name} emotionally (+Mental Health, +Energy, +8 Trust).`;
  } else if (action === 'fund_therapy') {
    const therapyCost = 650;
    if (next.money < therapyCost) {
      return { state: prev, ok: false, msg: `You need ${formatRand(therapyCost)} to pay for a therapy session.` };
    }
    next.money -= therapyCost;
    person.npcStats = applyNpcSupportAction(profile, 'therapy');
    person.mood = person.npcStats.mood;
    person.trust = clampStat((person.trust ?? 60) + 14);
    person.status = clampStat(person.status + 12);
    recordRelationshipMemory(person, next.age, 'Paid for professional therapy & diagnosis');
    msg = `Funded a therapy session for ${person.name} (-${formatRand(therapyCost)} · Diagnosed & recovering!).`;
  } else {
    if (!person.isMarried) {
      return { state: prev, ok: false, msg: 'Must be married to adopt your spouse surname.' };
    }
    const partnerParts = person.name.trim().split(/\s+/);
    const spouseSurname = partnerParts[partnerParts.length - 1];
    const playerFirst = next.name.trim().split(/\s+/)[0];
    next.name = `${playerFirst} ${spouseSurname}`;
    person.affection = clampStat((person.affection ?? 70) + 12);
    recordRelationshipMemory(person, next.age, `Adopted family surname ${spouseSurname}`);
    msg = `Legally adopted married surname ${spouseSurname} (${next.name})!`;
  }

  next.contacts = contacts;
  next.logs.push({ id: `log_drel_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🫂 ${msg}`, tone: 'good' });
  syncAchievements(next);
  return { state: next, ok: true, msg };
}

export function releaseMusicAction(
  prev: SimState,
  opts: { title: string; kind: 'single' | 'ep' | 'album'; genre: MusicGenre; studioBudget: number; marketingBudget: number }
): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 13) return { state: prev, ok: false, msg: 'Music studio releases unlock at Age 13+.' };
  const totalBudget = Math.max(0, opts.studioBudget) + Math.max(0, opts.marketingBudget);
  if (prev.money < totalBudget) {
    return { state: prev, ok: false, msg: `Need ${formatRand(totalBudget)} for studio & marketing.` };
  }
  const career = prev.musicCareer ?? createInitialMusicCareer(opts.genre);
  const res = releaseMusicProject(career, {
    title: opts.title,
    kind: opts.kind,
    genre: opts.genre,
    age: prev.age,
    studioBudget: opts.studioBudget,
    marketingBudget: opts.marketingBudget,
    playerSmarts: prev.stats.smarts,
  });

  const next: SimState = structuredClone(prev);
  next.musicCareer = res.nextCareer;
  next.money -= res.totalCost;
  next.musicFame = clampStat((next.musicFame ?? 10) + res.fameGain);
  if (res.totalCost > 0) {
    next.financialLedger = [
      createLedgerEntry(next.age, next.months, 'Music Royalties & Gigs', `Studio Release: ${res.release.title}`, -res.totalCost, next.money),
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
  }
  const msg = `Dropped ${res.release.kind.toUpperCase()} "${res.release.title}" (${res.release.genre}) · Quality ${res.release.qualityScore}/100 · ${res.release.streams.toLocaleString('en-ZA')} launch streams!`;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_musrel_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🎶 ${msg}`, tone: 'milestone' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg };
}

export function performMusicGigAction(
  prev: SimState
): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 15) return { state: prev, ok: false, msg: 'Live music bookings unlock at Age 15+.' };
  const career = prev.musicCareer ?? createInitialMusicCareer();
  const res = bookAndPerformGig(career, {
    fame: prev.musicFame ?? 10,
    negotiationSkill: prev.stats.smarts,
  });

  const next: SimState = structuredClone(prev);
  next.musicCareer = res.nextCareer;
  next.money += res.netProfit;
  next.musicFame = clampStat((next.musicFame ?? 10) + res.fameDelta);
  next.stats.happiness = clampStat(next.stats.happiness + 8);
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Music Royalties & Gigs', `${res.tier.name} net`, res.netProfit, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const msg = `Performed ${res.tier.name} (${res.tier.crowdLabel}): Gross ${formatRand(res.grossFee)} - Expenses ${formatRand(res.expenses)} = Net ${res.netProfit >= 0 ? '+' : ''}${formatRand(res.netProfit)}`;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_gig_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🎤 ${msg}`, tone: res.netProfit >= 0 ? 'milestone' : 'normal' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg };
}

export function foundCompanyAction(
  prev: SimState,
  opts: { ventureId: string; customName?: string; structure: OwnershipStructure }
): { state: SimState; ok: boolean; msg: string } {
  const res = foundPlayerCompany(prev.entrepreneurship ?? createInitialEntrepreneurshipState(), {
    ventureId: opts.ventureId,
    customName: opts.customName,
    structure: opts.structure,
    playerMoney: prev.money,
    playerSmarts: prev.stats.smarts,
    playerAge: prev.age,
  });
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.entrepreneurship = res.nextEnt;
  next.money += res.moneyDelta;
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Business & Tenders', `Founded ${res.company?.name ?? opts.customName ?? opts.ventureId}`, res.moneyDelta, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const agePrefix = formatAgeLabel(next.age, next.months);
  const logText = `${agePrefix}: 🏢 ${res.msg}`;
  if (!next.logs.some((l) => l.age === next.age && (l.months ?? 0) === (next.months ?? 0) && l.text === logText)) {
    next.logs.push({ id: `log_comp_${Date.now()}`, age: next.age, months: next.months, text: logText, tone: 'milestone' });
  }
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function companyTreasuryAction(
  prev: SimState,
  opts: { companyUid: string; amountZar: number; mode: 'inject' | 'draw_dividend' }
): { state: SimState; ok: boolean; msg: string } {
  const res = injectOrDrawCompanyTreasury(prev.entrepreneurship ?? createInitialEntrepreneurshipState(), {
    companyUid: opts.companyUid,
    mode: opts.mode,
    amountZar: opts.amountZar,
    playerMoney: prev.money,
  });
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.entrepreneurship = res.nextEnt;
  next.money += res.playerMoneyDelta;
  next.totalTaxesPaid = (next.totalTaxesPaid ?? 0) + res.taxPaid;
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Business & Tenders', opts.mode === 'inject' ? 'Corporate treasury injection' : 'Corporate owner dividend', res.playerMoneyDelta, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function pitchInvestorAction(
  prev: SimState,
  opts: { companyUid: string; investorId: string; askAmountZar: number; offerEquityPct: number }
): { state: SimState; ok: boolean; msg: string } {
  const res = pitchPrivateInvestor(prev.entrepreneurship ?? createInitialEntrepreneurshipState(), {
    companyUid: opts.companyUid,
    investorId: opts.investorId,
    askAmountZar: opts.askAmountZar,
    offerEquityPct: opts.offerEquityPct,
    playerSmarts: prev.stats.smarts,
  });
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.entrepreneurship = res.nextEnt;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_invp_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🤝 ${res.msg}`, tone: 'milestone' });
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function advanceCompanyComplianceAction(
  prev: SimState,
  opts: { companyUid: string; action: 'cipc' | 'sars' | 'csd' | 'bbbee' | 'cidb' }
): { state: SimState; ok: boolean; msg: string } {
  const res = advanceCompanyComplianceStage(prev.entrepreneurship ?? createInitialEntrepreneurshipState(), {
    companyUid: opts.companyUid,
    action: opts.action,
    hasCriminalRecord: Boolean(prev.hasCriminalRecord),
  });
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.entrepreneurship = res.nextEnt;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_comply_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🧾 ${res.msg}`, tone: 'good' });
  return { state: next, ok: true, msg: res.msg };
}

export function runTenderStageAction(
  prev: SimState,
  opts: { companyUid: string; tenderId?: string; bidUid?: string; bidDiscountPct?: number }
): { state: SimState; ok: boolean; msg: string } {
  const ent = prev.entrepreneurship ?? createInitialEntrepreneurshipState();
  const res = startOrAdvanceTenderBid(ent, {
    companyUid: opts.companyUid,
    tenderId: opts.tenderId,
    bidUid: opts.bidUid,
    bidDiscountPct: opts.bidDiscountPct,
    playerAge: prev.age,
    playerSmarts: prev.stats.smarts,
  });
  const next: SimState = structuredClone(prev);
  next.entrepreneurship = res.nextEnt;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_tnd_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 📑 ${res.msg}`,
    tone: res.ok ? 'milestone' : 'bad',
  });
  syncAchievements(next);
  return { state: next, ok: res.ok, msg: res.msg };
}

export function doHomeAffairsAction(prev: SimState, service: HomeAffairsServiceId): { state: SimState; ok: boolean; msg: string } {
  const isMarried = ensureContacts(prev).some((c) => c.isMarried);
  const res = applyHomeAffairsService(prev.travelState ?? createInitialTravelState(), {
    service,
    playerAge: prev.age,
    playerMoney: prev.money,
    isMarried,
  });
  const next: SimState = structuredClone(prev);
  next.travelState = res.nextTravel;
  next.money += res.moneyDelta;
  if (res.moneyDelta !== 0) {
    next.financialLedger = [
      createLedgerEntry(next.age, next.months, 'Travel & Visas', `DHA ${service}`, res.moneyDelta, next.money),
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_dha_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🛂 ${res.msg}`, tone: res.ok ? 'good' : 'normal' });
  syncAchievements(next);
  return { state: next, ok: res.ok, msg: res.msg };
}

export function applyVisaAction(prev: SimState, countryCode: string): { state: SimState; ok: boolean; msg: string } {
  const hasBankSavings = (prev.bankAccounts ?? []).some((b) => b.balance >= 10000);
  const res = applyForeignEmbassyVisa(prev.travelState ?? createInitialTravelState(), {
    countryCode,
    playerAge: prev.age,
    playerMoney: prev.money,
    hasCriminalRecord: Boolean(prev.hasCriminalRecord),
    hasBankSavings,
  });
  const next: SimState = structuredClone(prev);
  next.travelState = res.nextTravel;
  next.money += res.moneyDelta;
  if (res.moneyDelta !== 0) {
    next.financialLedger = [
      createLedgerEntry(next.age, next.months, 'Travel & Visas', `Embassy Visa (${countryCode})`, res.moneyDelta, next.money),
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_visa_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🏛️ ${res.msg}`, tone: res.ok ? 'good' : 'bad' });
  syncAchievements(next);
  return { state: next, ok: res.ok, msg: res.msg };
}

export function travelAbroadAction(prev: SimState, countryCode: string, days: number): { state: SimState; ok: boolean; msg: string } {
  const res = travelToInternationalDestination(prev.travelState ?? createInitialTravelState(), {
    countryCode,
    days,
    playerAge: prev.age,
    playerMoney: prev.money,
  });
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.travelState = res.nextTravel;
  next.money += res.moneyDelta;
  next.stats.happiness = clampStat(next.stats.happiness + res.happinessGain);
  next.stats.smarts = clampStat(next.stats.smarts + res.smartsGain);
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Travel & Visas', `Flight & Stay (${countryCode})`, res.moneyDelta, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_trv_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ✈️ ${res.msg}`, tone: 'milestone' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function playMiniGameAction(
  prev: SimState,
  gameId: string,
  optionId: string
): { state: SimState; ok: boolean; won: boolean; msg: string } {
  const res = playInteractiveMiniGame(prev.miniGameStats ?? createInitialMiniGameStats(), {
    gameId,
    optionId,
    playerAge: prev.age,
    playerMoney: prev.money,
  });
  if (!res.ok) return { state: prev, ok: false, won: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.miniGameStats = res.nextStats;
  next.money += res.moneyDelta;
  next.stats.smarts = clampStat(next.stats.smarts + res.statDeltas.smarts);
  next.stats.health = clampStat(next.stats.health + res.statDeltas.health);
  next.stats.happiness = clampStat(next.stats.happiness + res.statDeltas.happiness);
  next.stats.looks = clampStat(next.stats.looks + res.statDeltas.looks);
  next.actorFame = clampStat((next.actorFame ?? 0) + res.statDeltas.fame);
  if (res.moneyDelta !== 0) {
    next.financialLedger = [
      createLedgerEntry(next.age, next.months, 'Entertainment & Mini-Games', gameId, res.moneyDelta, next.money),
      ...(next.financialLedger ?? []).slice(0, 140),
    ];
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_mg_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${res.msg}`, tone: res.won ? 'good' : 'normal' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, won: res.won, msg: res.msg };
}

export function toggleGamblingSelfExclusionAction(prev: SimState): { state: SimState; msg: string } {
  const next: SimState = structuredClone(prev);
  const mg = next.miniGameStats ?? createInitialMiniGameStats();
  mg.adultSelfExcluded = !mg.adultSelfExcluded;
  next.miniGameStats = mg;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = mg.adultSelfExcluded
    ? '🛡️ Responsible Play Self-Exclusion ENABLED: All 18+ virtual odds games locked.'
    : 'Virtual Odds Self-Exclusion lifted (daily token caps still enforced).';
  next.logs.push({ id: `log_gse_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'normal' });
  syncAchievements(next);
  return { state: next, msg };
}

export function foundPartyAction(
  prev: SimState,
  opts: { name: string; abbr: string; ideology: string }
): { state: SimState; ok: boolean; msg: string } {
  const res = foundCustomPoliticalParty(prev.expandedPolitics ?? createInitialExpandedPolitics(), {
    ...opts,
    playerAge: prev.age,
    playerMoney: prev.money,
    playerSmarts: prev.stats.smarts,
  });
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  const next: SimState = structuredClone(prev);
  next.expandedPolitics = res.nextPolitics;
  next.money += res.moneyDelta;
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'General', `IEC Party Deposit (${opts.abbr})`, res.moneyDelta, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_party_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🏛️ ${res.msg}`, tone: 'milestone' });
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg };
}

export function attemptInterferenceAction(
  prev: SimState,
  target: ProtectedInstitution
): { state: SimState; msg: string } {
  const holdsOffice = Boolean(prev.politicalOffice && ['mayor', 'minister', 'president'].includes(prev.politicalOffice.roleId));
  const res = attemptExecutiveInterference(prev.expandedPolitics ?? createInitialExpandedPolitics(), {
    target,
    holdsExecutiveOffice: holdsOffice,
    playerAge: prev.age,
  });
  const next: SimState = structuredClone(prev);
  next.expandedPolitics = res.nextPolitics;
  if (res.impeachmentTriggered && next.politicalOffice) {
    next.politicalOffice = null;
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({ id: `log_const_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ⚖️ ${res.msg}`, tone: 'bad' });
  syncAchievements(next);
  return { state: next, msg: res.msg };
}

export function joinSyndicateAction(prev: SimState, syndicateId: string): { state: SimState; ok: boolean; msg: string } {
  if (prev.age < 18) return { state: prev, ok: false, msg: 'Organised syndicates recruit adults 18+ only.' };
  const syn = CRIME_SYNDICATES_5.find((s) => s.id === syndicateId);
  if (!syn) return { state: prev, ok: false, msg: 'Syndicate not found.' };
  if (prev.stats.smarts < syn.minSmarts) return { state: prev, ok: false, msg: `Requires ${syn.minSmarts}% Smarts.` };

  const next: SimState = structuredClone(prev);
  const st = next.crimeSyndicateState ?? createInitialCrimeSyndicateState();
  st.joinedSyndicateId = syn.id;
  st.syndicateRank = Math.max(1, st.syndicateRank);
  next.crimeSyndicateState = st;
  next.streetCred = clampStat((next.streetCred ?? 10) + 12);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `Recruited into ${syn.name} (${syn.region} · ${syn.specialty}).`;
  next.logs.push({ id: `log_synj_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🕶️ ${msg}`, tone: 'bad' });
  syncAchievements(next);
  return { state: next, ok: true, msg };
}

export function runSyndicateMissionAction(prev: SimState): { state: SimState; ok: boolean; msg: string } {
  const st = prev.crimeSyndicateState ?? createInitialCrimeSyndicateState();
  const syn = CRIME_SYNDICATES_5.find((s) => s.id === st.joinedSyndicateId);
  if (!syn) return { state: prev, ok: false, msg: 'Join an organised crime syndicate first.' };
  if (prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Cannot coordinate operations from inside prison.' };

  const next: SimState = structuredClone(prev);
  const nextSyn = structuredClone(st);
  const captured = Math.random() * 100 < syn.captureRiskPct;
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (captured) {
    nextSyn.hawksHeatPct = Math.min(100, nextSyn.hawksHeatPct + 35);
    next.crimeSyndicateState = nextSyn;
    next.hasCriminalRecord = true;
    next.wantedStars = Math.min(5, (next.wantedStars ?? 0) + 2);
    maybeTriggerCopEncounter(next, `${syn.name} ${syn.specialty} bust`, 100, false);
    const msg = `🚨 HAWKS BUST! Operation for ${syn.name} intercepted — Police Response triggered!`;
    next.logs.push({ id: `log_synb_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'bad' });
    return { state: next, ok: false, msg };
  }

  const cut = Math.round(syn.basePayoutZar * (1 + (nextSyn.syndicateRank - 1) * 0.25));
  next.money += cut;
  nextSyn.operationsCompleted += 1;
  nextSyn.launderedTotalZar += cut;
  nextSyn.hawksHeatPct = Math.min(100, nextSyn.hawksHeatPct + 12);
  if (nextSyn.operationsCompleted % 3 === 0) nextSyn.syndicateRank = Math.min(5, nextSyn.syndicateRank + 1);
  next.crimeSyndicateState = nextSyn;
  next.financialLedger = [
    createLedgerEntry(next.age, next.months, 'Crime & Legal', `${syn.name} cut`, cut, next.money),
    ...(next.financialLedger ?? []).slice(0, 140),
  ];
  const msg = `🕶️ Completed ${syn.specialty} op for ${syn.name}: +${formatRand(cut)} (Hawks Heat ${nextSyn.hawksHeatPct}%).`;
  next.logs.push({ id: `log_syno_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg };
}

/* ============================================================================
   5 INTERACTIVE OFFICES SYSTEM (Boss, Bank, Principal, Clinic, SAPS Police)
   ============================================================================ */

export function ensureOfficeStates(sim: SimState): Record<OfficeKind, OfficeNpcState> {
  const base = createInitialOfficeStates(Boolean(sim.schoolTroublePending));
  const saved = sim.officeStates;
  const activeBossName = sim.bossName ?? base.boss.npcName;
  const activeBossMood: CharacterMood = normalizeCharacterMood(sim.bossMood ?? base.boss.mood);
  if (!saved) {
    base.boss.npcName = activeBossName;
    base.boss.mood = activeBossMood;
    return base;
  }
  return {
    boss: {
      ...base.boss,
      ...(saved.boss ?? {}),
      npcName: sim.bossName ?? saved.boss?.npcName ?? base.boss.npcName,
      mood: normalizeCharacterMood(sim.bossMood ?? saved.boss?.mood ?? base.boss.mood),
      immutableTraits: base.boss.immutableTraits,
    },
    bank: { ...base.bank, ...(saved.bank ?? {}), immutableTraits: base.bank.immutableTraits },
    principal: { ...base.principal, ...(saved.principal ?? {}), immutableTraits: base.principal.immutableTraits },
    clinic: { ...base.clinic, ...(saved.clinic ?? {}), immutableTraits: base.clinic.immutableTraits },
    police: { ...base.police, ...(saved.police ?? {}), immutableTraits: base.police.immutableTraits },
  };
}

export interface OfficeActionOutcome {
  state: SimState;
  ok: boolean;
  headline: string;
  detail: string;
  npcReply: string;
  tone: 'good' | 'bad' | 'normal';
  badges: string[];
  newMood: CharacterMood;
}

export function performOfficeAction(
  prev: SimState,
  officeId: OfficeKind,
  actionId: string,
  loanAmount?: number
): OfficeActionOutcome {
  if (!prev.alive) {
    const off = ensureOfficeStates(prev)[officeId];
    return {
      state: prev,
      ok: false,
      headline: 'Character Deceased',
      detail: 'Start a new life to visit offices.',
      npcReply: 'Office closed.',
      tone: 'bad',
      badges: [],
      newMood: off.mood,
    };
  }

  const next: SimState = structuredClone(prev);
  next.officeStates = ensureOfficeStates(next);
  const npc = next.officeStates[officeId];
  npc.visitCount += 1;
  const agePrefix = formatAgeLabel(next.age, next.months);

  let ok = true;
  let headline = '';
  let detail = '';
  let npcReply = '';
  let tone: 'good' | 'bad' | 'normal' = 'normal';
  const badges: string[] = [];

  if (officeId === 'boss') {
    if (!next.job) {
      return {
        state: prev,
        ok: false,
        headline: 'No Active Job',
        detail: `Get hired first before visiting ${npc.npcName} in the Boss Office.`,
        npcReply: '"You do not even work here! Check Occupation first."',
        tone: 'bad',
        badges: [],
        newMood: npc.mood,
      };
    }

    const bossOffKey = `office_boss:${actionId}`;
    const usedBossOff = next.usedPeriodActions?.[bossOffKey] ?? 0;
    next.usedPeriodActions = {
      ...(next.usedPeriodActions ?? {}),
      [bossOffKey]: usedBossOff + 1,
    };
    if (usedBossOff >= 1 && actionId !== 'quit_job') {
      next.workPerformance = clampStat((next.workPerformance ?? 65) + 1);
      const routineLine = `I popped back into ${npc.npcName}'s office — quick routine check-in, no duplicate changes this month.`;
      next.logs.push({
        id: `log_off_rep_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: ${routineLine}`,
        tone: 'normal',
      });
      return {
        state: next,
        ok: true,
        headline: 'Routine Office Visit',
        detail: `${npc.npcName} pointed at the clock: "We just discussed that this term!" (+1% Perf)`,
        npcReply: '"Back to your desk cleanly until next +6 MONTHS!"',
        tone: 'normal',
        badges: ['+1% Perf'],
        newMood: npc.mood,
      };
    }

    if (actionId === 'ask_raise') {
      if (next.job.sector === 'Music' && next.job.monthlySalary === 0) {
        ok = false;
        headline = 'Independent Artist';
        detail = 'Independent musicians, DJs & producers earn via bookings, streams & releases — not fixed salary raises.';
        npcReply = '"Book more shows or drop a hit single to grow your income!"';
        tone = 'normal';
      } else if (npc.mood === 'Happy' || ((next.workPerformance ?? 65) >= 75 && npc.mood !== 'Angry')) {
        const raiseAmt = 500;
        next.job.monthlySalary += raiseAmt;
        next.bossMood = 'Happy';
        npc.mood = 'Happy';
        npc.lastMemory = 'Approved your +R500/mo raise.';
        next.stats.happiness = clampStat(next.stats.happiness + 10);
        headline = 'Boss Raise Approved +R500';
        detail = `${npc.npcName} approved your +R500/mo raise! New salary: ${formatRand(next.job.monthlySalary)}/mo.`;
        npcReply = `"Fine, you've earned an extra R500 a month. Now get back to work!"`;
        tone = 'good';
        badges.push('+R500/mo Salary', 'Happiness +10');
      } else {
        next.bossMood = 'Angry';
        npc.mood = 'Angry';
        npc.lastMemory = 'Shouted at you over your raise request.';
        next.stats.happiness = clampStat(next.stats.happiness - 20);
        ok = false;
        headline = 'Boss Said NO';
        detail = `${npc.npcName} slammed the desk and shouted NO!`;
        npcReply = `"NO!! Are you crazy asking me for more money right now?! OUT OF MY OFFICE!"`;
        tone = 'bad';
        badges.push('Happiness -20', 'Mood: Angry');
      }
    } else if (actionId === 'ask_promotion') {
      if (next.job.sector === 'Music' && next.job.monthlySalary === 0) {
        ok = false;
        headline = 'Independent Artist';
        detail = 'Independent artists grow through fame, releases & bookings rather than corporate promotions.';
        npcReply = '"Grow your fanbase and headline bigger festivals!"';
        tone = 'normal';
      } else if ((next.workPerformance ?? 65) >= 72 && npc.mood !== 'Angry') {
        const promoPay = Math.max(1200, Math.round(next.job.monthlySalary * 0.2));
        next.job.monthlySalary += promoPay;
        next.job.promotions += 1;
        next.totalPromotions = (next.totalPromotions ?? 0) + 1;
        npc.mood = 'Happy';
        next.bossMood = 'Happy';
        npc.lastMemory = 'Promoted you after strong work performance.';
        next.stats.happiness = clampStat(next.stats.happiness + 15);
        headline = `Promoted! +${formatRand(promoPay)}/mo`;
        detail = `${npc.npcName} promoted you! Salary bumped by +${formatRand(promoPay)}/mo.`;
        npcReply = `"Impressive numbers. You're promoted — don't make me regret it!"`;
        tone = 'good';
        badges.push(`+${formatRand(promoPay)}/mo`, 'Happiness +15');
      } else {
        npc.mood = 'Angry';
        next.bossMood = 'Angry';
        npc.lastMemory = 'Denied your promotion request.';
        next.stats.happiness = clampStat(next.stats.happiness - 12);
        ok = false;
        headline = 'Promotion Denied';
        detail = `${npc.npcName} declined: "Your performance (${next.workPerformance ?? 65}%) is not good enough yet."`;
        npcReply = `"Promotion?! Fix your performance first, I don't pay for excuses!"`;
        tone = 'bad';
        badges.push('Happiness -12', 'Mood: Angry');
      }
    } else if (actionId === 'apologize_late') {
      npc.mood = npc.mood === 'Angry' ? 'Stressed' : 'Happy';
      next.bossMood = npc.mood === 'Happy' ? 'Happy' : 'Stressed';
      next.workPerformance = clampStat((next.workPerformance ?? 65) + 5);
      npc.lastMemory = 'Accepted your sincere apology for being late.';
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      headline = 'Apology Accepted';
      detail = `You apologized humbly. ${npc.npcName} cooled down.`;
      npcReply = `"Alright, alright. Just set an extra alarm tomorrow morning. Back to your desk."`;
      tone = 'good';
      badges.push('Performance +5%', `Mood: ${npc.mood}`);
    } else if (actionId === 'quit_job') {
      const quitRes = quitCurrentJob(next);
      Object.assign(next, quitRes.state);
      next.officeStates = ensureOfficeStates(next);
      next.officeStates.boss.mood = 'Angry';
      next.officeStates.boss.lastMemory = 'Walked into their office and quit on the spot.';
      headline = 'You Quit Your Job';
      detail = quitRes.msg;
      npcReply = `"Fine! Hand over your staff card and don't ask me for a reference!"`;
      tone = 'normal';
      badges.push('Unemployed');
    }
  } else if (officeId === 'bank') {
    const requestedLoan = loanAmount === 500 || loanAmount === 1000 || loanAmount === 5000 ? loanAmount : 1000;

    if (actionId === 'ask_loan') {
      const goodRep = (next.reputation ?? 50) >= 40 && !next.hasCriminalRecord;
      const goodSmarts = next.stats.smarts >= 45;
      const canApprove = !npc.wasRudeToThem && npc.mood !== 'Angry' && goodRep && goodSmarts && (next.officeBankDebt ?? 0) === 0;

      if (canApprove) {
        next.money += requestedLoan;
        next.officeBankDebt = (next.officeBankDebt ?? 0) + requestedLoan;
        next.officeBankLastDeclineReason = null;
        npc.mood = 'Happy';
        npc.lastMemory = `Approved a ${formatRand(requestedLoan)} personal loan.`;
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        next.financialLedger = [
          createLedgerEntry(next.age, next.months, 'General', `Bank Office Loan (Mrs. Naidoo)`, requestedLoan, next.money),
          ...(next.financialLedger ?? []).slice(0, 140),
        ];
        headline = `Bank Loan Approved +${formatRand(requestedLoan)}`;
        detail = `Mrs. Naidoo approved ${formatRand(requestedLoan)}! Pay it back soon — unpaid debt drains Happiness -30 every month.`;
        npcReply = `"Your Smarts and reputation check out. Here is ${formatRand(requestedLoan)} — please honour your repayments."`;
        tone = 'good';
        badges.push(`+${formatRand(requestedLoan)}`, 'Debt Active');
      } else {
        const reason = npc.wasRudeToThem || npc.mood === 'Angry'
          ? 'Your rude behaviour toward bank staff flagged your profile.'
          : (next.officeBankDebt ?? 0) > 0
          ? `You still have an unpaid ${formatRand(next.officeBankDebt ?? 0)} loan.`
          : next.hasCriminalRecord
          ? 'Your active criminal record failed credit vetting.'
          : `Requires Smarts >= 45 (yours ${next.stats.smarts}) and Reputation >= 40 (yours ${next.reputation ?? 50}).`;
        next.officeBankLastDeclineReason = reason;
        next.stats.happiness = clampStat(next.stats.happiness - 10);
        if (!npc.wasRudeToThem) npc.mood = 'Neutral';
        npc.lastMemory = `Declined ${formatRand(requestedLoan)} loan: ${reason}`;
        ok = false;
        headline = 'Bank Loan Declined';
        detail = `Mrs. Naidoo declined your ${formatRand(requestedLoan)} loan. ${reason} (Happiness -10)`;
        npcReply = `"I'm sorry, I cannot approve this loan right now. ${reason}"`;
        tone = 'bad';
        badges.push('Loan Declined', 'Happiness -10');
      }
    } else if (actionId === 'open_savings') {
      if (next.age < 13) {
        ok = false;
        headline = 'Too Young';
        detail = 'Come back from Age 13+ with R100 to open a savings account.';
        npcReply = '"Sweetheart, bring a parent or come back once you are 13."';
        tone = 'bad';
      } else {
        const deposit = Math.min(next.money, 500);
        if (deposit < 50) {
          ok = false;
          headline = 'Need R50+ Cash';
          detail = 'You need at least R50 cash on hand to open a savings account with Mrs. Naidoo.';
          npcReply = '"Please bring at least R50 cash to activate a Mzansi Savings account."';
          tone = 'bad';
        } else {
          const openRes = openBankAccount(next, 'fnb', 'mzansi', deposit);
          if (openRes.ok) {
            Object.assign(next, openRes.state);
            next.officeStates = ensureOfficeStates(next);
            next.officeStates.bank.mood = next.officeStates.bank.wasRudeToThem ? 'Angry' : 'Happy';
            next.officeStates.bank.lastMemory = `Opened a Mzansi Savings account with ${formatRand(deposit)}.`;
            headline = `Savings Account Opened (${formatRand(deposit)})`;
            detail = openRes.msg;
            npcReply = `"Welcome aboard! Your ${formatRand(deposit)} savings account is now active and earning interest."`;
            tone = 'good';
            badges.push(`Saved ${formatRand(deposit)}`);
          } else {
            ok = false;
            headline = 'Account Not Opened';
            detail = openRes.msg;
            npcReply = `"${openRes.msg}"`;
            tone = 'bad';
          }
        }
      }
    } else if (actionId === 'pay_loan') {
      const debt = next.officeBankDebt ?? 0;
      if (debt <= 0) {
        ok = false;
        headline = 'No Office Debt';
        detail = 'You have R0 overdue loan balance with Mrs. Naidoo.';
        npcReply = '"Your Bank Office loan balance is completely clear."';
        tone = 'normal';
      } else if (next.money < debt) {
        ok = false;
        headline = 'Insufficient Cash';
        detail = `You need ${formatRand(debt)} cash to pay off your loan in full.`;
        npcReply = `"You still owe ${formatRand(debt)}. Please bring the full amount before next month."`;
        tone = 'bad';
      } else {
        next.money -= debt;
        next.officeBankDebt = 0;
        next.officeBankLastDeclineReason = null;
        next.reputation = clampStat((next.reputation ?? 50) + 10);
        next.stats.happiness = clampStat(next.stats.happiness + 12);
        npc.wasRudeToThem = false;
        npc.mood = 'Happy';
        npc.lastMemory = `Paid off the full ${formatRand(debt)} bank loan on time.`;
        next.financialLedger = [
          createLedgerEntry(next.age, next.months, 'General', `Repaid Bank Office Loan`, -debt, next.money),
          ...(next.financialLedger ?? []).slice(0, 140),
        ];
        headline = `Loan Paid Off! (-${formatRand(debt)})`;
        detail = 'Debt cleared! No more -30 monthly Happiness penalty (+10 Reputation, +12 Happiness).';
        npcReply = `"Thank you for settling ${formatRand(debt)} in full. Your credit standing is restored!"`;
        tone = 'good';
        badges.push(`-${formatRand(debt)}`, 'Debt Cleared', 'Happiness +12');
      }
    } else if (actionId === 'ask_why_declined') {
      const reason =
        next.officeBankLastDeclineReason ??
        (npc.wasRudeToThem
          ? 'You were rude during a previous visit — apologize first.'
          : 'Improve Smarts (45+), keep Reputation 40+, and stay clear of criminal trouble.');
      headline = 'Credit Review Explanation';
      detail = reason;
      npcReply = `"Let me explain clearly: ${reason}"`;
      tone = 'normal';
    } else if (actionId === 'be_rude') {
      npc.wasRudeToThem = true;
      npc.mood = 'Angry';
      npc.lastMemory = 'You shouted and disrespected Mrs. Naidoo across the bank desk!';
      next.reputation = clampStat((next.reputation ?? 50) - 12);
      next.stats.happiness = clampStat(next.stats.happiness - 5);
      ok = false;
      headline = 'Mrs. Naidoo Remembers!';
      detail = 'You snapped rudely at Mrs. Naidoo! She will stay Angry every time you return (-12 Reputation).';
      npcReply = `"Excuse me?! Do NOT speak to me like that in my branch! Leave my desk immediately!"`;
      tone = 'bad';
      badges.push('Mood: Angry (Persistent)', 'Rep -12');
    } else if (actionId === 'apologize_polite') {
      npc.wasRudeToThem = false;
      npc.mood = 'Calm';
      npc.lastMemory = 'Apologized politely to Mrs. Naidoo.';
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      headline = 'Apology Accepted';
      detail = 'You spoke respectfully and apologized. Mrs. Naidoo forgave you (Mood: Calm).';
      npcReply = `"Thank you for speaking with respect. Let us start fresh — please sit."`;
      tone = 'good';
      badges.push('Mood: Calm');
    }
  } else if (officeId === 'principal') {
    if (actionId === 'apologize') {
      next.schoolTroublePending = false;
      next.schoolBonus = Math.min(35, (next.schoolBonus ?? 0) + 4);
      npc.mood = 'Calm';
      npc.lastMemory = 'Apologized sincerely in the Principal Office.';
      next.stats.happiness = clampStat(next.stats.happiness + 5);
      headline = 'Principal Forgave You';
      detail = 'Mr. Dlamini appreciated your honesty (+4% School standing, +5 Happiness).';
      npcReply = `"Good! Respect starts with owning your mistakes. Back to class, learner!"`;
      tone = 'good';
      badges.push('Trouble Cleared', 'Happiness +5');
    } else if (actionId === 'lie') {
      if (Math.random() < 0.35 && next.stats.smarts >= 65) {
        next.schoolTroublePending = false;
        npc.mood = 'Neutral';
        npc.lastMemory = 'Talked your way out of detention.';
        headline = 'Got Away With It';
        detail = 'Mr. Dlamini squinted but bought your smooth excuse this time.';
        npcReply = `"Hmm... fine, I have no proof. Do NOT land in my office again!"`;
        tone = 'normal';
        badges.push('No Detention');
      } else {
        next.schoolTroublePending = true;
        next.schoolBonus = Math.max(-35, (next.schoolBonus ?? 0) - 8);
        next.stats.happiness = clampStat(next.stats.happiness - 15);
        npc.mood = 'Angry';
        npc.lastMemory = 'Caught lying in the Principal Office!';
        ok = false;
        headline = 'Caught Lying! Detention Issued';
        detail = 'Mr. Dlamini saw straight through your lie! Grades dropped & Happiness -15.';
        npcReply = `"DO NOT LIE TO ME IN MY OWN OFFICE!! One week detention AND I am calling home!"`;
        tone = 'bad';
        badges.push('Detention', 'Happiness -15');
      }
    } else if (actionId === 'tell_truth') {
      next.schoolTroublePending = false;
      next.stats.smarts = clampStat(next.stats.smarts + 3);
      npc.mood = 'Calm';
      npc.lastMemory = 'Told the whole truth calmly.';
      headline = 'Honesty Respected';
      detail = 'Mr. Dlamini gave you a fair warning (+3 Smarts).';
      npcReply = `"Thank you for telling the truth. Write a reflection paragraph and return to class."`;
      tone = 'good';
      badges.push('Smarts +3', 'Mood: Calm');
    } else if (actionId === 'blame_friend') {
      next.schoolTroublePending = false;
      npc.mood = 'Stressed';
      npc.lastMemory = 'Snitched on a classmate to save yourself.';
      next.reputation = clampStat((next.reputation ?? 50) - 10);
      const friend = (next.contacts ?? []).find((c) => c.group === 'Friends');
      if (friend) {
        friend.status = clampStat(friend.status - 25);
        friend.mood = 'Angry';
        friend.angryMonthsRemaining = 3;
      }
      headline = 'Blamed Your Friend!';
      detail = 'You escaped detention, but your friend is furious (-25% Rel, -10 Reputation)!';
      npcReply = `"Wait — you say they started it? Fine, go, I'm calling them in next."`;
      tone = 'bad';
      badges.push('Friend Angry -25%', 'Rep -10');
    }
  } else if (officeId === 'clinic') {
    if (actionId === 'get_treated') {
      const fee = next.age < 18 ? 0 : Math.min(next.money, 350);
      if (next.age >= 18 && next.money < 350 && !next.activeSickness) {
        ok = false;
        headline = 'Clinic Consultation R350';
        detail = 'Adults need R350 for full treatment (free for minors under 18).';
        npcReply = `"Shame, clinic treatment for adults is R350 at reception, my child."`;
        tone = 'bad';
      } else {
        if (fee > 0) next.money -= fee;
        const cured = next.activeSickness;
        next.activeSickness = null;
        next.stats.health = clampStat(next.stats.health + 22);
        next.stats.happiness = clampStat(next.stats.happiness + 8);
        npc.mood = 'Happy';
        npc.lastMemory = cured ? `Treated and cured ${cured}.` : 'Provided compassionate clinic care.';
        headline = cured ? `Cured ${cured}! (+22 Health)` : 'Clinic Treatment Complete (+22 Health)';
        detail = `Nurse Zanele looked after you gently (${fee === 0 ? 'Free Care' : `-${formatRand(fee)}`}).`;
        npcReply = `"There we go, my child! Rest up, drink water, and you'll be strong again."`;
        tone = 'good';
        badges.push('Health +22', 'Happiness +8');
        if (fee > 0) badges.push(`-${formatRand(fee)}`);
      }
    } else if (actionId === 'ask_medicine') {
      const medCost = next.age < 18 ? 0 : 120;
      if (next.money < medCost) {
        ok = false;
        headline = 'Need R120';
        detail = 'Prescription medicine pack costs R120.';
        npcReply = '"Sorry sweetheart, the pharmacy pack is R120."';
        tone = 'bad';
      } else {
        next.money -= medCost;
        next.stats.health = clampStat(next.stats.health + 10);
        if (next.activeSickness && Math.random() < 0.75) next.activeSickness = null;
        npc.mood = 'Calm';
        npc.lastMemory = 'Dispensed pain & vitamin medication.';
        headline = 'Medicine Collected (+10 Health)';
        detail = `Nurse Zanele packed painkillers and vitamins for you.`;
        npcReply = `"Take two tablets after meals — look after yourself, okay?"`;
        tone = 'good';
        badges.push('Health +10');
      }
    } else if (actionId === 'check_health') {
      npc.mood = 'Calm';
      const statusText = next.activeSickness
        ? `Active Sickness: ${next.activeSickness} (Needs Treatment!)`
        : next.stats.health >= 75
        ? 'Vitals look strong and healthy!'
        : 'Blood pressure & energy slightly low — get some rest.';
      headline = `Health Check: ${next.stats.health}%`;
      detail = `${statusText} Smoking: ${next.smokingAddiction ?? 0}%, Alcohol: ${next.alcoholAddiction ?? 0}%.`;
      npcReply = `"Your vitals read ${next.stats.health}%. ${statusText}"`;
      tone = next.activeSickness ? 'bad' : 'good';
      badges.push(`Health ${next.stats.health}%`);
    }
  } else if (officeId === 'police') {
    if (actionId === 'report_crime') {
      next.reputation = clampStat((next.reputation ?? 50) + 6);
      next.karma = clampStat((next.karma ?? 50) + 8);
      next.hasPoliceFriend = true;
      npc.mood = 'Calm';
      npc.lastMemory = 'Filed an official SAPS crime statement.';
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      headline = 'Crime Reported to SAPS';
      detail = 'Officer Petersen logged your statement (+6 Reputation, +8 Karma).';
      npcReply = `"Case docket opened. Thank you for cooperating with SAPS, citizen."`;
      tone = 'good';
      badges.push('Rep +6', 'Karma +8');
    } else if (actionId === 'pay_fine') {
      const fine = Math.max(500, (next.wantedStars ?? 0) * 1500);
      if ((next.wantedStars ?? 0) === 0 && !next.hasCriminalRecord) {
        ok = false;
        headline = 'No Fines Owing';
        detail = 'SAPS records show 0 active warrants or fines.';
        npcReply = `"Your ID comes back clean on our terminal. Move along."`;
        tone = 'normal';
      } else if (next.money < fine) {
        npc.mood = 'Angry';
        ok = false;
        headline = `Cannot Afford ${formatRand(fine)} Fine`;
        detail = `You need ${formatRand(fine)} to settle your active SAPS warrant/fine.`;
        npcReply = `"That fine is ${formatRand(fine)}! Come back with the cash or we lock you up!"`;
        tone = 'bad';
      } else {
        next.money -= fine;
        next.wantedStars = 0;
        next.hasCriminalRecord = false;
        npc.mood = 'Neutral';
        npc.lastMemory = `Paid ${formatRand(fine)} fine and cleared warrants.`;
        next.financialLedger = [
          createLedgerEntry(next.age, next.months, 'Crime & Legal', `SAPS Fine Settlement`, -fine, next.money),
          ...(next.financialLedger ?? []).slice(0, 140),
        ];
        headline = `Fine Paid (-${formatRand(fine)})`;
        detail = 'All active SAPS wanted stars & fines cleared!';
        npcReply = `"Receipt printed. Warrants cleared — stay out of trouble."`;
        tone = 'good';
        badges.push(`-${formatRand(fine)}`, 'Warrants Cleared');
      }
    } else if (actionId === 'get_arrested') {
      npc.mood = 'Angry';
      npc.lastMemory = 'Surrendered / got booked at the SAPS Charge Desk.';
      next.jailCount = (next.jailCount ?? 0) + 1;
      next.hasCriminalRecord = true;
      next.wantedStars = 0;
      next.job = null;
      next.prison = createPrisonSentence('Surrendered at Police Station Office', 1);
      next.stats.happiness = clampStat(next.stats.happiness - 20);
      ok = false;
      headline = 'Booked Into SAPS Cells!';
      detail = 'Officer Petersen cuffed you and sent you to Kgosi Mampuru Prison (12 months, R2,500 bail).';
      npcReply = `"Empty your pockets onto the counter. Cell block B is waiting for you!"`;
      tone = 'bad';
      badges.push('Arrested (12 mo)', 'Happiness -20');
    }
  }

  next.officeStates[officeId] = npc;
  next.logs.push({
    id: `log_off_${officeId}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🏢 [${npc.signTitle} - ${npc.npcName}] ${headline || detail}`,
    tone: tone === 'good' ? 'good' : tone === 'bad' ? 'bad' : 'normal',
  });
  syncDynamicClass(next);
  syncAchievements(next);

  return {
    state: next,
    ok,
    headline,
    detail,
    npcReply,
    tone,
    badges,
    newMood: npc.mood,
  };
}

export function startMovieStoryline(
  prev: SimState,
  storylineId?: string,
  bypassTrigger = false
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const chosen = storylineId
    ? getMovieStorylineById(storylineId)
    : pickEligibleMovieStoryline(next) ?? MOVIE_STORYLINES_50[0];

  if (!chosen) {
    return { state: prev, ok: false, msg: 'No eligible movie storyline found.' };
  }

  // #11 Caregiver strictly requires Wife + 2 Kids when respecting trigger rules
  if (!bypassTrigger && !isMovieStorylineEligible(chosen, next)) {
    return {
      state: prev,
      ok: false,
      msg: `Storyline #${chosen.number} "${chosen.title}" requires: ${chosen.triggerRule}`,
    };
  }

  next.activeMovieStory = createActiveMovieState(chosen);
  next.pendingMoviePromptId = null;
  const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
  next.logs.push({
    id: `log_movie_start_${chosen.id}_${Date.now()}`,
    age: next.age,
    months: next.months ?? 0,
    text: `${agePrefix} - ${chosen.title} (${chosen.genre}) began unfolding in your life.`,
    tone: 'milestone',
    isStorylineThread: true,
  });
  return {
    state: next,
    ok: true,
    msg: `${chosen.title} has begun.`,
  };
}

export function performMovieDailyLifeAction(
  prev: SimState,
  actionType: MovieDailyLifeType
): { state: SimState; ok: boolean; msg: string } {
  const active = prev.activeMovieStory;
  if (!active || active.finished) {
    return { state: prev, ok: false, msg: 'No active movie scene right now.' };
  }
  const story = getMovieStorylineById(active.storylineId);
  if (!story) return { state: prev, ok: false, msg: 'Storyline not found.' };

  const scene = getMovieScene(story, active.currentScene);
  const next: SimState = structuredClone(prev);
  const nextActive = next.activeMovieStory!;

  let moneyDelta = scene.dailyLife.moneyDelta;
  let healthDelta = scene.dailyLife.healthDelta;
  let happyDelta = scene.dailyLife.happinessDelta;
  let label = scene.dailyLife.label;

  if (actionType === 'eat') {
    moneyDelta = -45;
    healthDelta = 3;
    happyDelta = 2;
    label = 'Ate warm pap & stew';
  } else if (actionType === 'sleep') {
    moneyDelta = 0;
    healthDelta = 4;
    happyDelta = 3;
    label = 'Slept and recovered strength';
  } else if (actionType === 'work') {
    moneyDelta = 280;
    healthDelta = -1;
    happyDelta = 1;
    label = 'Worked honest hustle shift';
  } else if (actionType === 'bills') {
    moneyDelta = -180;
    healthDelta = 0;
    happyDelta = 4;
    label = 'Paid electricity & household bills';
  }

  next.money = next.money + moneyDelta;
  next.stats.health = clampStat(next.stats.health + healthDelta);
  next.stats.happiness = clampStat(next.stats.happiness + happyDelta);
  nextActive.dailyLifeDoneForScene = true;
  nextActive.lastOutcomeText = `Daily Life: ${label} (${moneyDelta >= 0 ? '+' : ''}${formatRand(moneyDelta)}).`;

  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    msg: nextActive.lastOutcomeText,
  };
}

export function advanceMovieStorylineScene(
  prev: SimState,
  choiceIndex: number
): { state: SimState; ok: boolean; finished: boolean; msg: string } {
  const active = prev.activeMovieStory;
  if (!active || active.finished) {
    return { state: prev, ok: false, finished: false, msg: 'No active movie storyline.' };
  }

  const story = getMovieStorylineById(active.storylineId);
  if (!story) {
    return { state: prev, ok: false, finished: false, msg: 'Storyline definition missing.' };
  }

  const scene = getMovieScene(story, active.currentScene);
  const choice = scene.choices[choiceIndex] ?? scene.choices[0];
  const next: SimState = structuredClone(prev);
  const nextActive = next.activeMovieStory!;

  next.money += choice.moneyDelta;
  next.stats.health = clampStat(next.stats.health + choice.healthDelta);
  next.stats.happiness = clampStat(next.stats.happiness + choice.happinessDelta);
  next.stats.smarts = clampStat(next.stats.smarts + choice.smartsDelta);
  next.stressLevel = clampStat((next.stressLevel ?? 20) + choice.stressDelta);

  // Apply relationship effect to primary Partner/Family contact
  if (choice.relationshipDelta !== 0 && Array.isArray(next.contacts) && next.contacts.length > 0) {
    const target =
      next.contacts.find((c) => c.group === 'Partner') ??
      next.contacts.find((c) => c.group === 'Parents') ??
      next.contacts[0];
    if (target) {
      target.status = clampStat(target.status + choice.relationshipDelta);
    }
  }

  // High cumulative stress triggers stress hair thinning
  if ((next.stressLevel ?? 0) >= 90 && next.appearance && next.appearance.hairStyle !== 'fade') {
    next.appearance = { ...next.appearance, hairStyle: 'fade' };
  }

  nextActive.karmaScore += choice.karmaDelta;
  nextActive.lastOutcomeText = choice.outcomeText;
  nextActive.dailyLifeDoneForScene = false;

  if (active.currentScene >= 100) {
    const isGood = nextActive.karmaScore >= 0;
    const endingTitle = isGood ? story.endings.goodTitle : story.endings.badTitle;
    const endingSummary = isGood ? story.endings.goodSummary : story.endings.badSummary;
    const achTitle = scene.achievementTitle;
    nextActive.finished = true;
    nextActive.chosenEndingTitle = endingTitle;
    nextActive.chosenEndingSummary = endingSummary;
    nextActive.unlockedAchievementTitle = achTitle;

    const achSet = new Set(next.unlockedAchievements ?? []);
    achSet.add(`story_${story.id}`);
    next.unlockedAchievements = Array.from(achSet);

    const completedList = [...(next.completedMovieStories ?? [])];
    if (!completedList.some((c) => c.id === story.id)) {
      completedList.push({
        id: story.id,
        number: story.number,
        title: story.title,
        genre: story.genre,
        endingTitle,
        achievementTitle: achTitle,
        isGoodEnding: isGood,
        completedAge: next.age,
        karmaScore: nextActive.karmaScore,
      });
    }
    next.completedMovieStories = completedList;

    const agePrefix = formatAgeLabel(next.age, next.months ?? 0);
    next.logs.push({
      id: `log_movie_end_${story.id}_${Date.now()}`,
      age: next.age,
      months: next.months ?? 0,
      text: `${agePrefix}: 🎬 FINALE #${story.number} "${story.title}" — Ending: ${endingTitle}! 🏆 Achievement: ${achTitle}. ${endingSummary}`,
      tone: isGood ? 'milestone' : 'bad',
    });
    syncDynamicClass(next);
    syncAchievements(next);
    return {
      state: next,
      ok: true,
      finished: true,
      msg: `🎬 Ending Unlocked: ${endingTitle}! 🏆 ${achTitle}`,
    };
  }

  nextActive.currentScene = active.currentScene + 1;
  syncDynamicClass(next);
  return {
    state: next,
    ok: true,
    finished: false,
    msg: choice.outcomeText,
  };
}

export function dismissActiveMovieStoryline(prev: SimState): SimState {
  const next: SimState = structuredClone(prev);
  next.activeMovieStory = null;
  next.pendingMoviePromptId = null;
  return next;
}

// ==========================================
// PRISON MODE FULL-GAME SWAP HELPERS
// ==========================================

export function assignPrisonJob(
  prev: SimState,
  jobId: PrisonJobId
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const def = PRISON_JOBS_CATALOG.find((j) => j.id === jobId);
  if (!def) return { state: prev, ok: false, msg: 'Prison job not found.' };

  p.prisonJob = jobId;
  p.jobSuspensionShifts = 0;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `🧹 Assigned Prison Job: ${def.title} (${def.subtitle})`;
  p.lastEventText = msg;
  next.logs.push({ id: `log_pjob_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone: 'good' });
  return { state: next, ok: true, msg };
}

export function workPrisonJobShift(
  prev: SimState
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);

  if ((p.hospitalMonthsLeft ?? 0) > 0 || (p.solitaryMonthsLeft ?? 0) > 0) {
    return { state: prev, ok: false, msg: 'Locked in Hospital/Solitary — Serve Time (-5 Months) first!', tone: 'bad' };
  }

  if (!p.prisonJob) {
    return { state: prev, ok: false, msg: 'Pick a Prison Job first (Kitchen, Laundry, Toilets, Library, Garden)!', tone: 'bad' };
  }

  if ((p.jobSuspensionShifts ?? 0) > 0) {
    p.jobSuspensionShifts = Math.max(0, (p.jobSuspensionShifts ?? 1) - 1);
    const msg = `⏳ Suspended from ${p.prisonJob} (${p.jobSuspensionShifts} shifts left before you can return).`;
    p.lastEventText = msg;
    return { state: next, ok: false, msg, tone: 'bad' };
  }

  const def = PRISON_JOBS_CATALOG.find((j) => j.id === p.prisonJob) ?? PRISON_JOBS_CATALOG[0];
  const agePrefix = formatAgeLabel(next.age, next.months);

  // 9 Random Prison Work Inconveniences (65% clean shift, 35% random inconvenience)
  const roll = Math.random();
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  if (roll < 0.05) {
    // 1. Big Joe steals your food -> fight -> lose job for 3 shifts
    p.prisonJob = null;
    p.jobSuspensionShifts = 3;
    next.stats.health = clampStat(Math.max(5, next.stats.health - 10));
    msg = '⚠️ Big Joe stole your shift rations! Brawl broke out — lost Prison Job for 3 shifts (-10 Health)!';
    tone = 'bad';
  } else if (roll < 0.1 && (p.tools ?? []).includes('Spoon')) {
    // 2. Cell search finds your Spoon -> lose Spoon
    p.tools = (p.tools ?? []).filter((t) => t !== 'Spoon');
    p.conduct = Math.max(0, p.conduct - 6);
    msg = '🚨 Surprise cell search found your hidden Spoon! Contraband confiscated (-6 Behaviour)!';
    tone = 'bad';
  } else if (roll < 0.14 && p.prisonJob !== 'Clean Toilets') {
    // 3. Warder Van Der Merwe dislikes you -> moves you to Clean Toilets
    p.prisonJob = 'Clean Toilets';
    msg = '👮🏻 Warder Van Der Merwe barked at you and reassigned you to Clean Toilets!';
    tone = 'bad';
  } else if (roll < 0.18) {
    // 4. Small Thabo gets sick -> no help today (only half pay)
    const halfPay = Math.round(def.commissaryPay / 2);
    p.commissaryMoney = (p.commissaryMoney ?? 0) + halfPay;
    msg = `🤒 Small Thabo was sick in the clinic — worked solo for +R${halfPay} Commissary.`;
    tone = 'normal';
  } else if (roll < 0.22 && p.prisonJob === 'Laundry') {
    // 5. Laundry truck leaves early -> learn timing
    p.commissaryMoney = (p.commissaryMoney ?? 0) + def.commissaryPay;
    const know = p.knowledge ?? [];
    if (!know.includes('Truck leaves Tuesday 6am — need Civilian Clothes')) {
      p.knowledge = [...know, 'Truck leaves Tuesday 6am — need Civilian Clothes'];
    }
    msg = `🚚 Worked ${def.title} (+R${def.commissaryPay} Commissary), saw the laundry truck leave at 6:00 AM sharp!`;
    tone = 'good';
  } else if (roll < 0.26) {
    // 6. Another inmate snitches -> -10 Behaviour
    p.conduct = Math.max(0, p.conduct - 10);
    msg = '🐍 Another inmate snitched on your block crew (-10 Behaviour)!';
    tone = 'bad';
  } else if (roll < 0.31) {
    // 7. You get sick -> miss pay, -10 Health
    next.stats.health = clampStat(Math.max(5, next.stats.health - 10));
    msg = '🤢 Food poisoning hit during shift — sent back to bunk empty-handed (-10 Health)!';
    tone = 'bad';
  } else if (roll < 0.35) {
    // 8. Mom didn't visit -> -6 Happiness, still get pay
    p.commissaryMoney = (p.commissaryMoney ?? 0) + def.commissaryPay;
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    msg = `💔 Worked ${def.title} (+R${def.commissaryPay} Commissary), but Mom missed visiting slot (-6 Happiness).`;
    tone = 'normal';
  } else {
    // 9. Clean smooth shift!
    p.commissaryMoney = (p.commissaryMoney ?? 0) + def.commissaryPay;
    p.conduct = Math.min(100, p.conduct + def.behaviourDelta);
    if (def.smartsDelta > 0) next.stats.smarts = clampStat(next.stats.smarts + def.smartsDelta);
    if (def.healthDelta !== 0) next.stats.health = clampStat(next.stats.health + def.healthDelta);
    p.jobsDone += 1;
    if (p.prisonJob === 'Laundry') {
      p.tunnelDaysProgress = (p.tunnelDaysProgress ?? 0) + 5;
    }
    msg = `✅ Work Shift done. +R${def.commissaryPay} Commissary (Now R${p.commissaryMoney}). Behaviour +${def.behaviourDelta}${def.smartsDelta > 0 ? `, Smarts +${def.smartsDelta}` : ''}${def.healthDelta > 0 ? `, Health +${def.healthDelta}` : ''}.`;
    tone = 'good';
  }

  p.lastEventText = msg;
  next.logs.push({ id: `log_pshift_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone });
  syncDynamicClass(next);
  return { state: next, ok: true, msg, tone };
}

export function transferBankToCommissary(
  prev: SimState,
  amount: number
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const cleanAmount = Math.floor(amount);
  if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
    return { state: prev, ok: false, msg: 'Choose a valid amount to transfer.' };
  }
  if (prev.money < cleanAmount) {
    return {
      state: prev,
      ok: false,
      msg: `Not enough Bank balance (Bank: ${formatRand(prev.money)}).`,
    };
  }
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  next.money -= cleanAmount;
  p.commissaryMoney = (p.commissaryMoney ?? 0) + cleanAmount;
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `You transferred ${formatRand(cleanAmount)} from Bank to Commissary.`;
  p.lastEventText = msg;
  next.logs.push({
    id: `log_ptrans_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🔒 ${msg}`,
    tone: 'good',
  });
  return { state: next, ok: true, msg };
}

export function buyPrisonCatalogItem(
  prev: SimState,
  itemId: string
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const item: PrisonCatalogItemDef | undefined = PRISON_COMMISSARY_CATALOG.find((i) => i.id === itemId);
  if (!item) return { state: prev, ok: false, msg: 'Item not found in commissary.' };

  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const comm = p.commissaryMoney ?? 0;
  const respect = p.respect ?? 0;
  const ownedAssets = p.prisonAssets ?? [];
  const ownedTools = p.tools ?? [];

  if (
    (item.kind === 'tool' && ownedTools.includes(item.name)) ||
    (item.kind === 'asset' && ownedAssets.includes(item.name))
  ) {
    return {
      state: prev,
      ok: false,
      msg: `You already own ${item.name}. Used for: ${item.usedFor ?? item.description}.`,
    };
  }

  if (typeof item.minRespect === 'number' && respect < item.minRespect) {
    return {
      state: prev,
      ok: false,
      msg: `Locked: ${item.name} needs Respect ${item.minRespect}%+ (you have ${respect}%).`,
    };
  }

  // Alternate trade unlock: Smuggled Phone can be traded for 1x Cigarettes + Respect 50%+
  const canTradePhone =
    item.id === 'smuggled_phone' &&
    comm < item.price &&
    ownedAssets.includes('Cigarettes') &&
    respect >= 50;

  if (!canTradePhone && comm < item.price) {
    const need = item.price - comm;
    return {
      state: prev,
      ok: false,
      msg: `Needs ${formatRand(item.price)} Commissary • You have ${formatRand(comm)} • Need ${formatRand(need)} more. Transfer from Bank, work a shift, or ask family.`,
    };
  }

  if (canTradePhone) {
    p.prisonAssets = ownedAssets.filter((a) => a !== 'Cigarettes');
  } else {
    p.commissaryMoney = comm - item.price;
  }

  let confiscatedShank = false;
  if (item.kind === 'tool') {
    if (item.id === 'shank') {
      p.strength = clampStat((p.strength ?? 45) + 5);
      p.respect = Math.min(100, (p.respect ?? 0) + 5);
      if (Math.random() < 0.2) {
        confiscatedShank = true;
        p.conduct = Math.max(0, p.conduct - 6);
      } else {
        const list = new Set(p.tools ?? []);
        list.add(item.name);
        p.tools = Array.from(list);
      }
    } else {
      const list = new Set(p.tools ?? []);
      list.add(item.name);
      p.tools = Array.from(list);
    }
  } else {
    const list = new Set(p.prisonAssets ?? []);
    list.add(item.name);
    p.prisonAssets = Array.from(list);
    if (item.id === 'extra_blanket' || item.id === 'extra_food') {
      next.stats.health = clampStat(next.stats.health + 6);
    } else if (item.id === 'radio') {
      next.stats.happiness = clampStat(next.stats.happiness + 8);
    } else if (item.id === 'cigarettes') {
      next.stats.happiness = clampStat(next.stats.happiness + 8);
    } else if (item.id === 'spaza_snacks') {
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      next.stats.health = clampStat(next.stats.health + 3);
      p.conduct = Math.max(0, p.conduct - 2);
    } else if (item.id === 'bible') {
      p.conduct = Math.min(100, p.conduct + 10);
      next.stats.happiness = clampStat(next.stats.happiness + 5);
    }
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = canTradePhone
    ? `${item.emoji} Traded 1x Cigarettes + Respect for ${item.name}!`
    : confiscatedShank
    ? `🚨 Cell search! Warder confiscated your Shank (Solitary 1 day, Behaviour -6).`
    : item.id === 'cigarettes'
    ? `You bought Cigarettes. Happiness +8.`
    : item.id === 'spaza_snacks'
    ? `You bought Spaza Snacks. Happiness +8, Health +3, Behaviour -2.`
    : `${item.emoji} Bought ${item.name} for R${item.price} Commissary!`;
  p.lastEventText = msg;
  next.logs.push({
    id: `log_pbuy_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🔒 ${msg}`,
    tone: confiscatedShank ? 'bad' : 'good',
  });
  return { state: next, ok: true, msg };
}

export function askThaboForFreeSpoon(
  prev: SimState
): { state: SimState; ok: boolean; msg: string } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const ownedTools = p.tools ?? [];
  if (ownedTools.includes('Spoon')) {
    return {
      state: prev,
      ok: false,
      msg: 'You already own a Spoon. Used for: Dig Tunnel escape.',
    };
  }
  p.tools = Array.from(new Set([...ownedTools, 'Spoon']));
  p.respect = Math.min(100, (p.respect ?? 0) + 2);
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = '🔧 Small Thabo slipped you a spare Spoon for free! (Respect +2, Spoon +1)';
  p.lastEventText = msg;
  next.logs.push({
    id: `log_pfspoon_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🔒 ${msg}`,
    tone: 'good',
  });
  return { state: next, ok: true, msg };
}

export function interactWithPrisonRelationship(
  prev: SimState,
  relId: PrisonRelationshipPerson['id'],
  action: 'talk' | 'befriend' | 'ask_help'
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const rels = p.prisonRelationships ?? createDefaultPrisonRelationships();
  const person = rels.find((r) => r.id === relId);
  if (!person) return { state: prev, ok: false, msg: 'Prison contact not found.', tone: 'bad' };

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  if (relId === 'mom_visiting' || relId === 'dad_visiting') {
    person.relation = clampStat(person.relation + (action === 'talk' ? 8 : 12));
    next.stats.happiness = clampStat(next.stats.happiness + 7);
    if (action === 'ask_help') {
      if ((p.commissaryMoney ?? 0) < 2500) {
        p.commissaryMoney = (p.commissaryMoney ?? 0) + 120;
        msg = `${person.emoji} ${person.name} slipped R120 onto your Commissary account during visiting day! (+7 Happiness)`;
      } else {
        msg = `${person.emoji} ${person.name} held your hands through the glass and prayed for your strength.`;
      }
    } else {
      msg = `${person.emoji} Spent quality visiting time with ${person.name} (+7 Happiness, Relation ${person.relation}%).`;
    }
  } else if (relId === 'small_thabo') {
    const thaboInmate = p.inmates?.find((i) => i.id === 'small_thabo');
    person.relation = clampStat(person.relation + (action === 'befriend' ? 18 : 10));
    if (person.relation >= 68) {
      person.status = 'Friend';
      if (thaboInmate) {
        thaboInmate.status = 'Friend';
        thaboInmate.relation = person.relation;
      }
    }
    if (action === 'ask_help') {
      const know = p.knowledge ?? [];
      const tip =
        p.prisonJob === 'Laundry'
          ? 'Need Small Thabo as Friend for Laundry Truck escape'
          : 'Tunnel exit connects under Laundry Room job';
      if (!know.includes(tip)) p.knowledge = [...know, tip];
      msg = `🧑🏾 Small Thabo leaned closer: "Checka, get a Laundry job and watch the Tuesday 6am truck." (Status: ${person.status})`;
    } else {
      msg = `🧑🏾 Chatted & backed up Cellmate Small Thabo (Relation ${person.relation}%, Status: ${person.status}).`;
    }
  } else if (relId === 'big_joe') {
    const bigJoeInmate = p.inmates?.find((i) => i.id === 'big_joe');
    if (action === 'ask_help' || action === 'befriend') {
      if ((p.strength ?? 45) >= 60 || Math.random() < 0.45) {
        person.relation = clampStat(person.relation + 12);
        person.status = person.relation >= 60 ? 'Respects You' : 'Truce';
        if (bigJoeInmate) bigJoeInmate.relation = person.relation;
        p.respect = Math.min(100, p.respect + 6);
        msg = '😤 Big Joe respected your backbone in the yard (+6 Respect, Truce)!';
      } else {
        next.stats.health = clampStat(Math.max(5, next.stats.health - 12));
        msg = '😤 Big Joe shoved you away from the benches (-12 Health)! Train in the Exercise Yard!';
        tone = 'bad';
      }
    } else {
      person.relation = clampStat(person.relation + 4);
      msg = '😤 Kept polite distance while nodding at Big Joe in the canteen.';
    }
  } else if (relId === 'warder_van_der_merwe') {
    if (action === 'ask_help') {
      const know = p.knowledge ?? [];
      if (!know.includes('Van Der Merwe takes bribe and snitches')) {
        p.knowledge = [...know, 'Van Der Merwe takes bribe and snitches'];
      }
      msg = '👮🏻 Warder Van Der Merwe glared: "Try bribe me and I add five years myself!" (🧠 Learned warning!)';
      tone = 'bad';
    } else {
      person.relation = clampStat(person.relation + 5);
      p.conduct = Math.min(100, p.conduct + 4);
      msg = '👮🏻 Answered "Yes sir" at roll call — kept Warder Van Der Merwe off your back (+4 Behaviour).';
    }
  } else if (relId === 'prison_pastor') {
    person.relation = clampStat(person.relation + 10);
    p.conduct = Math.min(100, p.conduct + 6);
    next.stats.happiness = clampStat(next.stats.happiness + 8);
    msg = '⛪ Prison Pastor prayed with you in chapel (+8 Happiness, +6 Behaviour).';
  } else if (relId === 'lawyer_parole') {
    person.relation = clampStat(person.relation + 10);
    if (action === 'ask_help') {
      p.warderName = 'Warder Nkosi';
      p.conduct = Math.min(100, p.conduct + 5);
      msg = '⚖️ Adv. Nkosi filed a cell-block transfer request — Warder Nkosi is now assigned to your wing instead of Van Der Merwe (+5 Behaviour)!';
    } else {
      msg = '⚖️ Discussed your Parole Board file & appeal options with Adv. Nkosi.';
    }
  } else {
    // Prison Nurse
    person.relation = clampStat(person.relation + 10);
    next.stats.health = clampStat(next.stats.health + 12);
    msg = '🩺 Prison Nurse treated your bruises and handed you vitamins (+12 Health).';
  }

  p.prisonRelationships = rels;
  p.lastEventText = msg;
  next.logs.push({ id: `log_prel_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone });
  return { state: next, ok: true, msg, tone };
}

export type PrisonModeActivityId =
  | 'exercise_yard'
  | 'work_shift'
  | 'read_book'
  | 'pray'
  | 'play_soccer'
  | 'write_letter'
  | 'family_visiting';

export function performPrisonModeActivity(
  prev: SimState,
  actId: PrisonModeActivityId
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone'] } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.', tone: 'normal' };
  if (actId === 'work_shift') return workPrisonJobShift(prev);

  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  if ((p.hospitalMonthsLeft ?? 0) > 0 || (p.solitaryMonthsLeft ?? 0) > 0) {
    return { state: prev, ok: false, msg: 'Locked in Hospital/Solitary — Serve Time (-5 Months) first!', tone: 'bad' };
  }

  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  const tone: LogItem['tone'] = 'good';

  switch (actId) {
    case 'exercise_yard':
      next.stats.health = clampStat(next.stats.health + 10);
      p.strength = clampStat((p.strength ?? 45) + 5);
      msg = `💪 Exercise Yard session complete! Health +10 (${next.stats.health}%), Strength +5 (${p.strength}).`;
      break;
    case 'read_book':
      next.stats.smarts = clampStat(next.stats.smarts + 5);
      msg = `📖 Read books in the cell block library! Smarts +5 (${next.stats.smarts}%).`;
      break;
    case 'pray':
      next.stats.happiness = clampStat(next.stats.happiness + 5);
      prisonGoodAction(p);
      msg = `🙏 Quiet prayer in cell block. Happiness +5, Behaviour +8 (${p.conduct}%).`;
      break;
    case 'play_soccer':
      p.respect = Math.min(100, p.respect + 3);
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      msg = `⚽ Played yard 5-a-side soccer! Respect +3 (${p.respect}%), Happiness +4.`;
      break;
    case 'write_letter': {
      next.stats.happiness = clampStat(next.stats.happiness + 4);
      const rels = p.prisonRelationships ?? createDefaultPrisonRelationships();
      for (const r of rels) {
        if (r.id === 'mom_visiting' || r.id === 'dad_visiting') {
          r.relation = clampStat(r.relation + 6);
        }
      }
      p.prisonRelationships = rels;
      msg = '✉️ Wrote a heartfelt letter to Mom & Dad (+4 Happiness, Family relation +6).';
      break;
    }
    case 'family_visiting': {
      next.stats.happiness = clampStat(next.stats.happiness + 8);
      const gift = Math.random() < 0.5 ? 100 : 0;
      if (gift > 0) {
        p.commissaryMoney = (p.commissaryMoney ?? 0) + gift;
        msg = 'Mom & Dad visited. They left R100 for Commissary. Happiness +8.';
      } else {
        msg = '🫂 Family Visiting Day! Warm hugs at the glass. Happiness +8.';
      }
      break;
    }
  }

  p.lastEventText = msg;
  next.logs.push({ id: `log_pmact_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: 🔒 ${msg}`, tone });
  syncDynamicClass(next);
  return { state: next, ok: true, msg, tone };
}

export type BitlifePrisonExtraActionId =
  | 'appeal'
  | 'bribe'
  | 'cry'
  | 'conjugal'
  | 'infirmary'
  | 'steal_uniform'
  | 'game_day_100'
  | 'game_day_try'
  | 'game_day_0';

export function performBitlifePrisonExtraAction(
  prev: SimState,
  actionId: BitlifePrisonExtraActionId
): { state: SimState; ok: boolean; msg: string; tone: LogItem['tone']; escaped?: boolean } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.', tone: 'normal' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: LogItem['tone'] = 'good';
  let escaped = false;

  switch (actionId) {
    case 'appeal':
      if (Math.random() > 0.8) {
        p.sentenceMonths = Math.max(0, p.sentenceMonths - 24);
        p.yearsLeft = Math.ceil(Math.max(0, p.sentenceMonths - (p.monthsServed ?? 0)) / 12);
        msg = 'Appeal successful! Sentence reduced by 2 years.';
        tone = 'milestone';
        if (p.sentenceMonths <= (p.monthsServed ?? 0)) {
          const leftover = p.commissaryMoney ?? 0;
          next.prison = null;
          next.hasCriminalRecord = true;
          next.exConWatch = true;
          next.money += leftover;
          msg = 'Appeal successful! Your sentence was cleared — you walked free!';
        }
      } else {
        msg = 'Appeal denied. Sentence stays the same.';
        tone = 'normal';
      }
      break;
    case 'bribe':
      if (Math.random() > 0.7) {
        p.conduct = Math.min(100, (p.conduct ?? 50) + 10);
        msg = 'You successfully bribed the guards for protection.';
        tone = 'good';
      } else {
        p.sentenceMonths += 12;
        p.conduct = Math.max(0, (p.conduct ?? 50) - 10);
        p.yearsLeft = Math.ceil(Math.max(0, p.sentenceMonths - (p.monthsServed ?? 0)) / 12);
        msg = 'Bribe failed! Your prison sentence has been extended by one year for bribery.';
        tone = 'bad';
      }
      break;
    case 'cry':
      next.stats.happiness = clampStat(next.stats.happiness + 2);
      msg = 'You cried. Let it all out.';
      tone = 'normal';
      break;
    case 'conjugal':
      next.stats.happiness = clampStat(next.stats.happiness + 10);
      msg = 'You arranged a conjugal visit.';
      tone = 'good';
      break;
    case 'infirmary':
      next.stats.health = clampStat(next.stats.health + 15);
      msg = 'You visited the infirmary and got medical attention.';
      tone = 'good';
      break;
    case 'steal_uniform':
      if (Math.random() < 0.35) {
        next.prison = null;
        next.hasCriminalRecord = true;
        next.isFugitive = true;
        next.fugitiveDanger = 100;
        escaped = true;
        msg = "You stole a guard's uniform and walked right out! You are now on the run.";
        tone = 'milestone';
      } else {
        p.sentenceMonths += 12;
        p.conduct = Math.max(0, (p.conduct ?? 50) - 10);
        p.yearsLeft = Math.ceil(Math.max(0, p.sentenceMonths - (p.monthsServed ?? 0)) / 12);
        msg = "Failed to steal guard's uniform! +1 year added to sentence.";
        tone = 'bad';
      }
      break;
    case 'game_day_100':
      next.stats.health = clampStat(Math.max(0, next.stats.health - 15));
      p.conduct = Math.max(0, (p.conduct ?? 50) - 10);
      msg = 'Game Day: You gave 100% effort and beat the humongous inmate at chess. He was furious and attacked you!';
      tone = 'bad';
      break;
    case 'game_day_try':
      next.stats.happiness = clampStat(Math.max(0, next.stats.happiness - 5));
      msg = 'Game Day: You tried, but not too hard. You lost to the humongous inmate at chess. He let you walk away.';
      tone = 'normal';
      break;
    case 'game_day_0':
      next.stats.happiness = clampStat(Math.min(100, next.stats.happiness + 5));
      p.respect = Math.min(100, (p.respect ?? 0) + 5);
      msg = 'Game Day: You gave 0% effort and let the humongous inmate win at chess. He was happy and now respects you.';
      tone = 'good';
      break;
  }

  if (next.prison) p.lastEventText = msg;
  next.logs.push({
    id: `log_pextra_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🔒 ${msg}`,
    tone,
  });
  return { state: next, ok: tone !== 'bad', msg, tone, escaped };
}

export function applyBitlifeEscapeGridOutcome(
  prev: SimState,
  outcome: 'start' | 'caught' | 'escaped'
): { state: SimState; ok: boolean; msg: string; grid?: EscapeGridState } {
  if (!prev.prison?.inPrison) return { state: prev, ok: false, msg: 'Not in prison.' };
  const next: SimState = structuredClone(prev);
  const p = ensurePrisonDetails(next.prison!);
  const agePrefix = formatAgeLabel(next.age, next.months);

  if (outcome === 'start') {
    const res = startBitlifeEscapeAttempt(p, next.age);
    if (!res.ok) {
      p.lastEventText = res.msg;
      next.logs.push({
        id: `log_egrid_cap_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: ${res.msg}`,
        tone: 'bad',
      });
    }
    return { state: next, ok: res.ok, msg: res.msg, grid: res.grid };
  }

  if (outcome === 'caught') {
    p.conduct = Math.max(0, (p.conduct ?? 50) - 20);
    p.sentenceMonths += 12;
    p.yearsLeft = Math.ceil(Math.max(0, p.sentenceMonths - (p.monthsServed ?? 0)) / 12);
    const msg = 'Escape FAILED: Caught by guard. +12 months added. Behaviour down.';
    p.lastEventText = msg;
    next.logs.push({
      id: `log_egrid_fail_${Date.now()}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${msg}`,
      tone: 'bad',
    });
    return { state: next, ok: false, msg };
  }

  // escaped
  next.prison = null;
  next.hasCriminalRecord = true;
  next.isFugitive = true;
  next.fugitiveDanger = 100;
  const msg = 'You ESCAPED prison! You are now on the run.';
  next.logs.push({
    id: `log_egrid_win_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone: 'milestone',
  });
  return { state: next, ok: true, msg };
}

export function resolveChildLunchChoice(
  prev: SimState,
  choiceId: ChildLunchChoiceId
): { state: SimState; msg: string } {
  const prompt = prev.pendingChildLunch;
  if (!prompt) return { state: prev, msg: '' };

  const next: SimState = structuredClone(prev);
  const lunch = prompt.lunchAmount;
  next.pendingChildLunch = null;
  next.lastAllowanceDecisionAgeMonths = getTotalAgeMonths(next.age, next.months);
  next.allowancePreference = choiceId;
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let tone: LogItem['tone'] = 'good';

  switch (choiceId) {
    case 'spend_lunch': {
      next.money = Math.max(0, next.money - lunch);
      next.stats.health = clampStat(next.stats.health + 5);
      msg = `🥪 Spent ${formatRand(lunch)} on healthy school lunch! Health +5 (Balance: ${formatRand(next.money)})`;
      break;
    }
    case 'save_it': {
      // The term lunch fund was already added once on +5 MONTHS; keeping it accumulates savings!
      next.stats.health = clampStat(next.stats.health - 2);
      msg = `🐷 Saved all ${formatRand(lunch)} of your lunch money! (Health -2, Saved Balance: ${formatRand(next.money)})`;
      tone = 'milestone';
      break;
    }
    case 'buy_sweets': {
      next.money = Math.max(0, next.money - lunch);
      next.stats.happiness = clampStat(next.stats.happiness + 10);
      next.stats.health = clampStat(next.stats.health - 3);
      msg = `🍬 Spent ${formatRand(lunch)} at the tuckshop on sweets & chips! Happiness +10, Health -3`;
      break;
    }
    case 'share_friend': {
      next.money = Math.max(0, next.money - lunch);
      const contacts = ensureContacts(next);
      const friend =
        contacts.find((c) => c.group === 'Friends' && c.alive !== false) ??
        contacts.find((c) => c.alive !== false);
      if (friend) {
        friend.status = clampStat(friend.status + 10);
        next.contacts = contacts;
      }
      next.reputation = clampStat((next.reputation ?? 50) + 4);
      msg = `🤝 Shared your ${formatRand(lunch)} lunch with ${friend?.name ?? 'a friend'}! Relationship +10`;
      break;
    }
  }

  next.logs.push({
    id: `log_lunch_res_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${msg}`,
    tone,
  });
  syncDynamicClass(next);
  return { state: next, msg };
}

export function dismissLifePathChangedBanner(prev: SimState): SimState {
  if (!prev.lifePathChangedBanner) return prev;
  const next = structuredClone(prev);
  next.lifePathChangedBanner = null;
  return next;
}

export function resolveInteractiveStreetSceneChoice(
  prev: SimState,
  choiceId: string
): { state: SimState; ok: boolean; msg: string; tone: 'good' | 'bad' | 'normal' | 'milestone' } {
  const res = resolveWorldActionScene(prev, choiceId);
  if (!res.ok) return { state: prev, ok: false, msg: res.msg, tone: res.tone };

  const next = res.state;
  const crimesCount = ensureActionCounters(next).crimesCommittedCount;
  if (crimesCount >= 5) {
    next.criminalCompany = ensureCriminalCompanyState(next.criminalCompany, next.name, crimesCount);
  }
  if (res.arrestTriggered && !next.prison?.inPrison) {
    maybeTriggerCopEncounter(next, res.crimeLabel ?? 'Street Hustle', 100, false);
  }
  syncDynamicClass(next);
  syncAchievements(next);
  return { state: next, ok: true, msg: res.msg, tone: res.tone };
}

// ---------- CRIMINAL COMPANY / SELF-EMPLOYED SYNDICATE WRAPPERS ----------

export function foundCriminalCompany(prev: SimState, companyName: string): { state: SimState; msg: string } {
  const next = structuredClone(prev);
  const comp = ensureCriminalCompanyState(
    next.criminalCompany,
    next.name,
    next.actionCounters?.crimesCommittedCount ?? 0
  );
  comp.unlocked = true;
  comp.founded = true;
  comp.startedAge = comp.startedAge ?? next.age;
  comp.companyName = companyName.trim() || comp.companyName;
  if (comp.companyCash === 0 && next.money >= 500) {
    next.money -= 500;
    comp.companyCash = 500;
  }
  next.criminalCompany = comp;
  if (!next.job) {
    next.job = {
      id: 'street_hustler_boss',
      title: 'Street Hustler (Self-Employed)',
      workplace: comp.companyName,
      monthlySalary: 4200,
      isRandomPay: true,
      hoursPerWeek: 24,
      promotions: 0,
      sector: 'Criminal',
    };
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  const msg = `🕶️ Launched "${comp.companyName}" as Street Hustler (Self-Employed)!`;
  next.logs.push({ id: `log_ccomp_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
  return { state: next, msg };
}

export function performCriminalCompanyAction(
  prev: SimState,
  action:
    | { type: 'rename'; name: string }
    | { type: 'deposit'; amount: number }
    | { type: 'withdraw'; amount: number }
    | { type: 'product'; productId: SyndicateProductId }
    | { type: 'price'; price: number }
    | { type: 'territory'; territoryId: SyndicateTerritoryId }
    | { type: 'buy_supply'; units: number; supplier: 'small' | 'cartel' }
    | { type: 'hire_crew'; role: SyndicateCrewRoleId }
    | { type: 'fire_crew'; role: SyndicateCrewRoleId }
    | { type: 'run_cycle' }
    | { type: 'hijack_rank'; target: HijackerRankId }
    | { type: 'hijack_job' }
    | { type: 'crisis'; decision: 'bribe_2000' | 'fight_rivals' | 'move_territory' | 'hire_lookout' | 'lay_low' }
): { state: SimState; ok: boolean; msg: string } {
  const next = structuredClone(prev);
  const comp = ensureCriminalCompanyState(
    next.criminalCompany,
    next.name,
    next.actionCounters?.crimesCommittedCount ?? 0
  );
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let ok = true;

  switch (action.type) {
    case 'rename':
      comp.companyName = action.name.trim() || comp.companyName;
      msg = `Renamed hustle company to "${comp.companyName}".`;
      break;
    case 'deposit': {
      const amt = Math.min(next.money, Math.max(0, action.amount));
      if (amt <= 0) return { state: prev, ok: false, msg: 'No cash to deposit.' };
      next.money -= amt;
      comp.companyCash += amt;
      msg = `Deposited ${formatRand(amt)} into ${comp.companyName}.`;
      break;
    }
    case 'withdraw': {
      const amt = Math.min(comp.companyCash, Math.max(0, action.amount));
      if (amt <= 0) return { state: prev, ok: false, msg: 'No company cash to withdraw.' };
      comp.companyCash -= amt;
      next.money += amt;
      msg = `Withdrew ${formatRand(amt)} profit to personal wallet!`;
      break;
    }
    case 'product': {
      const prod = getSyndicateProduct(action.productId);
      comp.activeProductId = prod.id;
      comp.unitPrice = prod.basePrice;
      msg = `Switched product line to ${prod.emoji} ${prod.name}.`;
      break;
    }
    case 'price':
      comp.unitPrice = action.price;
      msg = `Set street price to ${formatRand(action.price)}.`;
      break;
    case 'territory':
      comp.territoryId = action.territoryId;
      msg = `Moved operations to ${getSyndicateTerritory(action.territoryId).name}.`;
      break;
    case 'buy_supply': {
      const prod = getSyndicateProduct(comp.activeProductId);
      const unitCost = action.supplier === 'cartel' ? Math.round(prod.unitCost * 0.65) : prod.unitCost;
      const total = unitCost * action.units;
      if (comp.companyCash + next.money < total) {
        return { state: prev, ok: false, msg: `Need ${formatRand(total)} for supply.` };
      }
      if (comp.companyCash >= total) {
        comp.companyCash -= total;
      } else {
        const rem = total - comp.companyCash;
        comp.companyCash = 0;
        next.money -= rem;
      }
      comp.stockUnits += action.units;
      comp.heat = Math.min(100, comp.heat + (action.supplier === 'cartel' ? 10 : 2));
      msg = `Bought +${action.units} ${prod.name} (${formatRand(total)}) from ${
        action.supplier === 'cartel' ? 'Cartel Supplier' : 'Small Plug'
      }.`;
      break;
    }
    case 'hire_crew': {
      const roleDef = SYNDICATE_CREW_ROLES.find((r) => r.id === action.role)!;
      const rankNow = getStreetRank(comp.reputation);
      const hireCost = rankNow.wageDiscountPct > 0
        ? Math.round(roleDef.monthlyWage * (1 - rankNow.wageDiscountPct / 100))
        : roleDef.monthlyWage;
      if (comp.companyCash + next.money < hireCost) {
        return { state: prev, ok: false, msg: `Need ${formatRand(hireCost)} upfront to hire ${roleDef.title}.` };
      }
      if (comp.companyCash >= hireCost) comp.companyCash -= hireCost;
      else {
        const rem = hireCost - comp.companyCash;
        comp.companyCash = 0;
        next.money -= rem;
      }
      comp.crew[action.role] = (comp.crew[action.role] ?? 0) + 1;
      msg = `Hired ${roleDef.emoji} ${roleDef.title} (Wage ${formatRand(hireCost)}/cycle).`;
      break;
    }
    case 'fire_crew':
      if ((comp.crew[action.role] ?? 0) > 0) {
        comp.crew[action.role] -= 1;
        msg = `Let go of one ${action.role}.`;
      }
      break;
    case 'run_cycle': {
      const cyc = runSyndicateBusinessCycle(comp);
      Object.assign(comp, cyc.next);
      msg = cyc.summaryText;
      next.logs.push({
        id: `log_syn_cyc_${Date.now()}`,
        age: next.age,
        months: next.months,
        text: `${agePrefix}: 🕶️ ${comp.companyName}: ${msg}`,
        tone: cyc.netProfit >= 0 ? 'good' : 'bad',
      });
      break;
    }
    case 'hijack_rank': {
      const costs: Record<HijackerRankId, number> = { none: 0, car_spotter: 0, hijacker: 3500, chop_shop_owner: 25000 };
      const c = costs[action.target];
      if (comp.companyCash + next.money < c) return { state: prev, ok: false, msg: `Need ${formatRand(c)}.` };
      if (comp.companyCash >= c) comp.companyCash -= c;
      else {
        const rem = c - comp.companyCash;
        comp.companyCash = 0;
        next.money -= rem;
      }
      comp.hijackerRank = action.target;
      msg = `Unlocked Hijacker Tier: ${action.target.replace(/_/g, ' ').toUpperCase()}!`;
      break;
    }
    case 'hijack_job': {
      if (comp.hijackerRank === 'car_spotter') {
        comp.companyCash += 2000;
        comp.carsBoosted += 1;
        comp.reputation = Math.min(100, comp.reputation + 4);
        comp.heat = Math.min(100, comp.heat + 6);
        msg = 'Spotted a Polo Vivo for the syndicate (+R2,000 Company Cash)!';
      } else if (comp.hijackerRank === 'hijacker') {
        const busted = Math.random() < Math.max(0.14, computeSyndicateDemand(comp).policeRiskPct / 140);
        if (busted) {
          comp.heat = Math.min(100, comp.heat + 25);
          next.stats.health = clampStat(next.stats.health - 12);
          maybeTriggerCopEncounter(next, 'Vehicle Hijacking', 100, false);
          msg = '🚨 Tracker pinged SAPS Flying Squad mid-hijack!';
          ok = false;
        } else {
          const pay = 15000 + Math.round(Math.random() * 15000);
          comp.companyCash += pay;
          comp.carsBoosted += 1;
          comp.reputation = Math.min(100, comp.reputation + 6);
          comp.heat = Math.min(100, comp.heat + 16);
          msg = `🚘 Hijacked SUV & cleared plates cleanly: +${formatRand(pay)}!`;
        }
      } else {
        comp.activeProductId = 'chop_parts';
        comp.stockUnits += 3;
        comp.carsBoosted += 1;
        comp.companyCash += 6500;
        comp.reputation = Math.min(100, comp.reputation + 5);
        comp.heat = Math.min(100, comp.heat + 12);
        msg = '🔧 Stripped boosted vehicle at Chop-Shop (+3 Car Parts stock & +R6,500)!';
      }
      next.logs.push({ id: `log_hijack_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: ok ? 'milestone' : 'bad' });
      break;
    }
    case 'crisis': {
      comp.pendingCrisis = null;
      if (action.decision === 'bribe_2000') {
        if (comp.companyCash + next.money < 2000) return { state: prev, ok: false, msg: 'Need R2,000 for bribe.' };
        if (comp.companyCash >= 2000) comp.companyCash -= 2000;
        else {
          const rem = 2000 - comp.companyCash;
          comp.companyCash = 0;
          next.money -= rem;
        }
        comp.heat = Math.max(5, comp.heat - 32);
        msg = '💸 Paid R2,000 quiet bribe — detectives vanished (-32% Heat).';
      } else if (action.decision === 'move_territory') {
        comp.territoryId = comp.territoryId === 'cbd' ? 'township_corner' : 'taxi_rank';
        comp.heat = Math.max(5, comp.heat - 18);
        msg = `🚐 Relocated corner to ${getSyndicateTerritory(comp.territoryId).name} (-18% Heat).`;
      } else if (action.decision === 'hire_lookout') {
        comp.crew.lookout = (comp.crew.lookout ?? 0) + 1;
        comp.heat = Math.max(5, comp.heat - 15);
        msg = '👀 Hired emergency Lookout to guard alleys (-15% Heat).';
      } else if (action.decision === 'fight_rivals') {
        const win = Math.random() < 0.55 + (comp.crew.enforcer ?? 0) * 0.15;
        if (win) {
          comp.reputation = Math.min(100, comp.reputation + 10);
          msg = '🥊 Your crew defended turf fiercely (+10 Street Rep)!';
        } else {
          next.stats.health = clampStat(next.stats.health - 15);
          comp.stockUnits = Math.max(0, Math.floor(comp.stockUnits * 0.7));
          msg = '🩸 Rival crew beat you back (-15 Health, lost 30% stock).';
          ok = false;
        }
      } else {
        comp.stockUnits = Math.max(0, Math.floor(comp.stockUnits * 0.6));
        comp.heat = Math.max(0, comp.heat - 35);
        msg = '🕶️ Dumped risky stock and laid low (-35% Heat).';
      }
      next.logs.push({ id: `log_crisis_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: ok ? 'good' : 'bad' });
      break;
    }
  }

  next.criminalCompany = comp;
  syncDynamicClass(next);
  return { state: next, ok, msg };
}

// ---------- SOCCER LIFE PATH + FOOTBALL MANAGER WRAPPERS ----------

export function unlockOrStartSoccerTrial(prev: SimState): { state: SimState; msg: string } {
  const next = structuredClone(prev);
  const sc = ensureSoccerCareerState(next.soccerCareer);
  sc.unlocked = true;
  sc.active = true;
  sc.trialCompleted = true;
  sc.rank = Math.max(1, sc.rank);
  sc.leagueName = SOCCER_RANK_NAMES[sc.rank];
  next.soccerCareer = sc;
  if (!next.job) {
    next.job = {
      id: 'soccer_player',
      title: `${sc.clubName} (${sc.position})`,
      workplace: sc.leagueName,
      monthlySalary: sc.contractSalary,
      hoursPerWeek: 36,
      promotions: 0,
      sector: 'Sport',
    };
  }
  const msg = `⚽ Signed first contract with ${sc.clubName} (${sc.leagueName})!`;
  return { state: next, msg };
}

export function performSoccerCareerAction(
  prev: SimState,
  action:
    | { type: 'position'; pos: SoccerPosition }
    | { type: 'train'; task: 'fitness' | 'shooting' | 'passing' | 'gym' | 'rest' }
    | { type: 'start_match' }
    | { type: 'match_step'; choiceId: string }
    | { type: 'rehab'; choice: 'physio_800' | 'rush_back' }
    | { type: 'transfer'; offer: TransferOffer; decision: 'accept' | 'negotiate' | 'stay' }
    | { type: 'next_season' }
    | { type: 'launch_manager'; mode: 'player_manager' | 'full_manager'; clubName: string; badge: string }
    | { type: 'mgr_tactics'; formation: SoccerFormation; tactics: SoccerTacticStyle }
    | { type: 'mgr_ticket'; price: number }
    | { type: 'mgr_match'; talk: 'motivate' | 'warn' | 'calm'; order: 'attack' | 'park_bus' | 'sub_striker' }
    | { type: 'mgr_sign'; playerId: string }
    | { type: 'mgr_sell'; playerId: string }
    | { type: 'mgr_upgrade'; kind: 'stadium' | 'youth' }
    | { type: 'mgr_scout' }
): { state: SimState; ok: boolean; msg: string } {
  const next = structuredClone(prev);
  let sc = ensureSoccerCareerState(next.soccerCareer);
  const agePrefix = formatAgeLabel(next.age, next.months);
  let msg = '';
  let ok = true;

  switch (action.type) {
    case 'position':
      sc.position = action.pos;
      msg = `Switched playing position to ${action.pos}.`;
      break;
    case 'train': {
      if (sc.injuryMonths > 0 && action.task !== 'rest') {
        return { state: prev, ok: false, msg: 'Injured — choose Rehab or Rest first.' };
      }
      if (action.task === 'rest') {
        sc.attrs.fitness = Math.min(100, sc.attrs.fitness + 16);
        next.stats.health = clampStat(next.stats.health + 3);
        msg = '🧊 Ice bath & recovery session (+16 Fitness, +3 Health).';
      } else {
        if (sc.attrs.fitness < 28 && Math.random() < 0.45) {
          sc.injuryMonths = 3;
          msg = '🩹 OVERTRAINING INJURY! Pulled hamstring during drills (Out 3 months).';
          ok = false;
        } else {
          if (action.task === 'fitness') { sc.attrs.fitness = Math.min(100, sc.attrs.fitness + 4); sc.attrs.pace = Math.min(100, sc.attrs.pace + 2); }
          if (action.task === 'shooting') { sc.attrs.shooting = Math.min(100, sc.attrs.shooting + 3); sc.attrs.skill = Math.min(100, sc.attrs.skill + 2); sc.attrs.fitness = Math.max(15, sc.attrs.fitness - 4); }
          if (action.task === 'passing') { sc.attrs.passing = Math.min(100, sc.attrs.passing + 3); sc.attrs.dribbling = Math.min(100, sc.attrs.dribbling + 2); sc.attrs.fitness = Math.max(15, sc.attrs.fitness - 3); }
          if (action.task === 'gym') { sc.attrs.defending = Math.min(100, sc.attrs.defending + 3); sc.attrs.skill = Math.min(100, sc.attrs.skill + 2); sc.attrs.fitness = Math.max(15, sc.attrs.fitness - 4); }
          next.footballSkill = sc.attrs.skill;
          sc.managerTrust = Math.min(100, sc.managerTrust + 2);
          msg = `🏃 Completed ${action.task} training session (+Manager Trust)!`;
        }
      }
      break;
    }
    case 'start_match': {
      const mRes = startInteractiveMatch(sc);
      if (!mRes.ok) return { state: prev, ok: false, msg: mRes.msg };
      sc = mRes.next;
      msg = mRes.msg;
      break;
    }
    case 'match_step': {
      const stepRes = resolveInteractiveMatchStep(sc, action.choiceId);
      sc = stepRes.next;
      msg = stepRes.summaryLog;
      if (stepRes.finished) {
        next.logs.push({ id: `log_soc_ft_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: stepRes.tone });
      }
      break;
    }
    case 'rehab':
      if (action.choice === 'physio_800') {
        if (next.money < 800) return { state: prev, ok: false, msg: 'Need R800 for sports physio.' };
        next.money -= 800;
        sc.injuryMonths = 0;
        sc.attrs.fitness = Math.min(100, sc.attrs.fitness + 15);
        msg = '🩺 Completed full Sports Physio rehab (-R800) — cleared to play!';
      } else {
        sc.injuryMonths = 0;
        sc.attrs.fitness = Math.max(25, sc.attrs.fitness - 15);
        msg = '⚡ Rushed back early against medical advice (-15 Fitness).';
      }
      break;
    case 'transfer': {
      sc.pendingTransferOffers = [];
      if (action.decision === 'stay') {
        sc.seasonYear += 1;
        sc.matchesPlayed = 0;
        sc.seasonGoals = 0;
        sc.seasonAssists = 0;
        sc.leagueTable = buildLeagueTable(sc.rank, sc.clubName);
        sc.nextOpponent = sc.leagueTable.find((r) => !r.isUserClub)?.name ?? sc.nextOpponent;
        msg = `❤️ Stayed loyal to ${sc.clubName} for Season ${sc.seasonYear}!`;
      } else {
        const off = action.offer;
        const wageBoost = action.decision === 'negotiate' ? 1.15 : 1.0;
        sc.rank = off.leagueRank;
        sc.clubName = off.clubName;
        sc.leagueName = SOCCER_RANK_NAMES[off.leagueRank] ?? sc.leagueName;
        sc.contractSalary = Math.round(off.monthlySalary * wageBoost);
        sc.contractYearsLeft = off.years;
        sc.releaseClause = sc.contractSalary * 12;
        next.money += off.signingBonus;
        sc.seasonYear += 1;
        sc.matchesPlayed = 0;
        sc.seasonGoals = 0;
        sc.seasonAssists = 0;
        sc.leagueTable = buildLeagueTable(sc.rank, sc.clubName);
        sc.nextOpponent = sc.leagueTable.find((r) => !r.isUserClub)?.name ?? sc.nextOpponent;
        if (sc.rank >= 6) sc.careerCapsBafana += 4;
        if (next.job) {
          next.job.title = `${sc.clubName} (${sc.position})`;
          next.job.monthlySalary = sc.contractSalary;
        }
        msg = `✈️ Signed for ${sc.clubName} (${formatRand(sc.contractSalary)}/mo + ${formatRand(off.signingBonus)} bonus)!`;
      }
      next.logs.push({ id: `log_soc_tr_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
      break;
    }
    case 'next_season':
      sc.seasonYear += 1;
      sc.matchesPlayed = 0;
      sc.seasonGoals = 0;
      sc.seasonAssists = 0;
      sc.leagueTable = buildLeagueTable(sc.rank, sc.clubName);
      sc.nextOpponent = sc.leagueTable.find((r) => !r.isUserClub)?.name ?? sc.nextOpponent;
      msg = `🏆 Kicked off Season ${sc.seasonYear} with ${sc.clubName}!`;
      break;
    case 'launch_manager': {
      const fee = sc.rank >= 5 ? 250000 : 500000;
      if (next.money < fee && sc.rank < 5) {
        return { state: prev, ok: false, msg: `Need ${formatRand(fee)} or reach Rank 5 PSL first.` };
      }
      const invest = Math.min(next.money, fee);
      next.money -= invest;
      sc = launchFootballManagerClub(sc, {
        clubName: action.clubName.trim() || `${next.name.split(' ')[0]} United FC`,
        badgeEmoji: action.badge,
        clubColour: '#10B981',
        homeGround: `${next.name.split(' ')[0]} Park Stadium`,
        startCash: Math.max(400000, invest * 2),
        isPlayerManager: action.mode === 'player_manager',
      });
      if (action.mode === 'full_manager') sc.retired = true;
      msg = `🏟️ Launched "${sc.clubName}" in Football Manager Mode!`;
      next.logs.push({ id: `log_soc_mgr_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: 'milestone' });
      break;
    }
    case 'mgr_tactics':
      if (sc.managerClub) {
        sc.managerClub.formation = action.formation;
        sc.managerClub.tactics = action.tactics;
        msg = `Set ${action.formation} (${action.tactics}).`;
      }
      break;
    case 'mgr_ticket':
      if (sc.managerClub) {
        sc.managerClub.ticketPrice = action.price;
        msg = `Ticket price set to R${action.price}.`;
      }
      break;
    case 'mgr_match':
      if (sc.managerClub) {
        const mc = sc.managerClub;
        const avgRating = mc.squad.reduce((s, p) => s + p.rating, 0) / Math.max(1, mc.squad.length);
        const talkBoost = action.talk === 'motivate' ? 0.08 : action.talk === 'warn' ? 0.04 : 0.05;
        const win = Math.random() + (avgRating - 55) * 0.012 + talkBoost > 0.56;
        const gf = win ? 2 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * 2);
        const ga = win ? Math.floor(Math.random() * 2) : 2;
        const attendance = Math.round((1500 * mc.stadiumLevel) * Math.max(0.35, 1.4 - mc.ticketPrice / 180));
        const gateIncome = attendance * mc.ticketPrice;
        const wages = Math.round(mc.squad.reduce((s, p) => s + p.wage, 0) * 0.25);
        mc.clubCash += gateIncome + mc.sponsorMonthly - wages;
        mc.boardConfidence = clampStat(mc.boardConfidence + (win ? 5 : -4));
        sc.matchesPlayed += 1;
        sc.leagueTable = sc.leagueTable.map((row) =>
          row.isUserClub
            ? { ...row, played: row.played + 1, won: row.won + (win ? 1 : 0), lost: row.lost + (win ? 0 : 1), gd: row.gd + (gf - ga), points: row.points + (win ? 3 : 0) }
            : row
        );
        const others = sc.leagueTable.filter((r) => !r.isUserClub);
        sc.nextOpponent = others[sc.matchesPlayed % others.length]?.name ?? sc.nextOpponent;
        msg = `👔 ${mc.clubName} ${gf}-${ga} vs ${sc.nextOpponent}! Gate: +${formatRand(gateIncome)} (Att: ${attendance.toLocaleString()})`;
        next.logs.push({ id: `log_mgr_m_${Date.now()}`, age: next.age, months: next.months, text: `${agePrefix}: ${msg}`, tone: win ? 'milestone' : 'bad' });
      }
      break;
    case 'mgr_sign':
      if (sc.managerClub) {
        const mc = sc.managerClub;
        const target = mc.transferMarket.find((p) => p.id === action.playerId);
        if (!target) return { state: prev, ok: false, msg: 'Player unavailable.' };
        if (mc.clubCash < target.value) return { state: prev, ok: false, msg: `Club needs ${formatRand(target.value)}.` };
        mc.clubCash -= target.value;
        mc.squad.push(target);
        mc.transferMarket = mc.transferMarket.filter((p) => p.id !== target.id);
        msg = `✍️ Signed ${target.name} (${target.rating} OVR) for ${formatRand(target.value)}!`;
      }
      break;
    case 'mgr_sell':
      if (sc.managerClub) {
        const mc = sc.managerClub;
        if (mc.squad.length <= 15) return { state: prev, ok: false, msg: 'Need at least 15 players in squad.' };
        const target = mc.squad.find((p) => p.id === action.playerId);
        if (!target) return { state: prev, ok: false, msg: 'Player not found.' };
        mc.clubCash += target.value;
        mc.squad = mc.squad.filter((p) => p.id !== target.id);
        msg = `💰 Sold ${target.name} for ${formatRand(target.value)}!`;
      }
      break;
    case 'mgr_upgrade':
      if (sc.managerClub) {
        const mc = sc.managerClub;
        const curLvl = action.kind === 'stadium' ? mc.stadiumLevel : mc.youthAcademyLevel;
        const cost = curLvl * 150000;
        if (curLvl >= 4) return { state: prev, ok: false, msg: 'Facility already max Level 4!' };
        if (mc.clubCash < cost) return { state: prev, ok: false, msg: `Club needs ${formatRand(cost)}.` };
        mc.clubCash -= cost;
        if (action.kind === 'stadium') mc.stadiumLevel += 1;
        else mc.youthAcademyLevel += 1;
        msg = `🏗️ Upgraded ${action.kind === 'stadium' ? 'Stadium' : 'Youth Academy'} to Level ${curLvl + 1}!`;
      }
      break;
    case 'mgr_scout':
      if (sc.managerClub) {
        const mc = sc.managerClub;
        if (mc.clubCash < 15000) return { state: prev, ok: false, msg: 'Scouting mission costs R15,000 Club Cash.' };
        mc.clubCash -= 15000;
        const kid = generateClubPlayer(60 + mc.youthAcademyLevel * 4, 72 + mc.youthAcademyLevel * 4, undefined, true);
        mc.transferMarket.unshift(kid);
        msg = `🌟 Scouted 16yo Wonderkid ${kid.name} (${kid.position}, ${kid.rating} OVR)!`;
      }
      break;
  }

  next.soccerCareer = sc;
  syncDynamicClass(next);
  return { state: next, ok, msg };
}

export {
  getLunchMoneyAmount,
  getChildClassLabel,
  createChildLunchPrompt,
} from './childLunchSystem';
export type { ChildLunchChoiceId, ChildLunchPromptState } from './childLunchSystem';

export {
  LIFE_PATHS_12,
  LIFE_PATH_RANK_XP,
  PATH_MOVIE_EVENTS_5,
  createInitialActionCounters,
  getLifePathDef,
} from './lifePathsData';
export type {
  ActionCounterKey,
  ActionCounters,
  ForbiddenActionTag,
  LifePathDef,
  LifePathId,
  PathMovieEventDef,
} from './lifePathsData';

export {
  WORLD_STREET_ACTIONS,
  createInitialLifePathState,
  ensureActionCounters,
  ensureLifePathState,
  incrementActionCounter,
  checkAndSpawnLifePathOffer,
  performTrackedWorldAction,
  startWorldActionScene,
  resolveWorldActionScene,
  respondToLifePathOffer,
  completeLifePathDailyTask,
  leaveLifePathViaMentor,
  recordForbiddenRuleBreak,
  triggerLifePathMovieEvent,
  resolveLifePathMovieChoice,
  getOccupationNpcGreeting,
} from './lifePathsEngine';
export type {
  LifePathDailyTask,
  LifePathState,
  WorldStreetActionDef,
  WorldStreetActionId,
} from './lifePathsEngine';
export { getStreetHustlerRankInfo } from './streetActionScenes';
export type { PendingStreetSceneState } from './streetActionScenes';
export { ensureCriminalCompanyState } from './criminalCompany';
export type { CriminalCompanyState } from './criminalCompany';
export { ensureSoccerCareerState } from './soccerCareerEngine';
export type { SoccerCareerState } from './soccerCareerEngine';
export {
  archiveJobToHistory,
  buildCoworkersForSpecificJob,
  createDefaultScriptwriterState,
  ensureScriptwriterState,
  generateShowTitleSuggestions,
  getCareerTemplateConfig,
  getScriptwriterRankTitle,
  resolveCareerTemplateId,
  SA_BROADCASTERS,
  SA_FILM_FUNDS,
  SA_PRODUCTION_HOUSES,
  SCRIPT_FORMATS,
  SCRIPT_GENRES,
  SCRIPT_LANGUAGES,
  SCRIPT_SETTINGS,
  SCRIPTWRITER_RANKS,
  startCareerTemplateAction,
  syncOccupationTemplateOnState,
} from './careerTemplateEngine';
export type {
  BroadcasterDef,
  CareerHistoryEntry,
  CareerRowActionDef,
  CareerTemplateConfig,
  CareerTemplateId,
  CreateShowPayload,
  NfvfFundDef,
  NfvfPayload,
  OccupationTemplateSnapshot,
  PitchPayload,
  ScriptFormatId,
  ScriptGenreId,
  ScriptLanguageId,
  ScriptProject,
  ScriptSettingId,
  ScriptwriterCareerState,
  WriteEpisodePayload,
} from './careerTemplateEngine';
export {
  BUSINESS_UPGRADES,
  buyBusinessUpgrade,
  dumpExpiredStock,
  fireBusinessStaff,
  getBusinessDef,
  getBusinessOwnerHeaderTitle,
  getBusinessSellQuote,
  getSuggestedBusinessName,
  getSupplierQuote,
  hireBusinessStaff,
  normalizeOwnedBusiness,
  orderBusinessStock,
  repairOwnedBusiness,
  SA_SHOPS,
  setBusinessPriceTier,
  visitOwnedBusiness,
} from './businessSystem';
export type {
  BusinessListingDef,
  BusinessPriceTier,
  BusinessSupplierKind,
  BusinessUpgradeDef,
  BusinessUpgradeId,
  OwnedBusinessItem,
} from './businessSystem';
export {
  maybeTriggerBusinessDrama,
  pickBusinessDramaEvent,
  resolveBusinessDramaChoice,
} from './businessDrama';
export type {
  BusinessDramaCategory,
  BusinessDramaChoiceDef,
  PendingBusinessDramaEvent,
} from './businessDrama';
export {
  acceptAppliedCourse,
  applyForCourse,
  applyForQualifiedJob,
  declineAppliedCourse,
  enrolFromQualificationsList,
  findGrade12Course,
  GRADE12_QUALIFICATIONS_100,
  graduateGrade12,
  hasPlayerFinishedGrade12,
  hasRequiredQualificationForJob,
  isPlayerInGrade12,
  MAX_GRADE12_APPLICATIONS,
  openApplicationsPopup,
  QUALIFIED_JOBS_CATALOG,
  showQualificationsList,
} from './grade12EducationSystem';
export type {
  Grade12ApplicationRecord,
  Grade12ApplicationStatus,
  Grade12QualCategory,
  Grade12QualificationItem,
  QualifiedJobDef,
} from './grade12EducationSystem';

export function resolvePlayerDangerChoice(
  prev: SimState,
  choiceId: string
): { state: SimState; ok: boolean; msg: string; died: boolean } {
  const next: SimState = structuredClone(prev);
  const res = resolveDangerEventChoice(next, choiceId);
  next.dangerState = res.dangerState;
  next.money += res.moneyDelta;
  next.stats.health = clampStat(next.stats.health + res.healthDelta);
  next.stats.happiness = clampStat(next.stats.happiness + res.happinessDelta);
  if (res.fameDelta > 0) {
    next.actorFame = clampStat((next.actorFame ?? 0) + res.fameDelta);
    next.musicFame = clampStat((next.musicFame ?? 0) + res.fameDelta);
  }
  if (res.sympathyApprovalDelta > 0 && next.politicalOffice) {
    next.politicalOffice.approvalRating = clampStat(
      next.politicalOffice.approvalRating + res.sympathyApprovalDelta
    );
  }
  if (res.died) {
    next.alive = false;
    next.stats.health = 0;
    next.deathCause = res.deathCause ?? 'Killed in a violent attack.';
  }
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_dng_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: ${res.died ? '💀' : '🛡️'} ${res.summary}`,
    tone: res.died || res.healthDelta < 0 ? 'bad' : 'normal',
  });
  return { state: next, ok: true, msg: res.summary, died: res.died };
}

export function hirePlayerBodyguards(
  prev: SimState,
  tier: BodyguardTier
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const res = setBodyguardTier(next, tier);
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  next.dangerState = res.dangerState;
  next.money -= res.costPaid;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_bg_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🛡️ ${res.msg}`,
    tone: 'good',
  });
  return { state: next, ok: true, msg: res.msg };
}

export function togglePlayerProtectionItem(
  prev: SimState,
  itemId: ProtectionItemId
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const res = toggleProtectionItem(next, itemId);
  if (!res.ok) return { state: prev, ok: false, msg: res.msg };
  next.dangerState = res.dangerState;
  next.money -= res.costPaid;
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_prot_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🔒 ${res.msg}`,
    tone: 'good',
  });
  return { state: next, ok: true, msg: res.msg };
}

export function togglePlayerLayLow(
  prev: SimState
): { state: SimState; ok: boolean; msg: string } {
  const next: SimState = structuredClone(prev);
  const ds = ensureDangerState(next);
  ds.protection.layingLow = !ds.protection.layingLow;
  next.dangerState = ds;
  const msg = ds.protection.layingLow
    ? 'Now laying low — socials quieted, Danger dropping by 14.'
    : 'Stepped back into public view.';
  const agePrefix = formatAgeLabel(next.age, next.months);
  next.logs.push({
    id: `log_ll_${Date.now()}`,
    age: next.age,
    months: next.months,
    text: `${agePrefix}: 🕶️ ${msg}`,
    tone: 'normal',
  });
  return { state: next, ok: true, msg };
}

export {
  BODYGUARD_TIERS,
  calculateDangerBreakdown,
  createDefaultDangerState,
  ensureDangerState,
  evaluateDangerOnAgeUp,
  isHighOfficeSim,
  PROTECTION_ITEMS,
  resolveDangerEventChoice,
} from './dangerAndThreatSystem';
export type {
  ActiveThreat,
  BodyguardTier,
  DangerCalculation,
  DangerEnemy,
  DangerState,
  PendingDangerEvent,
  ProtectionItemId,
} from './dangerAndThreatSystem';
