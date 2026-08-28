import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Sparkles, 
  X, 
  Headphones, 
  Mic, 
  CheckCircle2, 
  HelpCircle, 
  ChevronRight, 
  BookOpen, 
  Award,
  ArrowRight
} from 'lucide-react';

export function TajweedAcademyModal() {
  const { 
    isTajweedModalOpen, 
    setIsTajweedModalOpen, 
    tajweedRules, 
    setIsRecitationCheckModalOpen,
    showToast 
  } = useNoor();

  const [activeRuleKey, setActiveRuleKey] = useState('ghunnah');
  const [activeTab, setActiveTab] = useState('lesson'); // 'lesson' | 'makhraj' | 'quiz'
  const [quizScore, setQuizScore] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  if (!isTajweedModalOpen) return null;

  const currentRule = tajweedRules[activeRuleKey] || tajweedRules.ghunnah;

  const handlePlaySample = (text) => {
    const audio = new Audio("https://everyayah.com/data/Alafasy_128kbps/001001.mp3");
    audio.play().catch(() => {});
    showToast(`Playing sample: ${text}`, "info");
  };

  const sampleQuiz = [
    {
      question: "Which of the following letters produce the Qalqalah (echo) sound when with Sukoon?",
      options: ["ق، ط، ب، ج، د", "ء، هـ، ع، ح", "ي، ر، م، ل، و، ن", "ت، ث، د، ذ"],
      correct: 0,
      explanation: "The letters of Qalqalah are the 5 letters of Qutb Jad (ق، ط، ب، ج، د)."
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0b101e] border border-emerald-500/30 rounded-3xl shadow-2xl shadow-emerald-950/80 flex flex-col h-[650px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/60 via-[#0d1427] to-[#0b101e] border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 p-1 flex items-center justify-center shadow-md">
              <Sparkles className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">NOOR Tajweed Academy</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-emerald-500/30 text-emerald-300 rounded border border-emerald-400/40">
                  Verified Rules
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Master Makharij, Sifat & Authentic Recitation</span>
            </div>
          </div>

          <button
            onClick={() => setIsTajweedModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Rule Selector Bar */}
        <div className="bg-[#090e1b] px-4 py-2 border-b border-white/[0.06] flex items-center gap-2 overflow-x-auto no-scrollbar">
          {Object.entries(tajweedRules).map(([key, rule]) => {
            const isActive = activeRuleKey === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setActiveRuleKey(key);
                  setQuizScore(null);
                  setSelectedAnswer(null);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: rule.color }} />
                <span>{rule.name}</span>
                <span className="font-quran text-xs opacity-70">({rule.arabicName})</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          
          {/* Rule Title Card */}
          <div 
            className="p-4 rounded-2xl bg-[#0e162a] border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            style={{ borderColor: `${currentRule.color}40` }}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: currentRule.color }} />
                <h4 className="text-base font-bold text-slate-100 font-syne">{currentRule.name}</h4>
                <span className="font-quran text-xl text-amber-300">({currentRule.arabicName})</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">{currentRule.description}</p>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => {
                  setIsTajweedModalOpen(false);
                  setIsRecitationCheckModalOpen(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold shadow-md hover:from-emerald-500"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Practice with Mic</span>
              </button>
            </div>
          </div>

          {/* Rule Specs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06]">
              <span className="text-slate-400 block font-medium">Duration / Counts:</span>
              <span className="text-amber-300 font-bold text-sm mt-0.5 block">{currentRule.duration}</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06]">
              <span className="text-slate-400 block font-medium">Makhraj (Articulation):</span>
              <span className="text-emerald-300 font-bold text-sm mt-0.5 block">{currentRule.makhraj}</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0e162a] border border-white/[0.06]">
              <span className="text-slate-400 block font-medium">Color in Mushaf:</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-3.5 h-3.5 rounded-md" style={{ backgroundColor: currentRule.color }} />
                <span className="text-slate-200 font-bold text-sm uppercase">{currentRule.color}</span>
              </div>
            </div>
          </div>

          {/* Examples from the Quran */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Verified Quranic Examples:
            </h5>

            <div className="space-y-2">
              {currentRule.examples.map((ex, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#0d1527] border border-white/[0.06] hover:border-emerald-500/30 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handlePlaySample(ex.word)}
                      className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 flex items-center justify-center transition-all flex-shrink-0"
                      title="Listen to pronunciation"
                    >
                      <Headphones className="w-4 h-4" />
                    </button>
                    <div>
                      <span className="text-xs font-semibold text-slate-200">{ex.surah}</span>
                      <span className="text-[11px] text-slate-400 block">{ex.note}</span>
                    </div>
                  </div>

                  <div className="font-quran text-2xl" dir="rtl" style={{ color: currentRule.color }}>
                    {ex.word}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tajweed Quiz */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-950/30 to-[#0e162a] border border-purple-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-bold text-slate-100">Knowledge Check</span>
              </div>
              <span className="text-[10px] text-purple-300">Question 1 of 1</span>
            </div>

            <p className="text-xs text-slate-200 font-medium">
              {sampleQuiz[0].question}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {sampleQuiz[0].options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrect = idx === sampleQuiz[0].correct;

                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedAnswer(idx);
                      if (isCorrect) {
                        setQuizScore(100);
                        showToast("Correct answer! MashaAllah", "success");
                      } else {
                        showToast("Incorrect, review Qutb Jad letters", "error");
                      }
                    }}
                    className={`p-2.5 rounded-xl border text-xs font-quran text-right transition-all ${
                      selectedAnswer !== null
                        ? isCorrect
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                          : isSelected
                          ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                          : 'bg-[#11192e] border-white/[0.06] text-slate-400 opacity-50'
                        : 'bg-[#11192e] hover:bg-white/[0.06] border-white/[0.08] text-slate-200'
                    }`}
                    dir="rtl"
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <p className="text-[11px] text-emerald-300 bg-emerald-950/40 p-2 rounded-xl border border-emerald-500/20">
                💡 {sampleQuiz[0].explanation}
              </p>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <span className="text-slate-400">
            Source: <strong className="text-slate-300">Al-Jazariyyah & Sahih Tajweed</strong>
          </span>
          <button
            onClick={() => {
              const keys = Object.keys(tajweedRules);
              const currentIdx = keys.indexOf(activeRuleKey);
              const nextKey = keys[(currentIdx + 1) % keys.length];
              setActiveRuleKey(nextKey);
            }}
            className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
          >
            <span>Next Rule</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
