import React, { useState } from 'react';
import { formatAgeLabel } from '../game/simEvents';
import type { SimState } from '../game/mylife';

export interface SchoolMenuADDModalProps {
  sim: SimState;
  title?: 'SCHOOL' | 'UNIVERSITY' | 'COLLEGE';
  isUniversityMode?: boolean;
  onUpdateSim: (next: SimState, noticeMsg: string) => void;
  onReturnToLifeLog?: () => void;
  onOpenSrcCouncil?: () => void;
  onClose: () => void;
}

type SchoolSubView =
  | 'MENU'
  | 'ACTIVITIES'
  | 'CLIQUES'
  | 'CLASS'
  | 'FACULTY'
  | 'CHANGE_SCHOOL'
  | 'HOUSE_PARTY'
  | 'DROP_OUT'
  | 'SCHOOL_DANCE'
  | 'SKIP_SCHOOL';

interface ActivityItem {
  name: string;
  emoji: string;
  statType: 'athletic' | 'smart' | 'looks' | 'chill';
}

interface CliqueItem {
  name: string;
  emoji: string;
  popDelta: number;
  desc: string;
}

interface PersonEntry {
  name: string;
  role: string;
  emoji: string;
  initialRel: number;
}

const SA_CLASSMATES_ADD: PersonEntry[] = [
  { name: 'Thabo Mokoena', role: 'Classmate', emoji: '🧑🏾', initialRel: 62 },
  { name: 'Naledi Dube', role: 'Classmate', emoji: '👩🏾', initialRel: 74 },
  { name: 'Sipho Nkosi', role: 'Classmate', emoji: '🧑🏾', initialRel: 48 },
  { name: 'Ayesha Patel', role: 'Classmate', emoji: '👩🏽', initialRel: 68 },
  { name: 'Lerato Khumalo', role: 'Classmate', emoji: '👩🏾', initialRel: 71 },
  { name: 'Jaco van Wyk', role: 'Classmate', emoji: '🧑🏼', initialRel: 53 },
  { name: 'Zanele Ndlovu', role: 'Classmate', emoji: '👩🏾', initialRel: 66 },
  { name: 'Pieter Botha', role: 'Classmate', emoji: '🧑🏼', initialRel: 45 },
  { name: 'Amahle Zulu', role: 'Classmate', emoji: '👩🏾', initialRel: 79 },
  { name: 'Kabelo Molefe', role: 'Classmate', emoji: '🧑🏾', initialRel: 58 },
  { name: 'Fatima Khan', role: 'Classmate', emoji: '👩🏽', initialRel: 64 },
  { name: 'Sibusiso Dlamini', role: 'Classmate', emoji: '🧑🏾', initialRel: 50 },
];

const SA_TEACHERS_ADD: PersonEntry[] = [
  { name: 'Mr. Mokoena', role: 'Maths', emoji: '👨🏾‍🏫', initialRel: 55 },
  { name: 'Mrs. Van Wyk', role: 'English', emoji: '👩🏼‍🏫', initialRel: 64 },
  { name: 'Mr. Naidoo', role: 'Science', emoji: '👨🏽‍🏫', initialRel: 50 },
  { name: 'Mrs. Dlamini', role: 'History', emoji: '👩🏾‍🏫', initialRel: 68 },
  { name: 'Mr. Botha', role: 'Headmaster', emoji: '👨🏼‍💼', initialRel: 42 },
  { name: 'Mrs. Petersen', role: 'Life Orientation', emoji: '👩🏽‍🏫', initialRel: 72 },
];

const SA_UNI_FACULTY_ADD: PersonEntry[] = [
  { name: 'Prof. Mokoena', role: 'Professor', emoji: '👨🏾‍🏫', initialRel: 55 },
  { name: 'Dr. Naidoo', role: 'Professor', emoji: '👨🏽‍🏫', initialRel: 52 },
  { name: 'Dr. Van Wyk', role: 'Professor', emoji: '👩🏼‍🏫', initialRel: 60 },
  { name: 'Dr. Dlamini', role: 'Professor', emoji: '👩🏾‍🏫', initialRel: 64 },
  { name: 'Dr. Petersen', role: 'Professor', emoji: '👩🏽‍🏫', initialRel: 58 },
  { name: 'Prof. Botha', role: 'Dean', emoji: '👨🏼‍💼', initialRel: 44 },
];

const SA_UNI_ACTIVITIES_ADD: ActivityItem[] = [
  { name: 'Rugby Team', emoji: '🏉', statType: 'athletic' },
  { name: 'Soccer Team', emoji: '⚽', statType: 'athletic' },
  { name: 'Netball Team', emoji: '🏐', statType: 'athletic' },
  { name: 'Cricket Team', emoji: '🏏', statType: 'athletic' },
  { name: 'Basketball Team', emoji: '🏀', statType: 'athletic' },
  { name: 'Badminton Team', emoji: '🏸', statType: 'athletic' },
  { name: 'Tennis Team', emoji: '🎾', statType: 'athletic' },
  { name: 'Swim Team', emoji: '🏊', statType: 'athletic' },
  { name: 'Track Team', emoji: '👟', statType: 'athletic' },
  { name: 'Volleyball Team', emoji: '🏐', statType: 'athletic' },
  { name: 'Golf Team', emoji: '⛳', statType: 'athletic' },
  { name: 'Chess Club', emoji: '♟️', statType: 'smart' },
  { name: 'Drama Club', emoji: '🎭', statType: 'looks' },
  { name: 'Choir', emoji: '🎶', statType: 'looks' },
  { name: 'Orchestra', emoji: '🎻', statType: 'looks' },
  { name: 'Coding Club', emoji: '💻', statType: 'smart' },
  { name: 'Amapiano Dance Club', emoji: '💃', statType: 'looks' },
  { name: 'Debate Club', emoji: '🎤', statType: 'smart' },
  { name: 'SRC Politics', emoji: '🏛️', statType: 'smart' },
  { name: 'Yearbook Club', emoji: '📸', statType: 'chill' },
  { name: 'Dungeons & Dragons Club', emoji: '🐉', statType: 'smart' },
  { name: 'Creative Writing Club', emoji: '✍️', statType: 'smart' },
  { name: 'Calligraphy Club', emoji: '🖋️', statType: 'chill' },
];

interface StatDeltas {
  grades?: number;
  smarts?: number;
  happiness?: number;
  health?: number;
  stress?: number;
  popularity?: number;
  money?: number;
}

interface RandomOutcome {
  title: string;
  emoji: string;
  text: string;
  log: string;
  tone?: 'good' | 'bad' | 'normal' | 'milestone';
  deltas: StatDeltas;
}

const pickRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const formatDeltas = (d: StatDeltas): string => {
  const parts: string[] = [];
  if (d.grades) parts.push(`Grades ${d.grades > 0 ? `+${d.grades}` : d.grades}`);
  if (d.smarts) parts.push(`Smarts ${d.smarts > 0 ? `+${d.smarts}` : d.smarts}`);
  if (d.happiness) parts.push(`Happiness ${d.happiness > 0 ? `+${d.happiness}` : d.happiness}`);
  if (d.health) parts.push(`Health ${d.health > 0 ? `+${d.health}` : d.health}`);
  if (d.stress) parts.push(`Stress ${d.stress > 0 ? `+${d.stress}` : d.stress}`);
  if (d.popularity) parts.push(`Popularity ${d.popularity > 0 ? `+${d.popularity}` : d.popularity}`);
  if (d.money) {
    const abs = Math.abs(d.money).toLocaleString('en-ZA');
    parts.push(d.money > 0 ? `Money +R${abs}` : `Money -R${abs}`);
  }
  return parts.join(', ');
};

const applyStatDeltas = (next: SimState, d: StatDeltas, isUni: boolean) => {
  if (d.grades) {
    if (isUni || next.isStudying) {
      next.enrolledGrades = clamp0100((next.enrolledGrades ?? 50) + d.grades);
    } else {
      next.schoolBonus = (next.schoolBonus ?? 0) + Math.round(d.grades / 2);
    }
  }
  if (d.smarts) next.stats.smarts = clamp0100(next.stats.smarts + d.smarts);
  if (d.happiness) next.stats.happiness = clamp0100(next.stats.happiness + d.happiness);
  if (d.health) next.stats.health = clamp0100(next.stats.health + d.health);
  if (d.stress && (isUni || next.isStudying)) {
    next.enrolledStress = clamp0100((next.enrolledStress ?? 20) + d.stress);
  }
  if (d.popularity) next.reputation = clamp0100((next.reputation ?? 50) + d.popularity);
  if (d.money) next.money += d.money;
};

const SA_STUDY_HARDER_OUTCOMES: RandomOutcome[] = [
  {
    title: 'Solid study sesh',
    emoji: '📚',
    text: 'Solid study sesh - You aced your past papers.',
    log: 'I had a solid study sesh and aced my past papers.',
    tone: 'good',
    deltas: { grades: 10, smarts: 5, stress: 5 },
  },
  {
    title: 'All-Nighter Grind',
    emoji: '⚡',
    text: 'You pulled an all-nighter with energy drinks.',
    log: 'I pulled an all-nighter studying with energy drinks.',
    tone: 'good',
    deltas: { grades: 8, smarts: 6, stress: 9, health: -3, money: -45 },
  },
  {
    title: 'Study Buddy',
    emoji: '🤝',
    text: 'You studied with Thabo and actually understood stats.',
    log: 'I studied with Thabo and actually understood stats.',
    tone: 'good',
    deltas: { grades: 12, smarts: 5, happiness: 4, stress: 2 },
  },
  {
    title: 'Zzz... Oops!',
    emoji: '😴',
    text: 'You fell asleep on your textbook.',
    log: 'I tried to study harder but fell asleep on my textbook.',
    tone: 'normal',
    deltas: { grades: 2, smarts: 1, stress: -5, health: 3 },
  },
  {
    title: 'Library Lock-In',
    emoji: '🧠',
    text: 'You locked in at the library and wrote spotless notes.',
    log: 'I locked in at the library and wrote spotless study notes.',
    tone: 'good',
    deltas: { grades: 9, smarts: 4, stress: 4, happiness: 2 },
  },
];

