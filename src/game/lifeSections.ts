/**
 * Universal Life Sections Registry
 *
 * Powers the single reusable BackToSectionButton pill across:
 * - Life Log entries (e.g. "🏢 Back to Work", "🏋️ Back to Gym", "⚽ Back to Football")
 * - Floating life-pillar shortcut bar above the Age Up button (max 4 active pillars)
 * - Smart section availability checks (e.g. hides graduated school, broken-up partner,
 *   turns fired job into "🏢 Find Job")
 * - Remembering the last tab/subpage left in each section
 */

import type { LogItem, SimState } from './mylife';

export type LifeSectionId =
  | 'work'
  | 'activities'
  | 'threats'
  | 'referee'
  | 'school'
  | 'football'
  | 'music'
  | 'gym'
  | 'dating'
  | 'family'
  | 'clinic'
  | 'shop'
  | 'home'
  | 'business'
  | 'courses'
  | 'church'
  | 'police';

export interface LifeSectionMeta {
  id: LifeSectionId;
  emoji: string;
  label: string; // Full label for "Back to [Label]"
  shortLabel: string; // Short label for floating pillar chip
}

export const LIFE_SECTIONS: Record<LifeSectionId, LifeSectionMeta> = {
  work: { id: 'work', emoji: '💼', label: 'Work', shortLabel: 'Work' },
  activities: { id: 'activities', emoji: '🎯', label: 'Activities', shortLabel: 'Activities' },
  threats: { id: 'threats', emoji: '⚠️', label: 'Threats', shortLabel: 'Threats' },
  referee: { id: 'referee', emoji: '🏁', label: 'Referee', shortLabel: 'Referee' },
  school: { id: 'school', emoji: '🎒', label: 'School', shortLabel: 'School' },
  football: { id: 'football', emoji: '⚽', label: 'Football', shortLabel: 'Team' },
  music: { id: 'music', emoji: '🎵', label: 'Music Studio', shortLabel: 'Studio' },
  gym: { id: 'gym', emoji: '🏋️', label: 'Gym', shortLabel: 'Gym' },
  dating: { id: 'dating', emoji: '❤️', label: 'Dating', shortLabel: 'Dating' },
  family: { id: 'family', emoji: '👨‍👩‍👧', label: 'Family', shortLabel: 'Family' },
  clinic: { id: 'clinic', emoji: '🏥', label: 'Clinic', shortLabel: 'Clinic' },
  shop: { id: 'shop', emoji: '🛒', label: 'Shop', shortLabel: 'Shop' },
  home: { id: 'home', emoji: '🏠', label: 'Home', shortLabel: 'Home' },
  business: { id: 'business', emoji: '💰', label: 'Business', shortLabel: 'Business' },
  courses: { id: 'courses', emoji: '🎓', label: 'Courses', shortLabel: 'Courses' },
  church: { id: 'church', emoji: '⛪', label: 'Church', shortLabel: 'Church' },
  police: { id: 'police', emoji: '🚔', label: 'Police', shortLabel: 'Police' },
};

const HIDDEN_SHORTCUTS_KEY = 'mzansi_hidden_section_shortcuts_v1';
const LAST_SECTION_TABS_KEY = 'mzansi_last_section_tabs_v1';

export function loadHiddenShortcuts(): LifeSectionId[] {
  try {
    const raw = localStorage.getItem(HIDDEN_SHORTCUTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed.filter((x) => typeof x === 'string' && x in LIFE_SECTIONS) as LifeSectionId[]) : [];
  } catch {
    return [];
  }
}

