import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import {
  CareerRowActionDef,
  CareerWorldId,
  formatRand,
  getBossMoodEmoji,
  SimState,
} from '../game/mylife';
import type { LifePathDef } from '../game/lifePathsData';
import {
  CriminalCompanyState,
  getHeatStatusLabel,
  getRepStatusLabel,
  getStreetRank,
  isStreetHustlerJob,
  RotatingStreetEvent,
  RotatingStreetEventChoice,
  STREET_HUSTLER_EVENTS,
  StreetRankDef,
  SYNDICATE_CREW_ROLES,
  SyndicateCrewRoleId,
} from '../game/criminalCompany';
import type { SoccerCareerState } from '../game/soccerCareerEngine';
import type { ScriptwriterModalKind } from './ScriptwriterModals';
import { StreetRankUpModal } from './StreetRankUpModal';

export interface StreetEventApplyPayload {
  logText: string;
  moneyDelta?: number;
  companyCashDelta?: number;
  heatDelta?: number;
  repDelta?: number;
  stockDelta?: number;
  happyDelta?: number;
  plugStatus?: 'Neutral' | 'Friendly' | 'Cut Off';
  rivalStatus?: 'Hostile' | 'Truce' | 'Respects You';
  toast: string;
  tone: 'good' | 'bad';
  advanceEventCounter?: boolean;
}

interface CareerBitlifeViewProps {
  sim: SimState;
  isBlack: boolean;
  mutedText: string;
  activeCareerWorld: CareerWorldId | null;
  activeLpDef: LifePathDef | null;
  crimCo: CriminalCompanyState;
  socState: SoccerCareerState;
  showOtherJobs: boolean;
  onToggleOtherJobs: () => void;
  onOpenBossOffice: () => void;
  onOpenCareerOffice: () => void;
  onOpenModal: (kind: ScriptwriterModalKind) => void;
  onRunTemplateAction: (action: CareerRowActionDef) => void;
  onOpenLifePathHub: () => void;
  onOpenCrimeCompany: () => void;
  onOpenSoccerCareer: () => void;
  onOpenUniversity: () => void;
  onOpenCourses: () => void;
  onStreetAction?: (payload: StreetEventApplyPayload) => { newRank?: StreetRankDef | null } | void;
  onHireStreetCrew?: (role: SyndicateCrewRoleId) => { ok: boolean; msg: string } | void;
  onFireStreetCrew?: (role: SyndicateCrewRoleId) => void;
  onLeaveTheStreets?: () => void;
  onOpenWorkplace?: () => void;
}