const getSkipSchoolOutcomes = (isUni: boolean): RandomOutcome[] => [
  {
    title: 'Bueller? Bueller?',
    emoji: '🍔',
    text: 'Bueller? Bueller? - You skipped lecture and grabbed kota with friends near campus.',
    log: 'I skipped class and grabbed kota with friends near campus.',
    tone: 'normal',
    deltas: { grades: -8, happiness: 7, money: -65, popularity: 2 },
  },
  {
    title: 'Mall Mission',
    emoji: '🛍️',
    text: 'You skipped and went to Mall of Africa.',
    log: 'I skipped school and went to Mall of Africa.',
    tone: 'normal',
    deltas: { grades: -10, happiness: 9, money: -180, stress: -6 },
  },
  {
    title: 'Netflix Marathon',
    emoji: '📺',
    text: 'You skipped and binge-watched Netflix in res.',
    log: 'I skipped class and binge-watched Netflix all day.',
    tone: 'normal',
    deltas: { grades: -6, happiness: 6, stress: -8, health: -1 },
  },
  {
    title: 'Caught Red-Handed!',
    emoji: '😳',
    text: isUni
      ? 'You skipped and got caught by Prof. Mokoena! Grades -15'
      : 'You skipped and got caught by Mr. Mokoena! Grades -15',
    log: isUni
      ? 'I skipped class and got caught by Prof. Mokoena!'
      : 'I skipped school and got caught by Mr. Mokoena!',
    tone: 'bad',
    deltas: { grades: -15, smarts: -3, happiness: -6, stress: 10, popularity: -2 },
  },
  {
    title: 'Kasi Kickabout',
    emoji: '⚽',
    text: 'You skipped school and went to play soccer at the mall instead.',
    log: 'I skipped school and went to play soccer at the mall instead.',
    tone: 'normal',
    deltas: { grades: -9, happiness: 8, health: 4, stress: -5 },
  },
];

const SA_NURSE_OUTCOMES: RandomOutcome[] = [
  {
    title: 'School Nurse',
    emoji: '💊',
    text: 'Sister Khumalo gave you Panado.',
    log: 'I visited the nurse and Sister Khumalo gave me Panado.',
    tone: 'good',
    deltas: { health: 6, stress: -3, happiness: 2 },
  },
  {
    title: 'School Nurse',
    emoji: '😴',
    text: 'Sister Khumalo said you just need sleep.',
    log: 'I visited the nurse. Sister Khumalo said I just need sleep.',
    tone: 'normal',
    deltas: { health: 3, stress: -6, grades: -1 },
  },
  {
    title: 'School Nurse',
    emoji: '💧',
    text: 'Sister Khumalo handed you Rehydrate and told you to drink more water.',
    log: 'I visited the nurse and got Rehydrate from Sister Khumalo.',
    tone: 'good',
    deltas: { health: 8, happiness: 3 },
  },
  {
    title: 'School Nurse',
    emoji: '🛏️',
    text: 'Sister Khumalo let you rest in sick bay for an hour.',
    log: 'Sister Khumalo let me rest in sick bay for an hour.',
    tone: 'good',
    deltas: { health: 5, stress: -7, happiness: 3, grades: -2 },
  },
  {
    title: 'School Nurse',
    emoji: '🩺',
    text: 'Sister Khumalo checked your vitals and gave you vitamins.',
    log: 'Sister Khumalo checked my vitals and gave me vitamins.',
    tone: 'good',
    deltas: { health: 7, happiness: 4, smarts: 1 },
  },
];

const SA_ACTIVITIES_ADD: ActivityItem[] = [
  { name: 'Badminton Team', emoji: '🏸', statType: 'athletic' },
  { name: 'Basketball Team', emoji: '🏀', statType: 'athletic' },
  { name: 'Cooking Club', emoji: '🍳', statType: 'chill' },
  { name: 'Cross Country Team', emoji: '🏃', statType: 'athletic' },
  { name: 'Dance Club (Amapiano / Pantsula)', emoji: '💃', statType: 'looks' },
  { name: 'Drama Club', emoji: '🎭', statType: 'looks' },
  { name: 'Golf Team', emoji: '⛳', statType: 'athletic' },
  { name: 'Knitting Club', emoji: '🧶', statType: 'chill' },
  { name: 'Debate Club', emoji: '🎤', statType: 'smart' },
  { name: 'Politics Club (SRC)', emoji: '🏛️', statType: 'smart' },
  { name: 'Rugby Team', emoji: '🏉', statType: 'athletic' },
  { name: 'Skateboarding Club', emoji: '🛹', statType: 'athletic' },
  { name: 'Soccer Team', emoji: '⚽', statType: 'athletic' },
  { name: 'Speech & Debate', emoji: '🗣️', statType: 'smart' },
  { name: 'Swim Team', emoji: '🏊', statType: 'athletic' },
  { name: 'Tennis Team', emoji: '🎾', statType: 'athletic' },
  { name: 'Track Team', emoji: '👟', statType: 'athletic' },
  { name: 'Netball Team', emoji: '🏐', statType: 'athletic' },
  { name: 'Cricket Team', emoji: '🏏', statType: 'athletic' },
  { name: 'Volleyball Team', emoji: '🏐', statType: 'athletic' },
  { name: 'Weightlifting Club', emoji: '🏋️', statType: 'athletic' },
  { name: 'Woodwork Club', emoji: '🪚', statType: 'chill' },
  { name: 'Wrestling Team', emoji: '🤼', statType: 'athletic' },
  { name: 'Yearbook Club', emoji: '📸', statType: 'chill' },
  { name: 'Choir', emoji: '🎶', statType: 'looks' },
  { name: 'Chess Club', emoji: '♟️', statType: 'smart' },
  { name: 'Coding Club', emoji: '💻', statType: 'smart' },
  { name: 'Animal Rights Club', emoji: '🐾', statType: 'chill' },
  { name: 'Book Club', emoji: '📚', statType: 'smart' },
  { name: 'Diving Team', emoji: '🤿', statType: 'athletic' },
  { name: 'Field Hockey Team', emoji: '🏑', statType: 'athletic' },
];

const SA_CLIQUES_ADD: CliqueItem[] = [
  { name: 'Artsy Kids', emoji: '🎨', popDelta: 2, desc: 'Creative painters & illustrators' },
  { name: 'Band Geeks', emoji: '🎺', popDelta: -2, desc: 'Marching band & music practice' },
  { name: 'Brainy Kids', emoji: '🧠', popDelta: -3, desc: 'Top marks & past-paper grinders' },
  { name: 'Drama Kids', emoji: '🎭', popDelta: 4, desc: 'Loud, expressive stage stars' },
  { name: 'Gamers', emoji: '🎮', popDelta: -1, desc: 'FIFA, COD & late-night lobbies' },
  { name: 'Goths', emoji: '🖤', popDelta: -2, desc: 'All-black drip & dark playlists' },
  { name: 'Hipsters', emoji: '☕', popDelta: 3, desc: 'Thrifting, coffee & indie vibes' },
  { name: 'Jocks', emoji: '🏉', popDelta: 9, desc: 'First-team captains & varsity pride' },
  { name: 'Loners', emoji: '🎧', popDelta: -5, desc: 'Peaceful corner seats & headphones' },
  { name: 'Nerds', emoji: '🤓', popDelta: -4, desc: 'Science fair legends & chess pros' },
  { name: 'Normals', emoji: '🙂', popDelta: 1, desc: 'Everyday chill crew' },
  { name: 'Popular Kids', emoji: '✨', popDelta: 12, desc: 'The front-gate trendsetters' },
  { name: 'Skaters', emoji: '🛹', popDelta: 4, desc: 'Kickflips behind the tuckshop' },
  { name: 'Social Floaters', emoji: '🦋', popDelta: 5, desc: 'Friendly with every single group' },
  { name: 'Talented Kids', emoji: '🌟', popDelta: 8, desc: 'Singers, dancers & prodigies' },
  { name: 'Troublemakers', emoji: '😈', popDelta: -6, desc: 'Detention regulars & wall jumpers' },
  { name: 'Weebs', emoji: '🍜', popDelta: -3, desc: 'Anime marathons & manga trades' },
  { name: 'Amapiano Kids', emoji: '🔊', popDelta: 10, desc: 'Break-time log drums & groove' },
  { name: 'Kasi Kids', emoji: '🔥', popDelta: 7, desc: 'Pure ekasi energy & street smarts' },
  { name: 'Church Youth', emoji: '⛪', popDelta: 3, desc: 'Sunday choir, outreach & good vibes' },
  { name: 'Soccer Boys/Girls', emoji: '⚽', popDelta: 8, desc: 'After-school diskis & bragging rights' },
  { name: 'Taxi Rank Crew', emoji: '🚐', popDelta: 4, desc: 'Teen-only risky rank hangouts' },
];

const clamp0100 = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

const relBarColor = (val: number) =>
  val >= 60 ? '#22c55e' : val >= 30 ? '#f59e0b' : '#ef4444';

