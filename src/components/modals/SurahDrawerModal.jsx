import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  BookOpen, 
  X, 
  Search, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Play,
  Pause
} from 'lucide-react';

export function SurahDrawerModal() {
  const { 
    isSurahListDrawerOpen, 
    setIsSurahListDrawerOpen, 
    surahCatalog, 
    currentSurah, 
    setCurrentSurah,
    loadSurah,
    playSurahWithQari,
    selectedQari,
    isPlaying,
    currentPlayingSurah,
    togglePlayAudio,
    setActiveTab,
    setReaderMode,
    showToast 
  } = useNoor();

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'meccan' | 'medinan'

  if (!isSurahListDrawerOpen) return null;

  const filteredSurahs = (surahCatalog || []).filter(s => {
    const q = search.trim().toLowerCase();
    const matchQuery = !q || 
      (s.name && s.name.toLowerCase().includes(q)) ||
      (s.englishName && s.englishName.toLowerCase().includes(q)) ||
      (s.meaning && s.meaning.toLowerCase().includes(q)) ||
      (s.arabic && s.arabic.includes(search.trim())) ||
      (s.arabicName && s.arabicName.includes(search.trim())) ||
      String(s.number).includes(q);

    const surahRev = (s.revelation || s.type || '').toLowerCase();
    const matchType = filterType === 'all' || surahRev === filterType;
    return matchQuery && matchType;
  });

  const handleSelectSurah = (surah, shouldPlay = true) => {
    setActiveTab('quran');
    setReaderMode('mushaf');
    if (loadSurah) {
      loadSurah(surah.number, shouldPlay);
    } else {
      setCurrentSurah(surah.number);
      if (shouldPlay) playSurahWithQari(selectedQari, surah.number);
    }
    setIsSurahListDrawerOpen(false);
    showToast(`Loaded Surah ${surah.name} (${surah.arabic || surah.arabicName})`, "success");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0b101e] border border-emerald-500/30 rounded-3xl shadow-2xl shadow-emerald-950/80 flex flex-col h-[650px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/60 via-[#0d1427] to-[#0b101e] border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 p-1 flex items-center justify-center shadow-md">
              <BookOpen className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">Noble Quran Index</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-emerald-500/30 text-emerald-300 rounded border border-emerald-400/40">
                  114 Surahs
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Search by Name, Ayahs, or Revelation Type</span>
            </div>
          </div>

          <button
            onClick={() => setIsSurahListDrawerOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#090e1b] p-3 border-b border-white/[0.06] flex flex-col sm:flex-row items-center gap-2.5">
          <div className="flex-1 w-full relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 114 Surahs (e.g. Baqarah, Yasin, 36, Mulk)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#11192e] border border-white/[0.1] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500/50"
            />
          </div>

          <div className="flex items-center gap-1 bg-[#11192e] p-1 rounded-xl border border-white/[0.06] w-full sm:w-auto justify-center">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                filterType === 'all' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All (114)
            </button>
            <button
              onClick={() => setFilterType('meccan')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                filterType === 'meccan' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Meccan (86)
            </button>
            <button
              onClick={() => setFilterType('medinan')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                filterType === 'medinan' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Medinan (28)
            </button>
          </div>
        </div>

        {/* Surahs Catalog List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5">
          {filteredSurahs.map((surah) => {
            const isSelected = currentSurah === surah.number;
            const isPlayingThis = isPlaying && currentPlayingSurah === surah.number;

            return (
              <div
                key={surah.number}
                id={`surah-catalog-${surah.number}`}
                onClick={() => handleSelectSurah(surah, true)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                  isSelected
                    ? 'bg-gradient-to-r from-emerald-500/20 via-[#0e172a] to-emerald-950/20 border-emerald-400/50 shadow-md'
                    : 'bg-[#0e162a] hover:bg-[#121c35] border-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                    isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-white/[0.06] text-slate-300'
                  }`}>
                    {surah.number}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className={`text-xs font-bold ${isSelected ? 'text-emerald-300' : 'text-slate-100 group-hover:text-white'}`}>
                        {surah.name}
                      </h4>
                      <span className="text-[10px] text-slate-400">({surah.englishName || surah.meaning})</span>
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {surah.revelation || surah.type} • {surah.totalVerses || surah.verses} Ayahs • Juz {surah.juz}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="font-quran text-xl text-amber-300">
                    {surah.arabic || surah.arabicName}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isPlayingThis) {
                        togglePlayAudio();
                      } else {
                        handleSelectSurah(surah, true);
                      }
                    }}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform ${
                      isPlayingThis
                        ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                        : 'bg-white/[0.06] text-slate-400 hover:text-emerald-300 hover:bg-white/[0.12]'
                    }`}
                  >
                    {isPlayingThis ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
