import React from 'react';
import {
  AlertTriangle,
  Shield,
  Users,
  HeartHandshake,
  Truck,
  Store,
} from 'lucide-react';
import {
  getCategoryMeta,
  type PendingBusinessDramaEvent,
} from '../game/businessDrama';
import { normalizeOwnedBusiness, type OwnedBusinessItem } from '../game/businessSystem';

interface BusinessDramaModalProps {
  event: PendingBusinessDramaEvent;
  shop?: OwnedBusinessItem;
  playerMoney: number;
  onChoose: (choiceId: string) => void;
}

function formatRand(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-ZA');
  return amount < 0 ? `-R${abs}` : `R${abs}`;
}

export const BusinessDramaModal: React.FC<BusinessDramaModalProps> = ({
  event,
  shop,
  playerMoney,
  onChoose,
}) => {
  const meta = getCategoryMeta(event.category);
  const biz = shop ? normalizeOwnedBusiness(shop) : null;

  const metricBarColor = (v: number) =>
    v >= 65 ? 'text-[#22C55E]' : v >= 40 ? 'text-[#FACC15]' : 'text-[#F87171]';

  return (
    <div
      className="fixed inset-0 z-[75] bg-[#0B0D12]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Business Drama: ${event.title}`}
    >
      <div className="w-full max-w-lg mx-auto flex-1 flex flex-col justify-center gap-4 py-2">
        {/* TOP CATEGORY + SHOP HEADER */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-1 rounded-md border text-[10.5px] font-black tracking-wider ${meta.badgeClass}`}
          >
            {meta.label}
          </span>
          <span className="text-xs font-mono font-bold text-[#FACC15] tabular-nums">
            Cash: {formatRand(playerMoney)}
          </span>
        </div>

        {/* MAIN DRAMA CARD */}
        <div
          className={`rounded-2xl bg-[#141720] border ${meta.borderClass} p-5 shadow-2xl space-y-4`}
        >
          <div className="flex items-center gap-2 text-xs text-white/65 font-semibold">
            <Store className="w-4 h-4 text-[#FACC15] shrink-0" />
            <span className="truncate">{event.shopName}</span>
            <span className="text-white/30">·</span>
            <span className="truncate text-white/50">{event.shopType}</span>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-3xl shrink-0">
              {event.emoji}
            </div>
            <div className="min-w-0 flex-1">
              {event.escalatedTheft && (
                <div className="inline-flex items-center gap-1 text-[10.5px] font-black text-rose-300 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  ESCALATED THEFT — IGNORED 2× BEFORE
                </div>
              )}
              <h2 className="text-xl font-black text-white leading-tight">
                {event.title}
              </h2>
            </div>
          </div>

          <p className="text-[14.5px] text-white/85 leading-relaxed">
            {event.story}
          </p>

          {/* 4 BUSINESS METRICS STRIP */}
          {biz && (
            <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/10">
              <div className="rounded-lg bg-white/[0.04] p-2 text-center">
                <Shield className={`w-3.5 h-3.5 mx-auto mb-0.5 ${metricBarColor(biz.securityLevel ?? 30)}`} />
                <div className="text-[9.5px] text-white/50 leading-none">Security</div>
                <div className={`text-xs font-mono font-black mt-0.5 ${metricBarColor(biz.securityLevel ?? 30)}`}>
                  {biz.securityLevel ?? 30}%
                </div>
              </div>
              <div className="rounded-lg bg-white/[0.04] p-2 text-center">
                <Users className={`w-3.5 h-3.5 mx-auto mb-0.5 ${metricBarColor(biz.staffTrust ?? 70)}`} />
                <div className="text-[9.5px] text-white/50 leading-none">Staff Trust</div>
                <div className={`text-xs font-mono font-black mt-0.5 ${metricBarColor(biz.staffTrust ?? 70)}`}>
                  {biz.staffTrust ?? 70}%
                </div>
              </div>
              <div className="rounded-lg bg-white/[0.04] p-2 text-center">
                <HeartHandshake className={`w-3.5 h-3.5 mx-auto mb-0.5 ${metricBarColor(biz.communityRep ?? 60)}`} />
                <div className="text-[9.5px] text-white/50 leading-none">Community</div>
                <div className={`text-xs font-mono font-black mt-0.5 ${metricBarColor(biz.communityRep ?? 60)}`}>
                  {biz.communityRep ?? 60}%
                </div>
              </div>
              <div className="rounded-lg bg-white/[0.04] p-2 text-center">
                <Truck className={`w-3.5 h-3.5 mx-auto mb-0.5 ${metricBarColor(biz.supplierTrust ?? 70)}`} />
                <div className="text-[9.5px] text-white/50 leading-none">Supplier</div>
                <div className={`text-xs font-mono font-black mt-0.5 ${metricBarColor(biz.supplierTrust ?? 70)}`}>
                  {biz.supplierTrust ?? 70}%
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BIG CHOICE BUTTONS (2–4 OPTIONS) */}
        <div className="space-y-2.5">
          {event.choices.map((c) => {
            const cantAfford = Boolean(c.costCash && c.costCash >= 3000 && playerMoney < c.costCash);
            const btnStyle = cantAfford
              ? 'bg-white/[0.03] border-white/10 text-white/40 cursor-not-allowed'
              : c.danger
              ? 'bg-rose-500/12 hover:bg-rose-500/20 border-rose-500/45 text-white active:scale-[0.99]'
              : c.positive
              ? 'bg-[#22C55E]/15 hover:bg-[#22C55E]/25 border-[#22C55E]/45 text-white active:scale-[0.99]'
              : 'bg-white/[0.07] hover:bg-white/[0.12] border-white/20 text-white active:scale-[0.99]';

            return (
              <button
                key={c.id}
                type="button"
                disabled={cantAfford}
                onClick={() => onChoose(c.id)}
                className={`w-full min-h-[60px] px-4 py-3 rounded-xl border text-left transition-all flex flex-col justify-center gap-0.5 ${btnStyle}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14.5px] font-black leading-snug">
                    {c.label}
                  </span>
                  {cantAfford && (
                    <span className="text-[10.5px] font-mono font-bold text-rose-300 shrink-0">
                      Need {formatRand(c.costCash!)}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[12px] font-semibold leading-snug ${
                    cantAfford
                      ? 'text-white/35'
                      : c.danger
                      ? 'text-rose-200/90'
                      : c.positive
                      ? 'text-emerald-200/90'
                      : 'text-white/65'
                  }`}
                >
                  {c.costRewardText}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
