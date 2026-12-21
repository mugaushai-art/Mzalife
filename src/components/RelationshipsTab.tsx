import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, UserPlus } from 'lucide-react';
import { PlayerCharacter } from '../game/types';
import { CharacterPortrait } from './CharacterPortrait';

interface RelationshipsTabProps {
  player: PlayerCharacter;
  onNpcAction: (
    npcId: string,
    action: 'spend_time' | 'braai' | 'ewallet' | 'argue' | 'ask_out' | 'lobola_marry' | 'break_up' | 'have_child'
  ) => void;
  onMeetNew: (kind: 'Friend' | 'Date') => void;
}

export const RelationshipsTab: React.FC<RelationshipsTabProps> = ({
  player,
  onNpcAction,
  onMeetNew,
}) => {
  const [selectedNpcId, setSelectedNpcId] = useState<string | null>(null);

  const selectedNpc = player.npcs.find((n) => n.id === selectedNpcId) ?? null;

  if (selectedNpc) {
    const canDate =
      player.age >= 18 &&
      selectedNpc.role === 'Friend' &&
      selectedNpc.gender !== player.gender &&
      !player.npcs.some((n) => n.alive && (n.role === 'Partner' || n.role === 'Spouse'));
    const canMarry = player.age >= 20 && selectedNpc.role === 'Partner';
    const canHaveChild =
      (selectedNpc.role === 'Partner' || selectedNpc.role === 'Spouse') &&
      player.age >= 19 &&
      player.age <= 52;

    const interactionRows: {
      label: string;
      sub: string;
      action: Parameters<RelationshipsTabProps['onNpcAction']>[1];
      show: boolean;
      tone?: 'normal' | 'accent' | 'danger';
    }[] = [
      { label: 'Spend Time Together', sub: 'Grab coffee or catch up', action: 'spend_time', show: true },
      { label: 'Host a Braai', sub: 'Boerewors & chakalaka (R 400)', action: 'braai', show: player.age >= 16 },
      { label: 'Send eWallet Gift', sub: 'Send R 1,000 support', action: 'ewallet', show: player.age >= 18 },
      { label: 'Ask Out', sub: 'Make it official', action: 'ask_out', show: canDate, tone: 'accent' },
      { label: 'Lobola & Marriage', sub: 'Family negotiations & wedding (R 25,000)', action: 'lobola_marry', show: canMarry, tone: 'accent' },
      { label: 'Try for a Baby', sub: 'Grow your family', action: 'have_child', show: canHaveChild, tone: 'accent' },
      { label: 'Argue', sub: 'Air your grievances', action: 'argue', show: true, tone: 'danger' },
      {
        label: 'Break Up / Separate',
        sub: 'End the romantic relationship',
        action: 'break_up',
        show: selectedNpc.role === 'Partner' || selectedNpc.role === 'Spouse',
        tone: 'danger',
      },
    ];

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedNpcId(null)}
          className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Relationships
        </button>

        <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10 flex items-center gap-3.5">
          <CharacterPortrait
            appearance={selectedNpc.appearance}
            age={selectedNpc.age}
            gender={selectedNpc.gender}
            happiness={selectedNpc.relationship}
            alive={selectedNpc.alive}
            size="md"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="font-display text-base font-bold text-white truncate">{selectedNpc.name}</h3>
            <p className="text-xs text-[#94A3B8]">
              {selectedNpc.role} · Age {selectedNpc.age} · {selectedNpc.occupation}
            </p>
            {selectedNpc.alive ? (
              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 h-2 bg-black/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      selectedNpc.relationship >= 60 ? 'bg-[#22C55E]' : selectedNpc.relationship >= 35 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
                    }`}
                    style={{ width: `${selectedNpc.relationship}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-[#22D3EE] tabular-nums">{selectedNpc.relationship}%</span>
              </div>
            ) : (
              <p className="text-xs font-medium text-[#F87171]">Deceased</p>
            )}
          </div>
        </div>

        {selectedNpc.alive && (
          <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
            {interactionRows
              .filter((r) => r.show)
              .map((row) => (
                <button
                  key={row.action}
                  type="button"
                  onClick={() => onNpcAction(selectedNpc.id, row.action)}
                  className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
                >
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        row.tone === 'accent'
                          ? 'text-[#4ADE80]'
                          : row.tone === 'danger'
                          ? 'text-[#F87171]'
                          : 'text-white'
                      }`}
                    >
                      {row.label}
                    </div>
                    <div className="text-xs text-[#94A3B8]">{row.sub}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
                </button>
              ))}
          </div>
        )}
      </div>
    );
  }

  const living = player.npcs.filter((n) => n.alive);
  const deceased = player.npcs.filter((n) => !n.alive);

  return (
    <div className="space-y-4">
      {player.age >= 12 && player.inPrisonYearsLeft === 0 && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onMeetNew('Friend')}
            className="px-3 py-2.5 text-xs font-semibold bg-[#1F2229] border border-white/15 hover:border-[#22D3EE] text-white rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <UserPlus className="w-3.5 h-3.5 text-[#22D3EE]" />
            Meet Friend
          </button>
          <button
            type="button"
            disabled={player.age < 18}
            onClick={() => onMeetNew('Date')}
            className={`px-3 py-2.5 text-xs font-semibold rounded-xl border transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
              player.age >= 18
                ? 'bg-[#1F2229] border-white/15 hover:border-[#22D3EE] text-white'
                : 'bg-white/5 border-transparent text-white/30 cursor-not-allowed'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-[#F87171]" />
            Find a Date
          </button>
        </div>
      )}

      <div className="divide-y divide-white/10 border border-white/10 rounded-xl bg-[#1F2229] overflow-hidden">
        {living.map((npc) => (
          <button
            key={npc.id}
            type="button"
            onClick={() => setSelectedNpcId(npc.id)}
            className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <CharacterPortrait
                appearance={npc.appearance}
                age={npc.age}
                gender={npc.gender}
                happiness={npc.relationship}
                alive={npc.alive}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white truncate">{npc.name}</span>
                  <span className="text-xs font-medium text-[#22D3EE] shrink-0">{npc.role}</span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-black/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        npc.relationship >= 60 ? 'bg-[#22C55E]' : npc.relationship >= 35 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
                      }`}
                      style={{ width: `${npc.relationship}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-[#94A3B8] tabular-nums">{npc.relationship}%</span>
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>
        ))}

        {deceased.map((npc) => (
          <button
            key={npc.id}
            type="button"
            onClick={() => setSelectedNpcId(npc.id)}
            className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 bg-black/20 opacity-65"
          >
            <div className="flex items-center gap-3 min-w-0">
              <CharacterPortrait
                appearance={npc.appearance}
                age={npc.age}
                gender={npc.gender}
                alive={false}
                size="sm"
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">{npc.name}</div>
                <div className="text-xs text-[#94A3B8]">{npc.role} · Deceased</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};
