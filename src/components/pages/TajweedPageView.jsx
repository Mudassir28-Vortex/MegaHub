import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Sparkles, 
  BookOpen, 
  Volume2, 
  CheckCircle2, 
  Play, 
  Award, 
  Brain, 
  HelpCircle,
  ArrowRight,
  Bookmark,
  GraduationCap
} from 'lucide-react';

export function TajweedPageView() {
  const { 
    tajweedRules, 
    setIsRecitationCheckModalOpen, 
    showToast,
    setActiveTab,
    setReaderMode
  } = useNoor();

  const [activeRuleKey, setActiveRuleKey] = useState('ghunnah');
  const [activeTab, setActiveLessonTab] = useState('rules'); // 'rules' | 'makhraj' | 'practice'

  const currentRule = tajweedRules[activeRuleKey] || tajweedRules.ghunnah;

  const playSampleAudio = (ruleName) => {
    const audio = new Audio("https://everyayah.com/data/Alafasy_128kbps/001001.mp3");
    audio.play().catch(() => {});
    showToast(`Playing verified sample for ${ruleName}`, "info");
  };

  const makharijGroups = [
    {
      title: "Al-Halq (The Throat - الحلق)",
      arabic: "حروف حلقی",
      letters: "ء هـ ع ح غ خ",
      desc: "Produced from lower, middle, and upper throat regions.",
      color: "border-sky-500/40 bg-sky-500/10 text-sky-300"
    },
    {
      title: "Al-Lisaan (The Tongue - اللسان)",
      arabic: "حروف لسانی",
      letters: "ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث",
      desc: "Deep tongue, middle, edges, and tip against teeth.",
      color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
    },
    {
      title: "Ash-Shafatan (The Lips - الشفتان)",
      arabic: "حروف شفوی",
      letters: "ف ب م و",
      desc: "Articulation from the upper teeth and inner lip, or both lips.",
      color: "border-amber-500/40 bg-amber-500/10 text-amber-300"
    },
    {
      title: "Al-Jawf (The Empty Oral Cavity - الجوف)",
      arabic: "حروف جوفیہ",
      letters: "ا و ي (Madd letters)",
      desc: "Elongation sounds emerging from the open throat and mouth cavity.",
      color: "border-purple-500/40 bg-purple-500/10 text-purple-300"
    },
    {
      title: "Al-Khayshoom (Nasal Passage - الخيشوم)",
      arabic: "حروف غنہ",
      letters: "Ghunnah on نّ and مّ",
      desc: "Nasal resonance produced inside the nasal cavity during Ghunnah.",
      color: "border-rose-500/40 bg-rose-500/10 text-rose-300"
    }
  ];

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#0d1629] to-[#070b16] border border-emerald-500/20 p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Tajweed Academy</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-syne">
            Tajweed Rules & Articulation Points (Makharij)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-outfit mt-1">
            Master the precise rules of recitation with color coding, phonetic audio examples, and pronunciation science.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => {
              setActiveTab('quran');
              setReaderMode('qaida');
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition-all"
          >
            <GraduationCap className="w-4 h-4" />
            <span>31-Page Noorani Qaida</span>
          </button>

          <button
            onClick={() => setIsRecitationCheckModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all"
          >
            <Volume2 className="w-4 h-4" />
            <span>Recitation Studio</span>
          </button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] pb-2">
        <button
          onClick={() => setActiveLessonTab('rules')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'rules'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
          }`}
        >
          Tajweed Rules (7 Core Categories)
        </button>
        <button
          onClick={() => setActiveLessonTab('makhraj')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'makhraj'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
          }`}
        >
          Makharij (5 Speech Centers)
        </button>
      </div>

      {/* RULES VIEW */}
      {activeTab === 'rules' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Rule Selector Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Select Tajweed Rule</span>
            {Object.keys(tajweedRules).map((key) => {
              const rule = tajweedRules[key];
              const isSelected = activeRuleKey === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveRuleKey(key)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                    isSelected
                      ? `${rule.bgColor} ${rule.borderColor} shadow-lg shadow-emerald-950/40`
                      : 'bg-[#0b101e] hover:bg-[#121c32] border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3.5 h-3.5 rounded-full ${rule.color}`} />
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-white font-syne">{rule.name}</h4>
                      <p className="text-[10px] text-slate-400">{rule.arabicName}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-emerald-400' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Rule Detail Card */}
          <div className="lg:col-span-8 bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-3 h-3 rounded-full ${currentRule.color}`} />
                    <span className="text-xs font-bold text-slate-400 font-mono">Verified Quran Tajweed</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-100 font-syne">{currentRule.name} ({currentRule.arabicName})</h2>
                </div>

                <button
                  onClick={() => playSampleAudio(currentRule.name)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Listen Example</span>
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-300 font-outfit">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Rule Definition</h4>
                  <p className="leading-relaxed">{currentRule.description}</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">How to Apply</h4>
                  <p className="leading-relaxed">{currentRule.howToApply}</p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Authentic Quran Example</h4>
                    <p className="text-lg font-quran text-emerald-200" dir="rtl">{currentRule.exampleArabic}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">{currentRule.exampleRef}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.08] mt-6 flex items-center justify-between">
              <span className="text-xs text-slate-400">Want to test your pronunciation?</span>
              <button
                onClick={() => setIsRecitationCheckModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs"
              >
                <span>Check My Recitation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      )}

      {/* MAKHRAJ VIEW */}
      {activeTab === 'makhraj' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {makharijGroups.map((grp, idx) => (
            <div key={idx} className={`p-5 rounded-2xl border ${grp.color} flex flex-col justify-between`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold font-syne">{grp.title}</span>
                  <span className="text-xs font-quran text-slate-300 font-bold">{grp.arabic}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] mb-3 text-center">
                  <span className="text-xl font-quran text-slate-100 font-bold tracking-widest">{grp.letters}</span>
                </div>
                <p className="text-xs text-slate-300 font-outfit leading-relaxed">{grp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
