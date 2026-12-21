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
      effect: '+R30–R50 Commissary, Behaviour +4–8 (Random Events)',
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
}> = ({ sim, onBuyItem }) => {
  if (!sim.prison?.inPrison) return null;
  const p = ensurePrisonDetails({ ...sim.prison });
  const comm = p.commissaryMoney ?? 0;
  const ownedAssets = p.prisonAssets ?? [];
  const ownedTools = p.tools ?? [];

  const cellAssets = PRISON_COMMISSARY_CATALOG.filter((i) => i.kind === 'asset');
  const escapeTools = PRISON_COMMISSARY_CATALOG.filter((i) => i.kind === 'tool');

  return (
    <main className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-4 bg-[#101218] text-white journal-scroll">
      <div className="rounded-2xl bg-amber-500/15 border border-amber-400/40 p-3 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1">
            <ShoppingBag className="w-3.5 h-3.5" /> Prison Commissary &amp; Contraband
          </div>
          <div className="text-xs text-white/80">Free-man cars &amp; houses locked while serving time</div>
        </div>
        <div className="text-base font-mono font-black text-amber-300 tabular-nums">
          {formatRand(comm)}
        </div>
      </div>

      {/* OWNED INVENTORY */}
      <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-3 space-y-2 text-xs">
        <div className="font-extrabold text-white/85">🎒 In Your Cell Locker</div>
        <div>
          <span className="text-white/55">Prison Items:</span>{' '}
          <span className="font-semibold text-white">{ownedAssets.join(', ') || 'None'}</span>
        </div>
        <div>
          <span className="text-white/55">Escape Tools:</span>{' '}
          <span className="font-bold text-red-300">{ownedTools.join(', ') || 'None'}</span>
        </div>
        {(p.knowledge ?? []).length > 0 && (
          <div>
            <span className="text-white/55">Learned Knowledge:</span>{' '}
            <span className="font-bold text-amber-300">{(p.knowledge ?? []).join(' · ')}</span>
          </div>
        )}
      </div>

      {/* PRISON ASSETS */}
      <div className="space-y-2">
        <div className="text-xs font-black uppercase tracking-wider text-white/60">Prison Cell Items</div>
        {cellAssets.map((item) => {
          const owned = ownedAssets.includes(item.name);
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white/[0.05] border border-white/12 px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xl shrink-0">{item.emoji}</span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">{item.name}</div>
                  <div className="text-[10.5px] text-white/60 truncate">{item.description}</div>
                </div>
              </div>
              <button
                type="button"
                disabled={owned || comm < item.price}
                onClick={() => onBuyItem(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-black shrink-0 ${
                  owned
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                    : comm >= item.price
                    ? 'bg-amber-400 hover:bg-amber-300 text-black'
                    : 'bg-white/10 text-white/35 cursor-not-allowed'
                }`}
              >
                {owned ? 'Owned' : `R${item.price}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* ESCAPE TOOLS */}
      <div className="space-y-2">
        <div className="text-xs font-black uppercase tracking-wider text-red-300">Escape Tools (Contraband)</div>
        {escapeTools.map((item) => {
          const owned = ownedTools.includes(item.name);
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-red-500/10 border border-red-400/30 px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xl shrink-0">{item.emoji}</span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {item.name} {item.risky ? <span className="text-red-300 text-[10px]">(RISKY)</span> : null}
                  </div>
                  <div className="text-[10.5px] text-white/65 truncate">{item.description}</div>
                </div>
              </div>
              <button
                type="button"
                disabled={owned || comm < item.price}
                onClick={() => onBuyItem(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-black shrink-0 ${
                  owned
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                    : comm >= item.price
                    ? 'bg-red-500 hover:bg-red-400 text-white'
                    : 'bg-white/10 text-white/35 cursor-not-allowed'
                }`}
              >
                {owned ? 'Have' : `R${item.price}`}
              </button>
            </div>
          );
        })}
      </div>
    </main>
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
