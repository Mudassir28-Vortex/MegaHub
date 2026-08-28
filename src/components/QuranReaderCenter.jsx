import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { Quran15LineReader } from './Quran15LineReader';
import { NooraniQaidaViewer } from './NooraniQaidaViewer';
import { 
  ChevronLeft, 
  ChevronRight, 
  Bookmark, 
  Settings2, 
  Sparkles, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Shuffle, 
  Volume2, 
  ListMusic, 
  Sliders, 
  BookOpen, 
  Brain, 
  GraduationCap, 
  BookMarked, 
  Smile, 
  ArrowRight,
  CheckCircle2,
  Share2,
  Layers
} from 'lucide-react';

export function QuranReaderCenter() {
  const {
    surahData,
    currentSurah,
    setCurrentSurah,
    surahCatalog,
    surahLoading,
    loadSurah,
    currentAyah,
    setCurrentAyah,
    selectedQari,
    tajweedEnabled,
    setTajweedEnabled,
    bookmarkList,
    toggleBookmark,
    isPlaying,
    togglePlayAudio,
    playSurahWithQari,
    playNextSurah,
    playPrevSurah,
    audioProgress,
    setAudioProgress,
    audioDuration,
    currentTimeFormatted,
    durationFormatted,
    volume,
    setVolume,
    repeatMode,
    setRepeatMode,
    playbackSpeed,
    setPlaybackSpeed,
    playSpecificAyah,
    setSelectedTajweedRule,
    setSelectedSegment,
    setIsSurahListDrawerOpen,
    setIsTajweedModalOpen,
    setIsHifzModalOpen,
    setIsRecitationCheckModalOpen,
    setIsWordByWordModalOpen,
    setIsQuranStoriesModalOpen,
    setIsKidsZoneModalOpen,
    readerMode,
    setReaderMode,
    active15LinePage,
    setActive15LinePage,
    activeQaidaPage,
    setActiveQaidaPage,
    showToast
  } = useNoor();

  const [fontSize, setFontSize] = useState(32); // in px
  const [showTransliteration, setShowTransliteration] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [activeFilterRule, setActiveFilterRule] = useState(null);

  const isCurrentBookmarked = bookmarkList.some(
    b => b.surah === surahData.number && b.ayah === currentAyah
  );

  const handleSegmentClick = (segment) => {
    if (segment.rule) {
      setSelectedTajweedRule(segment.rule);
      setSelectedSegment(segment);
    }
  };

  const handleNextAyah = () => {
    if (currentAyah < surahData.totalVerses) {
      playSpecificAyah(currentAyah + 1);
    } else {
      playSpecificAyah(1);
    }
  };

  const handlePrevAyah = () => {
    if (currentAyah > 1) {
      playSpecificAyah(currentAyah - 1);
    }
  };

  // Tajweed Legend Items
  const tajweedLegend = [
    { id: 'ghunnah', label: 'Ghunnah', color: '#22c55e', bg: 'bg-emerald-500' },
    { id: 'madd', label: 'Madd', color: '#38bdf8', bg: 'bg-sky-400' },
    { id: 'ikhfa', label: 'Ikhfa', color: '#fb923c', bg: 'bg-orange-400' },
    { id: 'idgham', label: 'Idgham', color: '#c084fc', bg: 'bg-purple-400' },
    { id: 'qalqalah', label: 'Qalqalah', color: '#f43f5e', bg: 'bg-rose-500' },
    { id: 'iqlab', label: 'Iqlab', color: '#2dd4bf', bg: 'bg-teal-400' },
    { id: 'izhar', label: 'Izhar', color: '#facc15', bg: 'bg-yellow-400' },
  ];

  // Journey Cards
  const journeyCards = [
    {
      id: 'reader',
      title: 'Quran Reader',
      desc: 'Read with Tajweed',
      image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=300&auto=format&fit=crop&q=80',
      action: () => showToast("You are in Quran Reader", "info")
    },
    {
      id: 'tajweed',
      title: 'Tajweed Learning',
      desc: 'Master Tajweed Rules',
      image: 'https://images.unsplash.com/photo-1584281722572-8822987a0279?w=300&auto=format&fit=crop&q=80',
      action: () => setIsTajweedModalOpen(true)
    },
    {
      id: 'hifz',
      title: 'Hifz & Revision',
      desc: 'Memorize Quran',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&auto=format&fit=crop&q=80',
      action: () => setIsHifzModalOpen(true)
    },
    {
      id: 'lessons',
      title: 'Islamic Lessons',
      desc: 'Learn Deen Everyday',
      image: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=300&auto=format&fit=crop&q=80',
      action: () => setIsWordByWordModalOpen(true)
    },
    {
      id: 'stories',
      title: 'Quran Stories',
      desc: 'Inspiring Stories',
      image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=300&auto=format&fit=crop&q=80',
      action: () => setIsQuranStoriesModalOpen(true)
    },
    {
      id: 'kids',
      title: 'Kids Zone',
      desc: 'Fun Learning',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=300&auto=format&fit=crop&q=80',
      action: () => setIsKidsZoneModalOpen(true)
    }
  ];

  return (
    <main className="flex-1 flex flex-col gap-3.5 min-w-0">
      
      {/* MODE SWITCHER TABS (15-Line Madrasah Quran, Noorani Qaida, Surah Reader) */}
      <div className="bg-[#0b101e]/90 p-1.5 rounded-2xl border border-white/[0.08] flex items-center justify-between gap-2 shadow-md backdrop-blur-xl">
        <div className="flex items-center gap-1.5 flex-1 overflow-x-auto no-scrollbar">
          
          {/* 15-Line Quran Tab */}
          <button
            id="mode-tab-15line"
            onClick={() => {
              setReaderMode('15line');
              showToast("Switched to 15-Line Madrasah Quran View (Page 16)", "info");
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              readerMode === '15line'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/30'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>15-Line Quran</span>
            <span className={`px-1.5 py-0.5 text-[9px] font-extrabold uppercase rounded ${
              readerMode === '15line' ? 'bg-slate-950 text-amber-300' : 'bg-amber-500/20 text-amber-300'
            }`}>
              Madrasah
            </span>
          </button>

          {/* Noorani Qaida Tab */}
          <button
            id="mode-tab-qaida"
            onClick={() => {
              setReaderMode('qaida');
              showToast("Switched to Color Tajweed Noorani Qaida (31 Pages)", "info");
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              readerMode === 'qaida'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/30'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Noorani Qaida</span>
            <span className={`px-1.5 py-0.5 text-[9px] font-extrabold uppercase rounded ${
              readerMode === 'qaida' ? 'bg-slate-950 text-emerald-300' : 'bg-emerald-500/20 text-emerald-300'
            }`}>
              31 Lessons
            </span>
          </button>

          {/* Digital Tajweed Mushaf Tab */}
          <button
            id="mode-tab-mushaf"
            onClick={() => {
              setReaderMode('mushaf');
              showToast("Switched to Digital Tajweed Surah Reader", "info");
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              readerMode === 'mushaf'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-slate-950 shadow-lg shadow-sky-500/30'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Digital Surah</span>
          </button>

        </div>

        {/* Quick Help / Action */}
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 pr-2 font-mono">
          <span>{readerMode === '15line' ? `Page ${active15LinePage} / 611` : readerMode === 'qaida' ? `Page ${activeQaidaPage} / 31` : `Surah ${surahData.number}`}</span>
        </div>
      </div>

      {/* CONDITIONAL RENDER BY ACTIVE MODE */}
      {readerMode === '15line' && (
        <Quran15LineReader />
      )}

      {readerMode === 'qaida' && (
        <NooraniQaidaViewer />
      )}

      {readerMode === 'mushaf' && (
        <div className="relative rounded-3xl noor-glass-panel border border-white/[0.08] p-4 lg:p-6 shadow-2xl flex flex-col justify-between overflow-hidden min-h-[480px]">
        
        {/* Subtle Islamic Calligraphy Background Silhouette */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.03] pointer-events-none select-none font-quran text-[120px] text-emerald-400 flex items-center justify-center">
          نُور
        </div>

        {/* TOP HEADER CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-white/[0.06] relative z-10">
          
          {/* Left: Prev/Back Surah Arrow & Surah Selector */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                const prev = currentSurah <= 1 ? 114 : currentSurah - 1;
                if (loadSurah) loadSurah(prev, isPlaying);
                else setCurrentSurah(prev);
              }}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Previous Surah"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsSurahListDrawerOpen(true)}
              className="group flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-2xl bg-[#0e1628] hover:bg-[#131f38] border border-emerald-500/30 hover:border-emerald-400/60 transition-all text-left cursor-pointer shadow-sm"
              title="Click to choose from all 114 Surahs"
            >
              <div className="w-7 h-7 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center font-mono text-xs font-bold text-emerald-300">
                {surahData.number}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="text-xs sm:text-sm font-bold text-slate-100 font-syne group-hover:text-emerald-300 transition-colors">
                    Surah {surahData.name}
                  </h2>
                  <span className="font-quran text-base sm:text-lg text-amber-300">
                    {surahData.arabicName}
                  </span>
                </div>
                <span className="text-[10px] font-medium text-slate-400 block">
                  Juz {surahData.juz} • {surahData.revelation} • {surahData.totalVerses} Ayahs
                </span>
              </div>
              <BookOpen className="w-4 h-4 text-emerald-400 ml-1 hidden sm:block opacity-60 group-hover:opacity-100 transition-opacity" />
            </button>

            <button
              onClick={() => {
                const next = currentSurah >= 114 ? 1 : currentSurah + 1;
                if (loadSurah) loadSurah(next, isPlaying);
                else setCurrentSurah(next);
              }}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Next Surah"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Controls: Tajweed Badge, Bookmark, Settings, Page Selector */}
          <div className="flex items-center gap-2">
            
            {/* Tajweed Toggle Badge */}
            <button
              id="tajweed-toggle-btn"
              onClick={() => {
                setTajweedEnabled(!tajweedEnabled);
                showToast(tajweedEnabled ? "Tajweed rules hidden" : "Tajweed colors enabled", "info");
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                tajweedEnabled
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-sm shadow-emerald-500/30'
                  : 'bg-white/[0.04] text-slate-400 border border-white/[0.08] hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{tajweedEnabled ? "Tajweed On" : "Tajweed Off"}</span>
            </button>

            {/* Bookmark */}
            <button
              id="bookmark-btn"
              onClick={() => toggleBookmark(surahData.number, currentAyah)}
              className={`p-2 rounded-xl border transition-colors ${
                isCurrentBookmarked
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm shadow-amber-500/20'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-amber-300 border-white/[0.08]'
              }`}
              title="Bookmark this Ayah"
            >
              <Bookmark className={`w-4 h-4 ${isCurrentBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Settings */}
            <div className="relative">
              <button
                id="reading-settings-btn"
                onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/[0.08] transition-colors"
                title="Reading Settings"
              >
                <Settings2 className="w-4 h-4" />
              </button>

              {showSettingsDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-[#0d1527] border border-white/[0.1] rounded-2xl shadow-2xl p-3 z-50 animate-slide-up space-y-3">
                  <div className="text-xs font-bold text-slate-200 border-b border-white/[0.06] pb-1.5">
                    Reading Display
                  </div>
                  {/* Font Size slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Arabic Size</span>
                      <span className="text-amber-300 font-semibold">{fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min="24"
                      max="48"
                      value={fontSize}
                      onChange={(e) => setFontSize(Number(e.target.value))}
                      className="w-full accent-emerald-500 h-1 bg-slate-700 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Transliteration toggle */}
                  <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer">
                    <span>Transliteration</span>
                    <input
                      type="checkbox"
                      checked={showTransliteration}
                      onChange={(e) => setShowTransliteration(e.target.checked)}
                      className="accent-emerald-500 rounded"
                    />
                  </label>

                  {/* Translation toggle */}
                  <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer">
                    <span>English Translation</span>
                    <input
                      type="checkbox"
                      checked={showTranslation}
                      onChange={(e) => setShowTranslation(e.target.checked)}
                      className="accent-emerald-500 rounded"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Page Navigator */}
            <div className="flex items-center bg-[#0d1424] border border-white/[0.08] rounded-xl px-2 py-1 text-xs text-slate-300 font-medium">
              <button 
                onClick={handlePrevAyah} 
                disabled={currentAyah <= 1}
                className="p-1 hover:text-emerald-400 disabled:opacity-30"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-[11px] text-amber-200">
                {currentAyah} / {surahData.totalVerses}
              </span>
              <button 
                onClick={handleNextAyah} 
                disabled={currentAyah >= surahData.totalVerses}
                className="p-1 hover:text-emerald-400 disabled:opacity-30"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

        {/* 2. AUTHENTIC TAJWEED QURAN ARABIC TEXT DISPLAY */}
        <div className="my-auto py-6 px-2 lg:px-8 text-center relative z-10 flex flex-col items-center justify-center">
          
          {/* Bismillah Header */}
          <div className="mb-6">
            <h1 
              className="font-quran leading-loose text-amber-300 drop-shadow-md select-none tracking-wide"
              style={{ fontSize: `${Math.min(fontSize + 6, 44)}px` }}
              dir="rtl"
            >
              {surahData.bismillah}
            </h1>
            <div className="w-32 h-0.5 mx-auto bg-gradient-to-r from-transparent via-amber-400/40 to-transparent mt-2" />
          </div>

          {/* Verses Container */}
          <div 
            className="w-full max-w-3xl leading-[2.6] text-right select-none space-y-4"
            dir="rtl"
          >
            {surahData.verses.map((verse) => {
              const isRecitingThisAyah = isPlaying && currentAyah === verse.number;
              const isSelected = currentAyah === verse.number;

              return (
                <div
                  key={verse.number}
                  id={`ayah-${verse.number}`}
                  onClick={() => playSpecificAyah(verse.number)}
                  className={`relative p-3.5 rounded-2xl cursor-pointer transition-all duration-300 ${
                    isRecitingThisAyah
                      ? 'bg-gradient-to-l from-emerald-900/40 via-amber-950/20 to-transparent border border-emerald-400/40 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/30'
                      : isSelected
                      ? 'bg-white/[0.04] border border-amber-400/20'
                      : 'hover:bg-white/[0.02] border border-transparent'
                  }`}
                >
                  {/* Arabic Text with Tajweed Coloring */}
                  <div 
                    className="font-quran text-slate-100 font-semibold tracking-wide inline"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {tajweedEnabled ? (
                      verse.segments.map((seg, idx) => {
                        const ruleObj = seg.rule;
                        const colorClass = ruleObj ? `tw-${ruleObj}` : '';

                        return (
                          <span
                            key={idx}
                            onClick={(e) => {
                              if (seg.rule) {
                                e.stopPropagation();
                                handleSegmentClick(seg);
                              }
                            }}
                            className={`${colorClass} ${
                              seg.rule ? 'cursor-pointer hover:underline hover:opacity-90 font-bold' : ''
                            } transition-opacity duration-150`}
                            title={seg.rule ? `Tajweed: ${seg.rule.toUpperCase()} — Click to inspect` : undefined}
                          >
                            {seg.text}
                          </span>
                        );
                      })
                    ) : (
                      <span>{verse.arabicText}</span>
                    )}
                  </div>

                  {/* Ayah End Medallion ۝ */}
                  <span className="ayah-number-badge font-quran text-sm">
                    {verse.number}
                  </span>

                  {/* Transliteration & Translation if toggled */}
                  {(showTransliteration || showTranslation) && (
                    <div className="mt-2 text-left pt-2 border-t border-white/[0.06]" dir="ltr">
                      {showTransliteration && (
                        <p className="text-xs font-mono text-emerald-300/90">{verse.transliteration}</p>
                      )}
                      {showTranslation && (
                        <p className="text-xs text-slate-300 mt-0.5">{verse.englishTranslation}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* 3. TAJWEED COLOR LEGEND */}
        <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-3 lg:gap-5 text-xs select-none relative z-10">
          {tajweedLegend.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedTajweedRule(item.id)}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer group"
            >
              <span 
                className="w-2.5 h-2.5 rounded-full shadow-sm group-hover:scale-125 transition-transform"
                style={{ backgroundColor: item.color }} 
              />
              <span className="text-slate-300 font-medium group-hover:text-white">
                {item.label}
              </span>
            </button>
          ))}
        </div>

      </div>
      )}

      {/* 4. QARI AUDIO PLAYER BAR */}
      <div className="rounded-2xl noor-glass-panel border border-white/[0.08] p-3 lg:p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-3.5">
        
        {/* Reciter Info */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-400 shadow-md flex-shrink-0">
            <img 
              src={selectedQari.avatar} 
              alt={selectedQari.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-slate-100 truncate">
              {selectedQari.shortName}
            </span>
            <span className="text-[11px] text-slate-400 truncate">
              Surah {surahData.name} ({surahData.number}:1-{surahData.totalVerses})
            </span>
          </div>
        </div>

        {/* Controls & Progress Bar */}
        <div className="flex-1 w-full max-w-xl flex flex-col items-center gap-1.5">
          
          {/* Main Control Buttons */}
          <div className="flex items-center gap-4">
            {/* Shuffle */}
            <button 
              onClick={() => showToast("Shuffle mode toggled", "info")}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1"
              title="Shuffle"
            >
              <Shuffle className="w-3.5 h-3.5" />
            </button>

            {/* Prev Ayah */}
            <button 
              onClick={handlePrevAyah}
              className="text-slate-300 hover:text-emerald-400 transition-colors p-1"
              title="Previous Ayah"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>

            {/* Glowing Play/Pause */}
            <button 
              id="main-play-pause-btn"
              onClick={togglePlayAudio}
              className="w-10 h-10 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/40 hover:scale-105 transition-all"
              title={isPlaying ? "Pause Recitation" : "Play Recitation"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            {/* Next Ayah */}
            <button 
              onClick={handleNextAyah}
              className="text-slate-300 hover:text-emerald-400 transition-colors p-1"
              title="Next Ayah"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>

            {/* Repeat */}
            <button 
              onClick={() => {
                const nextMode = repeatMode === 'surah' ? 'ayah' : repeatMode === 'ayah' ? 'off' : 'surah';
                setRepeatMode(nextMode);
                showToast(`Repeat mode: ${nextMode.toUpperCase()}`, "info");
              }}
              className={`p-1 transition-colors ${repeatMode !== 'off' ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
              title={`Repeat: ${repeatMode}`}
            >
              <Repeat className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Seek Progress Bar */}
          <div className="w-full flex items-center gap-2.5 text-[10px] font-mono text-slate-400">
            <span>{currentTimeFormatted}</span>
            <div 
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickPos = (e.clientX - rect.left) / rect.width;
                setAudioProgress(clickPos * audioDuration);
              }}
              className="relative flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden cursor-pointer group"
            >
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full group-hover:bg-emerald-400 transition-all shadow-sm"
                style={{ width: `${(audioProgress / audioDuration) * 100}%` }}
              />
            </div>
            <span>{durationFormatted}</span>
          </div>

        </div>

        {/* Volume & Audio Settings */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Volume2 className="w-4 h-4 text-slate-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-16 h-1 accent-emerald-500 bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <button
            onClick={() => setIsWordByWordModalOpen(true)}
            className="p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-400 hover:text-slate-200 transition-colors"
            title="Word by Word Tafsir"
          >
            <ListMusic className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* 5. CONTINUE YOUR JOURNEY HORIZONTAL CAROUSEL */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold text-slate-200 tracking-wide">Continue Your Journey</h3>
          <span className="text-[10px] text-slate-400 font-medium">Explore All Academies & Tools</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5">
          {journeyCards.map((card) => (
            <div
              key={card.id}
              onClick={card.action}
              className="group relative overflow-hidden rounded-2xl noor-glass-card p-2.5 border border-white/[0.08] hover:border-emerald-500/30 cursor-pointer transition-all duration-300 flex flex-col justify-between h-28"
            >
              {/* Card Thumbnail Art */}
              <div className="absolute inset-0 z-0">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090e1c] via-[#090e1c]/80 to-transparent" />
              </div>

              {/* Title & Desc */}
              <div className="relative z-10">
                <h4 className="text-xs font-bold text-slate-100 group-hover:text-emerald-300 transition-colors truncate">
                  {card.title}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                  {card.desc}
                </p>
              </div>

              {/* Bottom Arrow Indicator */}
              <div className="relative z-10 flex items-center justify-end">
                <div className="w-5 h-5 rounded-full bg-white/[0.06] group-hover:bg-emerald-500 group-hover:text-slate-950 flex items-center justify-center transition-all">
                  <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-slate-950" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}
