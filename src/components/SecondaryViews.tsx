import React from 'react';
import { Award, BookOpen, RotateCcw, Users } from 'lucide-react';
import { buildLifeRecord, formatZAR } from '../game/engine';
import { ACHIEVEMENTS } from '../game/saData';
import { LifeRecord, NPC, PlayerCharacter } from '../game/types';
import { CharacterPortrait } from './CharacterPortrait';

interface GameOverViewProps {
  player: PlayerCharacter;
  onContinueAsChild: (child: NPC) => void;
  onStartNewLife: () => void;
  onViewGraveyard: () => void;
}

export const GameOverView: React.FC<GameOverViewProps> = ({
  player,
  onContinueAsChild,
  onStartNewLife,
  onViewGraveyard,
}) => {
  const summary = buildLifeRecord(player);
  const livingChildren = player.npcs.filter((n) => n.alive && n.role === 'Child');

  return (
    <main className="max-w-[820px] mx-auto px-4 sm:px-6 py-10">
      <div className="bg-[#181B20] rounded-2xl border border-white/15 overflow-hidden shadow-2xl">
        <div className="bitlife-pattern-bg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 border-b border-white/10">
          <CharacterPortrait
            appearance={player.appearance}
            age={player.age}
            gender={player.gender}
            alive={false}
            size="lg"
          />
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#F87171]">
              In Loving Memory · {summary.birthYear}–{summary.deathYear}
            </p>
            <h1 className="font-display text-3xl font-bold text-white">{summary.fullName}</h1>
            <p className="text-sm text-[#CBD5E1]">
              {summary.city}, {summary.provinceName} · Passed at age {summary.ageAtDeath} ({summary.causeOfDeath})
            </p>
            <p className="text-sm font-bold text-[#FACC15] pt-1">
              Life Ribbon: {summary.ribbon}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10">
              <div className="text-xs text-[#67E8F9]">Final Net Worth</div>
              <div className="font-mono text-lg font-bold text-[#4ADE80] tabular-nums mt-1">
                {formatZAR(summary.finalNetWorth)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10">
              <div className="text-xs text-[#67E8F9]">Peak Career</div>
              <div className="text-sm font-bold text-white mt-1 truncate">{summary.peakCareer}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10">
              <div className="text-xs text-[#67E8F9]">Children</div>
              <div className="font-mono text-lg font-bold text-white tabular-nums mt-1">{summary.childrenCount}</div>
            </div>
            <div className="p-4 rounded-xl bg-[#1F2229] border border-white/10">
              <div className="text-xs text-[#67E8F9]">Badges Unlocked</div>
              <div className="font-mono text-lg font-bold text-[#FACC15] tabular-nums mt-1">{summary.earnedBadges.length}</div>
            </div>
          </div>

          {livingChildren.length > 0 && (
            <div className="space-y-3 pt-2">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-[#22D3EE]" />
                Continue Lineage as Your Child
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {livingChildren.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => onContinueAsChild(child)}
                    className="p-4 rounded-xl border border-white/15 hover:border-[#4ADE80] bg-[#1F2229] hover:bg-[#064E3B]/40 text-left transition-colors"
                  >
                    <div className="text-sm font-bold text-white">{child.name}</div>
                    <div className="text-xs text-[#4ADE80]">
                      Age {child.age} · Inherit {formatZAR(Math.max(0, Math.round(summary.finalNetWorth * 0.85)))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onStartNewLife}
              className="px-6 py-3 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again (New Life)
            </button>
            <button
              type="button"
              onClick={onViewGraveyard}
              className="px-5 py-3 bg-[#1F2229] hover:bg-[#2A2E37] border border-white/15 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
            >
              View Hall of Lives
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export const GraveyardView: React.FC<{ records: LifeRecord[]; onStartNew: () => void }> = ({
  records,
  onStartNew,
}) => (
  <main className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">Mzansi Hall of Lives</h1>
        <p className="text-sm text-[#94A3B8]">Every completed South African journey recorded across your sessions.</p>
      </div>
      <button
        type="button"
        onClick={onStartNew}
        className="px-5 py-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold rounded-xl transition-colors self-start whitespace-nowrap"
      >
        Start New Life
      </button>
    </div>

    {records.length === 0 ? (
      <div className="bg-[#181B20] rounded-2xl border border-white/10 p-10 text-center space-y-2">
        <p className="font-display text-lg font-semibold text-white">No completed lives yet</p>
        <p className="text-sm text-[#94A3B8]">Once a character reaches the end of their story, their obituary and net worth appear here.</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {records.map((rec) => (
          <div key={rec.id} className="bg-[#181B20] rounded-xl border border-white/10 p-5 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-[#22D3EE]">{rec.fullName}</h2>
                <p className="text-xs text-[#94A3B8]">
                  {rec.city}, {rec.provinceName} · Lived {rec.ageAtDeath} yrs ({rec.birthYear}–{rec.deathYear})
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#4ADE80] tabular-nums shrink-0">
                {formatZAR(rec.finalNetWorth)}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#FACC15]">
              {rec.ribbon} · {rec.peakCareer}
            </p>
            <p className="text-xs text-[#CBD5E1]">{rec.causeOfDeath}</p>
          </div>
        ))}
      </div>
    )}
  </main>
);

export const AchievementsView: React.FC<{ unlockedIds: string[] }> = ({ unlockedIds }) => (
  <main className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 space-y-6">
    <div>
      <h1 className="font-display text-3xl font-bold text-white">Mzansi Achievements</h1>
      <p className="text-sm text-[#67E8F9] font-mono tabular-nums">
        Unlocked {unlockedIds.length} of {ACHIEVEMENTS.length} milestones
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {ACHIEVEMENTS.map((badge) => {
        const unlocked = unlockedIds.includes(badge.id);
        return (
          <div
            key={badge.id}
            className={`p-5 rounded-xl border space-y-1.5 ${
              unlocked
                ? 'bg-[#181B20] border-[#FACC15]/50'
                : 'bg-[#121418] border-white/10 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#67E8F9]">{badge.category}</span>
              <Award className={`w-4 h-4 ${unlocked ? 'text-[#FACC15]' : 'text-white/25'}`} />
            </div>
            <h2 className="font-display text-base font-bold text-white">{badge.title}</h2>
            <p className="text-xs text-[#CBD5E1] leading-relaxed">{badge.description}</p>
          </div>
        );
      })}
    </div>
  </main>
);

export const HowToPlayView: React.FC<{ onStartNew: () => void }> = ({ onStartNew }) => (
  <main className="max-w-[820px] mx-auto px-4 sm:px-6 py-8 space-y-6">
    <div className="bg-[#181B20] rounded-2xl border border-white/10 p-6 sm:p-8 space-y-6">
      <div className="flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-[#FACC15]" />
        <h1 className="font-display text-2xl font-bold text-white">How to Play Mzansi Life</h1>
      </div>

      <div className="space-y-4 text-sm text-[#CBD5E1] leading-relaxed">
        <div>
          <h2 className="font-display text-base font-bold text-[#22D3EE]">1. Age Up Year by Year</h2>
          <p>Tap the large green <strong className="text-white">+ Age</strong> button (or press <strong className="text-white">Spacebar</strong>) to advance through childhood, school, Matric, university, career, and retirement. Use the red <strong className="text-white">- Age</strong> button if you want to rewind one year.</p>
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-[#22D3EE]">2. Navigate Real South African Dilemmas</h2>
          <p>Respond to Home Affairs queues, Eskom Stage 6 load shedding, SARS eFiling audits, minibus taxi rides, lobola negotiations, family WhatsApp calls, and Springbok match days.</p>
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-[#22D3EE]">3. Study, Hustle, and Invest in Rand (ZAR)</h2>
          <p>Unlock NSFAS or student loans for Wits, UCT, UP, or TVET trades. Launch a Kota stand or USD freelance gig, buy a Quantum minibus taxi or Camps Bay property, collect SA heirlooms, and grow your wealth on the JSE.</p>
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-[#22D3EE]">4. Pass On Your Generational Legacy</h2>
          <p>Have children and continue playing as the next generation when your character passes away, building multi-generational South African stories.</p>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onStartNew}
          className="px-6 py-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold rounded-xl transition-colors"
        >
          Start Playing Now
        </button>
      </div>
    </div>
  </main>
);
