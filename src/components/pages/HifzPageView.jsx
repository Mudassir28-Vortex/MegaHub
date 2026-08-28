import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Brain, 
  Repeat, 
  Eye, 
  EyeOff, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Flame, 
  Award, 
  ArrowRight,
  BookOpen,
  Calendar,
  Sparkles
} from 'lucide-react';

export function HifzPageView() {
  const { 
    surahData, 
    currentAyah, 
    selectedQari, 
    streakCount, 
    showToast,
    setActiveTab,
    setReaderMode,
    setActive15LinePage
  } = useNoor();

  const [activeAyah, setActiveAyah] = useState(1);
  const [testMode, setTestMode] = useState('full'); // 'full' | 'half' | 'hidden'
  const [repetitionCount, setRepetitionCount] = useState(5);
  const [currentLoop, setCurrentLoop] = useState(1);
  const [isLooping, setIsLooping] = useState(false);

  const verse = surahData.verses.find(v => v.number === activeAyah) || surahData.verses[0];

  const handleToggleLoop = () => {
    if (!isLooping) {
      setIsLooping(true);
      showToast(`Looping Ayah ${surahData.number}:${activeAyah} (${repetitionCount}x)`, "info");
    } else {
      setIsLooping(false);
      showToast("Loop stopped", "info");
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-950/60 via-[#0d1629] to-[#070b16] border border-purple-500/20 p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold mb-2">
            <Brain className="w-3.5 h-3.5" />
            <span>Smart Hifz Memorization Companion</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-syne">
            Hifz & Revision Studio
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-outfit mt-1">
            Build strong long-term Quran retention with ayah looping, blur concealment, and active recall drills.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-extrabold font-mono">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>{streakCount} Day Hifz Streak</span>
          </div>
          <button
            onClick={() => {
              setActiveTab('quran');
              setReaderMode('15line');
              setActive15LinePage(16);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-purple-200 text-xs font-bold transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>15-Line Mushaf</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Ayah Navigator */}
        <div className="lg:col-span-4 bg-[#0b101e] border border-white/[0.08] rounded-3xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ayahs in {surahData.name}</span>
            <span className="text-[10px] font-mono text-emerald-400">Total {surahData.verses.length}</span>
          </div>

          <div className="flex flex-col gap-2 max-h-[480px] overflow-y-auto no-scrollbar pr-1">
            {surahData.verses.map((v) => {
              const isSelected = activeAyah === v.number;
              return (
                <button
                  key={v.number}
                  onClick={() => setActiveAyah(v.number)}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-purple-500/20 border-purple-400/50 shadow-md shadow-purple-950/40'
                      : 'bg-[#090f1d] hover:bg-[#121c32] border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-mono font-bold ${
                      isSelected ? 'bg-purple-500 text-white' : 'bg-white/[0.05] text-slate-400'
                    }`}>
                      {v.number}
                    </span>
                    <span className="text-xs text-slate-200 line-clamp-1 font-quran">{v.arabic}</span>
                  </div>
                  <CheckCircle2 className={`w-4 h-4 ${isSelected ? 'text-purple-400' : 'text-slate-700'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Active Memorization Panel */}
        <div className="lg:col-span-8 bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08] mb-6">
              <div>
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Active Memorization Target</span>
                <h3 className="text-base font-bold text-slate-100 font-syne">{surahData.name} • Ayah {verse.number}</h3>
              </div>

              {/* Hide / Reveal Modes */}
              <div className="flex items-center gap-1.5 bg-[#090f1d] p-1 rounded-2xl border border-white/[0.08]">
                <button
                  onClick={() => setTestMode('full')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    testMode === 'full' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'text-slate-400'
                  }`}
                >
                  Full View
                </button>
                <button
                  onClick={() => setTestMode('half')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    testMode === 'half' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'text-slate-400'
                  }`}
                >
                  Hints Only
                </button>
                <button
                  onClick={() => setTestMode('hidden')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    testMode === 'hidden' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'text-slate-400'
                  }`}
                >
                  Blind Recall
                </button>
              </div>
            </div>

            {/* Arabic Recitation Box */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-[#090f1f] to-[#080d19] border border-purple-500/20 text-center flex flex-col items-center justify-center min-h-[200px] mb-6">
              <p 
                className={`text-2xl sm:text-3xl lg:text-4xl font-quran leading-loose text-slate-100 transition-all duration-300 ${
                  testMode === 'hidden' ? 'blur-md select-none opacity-20' : testMode === 'half' ? 'blur-[3px]' : 'blur-0'
                }`}
                dir="rtl"
              >
                {verse.arabic}
              </p>

              {testMode === 'hidden' && (
                <span className="mt-4 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold">
                  Recite from memory, then click 'Full View' to verify
                </span>
              )}
            </div>

            {/* Repetition & Interval Controller */}
            <div className="p-4 rounded-2xl bg-[#090f1d] border border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Repeat className="w-5 h-5 text-purple-400" />
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Continuous Repeat Interval</h4>
                  <p className="text-[10px] text-slate-400">Loop target ayah multiple times to cement neural memory.</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {[3, 5, 10, 20].map((num) => (
                  <button
                    key={num}
                    onClick={() => setRepetitionCount(num)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold font-mono transition-all ${
                      repetitionCount === num
                        ? 'bg-purple-500 text-white shadow-md shadow-purple-500/30'
                        : 'bg-white/[0.05] text-slate-400 hover:text-white'
                    }`}
                  >
                    {num}x
                  </button>
                ))}

                <button
                  onClick={handleToggleLoop}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isLooping
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md shadow-purple-500/20'
                  }`}
                >
                  {isLooping ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  <span>{isLooping ? 'Pause Loop' : 'Start Looping'}</span>
                </button>
              </div>
            </div>

          </div>

          <div className="pt-6 border-t border-white/[0.08] mt-6 flex items-center justify-between text-xs text-slate-400">
            <span>Verified Reciter: <strong className="text-purple-300">{selectedQari.name}</strong></span>
            <button
              onClick={() => {
                if (activeAyah < surahData.verses.length) {
                  setActiveAyah(prev => prev + 1);
                  showToast(`Moved to Ayah ${activeAyah + 1}`, "success");
                }
              }}
              className="flex items-center gap-1 text-purple-400 hover:text-purple-300 font-bold"
            >
              <span>Next Ayah</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
