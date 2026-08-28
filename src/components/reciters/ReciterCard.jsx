import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Play, 
  Pause, 
  Heart, 
  ArrowRight, 
  Radio, 
  Globe2, 
  CheckCircle2, 
  Volume2,
  Sparkles
} from 'lucide-react';

export function ReciterCard({ qari, onOpenProfile }) {
  const { 
    currentPlayingQari, 
    isPlaying, 
    currentPlayingSurah,
    playSurahWithQari, 
    togglePlayAudio, 
    toggleFavoriteQari, 
    isQariFavorite,
    selectQari,
    selectedQari
  } = useNoor();

  const isFavorite = isQariFavorite(qari.id);
  const isCurrentlyPlaying = isPlaying && currentPlayingQari?.id === qari.id;
  const isDefaultSelected = selectedQari?.id === qari.id;

  const handlePlayClick = (e) => {
    e.stopPropagation();
    if (isCurrentlyPlaying) {
      togglePlayAudio();
    } else {
      playSurahWithQari(qari, currentPlayingSurah || 1);
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavoriteQari(qari.id);
  };

  // Badge color mapping for recitation types
  const getTypeBadgeStyle = (type) => {
    switch (type) {
      case 'Mujawwad':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Muallim':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'Kids Repeat':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Murattal':
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  return (
    <div 
      onClick={() => onOpenProfile(qari.id)}
      className={`group relative rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden backdrop-blur-xl ${
        isCurrentlyPlaying
          ? 'bg-gradient-to-b from-emerald-950/60 to-[#07121c]/90 border-emerald-500/60 shadow-lg shadow-emerald-950/50 ring-1 ring-emerald-500/30'
          : 'bg-[#0b1222]/80 hover:bg-[#0f1930]/90 border-white/[0.08] hover:border-emerald-500/40 hover:shadow-xl hover:shadow-black/40'
      }`}
    >
      {/* Background Decorative Islamic Calligraphy Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-emerald-400">
          <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
        </svg>
      </div>

      <div>
        {/* Top Header: Neutral Verified Placeholder Banner & Actions */}
        <div className="flex items-start justify-between gap-3 mb-4">
          
          {/* Neutral Authentic Reciter Icon Box (Strict Authenticity Constraint) */}
          <div className="flex items-center gap-3">
            <div className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex flex-col items-center justify-center border relative transition-transform duration-300 group-hover:scale-105 ${
              isCurrentlyPlaying
                ? 'bg-gradient-to-br from-emerald-600/40 to-teal-900/60 border-emerald-400/50 text-emerald-300'
                : 'bg-gradient-to-br from-[#131d33] to-[#0a101f] border-white/10 text-slate-300 group-hover:border-emerald-500/40'
            }`}>
              <div className="text-xl sm:text-2xl leading-none">🎙</div>
              <span className="text-[9px] font-bold tracking-wider uppercase opacity-80 mt-0.5">Qari</span>
              {isCurrentlyPlaying && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getTypeBadgeStyle(qari.recitationType)}`}>
                  {qari.recitationType}
                </span>
                {qari.featured && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> Featured
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <Globe2 className="w-3 h-3 text-slate-500" />
                {qari.country}
              </p>
            </div>
          </div>

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
              isFavorite
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 shadow-sm shadow-rose-950/40'
                : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-400 hover:text-rose-300'
            }`}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart className={`w-4 h-4 transition-transform duration-200 ${isFavorite ? 'fill-rose-400 scale-110' : 'group-hover:scale-105'}`} />
          </button>
        </div>

        {/* Qari Title & Arabic Name */}
        <div className="space-y-1 mb-3">
          <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors font-syne leading-snug">
            {qari.name}
          </h3>
          <p className="text-sm font-arabic text-emerald-400/90 font-medium tracking-wide">
            {qari.arabicName}
          </p>
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {qari.bio || qari.style}
          </p>
        </div>
      </div>

      {/* Footer Controls */}
      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 mt-2">
        {/* Play / Pause Recitation Button */}
        <button
          onClick={handlePlayClick}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
            isCurrentlyPlaying
              ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/30'
              : 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 hover:text-white'
          }`}
        >
          {isCurrentlyPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>Playing</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play</span>
            </>
          )}
        </button>

        {/* View Recitations CTA */}
        <button
          onClick={() => onOpenProfile(qari.id)}
          className="flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-emerald-300 transition-colors group/link cursor-pointer"
        >
          <span>View Recitations</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
