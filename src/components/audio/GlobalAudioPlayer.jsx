import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Volume2, 
  VolumeX, 
  X, 
  ChevronUp, 
  ChevronDown, 
  Radio, 
  BookOpen, 
  Sparkles,
  AlertTriangle,
  RotateCcw,
  Sliders
} from 'lucide-react';

export function GlobalAudioPlayer() {
  const { 
    currentPlayingQari, 
    currentPlayingSurah, 
    currentAyah,
    surahCatalog,
    isPlaying, 
    togglePlayAudio, 
    playNextSurah, 
    playPrevSurah, 
    audioProgress, 
    audioDuration, 
    currentTimeFormatted, 
    durationFormatted, 
    seekAudio,
    volume, 
    setVolume, 
    isMuted, 
    setIsMuted,
    repeatMode, 
    setRepeatMode, 
    playbackSpeed, 
    setPlaybackSpeed,
    isAudioPlayerVisible, 
    setIsAudioPlayerVisible,
    audioError,
    audioLoading,
    retryAudio,
    setActiveTab,
    setCurrentSurah,
    showToast
  } = useNoor();

  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  if (!isAudioPlayerVisible || !currentPlayingQari) {
    return null;
  }

  const currentSurahObj = surahCatalog.find(s => s.number === currentPlayingSurah) || {
    number: currentPlayingSurah,
    name: `Surah ${currentPlayingSurah}`,
    arabic: "القرآن الكريم",
    verses: 20
  };

  const progressPercent = audioDuration > 0 ? (audioProgress / audioDuration) * 100 : 0;

  const handleSeekChange = (e) => {
    const newProgress = Number(e.target.value);
    seekAudio(newProgress);
  };

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted);
  };

  const cycleRepeatMode = () => {
    if (repeatMode === 'surah') {
      setRepeatMode('ayah');
      showToast("Repeat Mode: Repeat Current Ayah", "info");
    } else if (repeatMode === 'ayah') {
      setRepeatMode('off');
      showToast("Repeat Mode: Off", "info");
    } else {
      setRepeatMode('surah');
      showToast("Repeat Mode: Repeat Surah", "info");
    }
  };

  const handleOpenReader = () => {
    setCurrentSurah(currentPlayingSurah);
    setActiveTab('quran');
    showToast(`Reading ${currentSurahObj.name} in Quran Reader`, 'info');
  };

  return (
    <div className="fixed bottom-14 xl:bottom-12 left-0 right-0 z-40 px-3 sm:px-6 pb-2 pointer-events-none animate-slide-up">
      <div className="max-w-[1750px] mx-auto pointer-events-auto">
        <div className="bg-[#0a1120]/95 backdrop-blur-2xl border border-emerald-500/40 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/80 p-3 sm:p-4 text-white ring-1 ring-white/10">
          
          {/* Top Error Alert Banner if audio fails */}
          {audioError && (
            <div className="mb-2 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-between text-xs text-rose-300 animate-fade-in">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span>Unable to play this recitation. Please try again.</span>
              </div>
              <button
                onClick={retryAudio}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/30 hover:bg-rose-500/40 font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Interactive Progress Bar */}
          <div className="relative w-full mb-2.5 group">
            <div className="w-full h-1.5 sm:h-2 bg-white/[0.1] rounded-full overflow-hidden cursor-pointer relative">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {/* Native Slider for precise scrubbing */}
            <input
              type="range"
              min={0}
              max={audioDuration || 180}
              value={audioProgress}
              onChange={handleSeekChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              title="Seek recitation"
            />
          </div>

          {/* Player Controls Grid */}
          <div className="flex items-center justify-between gap-3">
            
            {/* Left: Reciter & Surah Info */}
            <div className="flex items-center gap-3 min-w-0 flex-1 sm:flex-initial">
              
              {/* Qari Neutral Badge */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-emerald-600/30 to-[#0d1629] border border-emerald-500/40 flex flex-col items-center justify-center text-emerald-300 flex-shrink-0 relative shadow-sm">
                <span className="text-base sm:text-lg leading-none">🎙</span>
                <span className="text-[7px] font-bold uppercase tracking-wider text-slate-300">Qari</span>
                {isPlaying && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                )}
              </div>

              {/* Title & Timing */}
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate font-syne">
                    {currentSurahObj.name}
                  </h4>
                  <span className="text-[11px] font-arabic text-emerald-400 font-medium hidden sm:inline">
                    {currentSurahObj.arabic}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/[0.08] text-slate-300 font-mono">
                    Surah {currentPlayingSurah}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  {currentPlayingQari.name} • <span className="text-emerald-400/90">{currentPlayingQari.recitationType}</span>
                </p>
              </div>

            </div>

            {/* Center: Main Playback Controls */}
            <div className="flex flex-col items-center gap-1">
              
              <div className="flex items-center gap-2 sm:gap-4">
                
                {/* Repeat Button */}
                <button
                  onClick={cycleRepeatMode}
                  className={`p-1.5 rounded-lg border transition-all cursor-pointer hidden sm:flex items-center ${
                    repeatMode !== 'off'
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                      : 'bg-white/[0.04] border-transparent text-slate-400 hover:text-white'
                  }`}
                  title={`Repeat Mode: ${repeatMode}`}
                >
                  <Repeat className="w-3.5 h-3.5" />
                  {repeatMode === 'ayah' && <span className="text-[9px] font-bold ml-0.5">1</span>}
                </button>

                {/* Prev Surah */}
                <button
                  onClick={playPrevSurah}
                  className="p-1.5 sm:p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                  title="Previous Surah"
                >
                  <SkipBack className="w-4 h-4 fill-current" />
                </button>

                {/* Main Play / Pause */}
                <button
                  onClick={togglePlayAudio}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black flex items-center justify-center shadow-lg shadow-emerald-950/60 hover:scale-105 transition-all cursor-pointer"
                  title={isPlaying ? "Pause Recitation" : "Play Recitation"}
                >
                  {audioLoading ? (
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  ) : isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  )}
                </button>

                {/* Next Surah */}
                <button
                  onClick={playNextSurah}
                  className="p-1.5 sm:p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                  title="Next Surah"
                >
                  <SkipForward className="w-4 h-4 fill-current" />
                </button>

                {/* Open in Reader Button */}
                <button
                  onClick={handleOpenReader}
                  className="p-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-emerald-300 transition-colors cursor-pointer hidden md:flex items-center gap-1 text-[11px] font-medium"
                  title="Read Surah in Quran Reader"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Reader</span>
                </button>

              </div>

              {/* Time Counter */}
              <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <span>{currentTimeFormatted}</span>
                <span>/</span>
                <span>{durationFormatted}</span>
              </div>

            </div>

            {/* Right: Audio Adjustments & Dismiss */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              
              {/* Playback Speed Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                  className="px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-[11px] font-mono font-bold text-emerald-300 transition-colors cursor-pointer"
                  title="Recitation Speed"
                >
                  {playbackSpeed}x
                </button>

                {showSpeedMenu && (
                  <div className="absolute bottom-full right-0 mb-2 bg-[#0c1426] border border-white/[0.1] rounded-xl p-1.5 shadow-2xl space-y-1 z-50 min-w-[70px]">
                    {[0.75, 1.0, 1.25, 1.5, 1.75, 2.0].map(speed => (
                      <button
                        key={speed}
                        onClick={() => { setPlaybackSpeed(speed); setShowSpeedMenu(false); }}
                        className={`w-full text-left px-2 py-1 rounded-lg text-xs font-mono transition-colors ${
                          playbackSpeed === speed
                            ? 'bg-emerald-500 text-black font-bold'
                            : 'text-slate-300 hover:bg-white/[0.08]'
                        }`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Volume Slider & Toggle */}
              <div className="relative hidden sm:flex items-center gap-1.5">
                <button
                  onClick={handleVolumeToggle}
                  className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-rose-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-slate-300" />
                  )}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => { setVolume(Number(e.target.value)); setIsMuted(false); }}
                  className="w-16 h-1.5 accent-emerald-400 bg-white/[0.1] rounded-full cursor-pointer"
                  title="Volume"
                />
              </div>

              {/* Close / Dismiss Audio Player */}
              <button
                onClick={() => { setIsAudioPlayerVisible(false); }}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Hide Player"
              >
                <X className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
