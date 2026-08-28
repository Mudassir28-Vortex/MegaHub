import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Headphones, 
  X, 
  Play, 
  Pause, 
  CheckCircle2, 
  Radio, 
  ArrowRight, 
  Globe2,
  Sparkles 
} from 'lucide-react';

export function QariLibraryModal() {
  const { 
    isQariLibraryModalOpen, 
    setIsQariLibraryModalOpen, 
    qariList, 
    selectedQari, 
    selectQari,
    isPlaying,
    togglePlayAudio,
    setActiveTab,
    setActiveReciterProfileId,
    showToast 
  } = useNoor();

  if (!isQariLibraryModalOpen) return null;

  const handleOpenRecitersPage = () => {
    setIsQariLibraryModalOpen(false);
    setActiveTab('reciters');
    setActiveReciterProfileId(null);
    showToast("Opened Quran Reciters Catalog", "info");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0b101e] border border-emerald-500/30 rounded-3xl shadow-2xl shadow-emerald-950/80 flex flex-col h-[650px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/60 via-[#0d1427] to-[#0b101e] border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 p-1 flex items-center justify-center shadow-md">
              <Headphones className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">World Qari Library</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-emerald-500/30 text-emerald-300 rounded border border-emerald-400/40">
                  Authentic Audio
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Verified High-Fidelity Recitations</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenRecitersPage}
              className="flex items-center gap-1 px-3 py-1 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-all cursor-pointer"
            >
              <span>Explore Reciters Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setIsQariLibraryModalOpen(false)}
              className="p-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* List of Qaris */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          {qariList.map((qari) => {
            const isSelected = selectedQari.id === qari.id;

            return (
              <div
                key={qari.id}
                onClick={() => {
                  selectQari(qari, true);
                  setIsQariLibraryModalOpen(false);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-emerald-500/20 via-[#0e172a] to-emerald-950/30 border-emerald-400 shadow-lg shadow-emerald-950/50'
                    : 'bg-[#0e162a] hover:bg-[#121c35] border-white/[0.06]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Neutral Authentic Reciter Icon Box */}
                  <div className={`relative w-13 h-13 rounded-2xl flex flex-col items-center justify-center flex-shrink-0 border ${
                    isSelected 
                      ? 'bg-gradient-to-br from-emerald-600/40 to-teal-900/60 border-emerald-400 text-emerald-300 ring-2 ring-emerald-500/40' 
                      : 'bg-gradient-to-br from-[#141e35] to-[#0a101f] border-white/10 text-slate-300'
                  }`}>
                    <span className="text-xl leading-none">🎙</span>
                    <span className="text-[8px] font-bold uppercase tracking-wider opacity-80 mt-0.5">Qari</span>
                    {isSelected && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-1 ring-black animate-pulse" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-100 truncate font-syne">{qari.name}</h4>
                    </div>
                    <span className="font-arabic text-sm text-emerald-400 block">{qari.arabicName}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5 flex items-center gap-1">
                      <Globe2 className="w-3 h-3" />
                      {qari.country} • <strong className="text-emerald-300">{qari.recitationType}</strong>
                    </span>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mt-1">{qari.bio || qari.style}</p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsQariLibraryModalOpen(false);
                      setActiveTab('reciters');
                      setActiveReciterProfileId(qari.id);
                    }}
                    className="text-[11px] text-slate-400 hover:text-emerald-300 font-medium transition-colors"
                  >
                    View 114 Surahs →
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isSelected && isPlaying) {
                        togglePlayAudio();
                      } else {
                        playSurahWithQari(qari, currentPlayingSurah || currentSurah || 1);
                      }
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/40'
                        : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-300'
                    }`}
                  >
                    {isSelected && isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                    <span>{isSelected ? (isPlaying ? "Pause" : "Play") : "Select & Play"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <span className="text-slate-400">Audio Source: Verified Authentic Qari Recordings</span>
          <button
            onClick={() => setIsQariLibraryModalOpen(false)}
            className="px-4 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
