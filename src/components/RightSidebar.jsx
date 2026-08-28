import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { 
  Bot, 
  Sparkles, 
  Mic, 
  Brain, 
  Globe2, 
  BookText, 
  HelpCircle, 
  MessageSquare, 
  Volume2, 
  Share2, 
  Copy, 
  Check, 
  ChevronRight,
  Quote
} from 'lucide-react';

export function RightSidebar() {
  const {
    dailyReminder,
    setIsAiCoachModalOpen,
    setIsRecitationCheckModalOpen,
    setIsTajweedModalOpen,
    setIsHifzModalOpen,
    setIsTranslateModalOpen,
    setIsWordByWordModalOpen,
    setIsAskIslamicAiModalOpen,
    setReaderMode,
    setActiveTab,
    setActive15LinePage,
    showToast
  } = useNoor();

  const [copied, setCopied] = useState(false);

  const handleCopyReminder = () => {
    const text = `${dailyReminder.arabic}\n${dailyReminder.urdu}\n"${dailyReminder.english}" — ${dailyReminder.source}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast("Daily Deen Reminder copied to clipboard", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlayReminderAudio = () => {
    const audio = new Audio(dailyReminder.audioUrl);
    audio.play().catch(() => {});
    showToast(`Reciting: ${dailyReminder.source}`, "info");
  };

  // Smart Tools List
  const smartTools = [
    {
      id: '15line',
      title: '15-Line Quran',
      subtitle: 'Madrasah Standard',
      icon: BookText,
      iconColor: 'text-amber-400',
      bgColor: 'from-amber-500/10 to-orange-500/5',
      borderColor: 'border-amber-500/20 hover:border-amber-400/50',
      action: () => {
        setActiveTab('quran');
        setReaderMode('15line');
        setActive15LinePage(16);
        showToast("Switched to 15-Line Quran Page 16", "success");
      }
    },
    {
      id: 'qaida',
      title: 'Noorani Qaida',
      subtitle: '31 Tajweed Pages',
      icon: Sparkles,
      iconColor: 'text-emerald-400',
      bgColor: 'from-emerald-500/10 to-teal-500/5',
      borderColor: 'border-emerald-500/20 hover:border-emerald-400/50',
      action: () => {
        setActiveTab('quran');
        setReaderMode('qaida');
        showToast("Opened Color-Coded Noorani Qaida", "success");
      }
    },
    {
      id: 'tajweed',
      title: 'Tajweed Coach',
      subtitle: 'Practice & Improve',
      icon: Sparkles,
      iconColor: 'text-emerald-400',
      bgColor: 'from-emerald-500/10 to-teal-500/5',
      borderColor: 'border-emerald-500/20 hover:border-emerald-400/50',
      action: () => setIsTajweedModalOpen(true)
    },
    {
      id: 'recitation',
      title: 'Recitation Check',
      subtitle: 'AI Voice Analysis',
      icon: Mic,
      iconColor: 'text-cyan-400',
      bgColor: 'from-cyan-500/10 to-blue-500/5',
      borderColor: 'border-cyan-500/20 hover:border-cyan-400/50',
      action: () => setIsRecitationCheckModalOpen(true)
    },
    {
      id: 'hifz',
      title: 'Hifz Assistant',
      subtitle: 'Memorize Smartly',
      icon: Brain,
      iconColor: 'text-purple-400',
      bgColor: 'from-purple-500/10 to-indigo-500/5',
      borderColor: 'border-purple-500/20 hover:border-purple-400/50',
      action: () => setIsHifzModalOpen(true)
    },
    {
      id: 'wordbyword',
      title: 'Word by Word',
      subtitle: 'Tafsir & Analysis',
      icon: BookText,
      iconColor: 'text-rose-400',
      bgColor: 'from-rose-500/10 to-orange-500/5',
      borderColor: 'border-rose-500/20 hover:border-rose-400/50',
      action: () => setIsWordByWordModalOpen(true)
    },
    {
      id: 'askai',
      title: 'Ask Islamic AI',
      subtitle: 'Any Islamic Question',
      icon: HelpCircle,
      iconColor: 'text-teal-400',
      bgColor: 'from-teal-500/10 to-emerald-500/5',
      borderColor: 'border-teal-500/20 hover:border-teal-400/50',
      action: () => setIsAiCoachModalOpen(true)
    }
  ];

  return (
    <aside className="w-full xl:w-[280px] 2xl:w-[310px] flex-shrink-0 flex flex-col gap-3.5 select-none">
      
      {/* 1. AI COACH (BETA) CARD */}
      <div className="relative overflow-hidden rounded-2xl noor-ai-card p-4 border border-purple-500/30 shadow-xl group">
        {/* Glow orb */}
        <div className="absolute -top-10 -right-10 w-28 h-28 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-purple-500/20">
          <div className="flex items-center gap-1.5">
            <span className="font-syne font-bold text-sm text-slate-100">AI Coach</span>
            <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-purple-500/30 text-purple-300 border border-purple-400/40 rounded-md">
              BETA
            </span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
        </div>

        {/* Avatar & Message */}
        <div className="flex items-center gap-3 mt-3">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-900 via-indigo-900 to-blue-900 border border-purple-400/40 p-1 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-950/60 animate-float-ai">
            <Bot className="w-7 h-7 text-purple-300" />
            <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <p className="text-xs text-slate-200 leading-snug font-medium">
            Assalamu Alaikum! I'm your AI Quran Learning Assistant. How can I help you today?
          </p>
        </div>

        {/* Action Button */}
        <button
          id="chat-ai-coach-btn"
          onClick={() => setIsAiCoachModalOpen(true)}
          className="w-full mt-3.5 py-2 px-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-md shadow-purple-950/50 flex items-center justify-center gap-2 transition-all duration-200"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Chat with AI Coach</span>
        </button>
      </div>

      {/* 2. SMART TOOLS GRID (2x3) */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold text-slate-200 tracking-wide">Smart Tools</h3>
          <span className="text-[10px] text-slate-400 font-medium">Instant AI Modules</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {smartTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                id={`smart-tool-${tool.id}`}
                onClick={tool.action}
                className={`group p-2.5 rounded-2xl bg-gradient-to-br ${tool.bgColor} noor-glass-card border ${tool.borderColor} cursor-pointer transition-all duration-200 flex flex-col justify-between h-20 shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-4 h-4 ${tool.iconColor} group-hover:scale-110 transition-transform`} />
                  <ChevronRight className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 group-hover:text-amber-200 transition-colors truncate">
                    {tool.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate">
                    {tool.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. DAILY DEEN REMINDER CARD */}
      <div className="rounded-2xl noor-gold-card p-3.5 border border-amber-500/20 relative overflow-hidden flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
          <div className="flex items-center gap-1.5">
            <Quote className="w-3.5 h-3.5 text-amber-400 rotate-180" />
            <h3 className="text-xs font-bold text-amber-300 tracking-wide">Daily Deen Reminder</h3>
          </div>
          <Quote className="w-3.5 h-3.5 text-amber-400" />
        </div>

        {/* Calligraphic Arabic / Urdu Quote */}
        <div className="my-2.5 space-y-2">
          <p className="font-quran text-lg text-amber-200 leading-relaxed text-right" dir="rtl">
            {dailyReminder.arabic}
          </p>
          <p className="text-xs text-emerald-300 font-medium text-right font-scheherazade" dir="rtl">
            {dailyReminder.urdu}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed italic">
            "{dailyReminder.english}"
          </p>
          <p className="text-[11px] font-semibold text-amber-400/90 text-right">
            — {dailyReminder.source}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 border-t border-amber-500/10 flex items-center justify-between text-xs">
          <button
            onClick={handlePlayReminderAudio}
            className="flex items-center gap-1 text-slate-300 hover:text-amber-300 transition-colors p-1"
            title="Listen to Verse Recitation"
          >
            <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px]">Listen</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyReminder}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1"
              title="Copy Reminder"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: "Daily Deen Reminder",
                    text: `${dailyReminder.arabic}\n${dailyReminder.english} (${dailyReminder.source})`,
                    url: window.location.href
                  }).catch(() => {});
                } else {
                  handleCopyReminder();
                }
              }}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors p-1"
              title="Share Reminder"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="text-[11px]">Share</span>
            </button>
          </div>
        </div>

      </div>

    </aside>
  );
}
