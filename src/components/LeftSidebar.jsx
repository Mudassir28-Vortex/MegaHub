import React from 'react';
import { 
  Plus, 
  Home, 
  Compass, 
  FolderOpen, 
  Wand2, 
  Image as ImageIcon, 
  Video, 
  Code2, 
  PenLine, 
  Mic, 
  Clock, 
  MessageSquare, 
  Crown, 
  ArrowRight,
  ChevronRight,
  X,
  Sparkles
} from 'lucide-react';
import { MegaHubRibbonLogo } from './MegaHubRibbonLogo';

export const LeftSidebar = ({ 
  activeNav = 'home',
  onSelectNav,
  onNewChat,
  onSelectRecentChat,
  onOpenUpgrade,
  onOpenSettings,
  mobileOpen = false,
  onCloseMobile,
  recentChats = []
}) => {
  const defaultRecent = [
    { id: 'recent-1', title: 'Create a modern landing page', time: '2m ago' },
    { id: 'recent-2', title: 'Explain quantum computing', time: '1h ago' },
    { id: 'recent-3', title: 'Python code help', time: 'Yesterday' },
    { id: 'recent-4', title: 'AI logo design ideas', time: '2d ago' },
  ];

  const displayRecents = recentChats.length > 0 ? recentChats.slice(0, 5) : defaultRecent;

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'library', label: 'Library', icon: FolderOpen },
    { id: 'tools', label: 'AI Tools', icon: Wand2 },
    { id: 'image', label: 'Image Studio', icon: ImageIcon },
    { id: 'video', label: 'Video Studio', icon: Video },
    { id: 'code', label: 'Code Assistant', icon: Code2 },
    { id: 'write', label: 'Write & Edit', icon: PenLine },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Fixed Sidebar Container (~270px width) */}
      <aside className={`
        fixed lg:sticky top-0 left-0 bottom-0 z-50
        w-[272px] h-screen shrink-0
        flex flex-col justify-between
        bg-[#090e24] lg:bg-[#070b1e]/95 backdrop-blur-2xl
        border-r border-white/[0.07] shadow-2xl lg:shadow-none
        transition-transform duration-300 select-none
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* TOP SECTION: Logo, New Chat, Nav & Recents */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar">
          
          {/* 1. BRAND LOGO: MegaHub AI */}
          <div className="flex items-center justify-between px-2 pt-1 pb-1">
            <div 
              onClick={() => onSelectNav && onSelectNav('home')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <MegaHubRibbonLogo size="sm" glow={true} />
              <div className="flex items-center">
                <span className="font-bold text-[19px] tracking-tight text-white font-sans">
                  MegaHub
                </span>
                <span className="font-bold text-[19px] ml-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 font-sans">
                  AI
                </span>
              </div>
            </div>

            {/* Mobile close button */}
            <button
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2. LARGE GRADIENT + NEW CHAT BUTTON */}
          <div className="pt-1">
            <button
              onClick={() => {
                if (onNewChat) onNewChat();
                if (onCloseMobile) onCloseMobile();
              }}
              className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-semibold text-sm shadow-lg shadow-purple-600/30 hover:shadow-purple-500/50 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-white/10"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>New Chat</span>
            </button>
          </div>

          {/* 3. MAIN NAVIGATION LIST */}
          <nav className="space-y-1 pt-1">
            {NAV_ITEMS.map((item) => {
              const IconComp = item.icon;
              const isActive = activeNav === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (onSelectNav) onSelectNav(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600/30 via-indigo-600/30 to-pink-600/20 text-white font-semibold border border-purple-500/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <IconComp className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? 'text-purple-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* 4. RECENT CHATS LIST */}
          <div className="pt-3 border-t border-white/[0.06]">
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-xs font-semibold text-slate-400">Recent Chats</span>
              <button 
                onClick={() => onSelectNav && onSelectNav('history')}
                className="text-[11px] font-medium text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
              >
                See all
              </button>
            </div>

            <div className="space-y-0.5">
              {displayRecents.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    if (onSelectRecentChat) onSelectRecentChat(chat);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs text-slate-300 hover:text-white hover:bg-white/[0.05] transition-colors group cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-400 flex-shrink-0" />
                  <span className="truncate flex-1">{chat.title}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION: Upgrade to Pro Card + AI Usage + User Profile */}
        <div className="p-3.5 border-t border-white/[0.07] bg-[#060919]/90 space-y-3">
          
          {/* Upgrade Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-950/50 via-[#0d1533] to-purple-950/40 border border-purple-500/25 relative overflow-hidden shadow-lg group">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/10 rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-amber-400 via-purple-500 to-pink-500 p-0.5 flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-[#090e24] rounded-[10px] flex items-center justify-center">
                  <Crown className="w-3.5 h-3.5 text-amber-300" />
                </div>
              </div>
              <span className="text-xs font-bold text-white tracking-tight">Upgrade to Pro</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-snug mb-3">
              Unlock more power and premium models.
            </p>

            <button
              onClick={() => {
                if (onOpenUpgrade) onOpenUpgrade();
                if (onCloseMobile) onCloseMobile();
              }}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:from-purple-500 hover:via-indigo-500 hover:to-pink-500 text-white text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-purple-600/30"
            >
              <span>Upgrade Now</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* AI Usage */}
          <div className="px-1 pt-1">
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="font-semibold text-slate-300">AI Usage</span>
              <span className="text-slate-400 font-medium">32% used</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" 
                style={{ width: '32%' }} 
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-1">320 / 1000 credits</div>
          </div>

          {/* User Profile Footer */}
          <div 
            onClick={() => {
              if (onOpenSettings) onOpenSettings();
              if (onCloseMobile) onCloseMobile();
            }}
            className="pt-2 border-t border-white/[0.06] flex items-center justify-between px-1 cursor-pointer hover:opacity-90 transition-opacity"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-600 p-[1.5px] shadow-sm flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#090e24] flex items-center justify-center">
                  <span className="font-bold text-xs text-white">N</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-white leading-tight">NovaUser</span>
                <span className="text-[10px] text-slate-400 leading-tight">Free Plan</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>

        </div>

      </aside>
    </>
  );
};

export default LeftSidebar;
