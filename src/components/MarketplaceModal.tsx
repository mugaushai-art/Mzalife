import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import {
  getLocalizedMemberPricing,
  MAX_REWARDED_ADS_PER_DAY,
  PlayerRegionCode,
} from '../game/adsMediation';
import {
  FREE_CAREER_ITEM,
  MARKETPLACE_JOB_PACKS,
  MarketplaceItemDef,
  MarketplaceState,
  SA_MEMBER_ITEM,
} from '../game/marketplace';

interface MarketplaceModalProps {
  marketplace: MarketplaceState;
  region: PlayerRegionCode;
  rewardedAdsRemaining: number;
  onWatchCashAd: () => void;
  onToggleSaMember: (active: boolean) => void;
  onPlayCareer: (item: MarketplaceItemDef) => void;
  onClose: () => void;
}

export const MarketplaceModal: React.FC<MarketplaceModalProps> = ({
  marketplace,
  region,
  rewardedAdsRemaining,
  onWatchCashAd,
  onToggleSaMember,
  onPlayCareer,
  onClose,
}) => {
  const [manageOpen, setManageOpen] = useState(false);

  const memberPricing = getLocalizedMemberPricing(region);
  const shortPrice = region === 'ZA' ? 'R10/mo' : '$0.99/mo';
  const longPrice = region === 'ZA' ? 'R10 / month' : '$0.99 / month';
  const isMember = Boolean(marketplace.saMemberActive);

  const renderCareerCard = (item: MarketplaceItemDef) => (
    <button
      key={item.id}
      type="button"
      onClick={() => onPlayCareer(item)}
      className="w-full min-h-[68px] text-left px-3.5 py-3 flex items-center gap-3 bg-[#12151E] hover:bg-[#191E2B] border-b border-white/10 transition-colors active:scale-[0.995]"
    >
      <div className="w-12 h-12 rounded-xl bg-[#202430] border border-white/15 flex items-center justify-center shrink-0 text-[24px] leading-none">
        <span aria-hidden="true">{item.iconEmoji}</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-[14.5px] font-extrabold text-white leading-tight truncate">
          {item.title}
        </div>
        <div className="text-[12px] text-white/60 leading-snug mt-0.5 truncate">
          {item.subtitle}
        </div>
      </div>

      <span className="shrink-0 inline-flex items-center justify-center gap-1 min-h-[40px] px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-[12px] font-black uppercase tracking-wide whitespace-nowrap">
        <span>PLAY</span>
        <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
      </span>
    </button>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MzansiLife Marketplace"
      className="fixed inset-0 z-50 bg-black/85 flex justify-center"
    >
      <div className="w-full max-w-2xl h-[100dvh] flex flex-col bg-[#0B0D12] text-white overflow-hidden shadow-2xl border-x border-white/10">
        {/* Top Bar */}
        <header className="bg-[#151822] border-b border-white/10 px-3 py-3 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Marketplace"
            className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex-1 flex flex-col items-center justify-center text-center leading-none pr-11">
            <span className="text-[18px] sm:text-[20px] font-black tracking-wide text-[#FACC15] uppercase">
              MZANSILIFE
            </span>
            <span className="text-[10.5px] font-extrabold tracking-[0.22em] text-white/75 uppercase mt-0.5">
              MARKETPLACE
            </span>
          </div>
        </header>

        {/* Scrollable Feed */}
        <main className="flex-1 min-h-0 overflow-y-auto journal-scroll bg-[#0B0D12]">
          {/* ONLY PAID ITEM IN THE WHOLE GAME */}
          <div className="p-3.5 bg-[#12151E] border-b border-white/10">
            <div className="rounded-2xl bg-gradient-to-br from-[#231A0B] to-[#141720] border border-amber-400/45 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#EA580C] border border-orange-300/50 flex items-center justify-center shrink-0 text-[24px] leading-none">
                  <span aria-hidden="true">{SA_MEMBER_ITEM.iconEmoji}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15.5px] font-black text-white leading-tight">
                    {SA_MEMBER_ITEM.title}
                  </div>
                  {isMember ? (
                    <div className="text-[12px] font-extrabold text-emerald-300 mt-1">
                      SA MEMBER ACTIVE - No Ads
                    </div>
                  ) : (
                    <div className="text-[12px] text-amber-100/80 leading-snug mt-1">
                      {longPrice} - Removes all ads. That&apos;s it. No gameplay perks, no extra jobs, no boosts.
                    </div>
                  )}
                </div>
              </div>

              {isMember ? (
                <button
                  type="button"
                  onClick={() => setManageOpen(true)}
                  className="w-full min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-black uppercase tracking-wide transition-colors"
                >
                  Manage Subscription
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onToggleSaMember(true)}
                  className="w-full min-h-[46px] rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#1A1303] text-xs font-black uppercase tracking-wide shadow-md transition-colors"
                >
                  Subscribe - {shortPrice}
                </button>
              )}
            </div>
          </div>

          {/* FREE CAREER */}
          <div className="bg-[#181C27] border-b border-white/10 py-1.5 px-3.5">
            <span className="text-[11px] font-black tracking-wider uppercase text-emerald-300">
              Free Career
            </span>
          </div>
          <div>{renderCareerCard(FREE_CAREER_ITEM)}</div>

          {/* ALL 12 FREE SA JOB CAREERS */}
          <div className="bg-[#181C27] border-b border-white/10 py-1.5 px-3.5">
            <span className="text-[11px] font-black tracking-wider uppercase text-white/85">
              South African Careers ({MARKETPLACE_JOB_PACKS.length})
            </span>
          </div>
          <div className="pb-6">{MARKETPLACE_JOB_PACKS.map(renderCareerCard)}</div>
        </main>
      </div>

      {/* Manage SA Member Subscription Sheet */}
      {manageOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage SA Member Subscription"
          onClick={() => setManageOpen(false)}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-2xl bg-[#141720] text-white border border-white/15 p-5 shadow-2xl space-y-4 text-center"
          >
            <div className="text-3xl leading-none">👑</div>
            <div className="space-y-1">
              <h3 className="text-base font-black">{SA_MEMBER_ITEM.title}</h3>
              <p className="text-xs font-extrabold text-emerald-300">
                SA MEMBER ACTIVE - No Ads
              </p>
              <p className="text-[11.5px] text-white/65">
                {memberPricing.flag} {longPrice} · Removes all ads ({rewardedAdsRemaining}/{MAX_REWARDED_ADS_PER_DAY} optional rewarded ads left today).
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setManageOpen(false)}
                className="w-full min-h-[44px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-black uppercase"
              >
                Keep Membership
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleSaMember(false);
                  setManageOpen(false);
                }}
                className="w-full min-h-[44px] rounded-xl bg-white/10 hover:bg-red-500/25 border border-white/15 text-white/80 text-xs font-bold uppercase"
              >
                Cancel Subscription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