export const CareerBitlifeView: React.FC<CareerBitlifeViewProps> = ({
  sim,
  activeLpDef,
  crimCo,
  socState,
  showOtherJobs,
  onToggleOtherJobs,
  onOpenBossOffice,
  onOpenModal,
  onRunTemplateAction,
  onOpenLifePathHub,
  onOpenCrimeCompany,
  onOpenSoccerCareer,
  onStreetAction,
  onHireStreetCrew,
  onFireStreetCrew,
  onLeaveTheStreets,
  onOpenWorkplace,
}) => {
  const [bossPopupOpen, setBossPopupOpen] = useState(false);
  const [crewPopupOpen, setCrewPopupOpen] = useState(false);
  const [contactsPopupOpen, setContactsPopupOpen] = useState(false);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);
  const [activeStreetEvent, setActiveStreetEvent] = useState<RotatingStreetEvent | null>(null);
  const [rankUpPopup, setRankUpPopup] = useState<StreetRankDef | null>(null);
  const [inlineToast, setInlineToast] = useState<{ text: string; tone: 'good' | 'bad' } | null>(null);
  const [grindCount, setGrindCount] = useState(0);

  if (!sim.job) return null;

  const isHustler = isStreetHustlerJob(sim.job);
  const rowClass =
    'w-full min-h-[52px] px-2 py-2 flex items-center justify-between gap-2.5 text-left bg-white hover:bg-slate-50 active:bg-slate-100 transition-colors';

  const flashToast = (text: string, tone: 'good' | 'bad') => {
    setInlineToast({ text, tone });
    window.setTimeout(() => {
      setInlineToast((curr) => (curr?.text === text ? null : curr));
    }, 3200);
  };

  const handleStreetPayload = (payload: StreetEventApplyPayload) => {
    const prevRank = getStreetRank(crimCo.reputation);
    const res = onStreetAction?.(payload);
    flashToast(payload.toast, payload.tone);
    const nextRep = Math.max(0, Math.min(100, crimCo.reputation + (payload.repDelta ?? 0)));
    const nextRank = res?.newRank ?? getStreetRank(nextRep);
    if (nextRank && nextRank.level > prevRank.level) {
      setRankUpPopup(nextRank);
    }
  };

  const handlePickEventChoice = (choice: RotatingStreetEventChoice) => {
    setActiveStreetEvent(null);
    if (choice.riskChance && choice.riskFail && Math.random() < choice.riskChance) {
      handleStreetPayload({
        logText: choice.riskFail.logText,
        moneyDelta: choice.riskFail.moneyDelta,
        heatDelta: choice.riskFail.heatDelta,
        repDelta: choice.riskFail.repDelta,
        stockDelta: choice.riskFail.stockDelta,
        happyDelta: choice.riskFail.happyDelta,
        toast: choice.riskFail.toast,
        tone: 'bad',
      });
      return;
    }
    handleStreetPayload({
      logText: choice.logText,
      moneyDelta: choice.moneyDelta,
      heatDelta: choice.heatDelta,
      repDelta: choice.repDelta,
      stockDelta: choice.stockDelta,
      happyDelta: choice.happyDelta,
      plugStatus: choice.plugStatus,
      rivalStatus: choice.rivalStatus,
      toast: choice.toast,
      tone: choice.tone === 'red' && (choice.moneyDelta ?? 0) < 0 ? 'bad' : 'good',
    });
  };

  const triggerRandomStreetEvent = () => {
    const ev = STREET_HUSTLER_EVENTS[Math.floor(Math.random() * STREET_HUSTLER_EVENTS.length)];
    setActiveStreetEvent(ev);
  };

  // ==================== STREET HUSTLER (SELF-EMPLOYED) VIEW ====================
  if (isHustler) {
    const rank = getStreetRank(crimCo.reputation);
    const heatInfo = getHeatStatusLabel(crimCo.heat);
    const repWord = getRepStatusLabel(crimCo.reputation);
    const totalCrew = Object.values(crimCo.crew).reduce((sum, n) => sum + (n ?? 0), 0);
    const startedAge = crimCo.startedAge ?? sim.age;
    const plugStatus = crimCo.plugStatus ?? 'Neutral';
    const rivalStatus = crimCo.rivalStatus ?? 'Hostile';
    const totalCash = crimCo.companyCash + sim.money;

    return (
      <div className="bg-white text-[#000000]">
        {/* 110px DARK GRAFFITI STREET HUSTLER BANNER */}
        <div
          className="relative h-[110px] w-full bg-[#111827] text-white px-3 py-2.5 flex items-center justify-between gap-2 overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 20%, rgba(250,204,21,0.22) 0%, transparent 45%), radial-gradient(circle at 88% 82%, rgba(239,68,68,0.20) 0%, transparent 48%), repeating-linear-gradient(-22deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 8px, transparent 8px, transparent 18px)',
          }}
        >
          {/* Decorative graffiti spray slash */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -left-4 w-36 h-4 bg-[#FACC15]/20 -rotate-6 blur-[1px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute top-2 right-24 w-16 h-1 bg-[#22C55E]/40 rotate-12 pointer-events-none"
          />

          <div className="relative z-10 min-w-0">
            <div className="text-[20px] font-black leading-none tracking-tight flex items-center gap-1.5 drop-shadow">
              <span>🕶️</span>
              <span>
                <span className="text-white">STREET</span>{' '}
                <span className="text-[#FACC15] italic">HUSTLER</span>
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-300 mt-1.5 truncate">
              Self-Employed • {sim.name} • Est. Age {startedAge}
            </div>
            <div className="text-[10.5px] font-semibold text-white/75 truncate mt-0.5">
              {crimCo.companyName}
            </div>
          </div>

          <div className="relative z-10 shrink-0 text-right flex flex-col items-end gap-1">
            <span className="px-2.5 py-1 rounded-full bg-[#FACC15] text-[#111827] text-[10.5px] font-black tracking-wide uppercase shadow">
              RANK: {rank.title.toUpperCase()}
            </span>
            <span className="text-[11px] font-semibold text-white whitespace-nowrap">
              Rep: {repWord} • Heat: {heatInfo.label}
            </span>
          </div>
        </div>

        {/* 4 SMALL WHITE STAT CARDS IN ONE ROW */}
        <div className="grid grid-cols-4 gap-1.5 p-2 bg-slate-100 border-b border-[#E5E7EB]">
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] px-1.5 py-1.5 text-center">
            <div className="text-[10px] font-bold text-slate-500">💰 Cash</div>
            <div className="text-[11px] font-black text-[#16A34A] truncate tabular-nums">
              {formatRand(crimCo.companyCash)}
            </div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] px-1.5 py-1.5 text-center">
            <div className="text-[10px] font-bold text-slate-500">👥 Crew</div>
            <div className="text-[11px] font-black text-[#000000] tabular-nums">{totalCrew}</div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] px-1.5 py-1.5 text-center">
            <div className="text-[10px] font-bold text-slate-500">🔥 Heat</div>
            <div className={`text-[11px] font-black ${heatInfo.cls}`}>{heatInfo.label}</div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-[8px] px-1.5 py-1.5 text-center">
            <div className="text-[10px] font-bold text-slate-500">⭐ Rep</div>
            <div className="text-[11px] font-black text-[#0A1931] tabular-nums">
              {crimCo.reputation}/100
            </div>
          </div>
        </div>

        {inlineToast && (
          <div
            className={`px-3 py-1.5 text-[11.5px] font-bold ${
              inlineToast.tone === 'good' ? 'bg-[#22C55E] text-white' : 'bg-[#DC2626] text-white'
            }`}
          >
            {inlineToast.text}
          </div>
        )}

        {/* EXACT 7 SELF-EMPLOYED ROWS — NO BOSS, NO ANNUAL LEAVE, NO RAISE */}
        <div className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB] bg-white">
          {/* 1. Grind Corner */}
          <button
            type="button"
            onClick={() => {
              const cashEarned = 220 + Math.round(rank.level * 140 + Math.random() * 260);
              const repGain = 3 + (Math.random() > 0.5 ? 2 : 0);
              const rawHeat = 5 + Math.round(Math.random() * 5);
              const heatGain = Math.max(2, Math.round(rawHeat * (1 - rank.heatResistancePct / 100)));
              const snippets = [
                'Worked the corner hard near the taxi queue',
                'Moved fast flips during afternoon rush hour',
                'Regulars swung past the corner and paid cash',
                'Held down the block until sundown',
              ];
              const snip = snippets[Math.floor(Math.random() * snippets.length)];
              handleStreetPayload({
                logText: `🔥 ${snip}: +${formatRand(cashEarned)}, Rep +${repGain}, Heat +${heatGain}.`,
                companyCashDelta: cashEarned,
                repDelta: repGain,
                heatDelta: heatGain,
                toast: `🔥 +${formatRand(cashEarned)} · Rep +${repGain} · Heat +${heatGain}`,
                tone: 'good',
              });
              const nextGrind = grindCount + 1;
              setGrindCount(nextGrind);
              if (nextGrind % 2 === 0) {
                triggerRandomStreetEvent();
              }
            }}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">🔥</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#000000] leading-tight">Grind Corner</div>
                <div className="text-[12px] text-slate-500 truncate">
                  Work the corner, earn cash + rep, risk heat
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 2. Lay Low */}
          <button
            type="button"
            onClick={() => {
              handleStreetPayload({
                logText: '🏠 You laid low for a month to keep SAPS off your trail. Heat -30, Rep -5, earned R0.',
                heatDelta: -30,
                repDelta: -5,
                toast: '🏠 Laid low — Heat -30, Rep -5',
                tone: 'good',
              });
            }}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">🏠</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#000000] leading-tight">Lay Low</div>
                <div className="text-[12px] text-slate-500 truncate">
                  Hide 1 month, Heat -30, Rep -5
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 3. Street Event */}
          <button
            type="button"
            onClick={triggerRandomStreetEvent}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">🎲</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#000000] leading-tight">Street Event</div>
                <div className="text-[12px] text-slate-500 truncate">
                  Trigger a live street situation
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 4. My Crew (N) */}
          <button
            type="button"
            onClick={() => setCrewPopupOpen(true)}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">👥</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#000000] leading-tight">
                  My Crew ({totalCrew})
                </div>
                <div className="text-[12px] text-slate-500 truncate">
                  Hire / Fire / Pay crew, check morale
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 5. Contacts: Plug + Rival */}
          <button
            type="button"
            onClick={() => setContactsPopupOpen(true)}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">🤝</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#000000] leading-tight truncate">
                  Contacts: Plug + Rival
                </div>
                <div className="text-[12px] text-slate-500 truncate">
                  Mr. van der Merwe (Plug) • Rival: Hillbrow Crew
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 6. Syndicate Hub */}
          <button
            type="button"
            onClick={onOpenCrimeCompany}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">🕶️</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#0A1931] leading-tight">Syndicate Hub</div>
                <div className="text-[12px] text-slate-500 truncate">
                  Buy stock, sell, manage turf
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          {/* 7. Leave The Streets */}
          <button
            type="button"
            onClick={() => setLeaveConfirmOpen(true)}
            className={rowClass}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-lg leading-none shrink-0">🚪</span>
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-[#DC2626] leading-tight">
                  Leave The Streets
                </div>
                <div className="text-[12px] text-slate-500 truncate">
                  Quit hustling, go legit
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        </div>

        {/* MY CREW POPUP */}
        {crewPopupOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="My Crew"
            onClick={() => setCrewPopupOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[88%] max-w-[350px] max-h-[65dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="bg-[#0A1931] text-white px-3 py-2 flex items-center justify-between shrink-0">
                <div>
                  <div className="text-[14px] font-bold">👥 My Crew ({totalCrew})</div>
                  <div className="text-[10.5px] text-white/75">
                    Morale: {totalCrew > 0 ? 'Solid 😊' : 'Solo Hustler'} {rank.wageDiscountPct > 0 ? `• Wages -${rank.wageDiscountPct}%` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCrewPopupOpen(false)}
                  className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-white"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="divide-y divide-[#E5E7EB] overflow-y-auto bg-white">
                {SYNDICATE_CREW_ROLES.map((role) => {
                  const count = crimCo.crew[role.id] ?? 0;
                  const unlocked = rank.unlockedCrew.includes(role.id);
                  const wage = rank.wageDiscountPct > 0
                    ? Math.round(role.monthlyWage * (1 - rank.wageDiscountPct / 100))
                    : role.monthlyWage;
                  return (
                    <div
                      key={role.id}
                      className={`p-2.5 flex items-center justify-between gap-2 ${unlocked ? 'bg-white' : 'bg-slate-50 opacity-60'}`}
                    >
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-bold text-[#000000]">
                          {role.emoji} {role.title} x{count}
                        </div>
                        <div className="text-[10.5px] text-slate-500 truncate">
                          {unlocked ? `${formatRand(wage)}/cycle · ${role.note}` : 'Rank up to unlock'}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={count <= 0}
                          onClick={() => {
                            onFireStreetCrew?.(role.id);
                            flashToast(`Let go of 1 ${role.title}.`, 'bad');
                          }}
                          className="px-2 h-[30px] rounded-[6px] bg-[#E5E7EB] disabled:opacity-40 text-[#111827] text-[11px] font-bold"
                        >
                          Fire
                        </button>
                        <button
                          type="button"
                          disabled={!unlocked}
                          onClick={() => {
                            const res = onHireStreetCrew?.(role.id);
                            if (res && !res.ok) {
                              flashToast(res.msg, 'bad');
                            } else {
                              flashToast(`✅ Hired ${role.title}!`, 'good');
                            }
                          }}
                          className="px-2.5 h-[30px] rounded-[6px] bg-[#22C55E] disabled:bg-slate-300 text-white text-[11px] font-bold"
                        >
                          + Hire
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CONTACTS: PLUG + RIVAL POPUP */}
        {contactsPopupOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Contacts"
            onClick={() => setContactsPopupOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[88%] max-w-[350px] max-h-[65dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="bg-[#0A1931] text-white px-3 py-2 flex items-center justify-between shrink-0">
                <div>
                  <div className="text-[14px] font-bold">🤝 Street Contacts</div>
                  <div className="text-[10.5px] text-white/75">Equals, plugs &amp; rivals — no boss here</div>
                </div>
                <button
                  type="button"
                  onClick={() => setContactsPopupOpen(false)}
                  className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-white"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3 space-y-2.5 overflow-y-auto bg-white">
                {/* Plug: Mr. van der Merwe */}
                <div className="rounded-[8px] border border-[#E5E7EB] p-2.5 space-y-2 bg-slate-50">
                  <div>
                    <div className="text-[13px] font-bold text-[#000000]">
                      📦 Mr. van der Merwe — Plug
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600">
                      Status: <span className="text-[#0A1931]">{plugStatus}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setContactsPopupOpen(false);
                        onOpenCrimeCompany();
                      }}
                      className="w-full h-[36px] rounded-[6px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[12px] font-bold"
                    >
                      Buy from him
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setContactsPopupOpen(false);
                        if (totalCash < 450) {
                          flashToast('Need R450 to grab bigger supply.', 'bad');
                          return;
                        }
                        handleStreetPayload({
                          logText: 'You negotiated with Mr. van der Merwe as equals and got +5 bonus stock for R450!',
                          moneyDelta: -450,
                          stockDelta: 5,
                          repDelta: 2,
                          plugStatus: 'Friendly',
                          toast: '📦 Plug sent +5 stock! Status: Friendly',
                          tone: 'good',
                        });
                      }}
                      className="w-full h-[36px] rounded-[6px] bg-[#0A1931] text-white text-[12px] font-bold"
                    >
                      Ask for bigger supply (+5 stock R450)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setContactsPopupOpen(false);
                        handleStreetPayload({
                          logText: 'You cut ties with Mr. van der Merwe. Streets respect your independence, though he is annoyed.',
                          repDelta: 3,
                          plugStatus: 'Cut Off',
                          toast: '✂️ Cut ties with Mr. van der Merwe.',
                          tone: 'bad',
                        });
                      }}
                      className="w-full h-[34px] rounded-[6px] bg-[#E5E7EB] text-[#111827] text-[12px] font-bold"
                    >
                      Cut ties
                    </button>
                  </div>
                </div>

                {/* Rival: Hillbrow Crew */}
                <div className="rounded-[8px] border border-red-200 p-2.5 space-y-2 bg-red-50/50">
                  <div>
                    <div className="text-[13px] font-bold text-[#000000]">
                      🔪 Hillbrow Crew — Rival
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600">
                      Status: <span className="text-[#DC2626]">{rivalStatus}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setContactsPopupOpen(false);
                        const won = Math.random() > 0.4;
                        handleStreetPayload({
                          logText: won
                            ? 'You clashed with Hillbrow Crew and held your block! Rep +8.'
                            : 'Hillbrow Crew caught you slipping (-R500, Heat +12).',
                          moneyDelta: won ? 0 : -500,
                          repDelta: won ? 8 : -4,
                          heatDelta: 12,
                          rivalStatus: won ? 'Respects You' : 'Hostile',
                          toast: won ? '💪 Beat Hillbrow Crew! Rep +8' : '🤕 Tough fight — lost R500',
                          tone: won ? 'good' : 'bad',
                        });
                      }}
                      className="w-full h-[36px] rounded-[6px] bg-[#DC2626] text-white text-[12px] font-bold"
                    >
                      Fight
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setContactsPopupOpen(false);
                        if (totalCash < 800) {
                          flashToast('Need R800 for protection money.', 'bad');
                          return;
                        }
                        handleStreetPayload({
                          logText: 'You paid R800 protection to Hillbrow Crew for peace on the block.',
                          moneyDelta: -800,
                          heatDelta: -5,
                          rivalStatus: 'Truce',
                          toast: 'Paid R800 — temporary truce.',
                          tone: 'bad',
                        });
                      }}
                      className="w-full h-[36px] rounded-[6px] bg-[#0A1931] text-white text-[12px] font-bold"
                    >
                      Pay protection R800
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setContactsPopupOpen(false);
                        handleStreetPayload({
                          logText: 'You met the Hillbrow Crew leader and negotiated a street truce.',
                          repDelta: 3,
                          rivalStatus: 'Truce',
                          toast: '🤝 Truce negotiated! Rep +3',
                          tone: 'good',
                        });
                      }}
                      className="w-full h-[34px] rounded-[6px] bg-[#E5E7EB] text-[#111827] text-[12px] font-bold"
                    >
                      Negotiate
                    </button>
                  </div>
                </div>

                {/* Also allow viewing normal Street Actions stories inside Street Hustler */}
                <button
                  type="button"
                  onClick={() => {
                    setContactsPopupOpen(false);
                    onOpenLifePathHub();
                  }}
                  className="w-full h-[36px] rounded-[6px] bg-amber-100 border border-amber-300 text-amber-900 text-[12px] font-bold"
                >
                  🌍 Street Actions (Random street stories)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LEAVE THE STREETS CONFIRMATION */}
        {leaveConfirmOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Leave The Streets"
            onClick={() => setLeaveConfirmOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[88%] max-w-[330px] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden"
            >
              <div className="bg-[#DC2626] text-white px-3 py-2 flex items-center justify-between">
                <span className="text-[14px] font-bold">🚪 Leave The Streets?</span>
                <button
                  type="button"
                  onClick={() => setLeaveConfirmOpen(false)}
                  className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3 space-y-3 bg-white">
                <p className="text-[13px] text-[#111827] leading-snug">
                  If you leave, you lose your turf, crew, and stock. Your Rep stays. Are you sure?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLeaveConfirmOpen(false);
                      onLeaveTheStreets?.();
                    }}
                    className="h-[40px] rounded-[8px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[13px] font-bold"
                  >
                    Leave
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeaveConfirmOpen(false)}
                    className="h-[40px] rounded-[8px] bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] text-[13px] font-bold"
                  >
                    Stay
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ROTATING STREET EVENT POPUP */}
        {activeStreetEvent && (
          <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-3">
            <div className="w-[88%] max-w-[335px] max-h-[62dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col">
              <div className="bg-[#0A1931] px-3 py-2 flex items-center justify-between text-white shrink-0">
                <span className="text-[13.5px] font-bold truncate">
                  {activeStreetEvent.emoji} {activeStreetEvent.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveStreetEvent(null)}
                  className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-white"
                  aria-label="Close"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <div className="p-3 space-y-2 overflow-y-auto bg-white">
                <p className="text-[12.5px] text-[#000000] leading-snug">{activeStreetEvent.body}</p>
                <p className="text-[11px] font-semibold text-slate-500">{activeStreetEvent.tradeoff}</p>
                <div className="flex flex-col gap-1.5 pt-0.5">
                  {activeStreetEvent.choices.map((ch) => (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => handlePickEventChoice(ch)}
                      className={`w-full min-h-[38px] px-2 py-1.5 rounded-[8px] text-[12px] font-bold ${
                        ch.tone === 'green'
                          ? 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                          : ch.tone === 'red'
                          ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                          : ch.tone === 'grey'
                          ? 'bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827]'
                          : 'bg-[#0A1931] hover:bg-[#0F2340] text-white'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RANK UP CELEBRATION */}
        {rankUpPopup && (
          <StreetRankUpModal rank={rankUpPopup} onClose={() => setRankUpPopup(null)} />
        )}
      </div>
    );
  }

  // ==================== NORMAL EMPLOYED JOB VIEW (SCHOOL-STYLE 6 ROWS) ====================
  const yearsInJob = Math.max(0, Math.floor((sim.jobMonthsWorked ?? 0) / 12));
  const bossName = sim.bossName ?? 'Mr. Naidoo';
  const bossMood = sim.bossMood ?? 'Happy';
  const coworkersCount = sim.coworkers?.length ?? 0;

  const sixthRow = crimCo.unlocked || sim.job.sector === 'Criminal'
    ? {
        emoji: '🕶️',
        title: 'Syndicate Hub',
        subtitle: 'Buy stock, sell & manage crew',
        onClick: onOpenCrimeCompany,
      }
    : socState.unlocked
    ? {
        emoji: '⚽',
        title: 'Soccer Hub',
        subtitle: 'Matches, transfers & league table',
        onClick: onOpenSoccerCareer,
      }
    : activeLpDef
    ? {
        emoji: activeLpDef.emoji,
        title: `${activeLpDef.occupationName} Hub`,
        subtitle: 'Mentor, ranks & path missions',
        onClick: onOpenLifePathHub,
      }
    : {
        emoji: '💼',
        title: showOtherJobs ? 'Hide Other Jobs' : 'Browse Other Jobs',
        subtitle: 'Apply for another SA role',
        onClick: onToggleOtherJobs,
      };

  return (
    <div className="bg-white text-[#000000]">
      {/* ONE small white 2-line info card (School-style simplicity) */}
      <div className="px-2 py-2 border-b border-[#E5E7EB] bg-white space-y-0.5">
        <div className="text-[13px] font-bold text-[#000000] truncate">
          {sim.job.title} ({sim.job.isRandomPay ? 'Self-Employed' : `${formatRand(sim.job.monthlySalary)}/mo`}) — {sim.job.workplace}
        </div>
        <div className="text-[11.5px] text-slate-600 tabular-nums truncate">
          Perf {sim.workPerformance ?? 70}% | Rep {sim.reputation ?? 50}% | Years in job: {yearsInJob}y | Promotions: {sim.job.promotions ?? 0} | Warnings: {sim.jobWarnings ?? 0}/3
        </div>
      </div>

      {/* ONE simple white list */}
      <div className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB] bg-white">
        {onOpenWorkplace && (
          <button
            type="button"
            onClick={onOpenWorkplace}
            className="w-full min-h-[56px] px-2.5 py-2 flex items-center justify-between gap-2.5 text-left bg-[#EFF6FF] hover:bg-[#DBEAFE] active:bg-[#BFDBFE] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-xl leading-none shrink-0">🏢</span>
              <div className="min-w-0">
                <div className="text-[14px] font-black text-[#1E3A8A] leading-tight">
                  Workplace Portal
                </div>
                <div className="text-[11.5px] font-semibold text-[#1D4ED8] truncate">
                  Boss · Workmates · HR · Payslip · UIF · GEPF · SARS Tax
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#1E40AF] shrink-0" />
          </button>
        )}
        <button
          type="button"
          onClick={() =>
            onRunTemplateAction({
              id: 'generic_work_hard',
              emoji: '💼',
              title: 'Work Hard',
              subtitle: `Promo progress: ${sim.workHardCountSincePromo ?? 0}/5 — Updates in Life Log`,
              kind: 'work_hard',
            })
          }
          className={`${rowClass} ${sim.workHardCooldown > 0 ? 'opacity-55' : ''}`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none shrink-0">💼</span>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#000000] leading-tight">
                {sim.workHardCooldown > 0 ? `Work Hard (Wait ${sim.workHardCooldown}mo)` : 'Work Hard'}
              </div>
              <div className="text-[12px] text-slate-500 truncate">
                Promo progress: {sim.workHardCountSincePromo ?? 0}/5 — Updates in Life Log
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() =>
            onRunTemplateAction({
              id: 'generic_leave',
              emoji: '🏖️',
              title: 'Take Annual Leave',
              subtitle: 'Step away from work to recharge',
              kind: 'leave',
            })
          }
          className={rowClass}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none shrink-0">🏖️</span>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#000000] leading-tight">Take Annual Leave</div>
              <div className="text-[12px] text-slate-500 truncate">Step away from work to recharge</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() =>
            onRunTemplateAction({
              id: 'generic_work_event',
              emoji: '🎲',
              title: 'Work Event',
              subtitle: 'Trigger a live workplace situation',
              kind: 'work_event',
            })
          }
          className={rowClass}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none shrink-0">🎲</span>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#000000] leading-tight">Work Event</div>
              <div className="text-[12px] text-slate-500 truncate">Trigger a live workplace situation</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setBossPopupOpen(true)}
          className={rowClass}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none shrink-0">👑</span>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#000000] leading-tight truncate">
                Boss: {bossName}
              </div>
              <div className="text-[12px] text-slate-500 truncate">
                {getBossMoodEmoji(bossMood)} {bossMood} — Raise, Apologize &amp; Co-workers ({coworkersCount})
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() =>
            onRunTemplateAction({
              id: 'generic_quit',
              emoji: '🚪',
              title: 'Quit Job',
              subtitle: 'Resign and archive this role',
              kind: 'quit',
              tone: 'danger',
            })
          }
          className={rowClass}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none shrink-0">🚪</span>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#DC2626] leading-tight">Quit Job</div>
              <div className="text-[12px] text-slate-500 truncate">Resign and archive this role</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button type="button" onClick={sixthRow.onClick} className={rowClass}>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg leading-none shrink-0">{sixthRow.emoji}</span>
            <div className="min-w-0">
              <div className="text-[14px] font-bold text-[#0A1931] leading-tight">{sixthRow.title}</div>
              <div className="text-[12px] text-slate-500 truncate">{sixthRow.subtitle}</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      </div>

      {/* Compact Boss & Co-workers Popup (White body, #0A1931 dark navy header) */}
      {bossPopupOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Boss: ${bossName}`}
          onClick={() => setBossPopupOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[88%] max-w-[340px] max-h-[60dvh] rounded-[12px] bg-white border border-[#E5E7EB] text-[#000000] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="bg-[#0A1931] text-white px-3 py-2 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0 leading-tight">
                <div className="text-[14px] font-bold truncate">👑 {bossName}</div>
                <div className="text-[10.5px] text-white/80">
                  Mood: {getBossMoodEmoji(bossMood)} {bossMood} · Co-workers: {coworkersCount}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBossPopupOpen(false)}
                aria-label="Close"
                className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-3 space-y-2 overflow-y-auto bg-white">
              {!sim.job.isRandomPay && (
                <button
                  type="button"
                  onClick={() => {
                    setBossPopupOpen(false);
                    onRunTemplateAction({
                      id: 'generic_ask_raise',
                      emoji: '💰',
                      title: 'Ask for Raise',
                      subtitle: `Request higher pay from ${bossName}`,
                      kind: 'ask_raise',
                    });
                  }}
                  className="w-full h-[42px] rounded-[8px] bg-[#22C55E] hover:bg-[#16A34A] text-white text-[13px] font-bold"
                >
                  💰 Ask for Raise
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setBossPopupOpen(false);
                  onOpenBossOffice();
                }}
                className="w-full h-[42px] rounded-[8px] bg-[#0A1931] hover:bg-[#0F2340] text-white text-[13px] font-bold"
              >
                🚪 Knock on Door / Apologize
              </button>

              <button
                type="button"
                onClick={() => {
                  setBossPopupOpen(false);
                  onOpenModal('coworkers');
                }}
                className="w-full h-[42px] rounded-[8px] bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] text-[13px] font-bold"
              >
                👥 Co-workers ({coworkersCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
