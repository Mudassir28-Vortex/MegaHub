import React, { useState } from 'react';
import { 
  Sparkles, 
  Zap, 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  MoreHorizontal, 
  Menu,
  Check,
  ShieldCheck,
  Cpu,
  Flame,
  Brain,
  Image as ImageIcon
} from 'lucide-react';
import { useChat } from '../context/ChatContext';

export const TopNavBar = ({ 
  selectedModel,
  onSelectModel,
  onOpenSearch,
  onOpenNotifications,
  onToggleSidebar,
  onOpenSettings
}) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showMoreModels, setShowMoreModels] = useState(false);
  const { settings, setModel } = useChat();

  const currentModel = selectedModel || settings.selectedModel || 'gemini-3.8-flash';

  const MODELS = [
    {
      id: 'gemini-3.8-flash',
      name: 'MegaHub Gemini',
      badge: '★',
      icon: Sparkles,
      desc: 'Flagship multimodal reasoning with ultra-fast inference',
      highlight: true
    },
    {
      id: 'gemini-3.1-flash-lite',
      name: 'Gemini Flash',
      badge: '⚡',
      icon: Zap,
      desc: 'High speed, lightweight text & code generation',
      highlight: false
    },
    {
      id: 'gemini-3.1-pro-preview',
      name: 'Gemini Pro',
      badge: '✦',
      icon: Brain,
      desc: 'Advanced reasoning, deep logic & STEM problem solving',
      highlight: false
    },
  ];

  const EXTRA_MODELS = [
    { id: 'gemini-3.1-flash-lite-image', name: 'Nano Banana (Image)', desc: 'Fast text-to-image synthesis' },
    { id: 'gemini-3.1-flash-image', name: 'Nano Banana Pro (HD Image)', desc: 'High-fidelity 1K/2K resolution' },
    { id: 'gemini-3.8-flash-code', name: 'Code Intelligence Mode', desc: 'Syntax synthesis and automated debugging' },
  ];

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSelect = (modelId) => {
    if (onSelectModel) {
      onSelectModel(modelId);
    }
    if (setModel) {
      setModel(modelId);
    }
  };

  return (
    <header className="h-16 px-4 sm:px-6 w-full border-b border-white/[0.07] bg-[#070b1e]/80 backdrop-blur-xl flex items-center justify-between z-30 sticky top-0 select-none">
      
      {/* LEFT: Mobile Menu Toggle & Model Selector Pills */}
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1">
        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white lg:hidden transition-colors flex-shrink-0"
          title="Open Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Model Selection Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {MODELS.map((model) => {
            const isSelected = currentModel === model.id;
            const Icon = model.icon;
            return (
              <button
                key={model.id}
                onClick={() => handleSelect(model.id)}
                className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600/30 via-indigo-600/30 to-purple-600/30 text-indigo-200 border border-indigo-400/50 shadow-md shadow-indigo-600/20'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{model.name}</span>
              </button>
            );
          })}

          {/* More Models Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowMoreModels(!showMoreModels)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] transition-all cursor-pointer ${
                showMoreModels ? 'border-indigo-400/40 text-white' : ''
              }`}
            >
              <MoreHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">More</span>
            </button>

            {/* Dropdown Menu */}
            {showMoreModels && (
              <div 
                className="absolute left-0 mt-2 w-64 rounded-2xl bg-[#090f28] border border-white/10 shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-2xl"
                onMouseLeave={() => setShowMoreModels(false)}
              >
                <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-400 font-bold border-b border-white/[0.06]">
                  Available Google AI Engines
                </div>
                <div className="mt-1 space-y-0.5">
                  {EXTRA_MODELS.map((em) => (
                    <button
                      key={em.id}
                      onClick={() => {
                        handleSelect(em.id);
                        setShowMoreModels(false);
                      }}
                      className="w-full text-left p-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-300 hover:text-white flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="font-semibold block">{em.name}</span>
                        <span className="text-[10px] text-slate-400">{em.desc}</span>
                      </div>
                      <Check className={`w-3.5 h-3.5 text-indigo-400 opacity-0 group-hover:opacity-100 ${currentModel === em.id ? 'opacity-100' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: Search, Theme, Notifications & User Avatar */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Search */}
        <button
          onClick={onOpenSearch}
          className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          title="Search anything (Ctrl+K)"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-slate-400 hover:text-amber-300 hover:bg-white/[0.06] transition-colors cursor-pointer"
          title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 ring-2 ring-[#070b1e]" />
        </button>

        {/* User Avatar with "N" on vibrant gradient */}
        <div 
          onClick={onOpenSettings}
          className="ml-1 cursor-pointer group"
          title="Account Profile & Settings"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-[1.5px] shadow-md shadow-indigo-600/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-[#080d24] group-hover:bg-transparent transition-colors flex items-center justify-center">
              <span className="font-bold text-xs text-white">N</span>
            </div>
          </div>
        </div>
      </div>

    </header>
  );
};

export default TopNavBar;
