import type { EventCardTheme } from '../components/shared/EventCardModal';

export type SpecialPathKind =
  | 'music_practice'
  | 'church_volunteer'
  | 'church_youth'
  | 'church_grow'
  | 'soccer_tryout';

export type MusicDiscipline =
  | 'rap'
  | 'singing'
  | 'amapiano'
  | 'dj'
  | 'songwriting';

export interface SceneChoiceDef {
  id: string;
  label: string;
  subtitle?: string;
  quality: 'great' | 'mixed' | 'bad';
  outcomeText: string;
  skillDelta?: number;
  faithDelta?: number;
  membersDelta?: number;
  happinessDelta?: number;
  karmaDelta?: number;
  followersDelta?: number;
  moneyDelta?: number;
  soccerGoalBonus?: number;
  soccerTrainBonus?: number;
  /** Optional chance (0..1) of bonus followers/viral spike on great choice */
  viralChance?: number;
}

export interface SpecialPathScenario {
  id: string;
  kind: SpecialPathKind;
  musicDiscipline?: MusicDiscipline;
  emoji: string;
  category: string;
  theme: EventCardTheme;
  title: string;
  story: string;
  /** Optional memory-sequence step shown before choices appear */
  memoryPrompt?: {
    label: string;
    tokens: string;
  };
  choices: SceneChoiceDef[];
}

