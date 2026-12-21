import React, { useMemo, useState } from 'react';
import { Clapperboard, Code2, Copy, Download, Film, Search, Sparkles, Trophy, X } from 'lucide-react';
import {
  formatRand,
  getMovieScene,
  getMovieStorylineById,
  isMovieStorylineEligible,
  MOVIE_STORYLINES_50,
  MovieDailyLifeType,
  MovieStorylineDef,
  SimState,
} from '../game/mylife';
import type { MovieGenre } from '../game/movieStorylinesTypes';
import {
  buildChildLunchExportJson,
  buildChildLunchPythonCode,
  buildPrisonAndStorylinesPythonCode,
  buildPrisonExportJson,
  downloadTextFile,
} from '../game/prisonExportPack';

interface MovieStoryModalProps {
  sim: SimState;
  onStartStory: (storylineId: string) => void;
  onDailyLifeAction: (action: MovieDailyLifeType) => void;
  onSelectChoice: (choiceIndex: number) => void;
  onCloseStory: () => void;
  onCloseModal: () => void;
}

const GENRE_FILTERS: ('ALL' | MovieGenre)[] = [
  'ALL',
  'CRIME',
  'FAMILY',
  'TAXI / WORK',
  'HIGH SCHOOL',
  'HERO / FAME',
  'LOVE / LIFE',
];

