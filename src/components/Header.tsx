import React from 'react';
import { GameScreen } from '../game/types';

interface HeaderProps {
  currentScreen: GameScreen;
  hasActiveLife: boolean;
  onNavigate: (screen: GameScreen) => void;
  onNewLife: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  hasActiveLife,
  onNavigate,
  onNewLife,
}) => {
  const navItems: { label: string; screen: GameScreen; disabled?: boolean }[] = [
    { label: 'Play', screen: 'PLAYING', disabled: !hasActiveLife },
    { label: 'Hall of Lives', screen: 'GRAVEYARD' },
    { label: 'Achievements', screen: 'ACHIEVEMENTS' },
    { label: 'How to Play', screen: 'HOW_TO_PLAY' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-black border-b border-white/15">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Iconic BitLife-style yellow bold brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('TITLE_MENU')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
        >
          <span className="w-7 h-7 rounded-full bg-white text-black font-display font-extrabold text-sm flex items-center justify-center shrink-0">
            M
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#FACC15] group-hover:text-[#FDE047] transition-colors">
            MZANSI LIFE
          </span>
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <button
                key={item.screen}
                type="button"
                disabled={item.disabled}
                onClick={() => onNavigate(item.screen)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] ${
                  item.disabled
                    ? 'text-white/25 border-transparent cursor-not-allowed'
                    : isActive
                    ? 'text-[#FACC15] border-[#FACC15]'
                    : 'text-[#CBD5E1] border-transparent hover:text-white hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNewLife}
            className="px-4 py-1.5 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
          >
            New Life
          </button>
        </div>
      </div>

      {/* Compact mobile nav row */}
      <nav className="flex md:hidden items-center justify-around border-t border-white/10 px-2 py-1.5 bg-black" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const isActive = currentScreen === item.screen;
          return (
            <button
              key={item.screen}
              type="button"
              disabled={item.disabled}
              onClick={() => onNavigate(item.screen)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 px-2 py-1 rounded ${
                item.disabled
                  ? 'text-white/25'
                  : isActive
                  ? 'text-[#FACC15] font-bold'
                  : 'text-[#CBD5E1]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
