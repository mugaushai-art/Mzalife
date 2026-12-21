import React from 'react';
import { X } from 'lucide-react';
import { NewsArticle } from '../game/mylife';

interface NewsNotificationBannerProps {
  article: NewsArticle;
  isBlack: boolean;
  onOpen: (article: NewsArticle) => void;
  onDismiss: () => void;
}

export const NewsNotificationBanner: React.FC<NewsNotificationBannerProps> = ({
  article,
  isBlack,
  onOpen,
  onDismiss,
}) => {
  return (
    <div
      className="fixed top-2 left-0 right-0 z-50 px-3 flex justify-center pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div
        className={`pointer-events-auto w-full max-w-md rounded-2xl border shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl px-3 py-2.5 flex items-center gap-2.5 animate-news-slide-down ${
          isBlack
            ? 'bg-[#16161C]/95 border-white/20 text-white'
            : 'bg-white/95 border-black/15 text-[#111111]'
        }`}
      >
        <button
          type="button"
          onClick={() => onOpen(article)}
          className="flex-1 min-w-0 flex items-center gap-2.5 text-left"
        >
          <span
            className={`w-8 h-8 rounded-xl flex items-center justify-center text-base shrink-0 ${
              isBlack ? 'bg-white/10' : 'bg-black/5'
            }`}
            aria-hidden="true"
          >
            {article.category === 'Sport' ? '📺' : '📰'}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-red-400">
              <span>{article.isPersonal ? 'BREAKING PERSONAL NEWS' : `SA NEWS · ${article.category}`}</span>
              <span className={isBlack ? 'text-white/40' : 'text-black/40'}>· Tap to read</span>
            </div>
            <div className="text-xs font-semibold truncate leading-snug">
              {article.emoji} {article.headline}
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          aria-label="Dismiss news notification"
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isBlack
              ? 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              : 'bg-black/8 text-black/60 hover:bg-black/15 hover:text-black'
          }`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
