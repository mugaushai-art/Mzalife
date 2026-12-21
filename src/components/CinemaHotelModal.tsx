import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  CINEMA_MOVIES,
  CinemaMovieDef,
  formatRand,
  HOTEL_OPTIONS,
  HotelOptionDef,
  SimState,
} from '../game/mylife';

interface CinemaHotelModalProps {
  sim: SimState;
  initialTab?: 'cinema' | 'hotel';
  onWatchMovie: (movie: CinemaMovieDef, mode: 'ticket' | 'sneak') => void;
  onStayHotel: (hotel: HotelOptionDef) => void;
  onClose: () => void;
}

export const CinemaHotelModal: React.FC<CinemaHotelModalProps> = ({
  sim,
  initialTab = 'cinema',
  onWatchMovie,
  onStayHotel,
  onClose,
}) => {
  const [tab, setTab] = useState<'cinema' | 'hotel'>(initialTab);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cinema and Hotels"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] rounded-[26px] bg-[#121217]/95 backdrop-blur-xl border-[0.5px] border-white/20 shadow-[0_24px_75px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white animate-choice-slide-up"
      >
        <header className="px-5 pt-4 pb-3 border-b border-white/15 shrink-0 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[17px] font-bold tracking-tight">
                {tab === 'cinema' ? '🎬 Ster-Kinekor Cinema' : '🏨 SA Hotels & Lodges'}
              </h2>
              <p className="text-[11px] text-white/60">
                Cash: <span className="text-[#4ADE80] font-mono font-bold">{formatRand(sim.money)}</span>
                {sim.partner ? ` · Dating ${sim.partner} ❤️` : ''}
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
          </div>

          <div className="grid grid-cols-2 gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
            <button
              type="button"
              onClick={() => setTab('cinema')}
              className={`py-1.5 rounded-full text-xs font-bold transition-colors ${
                tab === 'cinema' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
              }`}
            >
              🎬 Cinema
            </button>
            <button
              type="button"
              onClick={() => setTab('hotel')}
              className={`py-1.5 rounded-full text-xs font-bold transition-colors ${
                tab === 'hotel' ? 'bg-white text-black' : 'text-white/70 hover:text-white'
              }`}
            >
              🏨 Hotels (16+)
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 divide-y divide-white/10 journal-scroll">
          {tab === 'cinema' ? (
            <>
              <div className="pb-2.5 text-[11px] text-white/65">
                Watch with Popcorn (R100, +25 Happiness, +Love if dating) or try Sneaking In Free (30% caught, -10 Happy).
              </div>
              {CINEMA_MOVIES.map((movie) => (
                <div key={movie.id} className="py-3 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold flex items-center gap-1.5">
                        <span>{movie.emoji}</span>
                        <span>{movie.title}</span>
                      </div>
                      <p className="text-[11.5px] text-white/70">{movie.tagline}</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#4ADE80] shrink-0">
                      {formatRand(movie.price)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={sim.money < movie.price}
                      onClick={() => onWatchMovie(movie, 'ticket')}
                      className={`py-2 px-3 rounded-full text-xs font-bold ${
                        sim.money < movie.price
                          ? 'bg-white/5 border border-white/10 text-white/35 cursor-not-allowed'
                          : 'bg-white text-black hover:bg-white/90'
                      }`}
                    >
                      🎟️ Buy Ticket (R100)
                    </button>
                    <button
                      type="button"
                      onClick={() => onWatchMovie(movie, 'sneak')}
                      className="py-2 px-3 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-white hover:bg-white/20"
                    >
                      🤫 Sneak In Free
                    </button>
                  </div>
                </div>
              ))}
            </>
          ) : sim.age < 16 ? (
            <div className="py-8 text-center space-y-1">
              <p className="text-sm font-bold">Hotels Unlock at Age 16+</p>
              <p className="text-xs text-white/60">Come back when you are older to book rooms & getaways.</p>
            </div>
          ) : (
            HOTEL_OPTIONS.map((hotel) => {
              const cantAfford = sim.money < hotel.price;
              return (
                <div key={hotel.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span>{hotel.emoji}</span>
                      <span className="text-sm font-bold">{hotel.name}</span>
                    </div>
                    <p className="text-[11.5px] text-white/70">{hotel.description}</p>
                    <div className="text-[11px] font-mono flex gap-2.5 pt-0.5">
                      <span className="text-[#4ADE80] font-bold">{formatRand(hotel.price)}</span>
                      <span className="text-amber-300">+{hotel.happinessBoost} Happy</span>
                      <span className="text-pink-300">+{hotel.loveBoost} Love</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={cantAfford}
                    onClick={() => onStayHotel(hotel)}
                    className={`min-h-[36px] px-3.5 rounded-full text-xs font-bold shrink-0 ${
                      cantAfford
                        ? 'bg-white/5 border border-white/15 text-white/35 cursor-not-allowed'
                        : 'bg-white text-black hover:bg-white/90'
                    }`}
                  >
                    Book
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
