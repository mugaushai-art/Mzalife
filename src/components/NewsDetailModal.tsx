import React from 'react';
import { computeNewsPersonalEffect, NewsArticle, SimState } from '../game/mylife';

interface NewsDetailModalProps {
  article: NewsArticle;
  sim: SimState;
  onContinue: (article: NewsArticle) => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({
  article,
  sim,
  onContinue,
}) => {
  const effect = computeNewsPersonalEffect(article, {
    birthplace: sim.birthplace,
    city: sim.city,
    favTeam: sim.favouriteTeam,
  });

  const sign = effect.happinessDelta >= 0 ? '+' : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SA Breaking News"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div className="w-full max-w-[370px] rounded-[24px] bg-[#141418]/95 border-[0.5px] border-white/20 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.85)] space-y-4 animate-choice-slide-up">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-red-500/20 border border-red-400/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-200">
            📰 {article.isPersonal ? 'BREAKING NEWS' : `${article.category} Desk`}
          </span>
          <span className="text-[11px] font-mono text-white/50">SABC / Mzansi Live</span>
        </div>

        <div className="space-y-2">
          <div className="text-3xl leading-none" aria-hidden="true">
            {article.emoji}
          </div>
          <h3 className="text-base font-bold text-white leading-snug">
            {article.headline}
          </h3>
          <p className="text-xs text-white/80 leading-relaxed">{article.body}</p>
        </div>

        <div className="rounded-2xl bg-white/[0.06] border border-white/12 p-3 space-y-1 text-xs">
          {effect.personalNote && (
            <div className="font-semibold text-amber-300">{effect.personalNote}</div>
          )}
          <div
            className={`font-semibold ${
              effect.happinessDelta >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'
            }`}
          >
            Your Reaction: Happiness {sign}
            {effect.happinessDelta}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onContinue(article)}
          className="w-full rounded-full bg-white text-black py-2.5 text-xs font-bold hover:opacity-90 active:scale-[0.98] transition-all"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
