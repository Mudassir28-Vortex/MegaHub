import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  BookText, 
  X, 
  Headphones, 
  Sparkles, 
  ChevronRight, 
  BookOpen,
  Layers,
  Search
} from 'lucide-react';

export function WordByWordModal() {
  const { 
    isWordByWordModalOpen, 
    setIsWordByWordModalOpen, 
    surahData, 
    currentAyah, 
    showToast 
  } = useNoor();

  const [selectedAyah, setSelectedAyah] = useState(currentAyah);
  const [selectedTafsir, setSelectedTafsir] = useState('ibnkathir'); // 'ibnkathir' | 'saadi' | 'jalalayn'

  if (!isWordByWordModalOpen) return null;

  const verse = surahData.verses.find(v => v.number === selectedAyah) || surahData.verses[0];

  // Word-by-word breakdown data for Al-Fatihah
  const wordsBreakdown = [
    { word: "بِسْمِ", translit: "Bismi", meaning: "In the name", root: "س م و", grammar: "Preposition + Noun" },
    { word: "اللَّهِ", translit: "Allāh", meaning: "of Allah", root: "أ ل ه", grammar: "Proper Name / Lord" },
    { word: "الرَّحْمَٰنِ", translit: "Ar-Raḥmān", meaning: "The Entirely Merciful", root: "ر ح م", grammar: "Intensive Adjective" },
    { word: "الرَّحِيمِ", translit: "Ar-Raḥīm", meaning: "The Especially Merciful", root: "ر ح م", grammar: "Continuous Mercy" },
  ];

  const handlePlayWord = (word) => {
    showToast(`Playing acoustic pronunciation of "${word}"`, "info");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0b101e] border border-rose-500/30 rounded-3xl shadow-2xl shadow-rose-950/80 flex flex-col h-[650px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-rose-950/60 via-[#0d1427] to-[#0b101e] border-b border-rose-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-orange-600 p-1 flex items-center justify-center shadow-md">
              <BookText className="w-6 h-6 text-rose-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">Word-by-Word Quran & Tafsir</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-rose-500/30 text-rose-300 rounded border border-rose-400/40">
                  Morphology & Roots
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Classical Exegesis Grounded in Authentic Tafsir</span>
            </div>
          </div>

          <button
            onClick={() => setIsWordByWordModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Ayah selector */}
        <div className="bg-[#090e1b] px-4 py-2 border-b border-white/[0.06] flex items-center justify-between">
          <span className="text-xs text-slate-300 font-medium">
            Surah {surahData.name} ({surahData.number}:{verse.number})
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Select Ayah:</span>
            <select
              value={selectedAyah}
              onChange={(e) => setSelectedAyah(Number(e.target.value))}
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
          
          {/* Full Verse Display */}
          <div className="p-4 rounded-2xl bg-[#0e162a] border border-white/[0.08] text-right" dir="rtl">
            <p className="font-quran text-2xl sm:text-3xl text-amber-200 leading-relaxed">
              {verse.arabicText}
            </p>
            <p className="text-xs font-mono text-emerald-400/90 text-left mt-2" dir="ltr">
              {verse.transliteration}
            </p>
            <p className="text-xs text-slate-300 text-left mt-1" dir="ltr">
              "{verse.englishTranslation}"
            </p>
          </div>

          {/* Word by Word Breakdown Grid */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Word-by-Word Linguistic Analysis:
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {wordsBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handlePlayWord(item.word)}
                  className="p-3 rounded-2xl bg-[#0d1527] border border-white/[0.08] hover:border-rose-500/40 cursor-pointer transition-all flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between pb-1 border-b border-white/[0.04]">
                    <span className="text-[10px] text-slate-400 font-mono">Root: {item.root}</span>
                    <Headphones className="w-3 h-3 text-slate-500 group-hover:text-rose-400" />
                  </div>
                  
                  <div className="my-2 text-center">
                    <span className="font-quran text-2xl text-slate-100 group-hover:text-amber-300" dir="rtl">
                      {item.word}
                    </span>
                    <span className="block text-[11px] font-mono text-emerald-400 mt-0.5">
                      {item.translit}
                    </span>
                  </div>

                  <div className="text-center pt-1 border-t border-white/[0.04]">
                    <span className="text-xs font-semibold text-slate-200 block">{item.meaning}</span>
                    <span className="text-[9px] text-slate-400">{item.grammar}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tafsir Exegesis Section */}
          <div className="p-4 rounded-2xl bg-[#0d1527] border border-rose-500/20 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-rose-400" />
                <h4 className="text-xs font-bold text-slate-100">Classical Tafsir Exegesis</h4>
              </div>

              <div className="flex items-center gap-1 bg-[#11192e] p-1 rounded-xl border border-white/[0.06]">
                <button
                  onClick={() => setSelectedTafsir('ibnkathir')}
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold ${
                    selectedTafsir === 'ibnkathir' ? 'bg-rose-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Ibn Kathir
                </button>
                <button
                  onClick={() => setSelectedTafsir('saadi')}
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold ${
                    selectedTafsir === 'saadi' ? 'bg-rose-600 text-white' : 'text-slate-400'
                  }`}
                >
                  As-Sa'di
                </button>
                <button
                  onClick={() => setSelectedTafsir('jalalayn')}
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold ${
                    selectedTafsir === 'jalalayn' ? 'bg-rose-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Al-Jalalayn
                </button>
              </div>
            </div>

            <div className="text-xs text-slate-300 leading-relaxed bg-[#0a101d] p-3 rounded-xl border border-white/[0.04] space-y-2">
              <p>
                <strong>Basmalah Meaning:</strong> Starting with the Name of Allah indicates seeking His blessing, assistance, and guidance in all actions. "Ar-Rahman" signifies the vast, all-encompassing Mercy of Allah in this world, while "Ar-Rahim" signifies the specific Mercy granted to the believers on the Day of Judgment.
              </p>
              <p className="text-[11px] text-slate-400 font-mono">
                Source: Tafsir Ibn Kathir (Abridged), Darussalam Publishers.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <span className="text-slate-400">Word-by-word Arabic Grammar Analysis</span>
          <button
            onClick={() => setIsWordByWordModalOpen(false)}
            className="px-4 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-semibold"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
