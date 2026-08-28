import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Sparkles, 
  Brain, 
  BookOpen, 
  Moon, 
  Bot, 
  ArrowRight, 
  Flame, 
  Award, 
  Play, 
  Clock, 
  GraduationCap, 
  Compass, 
  Volume2, 
  ShieldCheck, 
  ChevronRight,
  TrendingUp,
  HeartHandshake
} from 'lucide-react';

export function HomePageView() {
  const { 
    setActiveTab, 
    setReaderMode, 
    setActive15LinePage, 
    surahData, 
    streakCount, 
    dailyMinutesRead, 
    dailyGoalMinutes, 
    gems, 
    selectedCity, 
    prayerSchedule, 
    triggerAiGuideTour, 
    setIsAiCoachModalOpen, 
    setIsTajweedModalOpen, 
    setIsHifzModalOpen, 
    setIsPrayerTimesModalOpen, 
    setIsQariLibraryModalOpen,
    dailyReminder,
    showToast 
  } = useNoor();

  const progressPercent = Math.min(100, Math.round((dailyMinutesRead / dailyGoalMinutes) * 100));

  const quickFeatures = [
    {
      title: "15-Line Madrasah Quran",
      desc: "Standard South Asian & Hafizi print with ornamental gold borders & page jumping.",
      tag: "Madrasah Format",
      icon: BookOpen,
      color: "from-amber-500/20 to-orange-500/10",
      border: "border-amber-500/30 hover:border-amber-400",
      iconColor: "text-amber-400",
      action: () => {
        setActiveTab('quran');
        setReaderMode('15line');
        setActive15LinePage(16);
        showToast("Switched to 15-Line Madrasah Quran (Page 16)", "success");
      }
    },
    {
      title: "31-Page Noorani Qaida",
      desc: "Interactive Makharij and color-coded Tajweed progression from Takhti 1 to 16.",
      tag: "Foundations",
      icon: GraduationCap,
      color: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-500/30 hover:border-emerald-400",
      iconColor: "text-emerald-400",
      action: () => {
        setActiveTab('quran');
        setReaderMode('qaida');
        showToast("Switched to Color-Coded Noorani Qaida", "success");
      }
    },
    {
      title: "Tajweed Academy",
      desc: "Color-coded rules with audio samples for Ghunnah, Madd, Qalqalah, and Ikhfa.",
      tag: "Rules & Makhraj",
      icon: Sparkles,
      color: "from-sky-500/20 to-indigo-500/10",
      border: "border-sky-500/30 hover:border-sky-400",
      iconColor: "text-sky-400",
      action: () => {
        setActiveTab('tajweed');
      }
    },
    {
      title: "Smart Hifz Memorization",
      desc: "Targeted repetition intervals with hide/reveal Quran text and revision tracker.",
      tag: "Memorization",
      icon: Brain,
      color: "from-purple-500/20 to-pink-500/10",
      border: "border-purple-500/30 hover:border-purple-400",
      iconColor: "text-purple-400",
      action: () => {
        setActiveTab('hifz');
      }
    },
    {
      title: "NOOR AI Quran Coach",
      desc: "Instant guidance on Tafsir, Arabic root words, history, and learning plans.",
      tag: "AI Assistant",
      icon: Bot,
      color: "from-teal-500/20 to-emerald-500/10",
      border: "border-teal-500/30 hover:border-teal-400",
      iconColor: "text-teal-400",
      action: () => {
        setActiveTab('aiCoach');
      }
    },
    {
      title: "Worldwide Prayer Times",
      desc: `Accurate calculation for ${selectedCity.name}, Qibla direction, and Azan alerts.`,
      tag: "Daily Deen",
      icon: Moon,
      color: "from-indigo-500/20 to-blue-500/10",
      border: "border-indigo-500/30 hover:border-indigo-400",
      iconColor: "text-indigo-400",
      action: () => {
        setActiveTab('deen');
      }
    }
  ];

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* 1. HERO BANNER */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0d1629] via-[#091122] to-[#070b16] border border-white/[0.08] p-6 lg:p-8 shadow-2xl">
        
        {/* Glow Spheres */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 left-1/3 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Futuristic Islamic Quran Learning Platform</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-100 font-syne tracking-tight mb-2">
              Welcome back to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-400">NOOR AI</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-outfit mb-5">
              Read authentic 15-Line Madrasah Quran, master Tajweed with color-coded rules, train with verified Qari recitations, and accelerate your Hifz journey.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                id="hero-read-quran-btn"
                onClick={() => {
                  setActiveTab('quran');
                  setReaderMode('15line');
                  setActive15LinePage(16);
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/25 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open 15-Line Quran</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-voice-guide-btn"
                onClick={triggerAiGuideTour}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] text-slate-200 font-semibold text-sm transition-all cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-emerald-400" />
                <span>Audio Guide Tour</span>
              </button>

              <button
                id="hero-qari-btn"
                onClick={() => setIsQariLibraryModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-200 font-semibold text-sm transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>9 Verified Qaris</span>
              </button>
            </div>
          </div>

          {/* Right Streak & Today's Goal Quick Widget */}
          <div className="w-full lg:w-72 bg-[#0a1120]/80 border border-white/[0.08] rounded-2xl p-4 flex flex-col gap-3 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Deen Goal</span>
              <span className="flex items-center gap-1 text-xs font-extrabold text-amber-400 font-mono">
                <Flame className="w-3.5 h-3.5 fill-amber-400" /> {streakCount} Days
              </span>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <span className="text-2xl font-black text-slate-100 font-mono">{dailyMinutesRead}</span>
                <span className="text-xs text-slate-400"> / {dailyGoalMinutes} mins</span>
              </div>
              <span className="text-xs font-bold text-emerald-400 font-mono">{progressPercent}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
              <span>Next Prayer: <strong className="text-slate-200 font-mono">{prayerSchedule.nextPrayer || 'Asr'}</strong></span>
              <span className="text-emerald-400 font-mono font-bold">{prayerSchedule.nextPrayerTime || '04:37 PM'}</span>
            </div>
          </div>

        </div>
      </div>

      {/* 2. DAILY DEEN REMINDER CARD */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#0b1324] to-[#091122] border border-emerald-500/20 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Daily Verified Deen
              </span>
              <span className="text-xs font-mono text-slate-400">{dailyReminder.reference}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 font-medium italic">
              "{dailyReminder.text}"
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('deen')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-semibold text-slate-300 hover:text-emerald-300 transition-colors flex-shrink-0"
        >
          <span>More Reminders</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3. CORE ACADEMY & SMART MODULES GRID */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h2 className="text-lg font-bold text-slate-100 font-syne">Interactive Learning Hub</h2>
            <p className="text-xs text-slate-400 font-outfit">Explore verified tools to read, understand, recite, and memorize the Noble Quran.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                onClick={feat.action}
                className={`group rounded-2xl p-4 bg-gradient-to-br ${feat.color} border ${feat.border} hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between min-h-[160px]`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#090f1d] border border-white/[0.08] flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${feat.iconColor}`} />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 border border-white/[0.08]">
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors font-syne mb-1">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-outfit leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-semibold text-slate-300 group-hover:text-emerald-300 transition-colors">
                  <span>Open Section</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