export const SchoolMenuADDModal: React.FC<SchoolMenuADDModalProps> = ({
  sim,
  title = 'SCHOOL',
  isUniversityMode,
  onUpdateSim,
  onReturnToLifeLog,
  onOpenSrcCouncil,
  onClose,
}) => {
  const isUni = Boolean(
    isUniversityMode ||
      title === 'UNIVERSITY' ||
      (sim.isStudying && sim.enrolledSchoolId === 'university')
  );
  const headerTitle = isUni ? 'SCHOOL' : title;
  const activeActivities = isUni ? SA_UNI_ACTIVITIES_ADD : SA_ACTIVITIES_ADD;
  const activeFaculty = isUni ? SA_UNI_FACULTY_ADD : SA_TEACHERS_ADD;
  const uniGrades = clamp0100(sim.enrolledGrades ?? 50);
  const myClique = (sim.myClique ?? '').trim();

  const [subView, setSubView] = useState<SchoolSubView>('MENU');
  const [resultPopup, setResultPopup] = useState<{
    title: string;
    emoji: string;
    text: string;
    statsNote?: string;
    nextState: SimState;
    notice: string;
    stayOpen?: boolean;
  } | null>(null);
  const [skipUniConfirmOpen, setSkipUniConfirmOpen] = useState(false);
  const [leaveCliqueConfirmOpen, setLeaveCliqueConfirmOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<{
    kind: 'classmate' | 'teacher';
    person: PersonEntry;
  } | null>(null);

  const [classmateRels, setClassmateRels] = useState<Record<string, number>>(() =>
    Object.fromEntries(SA_CLASSMATES_ADD.map((c) => [c.name, c.initialRel]))
  );
  const [teacherRels, setTeacherRels] = useState<Record<string, number>>(() =>
    Object.fromEntries([...SA_TEACHERS_ADD, ...SA_UNI_FACULTY_ADD].map((t) => [t.name, t.initialRel]))
  );

  const [partySize, setPartySize] = useState<'Small' | 'Medium' | 'Large' | 'Rager'>('Small');
  const [partyRowdy, setPartyRowdy] = useState<'Chill' | 'Lively' | 'Wild' | 'Braai Vibes'>('Chill');

  // Show popup ONCE, then commit to Life Log + close School Menu + return to main Life Log on [OK]
  const showOutcome = (
    mutate: (next: SimState) => {
      title: string;
      emoji: string;
      text: string;
      log: string;
      statsNote?: string;
      tone?: 'good' | 'bad' | 'normal' | 'milestone';
      stayOpen?: boolean;
    }
  ) => {
    const next: SimState = structuredClone(sim);
    const out = mutate(next);
    const agePrefix = formatAgeLabel(next.age, next.months);
    next.logs.push({
      id: `log_sch_add_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
      age: next.age,
      months: next.months,
      text: `${agePrefix}: ${out.log}`,
      tone: out.tone ?? 'normal',
    });
    const notice = out.statsNote ? `${out.emoji} ${out.text} (${out.statsNote})` : `${out.emoji} ${out.text}`;
    setResultPopup({
      title: out.title,
      emoji: out.emoji,
      text: out.text,
      statsNote: out.statsNote,
      nextState: next,
      notice,
      stayOpen: out.stayOpen,
    });
  };

  const confirmResultPopup = () => {
    if (!resultPopup) return;
    const { nextState, notice, stayOpen } = resultPopup;
    setResultPopup(null);
    onUpdateSim(nextState, notice);
    if (!stayOpen) {
      setSubView('MENU');
      if (onReturnToLifeLog) onReturnToLifeLog();
      else onClose();
    }
  };

  const runRandomOutcome = (outcome: RandomOutcome, extraMutate?: (next: SimState) => void) => {
    showOutcome((next) => {
      applyStatDeltas(next, outcome.deltas, isUni);
      if (extraMutate) extraMutate(next);
      return {
        title: outcome.title,
        emoji: outcome.emoji,
        text: outcome.text,
        log: outcome.log,
        statsNote: formatDeltas(outcome.deltas),
        tone: outcome.tone ?? 'normal',
      };
    });
  };

  const handleJoinActivity = (act: ActivityItem) => {
    const score =
      act.statType === 'athletic'
        ? (sim.stats.health + sim.stats.looks) / 2
        : act.statType === 'smart'
        ? sim.stats.smarts
        : act.statType === 'looks'
        ? sim.stats.looks
        : 65;
    const madeIt = score >= 45 || Math.random() < 0.6;
    if (madeIt) {
      const successPool: RandomOutcome[] = [
        {
          title: 'You made the team!',
          emoji: act.emoji,
          text: `You made the ${act.name}! First team!`,
          log: `I tried out for the ${act.name} and made the first team!`,
          tone: 'good',
          deltas: {
            happiness: 8,
            popularity: 7,
            health: act.statType === 'athletic' ? 5 : 1,
            smarts: act.statType === 'smart' ? 5 : 0,
            stress: 2,
          },
        },
        {
          title: 'You made the team!',
          emoji: act.emoji,
          text: `The coach was impressed! Welcome to the ${act.name}.`,
          log: `I impressed at tryouts and joined the ${act.name}!`,
          tone: 'good',
          deltas: {
            happiness: 6,
            popularity: 5,
            health: act.statType === 'athletic' ? 4 : 0,
            smarts: act.statType === 'smart' ? 4 : 0,
          },
        },
        {
          title: 'You made the team!',
          emoji: act.emoji,
          text: `You crushed tryouts and earned a spot in ${act.name}!`,
          log: `I crushed tryouts and earned a spot in the ${act.name}!`,
          tone: 'good',
          deltas: {
            happiness: 9,
            popularity: 8,
            grades: act.statType === 'smart' ? 3 : -1,
            stress: 3,
          },
        },
        {
          title: 'You made the team!',
          emoji: act.emoji,
          text: `Everyone cheered as you joined ${act.name}!`,
          log: `Everyone cheered when I got accepted into ${act.name}!`,
          tone: 'good',
          deltas: { happiness: 7, popularity: 6, stress: -2 },
        },
      ];
      runRandomOutcome(pickRandom(successPool));
    } else {
      const failPool: RandomOutcome[] = [
        {
          title: "You didn't make it.",
          emoji: act.emoji,
          text: 'You tripped at tryouts. Coach said come back next year.',
          log: `I tripped at tryouts for ${act.name}. Coach said come back next year.`,
          tone: 'bad',
          deltas: { happiness: -5, popularity: -3, health: -2 },
        },
        {
          title: "You didn't make it.",
          emoji: act.emoji,
          text: `Tough competition! You didn't make ${act.name} this time.`,
          log: `I didn't make the cut for ${act.name} this time.`,
          tone: 'bad',
          deltas: { happiness: -4, stress: 4 },
        },
        {
          title: "You didn't make it.",
          emoji: act.emoji,
          text: `You arrived late and missed the final cut for ${act.name}.`,
          log: `I arrived late to ${act.name} tryouts and missed the cut.`,
          tone: 'bad',
          deltas: { happiness: -6, popularity: -2, stress: 3 },
        },
        {
          title: "You didn't make it.",
          emoji: act.emoji,
          text: `The captain said you need more practice before joining ${act.name}.`,
          log: `I tried out for ${act.name}, but was told to practice more.`,
          tone: 'bad',
          deltas: { happiness: -3, smarts: 1 },
        },
      ];
      runRandomOutcome(pickRandom(failPool));
    }
  };

  const handleJoinClique = (c: CliqueItem) => {
    const hapDelta = c.popDelta >= 0 ? pickRandom([4, 6, 7]) : pickRandom([1, 2, 3]);
    const lines = [
      `You officially joined ${c.name}! They welcomed you with open arms.`,
      `You're now part of ${c.name}! Everyone knows who you sit with now.`,
      `Welcome to ${c.name}! Your campus social life just shifted.`,
      `${c.name} invited you into their circle!`,
    ];
    const line = pickRandom(lines);
    runRandomOutcome(
      {
        title: `Joined ${c.name}`,
        emoji: c.emoji,
        text: line,
        log: `I joined the ${c.name} clique.`,
        tone: c.popDelta >= 0 ? 'good' : 'normal',
        deltas: { popularity: c.popDelta, happiness: hapDelta },
      },
      (next) => {
        next.myClique = c.name;
      }
    );
  };

  const getRivalClique = (clique: string) =>
    clique === 'Jocks' ? 'Popular Kids' : clique === 'Popular Kids' ? 'Troublemakers' : 'Jocks';

  const handleCliqueHangOut = () => {
    const rival = getRivalClique(myClique);
    const pool: RandomOutcome[] = [
      {
        title: `${myClique}`,
        emoji: '🎭',
        text: `You and ${myClique} rehearsed a play. Popularity +3`,
        log: `I hung out with ${myClique} and we rehearsed a play.`,
        tone: 'good',
        deltas: { popularity: 3, happiness: 4, stress: -2 },
      },
      {
        title: `${myClique}`,
        emoji: '🥩',
        text: `You and ${myClique} went to a braai. Happiness +5`,
        log: `I went to a braai with ${myClique}.`,
        tone: 'good',
        deltas: { happiness: 5, health: 2, money: -80, stress: -4 },
      },
      {
        title: 'Clique Beef',
        emoji: '😤',
        text: `${myClique} had beef with ${rival}. Popularity -2`,
        log: `My clique (${myClique}) had beef with ${rival}.`,
        tone: 'bad',
        deltas: { popularity: -2, stress: 5, happiness: -3 },
      },
      {
        title: `${myClique}`,
        emoji: '🍟',
        text: `You and ${myClique} chilled at the tuckshop sharing chips and jokes.`,
        log: `I chilled at the tuckshop with ${myClique}.`,
        tone: 'good',
        deltas: { happiness: 6, stress: -4, money: -35, popularity: 2 },
      },
      {
        title: `${myClique}`,
        emoji: '😂',
        text: `You pulled a hilarious prank with ${myClique}!`,
        log: `I pulled a prank with ${myClique}!`,
        tone: 'good',
        deltas: { popularity: 4, happiness: 6, grades: -3 },
      },
    ];
    runRandomOutcome(pickRandom(pool));
  };

  const handleCliqueDrama = () => {
    const rival = getRivalClique(myClique);
    const pool: RandomOutcome[] = [
      {
        title: 'Spilled Tea',
        emoji: '☕',
        text: `You started gossip about the ${rival}. Popularity +4, Smarts -2`,
        log: `I started gossip about the ${rival} with ${myClique}.`,
        tone: 'normal',
        deltas: { popularity: 4, smarts: -2, stress: 3 },
      },
      {
        title: 'Backfired!',
        emoji: '😬',
        text: 'Your gossip backfired. Popularity -5',
        log: `My ${myClique} gossip backfired badly.`,
        tone: 'bad',
        deltas: { popularity: -5, happiness: -5, stress: 7 },
      },
      {
        title: 'Viral Drama',
        emoji: '📱',
        text: `You exposed the ${rival} in the group chat and went viral!`,
        log: `I started group-chat drama against the ${rival} and it went viral.`,
        tone: 'good',
        deltas: { popularity: 6, smarts: -1, happiness: 4, stress: 5 },
      },
      {
        title: 'Peacemaker',
        emoji: '🕊️',
        text: `Drama broke out inside ${myClique} and you calmed everyone down.`,
        log: `I calmed down drama inside ${myClique}.`,
        tone: 'good',
        deltas: { popularity: 3, smarts: 2, stress: 2 },
      },
      {
        title: 'Snitched!',
        emoji: '🚨',
        text: `Someone told the ${rival} you started the rumour!`,
        log: `Someone snitched on me for starting clique drama with ${rival}.`,
        tone: 'bad',
        deltas: { popularity: -4, grades: -2, stress: 8, happiness: -4 },
      },
    ];
    runRandomOutcome(pickRandom(pool));
  };

  const handleCliqueParty = () => {
    const pool: RandomOutcome[] = [
      {
        title: 'Clique Party',
        emoji: '🎉',
        text: `You threw a house party with ${myClique}. Happiness +8`,
        log: `I threw a house party with ${myClique}!`,
        tone: 'good',
        deltas: { happiness: 8, popularity: 5, money: -150, stress: -4 },
      },
      {
        title: 'Amapiano Vibes',
        emoji: '🔊',
        text: `The ${myClique} party turned into a legendary Amapiano dance battle!`,
        log: `My ${myClique} party turned into a legendary Amapiano dance battle!`,
        tone: 'good',
        deltas: { happiness: 10, popularity: 8, stress: -6, money: -220 },
      },
      {
        title: 'Party Shut Down',
        emoji: '🚨',
        text: `Neighbours complained and shut down your ${myClique} party!`,
        log: `My ${myClique} party got shut down by angry neighbours.`,
        tone: 'bad',
        deltas: { popularity: 3, happiness: -3, stress: 7, money: -120 },
      },
      {
        title: 'Chill Braai Night',
        emoji: '🔥',
        text: `Your ${myClique} braai party was chill and unforgettable.`,
        log: `I hosted a chill braai party with ${myClique}.`,
        tone: 'good',
        deltas: { happiness: 7, health: 2, popularity: 4, money: -100 },
      },
    ];
    runRandomOutcome(pickRandom(pool));
  };

  const handlePersonAction = (
    kind: 'classmate' | 'teacher',
    person: PersonEntry,
    action: 'Compliment' | 'Insult' | 'Befriend' | 'Flirt' | 'Ask Out' | 'Ask for help'
  ) => {
    let outcome: RandomOutcome;
    let relDelta = 0;

    if (action === 'Compliment') {
      const pool: RandomOutcome[] = [
        {
          title: 'Compliment',
          emoji: '😊',
          text: `You complimented ${person.name} and they beamed!`,
          log: `I complimented ${person.name} and made their day.`,
          tone: 'good',
          deltas: { happiness: 4, popularity: 2 },
        },
        {
          title: 'Compliment',
          emoji: '✨',
          text: `${person.name} loved your compliment and hyped you back.`,
          log: `I complimented ${person.name} and we laughed together.`,
          tone: 'good',
          deltas: { happiness: 6, popularity: 3, stress: -2 },
        },
        {
          title: 'Compliment',
          emoji: '🙌',
          text: `${person.name} appreciated the good vibes!`,
          log: `I complimented ${person.name}.`,
          tone: 'good',
          deltas: { happiness: 3, popularity: 1, grades: kind === 'teacher' ? 2 : 0 },
        },
        {
          title: 'Awkward...',
          emoji: '😅',
          text: `${person.name} smiled politely but seemed in a rush.`,
          log: `I complimented ${person.name}, though it felt slightly awkward.`,
          tone: 'normal',
          deltas: { happiness: 1, stress: 1 },
        },
      ];
      outcome = pickRandom(pool);
      relDelta = pickRandom([8, 10, 12]);
    } else if (action === 'Insult') {
      const pool: RandomOutcome[] = [
        {
          title: 'Ouch!',
          emoji: '😡',
          text: `You insulted ${person.name} and they were furious!`,
          log: `I insulted ${person.name} and things got heated.`,
          tone: 'bad',
          deltas: { happiness: -4, stress: 6, popularity: -2, grades: kind === 'teacher' ? -5 : 0 },
        },
        {
          title: 'Roasted Back',
          emoji: '🔥',
          text: `${person.name} clapped back way harder in front of everyone!`,
          log: `I insulted ${person.name} and got roasted back.`,
          tone: 'bad',
          deltas: { happiness: -6, popularity: -5, stress: 5 },
        },
        {
          title: 'Drama Alert',
          emoji: '💀',
          text: `Everyone gasped when you roasted ${person.name}!`,
          log: `I roasted ${person.name} in front of everyone.`,
          tone: 'bad',
          deltas: { popularity: 3, happiness: -2, stress: 7, grades: kind === 'teacher' ? -4 : 0 },
        },
        {
          title: 'Cold Stare',
          emoji: '🥶',
          text: `${person.name} just glared at you in silence.`,
          log: `I insulted ${person.name} and got the cold stare.`,
          tone: 'bad',
          deltas: { happiness: -3, stress: 4 },
        },
      ];
      outcome = pickRandom(pool);
      relDelta = pickRandom([-14, -18, -22]);
    } else if (action === 'Befriend') {
      const pool: RandomOutcome[] = [
        {
          title: 'New Bestie',
          emoji: '🤝',
          text: `You and ${person.name} clicked immediately and swapped numbers!`,
          log: `I befriended ${person.name} and we swapped numbers.`,
          tone: 'good',
          deltas: { happiness: 6, popularity: 3, stress: -3 },
        },
        {
          title: 'Good Vibes',
          emoji: '☕',
          text: `You grabbed snacks with ${person.name} between classes.`,
          log: `I bonded with ${person.name} over snacks between classes.`,
          tone: 'good',
          deltas: { happiness: 5, money: -35, popularity: 2 },
        },
        {
          title: 'Bonded!',
          emoji: '😂',
          text: `You and ${person.name} traded memes for half an hour.`,
          log: `I laughed with ${person.name} trading memes.`,
          tone: 'good',
          deltas: { happiness: 4, stress: -4 },
        },
        {
          title: 'Study Pal',
          emoji: '📖',
          text: `${person.name} agreed to share notes with you!`,
          log: `I befriended ${person.name} and they shared notes.`,
          tone: 'good',
          deltas: { happiness: 3, smarts: 2, grades: 3 },
        },
      ];
      outcome = pickRandom(pool);
      relDelta = pickRandom([10, 14, 16]);
    } else if (action === 'Flirt') {
      const success = sim.stats.looks >= 45 || Math.random() < 0.55;
      outcome = success
        ? pickRandom([
            {
              title: 'Smooth!',
              emoji: '😉',
              text: `${person.name} blushed and smiled back at you!`,
              log: `I flirted with ${person.name} and they blushed!`,
              tone: 'good',
              deltas: { happiness: 7, popularity: 3, stress: -3 },
            },
            {
              title: 'Chemistry!',
              emoji: '💘',
              text: `${person.name} giggled and teased you right back.`,
              log: `I flirted with ${person.name} and we had great chemistry.`,
              tone: 'good',
              deltas: { happiness: 6, popularity: 2 },
            },
            {
              title: 'Rizz!',
              emoji: '🔥',
              text: `Your pickup line actually worked on ${person.name}!`,
              log: `My pickup line worked on ${person.name}!`,
              tone: 'good',
              deltas: { happiness: 8, popularity: 4 },
            },
            {
              title: 'Caught Feelings',
              emoji: '😍',
              text: `${person.name} winked at you across the room.`,
              log: `I flirted with ${person.name} and they winked back.`,
              tone: 'good',
              deltas: { happiness: 5, stress: -2 },
            },
          ])
        : pickRandom([
            {
              title: 'Shut Down',
              emoji: '😬',
              text: `${person.name} awkwardly looked away and left.`,
              log: `I flirted with ${person.name} and got shut down.`,
              tone: 'bad',
              deltas: { happiness: -5, popularity: -2, stress: 3 },
            },
            {
              title: 'Friendzoned',
              emoji: '🫠',
              text: `${person.name} said "aww, you're like my sibling!"`,
              log: `${person.name} friendzoned me after I flirted.`,
              tone: 'bad',
              deltas: { happiness: -6, popularity: -3 },
            },
            {
              title: 'Cringe!',
              emoji: '🙈',
              text: `Your pickup line flopped badly with ${person.name}.`,
              log: `My pickup line flopped with ${person.name}.`,
              tone: 'bad',
              deltas: { happiness: -4, stress: 4 },
            },
            {
              title: 'Ignored',
              emoji: '📵',
              text: `${person.name} pretended to get a phone call.`,
              log: `${person.name} dodged my flirting by pretending to answer a call.`,
              tone: 'bad',
              deltas: { happiness: -3, popularity: -1 },
            },
          ]);
      relDelta = success ? pickRandom([12, 15, 18]) : pickRandom([-8, -10, -14]);
    } else if (action === 'Ask Out') {
      const currentRel = classmateRels[person.name] ?? person.initialRel;
      const success = currentRel >= 60 || (sim.stats.looks >= 60 && Math.random() < 0.65);
      outcome = success
        ? pickRandom([
            {
              title: 'It’s a Date!',
              emoji: '❤️',
              text: `${person.name} said YES! You're going for milkshakes after class.`,
              log: `I asked out ${person.name} and they said YES!`,
              tone: 'milestone',
              deltas: { happiness: 12, popularity: 5, money: -90, stress: -5 },
            },
            {
              title: 'Sheesh!',
              emoji: '💕',
              text: `${person.name} hugged you and said they'd love to go out!`,
              log: `I asked out ${person.name} and they excitedly said yes!`,
              tone: 'milestone',
              deltas: { happiness: 10, popularity: 6, stress: -4 },
            },
            {
              title: 'Said YES!',
              emoji: '🥰',
              text: `${person.name} agreed to a movie date this weekend!`,
              log: `${person.name} agreed to a weekend movie date with me!`,
              tone: 'milestone',
              deltas: { happiness: 11, money: -120, popularity: 4 },
            },
            {
              title: 'Jackpot!',
              emoji: '🎉',
              text: `Everyone cheered when ${person.name} said yes!`,
              log: `Everyone cheered when ${person.name} said yes to going out with me!`,
              tone: 'milestone',
              deltas: { happiness: 13, popularity: 8 },
            },
          ])
        : pickRandom([
            {
              title: 'Rejected',
              emoji: '💔',
              text: `${person.name} said they just want to focus on studies right now.`,
              log: `I asked out ${person.name} and got turned down.`,
              tone: 'bad',
              deltas: { happiness: -7, stress: 4 },
            },
            {
              title: 'Ouch...',
              emoji: '😔',
              text: `${person.name} politely said no thanks.`,
              log: `${person.name} politely rejected my date offer.`,
              tone: 'bad',
              deltas: { happiness: -5, popularity: -2 },
            },
            {
              title: 'Bad Timing',
              emoji: '😢',
              text: `${person.name} said they're already seeing someone.`,
              log: `${person.name} turned me down — they're already seeing someone.`,
              tone: 'bad',
              deltas: { happiness: -6, stress: 3 },
            },
            {
              title: 'Brutal',
              emoji: '🥶',
              text: `${person.name} laughed and walked off.`,
              log: `${person.name} laughed off my attempt to ask them out.`,
              tone: 'bad',
              deltas: { happiness: -8, popularity: -4, stress: 6 },
            },
          ]);
      relDelta = success ? pickRandom([18, 22, 25]) : pickRandom([-12, -15, -18]);
    } else {
      // Ask for help (Faculty)
      const pool: RandomOutcome[] = [
        {
          title: 'Extra Tutoring',
          emoji: '📖',
          text: `${person.name} walked you through tough exam questions!`,
          log: `I asked ${person.name} for help and nailed the exam questions.`,
          tone: 'good',
          deltas: { grades: 7, smarts: 4, stress: -3 },
        },
        {
          title: 'Helpful Advice',
          emoji: '💡',
          text: `${person.name} gave you insider tips for the next test.`,
          log: `${person.name} gave me helpful tips for the upcoming test.`,
          tone: 'good',
          deltas: { grades: 6, smarts: 3, happiness: 3 },
        },
        {
          title: 'Busy Day',
          emoji: '⏳',
          text: `${person.name} handed you a handout and rushed to a meeting.`,
          log: `${person.name} gave me a handout to study on my own.`,
          tone: 'normal',
          deltas: { grades: 3, smarts: 2, stress: 2 },
        },
        {
          title: 'Bonus Feedback',
          emoji: '🌟',
          text: `${person.name} praised your effort and reviewed your assignment!`,
          log: `${person.name} praised my effort and reviewed my assignment.`,
          tone: 'good',
          deltas: { grades: 8, smarts: 5, happiness: 5, stress: -4 },
        },
      ];
      outcome = pickRandom(pool);
      relDelta = pickRandom([6, 8, 11]);
    }

    if (kind === 'classmate') {
      setClassmateRels((prev) => ({
        ...prev,
        [person.name]: clamp0100((prev[person.name] ?? person.initialRel) + relDelta),
      }));
    } else {
      setTeacherRels((prev) => ({
        ...prev,
        [person.name]: clamp0100((prev[person.name] ?? person.initialRel) + relDelta),
      }));
    }

    setSelectedPerson(null);
    runRandomOutcome(outcome);
  };

  const handleChangeSchool = (option: 'Public' | 'Model C' | 'Private') => {
    const cost = option === 'Private' ? 45000 : option === 'Model C' ? 12000 : 0;
    const schoolName =
      option === 'Private'
        ? pickRandom(['St Stithians College', 'Curro Academy', 'Grey College'])
        : option === 'Model C'
        ? 'Pretoria Model C High'
        : 'Township Public School';

    if (option === 'Private' && sim.money < cost) {
      runRandomOutcome({
        title: 'Transfer Denied',
        emoji: '💸',
        text: `Need R45,000 for Private School (${schoolName}).`,
        log: `I asked to transfer to ${schoolName}, but we couldn't afford R45,000 fees.`,
        tone: 'bad',
        deltas: { happiness: -3 },
      });
      return;
    }

    runRandomOutcome(
      {
        title: 'Transferred!',
        emoji: '🏫',
        text: `Transferred to ${schoolName} (${option} School)${
          cost > 0 ? ` for R${cost.toLocaleString('en-ZA')}` : ''
        }.`,
        log: `I transferred to ${schoolName} (${option} School)${
          cost > 0 ? ` for R${cost.toLocaleString('en-ZA')}` : ''
        }.`,
        tone: 'milestone',
        deltas:
          option === 'Private'
            ? { money: -cost, smarts: 5, popularity: 6 }
            : cost > 0
            ? { money: -cost, smarts: 2 }
            : { happiness: 2 },
      },
      (next) => {
        next.highSchool = schoolName;
        next.schoolType = option === 'Private' ? 'Private' : 'Public';
      }
    );
  };

  const handlePlanParty = () => {
    const popGain =
      partySize === 'Rager' ? 18 : partySize === 'Large' ? 12 : partySize === 'Medium' ? 7 : 4;
    const risk =
      partyRowdy === 'Wild'
        ? 0.5
        : partyRowdy === 'Lively'
        ? 0.25
        : partyRowdy === 'Braai Vibes'
        ? 0.1
        : 0.05;
    const caught = Math.random() < risk;

    if (caught) {
      const bustedPool: RandomOutcome[] = [
        {
          title: 'Busted!',
          emoji: '🚨',
          text: `The cops shut down your ${partySize} (${partyRowdy}) house party!`,
          log: `I threw a ${partySize} house party (${partyRowdy}) and cops shut it down!`,
          tone: 'bad',
          deltas: { popularity: Math.round(popGain / 2), happiness: -5, stress: 8, money: -250 },
        },
        {
          title: 'Neighbours Furious',
          emoji: '😡',
          text: `Angry neighbours killed the speakers at your ${partySize} party.`,
          log: `Neighbours shut down my ${partySize} (${partyRowdy}) party early.`,
          tone: 'bad',
          deltas: { popularity: Math.round(popGain / 3), happiness: -4, stress: 6 },
        },
        {
          title: 'Chaos!',
          emoji: '💥',
          text: `Someone broke a window at your ${partyRowdy} party!`,
          log: `My ${partySize} house party got out of hand and broke a window.`,
          tone: 'bad',
          deltas: { happiness: -6, money: -400, stress: 9, popularity: Math.round(popGain / 2) },
        },
        {
          title: 'Parents Home Early!',
          emoji: '😱',
          text: `Your parents walked in mid-party! Everyone ran for the fence.`,
          log: `My parents came home early during my ${partySize} house party!`,
          tone: 'bad',
          deltas: { happiness: -7, stress: 10, popularity: 3 },
        },
      ];
      runRandomOutcome(pickRandom(bustedPool));
    } else {
      const winPool: RandomOutcome[] = [
        {
          title: 'Legendary Night!',
          emoji: '🎉',
          text: `Your ${partySize} party (${partyRowdy}) was the talk of the week!`,
          log: `I threw a legendary ${partySize} house party (${partyRowdy})!`,
          tone: 'good',
          deltas: { happiness: 10, popularity: popGain, stress: -5, money: -120 },
        },
        {
          title: 'Amapiano Takeover',
          emoji: '🔊',
          text: `Your ${partySize} ${partyRowdy} party had everyone dancing till sunrise.`,
          log: `Everyone danced till sunrise at my ${partySize} house party!`,
          tone: 'good',
          deltas: { happiness: 12, popularity: popGain + 2, health: -2, money: -180 },
        },
        {
          title: 'Smooth Braai',
          emoji: '🔥',
          text: `Good food, loud laughs, zero drama at your ${partySize} party.`,
          log: `I hosted a chill ${partySize} braai party with zero drama.`,
          tone: 'good',
          deltas: { happiness: 9, popularity: popGain, health: 2, money: -100 },
        },
        {
          title: 'VIP Energy',
          emoji: '✨',
          text: `Even the coolest seniors showed up to your ${partySize} party!`,
          log: `The coolest people showed up to my ${partySize} (${partyRowdy}) party!`,
          tone: 'good',
          deltas: { happiness: 8, popularity: popGain + 3, stress: -4 },
        },
      ];
      runRandomOutcome(pickRandom(winPool));
    }
  };

  const handleSkipChoice = (place: 'Go to Mall' | 'Play Soccer' | 'Stay Home' | 'Go to KFC') => {
    const map: Record<typeof place, RandomOutcome[]> = {
      'Go to Mall': [
        {
          title: 'Mall Mission',
          emoji: '🛍️',
          text: 'You skipped and went to Mall of Africa.',
          log: 'I skipped school and went to Mall of Africa.',
          tone: 'normal',
          deltas: { grades: -8, smarts: -2, happiness: 8, money: -150, stress: -5 },
        },
        {
          title: 'Caught at the Mall!',
          emoji: '😳',
          text: 'A teacher spotted you in the food court! Grades -15',
          log: 'I skipped school to go to the mall and a teacher spotted me!',
          tone: 'bad',
          deltas: { grades: -15, smarts: -3, happiness: -5, stress: 8 },
        },
      ],
      'Play Soccer': [
        {
          title: 'Bueller? Bueller?',
          emoji: '⚽',
          text: 'You skipped school and went to play soccer at the mall instead.',
          log: 'I skipped school and went to play soccer at the mall instead.',
          tone: 'normal',
          deltas: { grades: -9, happiness: 8, health: 4, stress: -5 },
        },
        {
          title: 'Top Bins!',
          emoji: '🥅',
          text: 'You scored a hat-trick while skipping maths.',
          log: 'I skipped maths and scored a hat-trick playing soccer.',
          tone: 'normal',
          deltas: { grades: -7, happiness: 9, popularity: 3, health: 3 },
        },
      ],
      'Stay Home': [
        {
          title: 'Netflix Day',
          emoji: '📺',
          text: 'You skipped and binge-watched Netflix in bed.',
          log: 'I skipped school and binge-watched Netflix in bed.',
          tone: 'normal',
          deltas: { grades: -6, happiness: 6, stress: -8, health: 1 },
        },
        {
          title: 'Caught Sleeping',
          emoji: '😴',
          text: 'You fell asleep and missed attendance check! Mr. Mokoena called home.',
          log: 'I skipped school to sleep and Mr. Mokoena called home.',
          tone: 'bad',
          deltas: { grades: -12, smarts: -2, happiness: -4, stress: 7 },
        },
      ],
      'Go to KFC': [
        {
          title: 'Streetwise Run',
          emoji: '🍗',
          text: 'You skipped class and demolished a Streetwise Two with friends.',
          log: 'I skipped class and grabbed KFC Streetwise Two with friends.',
          tone: 'normal',
          deltas: { grades: -7, happiness: 8, money: -65, health: -2, popularity: 2 },
        },
        {
          title: 'Caught in the Queue!',
          emoji: '😳',
          text: 'You bumped into Mr. Mokoena inside KFC! Grades -15',
          log: 'I skipped school for KFC and bumped straight into Mr. Mokoena!',
          tone: 'bad',
          deltas: { grades: -15, smarts: -3, happiness: -5, stress: 9 },
        },
      ],
    };
    runRandomOutcome(pickRandom(map[place]));
  };

  const menuRows: { label: string; subtitle: string; onClick: () => void }[] = [
    {
      label: 'Change Schools',
      subtitle: 'Ask to go to private school',
      onClick: () => setSubView('CHANGE_SCHOOL'),
    },
    {
      label: 'Activities',
      subtitle: 'Join an extracurricular activity',
      onClick: () => setSubView('ACTIVITIES'),
    },
    {
      label: 'Class',
      subtitle: 'See your classmates',
      onClick: () => setSubView('CLASS'),
    },
    {
      label: 'House Party',
      subtitle: 'Throw a house party',
      onClick: () => setSubView('HOUSE_PARTY'),
    },
    {
      label: 'Cliques',
      subtitle: myClique ? `${myClique} - Your Clique` : 'Join a school clique',
      onClick: () => setSubView('CLIQUES'),
    },
    {
      label: 'Drop Out',
      subtitle: 'Drop out of school',
      onClick: () => setSubView('DROP_OUT'),
    },
    {
      label: 'Faculty',
      subtitle: 'Interact with your teachers',
      onClick: () => setSubView('FACULTY'),
    },
    {
      label: 'School Dance',
      subtitle: 'Attend a school dance',
      onClick: () => setSubView('SCHOOL_DANCE'),
    },
    {
      label: 'Nurse',
      subtitle: 'Visit the school nurse',
      onClick: () => runRandomOutcome(pickRandom(SA_NURSE_OUTCOMES)),
    },
    {
      label: 'Skip School',
      subtitle: 'Skip class and do something else',
      onClick: () => setSubView('SKIP_SCHOOL'),
    },
    {
      label: 'Study Harder',
      subtitle: 'Put in some extra effort',
      onClick: () => runRandomOutcome(pickRandom(SA_STUDY_HARDER_OUTCOMES)),
    },
  ];

  const universityMenuRows: { label: string; subtitle: string; onClick: () => void }[] = [
    {
      label: 'Activities',
      subtitle: 'Join an extracurricular activity',
      onClick: () => setSubView('ACTIVITIES'),
    },
    {
      label: 'Class',
      subtitle: 'Popularity',
      onClick: () => setSubView('CLASS'),
    },
    {
      label: 'Cliques',
      subtitle: myClique ? `${myClique} - Your Clique` : 'Join a school clique',
      onClick: () => setSubView('CLIQUES'),
    },
    {
      label: 'Drop Out',
      subtitle: 'Drop out of university',
      onClick: () => setSubView('DROP_OUT'),
    },
    {
      label: 'Faculty',
      subtitle: 'Interact with your teachers',
      onClick: () => setSubView('FACULTY'),
    },
    ...(onOpenSrcCouncil
      ? [
          {
            label: 'SRC',
            subtitle: sim.srcRole
              ? `SRC ${sim.srcRole} · Council & Duties`
              : 'Student Representative Council — Run for office',
            onClick: onOpenSrcCouncil,
          },
        ]
      : []),
    {
      label: 'Skip School',
      subtitle: 'Skip class and do something else',
      onClick: () => setSkipUniConfirmOpen(true),
    },
    {
      label: 'Study Harder',
      subtitle: 'Put in some extra effort',
      onClick: () => runRandomOutcome(pickRandom(SA_STUDY_HARDER_OUTCOMES)),
    },
  ];

  const activeRows = isUni ? universityMenuRows : menuRows;

  return (
    <div
      id="schoolPopupADD"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
      className="fixed inset-0 z-[10000] bg-white text-[#111827] flex flex-col overflow-hidden"
    >
      {/* BLUE TOP HEADER */}
      <div className="bg-[#1e40ff] text-white px-4 py-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          {subView !== 'MENU' && (
            <button
              type="button"
              onClick={() => {
                setSubView('MENU');
                setSelectedPerson(null);
              }}
              className="bg-white/20 hover:bg-white/30 text-white font-bold text-xs px-2.5 py-1 rounded-md"
            >
              ⬅ Back
            </button>
          )}
          <div className="min-w-0">
            <b className="text-[18px] font-black tracking-wide block leading-tight">{headerTitle}</b>
            {sim.isStudying && sim.enrolledSchool && (
              <span className="text-[11.5px] font-bold text-[#dbeafe] block leading-tight">
                {sim.enrolledSchool} · Year {sim.enrolledYear ?? 1} of {sim.enrolledTotalYears ?? 4}
                {sim.enrolledMajor ? ` · ${sim.enrolledMajor}` : ''}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="bg-transparent border-0 text-white text-[22px] leading-none px-1"
        >
          ✕
        </button>
      </div>

      {/* BODY */}
      <div id="schoolListADD" className="flex-1 min-h-0 overflow-y-auto p-2.5">
        {subView === 'MENU' && (
          <div>
            {isUni && (
              <div className="mb-2 border-b border-[#e5e7eb] pb-2">
                <div className="px-3.5 py-3 bg-[#f8fafc] rounded-lg mb-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl leading-none">🏛️</span>
                      <b className="text-[16px] text-[#111827]">University</b>
                    </div>
                    <span className="text-[12px] font-bold text-[#4b5563] tabular-nums">
                      Grades {uniGrades}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-[10px] w-full bg-[#e5e7eb] overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${uniGrades}%`,
                        backgroundColor:
                          uniGrades >= 65 ? '#4EA336' : uniGrades >= 40 ? '#E59A1E' : '#D93829',
                      }}
                    />
                  </div>
                </div>
                <div className="px-3.5 py-2.5 flex items-center gap-2.5 bg-[#fefce8] border border-[#fde047] rounded-lg">
                  <span className="text-xl leading-none">📜</span>
                  <div className="min-w-0">
                    <b className="text-[14px] text-[#854d0e] block leading-tight">Golden Diploma</b>
                    <span className="text-[12px] text-[#a16207]">
                      {sim.enrolledMajor || 'University Degree'} · Year {sim.enrolledYear ?? 1} of{' '}
                      {sim.enrolledTotalYears ?? 4}
                    </span>
                  </div>
                </div>
              </div>
            )}
            {activeRows.map((row) => (
              <button
                key={row.label}
                type="button"
                onClick={row.onClick}
                className="w-full text-left px-3.5 py-3.5 border-b border-[#eeeeee] hover:bg-[#f8fafc] active:bg-[#eff6ff] transition-colors"
              >
                <b className="text-[#1e40ff] text-[17px] block leading-tight">{row.label}</b>
                <span className="text-[#666666] text-[13px] block mt-0.5">{row.subtitle}</span>
              </button>
            ))}
          </div>
        )}

        {subView === 'ACTIVITIES' && (
          <div>
            <h3 className="font-black text-[15px] text-[#111827] px-2 py-2 uppercase tracking-wide">
              Activities ({activeActivities.length})
            </h3>
            {activeActivities.map((act) => (
              <button
                key={act.name}
                type="button"
                onClick={() => handleJoinActivity(act)}
                className="w-full text-left px-3 py-3 border-b border-[#eeeeee] hover:bg-[#f8fafc] active:bg-[#eff6ff]"
              >
                <b className="text-[#1e40ff] text-[15.5px]">
                  {act.emoji} {act.name}
                </b>
                <span className="block text-[#666666] text-[12.5px] mt-0.5">
                  Try out for / Join the {act.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {subView === 'CLIQUES' && myClique ? (
          <div>
            <h3 className="font-black text-[17px] text-[#111827] px-3 py-2.5 border-b border-[#eeeeee]">
              {myClique} - Your Clique
            </h3>
            <button
              type="button"
              onClick={handleCliqueHangOut}
              className="w-full text-left px-3.5 py-3.5 border-b border-[#eeeeee] hover:bg-[#f8fafc] active:bg-[#eff6ff]"
            >
              <b className="text-[#1e40ff] text-[16.5px] block leading-tight">
                🎉 Hang Out With Clique
              </b>
              <span className="text-[#666666] text-[13px] block mt-0.5">
                Chill with your clique
              </span>
            </button>
            <button
              type="button"
              onClick={handleCliqueDrama}
              className="w-full text-left px-3.5 py-3.5 border-b border-[#eeeeee] hover:bg-[#f8fafc] active:bg-[#eff6ff]"
            >
              <b className="text-[#1e40ff] text-[16.5px] block leading-tight">
                🗣️ Clique Drama
              </b>
              <span className="text-[#666666] text-[13px] block mt-0.5">Start some drama</span>
            </button>
            <button
              type="button"
              onClick={handleCliqueParty}
              className="w-full text-left px-3.5 py-3.5 border-b border-[#eeeeee] hover:bg-[#f8fafc] active:bg-[#eff6ff]"
            >
              <b className="text-[#1e40ff] text-[16.5px] block leading-tight">
                🔊 Clique Party
              </b>
              <span className="text-[#666666] text-[13px] block mt-0.5">
                Throw a clique party
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLeaveCliqueConfirmOpen(true)}
              className="w-full text-left px-3.5 py-3.5 border-b border-[#eeeeee] hover:bg-[#fef2f2] active:bg-[#fee2e2]"
            >
              <b className="text-[#dc2626] text-[16.5px] block leading-tight">🚪 Leave Clique</b>
              <span className="text-[#666666] text-[13px] block mt-0.5">Leave {myClique}</span>
            </button>
          </div>
        ) : (
          subView === 'CLIQUES' && (
            <div>
              <h3 className="font-black text-[15px] text-[#111827] px-2 py-2 uppercase tracking-wide">
                Cliques ({SA_CLIQUES_ADD.length})
              </h3>
              {SA_CLIQUES_ADD.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => handleJoinClique(c)}
                  className="w-full text-left px-3 py-3 border-b border-[#eeeeee] hover:bg-[#f8fafc] active:bg-[#eff6ff]"
                >
                  <b className="text-[#1e40ff] text-[15.5px]">
                    {c.emoji} {c.name}
                  </b>
                  <span className="block text-[#666666] text-[12.5px] mt-0.5">
                    {c.desc} · Popularity {c.popDelta >= 0 ? `+${c.popDelta}` : c.popDelta}
                  </span>
                </button>
              ))}
            </div>
          )
        )}

        {subView === 'CLASS' && (
          <div>
            <h3 className="font-black text-[15px] text-[#111827] px-2 py-2 uppercase tracking-wide">
              Class ({SA_CLASSMATES_ADD.length} Classmates)
            </h3>
            {SA_CLASSMATES_ADD.map((cm) => {
              const rel = classmateRels[cm.name] ?? cm.initialRel;
              return (
                <button
                  key={cm.name}
                  type="button"
                  onClick={() => setSelectedPerson({ kind: 'classmate', person: cm })}
                  className="w-full text-left px-3 py-3 border-b border-[#eeeeee] hover:bg-[#f8fafc]"
                >
                  <div className="flex items-center justify-between">
                    <b className="text-[15px] text-[#111827]">
                      {cm.emoji} {cm.name}
                    </b>
                    <span className="text-[11px] font-bold text-[#666666] tabular-nums">{rel}%</span>
                  </div>
                  <span className="text-[11.5px] text-[#666666]">Relationship</span>
                  <div className="bg-[#eeeeee] h-[8px] rounded-[4px] mt-1 overflow-hidden">
                    <div
                      className="h-full rounded-[4px] transition-all"
                      style={{ width: `${rel}%`, backgroundColor: relBarColor(rel) }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {subView === 'FACULTY' && (
          <div>
            <h3 className="font-black text-[15px] text-[#111827] px-2 py-2 uppercase tracking-wide">
              Faculty ({activeFaculty.length} {isUni ? 'Faculty' : 'Teachers'})
            </h3>
            {activeFaculty.map((t) => {
              const rel = teacherRels[t.name] ?? t.initialRel;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setSelectedPerson({ kind: 'teacher', person: t })}
                  className="w-full text-left px-3 py-3 border-b border-[#eeeeee] hover:bg-[#f8fafc]"
                >
                  <div className="flex items-center justify-between">
                    <b className="text-[15px] text-[#111827]">
                      {t.emoji} {t.name} ({t.role})
                    </b>
                    <span className="text-[11px] font-bold text-[#666666] tabular-nums">{rel}%</span>
                  </div>
                  <span className="text-[11.5px] text-[#666666]">Relationship</span>
                  <div className="bg-[#eeeeee] h-[8px] rounded-[4px] mt-1 overflow-hidden">
                    <div
                      className="h-full rounded-[4px] transition-all"
                      style={{ width: `${rel}%`, backgroundColor: relBarColor(rel) }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {subView === 'CHANGE_SCHOOL' && (
          <div className="p-3 space-y-3">
            <h3 className="font-black text-[18px] text-[#111827]">Change Schools</h3>
            <p className="text-[13.5px] text-[#4b5563]">
              Ask to transfer to a new South African school:
            </p>
            <button
              type="button"
              onClick={() => handleChangeSchool('Public')}
              className="w-full text-left p-3.5 rounded-xl border border-[#e5e7eb] hover:bg-[#f8fafc]"
            >
              <b className="text-[#1e40ff] text-[15px]">Public School</b>
              <div className="text-[12.5px] text-[#666666]">Free tuition</div>
            </button>
            <button
              type="button"
              onClick={() => handleChangeSchool('Model C')}
              className="w-full text-left p-3.5 rounded-xl border border-[#e5e7eb] hover:bg-[#f8fafc]"
            >
              <b className="text-[#1e40ff] text-[15px]">Model C School</b>
              <div className="text-[12.5px] text-[#666666]">R12,000 fees · Balanced academics</div>
            </button>
            <button
              type="button"
              onClick={() => handleChangeSchool('Private')}
              className="w-full text-left p-3.5 rounded-xl border border-[#1e40ff] bg-[#eff6ff] hover:bg-[#dbeafe]"
            >
              <b className="text-[#1e40ff] text-[15px]">
                Private School (St Stithians, Curro, Grey College)
              </b>
              <div className="text-[12.5px] text-[#1e3a8a]">R45,000 fees · Smarts +5, Popularity +6</div>
            </button>
          </div>
        )}

        {subView === 'HOUSE_PARTY' && (
          <div className="p-3 space-y-4">
            <h3 className="font-black text-[18px] text-[#111827]">🎉 Throw a House Party</h3>
            <div>
              <div className="text-[13px] font-bold text-[#374151] mb-2">Pick party size:</div>
              <div className="grid grid-cols-2 gap-2">
                {(['Small', 'Medium', 'Large', 'Rager'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPartySize(sz)}
                    className={`py-2.5 rounded-lg text-[13.5px] font-bold border ${
                      partySize === sz
                        ? 'bg-[#1e40ff] text-white border-[#1e40ff]'
                        : 'bg-[#f8fafc] text-[#111827] border-[#cbd5e1]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[13px] font-bold text-[#374151] mb-2">Pick rowdiness:</div>
              <div className="grid grid-cols-2 gap-2">
                {(['Chill', 'Lively', 'Wild', 'Braai Vibes'] as const).map((rw) => (
                  <button
                    key={rw}
                    type="button"
                    onClick={() => setPartyRowdy(rw)}
                    className={`py-2.5 rounded-lg text-[13.5px] font-bold border ${
                      partyRowdy === rw
                        ? 'bg-[#1e40ff] text-white border-[#1e40ff]'
                        : 'bg-[#f8fafc] text-[#111827] border-[#cbd5e1]'
                    }`}
                  >
                    {rw}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={handlePlanParty}
              className="w-full py-3 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white font-black text-[15px]"
            >
              Plan the party
            </button>
          </div>
        )}

        {subView === 'DROP_OUT' && (
          <div className="p-4 text-center space-y-4">
            <div className="text-4xl">⚠️</div>
            <h3 className="font-black text-[20px] text-[#111827]">Drop out of school?</h3>
            <p className="text-[13.5px] text-[#4b5563]">
              Are you sure you want to drop out?
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  showOutcome((next) => {
                    if (next.isStudying && next.enrolledSchool) {
                      const name = next.enrolledSchool;
                      const id = next.enrolledSchoolId;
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
                      next.myClique = '';
                      if (id === 'university') {
                        next.srcRole = null;
                        next.srcTermYears = 0;
                      }
                      next.collegeState = null;
                      if (id) {
                        const dSet = new Set(next.droppedOutHigherEd ?? []);
                        dSet.add(id);
                        next.droppedOutHigherEd = Array.from(dSet);
                      }
                      const logName = id === 'university' ? 'university' : name;
                      return {
                        title: 'Dropped Out',
                        emoji: '🚪',
                        text: `You dropped out of ${logName}.`,
                        log: `I dropped out of ${logName}.`,
                        tone: 'bad',
                      };
                    }
                    next.schoolDroppedOut = true;
                    next.droppedOutAge = next.age;
                    next.myClique = '';
                    return {
                      title: 'Dropped Out',
                      emoji: '🚪',
                      text: isUni ? 'You dropped out of university.' : 'You dropped out of school.',
                      log: isUni ? 'I dropped out of university.' : 'I dropped out of school.',
                      tone: 'bad',
                    };
                  });
                }}
                className="py-3 rounded-xl bg-[#ef4444] text-white font-black text-[15px]"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setSubView('MENU')}
                className="py-3 rounded-xl bg-[#e5e7eb] text-[#111827] font-black text-[15px]"
              >
                No
              </button>
            </div>
          </div>
        )}

        {subView === 'SCHOOL_DANCE' && (
          <div className="p-4 text-center space-y-4">
            <div className="text-4xl">💃</div>
            <h3 className="font-black text-[20px] text-[#111827]">
              Matric Dance / School Dance
            </h3>
            <p className="text-[14px] text-[#4b5563]">Will you go?</p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  const outcomes: RandomOutcome[] = [
                    {
                      title: 'Dancefloor King/Queen',
                      emoji: '🔥',
                      text: 'You owned the dancefloor to Amapiano all night!',
                      log: 'I attended the School Dance and owned the dancefloor to Amapiano!',
                      tone: 'good',
                      deltas: { happiness: 11, popularity: 7, stress: -5, money: -120 },
                    },
                    {
                      title: 'Fresh Drip',
                      emoji: '✨',
                      text: 'Everyone hyped your outfit and took photos with you!',
                      log: 'I attended the School Dance in fresh drip and got tons of compliments!',
                      tone: 'good',
                      deltas: { happiness: 9, popularity: 6, stress: -3 },
                    },
                    {
                      title: 'Punch Spill',
                      emoji: '😅',
                      text: 'You spilled punch on your shirt and laughed it off.',
                      log: 'I attended the School Dance, spilled punch on my shirt, and laughed it off.',
                      tone: 'normal',
                      deltas: { happiness: 4, popularity: -1, stress: 2 },
                    },
                    {
                      title: 'Slow Dance',
                      emoji: '❤️',
                      text: 'You shared an unforgettable slow dance with your crush!',
                      log: 'I went to the School Dance and danced with my crush!',
                      tone: 'good',
                      deltas: { happiness: 12, popularity: 4, stress: -6 },
                    },
                  ];
                  runRandomOutcome(pickRandom(outcomes));
                }}
                className="py-3 rounded-xl bg-[#1e40ff] text-white font-black text-[15px]"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => {
                  const noOutcomes: RandomOutcome[] = [
                    {
                      title: 'Skipped Dance',
                      emoji: '🛋️',
                      text: 'You stayed home and watched movies instead.',
                      log: 'I decided to skip the School Dance and watched movies.',
                      tone: 'normal',
                      deltas: { happiness: -2, stress: -4 },
                    },
                    {
                      title: 'Saved Cash',
                      emoji: '💰',
                      text: 'You skipped the dance and saved money on tickets & outfits.',
                      log: 'I skipped the School Dance to save money.',
                      tone: 'normal',
                      deltas: { money: 200, happiness: -1 },
                    },
                    {
                      title: 'Extra Study',
                      emoji: '📚',
                      text: 'You skipped the dance to revise ahead of exams.',
                      log: 'I skipped the School Dance to study.',
                      tone: 'good',
                      deltas: { grades: 5, smarts: 3, happiness: -3 },
                    },
                    {
                      title: 'FOMO',
                      emoji: '😔',
                      text: 'Seeing everyone’s Instagram stories gave you major FOMO.',
                      log: 'I skipped the School Dance and regretted it after seeing the pics.',
                      tone: 'bad',
                      deltas: { happiness: -5, popularity: -2 },
                    },
                  ];
                  runRandomOutcome(pickRandom(noOutcomes));
                }}
                className="py-3 rounded-xl bg-[#e5e7eb] text-[#111827] font-black text-[15px]"
              >
                No
              </button>
            </div>
          </div>
        )}

        {subView === 'SKIP_SCHOOL' && (
          <div className="p-3 space-y-2.5">
            <h3 className="font-black text-[18px] text-[#111827]">Skip School</h3>
            <p className="text-[13px] text-[#4b5563]">
              Smarts -2, Happiness +5. Chance a teacher catches you!
            </p>
            {(['Go to Mall', 'Play Soccer', 'Stay Home', 'Go to KFC'] as const).map((place) => (
              <button
                key={place}
                type="button"
                onClick={() => handleSkipChoice(place)}
                className="w-full text-left p-3.5 rounded-xl border border-[#e5e7eb] hover:bg-[#eff6ff] font-bold text-[#1e40ff]"
              >
                {place === 'Go to Mall'
                  ? '🛍️ Go to Mall'
                  : place === 'Play Soccer'
                  ? '⚽ Play Soccer'
                  : place === 'Stay Home'
                  ? '🛋️ Stay Home'
                  : '🍗 Go to KFC'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* INTERACT POPUP FOR CLASSMATE / TEACHER */}
      {selectedPerson && (
        <div
          onClick={() => setSelectedPerson(null)}
          className="fixed inset-0 z-[10010] bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[330px] bg-white rounded-2xl p-4 space-y-2.5 shadow-2xl text-[#111827]"
          >
            <div className="text-center pb-1">
              <div className="text-3xl">{selectedPerson.person.emoji}</div>
              <div className="font-black text-[17px]">{selectedPerson.person.name}</div>
              <div className="text-[12px] text-[#666666]">{selectedPerson.person.role}</div>
            </div>

            {selectedPerson.kind === 'teacher' && (
              <button
                type="button"
                onClick={() =>
                  handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Ask for help')
                }
                className="w-full py-2.5 rounded-lg bg-[#22c55e] text-white font-bold text-[14px]"
              >
                Ask for help
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Compliment')
              }
              className="w-full py-2.5 rounded-lg bg-[#1e40ff] text-white font-bold text-[14px]"
            >
              Compliment
            </button>
            {!isUni && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Befriend')
                  }
                  className="w-full py-2.5 rounded-lg bg-[#0ea5e9] text-white font-bold text-[14px]"
                >
                  Befriend
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Flirt')
                  }
                  className="w-full py-2.5 rounded-lg bg-[#ec4899] text-white font-bold text-[14px]"
                >
                  Flirt
                </button>
              </>
            )}
            {isUni && selectedPerson.kind === 'classmate' && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Befriend')
                  }
                  className="w-full py-2.5 rounded-lg bg-[#0ea5e9] text-white font-bold text-[14px]"
                >
                  Befriend
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Flirt')
                  }
                  className="w-full py-2.5 rounded-lg bg-[#ec4899] text-white font-bold text-[14px]"
                >
                  Flirt
                </button>
              </>
            )}
            {selectedPerson.kind === 'classmate' && (
              <button
                type="button"
                onClick={() =>
                  handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Ask Out')
                }
                className="w-full py-2.5 rounded-lg bg-[#f43f5e] text-white font-bold text-[14px]"
              >
                Ask Out ❤️
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                handlePersonAction(selectedPerson.kind, selectedPerson.person, 'Insult')
              }
              className="w-full py-2.5 rounded-lg bg-[#ef4444] text-white font-bold text-[14px]"
            >
              Insult
            </button>
            <button
              type="button"
              onClick={() => setSelectedPerson(null)}
              className="w-full py-2 rounded-lg bg-[#e5e7eb] text-[#111827] font-bold text-[13px]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* LEAVE CLIQUE CONFIRM POPUP */}
      {leaveCliqueConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLeaveCliqueConfirmOpen(false)}
          className="fixed inset-0 z-[10015] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl"
          >
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              {myClique || 'Clique'}
            </div>
            <div className="p-5 text-center space-y-4">
              <div className="text-3xl leading-none">🚪</div>
              <h3 className="text-[19px] font-extrabold text-[#4A0A0E]">
                Leave {myClique}?
              </h3>
              <p className="text-[14px] text-[#4A0A0E]">
                Are you sure you want to leave the {myClique} clique?
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    const leftName = myClique;
                    setLeaveCliqueConfirmOpen(false);
                    runRandomOutcome(
                      {
                        title: 'Left Clique',
                        emoji: '🚪',
                        text: `You left the ${leftName} clique.`,
                        log: `I left the ${leftName} clique.`,
                        tone: 'normal',
                        deltas: { popularity: -2, happiness: -1, stress: -2 },
                      },
                      (next) => {
                        next.myClique = '';
                      }
                    );
                  }}
                  className="bitlife-choice-btn w-full py-3 text-[15px] font-extrabold text-white"
                >
                  Yes, Leave
                </button>
                <button
                  type="button"
                  onClick={() => setLeaveCliqueConfirmOpen(false)}
                  className="w-full py-2.5 rounded-[8px] bg-[#e5e7eb] text-[#111827] font-bold text-[14px]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIVERSITY SKIP SCHOOL CONFIRM POPUP */}
      {skipUniConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSkipUniConfirmOpen(false)}
          className="fixed inset-0 z-[10015] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl"
          >
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              University
            </div>
            <div className="p-5 text-center space-y-4">
              <div className="text-3xl leading-none">🏃</div>
              <h3 className="text-[19px] font-extrabold text-[#4A0A0E]">
                Are you sure you want to skip school?
              </h3>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setSkipUniConfirmOpen(false);
                    runRandomOutcome(pickRandom(getSkipSchoolOutcomes(true)));
                  }}
                  className="bitlife-choice-btn w-full py-3 text-[15px] font-extrabold text-white"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setSkipUniConfirmOpen(false)}
                  className="w-full py-2.5 rounded-[8px] bg-[#e5e7eb] text-[#111827] font-bold text-[14px]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SINGLE RESULT POPUP -> [OK] commits to Life Log, closes School menu & returns to main Life Log */}
      {resultPopup && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={confirmResultPopup}
          className="fixed inset-0 z-[10020] bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl"
          >
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              {isUni ? 'University' : headerTitle}
            </div>
            <div className="p-5 text-center space-y-3.5">
              <div className="text-4xl leading-none">{resultPopup.emoji}</div>
              <h3 className="text-[21px] font-extrabold text-[#4A0A0E]">{resultPopup.title}</h3>
              <p className="text-[15px] leading-snug text-[#4A0A0E]">{resultPopup.text}</p>
              {resultPopup.statsNote && (
                <p className="text-[12.5px] font-bold text-[#1e7ac8]">{resultPopup.statsNote}</p>
              )}
              <button
                type="button"
                onClick={confirmResultPopup}
                className="bitlife-choice-btn w-full py-3 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
