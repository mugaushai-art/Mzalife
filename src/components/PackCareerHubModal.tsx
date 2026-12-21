import React, { useState } from 'react';
import { ArrowLeft, Briefcase, X } from 'lucide-react';
import { getLocalizedMemberPricing, PlayerRegionCode } from '../game/adsMediation';
import { getMarketplaceItem, MarketplaceItemId, MarketplaceState } from '../game/marketplace';
import { formatRand, SimState } from '../game/mylife';
import { getPackActions, PackActionDef } from '../game/packCareers';
import { ensureSoccerCareerState } from '../game/soccerCareerEngine';

interface PackCareerHubModalProps {
  itemId: MarketplaceItemId;
  sim: SimState;
  marketplace: MarketplaceState;
  region: PlayerRegionCode;
  onRunAction: (actionId: string) => { ok: boolean; msg: string; tone: 'good' | 'bad' | 'normal' | 'milestone' };
  onOpenSoccerModal: () => void;
  onOpenAssetsTab: () => void;
  onOpenSocialMedia: () => void;
  onOpenDrugs: () => void;
  onOpenSyndicate: () => void;
  onOpenGangs: () => void;
  onOpenJobsTab: (sector?: string) => void;
  onOpenLifeLog: () => void;
  onClose: () => void;
}

