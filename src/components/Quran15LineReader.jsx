import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { get15LinePageData } from '../data/quran15LineData';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Headphones, 
  Play, 
  Pause, 
  Eye, 
  EyeOff, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  Layers, 
  Maximize2, 
  RotateCcw,
  Volume2,
  Share2,
  ZoomIn,
  ZoomOut,
  List
} from 'lucide-react';

export function Quran15LineReader() {
  const { 
    active15LinePage, 
    setActive15LinePage, 
    selectedQari, 
    isPlaying, 
    togglePlayAudio, 
    showToast,
    bookmarkList,
    toggleBookmark,
    readerTheme,
    setReaderTheme
  } = useNoor();

  const [activeLine, setActiveLine] = useState(null);
  const [hifzHideMode, setHifzHideMode] = useState(false);
  const [hiddenLines, setHiddenLines] = useState({});
  const [pageScale, setPageScale] = useState(100); // 90 to 125%
  const [pageInput, setPageInput] = useState(String(active15LinePage));
  const [showPageList, setShowPageList] = useState(false);

  const pageData = get15LinePageData(active15LinePage);

  const handleNextPage = () => {
    if (active15LinePage < 611) {
      const next = active15LinePage + 1;
      setActive15LinePage(next);
      setPageInput(String(next));
      setActiveLine(null);
      setHiddenLines({});
    }
  };

  const handlePrevPage = () => {
    if (active15LinePage > 1) {
      const prev = active15LinePage - 1;
      setActive15LinePage(prev);
      setPageInput(String(prev));
      setActiveLine(null);
      setHiddenLines({});
    }
  };

  const handleJumpPage = (e) => {
    e.preventDefault();
    const val = parseInt(pageInput, 10);
    if (!isNaN(val) && val >= 1 && val <= 611) {
      setActive15LinePage(val);
      setActiveLine(null);
      setHiddenLines({});
      showToast(`Jumped to 15-Line Quran Page ${val}`, "success");
    } else {
      showToast("Please enter a valid page number (1 - 611)", "error");
    }
  };

  const toggleLineVisibility = (lineNum) => {
    setHiddenLines(prev => ({
      ...prev,
      [lineNum]: !prev[lineNum]
    }));
  };

  const handlePlayLine = (line) => {
    setActiveLine(line.lineNumber);
    showToast(`Reciting Page ${active15LinePage} • Line ${line.lineNumber}`, "info");
    togglePlayAudio();
  };

  const isBookmarked = bookmarkList.some(b => b.page15 === active15LinePage);

  return (
    <div className="flex-1 flex flex-col space-y-4 animate-fade-in select-none">
      
      {/* Top Controls Bar */}
      <div className="bg-[#0b101e] border border-amber-500/20 rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg shadow-black/40">
        
        {/* Left: 15-Line Header Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 p-1 flex items-center justify-center shadow-md">
            <BookOpen className="w-5 h-5 text-slate-950 font-bold" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-100 font-syne">
                15-Line Madrasah Quran
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 rounded border border-amber-400/30">
                Page {active15LinePage} of 611
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <span>{pageData.juzArabic} ({pageData.juzName})</span>
              <span>•</span>
              <span className="text-amber-300 font-quran">{pageData.surahArabic}</span>
              <span>•</span>
              <span>Manzil {pageData.manzil}</span>
            </p>
          </div>
        </div>

        {/* Center / Right: Page Controls & Jump */}
        <div className="flex items-center gap-2">
          
          {/* Quick Page Jump Input */}
          <form onSubmit={handleJumpPage} className="flex items-center gap-1 bg-[#070b16] p-1 rounded-xl border border-white/[0.08]">
            <span className="text-[11px] text-slate-400 pl-2">Page:</span>
            <input
              type="number"
              min="1"
              max="611"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              className="w-14 bg-transparent text-xs font-mono font-bold text-amber-300 text-center outline-none"
            />
            <button
              type="submit"
              className="px-2 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-colors"
            >
              Go
            </button>
          </form>

          {/* Quick 16 Button for instant access */}
          <button
            onClick={() => {
              setActive15LinePage(16);
              setPageInput('16');
              showToast("Loaded 15-Line Quran Page 16 (Surah Al-Baqarah)", "success");
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              active15LinePage === 16 
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md' 
                : 'bg-white/[0.04] text-amber-300 hover:bg-white/[0.08] border-amber-500/30'
            }`}
          >
            Page 16 (Al-Baqarah)
          </button>

          {/* Hifz Hide/Test Mode */}
          <button
            onClick={() => {
              setHifzHideMode(!hifzHideMode);
              showToast(hifzHideMode ? "Hifz Memory Mode Disabled" : "Hifz Memory Mode Enabled: Tap lines to reveal!", "info");
            }}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
              hifzHideMode 
                ? 'bg-purple-600/30 text-purple-300 border-purple-400 shadow-sm' 
                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border-white/[0.08]'
            }`}
            title="Toggle Hifz Memorization Blur Mode"
          >
            {hifzHideMode ? <EyeOff className="w-4 h-4 text-purple-400" /> : <Eye className="w-4 h-4" />}
            <span className="hidden sm:inline">{hifzHideMode ? "Testing Active" : "Hifz Test"}</span>
          </button>

          {/* Zoom In / Zoom Out */}
          <div className="hidden md:flex items-center gap-1 bg-[#070b16] p-1 rounded-xl border border-white/[0.08]">
            <button
              onClick={() => setPageScale(prev => Math.max(90, prev - 5))}
              className="p-1 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono text-slate-300 px-1">{pageScale}%</span>
            <button
              onClick={() => setPageScale(prev => Math.min(130, prev + 5))}
              className="p-1 rounded-lg hover:bg-white/[0.08] text-slate-400 hover:text-white"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={() => {
              toggleBookmark({ page15: active15LinePage, name: `15-Line Page ${active15LinePage}` });
              showToast(`Bookmark toggled for 15-Line Page ${active15LinePage}`, "info");
            }}
            className={`p-2 rounded-xl border transition-colors ${
              isBookmarked ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-white/[0.04] text-slate-400 hover:text-white border-white/[0.08]'
            }`}
            title="Bookmark Page"
          >
            <Bookmark className="w-4 h-4" />
          </button>

        </div>

      </div>

      {/* Main 15-Line Calligraphic Page Frame */}
      <div className="relative w-full flex flex-col items-center justify-center p-2 sm:p-4 bg-gradient-to-b from-[#090e1c] to-[#060a14] rounded-3xl border-2 border-amber-500/30 shadow-2xl shadow-black/80 overflow-hidden">
        
        {/* Authentic Islamic Floral Border Frame Styling */}
        <div 
          className="w-full max-w-3xl bg-[#0d1427]/90 rounded-2xl border-4 border-amber-600/40 p-4 sm:p-6 shadow-2xl relative transition-all"
          style={{ transform: `scale(${pageScale / 100})`, transformOrigin: 'top center' }}
        >
          
          {/* Inner Ornate Gold Border Line */}
          <div className="absolute inset-1.5 sm:inset-2.5 border border-amber-400/30 rounded-xl pointer-events-none" />
          <div className="absolute inset-3 sm:inset-4 border border-amber-500/15 rounded-lg pointer-events-none" />

          {/* Page Top Header Bar (Madrasah / Hifz Standard) */}
          <div className="relative z-10 flex items-center justify-between pb-3 mb-3 border-b-2 border-amber-500/40 text-xs sm:text-sm font-semibold">
            {/* Surah Name Box */}
            <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-300 font-quran text-base sm:text-lg">
              {pageData.headerRight}
            </div>

            {/* Manzil & Ruku Indicator */}
            <div className="px-2.5 py-0.5 bg-slate-900/80 border border-white/[0.08] rounded-md font-mono text-[11px] text-slate-300">
              منزل {pageData.manzil} • رکوع {pageData.ruku}
            </div>

            {/* Juz (Parah) Name Box */}
            <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-lg text-emerald-300 font-quran text-base sm:text-lg">
              {pageData.headerLeft}
            </div>
          </div>

          {/* 15 Distinct Lines Container */}
          <div className="relative z-10 flex flex-col divide-y divide-amber-500/10 py-1" dir="rtl">
            {pageData.lines.map((line, idx) => {
              const isLineActive = activeLine === line.lineNumber;
              const isLineHidden = hifzHideMode && !hiddenLines[line.lineNumber];

              return (
                <div
                  key={line.lineNumber}
                  id={`quran-15-line-${line.lineNumber}`}
                  onClick={() => {
                    if (hifzHideMode) {
                      toggleLineVisibility(line.lineNumber);
                    } else {
                      handlePlayLine(line);
                    }
                  }}
                  className={`group relative py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isLineActive 
                      ? 'bg-amber-500/20 shadow-md ring-1 ring-amber-400' 
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  
                  {/* Left Side (LTR): Line Number Badge & Audio Trigger */}
                  <div className="flex items-center gap-2" dir="ltr">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold ${
                      isLineActive ? 'bg-amber-500 text-slate-950' : 'bg-white/[0.06] text-slate-400 group-hover:text-amber-300'
                    }`}>
                      {line.lineNumber}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlayLine(line);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md bg-amber-500 text-slate-950 text-xs shadow"
                      title="Play Line Audio"
                    >
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>

                  {/* Main Arabic Calligraphy Text (Line Format) */}
                  <div className="flex-1 text-center">
                    <p className={`font-quran text-2xl sm:text-3xl lg:text-[34px] leading-relaxed transition-all ${
                      line.isSurahTitle 
                        ? 'text-amber-300 font-bold bg-amber-500/10 py-1 rounded-lg border border-amber-500/30'
                        : line.isBismillah
                        ? 'text-emerald-300 font-semibold'
                        : isLineActive
                        ? 'text-amber-200 drop-shadow-[0_2px_10px_rgba(245,158,11,0.5)]'
                        : 'text-slate-100 group-hover:text-amber-200'
                    } ${isLineHidden ? 'blur-md select-none opacity-40' : 'blur-0 opacity-100'}`}>
                      {line.text}
                    </p>

                    {/* Transliteration hint if active */}
                    {isLineActive && line.transliteration && (
                      <p className="text-[11px] font-mono text-emerald-400/90 text-center mt-1" dir="ltr">
                        {line.transliteration}
                      </p>
                    )}
                  </div>

                  {/* Right Side: Tap to reveal indicator when in Hifz mode */}
                  {hifzHideMode && (
                    <div className="text-[10px] text-purple-300 font-mono px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30" dir="ltr">
                      {hiddenLines[line.lineNumber] ? "Revealed" : "Hidden (Tap)"}
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {/* Page Bottom Footer (Page Number & Source Citation) */}
          <div className="relative z-10 flex items-center justify-between pt-3 mt-3 border-t-2 border-amber-500/40 text-xs font-semibold">
            <span className="text-[11px] text-slate-400 font-mono">
              15 Lines / Page • Hafizi Quran
            </span>

            {/* Arabic Page Number Medallion */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 text-slate-950 font-bold flex items-center justify-center shadow-lg font-mono text-sm border-2 border-amber-300">
              {active15LinePage}
            </div>

            <span className="text-[11px] text-emerald-400 font-mono">
              madrasah.co.uk/15-line-quran/{active15LinePage}
            </span>
          </div>

        </div>

      </div>

      {/* Bottom Floating Navigation Toolbar */}
      <div className="bg-[#0b101e] border border-white/[0.08] rounded-2xl p-3 flex items-center justify-between">
        
        {/* Previous Page */}
        <button
          onClick={handlePrevPage}
          disabled={active15LinePage <= 1}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-30 text-xs font-semibold text-slate-200 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Page ({active15LinePage > 1 ? active15LinePage - 1 : 1})</span>
        </button>

        {/* Center Audio Player info */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-400/40">
            <img src={selectedQari.avatar} alt={selectedQari.name} className="w-full h-full object-cover" />
          </div>
          <div className="text-left">
            <span className="text-xs font-bold text-slate-200 block">{selectedQari.name}</span>
            <span className="text-[10px] text-amber-400 font-mono">15-Line Audio Sync CDN</span>
          </div>
          <button
            onClick={togglePlayAudio}
            className="p-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-md transition-all ml-2"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          </button>
        </div>

        {/* Next Page */}
        <button
          onClick={handleNextPage}
          disabled={active15LinePage >= 611}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-xs font-bold text-slate-950 transition-all shadow-md"
        >
          <span>Next Page ({active15LinePage < 611 ? active15LinePage + 1 : 611})</span>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>

    </div>
  );
}
