import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Brain, 
  X, 
  Eye, 
  EyeOff, 
  Repeat, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Award,
  Sparkles,
  Calendar
} from 'lucide-react';

export function HifzAssistantModal() {
  const { 
    isHifzModalOpen, 
    setIsHifzModalOpen, 
    surahData, 
    currentAyah, 
    selectedQari,
    showToast 
  } = useNoor();

  const [testMode, setTestMode] = useState('full'); // 'full' | 'half' | 'hidden'
  const [repetitionCount, setRepetitionCount] = useState(3);
  const [currentLoop, setCurrentLoop] = useState(1);
  const [isLooping, setIsLooping] = useState(false);
  const [activeAyah, setActiveAyah] = useState(1);

  if (!isHifzModalOpen) return null;

  const verse = surahData.verses.find(v => v.number === activeAyah) || surahData.verses[0];

  const handleToggleLoop = () => {
    if (!isLooping) {
      setIsLooping(true);
      showToast(`Repeating Ayah ${surahData.number}:${activeAyah} (${repetitionCount}x)`, "info");
    } else {
      setIsLooping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0b101e] border border-purple-500/30 rounded-3xl shadow-2xl shadow-purple-950/80 flex flex-col h-[650px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-purple-950/60 via-[#0d1427] to-[#0b101e] border-b border-purple-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 p-1 flex items-center justify-center shadow-md">
              <Brain className="w-6 h-6 text-purple-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">NOOR Smart Hifz Assistant</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-purple-500/30 text-purple-300 rounded border border-purple-400/40">
                  Memorization Engine
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Repetition, Blank Testing & Spaced Retention</span>
            </div>
          </div>

          <button
            onClick={() => setIsHifzModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="bg-[#090e1b] px-4 py-2 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Test Mode:</span>
            <div className="flex items-center gap-1 bg-[#11192e] p-1 rounded-xl border border-white/[0.06]">
              <button
                onClick={() => setTestMode('full')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  testMode === 'full' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Full Text
              </button>
              <button
                onClick={() => setTestMode('half')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  testMode === 'half' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Half Hidden
              </button>
              <button
                onClick={() => setTestMode('hidden')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  testMode === 'hidden' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                From Memory
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Ayah:</span>
            <select
              value={activeAyah}
              onChange={(e) => setActiveAyah(Number(e.target.value))}
              className="bg-[#11192e] text-xs text-slate-200 border border-white/[0.1] rounded-xl px-2 py-1 outline-none"
            >
              {surahData.verses.map(v => (
                <option key={v.number} value={v.number}>
                  Ayah {v.number}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          
          {/* Main Verse Memorization Canvas */}
          <div className="p-6 rounded-3xl bg-[#0e162a] border border-purple-500/30 text-center space-y-4 shadow-xl">
            <span className="text-xs font-semibold text-purple-300">
              Surah {surahData.name} ({surahData.number}:{verse.number})
            </span>

            {/* Arabic Text rendered according to test mode */}
            <div className="font-quran text-3xl sm:text-4xl text-slate-100 py-4 leading-[2.5]" dir="rtl">
              {testMode === 'full' && verse.arabicText}

              {testMode === 'half' && (
                <span>
                  {verse.segments.map((seg, i) => (
                    <span
                      key={i}
                      className={i % 2 === 1 ? 'bg-purple-950/80 text-purple-950 select-none rounded px-2 ring-1 ring-purple-500/30' : ''}
                    >
                      {seg.text}{' '}
                    </span>
                  ))}
                </span>
              )}

              {testMode === 'hidden' && (
                <div className="p-8 rounded-2xl bg-purple-950/30 border border-dashed border-purple-500/30 text-slate-500 text-base font-sans">
                  🙈 Text is hidden. Recite this verse completely from memory!
                  <div className="mt-2 text-xs text-purple-400">
                    (Click "Full Text" anytime to reveal)
                  </div>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-400 italic">
              "{verse.englishTranslation}"
            </p>
          </div>

          {/* Repetition Engine Controls */}
          <div className="p-4 rounded-2xl bg-[#0d1527] border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Repetitions Selector */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-300">Repetitions:</span>
              <div className="flex items-center gap-1.5">
                {[3, 5, 10, 20].map((num) => (
                  <button
                    key={num}
                    onClick={() => setRepetitionCount(num)}
                    className={`w-8 h-8 rounded-xl text-xs font-bold transition-all ${
                      repetitionCount === num
                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                        : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.1]'
                    }`}
                  >
                    {num}x
                  </button>
                ))}
              </div>
            </div>

            {/* Loop Play Button */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400">
                Loop: <strong className="text-purple-300">{currentLoop}/{repetitionCount}</strong>
              </span>
              <button
                onClick={handleToggleLoop}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-950 transition-all"
              >
                {isLooping ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isLooping ? "Stop Loop" : "Start Repetition Loop"}</span>
              </button>
            </div>

          </div>

          {/* 30-Day Hifz Retention Plan Preview */}
          <div className="p-4 rounded-2xl bg-[#0d1527] border border-white/[0.08] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-slate-100">Juz 30 Memorization Plan</span>
              </div>
              <span className="text-[10px] text-emerald-300">Progress: 14%</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
                <span>Surah An-Nas</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
                <span>Surah Al-Falaq</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between">
                <span>Surah Al-Ikhlas</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-200 flex items-center justify-between font-bold animate-pulse">
                <span>Surah Al-Fatihah</span>
                <span>In Progress</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <button
            onClick={() => {
              if (activeAyah < surahData.totalVerses) setActiveAyah(activeAyah + 1);
            }}
            className="text-purple-400 hover:text-purple-300 font-semibold"
          >
            Advance to Next Ayah →
          </button>
          <span className="text-slate-500">Traditional Hifz Retention System</span>
        </div>

      </div>
    </div>
  );
}
