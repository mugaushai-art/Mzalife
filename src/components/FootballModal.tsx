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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[92dvh] rounded-[16px] bg-[#0F1115] border border-[#2A2E38] shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white"
      >
        <header className="sticky top-0 z-20 shrink-0 px-4 py-3.5 border-b border-[#2A2E38] bg-[#0F1115] flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-[20px] font-bold tracking-tight leading-[1.25] whitespace-normal break-words">
              ⚽ SA Football (PSL &amp; Pitch)
            </h2>
            <p className="text-[13px] text-[#9AA3B2] tabular-nums leading-[1.35] mt-0.5 whitespace-normal break-words">
              Age {sim.age} · Wallet:{' '}
              <span className="text-[#22C55E] font-semibold">{formatRand(sim.money)}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-11 h-11 rounded-full bg-[#1A1D24] hover:bg-[#242833] border border-[#2A2E38] text-white flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="mz-modal-scroll flex flex-col gap-3">
          {/* Player Football Skill */}
          <div className="mz-card list-item m-0 border-[#22C55E]/40">
            <div className="flex items-center justify-between gap-2 text-[15px] leading-[1.4]">
              <span className="font-semibold whitespace-normal break-words min-w-0">
                ⚽ Your Football Skill
              </span>
              <span className="font-mono font-bold text-[#22C55E] shrink-0 text-right tabular-nums">
                {skill}%
              </span>
            </div>
            <div className="h-[6px] my-3 w-full rounded-full bg-[#0F1115] border border-[#2A2E38] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#22C55E]"
                style={{ width: `${Math.max(3, skill)}%` }}
              />
            </div>
            {sim.scoutedForPro ? (
              <div className="text-[13px] font-semibold text-[#FACC15] leading-[1.4] whitespace-normal break-words">
                🌟 PSL Scout Spotted You! Pro Soccer Player unlocks in Jobs at Age 18!
              </div>
            ) : (
              <div className="text-[13px] text-[#9AA3B2] leading-[1.4] whitespace-normal break-words">
                Train regularly from Age 14+ so a PSL Scout spots your talent!
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={sim.age < 6 || Boolean(sim.prison?.inPrison)}
            onClick={onPlayFootball}
            className={`mz-card list-item m-0 text-left transition-colors ${
              sim.age < 6 || sim.prison?.inPrison
                ? 'cursor-not-allowed'
                : 'border-[#22C55E]/60 hover:bg-[#21252F]'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className={`text-[15px] font-semibold leading-[1.4] whitespace-normal break-words ${sim.age < 6 || sim.prison?.inPrison ? 'text-[#9AA3B2]' : 'text-white'}`}>
                  🏃 Play Football Match &amp; Training
                </div>
                <div className="text-[13px] text-[#9AA3B2] mt-1 leading-[1.4] whitespace-normal break-words">
                  +10 Health, +5 Smarts, +10 Happiness &amp; +10% Skill (Scout chance!)
                </div>
              </div>
              <span
                className={`shrink-0 min-w-[76px] h-[40px] px-4 rounded-full flex items-center justify-center text-[13px] font-bold ${
                  sim.age < 6 || sim.prison?.inPrison
                    ? 'bg-[#2A2E38] text-[#9AA3B2]'
                    : 'bg-[#22C55E] text-black'
                }`}
              >
                Play
              </span>
            </div>
          </button>

          <div className="mt-3 text-[16px] font-bold text-white leading-[1.35] whitespace-normal break-words">
            Watch Live Match (Fan Fight / TikTok Viral Risk!)
          </div>

          <button
            type="button"
            disabled={sim.money < 200 || Boolean(sim.prison?.inPrison)}
            onClick={() => onWatchMatch('stadium')}
            className={`mz-row list-item m-0 text-left w-full transition-colors ${
              sim.money < 200 || sim.prison?.inPrison
                ? 'cursor-not-allowed'
                : 'hover:bg-[#21252F]'
            }`}
          >
            <div className="flex-1 min-w-0">
              <div className={`text-[15px] font-semibold leading-[1.4] whitespace-normal break-words ${sim.money < 200 || sim.prison?.inPrison ? 'text-[#9AA3B2]' : 'text-white'}`}>
                🏟️ Watch at Stadium (FNB / Loftus)
              </div>
              <div className="text-[13px] text-[#9AA3B2] mt-1 leading-[1.4] whitespace-normal break-words">
                Massive vibes! Win = +40 Happy total, Loss = +0 net · 40% Fan Fight event!
              </div>
              <div className="text-[13px] font-semibold text-[#22C55E] mt-1 tabular-nums">
                {formatRand(200)}
              </div>
            </div>
            <span
              className={`shrink-0 min-w-[76px] h-[40px] px-4 rounded-full flex items-center justify-center text-[13px] font-bold ${
                sim.money < 200 || sim.prison?.inPrison
                  ? 'bg-[#2A2E38] text-[#9AA3B2]'
                  : 'bg-[#22C55E] text-black'
              }`}
            >
              Watch
            </span>
          </button>

          <button
            type="button"
            disabled={Boolean(sim.prison?.inPrison)}
            onClick={() => onWatchMatch('shebeen')}
            className="mz-row list-item m-0 text-left w-full hover:bg-[#21252F] transition-colors disabled:cursor-not-allowed"
          >
            <div className="flex-1 min-w-0">
              <div className={`text-[15px] font-semibold leading-[1.4] whitespace-normal break-words ${sim.prison?.inPrison ? 'text-[#9AA3B2]' : 'text-white'}`}>
                📺 Watch at Shebeen / Home
              </div>
              <div className="text-[13px] text-[#9AA3B2] mt-1 leading-[1.4] whitespace-normal break-words">
                Shouting at the TV with neighbours · Win = +25 Happy, Loss = +2 net
              </div>
              <div className="text-[13px] font-semibold text-[#22C55E] mt-1">Free</div>
            </div>
            <span className={`shrink-0 min-w-[76px] h-[40px] px-4 rounded-full flex items-center justify-center text-[13px] font-bold ${sim.prison?.inPrison ? 'bg-[#2A2E38] text-[#9AA3B2]' : 'bg-[#22C55E] text-black'}`}>
              Watch
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