export function saveHiddenShortcuts(ids: LifeSectionId[]): void {
  try {
    localStorage.setItem(HIDDEN_SHORTCUTS_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

export function loadLastSectionTabs(): Partial<Record<LifeSectionId, string>> {
  try {
    const raw = localStorage.getItem(LAST_SECTION_TABS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<Record<LifeSectionId, string>>) : {};
  } catch {
    return {};
  }
}

export function saveLastSectionTabs(tabs: Partial<Record<LifeSectionId, string>>): void {
  try {
    localStorage.setItem(LAST_SECTION_TABS_KEY, JSON.stringify(tabs));
  } catch {
    // ignore storage errors
  }
}

/**
 * Determines which LifeSectionId an entry came from.
 * Checks explicit `entry.sectionId` first, then `entry.workplaceTag`,
 * then infers from keywords in `entry.text`.
 */
export function resolveLogSectionId(entry: Pick<LogItem, 'text' | 'sectionId' | 'workplaceTag'>): LifeSectionId | null {
  if (entry.sectionId && entry.sectionId in LIFE_SECTIONS) {
    return entry.sectionId;
  }
  if (entry.workplaceTag) {
    return 'work';
  }
  const text = (entry.text || '')
    .replace(/^\[?\d{1,2}:\d{2}(?::\d{2})?\]?\s*/i, '')
    .replace(/^Age:?\s*\d+\s*(?:years?|months?)(?:[,\s]+\d+\s*months?)?\s*[:\-]\s*/i, '')
    .replace(/^Age [^:\-]+[:\-]\s*/, '')
    .trim();
  const low = text.toLowerCase();

  if (/^\[threat:|death threat|viral thread|stalker|doxx|hijack|extortion|assassination|unknown number|saps threat|warning sign/i.test(low)) return 'threats';
  if (/referee|safa regional|abc motsepe|betway premiership|whistle|match report/i.test(low)) return 'referee';
  if (/^\[(workplace|workmate|hr desk|hr|promotion|raise)\]/.test(low)) return 'work';
  if (/\b(work harder|overtime|payslip|line manager|colleague|sick day|annual leave|grievance|union|promoted to|salary raise|suck up)\b/.test(low)) return 'work';
  if (/\b(football|soccer|psl|kaizer chiefs|orlando pirates|sundowns|stadium match|shebeen match|pitch|scouted|hat-trick|football training)\b/.test(low)) return 'football';
  if (/\b(music studio|amapiano|recorded a track|dropped a single|gigs?|album|producer|record deal|studio session|freestyle)\b/.test(low)) return 'music';
  if (/\b(gym|workout|weights|treadmill|cardio|bench press|jog|run|fitness|training session)\b/.test(low)) return 'gym';
  if (/\b(clinic|doctor|gp appointment|hospital|dentist|checkup|medication|prescription|therap|private clinic|public clinic)\b/.test(low)) return 'clinic';
  if (/\b(church|pastor|sunday service|tithe|offering|prayer|choir|bible)\b/.test(low)) return 'church';
  if (/\b(police|saps|court|arrest|jail|prison|bail|hearing|judge|magistrate|lawyer|charged with)\b/.test(low)) return 'police';
  if (/\b(course|certificate|bootcamp|workshop|diploma|studying coding|short course)\b/.test(low)) return 'courses';
  if (/\b(university|varsity|school|classmate|homework|matric|exam|teacher|lecturer|principal|bursary|nsfas)\b/.test(low)) return 'school';
  if (/\b(date|dating|tinder|kissed|asked out|boyfriend|girlfriend|partner|fianc|wedding|lobola|anniversary|romant|break up|broke up)\b/.test(low)) return 'dating';
  if (/\b(mama|baba|mom|dad|mother|father|sister|brother|sibling|grandma|gogo|mkhulu|family|aunt|uncle|cousin|braai with)\b/.test(low)) return 'family';
  if (/\b(shoprite|checkers|mall|bought|purchased|groceries|spaza|takealot|shopping|clothes|sneakers|store)\b/.test(low)) return 'shop';
  if (/\b(business|tender|cipc|franchise|tuck shop|spaza shop|customers|profit|revenue|staff payroll|restocked)\b/.test(low)) return 'business';
  if (/\b(home|house|apartment|flat|rent|landlord|solar|geyser|renovated|furniture|moved into|bond)\b/.test(low)) return 'home';

  return null;
}

/**
 * Infers sectionId from action label/text (used when logging new actions in finishAction).
 */
export function inferSectionIdFromAction(actionLabel: string, resultText: string): LifeSectionId | null {
  return resolveLogSectionId({ text: `${actionLabel} ${resultText}` });
}

export interface ResolvedSectionPill {
  sectionId: LifeSectionId;
  emoji: string;
  label: string;
  isFallback?: boolean;
}

/**
 * Checks whether a section still exists in the player's current life state.
 * If the player was fired/resigned, shows "🏢 Find Job" instead of "Back to Work".
 * If graduated school or broke up with partner, returns null (hides pill) or neutral hub.
 */
export function getSectionButtonMeta(
  sim: SimState,
  sectionId: LifeSectionId,
  workplaceTag?: string
): ResolvedSectionPill | null {
  if (!sim.alive) return null;
  const inSchool = (sim.age >= 5 && sim.age <= 18 && !sim.schoolDroppedOut) || Boolean(sim.isStudying) || Boolean(sim.collegeState);
  const hasPartner = Boolean(sim.partner) || (sim.contacts ?? []).some((c) => c.group === 'Partner' || /partner|wife|husband|girlfriend|boyfriend/i.test(c.relation));
  const hasBusinesses = Boolean(sim.ownedShops && sim.ownedShops.length > 0);

  switch (sectionId) {
    case 'activities':
      return {
        sectionId: 'activities',
        emoji: '🎯',
        label: 'Back to Activities',
      };
    case 'threats': {
      const hasActiveThreat = Boolean(sim.dangerState?.activeThreats && sim.dangerState.activeThreats.length > 0);
      if (!hasActiveThreat) return null;
      return {
        sectionId: 'threats',
        emoji: '⚠️',
        label: 'Back to Threats',
      };
    }
    case 'referee':
      if (sim.job?.id !== 'soccer_ref' || !sim.refereeCareer?.active) return null;
      return {
        sectionId: 'referee',
        emoji: '🏁',
        label: 'Back to Referee',
      };
    case 'work':
      if (sim.job) {
        return {
          sectionId: 'work',
          emoji: '💼',
          label: `Back to ${workplaceTag || sim.job.workplace || 'Work'}`,
        };
      }
      return {
        sectionId: 'work',
        emoji: '💼',
        label: 'Find Job',
        isFallback: true,
      };
    case 'school':
      if (!inSchool) return null;
      return {
        sectionId: 'school',
        emoji: '🏫',
        label: sim.collegeState || sim.isStudying ? 'Back to University' : 'Back to School',
      };
    case 'dating':
      if (hasPartner) {
        return { sectionId: 'dating', emoji: '❤️', label: 'Back to Partner' };
      }
      return { sectionId: 'dating', emoji: '❤️', label: 'Back to Dating' };
    case 'business':
      if (!hasBusinesses) return null;
      return { sectionId: 'business', emoji: '💰', label: 'Back to Business' };
    case 'football':
      return { sectionId: 'football', emoji: '⚽', label: 'Back to Football' };
    case 'music':
      return { sectionId: 'music', emoji: '🎵', label: 'Back to Music Studio' };
    case 'gym':
      return { sectionId: 'gym', emoji: '🏋️', label: 'Back to Gym' };
    case 'family':
      return { sectionId: 'family', emoji: '👨‍👩‍👧', label: 'Back to Family' };
    case 'clinic':
      return { sectionId: 'clinic', emoji: '🏥', label: 'Back to Clinic' };
    case 'shop':
      return { sectionId: 'shop', emoji: '🛒', label: 'Back to Shop' };
    case 'home':
      return { sectionId: 'home', emoji: '🏠', label: 'Back to Home' };
    case 'courses':
      return { sectionId: 'courses', emoji: '🎓', label: 'Back to Courses' };
    case 'church':
      return { sectionId: 'church', emoji: '⛪', label: 'Back to Church' };
    case 'police':
      return { sectionId: 'police', emoji: '🚔', label: 'Back to Police' };
    default:
      return null;
  }
}

/**
 * Returns the 2 clean main shortcut pills shown in their own row above the stats bars:
 * 1) Employed -> 💼 Work | In school -> 🎒 School | Unemployed -> 💼 Find Job
 * 2) Always -> 🎯 Activities
 * Partner, Family, Social Life & Dating stay cleanly inside Activities / Relationships.
 */
export function getFloatingPillarShortcuts(
  sim: SimState,
  _hiddenIds: LifeSectionId[] = []
): Array<{ sectionId: LifeSectionId; emoji: string; label: string }> {
  if (!sim.alive || sim.prison?.inPrison) return [];
  const inSchool =
    (sim.age >= 5 && sim.age <= 18 && !sim.schoolDroppedOut) ||
    Boolean(sim.isStudying) ||
    Boolean(sim.collegeState);

  const firstPill: { sectionId: LifeSectionId; emoji: string; label: string } = sim.job
    ? { sectionId: 'work', emoji: '💼', label: 'Work' }
    : inSchool
    ? { sectionId: 'school', emoji: '🎒', label: sim.collegeState || sim.isStudying ? 'University' : 'School' }
    : { sectionId: 'work', emoji: '💼', label: 'Find Job' };

  return [
    firstPill,
    { sectionId: 'activities', emoji: '🎯', label: 'Activities' },
  ];
}
