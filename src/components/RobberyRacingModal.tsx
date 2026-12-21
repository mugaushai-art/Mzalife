import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  formatRand,
  PLAYER_ROBBERIES,
  PlayerRobberyDef,
  SimState,
  SPEED_RACING_EVENTS,
  SpeedRaceDef,
} from '../game/mylife';

interface RobberyRacingModalProps {
  sim: SimState;
  initialTab?: 'robbery' | 'racing';
  onRob: (robbery: PlayerRobberyDef) => void;
  onRace: (race: SpeedRaceDef) => void;
  onClose: () => void;
}

export const RobberyRacingModal: React.FC<RobberyRacingModalProps> = ({
  sim,
  initialTab = 'robbery',
  onRob,
  onRace,
  onClose,
}) => {
  const [tab, setTab] = useState<'robbery' | 'racing'>(initialTab);
  const hasCar = (sim.ownedCars?.length ?? 0) > 0 || (sim.ownedAssets?.car ?? 0) > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Crime and Speed Racing"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[17px] font-bold tracking-tight">
                {tab === 'robbery' ? '🥷 Street Robberies' : '🏎️ SA Speed Racing'}
              </h2>
              <p className="text-[11px] text-white/60">
                Cash: <span className="text-[#4ADE80] font-mono font-bold">{formatRand(sim.money)}</span> ·
                Street Cred: <span className="text-amber-300 font-bold">{sim.streetCred ?? 10}%</span>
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
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
            <button
              type="button"
              onClick={() => setTab('robbery')}
              className={`py-1.5 rounded-full text-xs font-bold transition-colors ${
                tab === 'robbery' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
              }`}
            >
              🥷 Robberies
            </button>
            <button
              type="button"
              onClick={() => setTab('racing')}
              className={`py-1.5 rounded-full text-xs font-bold transition-colors ${
                tab === 'racing' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
              }`}
            >
              🏎️ Speed Racing
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 divide-y divide-white/10 journal-scroll">
          {tab === 'robbery' ? (
            <>
              <div className="pb-2.5 text-[11px] text-amber-300/90">
                🚨 All robberies carry a 50% SAPS trigger risk. Failed attempts start a turn-based street fight!
              </div>
              {PLAYER_ROBBERIES.map((rob) => {
                const locked = sim.age < rob.minAge;
                return (
                  <div key={rob.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span>{rob.emoji}</span>
                        <span className="text-sm font-bold">{rob.title}</span>
                      </div>
                      <p className="text-[11.5px] text-white/70">{rob.description}</p>
                      <div className="text-[11px] font-mono flex flex-wrap gap-2 pt-0.5">
                        <span className="text-[#4ADE80]">
                          {formatRand(rob.cashMin)}–{formatRand(rob.cashMax)}
                        </span>
                        <span className="text-amber-300">{Math.round(rob.successRate * 100)}% success</span>
                        <span className="text-red-300">{rob.copChance}% SAPS</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={locked || Boolean(sim.prison?.inPrison)}
                      onClick={() => onRob(rob)}
                      className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold shrink-0 ${
                        locked || sim.prison?.inPrison
                          ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                          : 'bg-red-500 text-white hover:bg-red-400'
                      }`}
                    >
                      {locked ? `Age ${rob.minAge}+` : 'Hit'}
                    </button>
                  </div>
                );
              })}
            </>
          ) : (
            <>
              <div className="pb-2.5 text-[11px] text-white/65">
                {hasCar
                  ? '🚗 Car ready in garage — underground & track races unlocked!'
                  : '⚠️ Underground street sprints require owning a car in Assets (Kyalami/Drift still allow rentals).'}
              </div>
              {SPEED_RACING_EVENTS.map((race) => {
                const ageLocked = sim.age < race.minAge;
                const carLocked = race.isIllegalStreet && !hasCar;
                const noCash = sim.money < race.entryCost;
                const disabled = ageLocked || carLocked || noCash;
                return (
                  <div key={race.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span>{race.emoji}</span>
                        <span className="text-sm font-bold">{race.title}</span>
                      </div>
                      <p className="text-[11.5px] text-white/70">{race.description}</p>
                      <div className="text-[11px] font-mono flex flex-wrap gap-2 pt-0.5">
                        <span className="text-white/80">Entry: {formatRand(race.entryCost)}</span>
                        <span className="text-[#4ADE80]">
                          Prize: {formatRand(race.prizeMin)}–{formatRand(race.prizeMax)}
                        </span>
                        {race.copChance > 0 && <span className="text-amber-300">{race.copChance}% SAPS</span>}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onRace(race)}
                      className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold shrink-0 ${
                        disabled
                          ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                          : 'bg-white text-black hover:bg-white/90'
                      }`}
                    >
                      {ageLocked ? `Age ${race.minAge}+` : carLocked ? 'Need Car' : 'Race'}
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