export const PackCareerHubModal: React.FC<PackCareerHubModalProps> = ({
  itemId,
  sim,
  marketplace,
  region,
  onRunAction,
  onOpenSoccerModal,
  onOpenAssetsTab,
  onOpenSocialMedia,
  onOpenDrugs,
  onOpenSyndicate,
  onOpenGangs,
  onOpenJobsTab,
  onOpenLifeLog,
  onClose,
}) => {
  const [feedback, setFeedback] = useState<{ msg: string; tone: 'good' | 'bad' | 'normal' | 'milestone' } | null>(null);

  const item = getMarketplaceItem(itemId);
  const actions: PackActionDef[] = getPackActions(itemId, sim);
  const soccer = ensureSoccerCareerState(sim.soccerCareer);
  const memberPricing = getLocalizedMemberPricing(region);

  const handleAction = (act: PackActionDef) => {
    if (!sim.alive) {
      setFeedback({ msg: 'Start a new life first to play this career.', tone: 'bad' });
      return;
    }
    const res = onRunAction(act.id);
    setFeedback({ msg: res.msg, tone: res.tone });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} Hub`}
      className="fixed inset-0 z-50 bg-black/85 flex justify-center"
    >
      <div className="w-full max-w-2xl h-[100dvh] flex flex-col bg-[#0E1015] text-white overflow-hidden shadow-2xl border-x border-white/10">
        {/* Dark Header */}
        <header className="px-3.5 py-3 flex items-center justify-between gap-2.5 shrink-0 border-b bg-[#151821] border-white/10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0 flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-black/40 border border-white/15 flex items-center justify-center text-2xl shrink-0">
              {item.iconEmoji}
            </span>
            <div className="min-w-0">
              <h2 className="text-[15.5px] sm:text-base font-black leading-tight truncate text-white">
                {item.title}
              </h2>
              <p className="text-[11px] text-white/60 truncate">{item.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Live Player Strip */}
        <div className="px-4 py-2 bg-[#12151D] border-b border-white/10 flex items-center justify-between gap-3 text-xs shrink-0">
          <div className="min-w-0 truncate">
            <span className="font-black text-white">{sim.name}</span>
            <span className="text-white/50"> · Age {sim.age}</span>
            {sim.job && <span className="text-white/70"> · {sim.job.title}</span>}
          </div>
          <div className="font-mono font-black text-[#22C55E] tabular-nums shrink-0">
            {formatRand(sim.money)}
          </div>
        </div>

        {/* Scrollable Body */}
        <main className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3.5 journal-scroll">
          {feedback && (
            <div
              className={`rounded-2xl p-3 border text-xs font-bold leading-relaxed flex items-start justify-between gap-2 ${
                feedback.tone === 'bad'
                  ? 'bg-red-500/15 border-red-400/40 text-red-100'
                  : feedback.tone === 'milestone'
                  ? 'bg-amber-400/15 border-amber-400/45 text-amber-100'
                  : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
              }`}
            >
              <span>{feedback.msg}</span>
              <button
                type="button"
                onClick={onOpenLifeLog}
                className="shrink-0 underline text-[11px] font-black uppercase tracking-wide whitespace-nowrap"
              >
                Life Log
              </button>
            </div>
          )}

          {/* SA MEMBER STATUS */}
          {itemId === 'bitizenship' && (
            <div className="rounded-2xl bg-gradient-to-br from-[#2B1806] to-[#141418] border border-orange-400/45 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-orange-300">👑 SA MEMBER - Go Adless</span>
                <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 uppercase whitespace-nowrap">
                  {marketplace.saMemberActive ? 'ACTIVE' : memberPricing.monthlyLabel}
                </span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                {marketplace.saMemberActive
                  ? 'SA MEMBER ACTIVE - No Ads. Removes all ads only — no gameplay perks, no extra jobs, no boosts.'
                  : `${memberPricing.monthlyLabel} - Removes all ads. That's it. No gameplay perks, no extra jobs, no boosts.`}
              </p>
            </div>
          )}

          {/* SOCCER STAR */}
          {itemId === 'soccer_star' && (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/35 p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-black text-emerald-300">
                  {soccer.active ? `Signed: ${soccer.clubName} (${soccer.position})` : 'Free Agent · PSL Trials Ready'}
                </div>
                <div className="text-[11px] text-emerald-100/75 mt-0.5">
                  {soccer.active
                    ? `${soccer.leagueName} · ${formatRand(soccer.contractSalary)}/mo · Bafana Caps: ${soccer.careerCapsBafana ?? 0}`
                    : 'Choose Chiefs, Pirates or Sundowns below, or open full Manager/Match view.'}
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenSoccerModal}
                className="min-h-[44px] px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-black uppercase shrink-0"
              >
                Full Career
              </button>
            </div>
          )}

          {/* SPAZA / BUSINESS */}
          {itemId === 'spaza_business' && (
            <div className="rounded-2xl bg-[#171A24] border border-emerald-400/30 p-4 space-y-2.5">
              <div className="text-sm font-black text-white">Owned Businesses: {(sim.ownedShops ?? []).length}</div>
              <p className="text-xs text-white/70 leading-relaxed">
                Open the township business screen to <strong>Buy an Existing Shop</strong> or <strong>Build Your Own</strong> and name it yourself.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={onOpenAssetsTab}
                  className="min-h-[46px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-black uppercase tracking-wide"
                >
                  Start / Buy Business
                </button>
                <button
                  type="button"
                  onClick={() => onOpenJobsTab('Business')}
                  className="min-h-[46px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-black uppercase tracking-wide"
                >
                  Business Jobs
                </button>
              </div>
            </div>
          )}

          {/* INFLUENCER FREE */}
          {itemId === 'influencer' && (
            <button
              type="button"
              onClick={onOpenSocialMedia}
              className="w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] hover:brightness-110 text-white text-xs font-black uppercase tracking-wide flex items-center justify-center gap-2 shadow-md"
            >
              <span>📱</span> Open TikTok &amp; Creator Studio
            </button>
          )}

          {/* DEALER */}
          {itemId === 'dealer' && (
            <div className="rounded-2xl bg-[#2A0E12] border border-red-400/40 p-4 space-y-3">
              <div className="text-sm font-black text-red-200">🌿 Street Hustle &amp; Dealer Network</div>
              <p className="text-xs text-red-100/75 leading-relaxed">
                Manage stash inventory, flip street drops, dodge SAPS raids, and climb into cartel supply.
              </p>
              <button
                type="button"
                onClick={onOpenDrugs}
                className="w-full min-h-[46px] rounded-xl bg-red-500 hover:bg-red-400 text-white text-xs font-black uppercase tracking-wide"
              >
                {sim.age >= 13 ? 'Open Dealer & Stash Screen' : 'Available at Age 13+'}
              </button>
              <button
                type="button"
                onClick={() => onOpenJobsTab('Criminal')}
                className="w-full min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-black uppercase tracking-wide"
              >
                View Criminal Careers
              </button>
            </div>
          )}

          {/* MAFIA / SYNDICATE */}
          {itemId === 'mafia' && (
            <div className="rounded-2xl bg-[#251018] border border-red-400/40 p-4 space-y-2.5">
              <div className="text-sm font-black text-red-200">🔫 Street Syndicate &amp; Turf Wars</div>
              <p className="text-xs text-red-100/75 leading-relaxed">
                Lead your own crime crew, run hijacking syndicates, manage turf, and fight rival gangs.
              </p>
              <button
                type="button"
                onClick={onOpenSyndicate}
                className="w-full min-h-[46px] rounded-xl bg-amber-500 hover:bg-amber-400 text-[#1F1302] text-xs font-black uppercase tracking-wide"
              >
                Open Street Syndicate
              </button>
              <button
                type="button"
                onClick={onOpenGangs}
                className="w-full min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-black uppercase tracking-wide"
              >
                Open Gang Turf Wars
              </button>
            </div>
          )}

          {/* PLAYABLE CAREER ACTIONS */}
          {actions.length > 0 && (
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-black uppercase tracking-wider text-white/60">
                  Playable Career Actions
                </h3>
                {item.jobSector && (
                  <button
                    type="button"
                    onClick={() => onOpenJobsTab(item.jobSector)}
                    className="text-[11px] font-bold text-[#FACC15] hover:underline flex items-center gap-1"
                  >
                    <Briefcase className="w-3.5 h-3.5" /> Open Jobs
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {actions.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => handleAction(act)}
                    className={`w-full min-h-[56px] rounded-2xl border px-3.5 py-2.5 flex items-center gap-3 text-left transition-colors active:scale-[0.99] ${
                      act.danger
                        ? 'bg-[#251114] hover:bg-[#32161B] border-red-500/35'
                        : 'bg-[#171A24] hover:bg-[#202535] border-white/10'
                    }`}
                  >
                    <span className="w-10 h-10 rounded-xl bg-black/35 border border-white/10 flex items-center justify-center text-xl shrink-0">
                      {act.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-[13.5px] font-extrabold leading-tight ${
                          act.danger ? 'text-red-200' : 'text-white'
                        }`}
                      >
                        {act.label}
                      </div>
                      <div className="text-[11.5px] text-white/60 leading-snug mt-0.5">{act.subtitle}</div>
                    </div>
                    <span
                      className={`text-[11px] font-black uppercase px-2.5 py-1.5 rounded-lg shrink-0 ${
                        act.danger
                          ? 'bg-red-500/20 text-red-200'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {act.cost ? formatRand(act.cost) : 'DO'}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
