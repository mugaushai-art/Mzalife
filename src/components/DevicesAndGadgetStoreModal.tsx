import React, { useState } from 'react';
import {
  BatteryCharging,
  ChevronLeft,
  Laptop,
  Search,
  Smartphone,
  Wifi,
  X,
} from 'lucide-react';
import { formatRand, type SimState } from '../game/mylife';
import {
  COMPUTER_CATALOG,
  PHONE_CATALOG,
  buyComputer,
  buyPhone,
} from '../game/devicesAndWorkplace';
import { PhoneJobSearchApp } from './PhoneJobSearchApp';

// ============================================================================
// 1. GADGET / DEVICE STORE (Buy Android / iOS Phones & Windows / macOS PCs)
// ============================================================================

export interface GadgetStoreModalProps {
  sim: SimState;
  initialTab?: 'phones' | 'computers';
  onUpdateSim: (next: SimState, noticeMsg: string) => void;
  onOpenPhone?: () => void;
  onOpenComputer?: () => void;
  onClose: () => void;
}

export const GadgetStoreModal: React.FC<GadgetStoreModalProps> = ({
  sim,
  initialTab = 'phones',
  onUpdateSim,
  onOpenPhone,
  onOpenComputer,
  onClose,
}) => {
  const [tab, setTab] = useState<'phones' | 'computers'>(initialTab);
  const [popup, setPopup] = useState<{ title: string; msg: string; ok: boolean } | null>(null);

  const ownedPhoneIds = new Set((sim.ownedPhones ?? []).map((p) => p.id));
  const ownedCompIds = new Set((sim.ownedComputers ?? []).map((c) => c.id));

  const handleBuyPhone = (id: string) => {
    const res = buyPhone(sim, id);
    setPopup({ title: res.ok ? 'New Smartphone!' : 'Cannot Buy', msg: res.msg, ok: res.ok });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleBuyComp = (id: string) => {
    const res = buyComputer(sim, id);
    setPopup({ title: res.ok ? 'New Computer!' : 'Cannot Buy', msg: res.msg, ok: res.ok });
    if (res.ok) onUpdateSim(res.state, res.msg);
  };

  const handleSwitchPhone = (id: string) => {
    const found = (sim.ownedPhones ?? []).find((p) => p.id === id);
    if (!found) return;
    const next: SimState = { ...sim, ownedPhone: found };
    onUpdateSim(next, `Switched active phone to ${found.model}.`);
  };

  const handleSwitchComp = (id: string) => {
    const found = (sim.ownedComputers ?? []).find((c) => c.id === id);
    if (!found) return;
    const next: SimState = { ...sim, ownedComputer: found };
    onUpdateSim(next, `Switched active computer to ${found.model}.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mzansi Tech & Gadget Store"
      className="fixed inset-0 z-[10005] bg-black/85 flex items-center justify-center p-3"
    >
      <div className="w-full max-w-[460px] max-h-[88vh] flex flex-col rounded-2xl bg-[#0F172A] border border-white/15 text-white shadow-2xl overflow-hidden">
        {/* Header */}
        <header className="shrink-0 px-4 py-3 bg-[#1E293B] border-b border-white/10 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-black tracking-wide flex items-center gap-1.5">
              <span>🛍️</span> Mzansi Tech Store
            </h2>
            <p className="text-[11px] text-slate-300 tabular-nums">
              Wallet: <strong className="text-emerald-400">{formatRand(sim.money)}</strong> · Buy Android/iOS &amp; Windows/macOS
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Store"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Owned Quick Launch Strip */}
        {(sim.ownedPhone || sim.ownedComputer) && (
          <div className="shrink-0 px-3 pt-2.5 flex gap-2">
            {sim.ownedPhone && onOpenPhone && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPhone();
                }}
                className="flex-1 py-2 rounded-xl bg-sky-600/25 border border-sky-400/40 text-sky-200 text-[11.5px] font-bold flex items-center justify-center gap-1.5"
              >
                <Smartphone className="w-3.5 h-3.5" />
                Open {sim.ownedPhone.os === 'ios' ? 'iPhone' : 'Android'}
              </button>
            )}
            {sim.ownedComputer && onOpenComputer && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenComputer();
                }}
                className="flex-1 py-2 rounded-xl bg-indigo-600/25 border border-indigo-400/40 text-indigo-200 text-[11.5px] font-bold flex items-center justify-center gap-1.5"
              >
                <Laptop className="w-3.5 h-3.5" />
                Open {sim.ownedComputer.os === 'macos' ? 'Mac' : 'Windows PC'}
              </button>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="shrink-0 flex gap-2 p-3 pb-2">
          <button
            type="button"
            onClick={() => setTab('phones')}
            className={`flex-1 py-2 rounded-xl text-xs font-black transition-colors ${
              tab === 'phones' ? 'bg-sky-500 text-black' : 'bg-white/10 text-white/75'
            }`}
          >
            📱 Phones (Android / iOS)
          </button>
          <button
            type="button"
            onClick={() => setTab('computers')}
            className={`flex-1 py-2 rounded-xl text-xs font-black transition-colors ${
              tab === 'computers' ? 'bg-indigo-400 text-black' : 'bg-white/10 text-white/75'
            }`}
          >
            💻 Computers (Mac / Win)
          </button>
        </div>

        {/* Catalog */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2.5 journal-scroll">
          {tab === 'phones' ? (
            <>
              <div className="text-[11px] text-slate-300 bg-white/5 rounded-lg px-3 py-2 border border-white/10">
                📱 Required for <strong>Social Media</strong> (TikTok, IG, FB, WhatsApp, X, YouTube). Choose <strong>Android</strong> or <strong>iOS</strong>.
              </div>
              {PHONE_CATALOG.map((p) => {
                const owned = ownedPhoneIds.has(p.id);
                const active = sim.ownedPhone?.id === p.id;
                const canAfford = sim.money >= p.price;
                return (
                  <div
                    key={p.id}
                    className={`rounded-xl p-3 border flex flex-col gap-2 ${
                      active
                        ? 'bg-sky-950/60 border-sky-400'
                        : 'bg-[#1E293B] border-white/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-lg leading-none">{p.emoji}</span>
                          <span className="text-sm font-black text-white">
                            {p.brand} {p.model}
                          </span>
                          <span
                            className={`text-[10px] font-black px-1.5 py-0.5 rounded uppercase ${
                              p.os === 'ios'
                                ? 'bg-white text-black'
                                : 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/35'
                            }`}
                          >
                            {p.os === 'ios' ? 'iOS' : 'Android'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">
                          {p.storage} · {p.color}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{p.tagline}</p>
                      </div>
                      <div className="text-right font-mono text-sm font-black text-emerald-400 shrink-0 tabular-nums">
                        {formatRand(p.price)}
                      </div>
                    </div>
                    {active ? (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPhone?.();
                        }}
                        className="w-full py-2 rounded-lg bg-sky-500 text-black text-xs font-black"
                      >
                        Active Phone — Open Now
                      </button>
                    ) : owned ? (
                      <button
                        type="button"
                        onClick={() => handleSwitchPhone(p.id)}
                        className="w-full py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
                      >
                        Switch to This Phone
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyPhone(p.id)}
                        className={`w-full py-2 rounded-lg text-xs font-black ${
                          canAfford
                            ? 'bg-emerald-500 hover:bg-emerald-400 text-black'
                            : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? `Buy for ${formatRand(p.price)}` : `Need ${formatRand(p.price)}`}
                      </button>
                    )}
                  </div>
                );
              })}
            </>
          ) : (
            <>
              <div className="text-[11px] text-slate-300 bg-white/5 rounded-lg px-3 py-2 border border-white/10">
                💻 Required to <strong>apply for Jobs &amp; University</strong>, and also runs <strong>Social Media</strong>, <strong>Banking</strong> &amp; <strong>Workplace</strong>. Choose <strong>Windows</strong> or <strong>macOS</strong>.
              </div>
              {COMPUTER_CATALOG.map((c) => {
                const owned = ownedCompIds.has(c.id);
                const active = sim.ownedComputer?.id === c.id;
                const canAfford = sim.money >= c.price;
                return (
                  <div
                    key={c.id}
                    className={`rounded-xl p-3 border flex flex-col gap-2 ${
                      active
                        ? 'bg-indigo-950/60 border-indigo-400'
                        : 'bg-[#1E293B] border-white/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-lg leading-none">{c.emoji}</span>
                          <span className="text-sm font-black text-white">
                            {c.brand} {c.model}
                          </span>
                          <span
                            className={`text-[10px] font-black px-1.5 py-0.5 rounded uppercase ${
                              c.os === 'macos'
                                ? 'bg-white text-black'
                                : 'bg-blue-500/25 text-blue-300 border border-blue-400/35'
                            }`}
                          >
                            {c.os === 'macos' ? 'macOS' : 'Windows'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">
                          {c.specs} · {c.color}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{c.tagline}</p>
                      </div>
                      <div className="text-right font-mono text-sm font-black text-emerald-400 shrink-0 tabular-nums">
                        {formatRand(c.price)}
                      </div>
                    </div>
                    {active ? (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenComputer?.();
                        }}
                        className="w-full py-2 rounded-lg bg-indigo-400 text-black text-xs font-black"
                      >
                        Active Computer — Boot OS
                      </button>
                    ) : owned ? (
                      <button
                        type="button"
                        onClick={() => handleSwitchComp(c.id)}
                        className="w-full py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
                      >
                        Switch to This Computer
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuyComp(c.id)}
                        className={`w-full py-2 rounded-lg text-xs font-black ${
                          canAfford
                            ? 'bg-emerald-500 hover:bg-emerald-400 text-black'
                            : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? `Buy for ${formatRand(c.price)}` : `Need ${formatRand(c.price)}`}
                      </button>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>

      {popup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[10030] bg-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[330px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl text-center">
            <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
              Tech Store
            </div>
            <div className="p-5 space-y-3">
              <div className="text-4xl leading-none">{popup.ok ? '🛍️' : '⚠️'}</div>
              <h3 className="text-[19px] font-black">{popup.title}</h3>
              <p className="text-[14px] leading-snug">{popup.msg}</p>
              <button
                type="button"
                onClick={() => setPopup(null)}
                className="bitlife-choice-btn w-full py-2.5 text-[15px] font-extrabold text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. DEVICE REQUIRED GATE POPUP
// ============================================================================

export const DeviceRequiredPopup: React.FC<{
  kind: 'social' | 'computer';
  onBuyDevice: (tab: 'phones' | 'computers') => void;
  onClose: () => void;
}> = ({ kind, onBuyDevice, onClose }) => (
  <div
    role="dialog"
    aria-modal="true"
    className="fixed inset-0 z-[10040] bg-black/80 flex items-center justify-center p-4"
  >
    <div className="w-full max-w-[350px] rounded-[20px] bg-[#FAF9F6] border-[3px] border-[#8E9298] text-[#4A0A0E] overflow-hidden shadow-2xl text-center">
      <div className="bitlife-banner px-4 py-2 text-right font-black italic text-[16px] text-white">
        Gadget Required
      </div>
      <div className="p-5 space-y-3">
        <div className="text-4xl leading-none">{kind === 'social' ? '📵' : '💻'}</div>
        <h3 className="text-[20px] font-black">
          {kind === 'social' ? 'No Phone or Computer!' : 'Computer Required!'}
        </h3>
        <p className="text-[14px] leading-snug">
          {kind === 'social'
            ? 'You need to buy a smartphone (Android or iOS) or a computer (Windows or macOS) before you can access Social Media.'
            : 'To apply for jobs, university courses, or bursaries, you need to buy a computer (macOS or Windows PC).'}
        </p>
        <button
          type="button"
          onClick={() => onBuyDevice(kind === 'social' ? 'phones' : 'computers')}
          className="bitlife-choice-btn w-full py-3 text-[15px] font-extrabold text-white"
        >
          {kind === 'social' ? 'Buy Phone or Computer' : 'Buy Computer (Mac / Windows)'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 text-[13px] font-bold text-[#6B7280]"
        >
          Not Now
        </button>
      </div>
    </div>
  </div>
);

// ============================================================================
// 3. REALISTIC MOBILE PHONE OS (iOS vs Android)
// ============================================================================

export interface MobilePhoneOSModalProps {
  sim: SimState;
  initialApp?: 'HOME' | 'JOBS';
  onOpenSocialMedia: () => void;
  onOpenBanking: () => void;
  onOpenStore: () => void;
  onApplyPhoneJob?: (listingId: string) => { ok: boolean; msg: string };
  onReviewPhoneJobApps?: () => void;
  onClose: () => void;
}

export const MobilePhoneOSModal: React.FC<MobilePhoneOSModalProps> = ({
  sim,
  initialApp = 'HOME',
  onOpenSocialMedia,
  onOpenBanking,
  onOpenStore,
  onApplyPhoneJob,
  onReviewPhoneJobApps,
  onClose,
}) => {
  const [phoneTip, setPhoneTip] = useState<string | null>(null);
  const [activeApp, setActiveApp] = useState<'HOME' | 'JOBS'>(initialApp);
  const phone = sim.ownedPhone;
  if (!phone) return null;

  const isIOS = phone.os === 'ios';
  const nowStr = new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });

  const appIcons = [
    { label: 'TikTok', emoji: '🎵', bg: isIOS ? 'bg-black' : 'bg-zinc-900', onTap: onOpenSocialMedia },
    { label: 'Instagram', emoji: '📸', bg: 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600', onTap: onOpenSocialMedia },
    { label: 'WhatsApp', emoji: '💬', bg: 'bg-emerald-500', onTap: onOpenSocialMedia },
    { label: 'Facebook', emoji: '📘', bg: 'bg-blue-600', onTap: onOpenSocialMedia },
    { label: 'X', emoji: '𝕏', bg: 'bg-neutral-900', onTap: onOpenSocialMedia },
    { label: 'YouTube', emoji: '▶️', bg: 'bg-red-600', onTap: onOpenSocialMedia },
    { label: 'Banking', emoji: '🏦', bg: 'bg-cyan-600', onTap: onOpenBanking },
    {
      label: 'Job Search',
      emoji: '💼',
      bg: 'bg-[#1E3A8A]',
      onTap: () => setActiveApp('JOBS'),
    },
    {
      label: 'Varsity',
      emoji: '🎓',
      bg: 'bg-indigo-700',
      onTap: () =>
        setPhoneTip('University & bursary applications require a Computer (macOS or Windows).'),
    },
    {
      label: 'Store',
      emoji: '🛍️',
      bg: isIOS ? 'bg-sky-500' : 'bg-teal-600',
      onTap: onOpenStore,
    },
    {
      label: 'Settings',
      emoji: '⚙️',
      bg: 'bg-slate-500',
      onTap: () =>
        setPhoneTip(`${phone.model} · ${isIOS ? 'iOS 18' : 'Android 15'} · ${phone.storage} · ${phone.color}`),
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${isIOS ? 'iPhone (iOS)' : 'Android'} Smartphone`}
      className="fixed inset-0 z-[10000] bg-black/85 flex items-center justify-center p-3"
    >
      {/* Realistic Bezel Frame */}
      <div
        className={`relative w-full max-w-[345px] h-[680px] max-h-[92vh] flex flex-col overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.9)] ${
          isIOS
            ? 'rounded-[46px] border-[7px] border-[#3a3a3c] bg-gradient-to-b from-[#0b132b] via-[#1c2541] to-[#3a506b]'
            : 'rounded-[34px] border-[6px] border-[#1f2937] bg-gradient-to-b from-[#0f2b2e] via-[#123c42] to-[#1a1f2c]'
        }`}
      >
        {/* Status Bar + Dynamic Island (iOS) / Hole-punch (Android) */}
        <div className="shrink-0 relative px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-bold text-white">
          <span className="tabular-nums">{nowStr}</span>
          {isIOS ? (
            <div className="w-[96px] h-[24px] rounded-full bg-black absolute left-1/2 -translate-x-1/2 top-2.5 flex items-center justify-end pr-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#1a2238] ring-1 ring-white/10" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 rounded-full bg-black absolute left-1/2 -translate-x-1/2 top-2.5 ring-1 ring-white/20" />
          )}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px]">5G</span>
            <Wifi className="w-3.5 h-3.5" />
            <BatteryCharging className="w-4 h-4 text-emerald-300" />
          </div>
        </div>

        {/* Device Top Tag */}
        <div className="px-5 pb-1 flex items-center justify-between text-[10px] text-white/65 font-semibold">
          <span>
            {phone.model} · {isIOS ? 'iOS 18' : 'Android 15'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-white/85 hover:text-white font-bold underline"
          >
            Lock Phone
          </button>
        </div>

        {activeApp === 'JOBS' && onApplyPhoneJob ? (
          <PhoneJobSearchApp
            sim={sim}
            onApply={onApplyPhoneJob}
            onReviewReadyApp={onReviewPhoneJobApps}
            onBack={() => setActiveApp('HOME')}
          />
        ) : (
        <>
        {/* Android Material You Clock + Search Widget */}
        {!isIOS ? (
          <div className="px-5 pt-4 pb-3 space-y-3">
            <div>
              <div className="text-4xl font-light tracking-tight text-white tabular-nums">{nowStr}</div>
              <div className="text-xs text-teal-200/85 font-semibold mt-0.5">
                {sim.city} · 24°C Partly Cloudy
              </div>
            </div>
            <div className="rounded-full bg-white/15 backdrop-blur-md px-3.5 py-2 flex items-center gap-2 text-xs text-white/80">
              <Search className="w-3.5 h-3.5" />
              <span>Search apps &amp; web</span>
            </div>
          </div>
        ) : (
          /* iOS Spotlight Date Widget */
          <div className="px-5 pt-3 pb-2">
            <div className="rounded-[22px] bg-white/12 backdrop-blur-xl border border-white/15 p-3 text-white flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-wider font-bold text-sky-200">
                  {sim.city}
                </div>
                <div className="text-xl font-black tabular-nums leading-tight">
                  {formatRand(sim.money)}
                </div>
                <div className="text-[10px] text-white/70">Wallet Balance</div>
              </div>
              <div className="text-3xl">☀️</div>
            </div>
          </div>
        )}

        {/* App Grid */}
        <div className="flex-1 px-5 py-4 overflow-y-auto">
          <div className="grid grid-cols-4 gap-y-5 gap-x-3">
            {appIcons.map((app) => (
              <button
                key={app.label}
                type="button"
                onClick={app.onTap}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
              >
                <div
                  className={`w-[54px] h-[54px] flex items-center justify-center text-2xl shadow-lg ${app.bg} ${
                    isIOS ? 'rounded-[14px]' : 'rounded-full ring-1 ring-white/15'
                  }`}
                >
                  {app.emoji}
                </div>
                <span className="text-[10.5px] font-semibold text-white/95 truncate max-w-[62px]">
                  {app.label}
                </span>
              </button>
            ))}
          </div>
        </div>
        </>
        )}

        {/* Inline tip toast inside phone */}
        {phoneTip && (
          <div className="mx-4 mb-2 rounded-2xl bg-black/80 border border-white/20 px-3.5 py-2.5 text-[11.5px] text-white flex items-start justify-between gap-2">
            <span className="leading-snug">{phoneTip}</span>
            <button
              type="button"
              onClick={() => setPhoneTip(null)}
              className="text-sky-300 font-black shrink-0"
            >
              OK
            </button>
          </div>
        )}

        {/* Bottom Dock */}
        <div className="shrink-0 px-4 pb-2">
          <div
            className={`px-3 py-2.5 flex items-center justify-around ${
              isIOS
                ? 'rounded-[28px] bg-white/20 backdrop-blur-xl border border-white/15'
                : 'rounded-[24px] bg-black/30 backdrop-blur-md'
            }`}
          >
            <button
              type="button"
              onClick={onOpenSocialMedia}
              className={`w-12 h-12 bg-emerald-500 flex items-center justify-center text-xl shadow ${
                isIOS ? 'rounded-[12px]' : 'rounded-full'
              }`}
              title="WhatsApp / Social"
            >
              💬
            </button>
            <button
              type="button"
              onClick={onOpenSocialMedia}
              className={`w-12 h-12 bg-black flex items-center justify-center text-xl shadow ${
                isIOS ? 'rounded-[12px]' : 'rounded-full'
              }`}
              title="TikTok"
            >
              🎵
            </button>
            <button
              type="button"
              onClick={onOpenBanking}
              className={`w-12 h-12 bg-cyan-600 flex items-center justify-center text-xl shadow ${
                isIOS ? 'rounded-[12px]' : 'rounded-full'
              }`}
              title="Bank Statement"
            >
              🏦
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`w-12 h-12 bg-rose-600 flex items-center justify-center text-xl shadow ${
                isIOS ? 'rounded-[12px]' : 'rounded-full'
              }`}
              title="Close Phone"
            >
              🔒
            </button>
          </div>
        </div>

        {/* OS Bottom Bar (iOS Home Indicator vs Android 3-Button Nav) */}
        {isIOS ? (
          <div className="shrink-0 py-2.5 flex justify-center">
            <button
              type="button"
              onClick={onClose}
              aria-label="Home Indicator"
              className="w-32 h-1.5 rounded-full bg-white/75 hover:bg-white"
            />
          </div>
        ) : (
          <div className="shrink-0 py-2.5 px-12 flex items-center justify-between text-white/75">
            <button type="button" onClick={onClose} aria-label="Back" className="text-lg">
              ◀
            </button>
            <button type="button" onClick={onClose} aria-label="Home" className="text-base">
              ●
            </button>
            <button type="button" onClick={onClose} aria-label="Recents" className="text-sm">
              ■
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 4. REALISTIC COMPUTER OS (macOS vs Windows 11)
// ============================================================================

export interface ComputerOSModalProps {
  sim: SimState;
  onOpenSocialMedia: () => void;
  onOpenJobs: () => void;
  onOpenEducation: () => void;
  onOpenBursaries: () => void;
  onOpenBanking: () => void;
  onOpenWorkplace: () => void;
  onOpenStore: () => void;
  onClose: () => void;
}

export const ComputerOSModal: React.FC<ComputerOSModalProps> = ({
  sim,
  onOpenSocialMedia,
  onOpenJobs,
  onOpenEducation,
  onOpenBursaries,
  onOpenBanking,
  onOpenWorkplace,
  onOpenStore,
  onClose,
}) => {
  const comp = sim.ownedComputer;
  if (!comp) return null;

  const isMac = comp.os === 'macos';
  const nowStr = new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });

  const apps = [
    {
      id: 'jobs',
      label: 'Careers & Jobs',
      sub: 'Apply for 100+ SA jobs & freelance gigs',
      emoji: '💼',
      onTap: onOpenJobs,
    },
    {
      id: 'education',
      label: 'University Portal',
      sub: 'Apply for degrees, colleges & 100 quals',
      emoji: '🎓',
      onTap: onOpenEducation,
    },
    {
      id: 'bursaries',
      label: 'Bursaries (6)',
      sub: 'KTB, Funza Lushaka, NSFAS, Sasol & more',
      emoji: '💸',
      onTap: onOpenBursaries,
    },
    {
      id: 'social',
      label: 'Social Media',
      sub: 'TikTok, Instagram, WhatsApp, FB, X, YT',
      emoji: '🌐',
      onTap: onOpenSocialMedia,
    },
    {
      id: 'banking',
      label: 'Bank Statement',
      sub: 'Monthly transactions, accounts & loans',
      emoji: '🏦',
      onTap: onOpenBanking,
    },
    {
      id: 'workplace',
      label: 'Workplace HR',
      sub: sim.job
        ? 'Boss, Workmates, Payslip, UIF, GEPF & Tax'
        : 'Requires active employment',
      emoji: '🏢',
      onTap: onOpenWorkplace,
      disabled: !sim.job,
    },
    {
      id: 'store',
      label: 'Tech Store',
      sub: 'Upgrade phone or computer hardware',
      emoji: '🛍️',
      onTap: onOpenStore,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${isMac ? 'macOS' : 'Windows 11'} Desktop`}
      className={`fixed inset-0 z-[10000] flex flex-col overflow-hidden ${
        isMac
          ? 'bg-gradient-to-br from-[#1d2b64] via-[#5e3a87] to-[#f8cdda]'
          : 'bg-gradient-to-br from-[#022c6b] via-[#0a4b9c] to-[#1e88e5]'
      }`}
    >
      {/* macOS Top Menu Bar */}
      {isMac && (
        <header className="shrink-0 h-8 px-4 bg-black/35 backdrop-blur-xl text-white text-[12px] font-semibold flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-4">
            <span className="text-sm"></span>
            <span className="font-bold">Finder</span>
            <span className="hidden sm:inline opacity-80">File</span>
            <span className="hidden sm:inline opacity-80">Edit</span>
            <span className="hidden sm:inline opacity-80">Window</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] tabular-nums">
            <Wifi className="w-3.5 h-3.5" />
            <BatteryCharging className="w-4 h-4 text-emerald-300" />
            <span>{nowStr}</span>
            <button
              type="button"
              onClick={onClose}
              className="ml-1 px-2 py-0.5 rounded bg-white/15 hover:bg-white/30 font-bold"
            >
              Shut Down
            </button>
          </div>
        </header>
      )}

      {/* Desktop Area + Floating OS Window */}
      <div className="flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <div
          className={`w-full max-w-[680px] overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.55)] border ${
            isMac
              ? 'rounded-2xl bg-[#f5f5f7]/92 backdrop-blur-xl border-white/40 text-[#1d1d1f]'
              : 'rounded-xl bg-[#f3f3f3]/95 backdrop-blur-xl border-white/30 text-[#111827]'
          }`}
        >
          {/* Window Title Bar */}
          <div
            className={`px-4 py-2.5 flex items-center justify-between border-b ${
              isMac
                ? 'bg-[#e5e5e7]/90 border-black/10'
                : 'bg-white border-slate-200'
            }`}
          >
            {isMac ? (
              <>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] hover:brightness-90"
                  />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-xs font-bold text-[#3a3a3c] truncate px-2">
                  {comp.model} — Launchpad Portal
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[11px] font-bold text-[#007aff]"
                >
                  Exit
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-xs font-bold truncate">
                  <ChevronLeft className="w-4 h-4 cursor-pointer" onClick={onClose} />
                  <span>{comp.model} · Windows 11 Desktop</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span>—</span>
                  <span>▢</span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="px-2 py-0.5 rounded hover:bg-red-500 hover:text-white font-bold"
                  >
                    ✕
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Window Content */}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="text-lg font-black leading-tight">
                  Welcome back, {sim.name.split(' ')[0]}
                </h2>
                <p className="text-xs text-slate-600">
                  {comp.specs} · {isMac ? 'macOS Sequoia' : 'Windows 11 Pro'}
                </p>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-[10px] font-bold uppercase text-slate-500">Wallet</div>
                <div className="text-sm font-black text-emerald-700">{formatRand(sim.money)}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {apps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  disabled={app.disabled}
                  onClick={app.onTap}
                  className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    app.disabled
                      ? 'bg-slate-100 border-slate-200 opacity-55 cursor-not-allowed'
                      : isMac
                      ? 'bg-white hover:bg-blue-50 border-black/10 hover:border-blue-400 shadow-xs'
                      : 'bg-white hover:bg-sky-50 border-slate-200 hover:border-sky-500 shadow-xs'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-2xl shrink-0">
                    {app.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-black truncate">{app.label}</div>
                    <div className="text-[11px] text-slate-500 leading-snug">{app.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* macOS Floating Dock vs Windows 11 Centered Taskbar */}
      {isMac ? (
        <div className="shrink-0 pb-3 flex justify-center px-3">
          <div className="px-3 py-2 rounded-2xl bg-white/25 backdrop-blur-2xl border border-white/30 flex items-center gap-2.5 shadow-2xl">
            {apps.slice(0, 6).map((app) => (
              <button
                key={app.id}
                type="button"
                disabled={app.disabled}
                onClick={app.onTap}
                title={app.label}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/85 hover:scale-110 transition-transform flex items-center justify-center text-xl shadow disabled:opacity-40"
              >
                {app.emoji}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <footer className="shrink-0 h-12 px-4 bg-[#1c2431]/90 backdrop-blur-xl border-t border-white/15 text-white flex items-center justify-between">
          <div className="text-[11px] text-white/75 hidden sm:block truncate">
            {sim.city} · 24°C
          </div>
          <div className="flex items-center gap-2 mx-auto">
            <button
              type="button"
              onClick={onClose}
              title="Start"
              className="w-9 h-9 rounded-lg bg-sky-500/25 hover:bg-sky-500/40 flex items-center justify-center text-sky-300 font-black"
            >
              ⊞
            </button>
            {apps.slice(0, 5).map((app) => (
              <button
                key={app.id}
                type="button"
                disabled={app.disabled}
                onClick={app.onTap}
                title={app.label}
                className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center text-lg disabled:opacity-40"
              >
                {app.emoji}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[11px] tabular-nums">
            <Wifi className="w-3.5 h-3.5" />
            <span>{nowStr}</span>
          </div>
        </footer>
      )}
    </div>
  );
};
