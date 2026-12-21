import React, { useState } from 'react';
import { GameLanguageMode, SA_SLANG_GLOSSARY, SlangGlossaryEntry } from '../game/saSlang';

interface SlangTooltipProps {
  entry: SlangGlossaryEntry;
  darkSurface?: boolean;
}

export const SlangTooltipBadge: React.FC<SlangTooltipProps> = ({ entry, darkSurface = true }) => {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex items-center align-middle mx-0.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        onBlur={() => setOpen(false)}
        title={entry.meaning}
        aria-label={entry.meaning}
        className={`inline-flex items-center justify-center w-[15px] h-[15px] rounded-full text-[9.5px] font-black leading-none border transition-colors ${
          darkSurface
            ? 'bg-amber-400/20 border-amber-400/55 text-[#FACC15] hover:bg-amber-400/35'
            : 'bg-blue-600/10 border-blue-600/40 text-blue-700 hover:bg-blue-600/20'
        }`}
      >
        ?
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-50 whitespace-nowrap rounded-lg bg-[#0F172A] text-white border border-[#FACC15]/50 px-2.5 py-1 text-[10.5px] font-bold shadow-xl pointer-events-none"
        >
          {entry.meaning}
        </span>
      )}
    </span>
  );
};

// Build sorted regex matching longest SA slang terms first
const SORTED_ENTRIES = [...SA_SLANG_GLOSSARY].sort((a, b) => b.term.length - a.term.length);
const ESCAPED_TERMS = SORTED_ENTRIES.map((e) => e.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const SLANG_REGEX = new RegExp(`\\b(${ESCAPED_TERMS.join('|')})\\b`, 'gi');

function lookupEntry(matched: string): SlangGlossaryEntry | undefined {
  const lower = matched.toLowerCase();
  return SORTED_ENTRIES.find((e) => e.term.toLowerCase() === lower);
}

interface SlangTextProps {
  text: string;
  languageMode: GameLanguageMode;
  darkSurface?: boolean;
  highlightName?: string | null;
  highlightClassName?: string;
}

/**
 * Keeps ALL authentic South African slang intact, adds small `(?)` tooltips
 * explaining terms (e.g. "Spaza = corner shop", "Kota = sandwich", "Groove = party"),
 * and in `en_simple` mode shows short inline English hints next to each slang word.
 */
export const SlangText: React.FC<SlangTextProps> = ({
  text,
  languageMode,
  darkSurface = false,
  highlightName,
  highlightClassName = 'font-black text-[#FACC15]',
}) => {
  const renderHighlighted = (chunk: string, keyPrefix: string) => {
    if (!highlightName) return chunk;
    const parts = chunk.split(highlightName);
    if (parts.length <= 1) return chunk;
    return parts.map((p, idx) => (
      <React.Fragment key={`${keyPrefix}_${idx}`}>
        {p}
        {idx < parts.length - 1 && <span className={highlightClassName}>{highlightName}</span>}
      </React.Fragment>
    ));
  };

  const nodes: React.ReactNode[] = [];
  const seenInLine = new Set<string>();
  let lastIndex = 0;

  SLANG_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = SLANG_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`t_${lastIndex}`}>
          {renderHighlighted(text.slice(lastIndex, match.index), `h_${lastIndex}`)}
        </React.Fragment>
      );
    }

    const rawWord = match[0];
    const entry = lookupEntry(rawWord);
    const key = rawWord.toLowerCase();
    nodes.push(
      <span key={`s_${match.index}`} className="inline">
        {rawWord}
        {entry && !seenInLine.has(key) && (
          <>
            {languageMode === 'en_simple' && (
              <span
                className={`text-[11px] font-semibold italic ml-0.5 ${
                  darkSurface ? 'text-[#FACC15]/80' : 'text-blue-700/80'
                }`}
              >
                ({entry.shortHint})
              </span>
            )}
            <SlangTooltipBadge entry={entry} darkSurface={darkSurface} />
          </>
        )}
      </span>
    );
    seenInLine.add(key);
    lastIndex = match.index + rawWord.length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`t_end`}>
        {renderHighlighted(text.slice(lastIndex), 'h_end')}
      </React.Fragment>
    );
  }

  return <>{nodes}</>;
};
