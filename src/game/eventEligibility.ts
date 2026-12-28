import type { StorylineDef } from './storylinesTypes';
import type { SocietyActionDef } from './livingSocietyTypes';

export type EventCategoryTag = 'emergency' | 'family' | 'job' | 'random';

export type EventIllnessGroup = 'fever_illness' | 'emergency';

export type SchoolRequirement = 'primary_high' | 'university' | 'any_school' | 'none';

export type RelationshipRequirement =
  | 'mama_alive'
  | 'papa_alive'
  | 'parent_alive'
  | 'sibling_alive'
  | 'partner'
  | 'married'
  | 'child'
  | 'teacher_current'
  | 'friend_alive';

export type AssetRequirement =
  | 'land'
  | 'renting'
  | 'owns_home'
  | 'car'
  | 'medical_aid'
  | 'sandton_home'
  | 'rich_family';

export interface EventEligibilityTags {
  requiredJob?: string[];
  requiredAgeMin?: number;
  requiredAgeMax?: number;
  requiredSchool?: SchoolRequirement;
  requiredRelationship?: RelationshipRequirement[];
  requiredAsset?: AssetRequirement[];
  eventCategory?: EventCategoryTag;
  illnessGroup?: EventIllnessGroup;
  cooldownYears?: number;
}

export interface EligibilityContactLike {
  id?: string;
  name?: string;
  relation?: string;
  group?: string;
  gender?: string;
  alive?: boolean;
  isMarried?: boolean;
}

export interface EligibilitySimLike {
  alive?: boolean;
  age: number;
  months?: number;
  city?: string;
  province?: string;
  money?: number;
  job?: { id?: string; title?: string; sector?: string } | null;
  partner?: string | null;
  partnersCount?: number;
  kidsCount?: number;
  married?: boolean;
  socialClass?: string;
  dynamicClass?: string;
  hasMedicalAid?: boolean;
  livingPlaceId?: string;
  livingAtHome?: boolean;
  ownedHouses?: Array<{ name?: string; location?: string; uid?: string }>;
  ownedAssets?: { house?: number; car?: number; [key: string]: unknown };
  ownedCars?: unknown[];
  schoolDroppedOut?: boolean;
  schoolProgress?: { currentGrade?: number; repeated?: boolean; graduated?: boolean } | null;
  isStudying?: boolean;
  enrolledSchool?: string | null;
  enrolledSchoolId?: string | null;
  activeCourse?: { name?: string } | null;
  pendingHighSchoolGrad?: unknown;
  universityDegree?: string | null;
  farmingState?: { landStatus?: 'none' | 'leased' | 'owned' } | null;
  societyState?: {
    flags?: {
      hasFarmland?: boolean;
      ownsProperty?: boolean;
      hasRentalLease?: boolean;
      isRetired?: boolean;
      isMarriedRegistered?: boolean;
      ownsVehicle?: boolean;
      hasDriversLicence?: boolean;
      [key: string]: unknown;
    };
  } | null;
  livingSociety?: {
    flags?: {
      hasFarmland?: boolean;
      ownsProperty?: boolean;
      hasRentalLease?: boolean;
      isRetired?: boolean;
      isMarriedRegistered?: boolean;
      ownsVehicle?: boolean;
      hasDriversLicence?: boolean;
      [key: string]: unknown;
    };
  } | null;
  soccerCareer?: { active?: boolean; club?: string | null; matchesPlayed?: number } | null;
  actionCounters?: {
    soccerPlayedCount?: number;
    soccerGoalsCount?: number;
    songsMadeCount?: number;
    gigsPlayedCount?: number;
    [key: string]: number | undefined;
  } | null;
  actorFame?: number;
  musicFame?: number;
  contacts?: EligibilityContactLike[];
  eventCooldowns?: Record<string, number>;
  lastEventId?: string | null;
  activeSickness?: string | null;
  stats?: { health?: number; happiness?: number; smarts?: number; looks?: number };
  prison?: { inPrison?: boolean } | null;
}

export interface AgeUpEventTracker {
  firedKeys: Set<string>;
  firedCategories: Record<EventCategoryTag, number>;
  firedIllnessGroups: Set<EventIllnessGroup>;
}

export function createAgeUpEventTracker(): AgeUpEventTracker {
  return {
    firedKeys: new Set<string>(),
    firedCategories: {
      emergency: 0,
      family: 0,
      job: 0,
      random: 0,
    },
    firedIllnessGroups: new Set<EventIllnessGroup>(),
  };
}

export const CATEGORY_MAX_PER_AGE_UP: Record<EventCategoryTag, number> = {
  emergency: 1,
  family: 1,
  job: 1,
  random: 1,
};

export const DEFAULT_ILLNESS_COOLDOWN_YEARS = 3;
export const FEVER_ILLNESS_COOLDOWN_KEY = 'illness_group:fever_illness';
export const EMERGENCY_COOLDOWN_KEY = 'illness_group:emergency';

export const CREATIVE_PRODUCTION_JOB_RE =
  /\b(producer|writer|scriptwriter|screenwriter|author|actor|actress|director|filmmaker|musician|singer|rapper|dj|content creator|creator|influencer|youtuber|tiktoker|showrunner|editor|composer)\b/i;

export const ENTERTAINMENT_JOB_RE =
  /\b(producer|writer|scriptwriter|screenwriter|actor|actress|director|filmmaker|musician|singer|rapper|dj|content creator|creator|influencer|model|comedian|presenter|host|media|broadcaster|journalist|tv|radio)\b/i;

export const TEACHER_JOB_RE =
  /\b(teacher|lecturer|principal|professor|tutor|educator|headmaster|headmistress)\b/i;

export const FARMER_JOB_RE = /\b(farmer|farm manager|agricultural|agronomist|rancher)\b/i;

export const FOOTBALL_JOB_RE = /\b(football|soccer|striker|midfielder|defender|goalkeeper|psl|bafana|coach)\b/i;

export const MEDICAL_JOB_RE = /\b(doctor|surgeon|nurse|pharmacist|dentist|psychologist|vet|veterinarian|paramedic|medic)\b/i;

export const LEGAL_JOB_RE = /\b(lawyer|advocate|magistrate|attorney|judge|prosecutor|paralegal)\b/i;

export const JUSTICE_JOB_RE = /\b(police|saps|detective|warden|correctional|hawkes|hawks|officer|lawyer|advocate|magistrate|prosecutor)\b/i;

