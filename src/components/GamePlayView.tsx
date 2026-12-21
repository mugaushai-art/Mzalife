import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  ChevronLeft,
  Flame,
  Gift,
  Heart,
  Home,
  Lightbulb,
  MoreHorizontal,
  Plus,
  Minus,
  Smile,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { calculateNetWorth, formatZAR, getLifeStage } from '../game/engine';
import { ACHIEVEMENTS, PROPERTY_CATALOG, PROVINCES, VEHICLE_CATALOG } from '../game/saData';
import {
  DegreeProgram,
  JobOption,
  JournalEntry,
  LifeEventDilemma,
  PlayerCharacter,
  ProvinceId,
} from '../game/types';
import { ActivitiesTab } from './ActivitiesTab';
import { AssetsTab } from './AssetsTab';
import { CareerTab } from './CareerTab';
import { CharacterPortrait } from './CharacterPortrait';
import { RelationshipsTab } from './RelationshipsTab';

type BitLifeMenu = 'CAREER' | 'ASSETS' | 'RELATIONSHIPS' | 'ACTIVITIES';

interface GamePlayViewProps {
  player: PlayerCharacter;
  pendingDilemma: LifeEventDilemma | null;
  toastMessage: { text: string; tone: 'neutral' | 'positive' | 'warning' } | null;
  isMuted: boolean;
  canRewind: boolean;
  onToggleMute: () => void;
  onAgeUp: () => void;
  onRewindYear: () => void;
  onClaimHeirloom: () => void;
  onResolveDilemma: (choiceId: string) => void;
  onEnrollDegree: (deg: DegreeProgram, funding: 'NSFAS' | 'Student Loan' | 'Cash') => void;
  onApplyJob: (job: JobOption) => void;
  onResignJob: () => void;
  onWorkHarder: () => void;
  onToggleHustle: (hustleId: string) => void;
  onNpcAction: (
    npcId: string,
    action: 'spend_time' | 'braai' | 'ewallet' | 'argue' | 'ask_out' | 'lobola_marry' | 'break_up' | 'have_child'
  ) => void;
  onMeetNew: (kind: 'Friend' | 'Date') => void;
  onBuyVehicle: (item: (typeof VEHICLE_CATALOG)[number]) => void;
  onBuyProperty: (item: (typeof PROPERTY_CATALOG)[number]) => void;
  onToggleRentProperty: (propId: string) => void;
  onSellProperty: (propId: string) => void;
  onSellVehicle: (vehId: string) => void;
  onInvest: (name: string, type: 'ETF' | 'Bonds' | 'Crypto' | 'Stokvel', amount: number, expectedReturn: number, volatility: number) => void;
  onCashOutInvestment: (invId: string) => void;
  onActivity: (
    id:
      | 'gym'
      | 'library'
      | 'sangoma'
      | 'comrades'
      | 'powerball'
      | 'franschhoek'
      | 'solar'
      | 'medical_aid'
      | 'crime_pickpocket'
      | 'crime_tax_scam'
  ) => void;
  onRelocate: (provId: ProvinceId) => void;
}

