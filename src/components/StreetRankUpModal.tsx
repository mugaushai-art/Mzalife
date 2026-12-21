import React from 'react';
import { X } from 'lucide-react';
import type { StreetRankDef } from '../game/criminalCompany';

interface StreetRankUpModalProps {
  rank: StreetRankDef;
  onClose: () => void;
}

const CONFETTI = [
  { left: '8%', top: '12%', bg: '#FACC15', rot: '18deg', delay: '0s' },
  { left: '18%', top: '6%', bg: '#22C55E', rot: '-24deg', delay: '0.1s' },
  { left: '30%', top: '16%', bg: '#EF4444', rot: '35deg', delay: '0.05s' },
  { left: '44%', top: '8%', bg: '#3B82F6', rot: '-12deg', delay: '0.15s' },
  { left: '58%', top: '14%', bg: '#FACC15', rot: '28deg', delay: '0.08s' },
  { left: '72%', top: '7%', bg: '#22C55E', rot: '-30deg', delay: '0.12s' },
  { left: '86%', top: '15%', bg: '#FFFFFF', rot: '22deg', delay: '0.03s' },
  { left: '14%', top: '28%', bg: '#3B82F6', rot: '-18deg', delay: '0.18s' },
  { left: '82%', top: '29%', bg: '#EF4444', rot: '16deg', delay: '0.2s' },
];

export const StreetRankUpModal: React.FC<StreetRankUpModalProps> = ({ rank, onClose }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Rank Up to ${rank.title}`}
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[88%] max-w-[340px] rounded-[12px] bg-white border-2 border-[#FACC15] text-[#000000] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Confetti Header */}
        <div className="relative bg-[#111827] text-white px-3 py-4 text-center overflow-hidden">
          {CONFETTI.map((c, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="absolute w-2 h-3 rounded-[1px] animate-bounce pointer-events-none opacity-90"
              style={{
                left: c.left,
                top: c.top,
                backgroundColor: c.bg,
                transform: `rotate(${c.rot})`,
                animationDelay: c.delay,
              }}
            />
          ))}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center z-10"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="relative z-10 text-2xl leading-none mb-1">🎉</div>
          <div className="relative z-10 text-[11px] font-black uppercase tracking-widest text-[#FACC15]">
            RANK UP!
          </div>
          <h3 className="relative z-10 text-[18px] font-black tracking-tight text-white mt-0.5">
            {rank.title.toUpperCase()}
          </h3>
          <div className="relative z-10 text-[11px] text-white/75">
            Rank {rank.level}/5 • Street Hustler
          </div>
        </div>

        <div className="p-3 space-y-2.5 bg-white">
          <div className="text-[12px] font-bold text-[#0A1931]">
            Unlocked at {rank.title}:
          </div>
          <ul className="space-y-1.5">
            {rank.unlockHighlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[12.5px] font-semibold text-[#111827] bg-amber-50 border border-amber-200 rounded-[8px] px-2.5 py-1.5"
              >
                <span className="shrink-0">✅</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onClose}
            className="w-full h-[40px] rounded-[8px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13px] font-black"
          >
            Let&apos;s Run It!
          </button>
        </div>
      </div>
    </div>
  );
};
