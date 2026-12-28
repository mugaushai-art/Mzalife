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
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[92dvh] rounded-[16px] bg-[#0F1115] border border-[#2A2E38] flex flex-col overflow-hidden text-white"
      >
        <header className="sticky top-0 z-20 shrink-0 px-4 pt-4 pb-3 border-b border-[#2A2E38] bg-[#0F1115]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="text-[20px] font-bold tracking-tight leading-[1.3] whitespace-normal break-words">
                {tab === 'robbery' ? '🥷 Street Robberies' : '🏎️ SA Speed Racing'}
              </h2>
              <p className="text-[13px] text-[#9AA3B2] leading-[1.4] mt-1 tabular-nums whitespace-normal break-words">
                Age {sim.age} · Cash{' '}
                <span className="text-[#22C55E] font-semibold">{formatRand(sim.money)}</span> · Cred{' '}
                <span className="text-amber-300 font-semibold">{sim.streetCred ?? 10}%</span>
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
          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#1A1D24] p-1 rounded-full border border-[#2A2E38] mt-3">
            <button
              type="button"
              onClick={() => setTab('robbery')}
              className={`min-h-[40px] rounded-full text-[13px] font-bold transition-colors ${
                tab === 'robbery'
                  ? 'bg-white text-black'
                  : 'bg-transparent text-[#9AA3B2] hover:text-white'
              }`}
            >
              Robberies
            </button>
            <button
              type="button"
              onClick={() => setTab('racing')}
              className={`min-h-[40px] rounded-full text-[13px] font-bold transition-colors ${
                tab === 'racing'
                  ? 'bg-white text-black'
                  : 'bg-transparent text-[#9AA3B2] hover:text-white'
              }`}
            >
              Speed Racing
            </button>
          </div>
        </header>

        <div className="mz-modal-scroll flex flex-col gap-3">
          {tab === 'robbery' ? (
            <>
              <div className="list-item relative block w-full shrink-0 min-h-fit px-4 py-3 rounded-[14px] bg-[#1A1D24] border border-[#EF4444]/40 text-[13px] text-[#FCA5A5] leading-[1.4] whitespace-normal break-words">
                🚨 All robberies carry a 50% SAPS trigger risk. Failed attempts start a turn-based street fight!
              </div>
              {PLAYER_ROBBERIES.map((rob) => {
                const locked = sim.age < rob.minAge;
                const disabled = locked || Boolean(sim.prison?.inPrison);
                return (
                  <div
                    key={rob.id}
                    className="list-item relative flex items-center gap-3 w-full shrink-0 min-h-fit p-4 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-semibold text-white leading-[1.4] whitespace-normal break-words">
                        {rob.emoji} {rob.title}
                      </div>
                      <p className="text-[13px] text-[#9AA3B2] mt-1 leading-[1.4] whitespace-normal break-words">
                        {rob.description}
                      </p>
                      <div className="text-[13px] font-medium tabular-nums mt-2 leading-[1.5]">
                        <div className="text-[#22C55E]">
                          Payout: {formatRand(rob.cashMin)}–{formatRand(rob.cashMax)}
                        </div>
                        <div className="text-[#FACC15]">
                          Success: {Math.round(rob.successRate * 100)}%
                        </div>
                        <div className="text-[#EF4444]">
                          SAPS Risk: {rob.copChance}%
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onRob(rob)}
                      className={`shrink-0 min-w-[76px] h-[40px] px-4 rounded-full text-[13px] font-bold transition-colors ${
                        disabled
                          ? 'bg-[#2A2E38] text-[#9AA3B2] cursor-not-allowed'
                          : 'bg-[#EF4444] hover:bg-[#DC2626] text-white'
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
              <div className="list-item relative block w-full shrink-0 min-h-fit px-4 py-3 rounded-[14px] bg-[#1A1D24] border border-[#2A2E38] text-[13px] text-[#9AA3B2] leading-[1.4] whitespace-normal break-words">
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
                  <div
                    key={race.id}
                    className="list-item relative flex items-center gap-3 w-full shrink-0 min-h-fit p-4 rounded-[16px] bg-[#1A1D24] border border-[#2A2E38]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-semibold text-white leading-[1.4] whitespace-normal break-words">
                        {race.emoji} {race.title}
                      </div>
                      <p className="text-[13px] text-[#9AA3B2] mt-1 leading-[1.4] whitespace-normal break-words">
                        {race.description}
                      </p>
                      <div className="text-[13px] font-medium tabular-nums mt-2 leading-[1.5]">
                        <div className="text-white">
                          Entry: {formatRand(race.entryCost)}
                        </div>
                        <div className="text-[#22C55E]">
                          Prize: {formatRand(race.prizeMin)}–{formatRand(race.prizeMax)}
                        </div>
                        {race.copChance > 0 && (
                          <div className="text-[#EF4444]">
                            SAPS Risk: {race.copChance}%
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onRace(race)}
                      className={`shrink-0 min-w-[82px] h-[40px] px-4 rounded-full text-[13px] font-bold transition-colors ${
                        disabled
                          ? 'bg-[#2A2E38] text-[#9AA3B2] cursor-not-allowed'
                          : 'bg-[#EF4444] hover:bg-[#DC2626] text-white'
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