export function getTurnKey(age: number, months?: number): string {
  return `${age}:${months ?? 0}`;
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const MUSIC_DISCIPLINE_OPTIONS: Array<{
  id: MusicDiscipline;
  emoji: string;
  label: string;
  subtitle: string;
}> = [
  { id: 'rap', emoji: '🎤', label: 'Rap Skills', subtitle: 'Rhyme match, SA quotes, word memory & freestyle battle' },
  { id: 'singing', emoji: '🎶', label: 'Singing', subtitle: 'High notes, breath control & lyric timing' },
  { id: 'amapiano', emoji: '🎹', label: 'Piano & Amapiano', subtitle: 'Log drum pattern memory, chords & Kabza bounce' },
  { id: 'dj', emoji: '🎧', label: 'DJ Mixing', subtitle: 'Live blends, load shedding & crowd energy' },
  { id: 'songwriting', emoji: '✍️', label: 'Songwriting', subtitle: 'Topic, hook writing & viral potential' },
];

// ============================================================================
// 1. MUSIC PRACTICE SCENARIOS (34 scenarios across all 5 disciplines)
// ============================================================================

export const MUSIC_PRACTICE_SCENARIOS: SpecialPathScenario[] = [
  // --- RAP SKILLS (8) ---
  {
    id: 'mus_rap_rhyme_kasi',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🎤',
    category: 'MUSIC · RAP SKILLS',
    theme: 'music',
    title: 'Rhyme Match Challenge',
    story: "Finish the bar on the 94 BPM kasi boom-bap: \"Ngiphuma eKasi, ngifuna i...\" Pick the sharpest rhyme flow.",
    choices: [
      { id: 'cashi', label: '"Cashi — stack it tall, no sleep, I dash it!"', subtitle: 'Clean multisyllabic flow on the snare', quality: 'great', outcomeText: 'Tight cadence! Everyone in the room nodded hard.', skillDelta: 9, happinessDelta: 8, followersDelta: 35, viralChance: 0.2 },
      { id: 'taxi', label: '"Taxi — riding to the rank with my baggie."', subtitle: 'Decent end rhyme, safe energy', quality: 'mixed', outcomeText: 'It landed okay, though a bit predictable.', skillDelta: 4, happinessDelta: 2 },
      { id: 'amapiano', label: '"Amapiano — dancing all night till tomorrow."', subtitle: 'Off-beat syllable stretch', quality: 'bad', outcomeText: 'You fumbled the bar, crowd ooh! Rhythm fell off the snare.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_rhyme_sandton',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🔥',
    category: 'MUSIC · RAP SKILLS',
    theme: 'music',
    title: 'Studio Cypher Bar',
    story: 'Beat drops silent for 2 counts: "From dusty streets straight to the Sandton..." Finish the punchline!',
    choices: [
      { id: 'skyline', label: '"...skyline, watched every doubter rewind my timeline."', subtitle: 'Double internal rhyme', quality: 'great', outcomeText: 'Producer slammed pause just to replay that bar!', skillDelta: 10, happinessDelta: 8, followersDelta: 45, viralChance: 0.22 },
      { id: 'mall', label: '"...mall, walking in with sneakers tall."', subtitle: 'Simple A-A rhyme', quality: 'mixed', outcomeText: 'Clean enough, needs deeper wordplay next session.', skillDelta: 4, happinessDelta: 2 },
      { id: 'road', label: '"...road, yeah yeah we making money mode."', subtitle: 'Forced filler line', quality: 'bad', outcomeText: 'You fumbled the bar, crowd ooh! Needs tighter writing.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_quote_aka',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '👑',
    category: 'MUSIC · SA QUOTE MATCH',
    theme: 'music',
    title: 'Match the SA Classic',
    story: 'Producer quizzes your SA hip-hop knowledge: "Who gave Mzansi the iconic anthem *Levels* & *Fela In Versace*?"',
    choices: [
      { id: 'aka', label: 'AKA (Supa Mega)', subtitle: 'The late Supa Mega era', quality: 'great', outcomeText: 'Spot on! Studying SA legends sharpened your cadence & ear.', skillDelta: 8, happinessDelta: 8, followersDelta: 25, viralChance: 0.12 },
      { id: 'cassper', label: 'Cassper Nyovest', subtitle: 'Doc Shebeleza / Fill Up era', quality: 'bad', outcomeText: 'Wrong legend! Producer laughed and handed you headphones to study.', skillDelta: 2, happinessDelta: -5 },
      { id: 'focalistic', label: 'Focalistic', subtitle: 'Pitori Maradona / Ke Star era', quality: 'bad', outcomeText: 'Not quite — different era and sound! Crowd ooh.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_quote_cassper',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🏟️',
    category: 'MUSIC · SA QUOTE MATCH',
    theme: 'music',
    title: 'Who Filled Up the Dome?',
    story: 'Quiz round during break: "Who famously dropped *Doc Shebeleza* and pioneered #FillUpTheDome?"',
    choices: [
      { id: 'cassper', label: 'Cassper Nyovest', subtitle: 'MaGents / Mafikeng icon', quality: 'great', outcomeText: 'Locked in! Your hip-hop history earned serious respect.', skillDelta: 8, happinessDelta: 8, followersDelta: 20, viralChance: 0.12 },
      { id: 'kabza', label: 'Kabza De Small', subtitle: 'King of Amapiano', quality: 'bad', outcomeText: 'Wrong genre legend! Room teased you softly.', skillDelta: 2, happinessDelta: -5 },
      { id: 'aka', label: 'AKA', subtitle: 'Supa Mega', quality: 'bad', outcomeText: 'Close era, wrong artist! Back to homework.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_quote_foca',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🏟️',
    category: 'MUSIC · SA QUOTE MATCH',
    theme: 'music',
    title: 'Pitori Anthem Check',
    story: 'Who turned *Ke Star* with Vigro Deep into a continental stadium anthem screaming "Ase Trap Tse Ke Pina Tsa Ko Kasi"?',
    choices: [
      { id: 'focalistic', label: 'Focalistic', subtitle: 'President ya Strata', quality: 'great', outcomeText: 'Correct! You nailed the Pitori bounce & delivery.', skillDelta: 8, happinessDelta: 8, followersDelta: 30, viralChance: 0.15 },
      { id: 'kabza', label: 'Kabza De Small', subtitle: 'Scorpion Kings', quality: 'bad', outcomeText: 'Wrong artist! Producer shook his head.', skillDelta: 2, happinessDelta: -5 },
      { id: 'cassper', label: 'Cassper Nyovest', subtitle: 'Mafikeng star', quality: 'bad', outcomeText: 'Wrong artist! You fumbled the quote.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_memory_1',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🧠',
    category: 'MUSIC · MEMORY FLOW',
    theme: 'music',
    title: 'Remember the 4-Word Bar',
    story: 'Memorize these 4 words before they hide, then spit them back in the EXACT order!',
    memoryPrompt: {
      label: 'Memorize this cue',
      tokens: 'HUSTLE  ·  CROWN  ·  SOWETO  ·  GOLD',
    },
    choices: [
      { id: 'right', label: 'HUSTLE → CROWN → SOWETO → GOLD', subtitle: 'Exact memory match', quality: 'great', outcomeText: 'Razor-sharp memory! Zero stumble off the dome.', skillDelta: 9, happinessDelta: 8, followersDelta: 30, viralChance: 0.15 },
      { id: 'swap1', label: 'HUSTLE → SOWETO → CROWN → GOLD', subtitle: 'Middle words swapped', quality: 'bad', outcomeText: 'You fumbled the bar, crowd ooh! Two words flipped.', skillDelta: 2, happinessDelta: -5 },
      { id: 'swap2', label: 'GOLD → CROWN → SOWETO → HUSTLE', subtitle: 'Reversed order', quality: 'bad', outcomeText: 'Wrong order! Lost your pocket halfway.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_memory_2',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🧠',
    category: 'MUSIC · MEMORY FLOW',
    theme: 'music',
    title: 'Freestyle Cue Drill',
    story: 'Watch the 4 freestyle prompts carefully before the beat drops.',
    memoryPrompt: {
      label: 'Memorize this sequence',
      tokens: 'TAXI  ·  LIGHTS  ·  DREAM  ·  FIRE',
    },
    choices: [
      { id: 'right', label: 'TAXI → LIGHTS → DREAM → FIRE', subtitle: 'Lock the exact order', quality: 'great', outcomeText: 'Flawless recall! Beat never dropped you once.', skillDelta: 9, happinessDelta: 8, followersDelta: 25, viralChance: 0.15 },
      { id: 'swap1', label: 'TAXI → DREAM → LIGHTS → FIRE', subtitle: 'Check the middle two', quality: 'bad', outcomeText: 'Mixed up the cue! Engineer restarted the take.', skillDelta: 2, happinessDelta: -5 },
      { id: 'swap2', label: 'LIGHTS → TAXI → FIRE → DREAM', subtitle: 'Check the opening cue', quality: 'bad', outcomeText: 'Off cue completely — tough practice run.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_rap_freestyle_battle',
    kind: 'music_practice',
    musicDiscipline: 'rap',
    emoji: '🔥',
    category: 'MUSIC · FREESTYLE BATTLE',
    theme: 'music',
    title: 'Parking Lot Rap Battle',
    story: 'Rival MC laughs: "Your bars sound like a free ringtone from 2012!" Crowd goes quiet waiting on you.',
    choices: [
      { id: 'flip', label: '"At least mine ring paid — yours stay on voicemail!"', subtitle: 'Flip the ringtone wordplay', quality: 'great', outcomeText: 'OOOOH! Crowd exploded throwing hands in the air!', skillDelta: 10, happinessDelta: 8, followersDelta: 65, viralChance: 0.28 },
      { id: 'loud', label: 'Shout louder talking about your sneakers', subtitle: 'Safe filler deflection', quality: 'mixed', outcomeText: 'Some cheers, mostly chuckles — not lethal.', skillDelta: 4, happinessDelta: 2 },
      { id: 'stutter', label: 'Insult his jacket & stumble over the snare', subtitle: 'Weak personal jab', quality: 'bad', outcomeText: 'You fumbled the bar, crowd ooh! Rival took the round.', skillDelta: 2, happinessDelta: -5 },
    ],
  },

  // --- SINGING (6) ---
  {
    id: 'mus_sing_high_note',
    kind: 'music_practice',
    musicDiscipline: 'singing',
    emoji: '🎶',
    category: 'MUSIC · SINGING',
    theme: 'music',
    title: 'High Note Chorus',
    story: 'The chorus jumps a full octave at the end. Vocal coach watches your posture and jaw tension.',
    choices: [
      { id: 'support', label: 'Drop jaw, breathe low & float into head voice', subtitle: 'Proper diaphragm support', quality: 'great', outcomeText: 'Crystal clear note! Goosebumps across the room.', skillDelta: 9, happinessDelta: 8, followersDelta: 30, viralChance: 0.16 },
      { id: 'safe', label: 'Step down a harmony instead of risking it', subtitle: 'Safe lower register', quality: 'mixed', outcomeText: 'Sounded pleasant, though less dramatic.', skillDelta: 4, happinessDelta: 2 },
      { id: 'strain', label: 'Scream straight from the throat forcing power', subtitle: 'Risk cracking voice', quality: 'bad', outcomeText: 'Voice cracked hard on the peak! Throat feels sore.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sing_breath',
    kind: 'music_practice',
    musicDiscipline: 'singing',
    emoji: '💨',
    category: 'MUSIC · SINGING',
    theme: 'music',
    title: 'Breath Control Run',
    story: 'A long 12-second soulful bridge needs steady tone with zero gasping on the mic.',
    choices: [
      { id: 'diaphragm', label: 'Expand ribs quietly & pace airflow evenly', subtitle: 'Measured breath control', quality: 'great', outcomeText: 'Smoothed through all 12 seconds effortlessly!', skillDelta: 8, happinessDelta: 8, followersDelta: 25, viralChance: 0.12 },
      { id: 'quick', label: 'Sneak a fast mouth breath halfway through', subtitle: 'Audible pause on mic', quality: 'mixed', outcomeText: 'Managed to finish, just slightly clipped.', skillDelta: 4, happinessDelta: 2 },
      { id: 'rush', label: 'Sing twice as fast to beat the timer', subtitle: 'Rush pitch and phrasing', quality: 'bad', outcomeText: 'Ran out of air and slipped flat at the end!', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sing_lyrics',
    kind: 'music_practice',
    musicDiscipline: 'singing',
    emoji: '🧠',
    category: 'MUSIC · LYRIC MEMORY',
    theme: 'music',
    title: 'Remember the Verse Order',
    story: 'Acoustic ballad session — remember these 3 opening images in order before the guitar starts.',
    memoryPrompt: {
      label: 'Memorize the verse cue',
      tokens: 'RAIN  ·  CANDLE  ·  WINDOW  ·  HOME',
    },
    choices: [
      { id: 'right', label: 'RAIN → CANDLE → WINDOW → HOME', subtitle: 'Exact lyric progression', quality: 'great', outcomeText: 'Pure emotion and zero hesitation!', skillDelta: 9, happinessDelta: 8, followersDelta: 30, viralChance: 0.15 },
      { id: 'wrong1', label: 'RAIN → WINDOW → CANDLE → HOME', subtitle: 'Middle cue flipped', quality: 'bad', outcomeText: 'You forgot the middle line — awkward silence in booth.', skillDelta: 2, happinessDelta: -5 },
      { id: 'wrong2', label: 'HOME → CANDLE → RAIN → WINDOW', subtitle: 'Started on the outro', quality: 'bad', outcomeText: 'Out of order! Had to restart the guitar track.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sing_harmony',
    kind: 'music_practice',
    musicDiscipline: 'singing',
    emoji: '🎼',
    category: 'MUSIC · SINGING',
    theme: 'music',
    title: 'Gospel Choir Harmony',
    story: 'Vocal director points directly at you to lock the middle alto/tenor harmony on the final refrain.',
    choices: [
      { id: 'lock', label: 'Listen to the root note & sit a third above', subtitle: 'Blend gently with lead', quality: 'great', outcomeText: 'Chord shimmered like silk! Director smiled wide.', skillDelta: 8, happinessDelta: 8, followersDelta: 20, viralChance: 0.14 },
      { id: 'double', label: 'Quietly double the main melody', subtitle: 'Blends safe, less rich', quality: 'mixed', outcomeText: 'In tune, though missing that choir fullness.', skillDelta: 4, happinessDelta: 2 },
      { id: 'loud', label: 'Belt louder than the lead vocalist', subtitle: 'Clashes on the mic', quality: 'bad', outcomeText: 'Overpowered the lead and clashed off-key!', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sing_timing',
    kind: 'music_practice',
    musicDiscipline: 'singing',
    emoji: '🎙️',
    category: 'MUSIC · SINGING',
    theme: 'music',
    title: 'Mic Distance Control',
    story: 'You are recording a soft whisper verse straight into a loud belt chorus on a sensitive condenser mic.',
    choices: [
      { id: 'pullback', label: 'Lean in for whisper, pull back 15cm on belt', subtitle: 'Pro studio mic technique', quality: 'great', outcomeText: 'Engineer cheered — zero clipping on the waveform!', skillDelta: 8, happinessDelta: 8, followersDelta: 20, viralChance: 0.12 },
      { id: 'stay', label: 'Stay still and hope the compressor saves it', subtitle: 'Let gear fix levels', quality: 'mixed', outcomeText: 'Usable take, though slightly noisy on the peaks.', skillDelta: 4, happinessDelta: 2 },
      { id: 'kiss', label: 'Hold your lips on the pop-filter yelling', subtitle: 'Distorts red instantly', quality: 'bad', outcomeText: 'Audio clipped bright red! Take ruined.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sing_vocal_run',
    kind: 'music_practice',
    musicDiscipline: 'singing',
    emoji: '✨',
    category: 'MUSIC · SINGING',
    theme: 'music',
    title: 'Soulful Outro Riff',
    story: 'Producer says: "Give me a clean 4-note R&B run at the end — don’t overdo it!"',
    choices: [
      { id: 'clean', label: 'Land a tight, smooth 4-note pentatonic run', subtitle: 'Clean precision', quality: 'great', outcomeText: 'Silky finish! Producer kept Take 1 on the master.', skillDelta: 9, happinessDelta: 8, followersDelta: 40, viralChance: 0.2 },
      { id: 'simple', label: 'Hold one steady warm note', subtitle: 'Safe, clean tone', quality: 'mixed', outcomeText: 'Tasteful, even if simple.', skillDelta: 4, happinessDelta: 2 },
      { id: 'over', label: 'Throw 18 wild notes sliding everywhere', subtitle: 'Too chaotic', quality: 'bad', outcomeText: 'Lost the pitch centre halfway through!', skillDelta: 2, happinessDelta: -5 },
    ],
  },

  // --- PIANO & AMAPIANO (6) ---
  {
    id: 'mus_ama_logdrum_1',
    kind: 'music_practice',
    musicDiscipline: 'amapiano',
    emoji: '🎹',
    category: 'MUSIC · AMAPIANO',
    theme: 'music',
    title: 'Copy the Kabza Log Drum',
    story: 'Listen carefully to this 4-hit log drum pocket before you program it in FL Studio!',
    memoryPrompt: {
      label: 'Log drum pattern',
      tokens: 'BOOM  ·  TICK  ·  BOOM-BOOM  ·  REST',
    },
    choices: [
      { id: 'right', label: 'BOOM → TICK → BOOM-BOOM → REST', subtitle: 'Exact bounce pocket', quality: 'great', outcomeText: 'EISH! Whole room started shoulder-bouncing instantly!', skillDelta: 10, happinessDelta: 8, followersDelta: 50, viralChance: 0.24 },
      { id: 'swap1', label: 'BOOM → BOOM-BOOM → TICK → REST', subtitle: 'Pocket shifted early', quality: 'bad', outcomeText: 'Groove felt stiff — dancers lost the bounce.', skillDelta: 2, happinessDelta: -5 },
      { id: 'swap2', label: 'REST → TICK → BOOM → BOOM-BOOM', subtitle: 'Flipped downbeat', quality: 'bad', outcomeText: 'Missed beat 1 completely! Sounded off-time.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_ama_chord',
    kind: 'music_practice',
    musicDiscipline: 'amapiano',
    emoji: '🎼',
    category: 'MUSIC · AMAPIANO',
    theme: 'music',
    title: 'Soulful Jazz Chord Match',
    story: 'Your Private School Amapiano beat needs that lush late-night Rhodes pad vibe.',
    choices: [
      { id: 'min9', label: 'Minor 9th warm Rhodes chord progression', subtitle: 'Lush jazz voicing', quality: 'great', outcomeText: 'Instant sunset groove! Sounds ready for Scorpion Kings.', skillDelta: 9, happinessDelta: 8, followersDelta: 40, viralChance: 0.18 },
      { id: 'triad', label: 'Basic 3-note triad on default piano', subtitle: 'Clean, a bit dry', quality: 'mixed', outcomeText: 'Works fine as a draft, lacks deep texture.', skillDelta: 4, happinessDelta: 2 },
      { id: 'clash', label: 'Random black keys slammed together', subtitle: 'Harsh dissonant clash', quality: 'bad', outcomeText: 'Ouch — keys clashed loudly against the bassline.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_ama_bpm',
    kind: 'music_practice',
    musicDiscipline: 'amapiano',
    emoji: '🥁',
    category: 'MUSIC · AMAPIANO',
    theme: 'music',
    title: 'Dial In the Groove BPM',
    story: 'You are building a classic Amapiano shaker & kick groove from scratch. Which tempo nails the Mzansi pocket?',
    choices: [
      { id: '113', label: '112–114 BPM with swung shakers', subtitle: 'Signature Amapiano swing', quality: 'great', outcomeText: 'Effortless bounce! Feet moved before the log drum hit.', skillDelta: 8, happinessDelta: 8, followersDelta: 30, viralChance: 0.15 },
      { id: '128', label: '128 BPM straight four-on-the-floor', subtitle: 'More Gqom / House energy', quality: 'mixed', outcomeText: 'High energy, just too fast for smooth Piano bounce.', skillDelta: 4, happinessDelta: 2 },
      { id: '75', label: '75 BPM slow ballad tempo', subtitle: 'Too sleepy for groove', quality: 'bad', outcomeText: 'Way too slow — whole studio fell asleep.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_ama_memory_2',
    kind: 'music_practice',
    musicDiscipline: 'amapiano',
    emoji: '🧠',
    category: 'MUSIC · KEY SEQUENCE',
    theme: 'music',
    title: 'Melody Cue Memory',
    story: 'Memorize the 4 chord notes before the screen fades.',
    memoryPrompt: {
      label: 'Piano melody cue',
      tokens: 'F  ·  A  ·  C  ·  E',
    },
    choices: [
      { id: 'right', label: 'F → A → C → E', subtitle: 'F Major 7 arpeggio', quality: 'great', outcomeText: 'Nailed the Fmaj7 voicing! Floating pads locked in.', skillDelta: 9, happinessDelta: 8, followersDelta: 30, viralChance: 0.16 },
      { id: 'wrong1', label: 'F → C → A → E', subtitle: 'Check 2nd & 3rd note', quality: 'bad', outcomeText: 'Missed the progression order — melody stumbled.', skillDelta: 2, happinessDelta: -5 },
      { id: 'wrong2', label: 'E → C → A → F', subtitle: 'Reversed sequence', quality: 'bad', outcomeText: 'Backwards! Lost the chord lift.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_ama_shaker',
    kind: 'music_practice',
    musicDiscipline: 'amapiano',
    emoji: '🪇',
    category: 'MUSIC · AMAPIANO',
    theme: 'music',
    title: 'Shaker Loop Layering',
    story: 'Track feels flat on the build-up before the second drop.',
    choices: [
      { id: 'swing', label: 'Layer organic swung shaker + gentle low-pass', subtitle: 'Warm hypnotic movement', quality: 'great', outcomeText: 'Night-and-day difference! Beat finally breathes.', skillDelta: 8, happinessDelta: 8, followersDelta: 25, viralChance: 0.12 },
      { id: 'loudhat', label: 'Stack 3 loud hi-hats straight on grid', subtitle: 'Busy high end', quality: 'mixed', outcomeText: 'Energy went up, mix got slightly harsh.', skillDelta: 4, happinessDelta: 2 },
      { id: 'delete', label: 'Delete all percussion leaving naked bass', subtitle: 'Loses dance floor pulse', quality: 'bad', outcomeText: 'Track went empty and awkward.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_ama_drop',
    kind: 'music_practice',
    musicDiscipline: 'amapiano',
    emoji: '🔊',
    category: 'MUSIC · AMAPIANO',
    theme: 'music',
    title: 'Sub-Bass & Log Drum Clash',
    story: 'Your log drum and pad bass are muddy together on the car speaker test.',
    choices: [
      { id: 'eq', label: 'High-pass the pads & carve space for the log drum', subtitle: 'Clean EQ separation', quality: 'great', outcomeText: 'Car boot shook CLEAN! Zero rattle, pure punch.', skillDelta: 9, happinessDelta: 8, followersDelta: 35, viralChance: 0.18 },
      { id: 'volume', label: 'Turn master volume up even louder', subtitle: 'Louder but still muddy', quality: 'mixed', outcomeText: 'Hits harder, still messy on phones.', skillDelta: 4, happinessDelta: 2 },
      { id: 'mono', label: 'Mute the log drum completely', subtitle: 'Removes main hook', quality: 'bad', outcomeText: 'Took the soul right out of the Amapiano track!', skillDelta: 2, happinessDelta: -5 },
    ],
  },

  // --- DJ MIXING (6) ---
  {
    id: 'mus_dj_loadshedding',
    kind: 'music_practice',
    musicDiscipline: 'dj',
    emoji: '⚡',
    category: 'MUSIC · DJ MIXING',
    theme: 'emergency',
    title: 'Load Shedding Mid-Set!',
    story: 'Peak hour at the lounge — lights snap off at Stage 4! Decks blink back onto inverter power with crowd roaring.',
    choices: [
      { id: 'crowd', label: 'Grab mic for an acapella chant till sound locks', subtitle: 'Turn blackout into hype moment', quality: 'great', outcomeText: 'Phone torches lit the room! Crowd cheered louder than before!', skillDelta: 10, happinessDelta: 8, followersDelta: 75, viralChance: 0.28 },
      { id: 'wait', label: 'Stand quiet pressing reboot patiently', subtitle: 'Lost 2 minutes of vibe', quality: 'mixed', outcomeText: 'Crowd waited okay, energy dipped slightly.', skillDelta: 4, happinessDelta: 2 },
      { id: 'panic', label: 'Unplug the master cable while speakers are hot', subtitle: 'Huge ear-splitting POP', quality: 'bad', outcomeText: 'Loud screech shocked the whole club! People covered ears.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_dj_drunk_request',
    kind: 'music_practice',
    musicDiscipline: 'dj',
    emoji: '🍺',
    category: 'MUSIC · DJ MIXING',
    theme: 'music',
    title: 'Drunk Guy Requests a Song',
    story: 'A tipsy regular waves a R50 note beside the booth: "Play a slow ballad right now!" Dance floor is packing peak groove.',
    choices: [
      { id: 'smooth', label: 'Smile, nod & tease the vocal over the live beat', subtitle: 'Keep groove flowing + please him', quality: 'great', outcomeText: 'Crowd screamed AND the guy tipped R50 smiling!', skillDelta: 9, happinessDelta: 8, followersDelta: 35, moneyDelta: 50, viralChance: 0.16 },
      { id: 'later', label: 'Politely say "After peak hour, my guy"', subtitle: 'Protect set flow', quality: 'mixed', outcomeText: 'Safe call, though he grumbled back to his table.', skillDelta: 4, happinessDelta: 2 },
      { id: 'slam', label: 'Cut peak music dead & drop the slow ballad', subtitle: 'Kills dance floor instantly', quality: 'bad', outcomeText: 'Everyone walked straight to the bar — floor emptied!', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_dj_blend',
    kind: 'music_practice',
    musicDiscipline: 'dj',
    emoji: '🎧',
    category: 'MUSIC · DJ MIXING',
    theme: 'music',
    title: 'Beat-Match Two Tracks',
    story: 'Track A is playing at 112 BPM and Track B sits at 115 BPM. Time to transition smoothly.',
    choices: [
      { id: 'eqblend', label: 'Match BPM, swap bass EQ on bar 16 cleanly', subtitle: 'Seamless club blend', quality: 'great', outcomeText: 'Buttery transition! Nobody even noticed the switch.', skillDelta: 9, happinessDelta: 8, followersDelta: 30, viralChance: 0.15 },
      { id: 'echo', label: 'Hit echo-out on Track A then play Track B', subtitle: 'Safe quick drop', quality: 'mixed', outcomeText: 'Clean enough, slightly abrupt.', skillDelta: 4, happinessDelta: 2 },
      { id: 'slam_fader', label: 'Push both bass lines full volume un-synced', subtitle: 'Trainwreck clash', quality: 'bad', outcomeText: 'Boots-and-cats trainwreck! Crowd groaned loud.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_dj_energy',
    kind: 'music_practice',
    musicDiscipline: 'dj',
    emoji: '🪩',
    category: 'MUSIC · DJ MIXING',
    theme: 'music',
    title: 'Read the Dance Floor',
    story: 'It is 8:30pm and people just arrived ordering food — way too early for 3am hard peak tracks.',
    choices: [
      { id: 'build', label: 'Warm deep house & mellow soulful Piano', subtitle: 'Build energy gradually', quality: 'great', outcomeText: 'Manager praised your professionalism — guests stayed longer!', skillDelta: 8, happinessDelta: 8, followersDelta: 25, viralChance: 0.12 },
      { id: 'repeat', label: 'Loop top 10 radio hits back-to-back', subtitle: 'Safe crowd filler', quality: 'mixed', outcomeText: 'Fine vibe, nothing too memorable.', skillDelta: 4, happinessDelta: 2 },
      { id: 'bangers', label: 'Drop 3am airhorns & max volume instantly', subtitle: 'Too aggressive too early', quality: 'bad', outcomeText: 'Guests complained their food plates were vibrating!', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_dj_headphone',
    kind: 'music_practice',
    musicDiscipline: 'dj',
    emoji: '🎛️',
    category: 'MUSIC · DJ MIXING',
    theme: 'music',
    title: 'Cueing Without Distraction',
    story: 'One side of your headphones cuts out right before the headline transition.',
    choices: [
      { id: 'mono', label: 'Use working ear + watch waveforms & phrasing', subtitle: 'Calm muscle memory', quality: 'great', outcomeText: 'Flawless rescue! Crowd never guessed gear broke.', skillDelta: 9, happinessDelta: 8, followersDelta: 25, viralChance: 0.14 },
      { id: 'simple_out', label: 'Fade down gently and restart next song', subtitle: 'Conservative recovery', quality: 'mixed', outcomeText: 'Avoided a clash, dipped tempo slightly.', skillDelta: 4, happinessDelta: 2 },
      { id: 'guess', label: 'Press play blind guessing where beat 1 is', subtitle: 'High risk off-beat', quality: 'bad', outcomeText: 'Beat clashed awkwardly for 8 painful seconds!', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_dj_memory',
    kind: 'music_practice',
    musicDiscipline: 'dj',
    emoji: '🧠',
    category: 'MUSIC · SET ORDER',
    theme: 'music',
    title: 'Headline Set Arc',
    story: 'Memorize your winning 4-stage DJ set energy curve before walking on stage.',
    memoryPrompt: {
      label: 'Set progression cue',
      tokens: 'WARMUP  ·  GROOVE  ·  PEAK  ·  ANTHEM',
    },
    choices: [
      { id: 'right', label: 'WARMUP → GROOVE → PEAK → ANTHEM', subtitle: 'Exact festival arc', quality: 'great', outcomeText: 'Textbook set flow — packed floor till closing!', skillDelta: 9, happinessDelta: 8, followersDelta: 35, viralChance: 0.16 },
      { id: 'wrong1', label: 'PEAK → WARMUP → ANTHEM → GROOVE', subtitle: 'Energy drops too fast', quality: 'bad', outcomeText: 'Crowd left after the opening track!', skillDelta: 2, happinessDelta: -5 },
      { id: 'wrong2', label: 'ANTHEM → GROOVE → PEAK → WARMUP', subtitle: 'Blew headline track first', quality: 'bad', outcomeText: 'Peaked too early — awkward quiet ending.', skillDelta: 2, happinessDelta: -5 },
    ],
  },

  // --- SONGWRITING (6) ---
  {
    id: 'mus_sw_love',
    kind: 'music_practice',
    musicDiscipline: 'songwriting',
    emoji: '✍️',
    category: 'MUSIC · SONGWRITING',
    theme: 'romance',
    title: 'Topic: Township Love',
    story: 'Writing a late-night love chorus everyone sings in the car. Pick the hook line with real replay power!',
    choices: [
      { id: 'hook1', label: '"Stay till the load shedding lights fade back on..."', subtitle: 'Relatable SA imagery + emotion', quality: 'great', outcomeText: 'Instant earworm! Shared your voice note and followers climbed!', skillDelta: 9, happinessDelta: 8, followersDelta: 60, viralChance: 0.3 },
      { id: 'hook2', label: '"Baby I love you every single day and night"', subtitle: 'Sweet, slightly cliché', quality: 'mixed', outcomeText: 'Cute hook, just heard it on a hundred tracks already.', skillDelta: 4, happinessDelta: 2 },
      { id: 'hook3', label: '"Hey girl text me back, okay cool, bye"', subtitle: 'Flat text-message lyric', quality: 'bad', outcomeText: 'Too flat — scrap paper straight to the bin.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sw_kasi',
    kind: 'music_practice',
    musicDiscipline: 'songwriting',
    emoji: '✍️',
    category: 'MUSIC · SONGWRITING',
    theme: 'music',
    title: 'Topic: Kasi Groove Story',
    story: 'Writing a Sunday kasi anthem for taxi ranks and braais. Pick the stickiest hook!',
    choices: [
      { id: 'kasi1', label: '"Smoke on the grill, speakers shaking the street!"', subtitle: 'Vivid South African picture', quality: 'great', outcomeText: 'FIRE hook! TikTok dance snippet potential!', skillDelta: 10, happinessDelta: 8, followersDelta: 85, viralChance: 0.35 },
      { id: 'kasi2', label: '"We outside having fun this weekend"', subtitle: 'Simple generic chorus', quality: 'mixed', outcomeText: 'Decent chant, needs sharper storytelling.', skillDelta: 4, happinessDelta: 2 },
      { id: 'kasi3', label: '"Nothing happening here, just sitting quietly"', subtitle: 'Zero groove energy', quality: 'bad', outcomeText: 'No bounce — crowd would skip right past it.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sw_hustle',
    kind: 'music_practice',
    musicDiscipline: 'songwriting',
    emoji: '✍️',
    category: 'MUSIC · SONGWRITING',
    theme: 'money',
    title: 'Topic: Hustle & Come-Up',
    story: 'You want an anthem every student, driver & hustler blasts on Monday morning at 6am.',
    choices: [
      { id: 'hustle1', label: '"Empty pocket yesterday, bigger dreams today — watch!"', subtitle: 'Hungry, honest & quotable', quality: 'great', outcomeText: 'Chills! That line belongs on a stadium chorus!', skillDelta: 10, happinessDelta: 8, followersDelta: 70, viralChance: 0.3 },
      { id: 'hustle2', label: '"I got lamborghinis and yachts and mansions"', subtitle: 'Sounds fake right now', quality: 'bad', outcomeText: 'Listeners could tell it felt cap — lost authenticity.', skillDelta: 2, happinessDelta: -5 },
      { id: 'hustle3', label: '"Working hard every day until Friday arrives"', subtitle: 'Relatable, slightly plain', quality: 'mixed', outcomeText: 'Solid draft — needs a punchier melody line.', skillDelta: 4, happinessDelta: 2 },
    ],
  },
  {
    id: 'mus_sw_bridge',
    kind: 'music_practice',
    musicDiscipline: 'songwriting',
    emoji: '📝',
    category: 'MUSIC · SONGWRITING',
    theme: 'music',
    title: 'Structure a Viral Track',
    story: 'Your 2-minute demo sounds too long before the chorus hits. How do you rearrange it?',
    choices: [
      { id: 'tight', label: 'Bring chorus in by 0:25 & trim dead intro bars', subtitle: 'Built for modern streams', quality: 'great', outcomeText: 'Much punchier! Replays jumped immediately.', skillDelta: 8, happinessDelta: 8, followersDelta: 45, viralChance: 0.2 },
      { id: 'keep', label: 'Keep a 50-second slow intro', subtitle: 'Risk losing skip-happy listeners', quality: 'mixed', outcomeText: 'Artistic, though tough for streaming discovery.', skillDelta: 4, happinessDelta: 2 },
      { id: 'no_chorus', label: 'Delete the chorus entirely for rambling bars', subtitle: 'No hook to remember', quality: 'bad', outcomeText: 'Nothing stuck in anyone’s head after listening.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sw_gospel',
    kind: 'music_practice',
    musicDiscipline: 'songwriting',
    emoji: '🙏',
    category: 'MUSIC · SONGWRITING',
    theme: 'music',
    title: 'Topic: Healing & Hope',
    story: 'Writing a song to lift people through a hard year. Which opening hits the heart deepest?',
    choices: [
      { id: 'hope1', label: '"Even in the dark valley, morning always finds my roof"', subtitle: 'Poetic & deeply moving', quality: 'great', outcomeText: 'Tears in the room! That line lingers long after.', skillDelta: 9, happinessDelta: 8, followersDelta: 55, viralChance: 0.22 },
      { id: 'hope2', label: '"Everything is totally fine, smile anyway"', subtitle: 'Feels rushed', quality: 'mixed', outcomeText: 'Nice sentiment, misses real honesty.', skillDelta: 4, happinessDelta: 2 },
      { id: 'hope3', label: '"Life is just stress, give up tomorrow"', subtitle: 'Draining vibe', quality: 'bad', outcomeText: 'Too bleak — missed the healing message completely.', skillDelta: 2, happinessDelta: -5 },
    ],
  },
  {
    id: 'mus_sw_title',
    kind: 'music_practice',
    musicDiscipline: 'songwriting',
    emoji: '📱',
    category: 'MUSIC · SONGWRITING',
    theme: 'music',
    title: 'Pick the Single Title',
    story: 'Your Amapiano demo is mixed and ready. Pick the title that pops on playlists!',
    choices: [
      { id: 't1', label: '"Kasi Sunrise (feat. Groove)"', subtitle: 'Crisp, vivid & easy to search', quality: 'great', outcomeText: 'Playlist curators love the vibe and name!', skillDelta: 8, happinessDelta: 8, followersDelta: 45, viralChance: 0.24 },
      { id: 't2', label: '"Untitled Beat v4 Final_Final"', subtitle: 'Looks unfinished', quality: 'bad', outcomeText: 'Nobody clicked a demo file name!', skillDelta: 2, happinessDelta: -5 },
      { id: 't3', label: '"My New Song 2026"', subtitle: 'Forgettable title', quality: 'mixed', outcomeText: 'Okay, though blends into thousands of uploads.', skillDelta: 4, happinessDelta: 2 },
    ],
  },
];

// ============================================================================
// 2. CHURCH VOLUNTEER / MINISTRY SCENARIOS (32 scenarios!)
//    16+ Volunteer (incl. Recruiting, Helping, Temptations!)
//    8 Lead Youth Group
//    8 Grow Congregation (Pastor)
// ============================================================================

export const MINISTRY_SCENARIOS: SpecialPathScenario[] = [
  // --- RECRUITING (4) ---
  {
    id: 'min_rec_gogo',
    kind: 'church_volunteer',
    emoji: '🚪',
    category: 'MINISTRY · OUTREACH',
    theme: 'family',
    title: 'Door-to-Door Recruiting',
    story: 'In the township, an old gogo sighs from her stoep: "I’ve heard all these church speeches before, child."',
    choices: [
      { id: 'invite', label: 'Listen with respect & invite her for Sunday tea', subtitle: 'Warm, no-pressure sincerity', quality: 'great', outcomeText: 'Gogo smiled warmly and brought two grandkids on Sunday!', faithDelta: 10, membersDelta: 6, happinessDelta: 6, karmaDelta: 8 },
      { id: 'pamphlet', label: 'Smile gently & leave a clean pamphlet', subtitle: 'Respectful low-key outreach', quality: 'mixed', outcomeText: 'She kept the pamphlet. Seeds planted patiently.', faithDelta: 4, membersDelta: 2, karmaDelta: 3 },
      { id: 'argue', label: 'Lecture her loudly about going to hell', subtitle: 'Pushy & disrespectful', quality: 'bad', outcomeText: 'Gogo slammed her gate and warned the whole street!', faithDelta: -6, membersDelta: -3, happinessDelta: -6, karmaDelta: -8 },
    ],
  },
  {
    id: 'min_rec_rank',
    kind: 'church_volunteer',
    emoji: '📢',
    category: 'MINISTRY · OUTREACH',
    theme: 'family',
    title: 'Taxi Rank Flyers',
    story: 'Morning rush at the rank — commuters are stressed and rushing for work.',
    choices: [
      { id: 'help_greet', label: 'Help carry a bag & wish them a blessed day', subtitle: 'Show kindness before preaching', quality: 'great', outcomeText: 'Commuters actually kept your flyers and respected the vibe!', faithDelta: 10, membersDelta: 7, happinessDelta: 6, karmaDelta: 7 },
      { id: 'quiet', label: 'Stand neatly handing flyers with a smile', subtitle: 'Polite standard outreach', quality: 'mixed', outcomeText: 'A few took them politely and kept walking.', faithDelta: 4, membersDelta: 3, karmaDelta: 2 },
      { id: 'block', label: 'Block the taxi queue yelling through a megaphone', subtitle: 'Angry commuters push back', quality: 'bad', outcomeText: 'Queue marshals chased you away cursing!', faithDelta: -5, membersDelta: -3, happinessDelta: -5, karmaDelta: -5 },
    ],
  },
  {
    id: 'min_rec_neighbor',
    kind: 'church_volunteer',
    emoji: '🏘️',
    category: 'MINISTRY · OUTREACH',
    theme: 'family',
    title: 'Skeptical Neighbour',
    story: 'Your neighbour says: "Churches just chase money. Why should I trust yours?"',
    choices: [
      { id: 'transparent', label: 'Invite him to the free food drive — no offering needed', subtitle: 'Actions speak louder', quality: 'great', outcomeText: 'He showed up amazed at the community work and joined!', faithDelta: 11, membersDelta: 6, happinessDelta: 7, karmaDelta: 8 },
      { id: 'shrug', label: 'Say "Fair enough, door is open anytime"', subtitle: 'Calm boundary', quality: 'mixed', outcomeText: 'He nodded neutrally without closing the door.', faithDelta: 4, membersDelta: 1, karmaDelta: 2 },
      { id: 'mock', label: 'Call him bitter and lost in front of neighbours', subtitle: 'Hostile reaction', quality: 'bad', outcomeText: 'Neighbour spread bad stories about your church!', faithDelta: -7, membersDelta: -4, happinessDelta: -6, karmaDelta: -7 },
    ],
  },
  {
    id: 'min_rec_rain',
    kind: 'church_volunteer',
    emoji: '🌧️',
    category: 'MINISTRY · OUTREACH',
    theme: 'family',
    title: 'Rainy Sunday Invite',
    story: 'Heavy drizzle keeps half the block indoors. Do you cancel outreach?',
    choices: [
      { id: 'umbrella', label: 'Walk neighbours with umbrellas to the hall', subtitle: 'Dedicated servant heart', quality: 'great', outcomeText: 'Whole row showed up grateful for your effort!', faithDelta: 12, membersDelta: 8, happinessDelta: 6, karmaDelta: 10 },
      { id: 'whatsapp', label: 'Send warm WhatsApp invites to the street group', subtitle: 'Dry smart alternative', quality: 'mixed', outcomeText: 'Two curious neighbours replied asking times.', faithDelta: 5, membersDelta: 2, karmaDelta: 3 },
      { id: 'sleep', label: 'Turn off alarm and nap all morning', subtitle: 'Skip completely', quality: 'bad', outcomeText: 'Attendance dipped — pastor noticed you vanished.', faithDelta: -6, membersDelta: -2, happinessDelta: 2, karmaDelta: -3 },
    ],
  },

  // --- HELPING & SERVICE (6) ---
  {
    id: 'min_hlp_groceries',
    kind: 'church_volunteer',
    emoji: '🛒',
    category: 'MINISTRY · SERVICE',
    theme: 'family',
    title: 'Heavy Groceries After Service',
    story: 'An elderly gogo struggles lifting 2 maize-meal bags down the stairs after church.',
    choices: [
      { id: 'carry', label: 'Carry her bags all the way to her gate', subtitle: 'Pure humility & kindness', quality: 'great', outcomeText: 'She blessed you tearfully and told the whole elders board!', faithDelta: 12, membersDelta: 4, happinessDelta: 8, karmaDelta: 10 },
      { id: 'taxi', label: 'Flag down a taxi & help load the boot', subtitle: 'Helpful & quick', quality: 'mixed', outcomeText: 'She got home safely thanking you warmly.', faithDelta: 6, membersDelta: 2, happinessDelta: 4, karmaDelta: 5 },
      { id: 'ignore', label: 'Pretend to check your phone & walk past', subtitle: 'Cold indifference', quality: 'bad', outcomeText: 'Two ushers saw you ignore her — heavy guilt & gossip.', faithDelta: -8, membersDelta: -2, happinessDelta: -5, karmaDelta: -8 },
    ],
  },
  {
    id: 'min_hlp_chairs',
    kind: 'church_volunteer',
    emoji: '🪑',
    category: 'MINISTRY · SERVICE',
    theme: 'family',
    title: '6am Chair Setup',
    story: 'Freezing 6am Saturday setup. 150 plastic chairs need stacking and the pastor is quietly watching.',
    choices: [
      { id: 'work', label: 'Roll sleeves up & align every row neatly', subtitle: 'Faithful in small things', quality: 'great', outcomeText: 'Pastor praised your consistency in front of leadership!', faithDelta: 12, membersDelta: 5, happinessDelta: 5, karmaDelta: 9 },
      { id: 'complain', label: 'Do half the rows while muttering loudly', subtitle: 'Grudging effort', quality: 'mixed', outcomeText: 'Got it done, though leadership sensed your mood.', faithDelta: 2, membersDelta: 1, happinessDelta: -2, karmaDelta: -1 },
      { id: 'hide', label: 'Hide inside the bathroom scrolling TikTok', subtitle: 'Lazy shortcut', quality: 'bad', outcomeText: 'Deacon caught you sitting inside! Major embarrassment.', faithDelta: -9, membersDelta: -2, happinessDelta: -6, karmaDelta: -7 },
    ],
  },
  {
    id: 'min_hlp_soup',
    kind: 'church_volunteer',
    emoji: '🍲',
    category: 'MINISTRY · SERVICE',
    theme: 'family',
    title: 'Last Plate in Soup Kitchen',
    story: 'Queue is still long and only ONE hot plate remains. A hungry kid stands right behind a loud regular.',
    choices: [
      { id: 'split', label: 'Share your own packed lunch so BOTH eat warm', subtitle: 'Sacrificial compassion', quality: 'great', outcomeText: 'Queue applauded softly — pure love moved hearts today!', faithDelta: 14, membersDelta: 7, happinessDelta: 9, karmaDelta: 12 },
      { id: 'kid', label: 'Give the last plate to the kid politely', subtitle: 'Fair care for vulnerable', quality: 'mixed', outcomeText: 'Kid smiled bright; you promised bread to the regular.', faithDelta: 7, membersDelta: 3, happinessDelta: 4, karmaDelta: 6 },
      { id: 'keep', label: 'Eat the last plate yourself before closing', subtitle: 'Selfish move', quality: 'bad', outcomeText: 'Families stared in disbelief — reputation took a hit.', faithDelta: -10, membersDelta: -4, happinessDelta: -7, karmaDelta: -10 },
    ],
  },
  {
    id: 'min_hlp_fight',
    kind: 'church_volunteer',
    emoji: '🚨',
    category: 'MINISTRY · SERVICE',
    theme: 'danger',
    title: 'Youth Fighting Outside Church',
    story: 'Two angry teens start shoving outside the church gate right as families walk in.',
    choices: [
      { id: 'peace', label: 'Step in calmly, separate them & listen to both', subtitle: 'Peacemaker courage', quality: 'great', outcomeText: 'Tempers cooled down — both apologized and came inside!', faithDelta: 12, membersDelta: 6, happinessDelta: 6, karmaDelta: 10 },
      { id: 'pastor', label: 'Quickly call the pastor & security elder', subtitle: 'Safe escalation', quality: 'mixed', outcomeText: 'Resolved safely without injury.', faithDelta: 5, membersDelta: 2, karmaDelta: 4 },
      { id: 'gossip', label: 'Film it on your phone laughing & gossiping', subtitle: 'Fuels drama', quality: 'bad', outcomeText: 'Video went viral making the church look terrible!', faithDelta: -11, membersDelta: -6, happinessDelta: -6, karmaDelta: -10 },
    ],
  },
  {
    id: 'min_hlp_mic',
    kind: 'church_volunteer',
    emoji: '🎙️',
    category: 'MINISTRY · SERVICE',
    theme: 'family',
    title: 'Dead PA Mic Before Worship',
    story: 'Five minutes to service and the main wireless microphone dies mid-soundcheck!',
    choices: [
      { id: 'fix', label: 'Swap spare batteries & cable calmly without panic', subtitle: 'Cool servant leadership', quality: 'great', outcomeText: 'Worship kicked off right on time — seamless morning!', faithDelta: 10, membersDelta: 4, happinessDelta: 6, karmaDelta: 6 },
      { id: 'sing_raw', label: 'Tell choir to project louder acoustic style', subtitle: 'Improvised backup', quality: 'mixed', outcomeText: 'A bit raw, still joyful and heartfelt.', faithDelta: 5, membersDelta: 2, happinessDelta: 3, karmaDelta: 3 },
      { id: 'blame', label: 'Blame the sound guy loud on stage', subtitle: 'Public embarrassment', quality: 'bad', outcomeText: 'Awkward tension killed the morning worship mood.', faithDelta: -7, membersDelta: -3, happinessDelta: -5, karmaDelta: -6 },
    ],
  },
  {
    id: 'min_hlp_elder',
    kind: 'church_volunteer',
    emoji: '🏥',
    category: 'MINISTRY · SERVICE',
    theme: 'family',
    title: 'Visit Sick Elder',
    story: 'Old Ntate Mokoena missed church three weeks sick at home and feels forgotten.',
    choices: [
      { id: 'visit', label: 'Drop by with soup, prayer & sit talking an hour', subtitle: 'True shepherd care', quality: 'great', outcomeText: 'He cried with joy — his whole family started attending!', faithDelta: 13, membersDelta: 6, happinessDelta: 8, karmaDelta: 11 },
      { id: 'call', label: 'Send a quick warm voice note praying for him', subtitle: 'Thoughtful remote check', quality: 'mixed', outcomeText: 'He appreciated hearing from you.', faithDelta: 5, membersDelta: 1, happinessDelta: 3, karmaDelta: 4 },
      { id: 'forget', label: 'Skip it saying "Someone else will visit"', subtitle: 'Neglect', quality: 'bad', outcomeText: 'Family felt abandoned and left the fellowship.', faithDelta: -8, membersDelta: -4, happinessDelta: -4, karmaDelta: -6 },
    ],
  },

  // --- FIGHTING TEMPTATIONS (6 core ministry scenes!) ---
  {
    id: 'min_tmp_party',
    kind: 'church_volunteer',
    emoji: '🎉',
    category: 'MINISTRY · TEMPTATION',
    theme: 'romance',
    title: 'Saturday Party Text',
    story: 'The girl/boy you like texts: "Come to the groove tonight, everyone is going!" Early Sunday duty starts at 7am.',
    choices: [
      { id: 'stay', label: 'Politely decline & sleep early for Sunday duty', subtitle: 'Faith +10 · Happiness -5', quality: 'great', outcomeText: 'Hard sacrifice, crystal conscience! Delivered amazing Sunday service.', faithDelta: 10, membersDelta: 4, happinessDelta: -5, karmaDelta: 8 },
      { id: 'early', label: 'Pop in for 1 hour with juice, leave before midnight', subtitle: 'Balanced discipline', quality: 'mixed', outcomeText: 'Kept your boundaries AND showed up fresh enough Sunday.', faithDelta: 3, membersDelta: 1, happinessDelta: 4, karmaDelta: 2 },
      { id: 'go', label: 'Party till 4am ignoring your Sunday alarm', subtitle: 'Faith -12 · Happiness +10', quality: 'bad', outcomeText: 'Wild night! Missed 7am church setup completely — huge disappointment.', faithDelta: -12, membersDelta: -4, happinessDelta: 10, karmaDelta: -8 },
    ],
  },
  {
    id: 'min_tmp_offering_bribe',
    kind: 'church_volunteer',
    emoji: '💵',
    category: 'MINISTRY · TEMPTATION',
    theme: 'money',
    title: 'Bribe to Hide Offering Theft',
    story: 'A corrupt deacon whispers: "Take R2,000 from the offering bag and sign off my sheet. Nobody checks!"',
    choices: [
      { id: 'refuse', label: 'Refuse firmly & report straight to senior elders', subtitle: 'Unbreakable integrity', quality: 'great', outcomeText: 'Exposed the theft cleanly! Congregation trusts you deeply.', faithDelta: 15, membersDelta: 8, happinessDelta: 6, karmaDelta: 15 },
      { id: 'quiet_no', label: 'Refuse silently & walk out without reporting', subtitle: 'Stay clean personally', quality: 'mixed', outcomeText: 'Your hands stayed clean, though the issue lingered.', faithDelta: 4, happinessDelta: -2, karmaDelta: 2 },
      { id: 'take', label: 'Pocket the R2,000 and sign off quietly', subtitle: '+R2,000 · Massive guilt & risk', quality: 'bad', outcomeText: 'Took dirty offering money. Heart heavy & rumours started swirling!', faithDelta: -18, membersDelta: -8, happinessDelta: -8, karmaDelta: -20, moneyDelta: 2000 },
    ],
  },
  {
    id: 'min_tmp_alcohol',
    kind: 'church_volunteer',
    emoji: '🍺',
    category: 'MINISTRY · TEMPTATION',
    theme: 'danger',
    title: '"Pastor Boy" Mocking at Chillas',
    story: 'Old friends laugh loud at the braai holding a cold bottle: "Ay Pastor boy! Take one sip, stop acting holy!"',
    choices: [
      { id: 'refuse', label: 'Smile calm, grab a Stoney & stay unbothered', subtitle: 'Stand strong without arrogance', quality: 'great', outcomeText: 'Friends secretly respected your spine — one even asked about church!', faithDelta: 11, membersDelta: 4, happinessDelta: 4, karmaDelta: 9 },
      { id: 'preach', label: 'Stand on a chair preaching hard at everyone', subtitle: 'Well-meant, pushes friends away', quality: 'mixed', outcomeText: 'Awkward silence at the braai, though your stance was clear.', faithDelta: 3, membersDelta: -1, happinessDelta: -4, karmaDelta: 2 },
      { id: 'drink', label: 'Give in and down shots to look cool', subtitle: 'Caves to peer pressure', quality: 'bad', outcomeText: 'Photos leaked to the WhatsApp group — huge Sunday embarrassment!', faithDelta: -13, membersDelta: -5, happinessDelta: -3, karmaDelta: -9 },
    ],
  },
  {
    id: 'min_tmp_tithe',
    kind: 'church_volunteer',
    emoji: '🪙',
    category: 'MINISTRY · TEMPTATION',
    theme: 'money',
    title: 'Envelope of Tithe Cash',
    story: 'You are broke and counting the cash tithe envelope alone. R1,200 sits neatly unsealed in your palm.',
    choices: [
      { id: 'seal', label: 'Log every single cent & hand it straight to treasurer', subtitle: 'Stewardship under pressure', quality: 'great', outcomeText: 'Peace in your chest! Treasurer rewarded your honesty with praise.', faithDelta: 14, membersDelta: 5, happinessDelta: 6, karmaDelta: 14 },
      { id: 'borrow', label: 'Tell yourself you’ll "borrow" R200 and replace it', subtitle: 'Slippery compromise', quality: 'bad', outcomeText: 'Shortfall spotted right away! Trust took a brutal hit.', faithDelta: -14, membersDelta: -6, happinessDelta: -7, karmaDelta: -14, moneyDelta: 200 },
      { id: 'keep', label: 'Pocket the R1,200 & blame a lost envelope', subtitle: '+R1,200 · Heavy corruption', quality: 'bad', outcomeText: 'Stole sacred money. Shame eats at you all week!', faithDelta: -20, membersDelta: -9, happinessDelta: -10, karmaDelta: -22, moneyDelta: 1200 },
    ],
  },
  {
    id: 'min_tmp_gossip',
    kind: 'church_volunteer',
    emoji: '🗣️',
    category: 'MINISTRY · TEMPTATION',
    theme: 'danger',
    title: "Gossip About Pastor's Wife",
    story: 'Two choir members pull you aside whispering nasty rumours about the pastor’s wife during tea break.',
    choices: [
      { id: 'shutdown', label: 'Shut it down gently: "Let’s not spread rumours here."', subtitle: 'Protects unity & peace', quality: 'great', outcomeText: 'Gossip stopped cold! Choir unity stayed rock solid.', faithDelta: 11, membersDelta: 5, happinessDelta: 5, karmaDelta: 9 },
      { id: 'walk', label: 'Walk away quietly saying nothing', subtitle: 'Avoids participating', quality: 'mixed', outcomeText: 'Kept your own mouth clean, rumour carried on without you.', faithDelta: 3, membersDelta: 0, karmaDelta: 2 },
      { id: 'spread', label: 'Add fuel & forward it in the WhatsApp group', subtitle: 'Causes church split drama', quality: 'bad', outcomeText: 'Ugly fight erupted! Half a row stopped coming to church.', faithDelta: -12, membersDelta: -7, happinessDelta: -7, karmaDelta: -12 },
    ],
  },
  {
    id: 'min_tmp_oil',
    kind: 'church_volunteer',
    emoji: '🫙',
    category: 'MINISTRY · TEMPTATION',
    theme: 'money',
    title: 'Fake "Miracle Oil" Pitch',
    story: 'A slick hustler pitches: "Sell R100 miracle water bottles outside church — we split 50/50!"',
    choices: [
      { id: 'refuse', label: 'Kick the scam off church grounds immediately', subtitle: 'Protect vulnerable members', quality: 'great', outcomeText: 'Congregation cheered your integrity and stood firm!', faithDelta: 13, membersDelta: 6, happinessDelta: 6, karmaDelta: 12 },
      { id: 'ignore', label: 'Say "Not my problem" and walk away', subtitle: 'Passive avoidance', quality: 'mixed', outcomeText: 'Avoided it, though two members got scammed outside.', faithDelta: 0, membersDelta: -2, karmaDelta: -2 },
      { id: 'split', label: 'Join in selling fake bottles (+R1,500)', subtitle: 'Exploits people’s faith', quality: 'bad', outcomeText: 'Caught on Facebook Live! Scandal hammered your church.', faithDelta: -18, membersDelta: -10, happinessDelta: -9, karmaDelta: -20, moneyDelta: 1500 },
    ],
  },
  {
    id: 'min_tmp_ex_fast',
    kind: 'church_volunteer',
    emoji: '📱',
    category: 'MINISTRY · TEMPTATION',
    theme: 'romance',
    title: 'Late-Night Ex Message',
    story: 'Midway through fasting week, your ex texts: "Come over tonight, I miss you." You feel lonely and weak.',
    choices: [
      { id: 'block', label: 'Reply kindly "In a new season" & put phone away', subtitle: 'Guard your peace & focus', quality: 'great', outcomeText: 'Woke up proud and centered for morning prayer!', faithDelta: 11, membersDelta: 2, happinessDelta: -2, karmaDelta: 8 },
      { id: 'chat', label: 'Chat for an hour catching up lightly', subtitle: 'Halfway compromise', quality: 'mixed', outcomeText: 'Didn’t go over, though sleep and focus dipped.', faithDelta: 1, happinessDelta: 3, karmaDelta: 0 },
      { id: 'go_over', label: 'Sneak over breaking your whole week of focus', subtitle: 'Gives in to temptation', quality: 'bad', outcomeText: 'Heavy regret hit the next morning — spirit drained.', faithDelta: -11, membersDelta: -2, happinessDelta: 4, karmaDelta: -6 },
    ],
  },
  {
    id: 'min_tmp_sneakers_tithe',
    kind: 'church_volunteer',
    emoji: '👟',
    category: 'MINISTRY · TEMPTATION',
    theme: 'money',
    title: 'New Drip vs Monthly Pledge',
    story: 'You promised R300 to the church building brick fund, then spot fresh sneakers on flash sale today.',
    choices: [
      { id: 'honour', label: 'Honour your brick-fund pledge first', subtitle: 'Integrity over flex', quality: 'great', outcomeText: 'Roof project hit target — your name went on the grateful roll!', faithDelta: 10, membersDelta: 4, happinessDelta: 4, karmaDelta: 9 },
      { id: 'half', label: 'Pay half now and promise the rest next month', subtitle: 'Practical stretch', quality: 'mixed', outcomeText: 'Treasurer nodded calmly, trust stayed mostly intact.', faithDelta: 3, membersDelta: 1, happinessDelta: 1, karmaDelta: 1 },
      { id: 'skip', label: 'Buy the sneakers & dodge the treasurer’s eyes', subtitle: 'Breaks your word', quality: 'bad', outcomeText: 'Awkward silence Sunday when everyone knew you dipped out.', faithDelta: -9, membersDelta: -3, happinessDelta: 5, karmaDelta: -7 },
    ],
  },
  {
    id: 'min_tmp_neighbour_curse',
    kind: 'church_volunteer',
    emoji: '😡',
    category: 'MINISTRY · TEMPTATION',
    theme: 'danger',
    title: 'Angry Neighbour Curses You',
    story: 'A furious neighbour storms onto the grass yelling insults about choir noise right before Sunday service.',
    choices: [
      { id: 'soft', label: 'Apologize humbly, lower amps & invite him for tea', subtitle: 'Soft answer turns anger', quality: 'great', outcomeText: 'His face softened instantly — he shook your hand smiling!', faithDelta: 13, membersDelta: 6, happinessDelta: 7, karmaDelta: 12 },
      { id: 'door', label: 'Close the church gate quietly saying nothing', subtitle: 'Avoids escalation', quality: 'mixed', outcomeText: 'He walked off muttering, tension remained.', faithDelta: 4, membersDelta: 0, karmaDelta: 2 },
      { id: 'curse_back', label: 'Curse him right back louder than the speakers', subtitle: 'Horrible witness', quality: 'bad', outcomeText: 'Visitors stared shocked and drove straight past the gate!', faithDelta: -14, membersDelta: -7, happinessDelta: -8, karmaDelta: -12 },
    ],
  },
  {
    id: 'min_hlp_lost_child',
    kind: 'church_volunteer',
    emoji: '🧸',
    category: 'MINISTRY · SERVICE',
    theme: 'family',
    title: 'Lost Child at the Gate',
    story: 'A frightened 5-year-old stands crying outside the church parking lot looking for her mom.',
    choices: [
      { id: 'reunite', label: 'Comfort her safely with an usher & announce mom', subtitle: 'Careful, warm protection', quality: 'great', outcomeText: 'Mom burst into grateful tears and her whole family joined!', faithDelta: 13, membersDelta: 8, happinessDelta: 9, karmaDelta: 12 },
      { id: 'security', label: 'Walk her straight to the security guard desk', subtitle: 'Safe quick handoff', quality: 'mixed', outcomeText: 'Mom found her safely ten minutes later.', faithDelta: 6, membersDelta: 3, happinessDelta: 4, karmaDelta: 5 },
      { id: 'leave', label: 'Assume someone else will handle it & walk inside', subtitle: 'Careless neglect', quality: 'bad', outcomeText: 'Elders were furious you walked past a crying child!', faithDelta: -12, membersDelta: -5, happinessDelta: -7, karmaDelta: -12 },
    ],
  },

  // --- LEAD YOUTH GROUP (6) ---
  {
    id: 'min_yth_phones',
    kind: 'church_youth',
    emoji: '📱',
    category: 'MINISTRY · YOUTH GROUP',
    theme: 'family',
    title: 'Youth Bored on Phones',
    story: 'Fifteen teens stare down at TikTok during Friday youth session. Zero attention on the lesson.',
    choices: [
      { id: 'soccer', label: 'Connect the lesson to a soccer team & rivalry story', subtitle: 'Real-life energy & humour', quality: 'great', outcomeText: 'Phones disappeared! Every teen stayed after asking questions!', faithDelta: 12, membersDelta: 14, happinessDelta: 8, karmaDelta: 8 },
      { id: 'music', label: 'Open with live Amapiano-gospel chorus & Q&A', subtitle: 'Meets teens in their world', quality: 'great', outcomeText: 'Electric energy! Teens invited their classmates next week!', faithDelta: 10, membersDelta: 12, happinessDelta: 7, karmaDelta: 7 },
      { id: 'strict', label: 'Confiscate phones shouting for 40 minutes straight', subtitle: 'Strict preaching', quality: 'bad', outcomeText: 'Teens rolled eyes and half skipped next Friday!', faithDelta: -6, membersDelta: -5, happinessDelta: -6, karmaDelta: -5 },
    ],
  },
  {
    id: 'min_yth_vape',
    kind: 'church_youth',
    emoji: '💨',
    category: 'MINISTRY · YOUTH GROUP',
    theme: 'danger',
    title: 'Teens Vaping Behind Hall',
    story: 'You catch three youth leaders secretly vaping behind the hall before prayer night.',
    choices: [
      { id: 'mentor', label: 'Talk honestly privately about peer pressure & trust', subtitle: 'Grace + accountability', quality: 'great', outcomeText: 'They opened up tearfully and thanked you for real care!', faithDelta: 11, membersDelta: 9, happinessDelta: 6, karmaDelta: 9 },
      { id: 'warn', label: 'Confiscate it with a stern quiet warning', subtitle: 'Firm boundary', quality: 'mixed', outcomeText: 'Stopped it tonight, a little awkward.', faithDelta: 5, membersDelta: 2, happinessDelta: 0, karmaDelta: 3 },
      { id: 'shame', label: 'Call their parents on speaker in front of everyone', subtitle: 'Public humiliation', quality: 'bad', outcomeText: 'All three quit youth group in shame.', faithDelta: -7, membersDelta: -7, happinessDelta: -6, karmaDelta: -7 },
    ],
  },
  {
    id: 'min_yth_exams',
    kind: 'church_youth',
    emoji: '📚',
    category: 'MINISTRY · YOUTH GROUP',
    theme: 'family',
    title: 'Matric Exam Panic',
    story: 'Half the youth group is freaking out before prelims, considering dropping out.',
    choices: [
      { id: 'study_night', label: 'Host a free study-and-prayer night with snacks', subtitle: 'Practical + spiritual support', quality: 'great', outcomeText: 'Huge turnout! Parents thanked you and joined Sunday service!', faithDelta: 13, membersDelta: 16, happinessDelta: 8, karmaDelta: 10 },
      { id: 'pray_only', label: 'Say a short prayer wishing them luck', subtitle: 'Encouraging, less practical', quality: 'mixed', outcomeText: 'Comforted a few anxious hearts.', faithDelta: 5, membersDelta: 4, happinessDelta: 3, karmaDelta: 3 },
      { id: 'dismiss', label: 'Tell them school stress is distracting from church', subtitle: 'Out of touch advice', quality: 'bad', outcomeText: 'Parents pulled their kids out angry!', faithDelta: -9, membersDelta: -8, happinessDelta: -7, karmaDelta: -8 },
    ],
  },
  {
    id: 'min_yth_talent',
    kind: 'church_youth',
    emoji: '🎤',
    category: 'MINISTRY · YOUTH GROUP',
    theme: 'music',
    title: 'Friday Talent Showcase',
    story: 'Youth want to host a safe open-mic night with poets, singers & dancers.',
    choices: [
      { id: 'host', label: 'Champion it & invite local neighbourhood families', subtitle: 'Creative safe space', quality: 'great', outcomeText: 'Hall packed out! 18 new visitors returned on Sunday!', faithDelta: 11, membersDelta: 18, happinessDelta: 9, karmaDelta: 8 },
      { id: 'small', label: 'Keep it small with just choir members', subtitle: 'Safe low-key night', quality: 'mixed', outcomeText: 'Pleasant evening with small steady growth.', faithDelta: 5, membersDelta: 5, happinessDelta: 4, karmaDelta: 3 },
      { id: 'ban', label: 'Ban all instruments calling them "worldly noise"', subtitle: 'Drives youth away', quality: 'bad', outcomeText: 'Youth left feeling unheard and unwelcome.', faithDelta: -7, membersDelta: -6, happinessDelta: -7, karmaDelta: -5 },
    ],
  },
  {
    id: 'min_yth_rival',
    kind: 'church_youth',
    emoji: '⚽',
    category: 'MINISTRY · YOUTH GROUP',
    theme: 'family',
    title: 'Youth Diski Tournament',
    story: 'Tempestuous match — two boys nearly trade punches over a foul call.',
    choices: [
      { id: 'calm', label: 'Pause match, cool tempers & talk sportsmanship', subtitle: 'Firm fair referee energy', quality: 'great', outcomeText: 'Boys shook hands and turned into close friends!', faithDelta: 10, membersDelta: 11, happinessDelta: 7, karmaDelta: 8 },
      { id: 'sub', label: 'Sub both out quietly till halftime', subtitle: 'Avoids bigger fight', quality: 'mixed', outcomeText: 'Match finished smoothly without drama.', faithDelta: 4, membersDelta: 4, happinessDelta: 2, karmaDelta: 3 },
      { id: 'side', label: 'Cheer your favourite boy to shove him back', subtitle: 'Sets awful example', quality: 'bad', outcomeText: 'Brawl broke out! Parents furious with leadership.', faithDelta: -11, membersDelta: -7, happinessDelta: -8, karmaDelta: -10 },
    ],
  },
  {
    id: 'min_yth_budget',
    kind: 'church_youth',
    emoji: '🏕️',
    category: 'MINISTRY · YOUTH GROUP',
    theme: 'money',
    title: 'Youth Camp Funds Short',
    story: 'Bus deposit for youth camp is R1,500 short and five teens can’t afford tickets.',
    choices: [
      { id: 'fundraise', label: 'Organize a Saturday car-wash fundraiser together', subtitle: 'Teaches teamwork & hustle', quality: 'great', outcomeText: 'Raised MORE than enough — zero teens left behind!', faithDelta: 12, membersDelta: 15, happinessDelta: 9, karmaDelta: 10 },
      { id: 'borrow', label: 'Delay camp 1 month to collect slowly', subtitle: 'Practical compromise', quality: 'mixed', outcomeText: 'Managed okay, a couple teens lost excitement.', faithDelta: 4, membersDelta: 3, happinessDelta: 1, karmaDelta: 2 },
      { id: 'cut_poor', label: 'Tell poorer teens to stay home', subtitle: 'Hurts community spirit', quality: 'bad', outcomeText: 'Deep hurt spread through the youth families.', faithDelta: -10, membersDelta: -9, happinessDelta: -8, karmaDelta: -10 },
    ],
  },

  // --- GROW CONGREGATION / PASTOR (6) ---
  {
    id: 'min_grw_loadshedding',
    kind: 'church_grow',
    emoji: '🕯️',
    category: 'MINISTRY · PASTOR',
    theme: 'emergency',
    title: 'Blackout Mid-Sermon',
    story: 'Right at the climax of your Sunday sermon, lights die and mics drop dead!',
    choices: [
      { id: 'acappella', label: 'Step onto the floor shouting warm & lead a hymn', subtitle: 'Unshakeable presence', quality: 'great', outcomeText: 'Electric spirit filled the hall! Visitors flocked back!', faithDelta: 12, membersDelta: 28, happinessDelta: 8, karmaDelta: 8 },
      { id: 'shorten', label: 'Wrap quickly with a closing prayer', subtitle: 'Respectful brief ending', quality: 'mixed', outcomeText: 'Members left calmly promising to return.', faithDelta: 4, membersDelta: 8, happinessDelta: 2, karmaDelta: 3 },
      { id: 'cancel', label: 'Complain bitterly about the city & cancel service', subtitle: 'Lost moment', quality: 'bad', outcomeText: 'Visitors shook heads and tried another church.', faithDelta: -6, membersDelta: -10, happinessDelta: -6, karmaDelta: -4 },
    ],
  },
  {
    id: 'min_grw_audit',
    kind: 'church_grow',
    emoji: '📊',
    category: 'MINISTRY · PASTOR',
    theme: 'money',
    title: 'Annual Offering Audit',
    story: 'Members ask openly: "Pastor, where is every rand of the building fund going?"',
    choices: [
      { id: 'open', label: 'Publish full audited receipts on the notice board', subtitle: 'Radical transparency', quality: 'great', outcomeText: 'Respect skyrocketed! Donations and membership surged!', faithDelta: 14, membersDelta: 32, happinessDelta: 8, karmaDelta: 14 },
      { id: 'summary', label: 'Give a broad verbal update next month', subtitle: 'Somewhat vague', quality: 'mixed', outcomeText: 'Most accepted it, a few stayed skeptical.', faithDelta: 3, membersDelta: 6, happinessDelta: 0, karmaDelta: 1 },
      { id: 'hide', label: 'Call questioning members "unfaithful rebels"', subtitle: 'Shady deflection', quality: 'bad', outcomeText: 'Trust collapsed — families walked out immediately!', faithDelta: -15, membersDelta: -22, happinessDelta: -9, karmaDelta: -14 },
    ],
  },
  {
    id: 'min_grw_choir',
    kind: 'church_grow',
    emoji: '🎵',
    category: 'MINISTRY · PASTOR',
    theme: 'music',
    title: 'Choir Leadership Split',
    story: 'Two talented worship leads threaten to split the choir over solo spots.',
    choices: [
      { id: 'mediate', label: 'Meet both privately, share rotation fairly & pray', subtitle: 'Wise shepherd peace', quality: 'great', outcomeText: 'Choir sang in killer harmony — Sunday packed out!', faithDelta: 11, membersDelta: 24, happinessDelta: 7, karmaDelta: 9 },
      { id: 'vote', label: 'Let the choir vote blindly', subtitle: 'Could deepen faction', quality: 'mixed', outcomeText: 'Resolved for now, minor resentment lingers.', faithDelta: 3, membersDelta: 6, happinessDelta: 0, karmaDelta: 1 },
      { id: 'fire', label: 'Expel the loudest one mid-service', subtitle: 'Public drama', quality: 'bad', outcomeText: 'Half the choir walked out in protest!', faithDelta: -10, membersDelta: -16, happinessDelta: -7, karmaDelta: -9 },
    ],
  },
  {
    id: 'min_grw_clinic',
    kind: 'church_grow',
    emoji: '🏥',
    category: 'MINISTRY · PASTOR',
    theme: 'family',
    title: 'Free Community Health Day',
    story: 'Local nurses offer free blood-pressure checks inside your church hall Saturday.',
    choices: [
      { id: 'host', label: 'Open doors wide with free tea & sandwiches', subtitle: 'Serve the whole ward', quality: 'great', outcomeText: 'Over 100 residents came — huge goodwill and growth!', faithDelta: 13, membersDelta: 35, happinessDelta: 9, karmaDelta: 12 },
      { id: 'rent', label: 'Charge a small venue cleaning fee', subtitle: 'Covers costs only', quality: 'mixed', outcomeText: 'Solid turnout, less warm buzz.', faithDelta: 4, membersDelta: 9, happinessDelta: 2, karmaDelta: 2 },
      { id: 'decline', label: 'Decline saying the hall is only for Sundays', subtitle: 'Missed blessing', quality: 'bad', outcomeText: 'Neighbourhood called the church cold and closed.', faithDelta: -7, membersDelta: -10, happinessDelta: -5, karmaDelta: -6 },
    ],
  },
  {
    id: 'min_grw_tv',
    kind: 'church_grow',
    emoji: '📺',
    category: 'MINISTRY · PASTOR',
    theme: 'money',
    title: 'TV Revival Slot Offer',
    story: 'A local gospel channel offers a Sunday broadcast slot if you stay true to your message.',
    choices: [
      { id: 'authentic', label: 'Accept & preach practical hope without gimmicks', subtitle: 'Sustainable integrity', quality: 'great', outcomeText: 'Viewers flooded in from three provinces!', faithDelta: 12, membersDelta: 38, happinessDelta: 8, karmaDelta: 10 },
      { id: 'test', label: 'Start with a small YouTube livestream first', subtitle: 'Budget-smart growth', quality: 'mixed', outcomeText: 'Steady online viewers joined weekly.', faithDelta: 6, membersDelta: 14, happinessDelta: 5, karmaDelta: 4 },
      { id: 'scam_push', label: 'Shout fake "send R500 for instant car" promises', subtitle: 'Exploitative TV hype', quality: 'bad', outcomeText: 'Broadcasting complaint hit your church hard!', faithDelta: -18, membersDelta: -25, happinessDelta: -9, karmaDelta: -18 },
    ],
  },
  {
    id: 'min_grw_elder',
    kind: 'church_grow',
    emoji: '🤝',
    category: 'MINISTRY · PASTOR',
    theme: 'family',
    title: 'Newcomers Feeling Left Out',
    story: 'First-time visitors say cliques sit together ignoring anyone new after service.',
    choices: [
      { id: 'welcome', label: 'Launch a warm welcome team & Sunday coffee corner', subtitle: 'Make every visitor family', quality: 'great', outcomeText: 'Visitor return rate doubled overnight!', faithDelta: 11, membersDelta: 30, happinessDelta: 8, karmaDelta: 9 },
      { id: 'announce', label: 'Mention friendliness briefly from the pulpit', subtitle: 'Mild nudge', quality: 'mixed', outcomeText: 'Helped a little for a week or two.', faithDelta: 4, membersDelta: 8, happinessDelta: 2, karmaDelta: 2 },
      { id: 'ignore', label: 'Say "Real members will find their own seat"', subtitle: 'Unwelcoming attitude', quality: 'bad', outcomeText: 'New visitors never walked back in.', faithDelta: -8, membersDelta: -14, happinessDelta: -5, karmaDelta: -6 },
    ],
  },
];

// ============================================================================
// 3. SOCCER TRY OUT SCENARIOS (6 interactive drills!)
// ============================================================================

export const SOCCER_TRYOUT_SCENARIOS: SpecialPathScenario[] = [
  {
    id: 'soc_try_shooting',
    kind: 'soccer_tryout',
    emoji: '⚽',
    category: 'SPORT · SOCCER TRY OUT',
    theme: 'work',
    title: 'Shooting Drill Sequence',
    story: 'Coach blows whistle shouting: "Keeper is diving early low-right! One touch, pick your placement!"',
    choices: [
      { id: 'top_left', label: 'Side-foot curl into top-left corner', subtitle: 'Composure & placement', quality: 'great', outcomeText: 'TOP BINS! Coach tapped his clipboard nodding impressed!', soccerGoalBonus: 2, soccerTrainBonus: 2, happinessDelta: 8 },
      { id: 'power', label: 'Blast straight through the middle', subtitle: 'Pure power gamble', quality: 'mixed', outcomeText: 'Keeper parried it wide — decent power, needs placement.', soccerGoalBonus: 1, soccerTrainBonus: 1, happinessDelta: 2 },
      { id: 'low_right', label: 'Roll it soft straight to the low-right corner', subtitle: 'Keeper already diving there', quality: 'bad', outcomeText: 'Easy smothered save! Coach shouted "Eyes up next time!"', soccerTrainBonus: 1, happinessDelta: -5 },
    ],
  },
  {
    id: 'soc_try_1v1',
    kind: 'soccer_tryout',
    emoji: '🥅',
    category: 'SPORT · SOCCER TRY OUT',
    theme: 'work',
    title: '1v1 vs Sweeper Keeper',
    story: 'You sprint clear past the last defender. Keeper charges straight off the line closing angles fast!',
    choices: [
      { id: 'dink', label: 'Feint shot, step past & slot into open net', subtitle: 'Ice-cold footwork', quality: 'great', outcomeText: 'Left the keeper on the turf! Whole sideline erupted!', soccerGoalBonus: 3, soccerTrainBonus: 2, happinessDelta: 9 },
      { id: 'early', label: 'Hit an early low shot aiming far post', subtitle: 'Safe quick finish', quality: 'mixed', outcomeText: 'Clipped the post and bounced out — close!', soccerGoalBonus: 1, soccerTrainBonus: 1, happinessDelta: 2 },
      { id: 'dribble_slow', label: 'Try flashy step-overs waiting too long', subtitle: 'Let defenders recover', quality: 'bad', outcomeText: 'Defender cleared cleanly! Coach groaned loud.', soccerTrainBonus: 1, happinessDelta: -5 },
    ],
  },
  {
    id: 'soc_try_memory',
    kind: 'soccer_tryout',
    emoji: '🧠',
    category: 'SPORT · TACTICAL DRILL',
    theme: 'work',
    title: 'Coach Passing Combination',
    story: 'Memorize the coach’s 4-pass attacking triangle before running the drill!',
    memoryPrompt: {
      label: 'Tactical sequence',
      tokens: 'CHECK  ·  PASS  ·  OVERLAP  ·  CROSS',
    },
    choices: [
      { id: 'right', label: 'CHECK → PASS → OVERLAP → CROSS', subtitle: 'Exact wing drill', quality: 'great', outcomeText: 'Textbook football IQ! Coach moved you to the A-bibs!', soccerGoalBonus: 2, soccerTrainBonus: 3, happinessDelta: 8 },
      { id: 'wrong1', label: 'CHECK → OVERLAP → PASS → CROSS', subtitle: 'Too early on run', quality: 'bad', outcomeText: 'Caught offside! Coach yelled "Reset from the cone!"', soccerTrainBonus: 1, happinessDelta: -5 },
      { id: 'wrong2', label: 'CROSS → PASS → CHECK → OVERLAP', subtitle: 'Backwards sequence', quality: 'bad', outcomeText: 'Completely lost the shape — tough rep.', soccerTrainBonus: 1, happinessDelta: -5 },
    ],
  },
  {
    id: 'soc_try_penalty',
    kind: 'soccer_tryout',
    emoji: '🎯',
    category: 'SPORT · SOCCER TRY OUT',
    theme: 'emergency',
    title: 'Trial-Ending Penalty Kick',
    story: 'Last kick of the session. Scouts line the fence watching silently. Heart hammering in your chest.',
    choices: [
      { id: 'calm', label: 'Slow breath, watch keeper’s hips, bury high left', subtitle: 'Composed precision', quality: 'great', outcomeText: 'Net rippled hard! Scout scribbled your name underlined twice!', soccerGoalBonus: 3, soccerTrainBonus: 2, happinessDelta: 10 },
      { id: 'panenka', label: 'Risk a cheeky Panenka chip down the middle', subtitle: 'Wild risk', quality: 'bad', outcomeText: 'Keeper didn’t budge and caught it with one hand! Coach glared.', soccerTrainBonus: 1, happinessDelta: -6 },
      { id: 'hard_low', label: 'Drive hard low aiming near the post', subtitle: 'Solid strike', quality: 'mixed', outcomeText: 'Keeper got fingertips to it, almost snuck in!', soccerGoalBonus: 1, soccerTrainBonus: 1, happinessDelta: 3 },
    ],
  },
  {
    id: 'soc_try_fitness',
    kind: 'soccer_tryout',
    emoji: '🏃',
    category: 'SPORT · SOCCER TRY OUT',
    theme: 'work',
    title: 'Beep Test — Final Minute',
    story: 'Legs burning like fire on level 11. Half the trialists already dropped hands on knees.',
    choices: [
      { id: 'push', label: 'Control breathing, pump arms & hit every cone on beep', subtitle: 'Elite stamina grit', quality: 'great', outcomeText: 'Finished top 3 out of 40 players! Respect earned!', soccerGoalBonus: 1, soccerTrainBonus: 3, happinessDelta: 8 },
      { id: 'jog', label: 'Pace gently conserving gas for the match', subtitle: 'Balanced finish', quality: 'mixed', outcomeText: 'Passed comfortably in the middle pack.', soccerTrainBonus: 2, happinessDelta: 3 },
      { id: 'walk', label: 'Drop out walking off complaining about heat', subtitle: 'Looks mentally soft', quality: 'bad', outcomeText: 'Coach shook his head marking you down.', soccerTrainBonus: 0, happinessDelta: -6 },
    ],
  },
  {
    id: 'soc_try_press',
    kind: 'soccer_tryout',
    emoji: '🗣️',
    category: 'SPORT · SOCCER TRY OUT',
    theme: 'work',
    title: 'Counter-Attack Decision',
    story: 'You win possession at halfway: striker screams through middle, winger sprints free on the left.',
    choices: [
      { id: 'through', label: 'Slide a weighted pass into the winger’s stride', subtitle: 'Smart team vision', quality: 'great', outcomeText: 'Assist led straight to a goal! Coach yelled "BEAUTIFUL!"', soccerGoalBonus: 2, soccerTrainBonus: 2, happinessDelta: 8 },
      { id: 'safe_back', label: 'Reset safely back to centre-back', subtitle: 'Safe possession', quality: 'mixed', outcomeText: 'Kept the ball, though missed the fast break.', soccerTrainBonus: 1, happinessDelta: 2 },
      { id: 'shoot_half', label: 'Hack a wild shot from the halfway line', subtitle: 'Selfish hero ball', quality: 'bad', outcomeText: 'Ball sailed over the fence! Teammates threw arms up.', soccerTrainBonus: 0, happinessDelta: -5 },
    ],
  },
];

// ============================================================================
// PICKERS (Never repeat lastScenarioId twice in a row!)
// ============================================================================

function pickNonRepeating(
  pool: SpecialPathScenario[],
  lastScenarioId?: string | null,
  rng: () => number = Math.random
): SpecialPathScenario {
  const filtered = pool.length > 1 && lastScenarioId
    ? pool.filter((s) => s.id !== lastScenarioId)
    : pool;
  const chosen = filtered[Math.floor(rng() * filtered.length)] ?? pool[0];
  return {
    ...chosen,
    choices: shuffleArray(chosen.choices, rng),
  };
}

export function pickMusicPracticeScenario(
  discipline: MusicDiscipline,
  lastScenarioId?: string | null,
  rng: () => number = Math.random
): SpecialPathScenario {
  const pool = MUSIC_PRACTICE_SCENARIOS.filter((s) => s.musicDiscipline === discipline);
  return pickNonRepeating(pool, lastScenarioId, rng);
}

export function pickMinistryScenario(
  action: 'volunteer' | 'lead_youth' | 'grow_church',
  lastScenarioId?: string | null,
  rng: () => number = Math.random
): SpecialPathScenario {
  const kind: SpecialPathKind =
    action === 'volunteer'
      ? 'church_volunteer'
      : action === 'lead_youth'
      ? 'church_youth'
      : 'church_grow';
  const pool = MINISTRY_SCENARIOS.filter((s) => s.kind === kind);
  return pickNonRepeating(pool, lastScenarioId, rng);
}

export function pickSoccerTryOutScenario(
  lastScenarioId?: string | null,
  rng: () => number = Math.random
): SpecialPathScenario {
  return pickNonRepeating(SOCCER_TRYOUT_SCENARIOS, lastScenarioId, rng);
}

export function computeChoiceOutcomeSummary(choice: SceneChoiceDef): string[] {
  const chips: string[] = [];
  if (choice.skillDelta) {
    chips.push(`Music Skill ${choice.skillDelta > 0 ? '+' : ''}${choice.skillDelta}%`);
  }
  if (choice.faithDelta) {
    chips.push(`Faith ${choice.faithDelta > 0 ? '+' : ''}${choice.faithDelta}%`);
  }
  if (choice.membersDelta) {
    chips.push(`Members ${choice.membersDelta > 0 ? '+' : ''}${choice.membersDelta}`);
  }
  if (choice.happinessDelta) {
    chips.push(`Happiness ${choice.happinessDelta > 0 ? '+' : ''}${choice.happinessDelta}`);
  }
  if (choice.karmaDelta) {
    chips.push(`Karma ${choice.karmaDelta > 0 ? '+' : ''}${choice.karmaDelta}`);
  }
  if (choice.followersDelta) {
    chips.push(`Followers +${choice.followersDelta}`);
  }
  if (choice.moneyDelta) {
    chips.push(`${choice.moneyDelta > 0 ? '+' : ''}R${choice.moneyDelta.toLocaleString('en-ZA')}`);
  }
  if (choice.soccerGoalBonus) {
    chips.push(`Goals +${choice.soccerGoalBonus}`);
  }
  if (choice.soccerTrainBonus) {
    chips.push(`Training +${choice.soccerTrainBonus}`);
  }
  return chips;
}