export const MovieStoryModal: React.FC<MovieStoryModalProps> = ({
  sim,
  onStartStory,
  onDailyLifeAction,
  onSelectChoice,
  onCloseStory,
  onCloseModal,
}) => {
  const [genreFilter, setGenreFilter] = useState<'ALL' | MovieGenre>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [exportView, setExportView] = useState<'none' | 'json' | 'python' | 'child_json' | 'child_python'>('none');
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  const exportText = useMemo(() => {
    if (exportView === 'json') return buildPrisonExportJson();
    if (exportView === 'python') return buildPrisonAndStorylinesPythonCode();
    if (exportView === 'child_json') return buildChildLunchExportJson();
    if (exportView === 'child_python') return buildChildLunchPythonCode();
    return '';
  }, [exportView]);

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      setCopiedMsg(exportView === 'json' ? 'Copied JSON!' : 'Copied Python!');
      setTimeout(() => setCopiedMsg(null), 2200);
    } catch {
      setCopiedMsg('Copy from box below');
    }
  };

  const active = sim.activeMovieStory ?? null;
  const activeStory: MovieStorylineDef | undefined = active
    ? getMovieStorylineById(active.storylineId)
    : undefined;

  const scene = useMemo(() => {
    if (!active || !activeStory || active.finished) return null;
    return getMovieScene(activeStory, active.currentScene);
  }, [active, activeStory]);

  const completedMap = useMemo(() => {
    const map = new Map<string, { endingTitle: string; isGoodEnding: boolean; achievementTitle?: string }>();
    for (const c of sim.completedMovieStories ?? []) {
      map.set(c.id, { endingTitle: c.endingTitle, isGoodEnding: c.isGoodEnding, achievementTitle: c.achievementTitle });
    }
    return map;
  }, [sim.completedMovieStories]);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MOVIE_STORYLINES_50.filter((s) => {
      if (genreFilter !== 'ALL' && s.genre !== genreFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.genre.toLowerCase().includes(q) ||
        String(s.number) === q ||
        s.logline.toLowerCase().includes(q)
      );
    });
  }, [genreFilter, searchQuery]);

  const pendingPromptStory = sim.pendingMoviePromptId
    ? getMovieStorylineById(sim.pendingMoviePromptId)
    : undefined;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="50 Movie Storylines"
      onClick={onCloseModal}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-[90vh] max-h-[820px] rounded-[24px] bg-[#0F1219] border border-white/15 text-white flex flex-col overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
      >
        {/* TOP CINEMA BAR */}
        <div className="px-4 py-3 bg-gradient-to-r from-[#1E1B4B] via-[#31103B] to-[#111827] border-b border-white/15 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Clapperboard className="w-5 h-5 text-[#FACC15] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-black tracking-tight text-white truncate">
                {active && activeStory
                  ? `#${activeStory.number} ${activeStory.title}`
                  : 'Mzansi Storylines (50 Films · 100 Scenes · Achievements)'}
              </h2>
              <p className="text-[11px] text-white/70 truncate">
                {active && activeStory
                  ? `${activeStory.genre} · Scene ${active.currentScene}/100 · Stress ${sim.stressLevel ?? 20}%`
                  : `${completedMap.size}/50 Completed · Money ${formatRand(sim.money)} · Stress ${sim.stressLevel ?? 20}%`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {!active && (
              <button
                type="button"
                onClick={() => setExportView((v) => (v === 'none' ? 'json' : 'none'))}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold flex items-center gap-1 ${
                  exportView !== 'none'
                    ? 'bg-[#22D3EE] text-[#0B1E3D]'
                    : 'bg-white/10 hover:bg-white/20 text-white/90'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                {exportView === 'none' ? 'JSON / Python' : 'Stories'}
              </button>
            )}
            {active && (
              <button
                type="button"
                onClick={onCloseStory}
                className="rounded-full px-2.5 py-1 text-[11px] font-bold bg-white/10 hover:bg-white/20 text-white/90"
              >
                All 50 Movies
              </button>
            )}
            <button
              type="button"
              onClick={onCloseModal}
              aria-label="Close Movie Theater"
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* JSON / PYTHON EXPORT VIEW */}
        {!active && exportView !== 'none' && (
          <div className="flex-1 min-h-0 flex flex-col p-4 space-y-3 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setExportView('json')}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    exportView === 'json' ? 'bg-[#FACC15] text-[#0B1E3D]' : 'bg-white/10 text-white/75'
                  }`}
                >
                  JSON (All)
                </button>
                <button
                  type="button"
                  onClick={() => setExportView('python')}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    exportView === 'python' ? 'bg-[#FACC15] text-[#0B1E3D]' : 'bg-white/10 text-white/75'
                  }`}
                >
                  Python (All)
                </button>
                <button
                  type="button"
                  onClick={() => setExportView('child_json')}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    exportView === 'child_json' ? 'bg-emerald-400 text-[#0B1E3D]' : 'bg-white/10 text-white/75'
                  }`}
                >
                  Lunch JSON (5-13)
                </button>
                <button
                  type="button"
                  onClick={() => setExportView('child_python')}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    exportView === 'child_python' ? 'bg-emerald-400 text-[#0B1E3D]' : 'bg-white/10 text-white/75'
                  }`}
                >
                  Lunch Python
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyExport}
                  className="rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 px-3 py-1 text-xs font-bold text-emerald-200 flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedMsg ?? 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      exportView === 'json' || exportView === 'child_json'
                        ? 'mzansilife_pack.json'
                        : 'mzansilife_engine.py',
                      exportText,
                      exportView === 'json' || exportView === 'child_json' ? 'application/json' : 'text/x-python'
                    )
                  }
                  className="rounded-full bg-[#22D3EE] hover:bg-[#06B6D4] px-3 py-1 text-xs font-extrabold text-[#0B1E3D] flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            </div>
            <textarea
              readOnly
              value={exportText}
              aria-label="JSON or Python code export"
              className="flex-1 w-full rounded-2xl bg-black/60 border border-white/15 p-3 font-mono text-[11px] text-emerald-200 focus:outline-none resize-none journal-scroll"
            />
          </div>
        )}

        {/* ACTIVE STORY FINALE SCREEN */}
        {active && activeStory && active.finished && (
          <div className="flex-1 overflow-y-auto p-5 flex flex-col items-center justify-center text-center space-y-4">
            <div className="text-5xl">{activeStory.emoji}</div>
            <div className="text-[11px] font-black uppercase tracking-widest text-[#FACC15]">
              🎬 FINALE · SCENE 100 / 100 · 5 YEARS LATER
            </div>
            <h3 className="text-2xl font-black text-white">{active.chosenEndingTitle}</h3>
            <p className="text-sm text-white/85 max-w-md leading-relaxed">
              {active.chosenEndingSummary}
            </p>
            <div className="rounded-2xl bg-amber-500/15 border border-amber-400/40 px-4 py-2.5 text-xs font-extrabold text-amber-200 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#FACC15] shrink-0" />
              <span>
                Achievement Unlocked:{' '}
                {active.unlockedAchievementTitle ??
                  activeStory.achievementTitle ??
                  `Storyline #${activeStory.number}: ${activeStory.title}`}
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.05] border border-white/15 px-4 py-3 text-xs text-white/75 space-y-1">
              <div>
                Storyline #{activeStory.number}: <span className="font-bold text-white">{activeStory.title}</span>
              </div>
              <div>
                Moral Karma Score:{' '}
                <span className={active.karmaScore >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                  {active.karmaScore >= 0 ? `+${active.karmaScore}` : active.karmaScore}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onCloseStory}
              className="rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#0B1E3D] px-6 py-2.5 text-xs font-black"
            >
              Browse All 50 Movie Storylines
            </button>
          </div>
        )}

        {/* ACTIVE SCENE PLAYER (1/100 to 100/100) */}
        {active && activeStory && !active.finished && scene && (
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 journal-scroll">
            {/* Act & Progress Header */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-[#FACC15] uppercase tracking-wider">{scene.actLabel}</span>
                <span className="font-mono text-white/90 tabular-nums">
                  Scene {scene.sceneNumber}/100
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EC4899] via-[#F59E0B] to-[#22C55E] transition-all duration-300"
                  style={{ width: `${scene.sceneNumber}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-white/70">
                <span>
                  Episode {scene.episodeNumber}/10: <strong className="text-white">{scene.episodeTitle}</strong>
                </span>
                <span>Beat {scene.sceneInEpisode}/10</span>
              </div>
            </div>

            {scene.isFiveYearsLater && (
              <div className="rounded-xl bg-amber-500/20 border border-amber-400/50 px-3 py-2 text-xs font-extrabold text-amber-200 text-center">
                ⏳ 5 YEARS LATER — FINAL CLIMAX OF STORYLINE #{scene.storylineNumber}
              </div>
            )}

            {/* Time + Place + Dialogue Card */}
            <div className="rounded-2xl bg-[#161B26] border border-white/15 p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="rounded-full bg-sky-500/20 border border-sky-400/35 px-2.5 py-0.5 text-sky-200">
                  🕒 {scene.time}
                </span>
                <span className="rounded-full bg-purple-500/20 border border-purple-400/35 px-2.5 py-0.5 text-purple-200">
                  📍 {scene.place}
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-black uppercase tracking-wider text-[#22D3EE]">
                  {scene.speaker}
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-white font-medium">
                  {scene.dialogue}
                </p>
              </div>

              {active.lastOutcomeText && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-3 py-2 text-xs text-emerald-200">
                  {active.lastOutcomeText}
                </div>
              )}
            </div>

            {/* DAILY LIFE STRIP: EAT / SLEEP / WORK / PAY BILLS */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-extrabold uppercase tracking-wider text-white/80">
                  Daily Life During Scene
                </span>
                <span className="text-white/55">
                  Health {sim.stats.health}% · Mood {sim.stats.happiness}% · {formatRand(sim.money)}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(
                  [
                    { id: 'eat' as const, label: '🍲 Eat (-R45)' },
                    { id: 'sleep' as const, label: '🛏️ Sleep (+HP)' },
                    { id: 'work' as const, label: '💼 Work (+R280)' },
                    { id: 'bills' as const, label: '🧾 Pay Bills (-R180)' },
                  ]
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    disabled={active.dailyLifeDoneForScene}
                    onClick={() => onDailyLifeAction(d.id)}
                    className={`rounded-xl px-2.5 py-2 text-[11px] font-bold border transition-colors ${
                      active.dailyLifeDoneForScene
                        ? 'border-white/10 bg-white/5 text-white/35 cursor-not-allowed'
                        : scene.dailyLife.type === d.id
                        ? 'border-[#FACC15]/60 bg-[#FACC15]/15 text-[#FDE047] hover:bg-[#FACC15]/25'
                        : 'border-white/15 bg-white/[0.06] hover:bg-white/[0.14] text-white'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* STORY CHOICES */}
            <div className="space-y-2">
              <div className="text-[11px] font-black uppercase tracking-wider text-[#FF6AA1]">
                Your Choice (Advances Scene {scene.sceneNumber} → {scene.sceneNumber < 100 ? scene.sceneNumber + 1 : 'Finale'})
              </div>
              {scene.choices.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectChoice(idx)}
                  className="w-full rounded-2xl border border-white/15 bg-white/[0.05] hover:bg-[#FF2D78]/20 hover:border-[#FF2D78]/60 p-3 text-left transition-all active:scale-[0.99] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white">{c.label}</div>
                    <div className="text-[10px] text-white/55 mt-0.5 flex flex-wrap gap-2">
                      {c.moneyDelta !== 0 && (
                        <span>{c.moneyDelta > 0 ? `+R${c.moneyDelta}` : `-R${Math.abs(c.moneyDelta)}`}</span>
                      )}
                      {c.relationshipDelta !== 0 && (
                        <span>Rel {c.relationshipDelta > 0 ? `+${c.relationshipDelta}` : c.relationshipDelta}</span>
                      )}
                      {c.stressDelta !== 0 && (
                        <span>Stress {c.stressDelta > 0 ? `+${c.stressDelta}` : c.stressDelta}</span>
                      )}
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold text-[#FACC15] shrink-0">Choose →</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* BROWSER OF ALL 50 STORYLINES */}
        {!active && exportView === 'none' && (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {pendingPromptStory && (
              <div className="mx-3.5 mt-3 rounded-2xl bg-gradient-to-r from-[#FF2D78]/25 to-[#FACC15]/15 border border-[#FF2D78]/50 p-3 flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <div className="text-[10.5px] font-black uppercase tracking-wider text-[#FACC15] flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Life Event Triggered Now
                  </div>
                  <div className="text-xs font-extrabold text-white truncate">
                    #{pendingPromptStory.number} {pendingPromptStory.title} ({pendingPromptStory.genre})
                  </div>
                  <div className="text-[11px] text-white/75 truncate">{pendingPromptStory.logline}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onStartStory(pendingPromptStory.id)}
                  className="rounded-full bg-[#FF2D78] hover:bg-[#e6246a] px-3.5 py-2 text-xs font-black text-white shrink-0"
                >
                  Play Now
                </button>
              </div>
            )}

            {/* Search + Genre Filters */}
            <div className="p-3.5 pb-2 space-y-2 shrink-0 border-b border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 50 storylines (Prison, Caregiver, Taxi, Rapper, Lotto...)"
                  className="w-full rounded-xl bg-white/[0.06] border border-white/15 pl-9 pr-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#22D3EE]"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto journal-scroll pb-0.5">
                {GENRE_FILTERS.map((g) => {
                  const selected = genreFilter === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGenreFilter(g)}
                      className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                        selected
                          ? 'bg-[#FACC15] text-[#0B1E3D]'
                          : 'bg-white/[0.06] text-white/70 hover:text-white border border-white/10'
                      }`}
                    >
                      {g === 'ALL' ? `All (${MOVIE_STORYLINES_50.length})` : g}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 50 Storyline List */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-2 journal-scroll">
              {filteredStories.map((story) => {
                const eligible = isMovieStorylineEligible(story, sim);
                const done = completedMap.get(story.id);
                const isCaregiverStrict = story.number === 11;
                return (
                  <div
                    key={story.id}
                    className={`rounded-2xl border p-3 flex items-center justify-between gap-3 ${
                      eligible
                        ? 'bg-white/[0.05] border-white/15'
                        : 'bg-white/[0.02] border-white/10 opacity-75'
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-lg leading-none">{story.emoji}</span>
                        <span className="text-xs font-black text-[#FACC15]">#{story.number}</span>
                        <span className="text-xs sm:text-sm font-extrabold text-white truncate">
                          {story.title}
                        </span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-bold text-white/75">
                          {story.genre}
                        </span>
                        {done && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${
                              done.isGoodEnding
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                            }`}
                          >
                            ✓ {done.endingTitle}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-white/70 leading-snug">{story.logline}</p>
                      <div className="text-[10px] text-white/50 flex flex-wrap gap-2">
                        <span>🎞️ 3 Acts · 10 Episodes · 100 Scenes</span>
                        <span>•</span>
                        <span className={eligible ? 'text-emerald-300' : 'text-amber-300'}>
                          {isCaregiverStrict ? '⚠️ ONLY Wife + 2 Kids' : story.triggerRule}
                        </span>
                      </div>
                      <div className="text-[10px] text-white/55">
                        Endings: <span className="text-emerald-300">{story.endings.goodTitle}</span> /{' '}
                        <span className="text-rose-300">{story.endings.badTitle}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!eligible}
                      onClick={() => onStartStory(story.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-black shrink-0 flex items-center gap-1 transition-colors ${
                        eligible
                          ? 'bg-[#FF2D78] hover:bg-[#e6246a] text-white'
                          : 'bg-white/10 text-white/35 cursor-not-allowed'
                      }`}
                    >
                      <Film className="w-3.5 h-3.5" />
                      {eligible ? 'Start' : 'Locked'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