export const GamePlayView: React.FC<GamePlayViewProps> = ({
  player,
  pendingDilemma,
  toastMessage,
  isMuted,
  canRewind,
  onToggleMute,
  onAgeUp,
  onRewindYear,
  onClaimHeirloom,
  onResolveDilemma,
  onEnrollDegree,
  onApplyJob,
  onResignJob,
  onWorkHarder,
  onToggleHustle,
  onNpcAction,
  onMeetNew,
  onBuyVehicle,
  onBuyProperty,
  onToggleRentProperty,
  onSellProperty,
  onSellVehicle,
  onInvest,
  onCashOutInvestment,
  onActivity,
  onRelocate,
}) => {
  const [activeMenu, setActiveMenu] = useState<BitLifeMenu>('CAREER');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const feedRef = useRef<HTMLDivElement | null>(null);

  const prov = PROVINCES[player.provinceId];
  const lifeStage = getLifeStage(player.age);
  const netWorth = calculateNetWorth(player);

  const groupedJournal = useMemo(() => {
    const groups = new Map<number, { age: number; year: number; entries: JournalEntry[] }>();
    const chronological = [...player.journal].reverse();
    for (const entry of chronological) {
      const existing = groups.get(entry.age);
      if (existing) {
        existing.entries.push(entry);
      } else {
        groups.set(entry.age, { age: entry.age, year: entry.year, entries: [entry] });
      }
    }
    return Array.from(groups.values()).sort((a, b) => a.age - b.age);
  }, [player.journal]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [player.age, player.journal.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (pendingDilemma) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (e.code === 'Space') {
        e.preventDefault();
        onAgeUp();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pendingDilemma, onAgeUp]);

  const handleDockSelect = (menu: BitLifeMenu) => {
    setActiveMenu(menu);
    setMobileMenuOpen(true);
  };

  const getBarColor = (val: number, isFame = false) => {
    if (isFame) return 'bg-[#FACC15]';
    if (val >= 55) return 'bg-[#22C55E]';
    if (val >= 30) return 'bg-[#F59E0B]';
    return 'bg-[#EF4444]';
  };

  const statRows = [
    { label: 'Happiness', value: player.stats.happiness, Icon: Smile, iconColor: 'text-[#FACC15]', isFame: false },
    { label: 'Health', value: player.stats.health, Icon: Heart, iconColor: 'text-[#EF4444]', isFame: false },
    { label: 'Smarts', value: player.stats.smarts, Icon: Lightbulb, iconColor: 'text-[#FEF08A]', isFame: false },
    { label: 'Looks', value: player.stats.looks, Icon: Flame, iconColor: 'text-[#FB923C]', isFame: false },
    { label: 'Fame', value: player.stats.fame, Icon: Sun, iconColor: 'text-[#FACC15]', isFame: true },
  ];

  const menuTitleMap: Record<BitLifeMenu, string> = {
    CAREER: player.age < 18 ? 'School & Education' : 'Occupation & Education',
    ASSETS: 'Assets & Finances',
    RELATIONSHIPS: 'Relationships',
    ACTIVITIES: 'Mzansi Activities',
  };

  const roleSummary = player.inPrisonYearsLeft > 0
    ? `Pollsmoor Prison (${player.inPrisonYearsLeft}y left)`
    : player.job
    ? `${player.job.title} · ${player.city}`
    : player.education.level !== 'None'
    ? `${player.education.level} · ${player.city}`
    : `${lifeStage} · ${player.city}, ${prov.name}`;

  const badgesCount = player.earnedBadges.length;
  const heirloomCount = (player.heirlooms ?? []).length;

  return (
    <main className="max-w-[1300px] mx-auto px-2 sm:px-6 lg:px-8 py-3 sm:py-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* PRIMARY DARK BITLIFE FRAME (7 cols on desktop, full width on mobile) */}
        <section className="lg:col-span-7 bg-[#1E2024] rounded-2xl border border-white/15 shadow-2xl flex flex-col h-[calc(100vh-92px)] min-h-[620px] max-h-[840px] relative overflow-hidden">
          {/* 1. PATTERNED NAVY CHARACTER HEADER BAND */}
          <div className="bitlife-pattern-bg px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <CharacterPortrait
                appearance={player.appearance}
                age={player.age}
                gender={player.gender}
                happiness={player.stats.happiness}
                inPrison={player.inPrisonYearsLeft > 0}
                alive={player.alive}
                size="sm"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {/* Minimal South Africa Flag Mark */}
                  <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] shrink-0" aria-label="South Africa">
                    <rect width="24" height="5.5" fill="#E03C31" />
                    <rect y="10.5" width="24" height="5.5" fill="#001489" />
                    <polygon points="0,0 10,8 0,16" fill="#000000" />
                    <path d="M0,1.5 L8.5,8 L0,14.5 M8.5,8 L24,8" stroke="#007749" strokeWidth="3.2" fill="none" />
                    <path d="M0,3 L6.5,8 L0,13" stroke="#FFB81C" strokeWidth="1.3" fill="none" />
                  </svg>
                  <h1 className="font-display text-base sm:text-lg font-bold text-[#22D3EE] underline decoration-[#22D3EE]/60 underline-offset-2 truncate">
                    {player.firstName} {player.lastName}
                  </h1>
                </div>
                <p className="text-xs text-[#67E8F9]/85 truncate mt-0.5">
                  {roleSummary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <div className={`font-mono text-base sm:text-xl font-extrabold tabular-nums leading-tight ${player.bankBalance < 0 ? 'text-[#F87171]' : 'text-[#4ADE80]'}`}>
                  {formatZAR(player.bankBalance)}
                </div>
                <div className="text-[11px] font-semibold text-[#22D3EE]">
                  Bank Balance · Net {formatZAR(netWorth)}
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 2. BITLIFE MILESTONE PROGRESS STRIP */}
          <div className="bg-[#0B3554] border-b border-white/10 px-4 py-1.5 grid grid-cols-3 gap-3 text-[11px] shrink-0">
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[#67E8F9] tabular-nums">
                <span>Age {player.age}</span>
                <span>{player.currentYear}</span>
              </div>
              <div className="h-1 bg-black/35 rounded-full overflow-hidden">
                <div className="h-full bg-[#22C55E]" style={{ width: `${Math.min(100, player.age)}%` }} />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[#67E8F9] tabular-nums">
                <span>Badges</span>
                <span>{badgesCount}/{ACHIEVEMENTS.length}</span>
              </div>
              <div className="h-1 bg-black/35 rounded-full overflow-hidden">
                <div className="h-full bg-[#38BDF8]" style={{ width: `${Math.round((badgesCount / ACHIEVEMENTS.length) * 100)}%` }} />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[#67E8F9] tabular-nums">
                <span>Heirlooms</span>
                <span>{heirloomCount}</span>
              </div>
              <div className="h-1 bg-black/35 rounded-full overflow-hidden">
                <div className="h-full bg-[#FACC15]" style={{ width: `${Math.min(100, heirloomCount * 25)}%` }} />
              </div>
            </div>
          </div>

          {/* Toast Notification */}
          {toastMessage && (
            <div
              role="status"
              className={`px-4 py-2 text-xs font-semibold border-b shrink-0 ${
                toastMessage.tone === 'positive'
                  ? 'bg-[#064E3B] border-[#10B981]/30 text-[#6EE7B7]'
                  : toastMessage.tone === 'warning'
                  ? 'bg-[#78350F] border-[#F59E0B]/30 text-[#FDE68A]'
                  : 'bg-[#1F2937] border-white/10 text-white'
              }`}
            >
              {toastMessage.text}
            </div>
          )}

          {/* 3. DARK CHARCOAL SCROLLING LIFE FEED (OR MOBILE SHEET) */}
          {mobileMenuOpen ? (
            <div className="lg:hidden flex-1 flex flex-col bg-[#16181C] overflow-hidden">
              <div className="px-4 py-3 bg-[#0B2942] border-b border-white/10 flex items-center justify-between shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1 text-sm font-semibold text-[#22D3EE]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Life
                </button>
                <span className="font-display text-base font-bold text-white">
                  {menuTitleMap[activeMenu]}
                </span>
                <span className="w-10" />
              </div>
              <div className="flex-1 overflow-y-auto p-4 journal-scroll">
                {activeMenu === 'CAREER' && (
                  <CareerTab
                    player={player}
                    onEnrollDegree={onEnrollDegree}
                    onApplyJob={onApplyJob}
                    onResignJob={onResignJob}
                    onWorkHarder={onWorkHarder}
                    onToggleHustle={onToggleHustle}
                  />
                )}
                {activeMenu === 'RELATIONSHIPS' && (
                  <RelationshipsTab player={player} onNpcAction={onNpcAction} onMeetNew={onMeetNew} />
                )}
                {activeMenu === 'ASSETS' && (
                  <AssetsTab
                    player={player}
                    onBuyVehicle={onBuyVehicle}
                    onBuyProperty={onBuyProperty}
                    onToggleRentProperty={onToggleRentProperty}
                    onSellProperty={onSellProperty}
                    onSellVehicle={onSellVehicle}
                    onInvest={onInvest}
                    onCashOutInvestment={onCashOutInvestment}
                  />
                )}
                {activeMenu === 'ACTIVITIES' && (
                  <ActivitiesTab player={player} onActivity={onActivity} onRelocate={onRelocate} />
                )}
              </div>
            </div>
          ) : (
            <div className="relative flex-1 flex flex-col overflow-hidden bg-[#1F2023]">
              <div
                ref={feedRef}
                className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-5 journal-scroll pb-12"
              >
                {groupedJournal.map((group) => (
                  <div key={group.age} className="space-y-1.5">
                    <h2 className="font-display text-sm font-bold text-[#2DD4BF] tabular-nums">
                      Age: {group.age} {group.age === 1 ? 'year' : 'years'}
                    </h2>
                    <div className="space-y-1.5">
                      {group.entries.map((entry) => (
                        <p
                          key={entry.id}
                          className={`text-sm leading-relaxed ${
                            entry.tone === 'positive'
                              ? 'text-[#4ADE80]'
                              : entry.tone === 'milestone'
                              ? 'text-white font-medium'
                              : entry.tone === 'danger'
                              ? 'text-[#F87171]'
                              : entry.tone === 'warning'
                              ? 'text-[#FBBF24]'
                              : 'text-[#D1D5DB]'
                          }`}
                        >
                          {entry.text}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Signature Yellow "New Heirloom!" Action Ribbon above Dock */}
              {player.pendingHeirloom && !pendingDilemma && (
                <div className="px-4 pb-3 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={onClaimHeirloom}
                    className="pointer-events-auto px-4 py-1.5 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-black font-display text-xs font-extrabold shadow-lg flex items-center gap-1.5 transition-transform active:scale-95"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    New Heirloom!
                  </button>
                </div>
              )}
            </div>
          )}

          {/* BITLIFE DECISION POPUP OVERLAY */}
          {pendingDilemma && (
            <div className="absolute inset-0 z-20 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4">
              <div className="bg-[#1B1E23] w-full max-w-md rounded-2xl border border-white/15 shadow-2xl overflow-hidden">
                <div className="bitlife-pattern-bg px-5 py-3.5 text-white flex items-center justify-between border-b border-white/10">
                  <span className="text-xs font-bold text-[#FACC15]">
                    {pendingDilemma.category} · Age {player.age}
                  </span>
                  <span className="text-xs text-[#67E8F9] font-mono tabular-nums">{player.currentYear}</span>
                </div>
                <div className="p-5 sm:p-6 space-y-4">
                  <h2 className="font-display text-xl font-bold text-white text-balance">
                    {pendingDilemma.title}
                  </h2>
                  <p className="text-sm text-[#D1D5DB] leading-relaxed">
                    {pendingDilemma.description}
                  </p>
                  <div className="space-y-2 pt-1">
                    {pendingDilemma.choices.map((choice) => {
                      const lacksCash =
                        choice.minCashRequired !== undefined && player.bankBalance < choice.minCashRequired;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          disabled={lacksCash}
                          onClick={() => onResolveDilemma(choice.id)}
                          className={`w-full px-4 py-3 rounded-xl text-left border transition-all flex items-center justify-between gap-3 ${
                            lacksCash
                              ? 'bg-[#262930] border-white/5 text-white/35 cursor-not-allowed'
                              : 'bg-[#16A34A] hover:bg-[#15803D] border-[#22C55E]/40 text-white shadow-xs'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-bold">{choice.label}</div>
                            {choice.sublabel && (
                              <div className={`text-xs mt-0.5 ${lacksCash ? 'text-white/30' : 'text-white/85'}`}>
                                {choice.sublabel}
                              </div>
                            )}
                          </div>
                          {lacksCash && (
                            <span className="text-[11px] font-mono text-[#F87171] shrink-0">Need Cash</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. DEEP NAVY 5-SLOT ACTION DOCK (ABOVE STAT BARS, EXACT BITLIFE ORDER) */}
          <div className="bg-[#0B2A45] border-t border-white/15 grid grid-cols-5 items-center divide-x divide-white/10 shrink-0 relative z-10">
            <button
              type="button"
              onClick={() => handleDockSelect('CAREER')}
              className={`flex flex-col items-center justify-center py-2.5 px-1 transition-colors ${
                activeMenu === 'CAREER' ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <span className="w-9 h-9 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shadow-sm">
                <Briefcase className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-semibold text-white mt-1 whitespace-nowrap">
                {player.age < 18 ? 'School' : 'Occupation'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleDockSelect('ASSETS')}
              className={`flex flex-col items-center justify-center py-2.5 px-1 transition-colors ${
                activeMenu === 'ASSETS' ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <span className="w-9 h-9 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shadow-sm">
                <Home className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-semibold text-white mt-1 whitespace-nowrap">Assets</span>
            </button>

            {/* Center Big Circular Green + Age Button & Small Red - Age Rewind */}
            <div className="flex items-center justify-center relative py-2">
              <div className="relative -mt-6 -mb-3 flex items-center justify-center">
                <button
                  type="button"
                  disabled={!!pendingDilemma}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onAgeUp();
                  }}
                  aria-label="Age up one year"
                  className={`w-[68px] h-[68px] rounded-full border-[3.5px] border-white shadow-xl flex flex-col items-center justify-center transition-transform ${
                    pendingDilemma
                      ? 'bg-[#475569] cursor-not-allowed opacity-75'
                      : 'bg-[#16A34A] hover:bg-[#15803D] active:scale-95 text-white'
                  }`}
                >
                  <Plus className="w-8 h-8 stroke-[3]" />
                  <span className="text-[11px] font-extrabold leading-none -mt-1">Age</span>
                </button>

                {canRewind && !pendingDilemma && (
                  <button
                    type="button"
                    onClick={onRewindYear}
                    title="Rewind 1 year"
                    aria-label="Rewind one year"
                    className="absolute -bottom-1 -right-2.5 w-8 h-8 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] border-2 border-white text-white shadow-md flex flex-col items-center justify-center transition-transform active:scale-90"
                  >
                    <Minus className="w-3.5 h-3.5 stroke-[3]" />
                    <span className="text-[8px] font-bold leading-none -mt-0.5">Age</span>
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleDockSelect('RELATIONSHIPS')}
              className={`flex flex-col items-center justify-center py-2.5 px-1 transition-colors ${
                activeMenu === 'RELATIONSHIPS' ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <span className="w-9 h-9 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shadow-sm">
                <Heart className="w-4 h-4 fill-white" />
              </span>
              <span className="text-[11px] font-semibold text-white mt-1 whitespace-nowrap">Relationships</span>
            </button>

            <button
              type="button"
              onClick={() => handleDockSelect('ACTIVITIES')}
              className={`flex flex-col items-center justify-center py-2.5 px-1 transition-colors ${
                activeMenu === 'ACTIVITIES' ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <span className="w-9 h-9 rounded-full bg-[#14B8A6] text-white flex items-center justify-center shadow-sm">
                <MoreHorizontal className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-semibold text-white mt-1 whitespace-nowrap">Activities</span>
            </button>
          </div>

          {/* 5. BOTTOM DARK NAVY PATTERNED STAT BARS PANEL (BELOW ACTION DOCK, EXACT BITLIFE ORDER) */}
          <div className="bitlife-pattern-bg px-4 sm:px-6 py-3 space-y-1.5 border-t border-white/10 shrink-0">
            {statRows.map((row) => {
              const Icon = row.Icon;
              return (
                <div key={row.label} className="flex items-center gap-2.5">
                  <span className="w-16 text-right text-xs font-bold text-[#38BDF8] shrink-0">
                    {row.label}
                  </span>
                  <Icon className={`w-4 h-4 shrink-0 ${row.iconColor}`} />
                  <div className="flex-1 h-3.5 bg-black/50 border border-white/10 rounded-[3px] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-200 ${getBarColor(row.value, row.isFame)}`}
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-mono text-xs font-bold text-[#38BDF8] tabular-nums shrink-0">
                    {row.value}%
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* DESKTOP DARK BITLIFE MENU DRAWER (5 cols on desktop) */}
        <aside className="hidden lg:flex lg:col-span-5 bg-[#181B20] rounded-2xl border border-white/15 shadow-2xl flex-col h-[calc(100vh-92px)] min-h-[620px] max-h-[840px] overflow-hidden">
          <div className="bitlife-pattern-bg border-b border-white/10 px-5 py-3.5 flex items-center justify-between shrink-0">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                {menuTitleMap[activeMenu]}
              </h2>
              <p className="text-xs text-[#67E8F9]/85">
                {player.city}, {prov.name} · Press Spacebar to Age
              </p>
            </div>
            <span className="text-xs font-mono text-[#FACC15] tabular-nums">
              {player.currentYear}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 journal-scroll">
            {activeMenu === 'CAREER' && (
              <CareerTab
                player={player}
                onEnrollDegree={onEnrollDegree}
                onApplyJob={onApplyJob}
                onResignJob={onResignJob}
                onWorkHarder={onWorkHarder}
                onToggleHustle={onToggleHustle}
              />
            )}

            {activeMenu === 'RELATIONSHIPS' && (
              <RelationshipsTab player={player} onNpcAction={onNpcAction} onMeetNew={onMeetNew} />
            )}

            {activeMenu === 'ASSETS' && (
              <AssetsTab
                player={player}
                onBuyVehicle={onBuyVehicle}
                onBuyProperty={onBuyProperty}
                onToggleRentProperty={onToggleRentProperty}
                onSellProperty={onSellProperty}
                onSellVehicle={onSellVehicle}
                onInvest={onInvest}
                onCashOutInvestment={onCashOutInvestment}
              />
            )}

            {activeMenu === 'ACTIVITIES' && (
              <ActivitiesTab player={player} onActivity={onActivity} onRelocate={onRelocate} />
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};
