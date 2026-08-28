import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { 
  Bell, 
  BellOff, 
  MapPin, 
  ChevronRight, 
  Headphones, 
  Play, 
  Pause, 
  Volume2, 
  Sparkles, 
  Bot, 
  CheckCircle2,
  BookOpen,
  GraduationCap,
  Search,
  Layers,
  Radio
} from 'lucide-react';

export function LeftSidebar() {
  const {
    prayerSchedule,
    selectedCity,
    prayerReminderEnabled,
    setPrayerReminderEnabled,
    setIsPrayerTimesModalOpen,
    qariList,
    selectedQari,
    selectQari,
    isPlaying,
    togglePlayAudio,
    isAiVoiceSpeaking,
    triggerAiGuideTour,
    setIsQariLibraryModalOpen,
    readerMode,
    setReaderMode,
    active15LinePage,
    setActive15LinePage,
    setActiveTab,
    setActiveReciterProfileId,
    surahCatalog,
    currentSurah,
    setCurrentSurah,
    currentPlayingSurah,
    loadSurah,
    playSurahWithQari,
    setIsSurahListDrawerOpen,
    showToast
  } = useNoor();

  const [sidebarTab, setSidebarTab] = useState('surahs'); // 'surahs' | 'qaris'
  const [surahSearch, setSurahSearch] = useState('');

  const filteredSurahs = (surahCatalog || []).filter(s => {
    if (!surahSearch) return true;
    const q = surahSearch.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      (s.englishName && s.englishName.toLowerCase().includes(q)) ||
      (s.arabic && s.arabic.includes(q)) ||
      String(s.number).includes(q)
    );
  });

  return (
    <aside className="w-full xl:w-[280px] 2xl:w-[310px] flex-shrink-0 flex flex-col gap-3.5 select-none">
      
      {/* 0. QUICK ACADEMY SWITCHER (15-LINE QURAN & NOORANI QAIDA) */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => {
            setActiveTab('quran');
            setReaderMode('15line');
            setActive15LinePage(16);
            showToast("Opened 15-Line Quran Page 16 (Surah Al-Baqarah)", "success");
          }}
          className={`p-2.5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
            readerMode === '15line'
              ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-400 shadow-md shadow-amber-500/20'
              : 'bg-[#0b101e] hover:bg-[#121c32] border-white/[0.08] hover:border-amber-400/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
              15-Line
            </span>
          </div>
          <span className="text-xs font-bold text-slate-100 block">Madrasah</span>
          <span className="text-[10px] text-amber-300 font-mono">Page 16</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('quran');
            setReaderMode('qaida');
            showToast("Opened Color-Coded Noorani Qaida (31 Lessons)", "success");
          }}
          className={`p-2.5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
            readerMode === 'qaida'
              ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border-emerald-400 shadow-md shadow-emerald-500/20'
              : 'bg-[#0b101e] hover:bg-[#121c32] border-white/[0.08] hover:border-emerald-400/40'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">
              31 Pgs
            </span>
          </div>
          <span className="text-xs font-bold text-slate-100 block">Noorani Qaida</span>
          <span className="text-[10px] text-emerald-300 font-mono">All Takhtis</span>
        </button>
      </div>

      {/* 1. NEXT PRAYER CARD */}
      <div className="relative overflow-hidden rounded-2xl noor-glass-card p-3.5 border border-emerald-500/20 shadow-xl group">
        {/* Subtle Mosque Background Silhouette Gradient */}
        <div className="absolute -right-4 -bottom-4 w-32 h-32 opacity-15 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-emerald-400">
            <path d="M50 10 C50 10 35 25 35 45 L65 45 C65 25 50 10 50 10 Z" fill="currentColor" />
            <rect x="25" y="45" width="50" height="50" rx="4" fill="currentColor" />
            <path d="M15 35 L25 45 L15 55 Z" fill="currentColor" />
            <circle cx="50" cy="5" r="3" fill="#fbbf24" />
          </svg>
        </div>

        {/* Header: Title & Bell Toggle */}
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-300">Next Prayer</span>
          </div>
          <button
            onClick={() => {
              setPrayerReminderEnabled(!prayerReminderEnabled);
              showToast(prayerReminderEnabled ? "Adhan reminders disabled" : "Adhan reminders enabled", "info");
            }}
            title={prayerReminderEnabled ? "Disable Reminder" : "Enable Reminder"}
            className="text-amber-400 hover:text-amber-300 p-1 rounded-lg hover:bg-white/[0.05] transition-colors"
          >
            {prayerReminderEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5 text-slate-500" />}
          </button>
        </div>

        {/* Prayer Time & Remaining Countdown */}
        <div className="flex items-center justify-between mt-2.5">
          {/* Mosque Visual Badge */}
          <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-950 to-emerald-800/80 border border-emerald-400/30 p-1 flex items-center justify-center shadow-inner">
            <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl animate-pulse" />
            <span className="text-2xl">🕌</span>
          </div>

          <div className="flex flex-col items-end">
            <span className="font-syne font-bold text-xl text-emerald-400 leading-none">
              {prayerSchedule.nextPrayer}
            </span>
            <span className="text-[11px] font-mono font-medium text-slate-400 mt-1">
              {prayerSchedule.remainingFormatted} remaining
            </span>
            <span className="text-sm font-semibold text-slate-200 mt-0.5">
              {prayerSchedule.nextPrayerTime}
            </span>
          </div>
        </div>

        {/* Location & Change Button */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/[0.06] text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <MapPin className="w-3 h-3 text-amber-400 flex-shrink-0" />
            <span className="truncate max-w-[130px] font-medium text-[11px] text-slate-300">
              {selectedCity.name}
            </span>
          </div>
          <button
            onClick={() => setIsPrayerTimesModalOpen(true)}
            className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5 transition-colors cursor-pointer"
          >
            <span>Change</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* 2. SURAHS & QARIS DUAL EXPLORER */}
      <div className="flex-1 flex flex-col rounded-2xl noor-glass-card p-3 border border-white/[0.08] shadow-xl overflow-hidden min-h-[340px] 2xl:min-h-[390px]">
        
        {/* Header Tabs (Surahs vs Qaris) */}
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06]">
          <div className="flex items-center gap-1 bg-[#10182c] p-0.5 rounded-xl border border-white/[0.08]">
            <button
              onClick={() => setSidebarTab('surahs')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                sidebarTab === 'surahs'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>Surahs (114)</span>
            </button>
            <button
              onClick={() => setSidebarTab('qaris')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                sidebarTab === 'qaris'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Headphones className="w-3 h-3" />
              <span>Qaris ({qariList.length})</span>
            </button>
          </div>

          <button
            onClick={() => {
              if (sidebarTab === 'surahs') {
                setIsSurahListDrawerOpen(true);
              } else {
                setActiveTab('reciters');
                setActiveReciterProfileId(null);
                showToast("Opened Quran Reciters Catalog", "info");
              }
            }}
            className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            Expand
          </button>
        </div>

        {/* TAB 1: ALL 114 SURAHS LIST */}
        {sidebarTab === 'surahs' && (
          <div className="flex flex-col flex-1 min-h-0">
            {/* Quick Search */}
            <div className="relative mb-2">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 114 Surahs (e.g. Yasin, 36)..."
                value={surahSearch}
                onChange={(e) => setSurahSearch(e.target.value)}
                className="w-full bg-[#11192e] border border-white/[0.08] rounded-xl pl-8 pr-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500/50"
              />
            </div>

            {/* Scrollable 114 Surahs */}
            <div className="flex-1 overflow-y-auto space-y-1 pr-1 max-h-[300px] 2xl:max-h-[360px]">
              {filteredSurahs.map((surah) => {
                const isSelected = currentSurah === surah.number;
                const isPlayingThis = isPlaying && currentPlayingSurah === surah.number;

                return (
                  <div
                    key={surah.number}
                    id={`sidebar-surah-${surah.number}`}
                    onClick={() => {
                      setActiveTab('quran');
                      setReaderMode('mushaf');
                      if (loadSurah) {
                        loadSurah(surah.number, true);
                      } else {
                        setCurrentSurah(surah.number);
                        playSurahWithQari(selectedQari, surah.number);
                      }
                      showToast(`Loaded Surah ${surah.name} (${surah.arabic})`, "success");
                    }}
                    className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? 'bg-gradient-to-r from-emerald-500/20 via-emerald-950/40 to-transparent border border-emerald-400/40 shadow-sm'
                        : 'hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[10px] font-bold flex-shrink-0 ${
                        isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-white/[0.06] text-slate-400'
                      }`}>
                        {surah.number}
                      </div>
                      <div className="min-w-0 flex flex-col">
                        <span className={`text-xs font-semibold truncate ${
                          isSelected ? 'text-emerald-300 font-bold' : 'text-slate-200 group-hover:text-white'
                        }`}>
                          {surah.name}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate">
                          {surah.verses} Ayahs • Juz {surah.juz}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-quran text-sm text-amber-300/90 group-hover:text-amber-200">
                        {surah.arabic}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isPlayingThis) {
                            togglePlayAudio();
                          } else {
                            setActiveTab('quran');
                            setReaderMode('mushaf');
                            if (loadSurah) loadSurah(surah.number, false);
                            playSurahWithQari(selectedQari, surah.number);
                          }
                        }}
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-transform ${
                          isPlayingThis
                            ? 'bg-emerald-500 text-slate-950 shadow-md scale-105'
                            : 'bg-white/[0.06] text-slate-400 group-hover:text-emerald-300 group-hover:bg-white/[0.12]'
                        }`}
                      >
                        {isPlayingThis ? (
                          <Pause className="w-3 h-3 fill-current" />
                        ) : (
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: QARIS LIST */}
        {sidebarTab === 'qaris' && (
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-[320px] 2xl:max-h-[380px]">
            {qariList.map((qari) => {
              const isSelected = selectedQari.id === qari.id;
              return (
                <div
                  key={qari.id}
                  id={`qari-item-${qari.id}`}
                  onClick={() => selectQari(qari, true)}
                  className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-500/20 via-emerald-900/30 to-transparent border border-emerald-400/40 shadow-sm shadow-emerald-500/20'
                      : 'hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  {/* Authentic Neutral Reciter Badge & Name */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`relative w-8 h-8 rounded-xl flex flex-col items-center justify-center flex-shrink-0 border text-xs ${
                      isSelected 
                        ? 'bg-emerald-600/30 border-emerald-400 text-emerald-300 ring-2 ring-emerald-500/30' 
                        : 'bg-white/[0.06] border-white/10 text-slate-300 group-hover:border-emerald-500/30'
                    }`}>
                      <span className="text-xs leading-none">🎙</span>
                      {isSelected && (
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-1 ring-black animate-pulse" />
                      )}
                    </div>
                    <div className="min-w-0 flex flex-col">
                      <span className={`text-xs font-semibold truncate ${
                        isSelected ? 'text-emerald-300' : 'text-slate-200 group-hover:text-white'
                      }`}>
                        {qari.shortName}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate">
                        {qari.country.split(' ')[0]} • {qari.recitationType}
                      </span>
                    </div>
                  </div>

                  {/* Play Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isSelected && isPlaying) {
                        togglePlayAudio();
                      } else {
                        playSurahWithQari(qari, currentPlayingSurah || currentSurah || 1);
                      }
                    }}
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-transform ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/50 scale-105'
                        : 'bg-white/[0.06] text-slate-400 group-hover:text-emerald-300 group-hover:bg-white/[0.12]'
                    }`}
                  >
                    {isSelected && isPlaying ? (
                      <Pause className="w-3 h-3 fill-current" />
                    ) : (
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. AI VOICE GUIDE CARD */}
      <div 
        id="ai-voice-guide-card"
        onClick={triggerAiGuideTour}
        className="relative overflow-hidden rounded-2xl noor-ai-card p-3.5 cursor-pointer border border-cyan-500/30 shadow-xl group hover:border-cyan-400/60 transition-all duration-300"
      >
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl pointer-events-none" />

        <div className="flex items-center gap-3">
          {/* Futuristic AI Avatar */}
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-900 via-blue-900 to-purple-900 border border-cyan-400/40 p-1 flex items-center justify-center shadow-lg shadow-cyan-950/50 flex-shrink-0 animate-float-ai">
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-sm" />
            <Bot className="w-6 h-6 text-cyan-300 relative z-10" />
            {isAiVoiceSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            )}
          </div>

          {/* Text & Status */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="text-xs font-bold text-cyan-200 tracking-wide">AI Voice Guide</h4>
              <Sparkles className="w-3 h-3 text-cyan-400 animate-spin-slow" />
            </div>
            <p className="text-[11px] font-medium text-slate-300 mt-0.5">
              {isAiVoiceSpeaking ? "AI Guide is speaking..." : "Click to start AI Guide"}
            </p>
            <span className="text-[10px] text-cyan-400/80 flex items-center gap-1 mt-0.5">
              <span>{isAiVoiceSpeaking ? "Listening to guidance" : "I'm here to help you"}</span>
              <ChevronRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>

        {/* Waveform Equalizer Bars */}
        <div className="flex items-center justify-center gap-1 mt-2.5 pt-2 border-t border-cyan-500/20">
          <div className={`w-1 rounded-full bg-cyan-400 ${isAiVoiceSpeaking ? 'animate-wave-1' : 'h-1.5 opacity-40'}`} />
          <div className={`w-1 rounded-full bg-cyan-300 ${isAiVoiceSpeaking ? 'animate-wave-2' : 'h-2.5 opacity-50'}`} />
          <div className={`w-1 rounded-full bg-teal-300 ${isAiVoiceSpeaking ? 'animate-wave-3' : 'h-3.5 opacity-60'}`} />
          <div className={`w-1 rounded-full bg-emerald-400 ${isAiVoiceSpeaking ? 'animate-wave-4' : 'h-2 opacity-50'}`} />
          <div className={`w-1 rounded-full bg-cyan-400 ${isAiVoiceSpeaking ? 'animate-wave-5' : 'h-3 opacity-40'}`} />
          <div className={`w-1 rounded-full bg-purple-400 ${isAiVoiceSpeaking ? 'animate-wave-6' : 'h-1.5 opacity-40'}`} />
        </div>
      </div>

    </aside>
  );
}
