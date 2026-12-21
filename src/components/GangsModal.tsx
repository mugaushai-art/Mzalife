import React, { useState } from 'react';
import { X } from 'lucide-react';
import { GangDef, SA_GANGS } from '../game/streetWorld';
import { formatRand, SimState, SocialPerson } from '../game/mylife';

interface GangsModalProps {
  sim: SimState;
  contacts: SocialPerson[];
  onJoinGang: (gang: GangDef) => void;
  onCreateCustomGang: (name: string) => void;
  onRecruitFriend: (person: SocialPerson) => void;
  onStartGangWar: () => void;
  onGangHustle: () => void;
  onLeaveGang: () => void;
  onClose: () => void;
}

export const GangsModal: React.FC<GangsModalProps> = ({
  sim,
  contacts,
  onJoinGang,
  onCreateCustomGang,
  onRecruitFriend,
  onStartGangWar,
  onGangHustle,
  onLeaveGang,
  onClose,
}) => {
  const [customGangName, setCustomGangName] = useState('');
  const streetCred = sim.streetCred ?? 10;
  const activeGang = sim.gang ?? null;

  const recruitableFriends = contacts.filter(
    (c) =>
      c.relation.toLowerCase() !== 'teacher' &&
      c.relation.toLowerCase() !== 'enemy' &&
      !(activeGang?.recruitedIds ?? []).includes(c.id)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SA Gangs"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[92dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-bold tracking-tight">😈 South African Gangs</h2>
            <p className="text-[11px] text-white/65 tabular-nums">
              Street Cred: <span className="font-bold text-[#FBBF24]">{streetCred}%</span> · Balance:{' '}
              <span className="font-mono font-bold text-[#4ADE80]">{formatRand(sim.money)}</span>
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
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4 journal-scroll">
          {activeGang ? (
            <>
              <div className="rounded-2xl bg-[#EF4444]/10 border border-[#F87171]/35 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#FCA5A5]">
                      {activeGang.isCustom ? '👑 Your Own Gang' : 'Active Gang'}
                    </div>
                    <h3 className="text-base font-extrabold">{activeGang.name}</h3>
                  </div>
                  <div className="text-right font-mono text-xs tabular-nums">
                    <div className="text-[#4ADE80] font-bold">+{formatRand(activeGang.weeklyMoney)}/tick</div>
                    <div className="text-white/60">Power {activeGang.power}</div>
                  </div>
                </div>

                <div className="text-xs text-white/80 space-y-1">
                  <div>Territory: {activeGang.territory} ({activeGang.territoryPct}% control)</div>
                  <div>Wars Won: {activeGang.warsWon} · Protection: Active in Fights 🛡️</div>
                  {activeGang.recruitedNames.length > 0 && (
                    <div className="text-[11px] text-[#93C5FD]">
                      Crew Members: {activeGang.recruitedNames.join(', ')}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onStartGangWar}
                    className="rounded-full bg-[#EF4444]/85 hover:bg-[#EF4444] py-2.5 px-3 text-xs font-bold text-white transition-colors"
                  >
                    🔥 Gang War (Fight)
                  </button>
                  <button
                    type="button"
                    onClick={onGangHustle}
                    className="rounded-full bg-white/15 hover:bg-white/25 border border-white/25 py-2.5 px-3 text-xs font-bold text-white transition-colors"
                  >
                    💰 Crew Hustle
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onLeaveGang}
                  className="w-full rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 py-2 text-[11px] font-semibold text-white/75"
                >
                  Leave Gang
                </button>
              </div>

              {/* RECRUIT FRIENDS INTO GANG */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-white/85">Recruit Friends to Grow Territory</div>
                {recruitableFriends.length === 0 ? (
                  <p className="text-xs text-white/50">All eligible friends are already riding with your crew.</p>
                ) : (
                  <div className="divide-y divide-white/10 rounded-2xl bg-white/[0.04] border border-white/15 px-3.5">
                    {recruitableFriends.map((person) => (
                      <div key={person.id} className="py-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">{person.name}</div>
                          <div className="text-[10.5px] text-white/55">
                            {person.relation} · Status {person.status}%
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRecruitFriend(person)}
                          className="rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-3 py-1.5 text-[11px] font-bold shrink-0"
                        >
                          Recruit
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* JOIN EXISTING SA GANGS */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-white/75 uppercase tracking-wider">
                  Join Existing Gangs
                </div>
                {SA_GANGS.map((gang) => {
                  const meetsReq = streetCred >= gang.requiredStreetCred;
                  return (
                    <div
                      key={gang.id}
                      className="rounded-2xl bg-white/[0.04] border border-white/15 p-3.5 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-extrabold">
                            {gang.emoji} {gang.name}
                          </div>
                          <div className="text-[11px] text-white/65">{gang.territory}</div>
                        </div>
                        <button
                          type="button"
                          disabled={!meetsReq}
                          onClick={() => onJoinGang(gang)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold shrink-0 ${
                            meetsReq
                              ? 'bg-white text-[#111111] hover:bg-white/90'
                              : 'bg-white/10 border border-white/15 text-white/40 cursor-not-allowed'
                          }`}
                        >
                          {meetsReq ? 'Join Gang' : `Need ${gang.requiredStreetCred}% Street`}
                        </button>
                      </div>
                      <p className="text-[11px] text-white/75">{gang.description}</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] font-mono">
                        <span className="text-[#60A5FA]">Power: {gang.power}</span>
                        <span className="text-[#4ADE80]">+{formatRand(gang.weeklyMoney)} pay</span>
                        <span className="text-[#FBBF24]">+{gang.streetGain} Street</span>
                        <span className="text-[#FCA5A5]">Risk: {gang.riskLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CREATE YOUR OWN GANG AT STREET 80%+ */}
              <div className="rounded-2xl bg-[#F59E0B]/10 border border-[#FBBF24]/30 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-sm font-extrabold">👑 Create Your Own Gang</div>
                  <span className="text-[10.5px] font-mono text-[#FBBF24]">
                    {streetCred >= 80 ? 'UNLOCKED' : `Needs 80% Street (${streetCred}%)`}
                  </span>
                </div>
                <p className="text-[11px] text-white/75">
                  Name your own crew, recruit friends from your contacts, and conquer Pretoria territory.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    disabled={streetCred < 80}
                    value={customGangName}
                    onChange={(e) => setCustomGangName(e.target.value)}
                    placeholder="e.g. Pretoria Titans"
                    maxLength={28}
                    className="flex-1 min-w-0 rounded-full bg-white/[0.08] border border-white/20 px-3.5 py-2 text-xs text-white placeholder:text-white/35 disabled:opacity-40 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={streetCred < 80 || !customGangName.trim()}
                    onClick={() => {
                      onCreateCustomGang(customGangName.trim());
                      setCustomGangName('');
                    }}
                    className="rounded-full bg-[#FBBF24] text-[#111111] hover:bg-[#F59E0B] disabled:opacity-35 px-4 py-2 text-xs font-extrabold shrink-0"
                  >
                    Create
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
