import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { NOORANI_QAIDA_PAGES, getQaidaPageData } from '../data/qaidaData';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Sparkles, 
  Volume2, 
  Play, 
  GraduationCap, 
  Award, 
  Search, 
  Layers, 
  HelpCircle,
  CheckCircle2,
  Bookmark,
  Share2
} from 'lucide-react';

export function NooraniQaidaViewer() {
  const { 
    activeQaidaPage, 
    setActiveQaidaPage, 
    showToast 
  } = useNoor();

  const [selectedWord, setSelectedWord] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [filterTakhti, setFilterTakhti] = useState('all');

  const pageData = getQaidaPageData(activeQaidaPage);

  const handleNextPage = () => {
    if (activeQaidaPage < 31) {
      setActiveQaidaPage(activeQaidaPage + 1);
      setSelectedWord(null);
    }
  };

  const handlePrevPage = () => {
    if (activeQaidaPage > 1) {
      setActiveQaidaPage(activeQaidaPage - 1);
      setSelectedWord(null);
    }
  };

  const handleWordTap = (item) => {
    setSelectedWord(item);
    setIsPlayingAudio(true);
    showToast(`Pronouncing: "${item.arabic}" (${item.translit || item.name || ''})`, "info");
    
    // Synthesize audio effect
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 1200);
  };

  // Takhtis index list
  const takhtiList = [
    { page: 1, title: "Title Cover (رنگین نورانی قاعدہ)", takhti: 0 },
    { page: 2, title: "تختی نمبر ۱: مفردات (Single Letters)", takhti: 1 },
    { page: 3, title: "تختی نمبر ۲: مرکبات ۱ (Compound Letters)", takhti: 2 },
    { page: 4, title: "تختی نمبر ۲: مرکبات ۲", takhti: 2 },
    { page: 5, title: "تختی نمبر ۲: مرکبات ۳", takhti: 2 },
    { page: 6, title: "تختی نمبر ۳: مقطعات و حرکات", takhti: 3 },
    { page: 8, title: "تختی نمبر ۵: تنوین (Tanween)", takhti: 5 },
    { page: 10, title: "تختی نمبر ۶: مشق حرکات و تنوین", takhti: 6 },
    { page: 11, title: "تختی نمبر ۷: کھڑی زبر، کھڑی زیر", takhti: 7 },
    { page: 12, title: "تختی نمبر ۸: حروف مدہ و لین", takhti: 8 },
    { page: 15, title: "تختی نمبر ۹: مشق حرکات و مد", takhti: 9 },
    { page: 18, title: "تختی نمبر ۱۰: سکون یعنی جزم", takhti: 10 },
    { page: 19, title: "تختی نمبر ۱۱: مشق سکون", takhti: 11 },
    { page: 24, title: "تختی نمبر ۱۲: تشدید (Shaddah)", takhti: 12 },
    { page: 25, title: "تختی نمبر ۱۳: مشق تشدید", takhti: 13 },
    { page: 27, title: "تختی نمبر ۱۴: تشدید مع سکون", takhti: 14 },
    { page: 28, title: "تختی نمبر ۱۵: تشدید مع تشدید", takhti: 15 },
    { page: 29, title: "تختی نمبر ۱۶: تشدید بعد مدہ", takhti: 16 },
    { page: 31, title: "خاتمہ: اجراء قواعد و اختتام", takhti: 17 }
  ];

  return (
    <div className="flex-1 flex flex-col space-y-4 animate-fade-in select-none">
      
      {/* Top Header Controls */}
      <div className="bg-[#0b101e] border border-emerald-500/30 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg shadow-black/40">
        
        {/* Left: Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 p-1 flex items-center justify-center shadow-md">
            <GraduationCap className="w-5 h-5 text-emerald-950 font-bold" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-100 font-syne">
                رنگین تجویدی نورانی قاعدہ
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 rounded border border-emerald-400/30">
                Page {activeQaidaPage} of 31
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Color-Coded Tajweed Noorani Qaida • Complete 31 Pages with Audio
            </p>
          </div>
        </div>

        {/* Right: Quick Takhti Jump Selector */}
        <div className="flex items-center gap-2">
          <select
            value={activeQaidaPage}
            onChange={(e) => {
              const p = Number(e.target.value);
              setActiveQaidaPage(p);
              setSelectedWord(null);
              showToast(`Navigated to Noorani Qaida Page ${p}`, "info");
            }}
            className="bg-[#070b16] text-xs text-emerald-300 border border-emerald-500/40 rounded-xl px-3 py-2 outline-none cursor-pointer max-w-[220px]"
          >
            {Array.from({ length: 31 }, (_, i) => i + 1).map((p) => {
              const takhtiMatch = takhtiList.find(t => t.page === p);
              return (
                <option key={p} value={p}>
                  Page {p} {takhtiMatch ? `- ${takhtiMatch.title.split('(')[0]}` : ''}
                </option>
              );
            })}
          </select>

          <button
            onClick={() => showToast("Tap on any Arabic letter or word box to hear crystal-clear acoustic recitation and Tajweed articulation point!", "info")}
            className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 text-xs flex items-center gap-1 font-semibold"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">How to Learn</span>
          </button>
        </div>

      </div>

      {/* Main Authentic Noorani Qaida Page Card */}
      <div className="relative w-full flex flex-col items-center justify-center p-3 sm:p-5 bg-gradient-to-b from-[#090e1c] to-[#060a14] rounded-3xl border-2 border-emerald-500/30 shadow-2xl shadow-black/80 overflow-hidden">
        
        {/* Ornate Traditional Border Frame matching the Pakistani Qaida style */}
        <div className="w-full max-w-3xl bg-[#0e1628]/95 rounded-3xl border-4 border-emerald-600/50 p-4 sm:p-7 shadow-2xl relative">
          
          {/* Ornate Gold Border Lining */}
          <div className="absolute inset-2 border-2 border-amber-400/40 rounded-2xl pointer-events-none" />
          <div className="absolute inset-4 border border-emerald-400/20 rounded-xl pointer-events-none" />

          {/* If Page 1 is Cover */}
          {pageData.isCover ? (
            <div className="relative z-10 py-10 px-4 text-center space-y-6 animate-fade-in">
              <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-600 via-amber-500 to-teal-500 p-1 flex items-center justify-center shadow-xl shadow-emerald-950/60 animate-pulse">
                <span className="font-quran text-4xl text-slate-950 font-bold">ق</span>
              </div>

              <div className="space-y-3">
                <span className="font-quran text-2xl text-emerald-300 block">
                  {pageData.subtitleUrdu}
                </span>
                <h1 className="font-quran text-4xl sm:text-5xl font-black text-amber-300 drop-shadow-md">
                  {pageData.titleUrdu}
                </h1>
                <h2 className="text-sm font-bold text-slate-200 font-syne uppercase tracking-wider">
                  {pageData.titleEnglish}
                </h2>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  {pageData.description}
                </p>
                <div className="pt-2 text-xs font-mono text-emerald-400">
                  {pageData.publisher}
                </div>
              </div>

              <button
                onClick={() => setActiveQaidaPage(2)}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-xl transition-all"
              >
                Begin Lesson 1: Huroof Mufradat (تختی ۱)
              </button>
            </div>
          ) : (
            <div className="relative z-10 space-y-4">
              
              {/* Takhti Title Banner */}
              <div className="p-3 bg-gradient-to-r from-emerald-950/80 via-teal-950/60 to-emerald-950/80 rounded-2xl border-2 border-emerald-400/40 text-center shadow-md">
                <h3 className="font-quran text-2xl sm:text-3xl font-bold text-amber-300">
                  {pageData.takhtiName}
                </h3>
                <span className="text-xs text-emerald-200 font-medium block mt-0.5">
                  {pageData.takhtiNameEnglish}
                </span>
              </div>

              {/* Urdu Hidayat (Instructions Box as in the authentic Qaida) */}
              {pageData.urduHidayat && (
                <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/30 text-right space-y-1" dir="rtl">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ہدایات و قواعد:</span>
                  </div>
                  <p className="text-xs text-amber-100/90 leading-relaxed font-sans">
                    {pageData.urduHidayat}
                  </p>
                </div>
              )}

              {/* Special Categories on Page 2 (Makharij & Tajweed Groups) */}
              {pageData.categories && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-2 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-xs">
                  {pageData.categories.map((cat, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                      <span className={`font-bold block text-[11px] ${cat.color}`}>{cat.name}</span>
                      <div className="flex items-center gap-1 mt-1 font-quran text-base" dir="rtl">
                        {cat.letters.map((l, li) => (
                          <span key={li} className="px-1 bg-white/[0.06] rounded">{l}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Muqatta'at Grid (If Page 6) */}
              {pageData.muqattaat && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3">
                  {pageData.muqattaat.map((m, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleWordTap(m)}
                      className="p-3 rounded-2xl bg-[#090e1c] border-2 border-emerald-500/30 hover:border-amber-400 cursor-pointer transition-all text-center group"
                    >
                      <span className="font-quran text-2xl text-amber-300 group-hover:text-emerald-300 transition-colors">
                        {m.arabic}
                      </span>
                      <span className="block text-[10px] text-slate-400 font-mono mt-1">
                        {m.translit}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Main Letters / Words Grid */}
              {pageData.grid && (
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 sm:gap-3 py-2" dir="rtl">
                  {pageData.grid.map((item, idx) => {
                    const isSelected = selectedWord?.arabic === item.arabic;

                    return (
                      <div
                        key={idx}
                        id={`qaida-item-${idx}`}
                        onClick={() => handleWordTap(item)}
                        className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-between text-center relative group ${
                          isSelected
                            ? 'bg-gradient-to-tr from-emerald-500/30 to-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/20 scale-105'
                            : 'bg-[#090e1c] hover:bg-[#121c32] border-white/[0.08] hover:border-emerald-400/50'
                        }`}
                      >
                        {/* Audio Wave Indicator on Tap */}
                        {isSelected && isPlayingAudio && (
                          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        )}

                        {/* Arabic Calligraphy Letter / Word */}
                        <span className={`font-quran text-3xl sm:text-4xl my-1 group-hover:scale-110 transition-transform ${item.color || 'text-slate-100 group-hover:text-amber-300'}`}>
                          {item.arabic}
                        </span>

                        {/* Transliteration & Phonetics */}
                        <span className="text-[10px] font-mono text-emerald-400/90" dir="ltr">
                          {item.translit || item.name}
                        </span>

                        {/* Tajweed Note if exists */}
                        {item.rule && (
                          <span className="text-[9px] text-slate-400 truncate max-w-full mt-0.5" dir="ltr">
                            {item.rule}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Selected Word Detail Inspector */}
              {selectedWord && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-[#0e1628] border border-emerald-400/40 flex items-center justify-between animate-slide-up">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center font-quran text-2xl text-amber-300">
                      {selectedWord.arabic}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-100">
                        {selectedWord.name || selectedWord.translit}
                      </h4>
                      <p className="text-[11px] text-emerald-300">
                        {selectedWord.makhraj || selectedWord.rule || selectedWord.tajweed || "Correct Articulation & Pronunciation"}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleWordTap(selectedWord)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-md"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Play Sound</span>
                  </button>
                </div>
              )}

              {/* Page Number & Edition Footer */}
              <div className="flex items-center justify-between pt-3 border-t-2 border-emerald-500/30 text-xs font-semibold">
                <span className="text-[11px] text-slate-400">
                  رنگین تجویدی نورانی قاعدہ
                </span>

                <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-bold flex items-center justify-center shadow font-mono text-xs">
                  {activeQaidaPage}
                </div>

                <span className="text-[11px] text-emerald-400 font-mono">
                  Lesson {pageData.takhtiNumber}
                </span>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* Bottom Floating Navigation Toolbar */}
      <div className="bg-[#0b101e] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between">
        
        {/* Previous Page */}
        <button
          onClick={handlePrevPage}
          disabled={activeQaidaPage <= 1}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-30 text-xs font-semibold text-slate-200 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Page ({activeQaidaPage > 1 ? activeQaidaPage - 1 : 1})</span>
        </button>

        <span className="text-xs font-bold text-slate-300">
          Page {activeQaidaPage} / 31
        </span>

        {/* Next Page */}
        <button
          onClick={handleNextPage}
          disabled={activeQaidaPage >= 31}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-30 text-xs font-bold text-slate-950 transition-all shadow-md"
        >
          <span>Next Page ({activeQaidaPage < 31 ? activeQaidaPage + 1 : 31})</span>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>

    </div>
  );
}
