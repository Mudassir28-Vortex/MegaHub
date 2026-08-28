import React, { useState } from 'react';
import { useNoor } from '../context/NoorContext';
import { NoorLogo } from './NoorLogo';
import { 
  Home,
  BookOpen, 
  Sparkles, 
  Brain, 
  GraduationCap, 
  Moon, 
  Bot, 
  Search, 
  Globe, 
  Bell, 
  ChevronDown, 
  Check,
  Settings,
  Radio,
  X
} from 'lucide-react';

export function NoorTopNav() {
  const { 
    activeTab, 
    setActiveTab, 
    language, 
    setLanguage, 
    languages, 
    setIsSurahListDrawerOpen,
    readerMode,
    setReaderMode,
    setActive15LinePage,
    setActiveQaidaPage,
    setActiveReciterProfileId,
    showToast
  } = useNoor();

  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { 
      id: 'home', 
      label: 'Home', 
      icon: Home, 
      action: () => { 
        setActiveTab('home'); 
        showToast("Switched to Home Overview", "info");
      } 
    },
    { 
      id: 'quran', 
      label: 'Quran', 
      icon: BookOpen, 
      badge: '15-Line', 
      action: () => { 
        setActiveTab('quran'); 
        setReaderMode('15line'); 
        showToast("Switched to 15-Line Madrasah Quran", "info");
      } 
    },
    { 
      id: 'reciters', 
      label: 'Reciters', 
      icon: Radio, 
      action: () => { 
        setActiveTab('reciters'); 
        setActiveReciterProfileId(null);
        showToast("Opened Quran Reciters Catalog", "info");
      } 
    },
    { 
      id: 'tajweed', 
      label: 'Tajweed', 
      icon: Sparkles, 
      badge: 'Rules & Audio', 
      action: () => { 
        setActiveTab('tajweed'); 
        showToast("Opened Tajweed Academy", "info");
      } 
    },
    { 
      id: 'hifz', 
      label: 'Hifz', 
      icon: Brain, 
      action: () => { 
        setActiveTab('hifz'); 
        showToast("Opened Hifz Memorization Studio", "info");
      } 
    },
    { 
      id: 'learn', 
      label: 'Learn', 
      icon: GraduationCap, 
      action: () => { 
        setActiveTab('learn'); 
        showToast("Opened Learning Pathways & Stories", "info");
      } 
    },
    { 
      id: 'deen', 
      label: 'Deen', 
      icon: Moon, 
      action: () => { 
        setActiveTab('deen'); 
        showToast("Opened Daily Deen & Salah Times", "info");
      } 
    },
    { 
      id: 'aiCoach', 
      label: 'AI Coach', 
      icon: Bot, 
      badge: 'AI Guide',
      action: () => { 
        setActiveTab('aiCoach'); 
        showToast("Connected to NOOR AI Coach", "info");
      } 
    },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      showToast(`Searching for "${searchQuery}" in verified Quran corpus...`, 'info');
      setIsSurahListDrawerOpen(true);
    } else {
      setIsSurahListDrawerOpen(true);
    }
  };

  const currentLangObj = languages.find(l => l.code === language) || languages[0];

  return (
    <header className="w-full bg-[#090e1c]/90 backdrop-blur-xl border-b border-white/[0.08] sticky top-0 z-40 px-4 lg:px-6 py-2.5 transition-all">
      <div className="max-w-[1750px] mx-auto flex items-center justify-between gap-4">
        
        {/* LEFT: Logo & Brand */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-4 cursor-pointer"
        >
          <NoorLogo size="md" />
        </div>

        {/* CENTER: Navigation Bar */}
        <nav className="hidden xl:flex items-center gap-1.5 bg-[#0d1527]/80 p-1.5 rounded-2xl border border-white/[0.06] shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={item.action}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-amber-500/10 text-amber-200 border border-amber-400/40 shadow-sm shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400/40">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* RIGHT: Search, Language, Notifications, Settings, Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
            <div className="flex items-center bg-[#0d1424] hover:bg-[#121c32] focus-within:bg-[#121c32] border border-white/[0.1] focus-within:border-emerald-500/50 rounded-xl px-3 py-1.5 text-xs text-slate-200 w-48 lg:w-60 transition-all shadow-inner">
              <Search className="w-3.5 h-3.5 text-slate-400 mr-2 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search Surah / Ayah / Topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-xs text-slate-200 placeholder-slate-500 w-full"
              />
              <kbd className="hidden lg:inline-block text-[9px] font-mono text-slate-500 bg-white/[0.05] px-1.5 py-0.5 rounded border border-white/[0.08]">
                ⌘K
              </kbd>
            </div>
          </form>

          {/* Quick Surah Catalog Drawer Button */}
          <button
            onClick={() => setIsSurahListDrawerOpen(true)}
            title="Browse All 114 Surahs"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden lg:inline">Surahs</span>
          </button>

          {/* Language Selector 🌐 */}
          <div className="relative">
            <button
              id="lang-selector-btn"
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0d1424] hover:bg-[#141f38] border border-white/[0.1] text-xs text-slate-200 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline font-medium">{currentLangObj.flag} {currentLangObj.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isLangDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#0d1527] border border-emerald-500/20 rounded-2xl shadow-2xl shadow-black/80 py-1.5 z-50 animate-slide-up">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 border-b border-white/[0.06]">
                  Select Language
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code);
                        setIsLangDropdownOpen(false);
                        showToast(`Language set to ${l.name}`, 'info');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-white/[0.06] transition-colors cursor-pointer ${
                        language === l.code ? 'text-emerald-400 font-semibold bg-emerald-500/10' : 'text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span>{l.nativeName}</span>
                      </span>
                      {language === l.code && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Notifications 🔔 */}
          <div className="relative">
            <button
              id="notifications-btn"
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="relative p-2 rounded-xl bg-[#0d1424] hover:bg-[#141f38] border border-white/[0.1] text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-[#070a13] animate-pulse" />
            </button>

            {isNotificationOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-[#0d1527] border border-amber-500/20 rounded-2xl shadow-2xl shadow-black/80 p-3 z-50 animate-slide-up">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <span className="text-xs font-bold text-amber-300">Daily Deen Alerts</span>
                  <button 
                    onClick={() => setIsNotificationOpen(false)}
                    className="text-[10px] text-slate-400 hover:text-white"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-2 mt-2">
                  <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                    <p className="font-semibold text-amber-200">Asr Prayer Approaching</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">Asr is scheduled at 04:37 PM.</p>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                    <p className="font-semibold text-emerald-200">🔥 12-Day Streak Maintained</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">You recited Surah Al-Fatihah today. Keep it up!</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Settings Page Button ⚙️ */}
          <button
            id="settings-page-btn"
            onClick={() => setActiveTab('settings')}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-sm shadow-emerald-950'
                : 'bg-[#0d1424] hover:bg-[#141f38] border-white/[0.1] text-slate-300 hover:text-emerald-300'
            }`}
            title="Application Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* User Profile */}
          <div 
            onClick={() => setActiveTab('settings')}
            className="flex items-center gap-2 pl-1.5 border-l border-white/[0.08] cursor-pointer hover:opacity-90 transition-opacity"
            title="Profile & Account Settings"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-amber-500 p-[1.5px] shadow-sm">
                <div className="w-full h-full rounded-xl bg-[#0d1424] flex items-center justify-center text-xs font-bold text-amber-300">
                  A
                </div>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#070a13]" />
            </div>
            <div className="hidden md:flex flex-col">
              <span className="text-[10px] text-slate-400 font-medium leading-none">Assalamu Alaikum</span>
              <span className="text-xs font-bold text-slate-100 leading-tight">Abdullah</span>
            </div>
          </div>

        </div>
      </div>

      {/* MOBILE / TABLET HORIZONTAL SECTION TABS RIBBON */}
      <div className="xl:hidden max-w-[1750px] mx-auto mt-2 pt-2 border-t border-white/[0.06] flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-top-nav-${item.id}`}
              onClick={item.action}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-amber-500/10 text-amber-200 border border-amber-400/40 shadow-sm'
                  : 'bg-[#0d1424] text-slate-300 hover:text-white border border-white/[0.06]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="text-[8px] font-extrabold px-1 py-0.2 rounded bg-emerald-500/30 text-emerald-300 border border-emerald-400/30">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}

