import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  computeDynamicClassId,
  formatRand,
  getDynamicClassMeta,
  getLivingPlace,
  getMoveOutCost,
  LIVING_PLACES,
  LivingPlaceDef,
  LivingPlaceId,
  SimState,
} from '../game/mylife';

interface LivingModalProps {
  sim: SimState;
  onSelectPlace: (placeId: LivingPlaceId, confirmDebt?: boolean) => void;
  onHostParty: () => void;
  onOpenHome?: () => void;
  onOpenTuckShop?: () => void;
  onClose: () => void;
}

export const LivingModal: React.FC<LivingModalProps> = ({
  sim,
  onSelectPlace,
  onHostParty,
  onOpenHome,
  onOpenTuckShop,
  onClose,
}) => {
  const [pendingDebtPlace, setPendingDebtPlace] = useState<LivingPlaceDef | null>(null);

  const currentPlace = getLivingPlace(sim.livingPlaceId);
  const dynClassId =
    sim.dynamicClass ??
    computeDynamicClassId({
      money: sim.money,
      livingPlaceId: sim.livingPlaceId,
      monthlySalary: sim.job?.monthlySalary ?? 0,
      ownedHousesCount: sim.ownedHouses?.length ?? 0,
    });
  const dynClass = getDynamicClassMeta(dynClassId);
  const isRichEligible =
    dynClassId === 'RICH' || dynClassId === 'MILLIONAIRE' || sim.money >= 200_000;
  const selectablePlaces = LIVING_PLACES.filter((p) => p.selectable);
  const warnings = sim.evictionWarnings ?? 0;

  const handleChoose = (place: LivingPlaceDef) => {
    if (sim.age < 18) return;
    if (place.richOnly && !isRichEligible) return;
    if (place.id === currentPlace.id) return;
    const moveCost = getMoveOutCost(place);
    if (place.isOwnPlace) {
      if (sim.money < moveCost) return;
      onSelectPlace(place.id, false);
      return;
    }
    if (place.monthlyRent > 0 && sim.money < place.monthlyRent) {
      setPendingDebtPlace(place);
      return;
    }
    onSelectPlace(place.id, false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Living and Housing"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[17px] font-bold tracking-tight">🏠 Living & Housing</h2>
              <p className="text-[11px] text-white/65">
                Cash:{' '}
                <span
                  className={`font-mono font-bold ${
                    sim.money < 0 ? 'text-[#F87171]' : 'text-[#4ADE80]'
                  }`}
                >
                  {formatRand(sim.money)}
                </span>{' '}
                · Class: <span className={`font-bold ${dynClass.colorDark}`}>{dynClass.label}</span>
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

          <div className="rounded-2xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[10.5px] uppercase tracking-wider text-white/50 font-semibold">
                Current Living Status
              </div>
              <div className="text-sm font-bold truncate">
                {currentPlace.emoji} {currentPlace.name}
              </div>
              <div className="text-[11px] text-white/65">
                {currentPlace.monthlyRent === 0
                  ? 'R0/month'
                  : `${formatRand(currentPlace.monthlyRent)}/month rent`}
                {sim.job && currentPlace.monthlyRent > 0 && sim.job.monthlySalary >= currentPlace.monthlyRent
                  ? ' · 💼 Job covers rent!'
                  : ''}
              </div>
            </div>
            {currentPlace.id === 'shared_flat' && sim.age >= 18 && (
              <button
                type="button"
                onClick={onHostParty}
                className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-white text-black hover:bg-white/90 shrink-0"
              >
                🎉 Party (-R300)
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {onOpenHome && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenHome();
                }}
                className="min-h-[40px] rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-extrabold"
              >
                🏠 Go Home / My Stash
              </button>
            )}
            {onOpenTuckShop && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTuckShop();
                }}
                className="min-h-[40px] rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-extrabold px-2 leading-tight"
              >
                🏪 Tuck Shop / Spaza - Down The Road
              </button>
            )}
          </div>

          {(warnings > 0 || sim.jobLossEvictionPending) && (
            <div className="rounded-xl bg-red-500/15 border border-red-400/35 px-3 py-2 text-[11px] text-red-200 space-y-0.5">
              {warnings > 0 && (
                <div className="font-bold">⚠️ Eviction Warnings: {warnings}/3 (3 = Homeless!)</div>
              )}
              {sim.jobLossEvictionPending && (
                <div>🚨 Lost your job! Find income fast or landlord will evict you!</div>
              )}
            </div>
          )}
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 divide-y divide-white/10 journal-scroll">
          {pendingDebtPlace && (
            <div className="mb-3 rounded-2xl bg-amber-500/15 border border-amber-300/40 p-3.5 space-y-2.5">
              <div className="text-xs font-bold text-amber-200">
                ⚠️ You cannot afford this! You will go into debt!
              </div>
              <p className="text-[11.5px] text-white/80">
                Moving into <span className="font-bold">{pendingDebtPlace.name}</span> costs{' '}
                <span className="font-mono font-bold">{formatRand(pendingDebtPlace.monthlyRent)}/mo</span>.
                Your balance will drop below R0, Happiness will drop, and the landlord will issue an eviction warning.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = pendingDebtPlace;
                    setPendingDebtPlace(null);
                    onSelectPlace(target.id, true);
                  }}
                  className="py-2 px-3 rounded-full text-xs font-bold bg-amber-400 text-black hover:bg-amber-300"
                >
                  Move In (Debt)
                </button>
                <button
                  type="button"
                  onClick={() => setPendingDebtPlace(null)}
                  className="py-2 px-3 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {sim.age < 18 ? (
            <div className="py-8 text-center space-y-1.5">
              <div className="text-2xl">🏡</div>
              <p className="text-sm font-bold">Living with Parents - Free (Age 0–18)</p>
              <p className="text-xs text-white/60">
                When you graduate high school at Age 18, your parents will decide whether you pay R500/mo or move out!
              </p>
            </div>
          ) : (
            selectablePlaces.map((place) => {
              const isCurrent =
                place.id === currentPlace.id ||
                (place.id === 'parents_paid' &&
                  (currentPlace.id === 'parents_free' || currentPlace.id === 'parents_paid'));
              const lockedRich = Boolean(place.richOnly && !isRichEligible);
              const moveCost = getMoveOutCost(place);
              const cantAffordMoveOut = Boolean(place.isOwnPlace && sim.money < moveCost);
              const cantAfford = place.isOwnPlace
                ? cantAffordMoveOut
                : place.monthlyRent > 0 && sim.money < place.monthlyRent;

              return (
                <div
                  key={place.id}
                  className={`py-3 flex items-center justify-between gap-3 ${
                    lockedRich ? 'opacity-50' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span>{place.emoji}</span>
                      <span className="text-sm font-bold">{place.name}</span>
                      {place.richOnly && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 font-bold">
                          Rich Only
                        </span>
                      )}
                      {isCurrent && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-200 font-bold">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-[11.5px] text-white/70">{place.tagline}</p>
                    <div className="text-[11px] font-mono flex flex-wrap gap-2.5 pt-0.5">
                      <span
                        className={`font-bold ${
                          place.monthlyRent === 0
                            ? 'text-white/70'
                            : cantAfford
                            ? 'text-amber-300'
                            : 'text-[#4ADE80]'
                        }`}
                      >
                        {place.monthlyRent === 0 ? 'R0/mo' : `${formatRand(place.monthlyRent)}/mo`}
                      </span>
                      {place.isOwnPlace && place.deposit > 0 && (
                        <span className="text-white/70">
                          Deposit {formatRand(place.deposit)} + Rent {formatRand(place.monthlyRent)} ={' '}
                          <span className={cantAffordMoveOut ? 'text-red-300 font-bold' : 'text-emerald-300 font-bold'}>
                            {formatRand(moveCost)}
                          </span>
                        </span>
                      )}
                      {cantAffordMoveOut && !lockedRich && !isCurrent && (
                        <span className="text-red-300 font-bold">
                          You need {formatRand(moveCost)} to move out
                        </span>
                      )}
                      {!place.isOwnPlace && cantAfford && !lockedRich && !isCurrent && (
                        <span className="text-amber-300">⚠️ Debt risk</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isCurrent || lockedRich || cantAffordMoveOut}
                    onClick={() => handleChoose(place)}
                    className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold shrink-0 ${
                      isCurrent || lockedRich || cantAffordMoveOut
                        ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                        : cantAfford
                        ? 'bg-amber-400/20 border border-amber-300/45 text-amber-200 hover:bg-amber-400/30'
                        : 'bg-white text-black hover:bg-white/90'
                    }`}
                  >
                    {isCurrent
                      ? 'Living'
                      : lockedRich
                      ? 'Locked'
                      : place.isOwnPlace
                      ? cantAffordMoveOut
                        ? `Need ${formatRand(moveCost)}`
                        : 'MOVE OUT'
                      : 'Move In'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