export const BOSS_RELEVANT_EVENT_RE =
  /\b(boss|supervisor|manager|performance review|promotion|raise|overtime|shift|saturday morning|office politics|hr meeting|salary|workplace)\b/i;

export const PRODUCER_SCRIPT_EVENT_RE =
  /\b(producer|midnight script|script call|act 3|rewrite|talent agent|screenplay|call sheet|audition|studio executive|showrunner|film set)\b/i;

export const TEACHER_SCHOOL_EVENT_RE =
  /\b(teacher|principal|homework|pop quiz|classroom|schoolyard|school bus|school gate|textbook|school captain|maths quiz|biology|history class|assembly|uniform check|tuckshop|detention|grade \d+)\b/i;

export const CHILD_PLAY_EVENT_RE =
  /\b(marula tree|climb(?:ed)? (?:the )?(?:tall )?tree|playground|swing(?:s)?|jumping castle|nap time|cartoon|loose tooth|primary school|crib notes|copy homework|bunk and raid)\b/i;

export const RETIREMENT_EVENT_RE =
  /\b(retire(?:ment|d)?|pension(?:er)?|older persons grant|sassa old age|golden years|estate planning|will and testament|grandchild(?:ren)?|memoir)\b/i;

export const UNIVERSITY_EVENT_RE =
  /\b(university|campus|nsfas|lecturer|dean'?s office|res life|residence|bursary|honours|thesis|dissertation|tvet|student flat)\b/i;

export const FEVER_ILLNESS_EVENT_RE =
  /\b(fever|flu|chicken pox|whooping cough|cough|bronchitis|chest congestion|infection|sick(?:ness)?|illness|private gp|bad fever)\b/i;

export function getJobSearchText(sim: EligibilitySimLike): string {
  if (!sim.job) return '';
  return `${sim.job.id ?? ''} ${sim.job.title ?? ''} ${sim.job.sector ?? ''}`.trim();
}

function getSocietyFlags(sim: EligibilitySimLike) {
  return sim.societyState?.flags ?? sim.livingSociety?.flags;
}

export function isEmployed(sim: EligibilitySimLike): boolean {
  if (getSocietyFlags(sim)?.isRetired) return false;
  return Boolean(sim.job && (sim.job.title || sim.job.id));
}

export function isUnemployed(sim: EligibilitySimLike): boolean {
  return !isEmployed(sim);
}

export function isRetired(sim: EligibilitySimLike): boolean {
  if (getSocietyFlags(sim)?.isRetired) return sim.age >= 60;
  return sim.age >= 60 && !isEmployed(sim);
}

export function isCreativeProductionJob(sim: EligibilitySimLike): boolean {
  if (!isEmployed(sim)) return false;
  return CREATIVE_PRODUCTION_JOB_RE.test(getJobSearchText(sim));
}

export function isEntertainmentJob(sim: EligibilitySimLike): boolean {
  if (!isEmployed(sim)) return false;
  return ENTERTAINMENT_JOB_RE.test(getJobSearchText(sim));
}

export function isTeacherJob(sim: EligibilitySimLike): boolean {
  if (!isEmployed(sim)) return false;
  return TEACHER_JOB_RE.test(getJobSearchText(sim));
}

export function isFarmerJob(sim: EligibilitySimLike): boolean {
  if (!isEmployed(sim)) return false;
  return FARMER_JOB_RE.test(getJobSearchText(sim));
}

export function isPlayingFootball(sim: EligibilitySimLike): boolean {
  if (FOOTBALL_JOB_RE.test(getJobSearchText(sim))) return true;
  if (sim.soccerCareer?.active || Boolean(sim.soccerCareer?.club)) return true;
  const sc = sim.actionCounters;
  return ((sc?.soccerPlayedCount ?? 0) > 0 || (sc?.soccerGoalsCount ?? 0) > 0);
}

export function hasFarmLand(sim: EligibilitySimLike): boolean {
  const status = sim.farmingState?.landStatus;
  if (status === 'leased' || status === 'owned') return true;
  return Boolean(getSocietyFlags(sim)?.hasFarmland);
}

export function isInUniversity(sim: EligibilitySimLike): boolean {
  if (sim.age < 18 || sim.age > 30) return false;
  if (sim.prison?.inPrison) return false;
  if (
    sim.isStudying &&
    (sim.enrolledSchoolId === 'university' ||
      sim.enrolledSchoolId === 'college' ||
      Boolean(sim.enrolledSchool))
  ) {
    return true;
  }
  if (sim.activeCourse?.name && /degree|diploma|university|college|bcom|bsc|ba |llb|mbchb|bed/i.test(sim.activeCourse.name)) {
    return true;
  }
  return false;
}

export function isInPrimaryOrHighSchool(sim: EligibilitySimLike): boolean {
  if (sim.age < 5 || sim.age > 18) return false;
  if (sim.schoolDroppedOut) return false;
  if (sim.schoolProgress?.graduated) return false;
  if (sim.pendingHighSchoolGrad) return false;
  if (isInUniversity(sim)) return false;
  if (sim.age === 18 && (!sim.schoolProgress || (sim.schoolProgress.currentGrade ?? 99) > 12)) {
    return false;
  }
  if (sim.schoolProgress && (sim.schoolProgress.currentGrade ?? 0) > 12) return false;
  return true;
}

export function isMamaAlive(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  if (contacts.length === 0) return false;
  const mama = contacts.find((c) => {
    const rel = (c.relation ?? '').toLowerCase();
    const nm = (c.name ?? '').toLowerCase();
    return (
      (c.group === 'Parents' && (c.gender === 'Female' || /mother|mom|mama/.test(rel))) ||
      /^(mama|mother|mom)\b/.test(rel) ||
      nm.startsWith('mama ')
    );
  });
  return Boolean(mama && mama.alive !== false);
}

export function isPapaAlive(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  if (contacts.length === 0) return false;
  const papa = contacts.find((c) => {
    const rel = (c.relation ?? '').toLowerCase();
    const nm = (c.name ?? '').toLowerCase();
    return (
      (c.group === 'Parents' && (c.gender === 'Male' || /father|dad|papa|baba/.test(rel))) ||
      /^(papa|father|dad|baba)\b/.test(rel) ||
      nm.startsWith('papa ')
    );
  });
  return Boolean(papa && papa.alive !== false);
}

export function hasLivingParent(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  return contacts.some(
    (c) =>
      c.alive !== false &&
      (c.group === 'Parents' || /\b(mama|mother|mom|papa|father|dad|baba)\b/i.test(c.relation ?? ''))
  );
}

export function hasLivingSibling(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  return contacts.some(
    (c) =>
      c.alive !== false &&
      (c.group === 'Siblings' || /\b(brother|sister|sibling)\b/i.test(c.relation ?? ''))
  );
}

export function hasLivingPartner(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  const partnerContact = contacts.find(
    (c) =>
      c.group === 'Partner' ||
      (Boolean(sim.partner) && c.name === sim.partner) ||
      /\b(girlfriend|boyfriend|partner|wife|husband|spouse|fianc)\b/i.test(c.relation ?? '')
  );
  if (partnerContact) return partnerContact.alive !== false;
  return Boolean(sim.partner);
}

export function hasMarriedPartner(sim: EligibilitySimLike): boolean {
  if (!hasLivingPartner(sim)) return false;
  if (sim.married || getSocietyFlags(sim)?.isMarriedRegistered) return true;
  const contacts = sim.contacts ?? [];
  return contacts.some(
    (c) =>
      c.alive !== false &&
      (c.group === 'Partner' || c.name === sim.partner) &&
      (Boolean(c.isMarried) || /\b(wife|husband|spouse)\b/i.test(c.relation ?? ''))
  );
}

export function hasLivingChild(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  if (
    contacts.some(
      (c) =>
        c.alive !== false &&
        (c.group === 'Kids' ||
          c.group === 'Children' ||
          /\b(son|daughter|child|baby)\b/i.test(c.relation ?? ''))
    )
  ) {
    return true;
  }
  return (sim.kidsCount ?? 0) > 0;
}

export function hasLivingFriend(sim: EligibilitySimLike): boolean {
  const contacts = sim.contacts ?? [];
  return contacts.some((c) => c.alive !== false && c.group === 'Friends');
}

export function isTeacherContact(contact: EligibilityContactLike): boolean {
  const id = (contact.id ?? '').toLowerCase();
  const rel = (contact.relation ?? '').toLowerCase();
  const name = (contact.name ?? '').toLowerCase();
  return (
    id === 'c_teacher' ||
    /\b(teacher|principal|lecturer|dean|professor|headmaster|headmistress)\b/.test(rel) ||
    /\b(teacher|principal|lecturer|dean)\b/.test(name)
  );
}

export function isCurrentTeacherContact(
  sim: EligibilitySimLike,
  contact: EligibilityContactLike
): boolean {
  if (contact.alive === false) return false;
  if (!isTeacherContact(contact)) return false;
  const rel = (contact.relation ?? '').toLowerCase();
  if (/lecturer|dean|professor/.test(rel)) {
    return isInUniversity(sim) || isTeacherJob(sim);
  }
  return isInPrimaryOrHighSchool(sim) || isTeacherJob(sim);
}

export function ownsHome(sim: EligibilitySimLike): boolean {
  return (
    (sim.ownedHouses?.length ?? 0) > 0 ||
    (sim.ownedAssets?.house ?? 0) > 0 ||
    Boolean(getSocietyFlags(sim)?.ownsProperty)
  );
}

export function isRentingHome(sim: EligibilitySimLike): boolean {
  if (ownsHome(sim)) return false;
  if (sim.livingAtHome === true) return false;
  if (!sim.livingPlaceId || sim.livingPlaceId === 'parents_free' || sim.livingPlaceId === 'homeless') {
    return Boolean(getSocietyFlags(sim)?.hasRentalLease);
  }
  return true;
}

export function hasCar(sim: EligibilitySimLike): boolean {
  return (
    (sim.ownedCars?.length ?? 0) > 0 ||
    (sim.ownedAssets?.car ?? 0) > 0 ||
    Boolean(getSocietyFlags(sim)?.ownsVehicle)
  );
}

export function livesInSandton(sim: EligibilitySimLike): boolean {
  if (/sandton/i.test(sim.city ?? '')) return true;
  if (/sandton/i.test(sim.livingPlaceId ?? '')) return true;
  const houses = sim.ownedHouses ?? [];
  return houses.some((h) => /sandton/i.test(`${h.name ?? ''} ${h.location ?? ''}`));
}

export function hasRichFamilyBackground(sim: EligibilitySimLike): boolean {
  return (
    sim.socialClass === 'RICH' ||
    sim.dynamicClass === 'RICH' ||
    sim.dynamicClass === 'MILLIONAIRE'
  );
}

export function matchesSandtonPrivateHospital(sim: EligibilitySimLike): boolean {
  if (livesInSandton(sim)) return true;
  return Boolean(sim.hasMedicalAid) && hasRichFamilyBackground(sim);
}

export function getActualHomeLabel(sim: EligibilitySimLike): string {
  const houses = sim.ownedHouses ?? [];
  if (houses.length > 0 && houses[houses.length - 1]?.name) {
    return houses[houses.length - 1].name!;
  }
  if (sim.livingAtHome || sim.livingPlaceId === 'parents_free') {
    return 'family home';
  }
  if (sim.livingPlaceId && sim.livingPlaceId !== 'homeless') {
    return sim.livingPlaceId.replace(/_/g, ' ');
  }
  return sim.city ? `your place in ${sim.city}` : 'your home';
}

function matchesJobToken(sim: EligibilitySimLike, token: string): boolean {
  const norm = token.toLowerCase().trim();
  if (norm === 'unemployed') return isUnemployed(sim);
  if (norm === 'any_employed' || norm === 'employed') return isEmployed(sim);
  if (norm === 'retired') return isRetired(sim);
  if (norm === 'creative_production') return isCreativeProductionJob(sim);
  if (norm === 'entertainment') return isEntertainmentJob(sim);
  if (norm === 'teacher') return isTeacherJob(sim);
  if (norm === 'farmer') return isFarmerJob(sim) || hasFarmLand(sim);
  if (norm === 'football') return isPlayingFootball(sim);
  if (norm === 'medical') return isEmployed(sim) && MEDICAL_JOB_RE.test(getJobSearchText(sim));
  if (norm === 'legal') return isEmployed(sim) && LEGAL_JOB_RE.test(getJobSearchText(sim));
  if (norm === 'justice') return isEmployed(sim) && JUSTICE_JOB_RE.test(getJobSearchText(sim));
  if (!isEmployed(sim)) return false;
  return getJobSearchText(sim).toLowerCase().includes(norm);
}

export function isOnCooldown(
  cooldowns: Record<string, number> | undefined,
  key: string,
  age: number
): boolean {
  if (!cooldowns) return false;
  const readyAt = cooldowns[key];
  return typeof readyAt === 'number' && age < readyAt;
}

export function markEventFired(
  cooldowns: Record<string, number> | undefined,
  tags: EventEligibilityTags,
  eventKey: string,
  age: number,
  tracker?: AgeUpEventTracker
): Record<string, number> {
  const next: Record<string, number> = { ...(cooldowns ?? {}) };
  const cdYears =
    tags.illnessGroup === 'fever_illness' || tags.illnessGroup === 'emergency'
      ? Math.max(DEFAULT_ILLNESS_COOLDOWN_YEARS, tags.cooldownYears ?? 0)
      : tags.cooldownYears ?? 0;

  if (cdYears > 0) {
    next[eventKey] = Math.max(next[eventKey] ?? 0, age + cdYears);
  }
  if (tags.illnessGroup === 'fever_illness') {
    next[FEVER_ILLNESS_COOLDOWN_KEY] = Math.max(
      next[FEVER_ILLNESS_COOLDOWN_KEY] ?? 0,
      age + Math.max(DEFAULT_ILLNESS_COOLDOWN_YEARS, tags.cooldownYears ?? 0)
    );
  }
  if (tags.illnessGroup === 'emergency') {
    next[EMERGENCY_COOLDOWN_KEY] = Math.max(
      next[EMERGENCY_COOLDOWN_KEY] ?? 0,
      age + Math.max(DEFAULT_ILLNESS_COOLDOWN_YEARS, tags.cooldownYears ?? 0)
    );
  }

  if (tracker) {
    tracker.firedKeys.add(eventKey);
    if (tags.eventCategory) {
      tracker.firedCategories[tags.eventCategory] =
        (tracker.firedCategories[tags.eventCategory] ?? 0) + 1;
    }
    if (tags.illnessGroup) {
      tracker.firedIllnessGroups.add(tags.illnessGroup);
    }
  }

  return next;
}

export interface EligibilityCheckResult {
  eligible: boolean;
  reason?: string;
}

export function checkEventEligibility(
  sim: EligibilitySimLike,
  tags: EventEligibilityTags,
  eventKey: string,
  tracker?: AgeUpEventTracker,
  options?: { allowUntaggedOutsideAdultRange?: boolean }
): EligibilityCheckResult {
  if (sim.alive === false) return { eligible: false, reason: 'Character is deceased' };

  const hasAnyTag =
    Boolean(tags.requiredJob?.length) ||
    tags.requiredAgeMin !== undefined ||
    tags.requiredAgeMax !== undefined ||
    Boolean(tags.requiredSchool) ||
    Boolean(tags.requiredRelationship?.length) ||
    Boolean(tags.requiredAsset?.length);

  // Untagged events default to age 18-65 generic only (never job-specific).
  const minAge =
    tags.requiredAgeMin !== undefined
      ? tags.requiredAgeMin
      : !hasAnyTag && !options?.allowUntaggedOutsideAdultRange
      ? 18
      : 0;
  const maxAge =
    tags.requiredAgeMax !== undefined
      ? tags.requiredAgeMax
      : !hasAnyTag && !options?.allowUntaggedOutsideAdultRange
      ? 65
      : 130;

  if (sim.age < minAge) {
    return { eligible: false, reason: `Requires age ${minAge}+` };
  }
  if (sim.age > maxAge) {
    return { eligible: false, reason: `Maximum age ${maxAge}` };
  }

  // Per-Age-Up duplicate & category caps
  if (tracker) {
    if (tracker.firedKeys.has(eventKey)) {
      return { eligible: false, reason: 'Already fired in this Age Up' };
    }
    if (tags.illnessGroup && tracker.firedIllnessGroups.has(tags.illnessGroup)) {
      return { eligible: false, reason: `Illness/emergency group ${tags.illnessGroup} already fired` };
    }
    if (
      tags.eventCategory &&
      (tracker.firedCategories[tags.eventCategory] ?? 0) >= CATEGORY_MAX_PER_AGE_UP[tags.eventCategory]
    ) {
      return { eligible: false, reason: `Max ${tags.eventCategory} events reached for this Age Up` };
    }
  }

  // Cooldown checks (including shared 3-year fever/illness & emergency cooldowns)
  if (isOnCooldown(sim.eventCooldowns, eventKey, sim.age)) {
    return { eligible: false, reason: `Event ${eventKey} on cooldown` };
  }
  if (
    tags.illnessGroup === 'fever_illness' &&
    isOnCooldown(sim.eventCooldowns, FEVER_ILLNESS_COOLDOWN_KEY, sim.age)
  ) {
    return { eligible: false, reason: 'Fever/illness cooldown active (3 years)' };
  }
  if (
    tags.illnessGroup === 'emergency' &&
    isOnCooldown(sim.eventCooldowns, EMERGENCY_COOLDOWN_KEY, sim.age)
  ) {
    return { eligible: false, reason: 'Emergency cooldown active (3 years)' };
  }

  // School gating
  if (tags.requiredSchool === 'primary_high' && !isInPrimaryOrHighSchool(sim)) {
    return { eligible: false, reason: 'Requires enrolment in primary/high school (age 5–18)' };
  }
  if (tags.requiredSchool === 'university' && !isInUniversity(sim)) {
    return { eligible: false, reason: 'Requires university enrolment (age 18–30)' };
  }
  if (
    tags.requiredSchool === 'any_school' &&
    !isInPrimaryOrHighSchool(sim) &&
    !isInUniversity(sim)
  ) {
    return { eligible: false, reason: 'Requires current school or university enrolment' };
  }
  if (
    tags.requiredSchool === 'none' &&
    (isInPrimaryOrHighSchool(sim) || isInUniversity(sim))
  ) {
    return { eligible: false, reason: 'Not eligible while enrolled in school' };
  }

  // Job gating (OR across listed job tokens)
  if (tags.requiredJob && tags.requiredJob.length > 0) {
    const matched = tags.requiredJob.some((tok) => matchesJobToken(sim, tok));
    if (!matched) {
      return { eligible: false, reason: `Requires job matching: ${tags.requiredJob.join(' / ')}` };
    }
  }

  // Relationship gating (AND across listed requirements)
  if (tags.requiredRelationship && tags.requiredRelationship.length > 0) {
    for (const rel of tags.requiredRelationship) {
      if (rel === 'mama_alive' && !isMamaAlive(sim)) {
        return { eligible: false, reason: 'Requires Mama alive' };
      }
      if (rel === 'papa_alive' && !isPapaAlive(sim)) {
        return { eligible: false, reason: 'Requires Papa alive' };
      }
      if (rel === 'parent_alive' && !hasLivingParent(sim)) {
        return { eligible: false, reason: 'Requires a living parent' };
      }
      if (rel === 'sibling_alive' && !hasLivingSibling(sim)) {
        return { eligible: false, reason: 'Requires a living sibling' };
      }
      if (rel === 'partner' && !hasLivingPartner(sim)) {
        return { eligible: false, reason: 'Requires a living partner' };
      }
      if (rel === 'married' && !hasMarriedPartner(sim)) {
        return { eligible: false, reason: 'Requires active marriage' };
      }
      if (rel === 'child' && !hasLivingChild(sim)) {
        return { eligible: false, reason: 'Requires having a child' };
      }
      if (rel === 'friend_alive' && !hasLivingFriend(sim)) {
        return { eligible: false, reason: 'Requires a living friend' };
      }
      if (rel === 'teacher_current' && !isInPrimaryOrHighSchool(sim) && !isTeacherJob(sim)) {
        return { eligible: false, reason: 'Requires current school enrolment or Teacher job' };
      }
    }
  }

  // Asset/location gating (AND across listed requirements)
  if (tags.requiredAsset && tags.requiredAsset.length > 0) {
    for (const asset of tags.requiredAsset) {
      if (asset === 'land' && !hasFarmLand(sim)) {
        return { eligible: false, reason: 'Requires owning or leasing farmland' };
      }
      if (asset === 'renting' && !isRentingHome(sim)) {
        return { eligible: false, reason: 'Requires renting a home' };
      }
      if (asset === 'owns_home' && !ownsHome(sim)) {
        return { eligible: false, reason: 'Requires owning a home' };
      }
      if (asset === 'car' && !hasCar(sim)) {
        return { eligible: false, reason: 'Requires owning a car' };
      }
      if (asset === 'medical_aid' && !sim.hasMedicalAid) {
        return { eligible: false, reason: 'Requires medical aid' };
      }
      if (asset === 'sandton_home' && !livesInSandton(sim)) {
        return { eligible: false, reason: 'Requires living in Sandton' };
      }
      if (asset === 'rich_family' && !matchesSandtonPrivateHospital(sim)) {
        return { eligible: false, reason: 'Requires Sandton / medical aid / rich family match' };
      }
    }
  }

  return { eligible: true };
}

export function isEventEligible(
  sim: EligibilitySimLike,
  tags: EventEligibilityTags,
  eventKey: string,
  tracker?: AgeUpEventTracker
): boolean {
  return checkEventEligibility(sim, tags, eventKey, tracker).eligible;
}

export const KNOWN_EVENT_TAGS: Record<string, EventEligibilityTags> = {
  // Adult Own Place pool
  adult_producer_call: {
    requiredJob: ['creative_production'],
    requiredAgeMin: 18,
    eventCategory: 'job',
  },
  adult_talent_agent: {
    requiredJob: ['entertainment'],
    requiredAgeMin: 18,
    eventCategory: 'job',
  },
  adult_partner_visit: {
    requiredAgeMin: 16,
    requiredRelationship: ['partner'],
    eventCategory: 'family',
  },
  adult_landlord_visit: {
    requiredAgeMin: 18,
    requiredAsset: ['renting'],
    eventCategory: 'random',
  },
  adult_neighbour_knock: {
    requiredAgeMin: 18,
    eventCategory: 'random',
  },
  parent_phone_call: {
    requiredAgeMin: 16,
    requiredRelationship: ['papa_alive'],
    eventCategory: 'family',
  },
  parent_noise_room: {
    requiredAgeMin: 12,
    requiredAgeMax: 21,
    requiredRelationship: ['parent_alive'],
    eventCategory: 'family',
  },
  // Illness / fever events share a 3-year cooldown so player is never double-charged
  cls_shared_sick: {
    requiredAgeMin: 3,
    requiredAgeMax: 70,
    eventCategory: 'emergency',
    illnessGroup: 'fever_illness',
    cooldownYears: 3,
  },
  clinic_vs_discovery: {
    requiredAgeMin: 18,
    requiredAgeMax: 90,
    eventCategory: 'emergency',
    illnessGroup: 'fever_illness',
    cooldownYears: 3,
  },
  bl_sickness: {
    requiredAgeMin: 2,
    requiredAgeMax: 95,
    eventCategory: 'emergency',
    illnessGroup: 'fever_illness',
    cooldownYears: 3,
  },
  // Childhood / School / Elder events
  tree_climb: {
    requiredAgeMin: 5,
    requiredAgeMax: 17,
    eventCategory: 'random',
  },
  bully_event: {
    requiredAgeMin: 6,
    requiredAgeMax: 17,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  bl_bully: {
    requiredAgeMin: 6,
    requiredAgeMax: 18,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  bl_troublemaker: {
    requiredAgeMin: 6,
    requiredAgeMax: 18,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  bl_magic_lessons: {
    requiredAgeMin: 6,
    requiredAgeMax: 17,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  bl_new_friend: {
    requiredAgeMin: 6,
    requiredAgeMax: 18,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  parent_illness: {
    requiredAgeMin: 1,
    requiredAgeMax: 60,
    requiredRelationship: ['mama_alive'],
    eventCategory: 'family',
    cooldownYears: 5,
  },
  parent_cured: {
    requiredAgeMin: 1,
    requiredAgeMax: 65,
    requiredRelationship: ['mama_alive'],
    eventCategory: 'family',
  },
  parent_true_colors: {
    requiredAgeMin: 10,
    requiredAgeMax: 25,
    requiredRelationship: ['papa_alive'],
    eventCategory: 'family',
  },
  sibling_spat: {
    requiredAgeMin: 3,
    requiredAgeMax: 17,
    requiredRelationship: ['sibling_alive'],
    eventCategory: 'family',
    cooldownYears: 3,
  },
  parents_divorce: {
    requiredAgeMin: 5,
    requiredAgeMax: 17,
    requiredRelationship: ['mama_alive', 'papa_alive'],
    eventCategory: 'family',
  },
  parent_remarry: {
    requiredAgeMin: 6,
    requiredAgeMax: 25,
    requiredRelationship: ['mama_alive'],
    eventCategory: 'family',
  },
  estate_planning_elder: {
    requiredAgeMin: 60,
    requiredAgeMax: 105,
    requiredRelationship: ['child'],
    eventCategory: 'family',
  },
  adult_boss_saturday: {
    requiredAgeMin: 18,
    requiredJob: ['any_employed'],
    eventCategory: 'job',
  },
  mango_tree_raid: {
    requiredAgeMin: 5,
    requiredAgeMax: 17,
    eventCategory: 'random',
  },
  hs_crush_homework: {
    requiredAgeMin: 13,
    requiredAgeMax: 18,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  // Specific contact-driven events
  person_smart_cheating: {
    requiredAgeMin: 6,
    requiredAgeMax: 18,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  person_smart_study_group: {
    requiredAgeMin: 6,
    requiredAgeMax: 30,
    requiredSchool: 'any_school',
    eventCategory: 'random',
  },
  person_smart_help: {
    requiredAgeMin: 6,
    requiredAgeMax: 30,
    requiredSchool: 'any_school',
    eventCategory: 'random',
  },
  person_foolish_trouble: {
    requiredAgeMin: 6,
    requiredAgeMax: 18,
    requiredSchool: 'primary_high',
    eventCategory: 'random',
  },
  person_foolish_dare: {
    requiredAgeMin: 5,
    requiredAgeMax: 17,
    eventCategory: 'random',
  },
  // Explicit generic unemployed / family helper tags (useful for fallback & tests)
  job_hunting_event: {
    requiredAgeMin: 18,
    requiredAgeMax: 64,
    requiredJob: ['unemployed'],
    eventCategory: 'random',
  },
  mama_braai_invite: {
    requiredAgeMin: 6,
    requiredAgeMax: 85,
    requiredRelationship: ['mama_alive'],
    eventCategory: 'family',
  },
  pension_checkin: {
    requiredAgeMin: 60,
    requiredAgeMax: 120,
    eventCategory: 'random',
  },
};

export function inferEventTagsFromText(
  eventKey: string,
  text: string,
  existingMinAge?: number,
  existingMaxAge?: number
): EventEligibilityTags {
  if (KNOWN_EVENT_TAGS[eventKey]) {
    return KNOWN_EVENT_TAGS[eventKey];
  }

  const hay = `${eventKey} ${text}`;
  const tags: EventEligibilityTags = {};

  if (existingMinAge !== undefined) tags.requiredAgeMin = existingMinAge;
  if (existingMaxAge !== undefined) tags.requiredAgeMax = existingMaxAge;

  // Fever / illness
  if (FEVER_ILLNESS_EVENT_RE.test(hay)) {
    tags.illnessGroup = 'fever_illness';
    tags.cooldownYears = Math.max(DEFAULT_ILLNESS_COOLDOWN_YEARS, tags.cooldownYears ?? 0);
    tags.eventCategory = 'emergency';
  }

  // Producer / Scriptwriter / Talent Agent
  if (PRODUCER_SCRIPT_EVENT_RE.test(hay)) {
    tags.requiredJob = ['creative_production'];
    tags.requiredAgeMin = Math.max(18, tags.requiredAgeMin ?? 18);
    tags.eventCategory = 'job';
  } else if (BOSS_RELEVANT_EVENT_RE.test(hay)) {
    tags.requiredJob = ['any_employed'];
    tags.requiredAgeMin = Math.max(16, tags.requiredAgeMin ?? 18);
    tags.eventCategory = 'job';
  }

  // Teacher / School / Homework / Principal
  if (TEACHER_SCHOOL_EVENT_RE.test(hay)) {
    tags.requiredAgeMin = Math.max(5, tags.requiredAgeMin ?? 5);
    tags.requiredAgeMax = Math.min(18, tags.requiredAgeMax ?? 18);
    tags.requiredSchool = 'primary_high';
    if (!tags.eventCategory) tags.eventCategory = 'random';
  }

  // Child play (tree climbing, playground)
  if (CHILD_PLAY_EVENT_RE.test(hay)) {
    tags.requiredAgeMin = Math.max(5, tags.requiredAgeMin ?? 5);
    tags.requiredAgeMax = Math.min(17, tags.requiredAgeMax ?? 17);
    if (!tags.eventCategory) tags.eventCategory = 'random';
  }

  // University
  if (UNIVERSITY_EVENT_RE.test(hay) && !tags.requiredSchool) {
    tags.requiredAgeMin = Math.max(18, tags.requiredAgeMin ?? 18);
    tags.requiredAgeMax = Math.min(30, tags.requiredAgeMax ?? 30);
    tags.requiredSchool = 'university';
  }

  // Retirement / Pension
  if (RETIREMENT_EVENT_RE.test(hay)) {
    tags.requiredAgeMin = Math.max(60, tags.requiredAgeMin ?? 60);
  }

  // Family / Partner / Landlord checks
  if (/\byour mama\b|\bmy mother\b|\bmama came home\b|\bmama invite\b/i.test(hay)) {
    tags.requiredRelationship = [...(tags.requiredRelationship ?? []), 'mama_alive'];
    if (!tags.eventCategory) tags.eventCategory = 'family';
  }
  if (/\byour father\b|\bmy father\b|\bdad is calling\b|\bpapa\b/i.test(hay)) {
    tags.requiredRelationship = [...(tags.requiredRelationship ?? []), 'papa_alive'];
    if (!tags.eventCategory) tags.eventCategory = 'family';
  }
  if (/\byour partner\b|\bpartner’s|\bpartner's/i.test(hay)) {
    tags.requiredAgeMin = Math.max(16, tags.requiredAgeMin ?? 16);
    tags.requiredRelationship = [...(tags.requiredRelationship ?? []), 'partner'];
    if (!tags.eventCategory) tags.eventCategory = 'family';
  }
  if (/\blandlord\b|\brent is \d+ days late\b/i.test(hay)) {
    tags.requiredAgeMin = Math.max(18, tags.requiredAgeMin ?? 18);
    tags.requiredAsset = [...(tags.requiredAsset ?? []), 'renting'];
  }
  if (/\bsandton family\b/i.test(hay)) {
    tags.requiredAsset = [...(tags.requiredAsset ?? []), 'rich_family'];
  }

  // Untagged events default to age 18-65 generic (not job-specific)
  const hasSpecificTag =
    Boolean(tags.requiredJob?.length) ||
    Boolean(tags.requiredSchool) ||
    Boolean(tags.requiredRelationship?.length) ||
    Boolean(tags.requiredAsset?.length) ||
    tags.requiredAgeMin !== undefined ||
    tags.requiredAgeMax !== undefined;

  if (!hasSpecificTag) {
    tags.requiredAgeMin = 18;
    tags.requiredAgeMax = 65;
    tags.eventCategory = 'random';
  } else if (!tags.eventCategory) {
    tags.eventCategory = 'random';
  }

  return tags;
}

export function getStorylineEligibilityTags(def: StorylineDef): EventEligibilityTags {
  const t = def.trigger;
  const hay = `${def.id} ${def.name} ${def.lifestyleLabel} ${t.hint}`;
  const rels: RelationshipRequirement[] = [];
  const assets: AssetRequirement[] = [];
  let requiredJob: string[] | undefined;
  let requiredSchool: SchoolRequirement | undefined;
  let requiredAgeMin = t.minAge;
  let requiredAgeMax = t.maxAge;
  let eventCategory: EventCategoryTag = 'random';

  if (t.requiresPartner) rels.push('partner');
  if (t.requiresMarried) rels.push('married');
  if (t.requiresKids && t.requiresKids > 0) rels.push('child');

  if (t.kind === 'school_rebel' || t.kind === 'school_nerd') {
    requiredSchool = 'primary_high';
    requiredAgeMin = Math.max(6, requiredAgeMin);
    requiredAgeMax = Math.min(18, requiredAgeMax ?? 18);
  } else if (t.kind === 'fame_music' || t.kind === 'fame_acting' || t.kind === 'fame_comedy' || t.kind === 'fame_social') {
    requiredJob = ['creative_production', 'entertainment'];
    eventCategory = 'job';
  } else if (t.kind === 'sport_diski') {
    requiredJob = ['football'];
    eventCategory = 'job';
  } else if (t.kind === 'family_drama' || t.kind === 'family_marriage' || t.kind === 'family_wealth' || t.kind === 'family_struggle') {
    eventCategory = 'family';
    if (t.kind === 'family_marriage') {
      requiredAgeMin = Math.max(16, requiredAgeMin);
    }
  } else if (t.kind === 'business_hustle' || t.kind === 'business_wealth') {
    eventCategory = 'job';
  }

  // Content-specific overrides for Sandton family / Teacher / Producer / Farm / University / Retirement
  if (/sandton_family|rich_family_secrets/i.test(hay)) {
    assets.push('rich_family');
  }
  if (PRODUCER_SCRIPT_EVENT_RE.test(hay)) {
    requiredJob = ['creative_production'];
    requiredAgeMin = Math.max(18, requiredAgeMin);
    eventCategory = 'job';
  }
  if (/\b(farm|maize|tractor|harvest|livestock|farmland|homestead)\b/i.test(hay) && /agricultur|farm/i.test(hay)) {
    assets.push('land');
  }
  if (/\bteacher|principal\b/i.test(def.name)) {
    requiredJob = ['teacher'];
    eventCategory = 'job';
  }
  if (UNIVERSITY_EVENT_RE.test(def.name)) {
    requiredSchool = 'university';
    requiredAgeMin = Math.max(18, requiredAgeMin);
    requiredAgeMax = Math.min(30, requiredAgeMax ?? 30);
  }
  if (RETIREMENT_EVENT_RE.test(def.name)) {
    requiredAgeMin = Math.max(60, requiredAgeMin);
  }

  return {
    requiredJob,
    requiredAgeMin,
    requiredAgeMax,
    requiredSchool,
    requiredRelationship: rels.length > 0 ? Array.from(new Set(rels)) : undefined,
    requiredAsset: assets.length > 0 ? Array.from(new Set(assets)) : undefined,
    eventCategory,
  };
}

export function getSocietyActionEligibilityTags(action: SocietyActionDef): EventEligibilityTags {
  const rels: RelationshipRequirement[] = [];
  const assets: AssetRequirement[] = [];
  let requiredJob: string[] | undefined;
  let requiredSchool: SchoolRequirement | undefined;
  let requiredAgeMin = action.minAge;
  let requiredAgeMax = action.maxAge;
  let eventCategory: EventCategoryTag = 'random';
  let illnessGroup: EventIllnessGroup | undefined;
  let cooldownYears: number | undefined;

  const text = `${action.id} ${action.title} ${action.localizedFlavor}`;

  // Category baselines
  if (action.category === 'CHILDHOOD') {
    requiredAgeMin = Math.max(0, requiredAgeMin);
    requiredAgeMax = Math.min(17, requiredAgeMax);
  } else if (action.category === 'SCHOOL') {
    requiredSchool = 'primary_high';
    requiredAgeMin = Math.max(5, requiredAgeMin);
    requiredAgeMax = Math.min(18, requiredAgeMax);
  } else if (action.category === 'HIGHER_EDUCATION') {
    requiredAgeMin = Math.max(18, requiredAgeMin);
    requiredAgeMax = Math.min(30, requiredAgeMax);
  } else if (action.category === 'DATING') {
    requiredAgeMin = Math.max(16, requiredAgeMin);
  } else if (action.category === 'MARRIAGE') {
    requiredAgeMin = Math.max(16, requiredAgeMin);
  } else if (action.category === 'RETIREMENT_AND_LEGACY') {
    requiredAgeMin = Math.max(60, requiredAgeMin);
  } else if (action.category === 'AGRICULTURE') {
    // Only lease/buy land (#1281, #1282) are available without land
    if (action.code !== '1281' && action.code !== '1282') {
      assets.push('land');
    }
    eventCategory = 'job';
  } else if (action.category === 'EMPLOYMENT') {
    eventCategory = 'job';
  } else if (action.category === 'FAMILY') {
    eventCategory = 'family';
  } else if (action.category === 'EMERGENCIES') {
    eventCategory = 'emergency';
    illnessGroup = 'emergency';
    cooldownYears = Math.max(DEFAULT_ILLNESS_COOLDOWN_YEARS, action.cooldownTurns ?? 0);
  }

  // Prereq mapping
  for (const p of action.prereqs) {
    if (p === 'in_school') requiredSchool = 'primary_high';
    else if (p === 'in_higher_ed') requiredSchool = 'university';
    else if (p === 'employed') requiredJob = ['any_employed'];
    else if (p === 'justice_career') requiredJob = ['justice'];
    else if (p === 'has_partner') {
      rels.push('partner');
      requiredAgeMin = Math.max(16, requiredAgeMin);
    } else if (p === 'is_married') {
      rels.push('married');
      requiredAgeMin = Math.max(16, requiredAgeMin);
    } else if (p === 'has_child' || p === 'has_baby_or_toddler') {
      rels.push('child');
    } else if (p === 'has_alive_parent') {
      rels.push('parent_alive');
    } else if (p === 'has_alive_sibling') {
      rels.push('sibling_alive');
    } else if (p === 'has_alive_friend') {
      rels.push('friend_alive');
    } else if (p === 'has_farmland') {
      assets.push('land');
    } else if (p === 'is_senior_or_retired') {
      requiredAgeMin = Math.max(60, requiredAgeMin);
    }
  }

  // Strict content rules on individual action text
  if (PRODUCER_SCRIPT_EVENT_RE.test(text) && action.category !== 'MUSIC_AND_ARTS') {
    requiredJob = ['creative_production'];
    eventCategory = 'job';
  }
  if (BOSS_RELEVANT_EVENT_RE.test(text) && !action.prereqs.includes('employed') && action.category !== 'EMPLOYMENT') {
    requiredJob = ['any_employed'];
    eventCategory = 'job';
  }
  if (CHILD_PLAY_EVENT_RE.test(text)) {
    requiredAgeMin = Math.max(5, requiredAgeMin);
    requiredAgeMax = Math.min(17, requiredAgeMax);
  }
  if (FEVER_ILLNESS_EVENT_RE.test(text) && action.category === 'PHYSICAL_HEALTH') {
    illnessGroup = 'fever_illness';
    cooldownYears = Math.max(DEFAULT_ILLNESS_COOLDOWN_YEARS, cooldownYears ?? 0);
  }

  return {
    requiredJob,
    requiredAgeMin,
    requiredAgeMax,
    requiredSchool,
    requiredRelationship: rels.length > 0 ? Array.from(new Set(rels)) : undefined,
    requiredAsset: assets.length > 0 ? Array.from(new Set(assets)) : undefined,
    eventCategory,
    illnessGroup,
    cooldownYears,
  };
}

export interface GenericFallbackEvent {
  eventKey: string;
  title: string;
  emoji: string;
  storyText: string;
  choices: Array<{ id: string; label: string }>;
  tags: EventEligibilityTags;
}

export function pickGenericFallbackEvent(
  sim: EligibilitySimLike,
  tracker?: AgeUpEventTracker
): GenericFallbackEvent {
  const pool: GenericFallbackEvent[] = [
    {
      eventKey: 'fallback_loadshedding',
      title: 'Evening Load-Shedding',
      emoji: '🕯️',
      storyText: 'The lights flickered out right as the kettle started boiling. How do you pass the dark hour?',
      choices: [
        { id: 'chill', label: 'Light a candle & unwind calmly 🕯️' },
        { id: 'read', label: 'Read on your phone saver mode 📱' },
      ],
      tags: { requiredAgeMin: 0, requiredAgeMax: 120, eventCategory: 'random' },
    },
    {
      eventKey: 'fallback_weather',
      title: 'Sudden Highveld Breeze',
      emoji: '🌦️',
      storyText: 'A crisp afternoon breeze rolled across the neighbourhood bringing fresh rain scent.',
      choices: [
        { id: 'enjoy', label: 'Enjoy the fresh air outside 🌿' },
        { id: 'tea', label: 'Make hot rooibos tea inside ☕' },
      ],
      tags: { requiredAgeMin: 0, requiredAgeMax: 120, eventCategory: 'random' },
    },
    {
      eventKey: 'fallback_health_check',
      title: 'Quick Health Check-In',
      emoji: '💪',
      storyText: 'You paused for a minute to check in on your energy, sleep, and water intake.',
      choices: [
        { id: 'walk', label: 'Go for a brisk 20-minute walk 🚶' },
        { id: 'rest', label: 'Rest early & hydrate well 💧' },
      ],
      tags: { requiredAgeMin: 0, requiredAgeMax: 120, eventCategory: 'random' },
    },
    {
      eventKey: 'fallback_taxi',
      title: 'Quiet Taxi Ride',
      emoji: '🚐',
      storyText: 'The afternoon minibus taxi cruised smoothly with classic old-school tunes on the radio.',
      choices: [
        { id: 'enjoy_ride', label: 'Relax and watch the city pass 🏙️' },
        { id: 'chat_driver', label: 'Greet the driver warmly 👋' },
      ],
      tags: { requiredAgeMin: 12, requiredAgeMax: 120, eventCategory: 'random' },
    },
    {
      eventKey: 'fallback_friend_whatsapp',
      title: 'Friend WhatsApp Check-In',
      emoji: '💬',
      storyText: 'A friend dropped a quick WhatsApp voice note asking how your week is going.',
      choices: [
        { id: 'reply', label: 'Send a warm catch-up voice note 💬' },
        { id: 'later', label: 'React with a thumbs-up for later 👍' },
      ],
      tags: { requiredAgeMin: 10, requiredAgeMax: 120, requiredRelationship: ['friend_alive'], eventCategory: 'random' },
    },
    {
      eventKey: 'fallback_braai',
      title: 'Weekend Braai Invite',
      emoji: '🔥',
      storyText: 'Mama sent a message inviting everyone round for a relaxed Sunday braai and chakalaka.',
      choices: [
        { id: 'go_braai', label: 'Pull through for the braai 🔥' },
        { id: 'rest_home', label: 'Send love & catch up next time ❤️' },
      ],
      tags: { requiredAgeMin: 6, requiredAgeMax: 90, requiredRelationship: ['mama_alive'], eventCategory: 'family' },
    },
    {
      eventKey: 'fallback_job_hunt',
      title: 'Job-Hunting Scroll',
      emoji: '📄',
      storyText: 'You spent the afternoon refreshing local job boards, polishing your CV, and spotting a casual hustle tip.',
      choices: [
        { id: 'send_cv', label: 'Send out fresh CV applications 📄' },
        { id: 'network', label: 'Message a contact about casual shifts 🤝' },
      ],
      tags: { requiredAgeMin: 18, requiredAgeMax: 64, requiredJob: ['unemployed'], eventCategory: 'random' },
    },
  ];

  const eligible = pool.filter(
    (ev) =>
      ev.eventKey !== sim.lastEventId &&
      isEventEligible(sim, ev.tags, ev.eventKey, tracker)
  );
  if (eligible.length > 0) {
    return eligible[Math.floor(Math.random() * eligible.length)];
  }
  return pool[0];
}
