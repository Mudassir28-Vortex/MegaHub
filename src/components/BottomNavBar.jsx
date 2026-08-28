import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { 
  Home, 
  BookOpen, 
  Sparkles, 
  Brain, 
  Bot, 
  GraduationCap, 
  Moon, 
  Settings, 
  Flame, 
  BarChart2,
  MoreHorizontal,
  X
} from 'lucide-react';

export function BottomNavBar() {
  const { 
    activeTab, 
    setActiveTab, 
    streakCount, 
    gems,
    setReaderMode,
    setIsStreakModalOpen,
    setIsProgressModalOpen,
    showToast
  } = useNoor();

  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  // Mobile Core 5 Tabs as requested: Home, Quran, Tajweed, Hifz, AI Coach + More
  const coreMobileTabs = [
    { 
      id: 'home', 
      label: 'Home', 
      icon: Home, 
      action: () => { 
        setActiveTab('home'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'quran', 
      label: 'Quran', 
      icon: BookOpen, 
      action: () => { 
        setActiveTab('quran'); 
        setReaderMode('15line'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'tajweed', 
      label: 'Tajweed', 
      icon: Sparkles, 
      action: () => { 
        setActiveTab('tajweed'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'hifz', 
      label: 'Hifz', 
      icon: Brain, 
      action: () => { 
        setActiveTab('hifz'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'aiCoach', 
      label: 'AI Coach', 
      icon: Bot, 
      action: () => { 
        setActiveTab('aiCoach'); 
        setIsMoreMenuOpen(false); 
      } 
    },
  ];

  // Secondary sections in "More" Menu
  const moreSections = [
    { 
      id: 'reciters', 
      label: 'Quran Reciters Catalog', 
      desc: '18+ Authentic Qaris, Murattal & Mujawwad',
      icon: BookOpen, 
      action: () => { 
        setActiveTab('reciters'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'learn', 
      label: 'Learning Pathways & Stories', 
      desc: 'Noorani Qaida, 15-Line, & Prophetic Stories',
      icon: GraduationCap, 
      action: () => { 
        setActiveTab('learn'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'deen', 
      label: 'Deen & Prayer Times', 
      desc: 'Salah Schedules, Qibla, & Prophetic Duas',
      icon: Moon, 
      action: () => { 
        setActiveTab('deen'); 
        setIsMoreMenuOpen(false); 
      } 
    },
    { 
      id: 'settings', 
      label: 'Settings & Preferences', 
      desc: 'Languages, Reciters, Audio Speeds, Themes',
      icon: Settings, 
      action: () => { 
        setActiveTab('settings'); 
        setIsMoreMenuOpen(false); 
      } 
    },
  ];

  return (
    <>
      {/* Mobile "More" Drawer / Popover */}
      {isMoreMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex flex-col justify-end xl:hidden animate-fade-in">
          <div className="bg-[#0b101e] border-t border-white/[0.1] rounded-t-3xl p-5 shadow-2xl space-y-4 animate-slide-up">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <span className="text-sm font-bold text-slate-200 font-syne">More NOOR AI Sections</span>
              <button 
                onClick={() => setIsMoreMenuOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/[0.08] text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {moreSections.map((sec) => {
                const Icon = sec.icon;
                const isCurrent = activeTab === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={sec.action}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      isCurrent 
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40' 
                        : 'bg-[#090f1d] hover:bg-[#121c32] text-slate-300 border-white/[0.06]'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-white/[0.05] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold font-syne">{sec.label}</h4>
                      <p className="text-[10px] text-slate-400">{sec.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Bar */}
      <footer className="w-full bg-[#080d19]/95 backdrop-blur-xl border-t border-white/[0.08] px-3 sm:px-6 py-2 z-40 select-none">
        <div className="max-w-[1750px] mx-auto flex items-center justify-between gap-2">
          
          {/* Navigation Tabs (Mobile 5 + More / Desktop full bar) */}
          <div className="flex items-center justify-between w-full xl:w-auto gap-1 sm:gap-2">
            {coreMobileTabs.map((btn) => {
              const Icon = btn.icon;
              const isActive = activeTab === btn.id;
              return (
                <button
                  key={btn.id}
                  id={`bottom-nav-${btn.id}`}
                  onClick={btn.action}
                  className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500/25 to-teal-500/20 text-emerald-300 border border-emerald-400/40 shadow-sm shadow-emerald-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 sm:w-3.5 sm:h-3.5 ${isActive ? 'text-emerald-300' : 'text-slate-400'}`} />
                  <span>{btn.label}</span>
                </button>
              );
            })}

            {/* Mobile "More" Button */}
            <button
              onClick={() => setIsMoreMenuOpen(true)}
              className="flex flex-col sm:flex-row items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent cursor-pointer xl:hidden"
            >
              <MoreHorizontal className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-slate-400" />
              <span>More</span>
            </button>
          </div>

          {/* Desktop Right Stats: 12 Day Streak & My Progress */}
          <div className="hidden xl:flex items-center gap-2.5 flex-shrink-0">
            
            {/* Day Streak Button */}
            <button
              id="streak-btn"
              onClick={() => setIsStreakModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/10 hover:from-amber-500/30 hover:to-orange-500/20 border border-amber-500/30 text-amber-200 text-xs font-bold transition-all shadow-sm shadow-amber-950/40 cursor-pointer"
              title="View Streak Milestones"
            >
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-bounce" />
              <span>{streakCount} Day Streak</span>
            </button>

            {/* My Progress Button */}
            <button
              id="my-progress-btn"
              onClick={() => setIsProgressModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600/30 to-teal-600/20 hover:from-emerald-600/40 hover:to-teal-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-all shadow-sm shadow-emerald-950/40 cursor-pointer"
              title="View Detailed Analytics"
            >
              <BarChart2 className="w-4 h-4 text-emerald-400" />
              <span>My Progress</span>
            </button>

          </div>

        </div>
      </footer>
    </>
  );
}

