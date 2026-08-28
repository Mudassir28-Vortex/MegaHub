import React, { useState, useMemo } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Heart, 
  Search, 
  X, 
  Globe2, 
  ShieldCheck, 
  Music2, 
  BookOpen, 
  Sparkles,
  Share2,
  Check,
  Bookmark
} from 'lucide-react';

export function ReciterProfileView({ qari, onBack }) {
  const { 
    surahCatalog,
    currentPlayingQari, 
    currentPlayingSurah, 
    isPlaying, 
    playSurahWithQari, 
    togglePlayAudio, 
    toggleFavoriteQari, 
    isQariFavorite,
    selectQari,
    selectedQari,
    setActiveTab,
    setCurrentSurah,
    showToast
  } = useNoor();

  const [surahSearch, setSurahSearch] = useState('');
  const [surahFilterType, setSurahFilterType] = useState('all'); // 'all' | 'meccan' | 'medinan'

  const isFavorite = isQariFavorite(qari.id);
  const isDefaultQari = selectedQari?.id === qari.id;

  // Filtered 114 Surahs
  const filteredSurahs = useMemo(() => {
    return surahCatalog.filter(surah => {
      const matchesSearch = 
        surah.name.toLowerCase().includes(surahSearch.toLowerCase()) ||
        surah.meaning.toLowerCase().includes(surahSearch.toLowerCase()) ||
        surah.arabic.includes(surahSearch) ||
        String(surah.number).includes(surahSearch);

      const matchesType = 
        surahFilterType === 'all' || 
        surah.type.toLowerCase() === surahFilterType.toLowerCase();

      return matchesSearch && matchesType;
    });
  }, [surahCatalog, surahSearch, surahFilterType]);

  const handlePlaySurah = (surahNum) => {
    if (isPlaying && currentPlayingQari?.id === qari.id && currentPlayingSurah === surahNum) {
      togglePlayAudio();
    } else {
      playSurahWithQari(qari, surahNum);
    }
  };

  const handleOpenInReader = (surahNum) => {
    selectQari(qari);
    setCurrentSurah(surahNum);
    setActiveTab('quran');
    showToast(`Opened Surah in Quran Reader with ${qari.shortName || qari.name}`, 'info');
  };

  const handleSetDefault = () => {
    selectQari(qari);
    showToast(`Set ${qari.name} as primary Quran reciter`, 'success');
  };

  return (
    <div className="space-y-5 animate-fade-in pb-16">
      
      {/* Top Breadcrumb & Back Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Reciters</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="opacity-60">Reciters</span>
          <span>/</span>
          <span className="text-emerald-400 font-medium">{qari.shortName || qari.name}</span>
        </div>
      </div>

      {/* Reciter Hero Profile Card */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#0c1326]/90 via-[#0a101f]/95 to-[#060a14] border border-white/[0.1] shadow-2xl backdrop-blur-2xl overflow-hidden">
        
        {/* Background Islamic Watermark */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.04] pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-emerald-300">
            <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
          </svg>
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          
          {/* Left: Neutral Authentic Qari Badge & Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            
            {/* Neutral Verified Qari Icon Box (Authentic Standard) */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-[#16223d] to-[#0d1424] border-2 border-emerald-500/40 flex flex-col items-center justify-center text-emerald-300 shadow-xl shadow-black/60 relative flex-shrink-0">
              <div className="text-3xl sm:text-4xl">🎙</div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-300 mt-1">Qari</span>
              <span className="absolute -bottom-2 bg-emerald-500 text-black text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                Authentic
              </span>
            </div>

            {/* Qari Names & Metadata */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {qari.recitationType}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Globe2 className="w-3.5 h-3.5 text-slate-500" />
                  {qari.country}
                </span>
                <span className="text-xs text-emerald-400/80 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified CDN Audio
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-syne tracking-tight">
                {qari.name}
              </h1>

              <p className="text-xl sm:text-2xl font-arabic text-emerald-400 font-medium">
                {qari.arabicName}
              </p>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed pt-1">
                {qari.bio}
              </p>
            </div>

          </div>

          {/* Right: Actions */}
          <div className="flex flex-wrap lg:flex-col gap-2.5 w-full lg:w-auto flex-shrink-0">
            {/* Play Surah 1 / Play All */}
            <button
              onClick={() => handlePlaySurah(1)}
              className="flex-1 lg:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-bold text-xs tracking-wide shadow-lg shadow-emerald-950/60 transition-all cursor-pointer"
            >
              {isPlaying && currentPlayingQari?.id === qari.id ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Pause Recitation</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play Al-Fatihah (01)</span>
                </>
              )}
            </button>

            {/* Favorite Toggle */}
            <button
              onClick={() => toggleFavoriteQari(qari.id)}
              className={`flex-1 lg:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                isFavorite 
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-sm shadow-rose-950/30'
                  : 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border-white/[0.1]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-400 text-rose-400' : 'text-slate-400'}`} />
              <span>{isFavorite ? 'Favorited' : 'Add to Favorites'}</span>
            </button>

            {/* Set as Primary Qari */}
            <button
              onClick={handleSetDefault}
              className={`flex-1 lg:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                isDefaultQari
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white border-white/[0.06]'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${isDefaultQari ? 'text-emerald-400' : 'opacity-0'}`} />
              <span>{isDefaultQari ? 'Current Default Reciter' : 'Set as App Default'}</span>
            </button>
          </div>

        </div>

        {/* Source & Recitation Info Banner */}
        <div className="mt-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Music2 className="w-4 h-4 text-emerald-400" />
            <span>Audio Source: <strong className="text-slate-200">{qari.audioSource}</strong></span>
          </div>
          <div>
            <span>Catalog: <strong className="text-emerald-300">114 Complete Surahs</strong></span>
          </div>
        </div>

      </div>

      {/* Surahs Explorer within this Qari's Recordings */}
      <div className="space-y-4">
        
        {/* Search & Filter Header */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#0a101f]/70 backdrop-blur-xl p-4 rounded-2xl border border-white/[0.08]">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={surahSearch}
              onChange={(e) => setSurahSearch(e.target.value)}
              placeholder="Search within this Qari's 114 Surahs (e.g. Baqarah, Mulk, 36, الكهف)..."
              className="w-full bg-[#060a14] border border-white/[0.1] focus:border-emerald-500/60 rounded-xl pl-9 pr-9 py-2 text-xs text-white placeholder-slate-500 outline-none transition-all"
            />
            {surahSearch && (
              <button 
                onClick={() => setSurahSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Revelation Type Filter Tabs */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto overflow-x-auto py-0.5">
            {[
              { id: 'all', label: 'All 114 Surahs' },
              { id: 'meccan', label: 'Meccan' },
              { id: 'medinan', label: 'Medinan' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSurahFilterType(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  surahFilterType === tab.id
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>

        {/* Search Results Summary */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span>Showing <strong>{filteredSurahs.length}</strong> of 114 Surahs</span>
          {surahSearch && (
            <span className="text-emerald-400">Filtering by "{surahSearch}"</span>
          )}
        </div>

        {/* 114 Surahs Grid / List */}
        {filteredSurahs.length === 0 ? (
          <div className="text-center py-12 bg-[#090f1d] rounded-2xl border border-white/[0.06] p-6 space-y-3">
            <BookOpen className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-sm font-bold text-slate-300">No Surahs found matching "{surahSearch}"</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try searching by English transliteration, Surah number (1-114), or Arabic name.
            </p>
            <button
              onClick={() => { setSurahSearch(''); setSurahFilterType('all'); }}
              className="px-4 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold hover:bg-emerald-500/30"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {filteredSurahs.map(surah => {
              const isCurrentSurahPlaying = 
                isPlaying && 
                currentPlayingQari?.id === qari.id && 
                currentPlayingSurah === surah.number;

              return (
                <div
                  key={surah.number}
                  className={`p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                    isCurrentSurahPlaying
                      ? 'bg-emerald-950/40 border-emerald-500/50 shadow-md shadow-emerald-950/40 ring-1 ring-emerald-500/30'
                      : 'bg-[#0b1120]/70 hover:bg-[#10182c]/80 border-white/[0.06] hover:border-emerald-500/30'
                  }`}
                >
                  
                  {/* Left: Number & Play Trigger */}
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => handlePlaySurah(surah.number)}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0 cursor-pointer ${
                        isCurrentSurahPlaying
                          ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/40 scale-105'
                          : 'bg-white/[0.06] hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 border border-white/[0.08]'
                      }`}
                      title={isCurrentSurahPlaying ? "Pause" : `Play Surah ${surah.name}`}
                    >
                      {isCurrentSurahPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>

                    {/* Surah Title & Verse Count */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono text-emerald-400/80 font-bold">
                          {String(surah.number).padStart(3, '0')}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate font-syne">
                          {surah.name}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">
                        {surah.meaning} • {surah.verses} Verses • Juz {surah.juz}
                      </p>
                    </div>
                  </div>

                  {/* Right: Arabic Title & Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="text-right">
                      <span className="text-base sm:text-lg font-arabic text-emerald-300 font-medium">
                        {surah.arabic}
                      </span>
                      {isCurrentSurahPlaying && (
                        <div className="flex items-center justify-end gap-0.5 mt-0.5">
                          <span className="w-1 h-3 bg-emerald-400 rounded-full animate-pulse"></span>
                          <span className="w-1 h-4 bg-emerald-400 rounded-full animate-pulse delay-75"></span>
                          <span className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse delay-150"></span>
                        </div>
                      )}
                    </div>

                    {/* Open in Mushaf Button */}
                    <button
                      onClick={() => handleOpenInReader(surah.number)}
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-emerald-300 transition-colors border border-white/[0.06] cursor-pointer"
                      title="Read in Mushaf Reader"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}
