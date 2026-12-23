import React, { useState } from 'react';
import { Briefcase, Clapperboard, Lock, Search, ShieldAlert, ShoppingBag, Users } from 'lucide-react';
import {
  createDefaultPrisonRelationships,
  ensurePrisonDetails,
  EscapeMethodId,
  formatPrisonSentenceLeft,
  formatRand,
  PRISON_COMMISSARY_CATALOG,
  PRISON_JOBS_CATALOG,
  PrisonJobId,
  PrisonModeActivityId,
  PrisonRelationshipPerson,
  SimState,
} from '../game/mylife';

// 1. PRISON ACTIVITIES TAB (NO GYM / CINEMA / CLUB / TRAVEL / PARTY / DATE)
export const PrisonActivitiesPanel: React.FC<{
  sim: SimState;
  onActivity: (actId: PrisonModeActivityId) => void;
  onOpenPrisonScreen: () => void;
  onAttemptEscape: (method: EscapeMethodId) => void;
  onOpenMovieStories: () => void;
}> = ({ sim, onActivity, onOpenPrisonScreen, onAttemptEscape, onOpenMovieStories }) => {
  const [escapeOpen, setEscapeOpen] = useState(false);
  if (!sim.prison?.inPrison) return null;
  const p = ensurePrisonDetails({ ...sim.prison });
  const gangFailed = Boolean(p.gangStorylineFailed || p.isLifeSentence || p.sentenceMonths >= 300);

  const activities: { id: PrisonModeActivityId; emoji: string; title: string; effect: string }[] = [
    { id: 'exercise_yard', emoji: '🏋️', title: 'Exercise Yard', effect: 'Health +10, Strength +5' },
    {
      id: 'work_shift',
      emoji: '🧹',
      title: `Work Shift (${p.prisonJob ?? 'Pick Job First'})`,
      effect: '+R80–R150 Commissary, Behaviour +3–8 (Random Events)',
    },
    { id: 'read_book', emoji: '📖', title: 'Read Book', effect: 'Smarts +5' },
    { id: 'pray', emoji: '🙏', title: 'Pray', effect: 'Happiness +5, Behaviour +5' },
    { id: 'play_soccer', emoji: '⚽', title: 'Play Soccer in Yard', effect: 'Respect +3' },
    { id: 'write_letter', emoji: '✉️', title: 'Write Letter to Family', effect: 'Happiness +4, Mom & Dad +6' },
    { id: 'family_visiting', emoji: '🫂', title: 'Visit - Family Visiting Day', effect: 'Happiness +8 (+R100 chance)' },
  ];

  const thaboFriend =
    p.prisonRelationships?.find((r) => r.id === 'small_thabo')?.status === 'Friend' ||
    p.inmates?.find((i) => i.id === 'small_thabo')?.status === 'Friend';

  const inSolitary = (p.solitaryMonthsLeft ?? 0) > 0;
  const inHospital = (p.hospitalMonthsLeft ?? 0) > 0;

  return (
    <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-3 flex flex-col gap-3 bg-[#0F172A] text-white journal-scroll box-border">
      <div className="shrink-0 rounded-[12px] bg-[#1E293B] border border-white/10 p-3 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-orange-300 truncate">
            🔒 Prison Mode Activities
          </div>
          <div className="text-[12px] text-[#94A3B8] truncate">
            {p.facilityName} · {formatPrisonSentenceLeft(p)} · {formatRand(p.commissaryMoney ?? 0)}
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenPrisonScreen}
          className="rounded-[10px] bg-[#F97316] hover:bg-orange-400 text-white px-3 py-1.5 text-[12px] font-bold shrink-0"
        >
          Cell Block
        </button>
      </div>

      {inSolitary && (
        <div className="shrink-0 rounded-[12px] bg-[#78350F] border border-[#F59E0B] p-3 text-[12.5px] text-white leading-snug break-words">
          🔒 You are in Solitary Confinement for 1 month — open Cell Block and tap Serve Time first.
        </div>
      )}

      {inHospital && (
        <div className="shrink-0 rounded-[12px] bg-[#7F1D1D] border border-[#EF4444] p-3 text-[12.5px] text-white leading-snug break-words">
          🏥 You are recovering in Prison Hospital — open Cell Block and tap Serve Time first.
        </div>
      )}

      {gangFailed && (
        <div className="shrink-0 rounded-[12px] bg-[#7F1D1D] border border-[#EF4444] p-3 flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] font-bold text-white">
              ⚠️ Gang Storyline Failed
            </div>
            <div className="text-[11.5px] text-[#FCA5A5] leading-snug">
              Life / 25+ Year Sentence — Prison Storylines unlocked!
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenMovieStories}
            className="rounded-[10px] bg-[#EF4444] hover:bg-[#DC2626] text-white px-3 py-1.5 text-[12px] font-bold shrink-0"
          >
            Storylines
          </button>
        </div>
      )}

      <div className="shrink-0 flex flex-col gap-2">
        {activities.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => onActivity(act.id)}
            className="w-full rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 px-3.5 py-2.5 text-left flex items-center justify-between gap-3 box-border"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <span className="text-[22px] leading-none shrink-0">{act.emoji}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-bold text-white leading-snug break-words">{act.title}</div>
                <div className="text-[11.5px] text-[#94A3B8] leading-snug break-words">{act.effect}</div>
              </div>
            </div>
            <span className="text-[12px] font-bold text-orange-300 shrink-0 whitespace-nowrap">Do →</span>
          </button>
        ))}
      </div>

      {/* ESCAPE TRIAL-AND-ERROR SECTION */}
      <div className="shrink-0 rounded-[12px] bg-[#7F1D1D] border border-[#EF4444] p-3 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => setEscapeOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-left"
        >
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-bold text-white flex items-center gap-1.5 leading-snug">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Prison Escape (Trial &amp; Error)</span>
            </div>
            <div className="text-[11.5px] text-[#FCA5A5]">
              Knowledge: {(p.knowledge ?? []).length}
            </div>
          </div>
          <span className="text-[12px] font-bold text-white bg-black/25 px-2.5 py-1 rounded-md shrink-0">
            {escapeOpen ? 'Hide' : 'Open'}
          </span>
        </button>

        {escapeOpen && (
          <div className="flex flex-col gap-2.5 pt-2 border-t border-white/15">
            <p className="text-[12.5px] text-white leading-[1.45] whitespace-normal break-words">
              Success sets you FREE (Fugitive Danger 100). Failure adds +5 Years, Solitary (1 mo), -20 Health, wipes Tools &amp; Job and KEEPS your learned Knowledge (+15% each try).
            </p>
            <div className="text-[12px] text-[#FCA5A5] flex flex-col gap-0.5 leading-snug">
              <div>Tools: {(p.tools ?? []).length > 0 ? (p.tools ?? []).join(', ') : 'None'}</div>
              <div>Job: {p.prisonJob ?? 'None'}</div>
              <div>Warder: {p.warderName ?? 'Warder Nkosi'}</div>
            </div>
            {(p.knowledge ?? []).length > 0 && (
              <div className="rounded-[10px] bg-[#1E293B] border border-amber-400/50 p-2.5 text-[11.5px] text-amber-100 flex flex-col gap-0.5">
                <div className="font-bold text-amber-300">🧠 Learned Knowledge</div>
                {(p.knowledge ?? []).map((k) => (
                  <div key={k} className="break-words">• {k}</div>
                ))}
              </div>
            )}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onAttemptEscape('climb_fence')}
                className="w-full rounded-[10px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 p-2.5 text-left"
              >
                <div className="text-[13px] font-bold text-white">🧗 Fence Climb</div>
                <div className="text-[11.5px] text-[#94A3B8] break-words">
                  Wire Cutter · STR {p.strength ?? 45}/60 · Civ Clothes
                </div>
              </button>
              <button
                type="button"
                onClick={() => onAttemptEscape('dig_tunnel')}
                className="w-full rounded-[10px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 p-2.5 text-left"
              >
                <div className="text-[13px] font-bold text-white">⛏️ Dig Tunnel</div>
                <div className="text-[11.5px] text-[#94A3B8] break-words">
                  Spoon · {p.tunnelDaysProgress ?? 0}/30d · Laundry Job
                </div>
              </button>
              <button
                type="button"
                onClick={() => onAttemptEscape('bribe_warder')}
                className="w-full rounded-[10px] bg-[#1E293B] hover:bg-[#334155] border border-amber-400/50 p-2.5 text-left"
              >
                <div className="text-[13px] font-bold text-amber-200">💵 Bribe Warder R2000</div>
                <div className="text-[11.5px] text-[#94A3B8] break-words">
                  On duty: {p.warderName ?? 'Warder Nkosi'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onAttemptEscape('laundry_truck')}
                className="w-full rounded-[10px] bg-[#1E293B] hover:bg-[#334155] border border-white/10 p-2.5 text-left"
              >
                <div className="text-[13px] font-bold text-white">🚚 Laundry Truck</div>
                <div className="text-[11.5px] text-[#94A3B8] break-words">
                  Laundry Job · Thabo {thaboFriend ? 'Friend ✓' : 'Neutral'} · Civ Clothes
                </div>
              </button>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onOpenMovieStories}
        className="shrink-0 w-full rounded-[12px] bg-[#1E293B] hover:bg-[#334155] border border-purple-400/40 px-3.5 py-3 flex items-center justify-between gap-2 text-left mt-auto"
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Clapperboard className="w-5 h-5 text-[#FACC15] shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-bold text-white truncate">50 Storylines &amp; Pack</div>
            <div className="text-[11px] text-[#94A3B8] truncate">Play #1 Prison Inside or export pack</div>
          </div>
        </div>
        <span className="text-[12px] font-bold text-[#FACC15] shrink-0">Open ›</span>
      </button>
    </main>
  );
};

