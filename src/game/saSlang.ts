export type GameLanguageMode = 'en_sa' | 'en_simple';

export const LANGUAGE_STORAGE_KEY = 'mzansilife_language_mode_v1';

export interface SlangGlossaryEntry {
  term: string;
  meaning: string;
  shortHint: string;
}

export const SA_SLANG_GLOSSARY: SlangGlossaryEntry[] = [
  { term: 'Spaza', meaning: 'Spaza = corner shop', shortHint: 'corner shop' },
  { term: 'Kota', meaning: 'Kota = township sandwich (bunny-chow style)', shortHint: 'sandwich' },
  { term: 'Groove', meaning: 'Groove = party / club night', shortHint: 'party' },
  { term: 'Braai', meaning: 'Braai = South African BBQ', shortHint: 'BBQ' },
  { term: 'Mzansi', meaning: 'Mzansi = South Africa', shortHint: 'South Africa' },
  { term: 'Joburg', meaning: 'Joburg = Johannesburg (biggest city in SA)', shortHint: 'Johannesburg' },
  { term: 'Jozi', meaning: 'Jozi = nickname for Johannesburg', shortHint: 'Johannesburg' },
  { term: 'Kasi', meaning: 'Kasi = township neighbourhood', shortHint: 'township' },
  { term: 'Bakkie', meaning: 'Bakkie = pickup truck', shortHint: 'pickup truck' },
  { term: 'Robot', meaning: 'Robot = traffic light', shortHint: 'traffic light' },
  { term: 'Shebeen', meaning: 'Shebeen = neighbourhood tavern / bar', shortHint: 'tavern' },
  { term: 'Quantum', meaning: 'Quantum = Toyota minibus taxi', shortHint: 'minibus taxi' },
  { term: 'Sangoma', meaning: 'Sangoma = traditional African healer', shortHint: 'traditional healer' },
  { term: 'Indumba', meaning: 'Indumba = traditional healer’s hut', shortHint: 'healer hut' },
  { term: 'Ukuthwasa', meaning: 'Ukuthwasa = healer training / initiation', shortHint: 'healer training' },
  { term: 'Muthi', meaning: 'Muthi = traditional herbal medicine', shortHint: 'herbal medicine' },
  { term: 'Amapiano', meaning: 'Amapiano = hit South African dance music', shortHint: 'SA dance music' },
  { term: 'SAPS', meaning: 'SAPS = South African Police Service', shortHint: 'SA Police' },
  { term: 'Matric', meaning: 'Matric = final Grade 12 high school exam', shortHint: 'final school exam' },
  { term: 'load shedding', meaning: 'Load shedding = scheduled power cuts', shortHint: 'power cuts' },
  { term: 'Load shedding', meaning: 'Load shedding = scheduled power cuts', shortHint: 'power cuts' },
  { term: 'Eish', meaning: 'Eish = oh no / wow / frustration', shortHint: 'oh no' },
  { term: 'Bafana Bafana', meaning: 'Bafana Bafana = South Africa’s national soccer team', shortHint: 'SA national team' },
  { term: 'cooldrink', meaning: 'Cooldrink = soda (slang for a small bribe)', shortHint: 'bribe / soda' },
];

export const FEATURED_SLANG_CHIPS: SlangGlossaryEntry[] = SA_SLANG_GLOSSARY.filter((e) =>
  ['Spaza', 'Kota', 'Groove', 'Mzansi', 'Braai', 'Load shedding', 'Sangoma', 'SAPS'].includes(e.term)
);

export function loadLanguageMode(): GameLanguageMode {
  try {
    const raw = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return raw === 'en_simple' ? 'en_simple' : 'en_sa';
  } catch {
    return 'en_sa';
  }
}

export function saveLanguageMode(mode: GameLanguageMode): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage errors
  }
}

export function findSlangMeaning(term: string): SlangGlossaryEntry | undefined {
  const lower = term.toLowerCase();
  return SA_SLANG_GLOSSARY.find((e) => e.term.toLowerCase() === lower);
}
