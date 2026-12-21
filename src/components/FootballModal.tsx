import React from 'react';
import { X } from 'lucide-react';
import { formatRand, SimState } from '../game/mylife';

interface FootballModalProps {
  sim: SimState;
  onWatchMatch: (venue: 'stadium' | 'shebeen') => void;
  onPlayFootball: () => void;
  onClose: () => void;
}

export const FootballModal: React.FC<FootballModalProps> = ({
  sim,
  onWatchMatch,
  onPlayFootball,
  onClose,
}) => {
  const skill = sim.footballSkill ?? 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SA Football Hub"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-bold tracking-tight">⚽ SA Football (PSL & Pitch)</h2>
            <p className="text-[11px] text-white/60">
              Watch Chiefs, Pirates & Sundowns or train for a PSL Pro Scout!
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white flex items-center justify-center shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-3.5 journal-scroll">
          {/* Player Football Skill */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/12 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">⚽ Your Football Skill</span>
              <span className="font-mono font-bold text-[#4ADE80]">{skill}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                style={{ width: `${Math.max(3, skill)}%` }}
              />
            </div>
            {sim.scoutedForPro ? (
              <div className="text-xs font-bold text-amber-300">
                🌟 PSL Scout Spotted You! Pro Soccer Player unlocks in Jobs at Age 18!
              </div>
            ) : (
              <div className="text-[11px] text-white/65">
                Train regularly from Age 14+ so a PSL Scout spots your talent!
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={sim.age < 6 || Boolean(sim.prison?.inPrison)}
            onClick={onPlayFootball}
            className={`w-full p-3.5 rounded-2xl border text-left transition-colors ${
              sim.age < 6 || sim.prison?.inPrison
                ? 'bg-white/5 border-white/10 text-white/35 cursor-not-allowed'
                : 'bg-[#22C55E]/20 hover:bg-[#22C55E]/30 border-[#4ADE80]/45'
            }`}
          >
            <div className="text-sm font-bold">🏃 Play Football Match & Training</div>
            <div className="text-[11px] text-white/75 mt-0.5">
              +10 Health, +5 Smarts, +10 Happiness & +10% Skill (Scout chance!)
            </div>
          </button>

          <div className="pt-1 text-[11px] font-bold uppercase tracking-wider text-white/55">
            Watch Live Match (Fan Fight / TikTok Viral Risk!)
          </div>

          <button
            type="button"
            disabled={sim.money < 200 || Boolean(sim.prison?.inPrison)}
            onClick={() => onWatchMatch('stadium')}
            className={`w-full p-3.5 rounded-2xl border text-left transition-colors ${
              sim.money < 200 || sim.prison?.inPrison
                ? 'bg-white/5 border-white/10 text-white/35 cursor-not-allowed'
                : 'bg-white/10 hover:bg-white/20 border-white/20'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">🏟️ Watch at Stadium (FNB / Loftus)</span>
              <span className="text-xs font-mono font-bold text-[#4ADE80]">{formatRand(200)}</span>
            </div>
            <div className="text-[11px] text-white/70 mt-0.5">
              Massive vibes! Win = +40 Happy total, Loss = +0 net · 40% Fan Fight event!
            </div>
          </button>

          <button
            type="button"
            disabled={Boolean(sim.prison?.inPrison)}
            onClick={() => onWatchMatch('shebeen')}
            className="w-full p-3.5 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/20 text-left transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">📺 Watch at Shebeen / Home</span>
              <span className="text-xs font-mono font-bold text-[#4ADE80]">Free</span>
            </div>
            <div className="text-[11px] text-white/70 mt-0.5">
              Shouting at the TV with neighbours · Win = +25 Happy, Loss = +2 net
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
