import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Code2, 
  AudioLines, 
  Search, 
  Sparkles, 
  Grid, 
  ArrowRight, 
  Zap, 
  Users, 
  ShieldCheck, 
  Moon,
  Sun,
  Paperclip,
  Mic,
  Send,
  Copy,
  Download,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Folder,
  Settings,
  ChevronDown,
  ChevronRight,
  Plus,
  Home,
  FileText,
  Sliders,
  Check,
  Crown,
  LayoutGrid
} from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { VortexLogo } from './VortexLogo';
import { VortexBackgroundCanvas } from './VortexBackgroundCanvas';
import { AiImageStudioModal } from './AiImageStudioModal';
import { AiVoiceStudioModal } from './AiVoiceStudioModal';
import { AiCodeStudioModal } from './AiCodeStudioModal';
import { AiSearchModal } from './AiSearchModal';
import { PricingModal } from './PricingModal';
import { FeaturesModal } from './FeaturesModal';
import { DocsModal } from './DocsModal';
import { ContactModal } from './ContactModal';
import { AuthModal } from './AuthModal';
import { SettingsModal } from './SettingsModal';
import confetti from 'canvas-confetti';

export const UnifiedTemplateView = () => {
  const {
    chats,
    activeChatId,
    selectChat,
    createNewChat,
    sendMessage,
    isStreaming,
    userProfile,
    showToast,
    setSettingsOpen
  } = useChat();

  const [activeNav, setActiveNav] = useState('Home');
  const [activeSidebarNav, setActiveSidebarNav] = useState('chat'); // 'home' | 'chat' | 'image' | 'code' | 'tools' | 'voice' | 'search' | 'files' | 'settings'
  const [activeModal, setActiveModal] = useState(null); // 'image' | 'voice' | 'code' | 'search' | 'pricing' | 'features' | 'docs' | 'contact' | 'login' | 'signup'
  const [inputMessage, setInputMessage] = useState('');
  const [searchChatsQuery, setSearchChatsQuery] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [likedMessageId, setLikedMessageId] = useState(null);
  const [dislikedMessageId, setDislikedMessageId] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const messagesEndRef = useRef(null);
  const chatScrollContainerRef = useRef(null);
  const workspaceRef = useRef(null);

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0] || null;

  // Scroll to workspace smoothly
  const handleScrollToWorkspace = () => {
    if (workspaceRef.current) {
      workspaceRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartCreating = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#06b6d4', '#ec4899', '#3b82f6']
    });
    handleScrollToWorkspace();
  };

  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    sendMessage(inputMessage);
    setInputMessage('');
    setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleCopyImage = (url) => {
    navigator.clipboard.writeText(url || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80');
    setIsCopied(true);
    showToast('Image URL copied to clipboard!', 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownloadImage = (url) => {
    const link = document.createElement('a');
    link.href = url || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80';
    link.download = 'vortexmax-futuristic-city.jpg';
    link.target = '_blank';
    link.click();
    showToast('Image download started', 'success');
  };

  const handleRegenerate = () => {
    showToast('Regenerating creative output with VortexMax AI...', 'info');
    sendMessage('Regenerate futuristic neon city with volumetric lighting');
  };

  const navItems = [
    { name: 'Home', action: () => setActiveNav('Home') },
    { name: 'Features', action: () => setActiveModal('features') },
    { name: 'AI Tools', action: () => setActiveModal('features') },
    { name: 'Pricing', action: () => setActiveModal('pricing') },
    { name: 'Docs', action: () => setActiveModal('docs') },
    { name: 'Contact', action: () => setActiveModal('contact') },
  ];

  // Filtered chats
  const filteredChats = chats.filter(c => 
    c.title.toLowerCase().includes(searchChatsQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-[#03050b] text-slate-100 font-sans selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      
      {/* ========================================================================= */}
      {/* 1. TOP NAVBAR                                                             */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-50 w-full px-4 sm:px-8 py-3.5 flex items-center justify-between backdrop-blur-xl bg-[#050814]/70 border-b border-purple-500/15">
        {/* Left: Brand Logo & Title */}
        <div 
          onClick={() => { setActiveNav('Home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <VortexLogo size="md" />
          <span className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center">
            Vortex<span className="text-purple-400 font-extrabold ml-0.5">Max</span>
            <span className="ml-1.5 text-purple-400 font-bold">AI</span>
          </span>
        </div>

        {/* Center: Nav items with active underline indicator */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveNav(item.name);
                  item.action();
                }}
                className={`relative py-1 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Login + Sign Up */}
        <div className="flex items-center gap-3 select-none">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            title="Toggle theme"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
          >
            {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            onClick={() => setActiveModal('login')}
            className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white px-2 py-1 transition-colors cursor-pointer"
          >
            Log in
          </button>

          <button
            onClick={() => setActiveModal('signup')}
            className="px-4 py-1.5 rounded-lg bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs sm:text-sm font-semibold shadow-md shadow-purple-600/30 transition-all cursor-pointer"
          >
            Sign up
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION WITH COSMIC GALAXY VORTEX BACKGROUND                     */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[580px] lg:min-h-[640px] flex flex-col justify-between overflow-hidden">
        {/* Dynamic Cosmic Swirling Galaxy Vortex Canvas */}
        <VortexBackgroundCanvas />

        {/* Hero Content Grid */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-10 pb-6 flex-1 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Left Column: Heading, Subtitle & CTAs */}
          <div className="flex-1 max-w-xl text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-[#0d1022]/80 backdrop-blur-md mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-xs font-medium text-slate-200">
                Powered by Advanced AI Models
              </span>
            </div>

            {/* Main Hero Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
              <span className="text-white">Vortex</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-400 ml-1">
                Max
              </span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                AI
              </span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-lg sm:text-xl font-bold text-slate-100 mb-3 tracking-normal">
              Your AI. Your Creativity. Your Vortex.
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-slate-300/90 mb-8 leading-relaxed max-w-lg">
              One powerful AI workspace for chatting, creating, coding, imagining and exploring.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-3.5 flex-wrap">
              <button
                onClick={handleStartCreating}
                className="px-6 py-3 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-semibold shadow-lg shadow-purple-600/35 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Start Creating <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveModal('features')}
                className="px-6 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-slate-200 hover:text-white border border-slate-700/60 text-sm font-semibold transition-all cursor-pointer backdrop-blur-md"
              >
                Explore Features
              </button>
            </div>
          </div>

          {/* Right Column: Floating Quick-Access Tools Card */}
          <div className="w-full lg:w-72 z-20">
            <div className="bg-[#0b0e1b]/80 border border-purple-500/20 backdrop-blur-xl rounded-2xl p-2.5 shadow-2xl divide-y divide-slate-800/40">
              
              {/* Tool 1: AI Chat */}
              <div
                onClick={handleScrollToWorkspace}
                className="p-2.5 rounded-xl hover:bg-purple-950/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      AI Chat
                    </div>
                    <div className="text-[11px] text-slate-400">Smart conversations</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
              </div>

              {/* Tool 2: AI Image */}
              <div
                onClick={() => setActiveModal('image')}
                className="p-2.5 rounded-xl hover:bg-purple-950/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 group-hover:text-purple-300 transition-colors">
                      AI Image
                    </div>
                    <div className="text-[11px] text-slate-400">Generate anything</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
              </div>

              {/* Tool 3: AI Code */}
              <div
                onClick={() => setActiveModal('code')}
                className="p-2.5 rounded-xl hover:bg-purple-950/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                      AI Code
                    </div>
                    <div className="text-[11px] text-slate-400">Code with AI</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
              </div>

              {/* Tool 4: AI Voice */}
              <div
                onClick={() => setActiveModal('voice')}
                className="p-2.5 rounded-xl hover:bg-purple-950/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400 group-hover:scale-105 transition-transform">
                    <AudioLines className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 group-hover:text-pink-300 transition-colors">
                      AI Voice
                    </div>
                    <div className="text-[11px] text-slate-400">Realistic voice</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
              </div>

              {/* Tool 5: AI Search */}
              <div
                onClick={() => setActiveModal('search')}
                className="p-2.5 rounded-xl hover:bg-purple-950/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 group-hover:text-blue-300 transition-colors">
                      AI Search
                    </div>
                    <div className="text-[11px] text-slate-400">Smart search</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
              </div>

              {/* Tool 6: AI Tools */}
              <div
                onClick={() => setActiveModal('features')}
                className="p-2.5 rounded-xl hover:bg-purple-950/30 transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <Grid className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                      AI Tools
                    </div>
                    <div className="text-[11px] text-slate-400">All in one place</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
              </div>

            </div>
          </div>
        </div>

        {/* Stats Horizontal Dock Bar */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-8 pb-6">
          <div className="p-3.5 rounded-2xl bg-[#090c19]/80 border border-purple-500/20 backdrop-blur-xl grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
            
            {/* Stat 1: 10M+ Users */}
            <div className="flex items-center justify-center sm:justify-start gap-3 px-3">
              <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/25">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white font-mono">10M+</div>
                <div className="text-xs text-slate-400">Users</div>
              </div>
            </div>

            {/* Stat 2: 500M+ Conversations */}
            <div className="flex items-center justify-center sm:justify-start gap-3 px-3 border-l border-slate-800/80">
              <div className="p-2 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/25">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white font-mono">500M+</div>
                <div className="text-xs text-slate-400">Conversations</div>
              </div>
            </div>

            {/* Stat 3: 99.9% Uptime */}
            <div className="flex items-center justify-center sm:justify-start gap-3 px-3 border-l border-slate-800/80">
              <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white font-mono">99.9%</div>
                <div className="text-xs text-slate-400">Uptime</div>
              </div>
            </div>

            {/* Stat 4: 50+ AI Tools */}
            <div className="flex items-center justify-center sm:justify-start gap-3 px-3 border-l border-slate-800/80">
              <div className="p-2 rounded-xl bg-pink-500/15 text-pink-400 border border-pink-500/25">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white font-mono">50+</div>
                <div className="text-xs text-slate-400">AI Tools</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE WORKSPACE DASHBOARD (EXACT 3-COLUMN TEMPLATE DESIGN)       */}
      {/* ========================================================================= */}
      <section ref={workspaceRef} className="max-w-7xl mx-auto w-full px-4 sm:px-8 pb-12 pt-4">
        
        {/* Main Dashboard Frame Container */}
        <div className="w-full bg-[#060813] border border-purple-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row h-[780px]">
          
          {/* --------------------------------------------------------------------- */}
          {/* LEFT COLUMN: Slim Sidebar Navigation + Recent Chats Drawer            */}
          {/* --------------------------------------------------------------------- */}
          <div className="w-full lg:w-80 flex border-b lg:border-b-0 lg:border-r border-slate-800/80 flex-shrink-0 bg-[#060814]">
            
            {/* Sub-column 1: Slim App Nav (Home, AI Chat, Image, Code, etc.) */}
            <div className="w-20 sm:w-24 border-r border-slate-800/80 flex flex-col justify-between py-4 px-2 items-center flex-shrink-0">
              <div className="w-full flex flex-col items-center gap-4">
                {/* Brand Logo */}
                <div 
                  onClick={() => selectChat('chat_scifi_city')}
                  className="cursor-pointer group flex flex-col items-center gap-1"
                  title="VortexMax AI"
                >
                  <VortexLogo size="sm" />
                </div>

                {/* + New Chat Button */}
                <button
                  onClick={() => createNewChat()}
                  title="New Chat (Ctrl+N)"
                  className="w-full py-2 px-1 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 flex items-center justify-center gap-1 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">New</span>
                </button>

                {/* Vertical App Icons */}
                <div className="w-full flex flex-col gap-1 mt-1">
                  {[
                    { id: 'home', label: 'Home', icon: Home, action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                    { id: 'chat', label: 'AI Chat', icon: MessageSquare, action: () => setActiveSidebarNav('chat') },
                    { id: 'image', label: 'AI Image', icon: ImageIcon, action: () => setActiveModal('image') },
                    { id: 'code', label: 'AI Code', icon: Code2, action: () => setActiveModal('code') },
                    { id: 'tools', label: 'AI Tools', icon: Grid, action: () => setActiveModal('features') },
                    { id: 'voice', label: 'AI Voice', icon: AudioLines, action: () => setActiveModal('voice') },
                    { id: 'search', label: 'AI Search', icon: Search, action: () => setActiveModal('search') },
                    { id: 'files', label: 'Files', icon: Folder, action: () => showToast('Cloud Files Storage Connected', 'info') },
                    { id: 'settings', label: 'Settings', icon: Settings, action: () => setSettingsOpen(true) },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSidebarNav === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveSidebarNav(item.id);
                          item.action();
                        }}
                        className={`w-full py-2 px-1 rounded-xl flex flex-col items-center gap-1 text-[10px] transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#7c3aed] text-white shadow-md shadow-purple-600/25 font-semibold'
                            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-[9px] truncate max-w-full">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Pro Badge & User Avatar */}
              <div className="w-full flex flex-col items-center gap-2 pt-2 border-t border-slate-800/60">
                <button
                  onClick={() => setActiveModal('pricing')}
                  className="p-2 rounded-xl bg-purple-900/30 text-purple-300 hover:text-white border border-purple-500/20"
                  title="Upgrade to Pro"
                >
                  <Crown className="w-4 h-4 text-amber-400" />
                </button>
                <img
                  src={userProfile.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                  alt="Avatar"
                  className="w-7 h-7 rounded-full object-cover border border-purple-400/40"
                />
              </div>
            </div>

            {/* Sub-column 2: Recent Chats Drawer */}
            <div className="flex-1 flex flex-col justify-between py-3 px-3 overflow-hidden bg-[#070917]">
              
              {/* Header & Search */}
              <div>
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-xs font-bold text-slate-200 tracking-wide">Recent Chats</span>
                  <button 
                    onClick={() => {}}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Search Input */}
                <div className="relative mb-3">
                  <input
                    type="text"
                    placeholder="Search chats..."
                    value={searchChatsQuery}
                    onChange={(e) => setSearchChatsQuery(e.target.value)}
                    className="w-full bg-slate-900/80 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg border border-slate-800 focus:outline-none focus:border-purple-500/50"
                  />
                </div>

                {/* Categorized Chat List */}
                <div className="space-y-4 overflow-y-auto max-h-[460px] pr-1 scrollbar-thin">
                  
                  {/* Group: Today */}
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-2 mb-1.5">
                      Today
                    </div>
                    <div className="space-y-1">
                      {filteredChats.slice(0, 4).map((chat, idx) => {
                        const isActive = chat.id === activeChatId;
                        return (
                          <div
                            key={chat.id}
                            onClick={() => selectChat(chat.id)}
                            className={`px-2.5 py-2 rounded-xl cursor-pointer transition-all text-xs flex items-center justify-between ${
                              isActive
                                ? 'bg-gradient-to-r from-purple-900/40 to-indigo-900/30 text-purple-200 border border-purple-500/30 font-medium'
                                : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0 pr-1">
                              <MessageSquare className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                              <span className="truncate">{chat.title}</span>
                            </div>
                            <span className="text-[10px] text-slate-500 flex-shrink-0">
                              {idx === 0 ? 'Just now' : idx === 1 ? '2m ago' : idx === 2 ? '10m ago' : '1h ago'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Group: Yesterday */}
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-2 mb-1.5">
                      Yesterday
                    </div>
                    <div className="space-y-1">
                      {filteredChats.slice(4).map((chat, idx) => {
                        const isActive = chat.id === activeChatId;
                        return (
                          <div
                            key={chat.id}
                            onClick={() => selectChat(chat.id)}
                            className={`px-2.5 py-2 rounded-xl cursor-pointer transition-all text-xs flex items-center justify-between ${
                              isActive
                                ? 'bg-gradient-to-r from-purple-900/40 to-indigo-900/30 text-purple-200 border border-purple-500/30 font-medium'
                                : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0 pr-1">
                              <FileText className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                              <span className="truncate">{chat.title}</span>
                            </div>
                            <span className="text-[10px] text-slate-500 flex-shrink-0">
                              {idx === 0 ? 'Yesterday' : idx === 1 ? 'Yesterday' : '2 days ago'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>

              {/* View All Chats Link */}
              <div className="pt-2 border-t border-slate-800/60 text-center">
                <button
                  onClick={() => showToast('Viewing all 50+ saved conversations', 'info')}
                  className="text-xs text-purple-400 hover:text-purple-300 font-medium cursor-pointer"
                >
                  View all chats
                </button>
              </div>

            </div>
          </div>

          {/* --------------------------------------------------------------------- */}
          {/* CENTER COLUMN: Live Interactive Chat Window with Sci-Fi City Image    */}
          {/* --------------------------------------------------------------------- */}
          <div className="flex-1 flex flex-col justify-between bg-[#04060e] relative min-w-0">
            
            {/* Chat Top Bar: Model selector + Layout Icon */}
            <div className="px-4 sm:px-6 py-3 border-b border-slate-800/80 flex items-center justify-between bg-[#060814]/80 backdrop-blur-md">
              <div className="flex items-center gap-2 cursor-pointer group">
                <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                  VortexMax AI
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => showToast('Multimodal grid layout active', 'info')}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60"
                  title="Toggle layout"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div 
              ref={chatScrollContainerRef}
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6 scrollbar-thin"
            >
              
              {/* Message 1: AI Greeting */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full flex-shrink-0">
                  <VortexLogo size="sm" />
                </div>
                <div className="bg-[#0b0e1b] border border-slate-800/80 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 shadow-sm max-w-xl">
                  Hello! I'm VortexMax AI. How can I help you today?
                </div>
              </div>

              {/* Message 2: User Prompt (Futuristic City) */}
              <div className="flex items-start justify-end gap-3">
                <div className="bg-[#7c3aed] text-white rounded-2xl px-4 py-2.5 text-xs sm:text-sm shadow-md shadow-purple-600/20 max-w-xl">
                  Create a realistic futuristic city at night, with flying cars and neon lights.
                </div>
                <img
                  src={userProfile.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                  alt="User"
                  className="w-7 h-7 rounded-full object-cover border border-purple-400/40 flex-shrink-0"
                />
              </div>

              {/* Message 3: AI Generated Sci-Fi City Image & Action Buttons */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full flex-shrink-0">
                  <VortexLogo size="sm" />
                </div>
                <div className="flex-1 max-w-2xl">
                  <div className="text-xs font-semibold text-slate-300 mb-2">
                    VortexMax AI
                  </div>

                  {/* Rendered Futuristic City Image from Template */}
                  <div className="rounded-xl overflow-hidden border border-purple-500/25 bg-slate-900 shadow-2xl relative group mb-2.5">
                    <img
                      src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80"
                      alt="Realistic Futuristic City at Night"
                      className="w-full h-64 sm:h-80 md:h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Interactive Action Buttons */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => handleCopyImage('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80')}
                      className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>

                    <button
                      onClick={() => handleDownloadImage('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80')}
                      className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </button>

                    <button
                      onClick={() => {
                        setLikedMessageId('msg_city');
                        showToast('Thank you for your feedback!', 'success');
                      }}
                      className={`px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer ${
                        likedMessageId === 'msg_city' ? 'text-emerald-400 border-emerald-500/40' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>Like</span>
                    </button>

                    <button
                      onClick={() => {
                        setDislikedMessageId('msg_city');
                        showToast('Feedback noted.', 'info');
                      }}
                      className={`px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer ${
                        dislikedMessageId === 'msg_city' ? 'text-rose-400 border-rose-500/40' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <ThumbsDown className="w-3 h-3" />
                      <span>Dislike</span>
                    </button>

                    <button
                      onClick={handleRegenerate}
                      className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Regenerate</span>
                    </button>
                  </div>

                </div>
              </div>

              {/* Dynamic appended messages from activeChat if any */}
              {activeChat && activeChat.messages && activeChat.messages.slice(3).map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
                >
                  {msg.role !== 'user' && (
                    <div className="w-7 h-7 rounded-full flex-shrink-0">
                      <VortexLogo size="sm" />
                    </div>
                  )}
                  <div className={`rounded-2xl px-4 py-2.5 text-xs sm:text-sm max-w-xl ${
                    msg.role === 'user' 
                      ? 'bg-[#7c3aed] text-white shadow-md shadow-purple-600/20' 
                      : 'bg-[#0b0e1b] border border-slate-800/80 text-slate-200'
                  }`}>
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <img
                      src={userProfile.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                      alt="User"
                      className="w-7 h-7 rounded-full object-cover border border-purple-400/40 flex-shrink-0"
                    />
                  )}
                </div>
              ))}

              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Input Box */}
            <div className="p-4 border-t border-slate-800/80 bg-[#060814]/90 backdrop-blur-md">
              <form 
                onSubmit={handleSendMessage}
                className="relative flex items-center bg-[#0b0e1b] border border-purple-500/30 rounded-full px-4 py-2.5 shadow-lg focus-within:border-purple-400 transition-colors"
              >
                <input
                  type="text"
                  placeholder="Message VortexMax AI..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none pr-3"
                />

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveModal('image')}
                    title="Attach file / Image"
                    className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveModal('voice')}
                    title="Voice input"
                    className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                  </button>

                  <button
                    type="submit"
                    className="w-8 h-8 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white flex items-center justify-center shadow-md shadow-purple-600/30 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>

          </div>

          {/* --------------------------------------------------------------------- */}
          {/* RIGHT COLUMN: Pro Upgrade, Tools List & Usage This Month Donut        */}
          {/* --------------------------------------------------------------------- */}
          <div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-slate-800/80 p-4 flex flex-col justify-between bg-[#070917] overflow-y-auto space-y-4">
            
            {/* Card 1: VortexMax AI Pro Upgrade Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-b from-[#15102a] to-[#0d0d1e] border border-purple-500/30 shadow-lg relative overflow-hidden">
              <div className="flex items-center gap-2 mb-1.5">
                <Crown className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white">VortexMax AI Pro</span>
              </div>
              <p className="text-[11px] text-slate-300 mb-3 leading-relaxed">
                Unlock unlimited access to all AI models and features.
              </p>
              <button
                onClick={() => setActiveModal('pricing')}
                className="w-full py-2 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-all cursor-pointer"
              >
                Upgrade Now
              </button>
            </div>

            {/* Card 2: Tools List */}
            <div className="p-3.5 rounded-2xl bg-[#0b0e1b] border border-slate-800/80 shadow-sm">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold text-slate-200">Tools</span>
                <button 
                  onClick={() => setActiveModal('features')}
                  className="text-[10px] text-purple-400 hover:text-purple-300 font-medium"
                >
                  View all
                </button>
              </div>

              <div className="space-y-1.5">
                {[
                  { name: 'AI Image Generator', icon: ImageIcon, color: 'bg-blue-500/15 text-blue-400 border-blue-500/30', action: () => setActiveModal('image') },
                  { name: 'AI Code Assistant', icon: Code2, color: 'bg-pink-500/15 text-pink-400 border-pink-500/30', action: () => setActiveModal('code') },
                  { name: 'AI Voice Generator', icon: AudioLines, color: 'bg-purple-500/15 text-purple-400 border-purple-500/30', action: () => setActiveModal('voice') },
                  { name: 'AI PDF Summarizer', icon: FileText, color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30', action: () => setActiveModal('features') },
                  { name: 'AI Web Search', icon: Search, color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30', action: () => setActiveModal('search') },
                  { name: 'AI File Analyzer', icon: Sliders, color: 'bg-violet-500/15 text-violet-400 border-violet-500/30', action: () => setActiveModal('features') },
                ].map((tool, idx) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={idx}
                      onClick={tool.action}
                      className="p-2 rounded-xl hover:bg-slate-800/50 transition-all cursor-pointer group flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg ${tool.color} border flex items-center justify-center`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-300 group-hover:text-white transition-colors">
                          {tool.name}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Card 3: Usage This Month Donut */}
            <div className="p-3.5 rounded-2xl bg-[#0b0e1b] border border-slate-800/80 shadow-sm">
              <div className="text-xs font-bold text-slate-200 mb-3 px-1">
                Usage This Month
              </div>

              <div className="flex items-center gap-4 mb-3 px-1">
                {/* Donut SVG */}
                <div className="relative w-14 h-14 flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-800"
                      strokeWidth="3.8"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-purple-500"
                      strokeDasharray="73, 100"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-bold text-white font-mono leading-none">73%</span>
                    <span className="text-[8px] text-slate-400 leading-none mt-0.5">Used</span>
                  </div>
                </div>

                {/* Right side stats */}
                <div className="text-left">
                  <div className="text-[10px] text-slate-400">Messages</div>
                  <div className="text-xs font-bold text-white font-mono">
                    7,300 <span className="text-[10px] text-slate-500 font-normal">/ 10,000</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveModal('pricing')}
                className="w-full py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Manage Usage
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 4. MODALS & TOOLS STUDIOS                                                 */}
      {/* ========================================================================= */}
      <AiImageStudioModal
        isOpen={activeModal === 'image'}
        onClose={() => setActiveModal(null)}
        onSendToChat={(text) => {
          sendMessage(text);
          setActiveModal(null);
          handleScrollToWorkspace();
        }}
      />

      <AiVoiceStudioModal
        isOpen={activeModal === 'voice'}
        onClose={() => setActiveModal(null)}
      />

      <AiCodeStudioModal
        isOpen={activeModal === 'code'}
        onClose={() => setActiveModal(null)}
        onSendToChat={(text) => {
          sendMessage(text);
          setActiveModal(null);
          handleScrollToWorkspace();
        }}
      />

      <AiSearchModal
        isOpen={activeModal === 'search'}
        onClose={() => setActiveModal(null)}
        onSendToChat={(text) => {
          sendMessage(text);
          setActiveModal(null);
          handleScrollToWorkspace();
        }}
      />

      <PricingModal
        isOpen={activeModal === 'pricing'}
        onClose={() => setActiveModal(null)}
      />

      <FeaturesModal
        isOpen={activeModal === 'features'}
        onClose={() => setActiveModal(null)}
        onSelectFeature={(featureKey) => {
          if (featureKey === 'chat' || featureKey === 'workspace') handleScrollToWorkspace();
          else setActiveModal(featureKey);
        }}
      />

      <DocsModal
        isOpen={activeModal === 'docs'}
        onClose={() => setActiveModal(null)}
      />

      <ContactModal
        isOpen={activeModal === 'contact'}
        onClose={() => setActiveModal(null)}
      />

      <AuthModal
        isOpen={activeModal === 'login' || activeModal === 'signup'}
        mode={activeModal === 'signup' ? 'signup' : 'login'}
        onClose={() => setActiveModal(null)}
        onAuthSuccess={(authData) => showToast(`Welcome back, ${authData.name}!`, 'success')}
      />

      <SettingsModal />
    </div>
  );
};
