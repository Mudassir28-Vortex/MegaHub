import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { Sparkles, Headphones, Mic, BookOpen, X, CheckCircle2 } from 'lucide-react';

export function TajweedRulePopup() {
  const { 
    selectedTajweedRule, 
    setSelectedTajweedRule, 
    selectedSegment, 
    setSelectedSegment,
    tajweedRules,
    setIsRecitationCheckModalOpen,
    setIsTajweedModalOpen,
    showToast
  } = useNoor();

  if (!selectedTajweedRule) return null;

  const ruleObj = tajweedRules[selectedTajweedRule] || tajweedRules.ghunnah;

  const handlePlaySample = () => {
    // Play audio sample sound or notify
    const audio = new Audio("https://everyayah.com/data/Alafasy_128kbps/001001.mp3");
    audio.play().catch(() => {});
    showToast(`Playing ${ruleObj.name} acoustic demonstration`, 'info');
  };

  const handlePracticeMic = () => {
    setSelectedTajweedRule(null);
    setIsRecitationCheckModalOpen(true);
  };

  const handleLearnMore = () => {
    setSelectedTajweedRule(null);
    setIsTajweedModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div 
        className="relative w-full max-w-md bg-[#0d1527] border border-emerald-500/30 rounded-3xl p-5 shadow-2xl shadow-emerald-950/80 animate-slide-up"
        style={{ borderTopColor: ruleObj.color }}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            setSelectedTajweedRule(null);
            setSelectedSegment(null);
          }}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg font-bold shadow-md"
            style={{ backgroundColor: `${ruleObj.color}20`, color: ruleObj.color, border: `1px solid ${ruleObj.color}50` }}
          >
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-100 font-syne">{ruleObj.name}</h3>
              <span className="font-quran text-lg font-bold" style={{ color: ruleObj.color }}>{ruleObj.arabicName}</span>
            </div>
            <span className="text-[11px] text-slate-400">Authenticated Tajweed Rule</span>
          </div>
        </div>

        {/* Highlighted text example if triggered from Quran reader */}
        {selectedSegment && (
          <div className="mt-3.5 p-3 rounded-2xl bg-[#080d19] border border-white/[0.08] flex items-center justify-between">
            <div className="text-xs text-slate-400">Selected Quran Segment:</div>
            <div className="font-quran text-xl text-amber-200" dir="rtl">
              {selectedSegment.text}
            </div>
          </div>
        )}

        {/* Description & Application */}
        <div className="mt-3.5 space-y-2 text-xs text-slate-300">
          <p className="leading-relaxed bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.04]">
            {ruleObj.description}
          </p>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.05]">
              <span className="text-slate-400 block font-medium">Duration:</span>
              <span className="text-amber-300 font-semibold">{ruleObj.duration}</span>
            </div>
            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.05]">
              <span className="text-slate-400 block font-medium">Makhraj:</span>
              <span className="text-emerald-300 font-semibold">{ruleObj.makhraj}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons: Listen | Practice | Learn More */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/[0.08]">
          <button
            onClick={handlePlaySample}
            className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-slate-200 transition-colors border border-white/[0.08]"
          >
            <Headphones className="w-3.5 h-3.5 text-emerald-400" />
            <span>Listen</span>
          </button>

          <button
            onClick={handlePracticeMic}
            className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-xs font-semibold text-white shadow-md shadow-emerald-950 transition-all"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Practice</span>
          </button>

          <button
            onClick={handleLearnMore}
            className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold text-amber-300 border border-amber-500/30 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Learn More</span>
          </button>
        </div>
      </div>
    </div>
  );
}
