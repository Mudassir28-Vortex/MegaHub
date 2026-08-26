import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Search, 
  MessageSquare, 
  Pin, 
  Edit3, 
  Trash2, 
  Settings, 
  X, 
  Check,
  ShieldCheck,
  ChevronRight,
  User,
  Home,
  Image as ImageIcon,
  AudioLines,
  Code2,
  Globe
} from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { VortexLogo } from './VortexLogo';

export const Sidebar = ({ onOpenHero, onOpenTool }) => {
  const {
    chats,
    activeChatId,
    selectChat,
    createNewChat,
    deleteChat,
    renameChat,
    togglePinChat,
    sidebarOpen,
    setSidebarOpen,
    setSettingsOpen,
    userProfile,
  } = useChat();

  const [searchQuery, setSearchQuery] = useState('');
  const [editingChatId, setEditingChatId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  // Filter chats by search query
  const filteredChats = chats.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedChats = filteredChats.filter((c) => c.pinned);
  const unpinnedChats = filteredChats.filter((c) => !c.pinned);

  // Helper to categorize unpinned chats by date
  const categorizeChats = (chatList) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const categories = {
      Today: [],
      Yesterday: [],
      'Previous 7 Days': [],
      Older: [],
    };

    chatList.forEach((chat) => {
      const chatDate = new Date(chat.createdAt);
      if (chatDate.toDateString() === today.toDateString()) {
        categories.Today.push(chat);
      } else if (chatDate.toDateString() === yesterday.toDateString()) {
        categories.Yesterday.push(chat);
      } else if (chatDate >= lastWeek) {
        categories['Previous 7 Days'].push(chat);
      } else {
        categories.Older.push(chat);
      }
    });

    return categories;
  };

  const categorizedUnpinned = categorizeChats(unpinnedChats);

  const startRename = (chat, e) => {
    e.stopPropagation();
    setEditingChatId(chat.id);
    setEditingTitle(chat.title);
  };

  const confirmRename = (chatId, e) => {
    e.stopPropagation();
    renameChat(chatId, editingTitle);
    setEditingChatId(null);
  };

  const renderChatItem = (chat) => {
    const isActive = chat.id === activeChatId;
    const isEditing = chat.id === editingChatId;

    return (
      <div
        key={chat.id}
        onClick={() => selectChat(chat.id)}
        className={`group relative flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all text-xs md:text-sm ${
          isActive
            ? 'bg-gradient-to-r from-cyan-500/15 to-blue-500/10 text-cyan-300 border border-cyan-500/30 font-medium'
            : 'text-slate-400 hover:bg-dark-hover hover:text-slate-200'
        }`}
      >
        <div className="flex items-center space-x-2.5 min-w-0 flex-1 pr-2">
          <MessageSquare className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />

          {isEditing ? (
            <input
              type="text"
              value={editingTitle}
              onChange={(e) => setEditingTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && confirmRename(chat.id, e)}
              onClick={(e) => e.stopPropagation()}
              autoFocus
              className="w-full bg-dark-bg text-slate-100 px-2 py-0.5 rounded border border-cyan-500 focus:outline-none text-xs"
            />
          ) : (
            <span className="truncate">{chat.title}</span>
          )}
        </div>

        {/* Action icons on hover */}
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {isEditing ? (
            <button
              onClick={(e) => confirmRename(chat.id, e)}
              className="p-1 rounded hover:bg-dark-border text-emerald-400"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePinChat(chat.id);
                }}
                className={`p-1 rounded hover:bg-dark-border ${chat.pinned ? 'text-cyan-400' : 'text-slate-400'}`}
                title={chat.pinned ? 'Unpin Chat' : 'Pin Chat'}
              >
                <Pin className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={(e) => startRename(chat, e)}
                className="p-1 rounded hover:bg-dark-border text-slate-400 hover:text-white"
                title="Rename Chat"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChat(chat.id);
                }}
                className="p-1 rounded hover:bg-dark-border text-slate-400 hover:text-rose-400"
                title="Delete Chat"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-72 bg-dark-sidebar border-r border-dark-border flex flex-col transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-dark-border/80 bg-slate-950/40">
          <div 
            onClick={onOpenHero}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <VortexLogo size="sm" />
            <div>
              <h1 className="font-extrabold text-sm text-white group-hover:text-cyan-300 transition-colors tracking-tight flex items-center gap-1">
                VortexMax <span className="text-purple-400">AI</span>
              </h1>
              <span className="text-[10px] text-slate-500 font-mono">v4.0 Neural Workspace</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {onOpenHero && (
              <button
                onClick={onOpenHero}
                title="Back to VortexMax Hub"
                className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-dark-hover transition-colors"
              >
                <Home className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-dark-hover md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI Studio Quick Tools Bar */}
        {onOpenTool && (
          <div className="px-3 py-2 border-b border-dark-border/40 grid grid-cols-4 gap-1.5 bg-slate-950/20">
            <button
              onClick={() => onOpenTool('image')}
              title="AI Image Generator"
              className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-purple-950/40 border border-slate-800/80 hover:border-purple-500/40 flex flex-col items-center gap-1 text-[10px] text-slate-300 hover:text-purple-300 transition-all"
            >
              <ImageIcon className="w-3.5 h-3.5 text-purple-400" />
              <span>Image</span>
            </button>
            <button
              onClick={() => onOpenTool('voice')}
              title="AI Voice Synthesizer"
              className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-pink-950/40 border border-slate-800/80 hover:border-pink-500/40 flex flex-col items-center gap-1 text-[10px] text-slate-300 hover:text-pink-300 transition-all"
            >
              <AudioLines className="w-3.5 h-3.5 text-pink-400" />
              <span>Voice</span>
            </button>
            <button
              onClick={() => onOpenTool('code')}
              title="AI Code Assistant"
              className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-cyan-950/40 border border-slate-800/80 hover:border-cyan-500/40 flex flex-col items-center gap-1 text-[10px] text-slate-300 hover:text-cyan-300 transition-all"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Code</span>
            </button>
            <button
              onClick={() => onOpenTool('search')}
              title="Smart AI Search"
              className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-indigo-950/40 border border-slate-800/80 hover:border-indigo-500/40 flex flex-col items-center gap-1 text-[10px] text-slate-300 hover:text-indigo-300 transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Search</span>
            </button>
          </div>
        )}

        {/* New Chat Button & Search */}
        <div className="p-3 space-y-2 border-b border-dark-border/40">
          <button
            onClick={() => createNewChat()}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs md:text-sm flex items-center justify-between shadow-lg shadow-cyan-500/20 transition-all active:scale-[0.98]"
          >
            <div className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </div>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white/20 rounded text-white/90">
              Ctrl+N
            </kbd>
          </button>

          {/* Search history input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chat history..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-dark-card border border-dark-border/80 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>
        </div>

        {/* Scrollable Chat History List */}
        <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
          {/* Pinned section */}
          {pinnedChats.length > 0 && (
            <div>
              <div className="px-3 pb-1 text-[11px] font-semibold text-cyan-400 uppercase tracking-wider flex items-center space-x-1">
                <Pin className="w-3 h-3" />
                <span>Pinned</span>
              </div>
              <div className="space-y-0.5">{pinnedChats.map(renderChatItem)}</div>
            </div>
          )}

          {/* Grouped categories */}
          {Object.entries(categorizedUnpinned).map(([category, items]) => {
            if (items.length === 0) return null;
            return (
              <div key={category}>
                <div className="px-3 pb-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                  {category}
                </div>
                <div className="space-y-0.5">{items.map(renderChatItem)}</div>
              </div>
            );
          })}

          {filteredChats.length === 0 && (
            <div className="text-center py-8 text-slate-500 text-xs">
              No conversations found
            </div>
          )}
        </div>

        {/* Sidebar Footer: Settings & User Profile */}
        <div className="p-3 border-t border-dark-border bg-dark-bg/60 space-y-1">
          <button
            onClick={() => setSettingsOpen(true)}
            className="w-full p-2.5 rounded-xl hover:bg-dark-hover text-slate-300 hover:text-white flex items-center justify-between text-xs md:text-sm transition-colors"
          >
            <div className="flex items-center space-x-2.5">
              <Settings className="w-4 h-4 text-cyan-400" />
              <span>Settings & Preferences</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-600" />
          </button>

          {/* User Profile Card */}
          <div className="pt-2 flex items-center justify-between px-2 py-1.5 rounded-xl bg-dark-card/50 border border-dark-border/40">
            <div className="flex items-center space-x-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">{userProfile.name}</p>
                <div className="flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  <span className="text-[10px] text-cyan-400 font-medium">{userProfile.plan}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