// 2. PRISON RELATIONSHIPS TAB (FULL SCREEN - ONLY THE 8 PRISON CONTACTS)
export const PrisonRelationshipsPanel: React.FC<{
  sim: SimState;
  onInteract: (relId: PrisonRelationshipPerson['id'], action: 'talk' | 'befriend' | 'ask_help') => void;
  onClose: () => void;
}> = ({ sim, onInteract, onClose }) => {
  const [query, setQuery] = useState('');
  if (!sim.prison?.inPrison) return null;
  const p = ensurePrisonDetails({ ...sim.prison });
  const list = p.prisonRelationships ?? createDefaultPrisonRelationships();
  const q = query.trim().toLowerCase();
  const filtered = q
    ? list.filter((r) => r.name.toLowerCase().includes(q) || r.role.toLowerCase().includes(q) || r.status.toLowerCase().includes(q))
    : list;

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#101218] text-white overflow-hidden">
      <div className="px-3.5 py-2.5 bg-[#191D28] border-b border-white/12 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-[#0B2B53] hover:bg-[#103B70] text-white px-3 py-1 text-xs font-extrabold shrink-0"
        >
          ← Life
        </button>
        <div className="flex items-center gap-1.5 text-sm font-black text-orange-300 truncate">
          <Users className="w-4 h-4 shrink-0" />
          <span>Prison Contacts ({list.length})</span>
        </div>
        <span className="text-xs font-mono font-bold text-amber-300 tabular-nums shrink-0">
          {formatRand(p.commissaryMoney ?? 0)}
        </span>
      </div>

      <div className="p-3 border-b border-white/10 shrink-0">
        <div className="relative">
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prison contacts (Thabo, Big Joe, Warder, Mom, Lawyer...)"
            className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-orange-400"
          />
        </div>
      </div>

      <main className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-2.5 journal-scroll">
        {filtered.map((person) => (
          <div
            key={person.id}
            className="rounded-2xl bg-white/[0.05] border border-white/12 p-3 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl leading-none shrink-0">{person.emoji}</span>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-white truncate">
                    {person.name}
                  </div>
                  <div className="text-[11px] text-white/65 truncate">
                    {person.role} · Status:{' '}
                    <span
                      className={
                        person.status === 'Friend'
                          ? 'text-emerald-300 font-bold'
                          : person.status === 'Enemy' || person.status === 'Bully'
                          ? 'text-red-300 font-bold'
                          : 'text-amber-200 font-bold'
                      }
                    >
                      {person.status}
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-amber-300 tabular-nums shrink-0">
                {person.relation}%
              </span>
            </div>

            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  person.relation >= 65 ? 'bg-emerald-400' : person.relation >= 35 ? 'bg-amber-400' : 'bg-red-400'
                }`}
                style={{ width: `${person.relation}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => onInteract(person.id, 'talk')}
                className="rounded-xl bg-white/10 hover:bg-white/20 py-2 text-[11px] font-bold"
              >
                💬 Talk
              </button>
              <button
                type="button"
                onClick={() => onInteract(person.id, 'befriend')}
                className="rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 py-2 text-[11px] font-bold text-emerald-100"
              >
                🤝 Bond
              </button>
              <button
                type="button"
                onClick={() => onInteract(person.id, 'ask_help')}
                className="rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/35 py-2 text-[11px] font-bold text-amber-100"
              >
                🔎 Ask / Tip
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

// 3. PRISON ASSETS TAB (COMMISSARY SHOP + ESCAPE TOOLS - NO CARS/HOUSES/BUSINESSES)
export const PrisonAssetsPanel: React.FC<{
  sim: SimState;
  onBuyItem: (itemId: string) => void;
  onFreeSpoon: () => void;
  onTransferFromBank: (amount: number, toastOverride?: string) => { ok: boolean; msg: string };
  onWorkShift: () => void;
  onFamilyVisit: () => void;
  onOpenJobs: () => void;
  onBack: () => void;
}> = ({ sim, onBuyItem, onFreeSpoon, onTransferFromBank, onWorkShift, onFamilyVisit, onOpenJobs, onBack }) => {
  const [transferOpen, setTransferOpen] = useState(false);
  const [customMode, setCustomMode] = useState(false);
  const [transferAmount, setTransferAmount] = useState(500);
  const [transferError, setTransferError] = useState<string | null>(null);
  const [popupItem, setPopupItem] = useState<{
    mode: 'locked' | 'owned';
    id: string;
    name: string;
    emoji: string;
    price: number;
    needMoney: number;
    minRespect?: number;
    usedFor: string;
    reason: string;
    unlockPath: string;
  } | null>(null);

  if (!sim.prison?.inPrison) return null;
  const p = ensurePrisonDetails({ ...sim.prison });
  const comm = p.commissaryMoney ?? 0;
  const bank = sim.money ?? 0;
  const respect = p.respect ?? 0;
  const behaviour = p.conduct ?? 0;
  const ownedAssets = p.prisonAssets ?? [];
  const ownedTools = p.tools ?? [];
  const warder = p.warderName ?? 'Warder Nkosi';
  const currentJobDef = p.prisonJob
    ? PRISON_JOBS_CATALOG.find((j) => j.id === p.prisonJob) ?? null
    : null;
  const hasSpoon = ownedTools.includes('Spoon');

  const cellAssets = PRISON_COMMISSARY_CATALOG.filter((i) => i.kind === 'asset');
  const escapeTools = PRISON_COMMISSARY_CATALOG.filter((i) => i.kind === 'tool');

  const openTransferModal = (initialAmt?: number) => {
    setTransferError(null);
    setCustomMode(false);
    const defaultAmt =
      bank > 0 ? Math.min(bank, Math.max(1, Math.floor(initialAmt ?? 500))) : 0;
    setTransferAmount(defaultAmt);
    setTransferOpen(true);
  };

  const getItemState = (item: (typeof PRISON_COMMISSARY_CATALOG)[number]) => {
    const owned =
      item.kind === 'tool' ? ownedTools.includes(item.name) : ownedAssets.includes(item.name);
    const needMoney = Math.max(0, item.price - comm);
    const meetsRespect = typeof item.minRespect !== 'number' || respect >= item.minRespect;
    const canTradePhone =
      item.id === 'smuggled_phone' &&
      !owned &&
      comm < item.price &&
      ownedAssets.includes('Cigarettes') &&
      respect >= 50;

    if (owned) {
      return {
        status: 'owned' as const,
        canTradePhone: false,
        needMoney: 0,
        reason: `You own this. Used for: ${item.usedFor ?? item.description}.`,
        unlockPath:
          item.id === 'spoon'
            ? 'Essential digging tool. Used for: Dig Tunnel. Risky during cell search.'
            : item.description,
      };
    }

    if (canTradePhone) {
      return {
        status: 'buyable' as const,
        canTradePhone: true,
        needMoney: 0,
        reason: `Tap to trade 1x Cigarettes (Respect ${respect}% >= 50%)`,
        unlockPath: 'Unlock: Trade 1x Cigarettes + Respect 50%+ — ready now!',
      };
    }

    if (meetsRespect && comm >= item.price) {
      let unlockPath = `Tap to buy (${formatRand(comm)} Commissary available)`;
      if (item.id === 'cigarettes') {
        unlockPath = `Unlock: You have ${formatRand(comm)} — You CAN buy this for ${formatRand(item.price)}`;
      } else if (item.id === 'shank') {
        unlockPath = `Risky: 20% cell search • You have Respect ${respect}%, you CAN buy`;
      } else if (item.id === 'spaza_snacks') {
        unlockPath = 'Happiness +8, Health +3, Behaviour -2 (sugar)';
      } else if (item.id === 'bible') {
        unlockPath = 'Behaviour +10, Happiness +5';
      }
      return {
        status: 'buyable' as const,
        canTradePhone: false,
        needMoney: 0,
        reason: item.id === 'shank' ? 'Tap to buy • Risky: 20% cell search' : 'Tap to buy',
        unlockPath,
      };
    }

    // Locked — exact, readable, non-truncated reason & unlock path (NEVER "No Tool Needed")
    const parts: string[] = [];
    if (comm < item.price) {
      parts.push(
        `Needs ${formatRand(item.price)} Commissary • You have ${formatRand(comm)} • Need ${formatRand(needMoney)} more`
      );
    }
    if (!meetsRespect && typeof item.minRespect === 'number') {
      parts.push(`Needs Respect ${item.minRespect}%+ • You have Respect ${respect}%`);
    }
    const reason = parts.join(' • ');

    let unlockPath = `Unlock: Earn ${formatRand(needMoney)} more via Work Shift / Visit / Transfer from Bank`;
    if (item.id === 'civilian_clothes') {
      unlockPath = `Unlock: Earn ${formatRand(needMoney)} more Commissary via Work Shift / Visit / Transfer from Bank`;
    } else if (item.id === 'wire_cutter') {
      unlockPath = `Unlock: Earn ${formatRand(needMoney)} more OR get from ${warder} if Respect 60%+`;
    } else if (item.id === 'smuggled_phone') {
      unlockPath = `Unlock: Earn ${formatRand(needMoney)} more OR Trade: 1x Cigarettes + Respect 50%+`;
    } else if (item.id === 'fake_id') {
      unlockPath = `Unlock: Earn ${formatRand(needMoney)} more OR Complete 2 Work Shifts`;
    } else if (item.id === 'bribe_money') {
      unlockPath = `Unlock: Transfer R2,000 from Bank OR Earn via Work Shift`;
    } else if (item.id === 'shank') {
      unlockPath =
        comm < item.price && meetsRespect
          ? `Unlock: Needs Respect 30%+ (You have ${respect}% ✅) • Earn ${formatRand(needMoney)} more or Transfer`
          : `Unlock: Needs Respect 30%+ AND R120 Commissary — You have Respect ${respect}%`;
    } else if (item.id === 'cigarettes') {
      unlockPath = `Unlock: Earn ${formatRand(needMoney)} more Commissary (or Transfer from Bank)`;
    }

    return {
      status: 'locked' as const,
      canTradePhone: false,
      needMoney,
      reason,
      unlockPath,
    };
  };

  const handleTransferExecute = (amount: number, toastOverride?: string) => {
    const clean = Math.floor(amount);
    if (bank <= 0) {
      setTransferError('Bank is empty. Earn via Work Shift.');
      return false;
    }
    if (!Number.isFinite(clean) || clean <= 0) {
      setTransferError('Choose an amount greater than R0.');
      return false;
    }
    const res = onTransferFromBank(clean, toastOverride);
    if (!res.ok) {
      setTransferError(res.msg);
      return false;
    }
    setTransferError(null);
    setTransferOpen(false);
    return true;
  };

  const renderItemRow = (item: (typeof PRISON_COMMISSARY_CATALOG)[number]) => {
    const st = getItemState(item);
    const isTool = item.kind === 'tool';

    return (
      <div
        key={item.id}
        className={`min-h-[56px] rounded-[12px] border px-3 py-2.5 flex items-start justify-between gap-2.5 box-border ${
          st.status === 'owned'
            ? 'bg-[#1E293B] border-emerald-500/45'
            : st.status === 'buyable'
            ? isTool
              ? 'bg-[#1E293B] border-[#FACC15]/55'
              : 'bg-[#1E293B] border-white/15'
            : 'bg-[#1E293B]/95 border-white/10'
        }`}
      >
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <span className="text-[24px] leading-none shrink-0 mt-0.5 w-[28px] text-center">
            {item.emoji}
          </span>
          <div className="min-w-0 flex-1 flex flex-col gap-0.5">
            <div className="text-[15px] font-bold text-white leading-snug break-words">
              {item.name}{' '}
              {item.risky ? (
                <span className="text-red-400 text-[10px] font-bold align-middle">(RISKY)</span>
              ) : null}
            </div>
            <div
              className={`text-[12px] leading-snug whitespace-normal break-words ${
                st.status === 'owned'
                  ? 'text-emerald-300'
                  : st.status === 'buyable'
                  ? 'text-[#FACC15]'
                  : 'text-amber-200'
              }`}
            >
              {st.reason}
            </div>
            <div className="text-[11px] text-[#94A3B8] leading-snug whitespace-normal break-words">
              {st.unlockPath}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (st.status === 'owned') {
              setPopupItem({
                mode: 'owned',
                id: item.id,
                name: item.name,
                emoji: item.emoji,
                price: item.price,
                needMoney: 0,
                minRespect: item.minRespect,
                usedFor: item.usedFor ?? item.description,
                reason: st.reason,
                unlockPath: st.unlockPath,
              });
            } else if (st.status === 'locked') {
              setPopupItem({
                mode: 'locked',
                id: item.id,
                name: item.name,
                emoji: item.emoji,
                price: item.price,
                needMoney: st.needMoney,
                minRespect: item.minRespect,
                usedFor: item.usedFor ?? item.description,
                reason: st.reason,
                unlockPath: st.unlockPath,
              });
            } else {
              onBuyItem(item.id);
            }
          }}
          className={`min-w-[70px] rounded-[10px] px-2.5 py-2 text-[12px] font-bold shrink-0 whitespace-nowrap active:scale-95 transition-transform text-center ${
            st.status === 'owned'
              ? 'bg-[#14532D] hover:bg-[#166534] text-white'
              : st.status === 'buyable'
              ? 'bg-[#FACC15] hover:bg-amber-300 text-black'
              : 'bg-[#334155] hover:bg-[#475569] text-white'
          }`}
        >
          {st.status === 'owned'
            ? isTool
              ? 'Have'
              : 'Owned'
            : st.canTradePhone
            ? 'Trade 🚬'
            : st.status === 'locked'
            ? `R${item.price} 🔒`
            : `R${item.price}`}
        </button>
      </div>
    );
  };

  return (
    <div className="relative flex-1 min-h-0 flex flex-col bg-[#0F172A] text-white overflow-hidden">
      {/* FIXED #1E3A8A HEADER BAR — NO TRUNCATION, NO OVERLAPS */}
      <header className="h-[52px] shrink-0 bg-[#1E3A8A] px-3 flex items-center justify-between gap-2 text-white border-b border-white/15">
        <button
          type="button"
          onClick={onBack}
          className="text-[13px] font-bold whitespace-nowrap shrink-0 hover:text-amber-200 px-1 py-1"
        >
          &lt; Life
        </button>
        <h2 className="text-[14px] font-bold tracking-[0.5px] text-center whitespace-nowrap">
          <span className="sm:hidden">COMMISSARY</span>
          <span className="hidden sm:inline">PRISON COMMISSARY</span>
        </h2>
        <span className="text-[14px] font-bold text-[#FACC15] tabular-nums whitespace-nowrap shrink-0">
          {formatRand(comm)}
        </span>
      </header>

      <main className="relative flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-3 flex flex-col gap-3 bg-[#0F172A] text-white journal-scroll box-border">
        {/* A) COMMISSARY VS BANK CARD + TRANSFER BUTTON */}
        <div className="shrink-0 rounded-[12px] bg-[#1E293B] border border-amber-400/50 p-3 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#FACC15] flex items-center gap-1">
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span>Commissary Wallet</span>
              </div>
              <div className="text-[13px] font-bold text-white mt-0.5 leading-snug tabular-nums break-words">
                💰 Commissary: {formatRand(comm)} • Bank: {formatRand(bank)}
              </div>
              <div className="text-[11px] text-[#94A3B8] leading-snug mt-0.5">
                {bank > 0
                  ? 'Commissary is separate from your outside Bank. Transfer 1:1 instantly, work shifts, or ask family.'
                  : 'Bank is empty. Earn Commissary via Work Shift or Family Visiting Day.'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openTransferModal(500)}
              className="rounded-[10px] bg-[#1E3A8A] hover:bg-[#1E40AF] text-white px-3 py-2 text-[12px] font-bold whitespace-nowrap shrink-0"
            >
              Transfer from Bank →
            </button>
          </div>

          {/* B) WORK SHIFT + C) FAMILY VISIT */}
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                if (!p.prisonJob) onOpenJobs();
                else onWorkShift();
              }}
              className="min-h-[38px] rounded-[10px] bg-[#334155] hover:bg-[#475569] px-2.5 py-1.5 text-[11.5px] font-bold text-white leading-tight text-center"
            >
              {currentJobDef
                ? `🧹 Work Shift (+R${currentJobDef.commissaryPay})`
                : '🧹 Pick Job First →'}
            </button>
            <button
              type="button"
              onClick={onFamilyVisit}
              className="min-h-[38px] rounded-[10px] bg-[#334155] hover:bg-[#475569] px-2.5 py-1.5 text-[11.5px] font-bold text-white leading-tight text-center"
            >
              🫂 Family Visit (+R100)
            </button>
          </div>
        </div>

        {/* OWNED INVENTORY */}
        <div className="shrink-0 rounded-[12px] bg-[#1E293B] border border-white/10 p-3 flex flex-col gap-1 text-[12px]">
          <div className="font-bold text-white">🎒 In Your Cell Locker</div>
          <div className="leading-snug break-words">
            <span className="text-[#94A3B8]">Commissary Items:</span>{' '}
            <span className="font-semibold text-white">{ownedAssets.join(', ') || 'None'}</span>
          </div>
          <div className="leading-snug break-words">
            <span className="text-[#94A3B8]">Escape Tools:</span>{' '}
            <span className="font-bold text-red-300">{ownedTools.join(', ') || 'None'}</span>
          </div>
          {(p.knowledge ?? []).length > 0 && (
            <div className="leading-snug break-words">
              <span className="text-[#94A3B8]">Learned Knowledge:</span>{' '}
              <span className="font-bold text-amber-300">{(p.knowledge ?? []).join(' · ')}</span>
            </div>
          )}
        </div>

        {/* SECTION 1: COMMISSARY */}
        <div className="shrink-0 flex flex-col gap-2">
          <div className="min-h-[28px] px-3 py-1.5 rounded-[6px] bg-[#6B7280] text-white text-[12px] font-bold uppercase tracking-wide flex items-center">
            COMMISSARY
          </div>
          {cellAssets.map(renderItemRow)}
        </div>

        {/* SECTION 2: ESCAPE TOOLS (CONTRABAND) */}
        <div className="shrink-0 flex flex-col gap-2 pb-2">
          <div className="min-h-[28px] px-3 py-1.5 rounded-[6px] bg-[#6B7280] text-white text-[12px] font-bold uppercase tracking-wide flex items-center">
            ESCAPE TOOLS (CONTRABAND)
          </div>

          {/* FREE STARTER SPOON FROM THABO (ALWAYS ACCESSIBLE EVEN WITH R0) */}
          {!hasSpoon && (
            <div className="min-h-[56px] rounded-[12px] border border-[#FACC15]/70 bg-[#1E293B] px-3 py-2.5 flex items-start justify-between gap-2.5 box-border">
              <div className="flex items-start gap-2.5 min-w-0 flex-1">
                <span className="text-[24px] leading-none shrink-0 mt-0.5 w-[28px] text-center">
                  🔧
                </span>
                <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                  <div className="text-[15px] font-bold text-white leading-snug break-words">
                    Spoon (Free)
                  </div>
                  <div className="text-[12px] text-[#FACC15] leading-snug whitespace-normal break-words">
                    Ask Thabo for a spoon. Respect +2, Spoon +1.
                  </div>
                  <div className="text-[11px] text-[#94A3B8] leading-snug whitespace-normal break-words">
                    Always accessible even with R0 Commissary — Dig Tunnel never soft-locks.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onFreeSpoon}
                className="min-w-[70px] rounded-[10px] px-2.5 py-2 text-[12px] font-bold shrink-0 whitespace-nowrap bg-[#FACC15] hover:bg-amber-300 text-black active:scale-95 transition-transform"
              >
                Free
              </button>
            </div>
          )}

          {escapeTools.map(renderItemRow)}
        </div>
      </main>

      {/* TRANSFER BANK -> COMMISSARY POPUP */}
      {transferOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Transfer Bank to Commissary"
          onClick={() => setTransferOpen(false)}
          className="fixed inset-0 z-[130] bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[340px] rounded-[16px] bg-[#1E293B] border border-white/20 p-4 text-white flex flex-col gap-3 shadow-2xl"
          >
            <div className="text-[15px] font-bold leading-snug">
              Transfer Bank → Commissary
            </div>
            <div className="text-[12.5px] text-[#94A3B8] tabular-nums">
              Bank: <strong className="text-white">{formatRand(bank)}</strong> • Commissary:{' '}
              <strong className="text-[#FACC15]">{formatRand(comm)}</strong>
            </div>

            {bank <= 0 ? (
              <div className="rounded-[10px] bg-[#7F1D1D]/60 border border-[#EF4444]/50 p-3 text-[12.5px] text-white">
                Bank is empty. Earn via Work Shift.
              </div>
            ) : (
              <>
                <div className="text-[12px] text-white/90">
                  How much? (1:1 transfer, no fee, instant)
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[100, 500, 1000].map((amt) => {
                    const canAfford = bank >= amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleTransferExecute(amt)}
                        className={`h-[40px] rounded-[10px] text-[12px] font-bold ${
                          canAfford
                            ? 'bg-[#FACC15] hover:bg-amber-300 text-black'
                            : 'bg-[#334155] text-white/50'
                        }`}
                      >
                        R{amt}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setCustomMode((v) => !v)}
                    className={`h-[40px] rounded-[10px] text-[12px] font-bold ${
                      customMode
                        ? 'bg-[#1E3A8A] text-white border border-blue-300'
                        : 'bg-[#334155] hover:bg-[#475569] text-white'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {/* Slider + Custom Amount */}
                <div className="rounded-[10px] bg-[#0F172A] border border-white/10 p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#94A3B8]">Slide amount</span>
                    <span className="font-bold text-[#FACC15] tabular-nums">
                      {formatRand(transferAmount)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(100, bank)}
                    step={bank >= 100 ? 10 : 1}
                    value={Math.min(transferAmount, bank)}
                    onChange={(e) => setTransferAmount(Number(e.target.value))}
                    className="w-full accent-[#FACC15]"
                  />
                  {customMode && (
                    <input
                      type="number"
                      min={1}
                      max={bank}
                      value={transferAmount || ''}
                      onChange={(e) => {
                        const val = Math.max(0, Math.min(bank, Math.floor(Number(e.target.value) || 0)));
                        setTransferAmount(val);
                      }}
                      placeholder="Enter amount"
                      className="w-full rounded-[8px] bg-[#1E293B] border border-white/20 px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#FACC15]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => handleTransferExecute(transferAmount)}
                    className="w-full h-[40px] rounded-[10px] bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[13px] font-bold"
                  >
                    Transfer {formatRand(transferAmount)} Now
                  </button>
                </div>
              </>
            )}

            {transferError && (
              <div className="text-[12px] font-bold text-[#FCA5A5] leading-snug">
                {transferError}
              </div>
            )}
            <button
              type="button"
              onClick={() => setTransferOpen(false)}
              className="w-full h-[40px] rounded-[10px] bg-[#334155] hover:bg-[#475569] text-white text-[13px] font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* LOCKED / OWNED ITEM POPUP (MAX-WIDTH 340px) */}
      {popupItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={popupItem.name}
          onClick={() => setPopupItem(null)}
          className="fixed inset-0 z-[130] bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[340px] rounded-[16px] bg-[#1E293B] border p-4 text-white flex flex-col gap-2.5 shadow-2xl ${
              popupItem.mode === 'owned' ? 'border-emerald-500/60' : 'border-amber-400/60'
            }`}
          >
            <div className="text-[15px] font-bold leading-snug">
              {popupItem.mode === 'owned' ? `${popupItem.emoji} ${popupItem.name} — Owned` : `🔒 ${popupItem.name} - Locked`}
            </div>

            {popupItem.mode === 'owned' ? (
              <div className="text-[13px] text-emerald-200 leading-relaxed break-words">
                {popupItem.reason}
              </div>
            ) : (
              <>
                {popupItem.needMoney > 0 && (
                  <div className="text-[13px] font-bold text-white leading-snug break-words">
                    You need {formatRand(popupItem.price)} Commissary. You have {formatRand(comm)}. Need{' '}
                    {formatRand(popupItem.needMoney)} more.
                  </div>
                )}
                <div className="rounded-[10px] bg-[#0F172A] border border-white/10 p-2.5 flex flex-col gap-1 text-[12px]">
                  <div>
                    {comm >= popupItem.price ? '✅' : '❌'} Commissary: {formatRand(comm)} /{' '}
                    {formatRand(popupItem.price)}
                  </div>
                  {typeof popupItem.minRespect === 'number' && (
                    <div>
                      {respect >= popupItem.minRespect ? '✅' : '❌'} Respect {popupItem.minRespect}%+ (You have{' '}
                      {respect}%)
                    </div>
                  )}
                  <div>
                    {behaviour >= 30 ? '✅' : '❌'} Behaviour 30%+ (You have {behaviour}%)
                  </div>
                </div>
                <div className="text-[12px] text-[#94A3B8] leading-snug break-words">
                  Needed for: {popupItem.usedFor}. Without it, those actions or escapes will fail.
                </div>
              </>
            )}

            {popupItem.mode === 'locked' && (
              <div className="flex flex-col gap-2 pt-1">
                {popupItem.needMoney > 0 && bank >= popupItem.needMoney && (
                  <button
                    type="button"
                    onClick={() => {
                      const amt = popupItem.needMoney;
                      const itemName = popupItem.name;
                      const ok = handleTransferExecute(
                        amt,
                        `✅ Transferred ${formatRand(amt)}. Now buy ${itemName}!`
                      );
                      if (ok) setPopupItem(null);
                    }}
                    className="w-full h-[42px] rounded-[10px] bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[13px] font-bold"
                  >
                    Transfer {formatRand(popupItem.needMoney)} from Bank →
                  </button>
                )}
                {popupItem.needMoney > 0 && bank > 0 && bank < popupItem.needMoney && (
                  <button
                    type="button"
                    onClick={() => {
                      const initial = bank;
                      setPopupItem(null);
                      openTransferModal(initial);
                    }}
                    className="w-full h-[42px] rounded-[10px] bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-[13px] font-bold"
                  >
                    Transfer from Bank →
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setPopupItem(null);
                    if (!p.prisonJob) onOpenJobs();
                    else onWorkShift();
                  }}
                  className="w-full h-[40px] rounded-[10px] bg-white hover:bg-slate-100 text-black text-[13px] font-bold"
                >
                  {p.prisonJob ? 'Do Work Shift →' : 'Pick Job First →'}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setPopupItem(null)}
              className={`w-full h-[40px] rounded-[10px] text-[13px] font-semibold ${
                popupItem.mode === 'locked'
                  ? 'bg-white hover:bg-slate-100 text-black'
                  : 'bg-[#334155] hover:bg-[#475569] text-white'
              }`}
            >
              {popupItem.mode === 'locked' ? 'Got it' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 4. PRISON JOBS TAB (ONLY PRISON JOBS + WORK SHIFT BUTTON)
export const PrisonJobsPanel: React.FC<{
  sim: SimState;
  onAssignJob: (jobId: PrisonJobId) => void;
  onWorkShift: () => void;
}> = ({ sim, onAssignJob, onWorkShift }) => {
  if (!sim.prison?.inPrison) return null;
  const p = ensurePrisonDetails({ ...sim.prison });

  return (
    <main className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3.5 bg-[#101218] text-white journal-scroll">
      <div className="rounded-2xl bg-sky-500/15 border border-sky-400/40 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-black uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" /> Current Prison Job: {p.prisonJob ?? 'Unassigned'}
          </div>
          <span className="text-xs font-mono font-bold text-amber-300">
            {formatRand(p.commissaryMoney ?? 0)}
          </span>
        </div>
        {(p.jobSuspensionShifts ?? 0) > 0 && (
          <div className="text-xs text-red-300 font-bold">
            ⏳ Suspended ({p.jobSuspensionShifts} shifts left) — pick or wait before next shift.
          </div>
        )}
        <button
          type="button"
          disabled={!p.prisonJob}
          onClick={onWorkShift}
          className={`w-full rounded-xl py-2.5 text-xs font-black transition-colors ${
            p.prisonJob
              ? 'bg-emerald-500 hover:bg-emerald-400 text-black'
              : 'bg-white/10 text-white/40 cursor-not-allowed'
          }`}
        >
          {p.prisonJob ? `🧹 Work ${p.prisonJob} Shift (+Commissary)` : 'Select a Prison Job Below First'}
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-black uppercase tracking-wider text-white/60 flex items-center gap-1">
          <Lock className="w-3.5 h-3.5" /> Prison Work Assignments
        </div>
        {PRISON_JOBS_CATALOG.map((job) => {
          const active = p.prisonJob === job.id;
          return (
            <div
              key={job.id}
              className={`rounded-2xl border p-3 flex items-center justify-between gap-3 ${
                active
                  ? 'bg-emerald-500/15 border-emerald-400/50'
                  : 'bg-white/[0.05] border-white/12'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-white">{job.title}</div>
                <div className="text-[11px] text-white/65">{job.subtitle}</div>
              </div>
              <button
                type="button"
                onClick={() => onAssignJob(job.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black shrink-0 ${
                  active
                    ? 'bg-emerald-400 text-black'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {active ? 'Assigned' : 'Take Job'}
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
};
