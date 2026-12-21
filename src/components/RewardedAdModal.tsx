import React, { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import {
  AdPlacementType,
  MAX_REWARDED_ADS_PER_DAY,
  PlayerRegionCode,
  runMediationAuction,
} from '../game/adsMediation';

interface RewardedAdModalProps {
  placement: Extract<AdPlacementType, 'rewarded_revive' | 'rewarded_cash_5000'>;
  region: PlayerRegionCode;
  remainingBeforeWatch: number;
  onComplete: () => void;
  onCancel: () => void;
}

const AD_DURATION_SECONDS = 5;

export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  placement,
  region,
  remainingBeforeWatch,
  onComplete,
  onCancel,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(AD_DURATION_SECONDS);
  const [finished, setFinished] = useState(false);

  const auction = useMemo(
    () => runMediationAuction(region, placement),
    [region, placement]
  );

  useEffect(() => {
    if (secondsLeft <= 0) {
      setFinished(true);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const rewardLabel =
    placement === 'rewarded_revive'
      ? 'Revive & Undo Death'
      : '+R5,000 Cash Bonus';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rewarded Ad"
      className="fixed inset-0 z-[95] bg-black/95 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-sm rounded-3xl bg-[#11141C] border border-white/15 text-white overflow-hidden shadow-2xl flex flex-col">
        {/* Top bar */}
        <header className="px-4 py-3 bg-[#181C27] border-b border-white/10 flex items-center justify-between gap-2">
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-300">
            Sponsored · Rewarded Ad
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10.5px] font-bold text-white/60 tabular-nums">
              {remainingBeforeWatch}/{MAX_REWARDED_ADS_PER_DAY} left today
            </span>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close ad"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Ad creative area */}
        <div className="p-6 text-center space-y-4">
          <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-emerald-500/30 border border-white/15 flex items-center justify-center text-5xl">
            {auction.creative.emoji}
          </div>

          <div className="space-y-1">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-300">
              {auction.creative.sponsor}
            </div>
            <h3 className="text-lg font-black leading-tight">{auction.creative.headline}</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              {auction.creative.description}
            </p>
          </div>

          <div className="rounded-2xl bg-black/40 border border-white/10 p-3 text-left space-y-1.5">
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="text-white/55 font-semibold">Mediation Winner</span>
              <span className="font-black text-[#FACC15]">{auction.winner.networkName}</span>
            </div>
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="text-white/55 font-semibold">Geo Target</span>
              <span className="font-bold text-white/85">
                {auction.isOverseasGeoTargeted
                  ? `${auction.region} · Global Ad Only`
                  : 'ZA · Local & Global'}
              </span>
            </div>
            <div className="pt-1 border-t border-white/10 flex flex-wrap gap-1.5">
              {auction.allBids.map((b) => (
                <span
                  key={b.networkId}
                  className={`text-[9.5px] px-1.5 py-0.5 rounded font-bold ${
                    b.networkId === auction.winner.networkId
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                      : 'bg-white/5 text-white/45'
                  }`}
                >
                  {b.networkName}
                </span>
              ))}
            </div>
          </div>

          {/* Countdown bar */}
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FACC15] to-[#22C55E] transition-all duration-700"
                style={{
                  width: `${Math.round(((AD_DURATION_SECONDS - secondsLeft) / AD_DURATION_SECONDS) * 100)}%`,
                }}
              />
            </div>
            <div className="text-[11px] font-bold text-white/70">
              {finished ? `Ready! Claim ${rewardLabel}` : `Reward unlocks in ${secondsLeft}s…`}
            </div>
          </div>

          {finished ? (
            <button
              type="button"
              onClick={onComplete}
              className="w-full min-h-[46px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-black uppercase tracking-wide shadow-lg"
            >
              Claim {rewardLabel}
            </button>
          ) : (
            <button
              type="button"
              onClick={onCancel}
              className="w-full min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white/75 text-xs font-bold uppercase"
            >
              Close (No Reward)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
