import React, { useState } from 'react';
import { 
  Menu, 
  Plus, 
  Trash2, 
  Download, 
  ChevronDown, 
  Sparkles, 
  Cpu, 
  Zap, 
  Home, 
  Mic, 
  Settings,
  Activity,
  Bot
} from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { NovaHubLogo } from './NovaHubLogo';

const MODELS = [
  {
    id: 'nova-4-ultra',
    name: 'Nova 4.8 Ultra',
    tag: 'Flagship',
    description: 'Deep reasoning, multimodal vision, 4K video & code synthesis',
    icon: Sparkles,
    color: 'text-cyan-400',
  },
  {
    id: 'nova-3.5-flash',
    name: 'Nova 3.5 Flash',
    tag: 'Fastest',
    description: 'Sub-second real-time streaming for rapid conversations',
    icon: Zap,
    color: 'text-amber-400',
  },
  {
    id: 'nova-omni-neural',
    name: 'Nova Omni Neural',
    tag: 'Multimodal',
    description: 'Full-duplex voice, audio, and 3D WebGL synthesis',
    icon: Bot,
    color: 'text-purple-400',
  },
];

export const ChatHeader = ({ onOpenHero, onOpenVoice, onOpenSettings }) => {
  const {
    activeChat,
    sidebarOpen,
    setSidebarOpen,
    createNewChat,
    deleteChat,
    settings,
    updateSettings,
    showToast,
  } = useChat();

  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  const selectedModelObj = MODELS.find((m) => m.id === settings.selectedModel) || MODELS[0];

  const handleSelectModel = (modelId) => {
    updateSettings({ ...settings, selectedModel: modelId });
    setModelDropdownOpen(false);
  };

  const handleExportChat = () => {
    if (!activeChat || activeChat.messages.length === 0) {
      showToast('No messages to export', 'error');
      return;
    }

    const markdownContent = `# ${activeChat.title}\n*Exported from Nova Hub AI on ${new Date().toLocaleDateString()}*\n\n` +
      activeChat.messages
        .map(
          (m) =>
            `### ${m.role === 'user' ? 'User' : 'Nova Hub AI'} (${new Date(m.timestamp).toLocaleTimeString()})\n\n${m.content}\n`
        )
        .join('\n---\n\n');

    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeChat.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_nova_export.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Chat history exported as Markdown', 'success');
  };

  return (
    <header className="h-16 px-3 sm:px-5 border-b border-white/8 bg-[#040816]/95 backdrop-blur-xl flex items-center justify-between z-20 sticky top-0 select-none">
      {/* Left controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl hover:bg-white/5 text-slate-300 hover:text-white transition-colors cursor-pointer"
          title="Toggle Navigation Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {onOpenHero && (
          <button
            onClick={onOpenHero}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 text-xs font-semibold text-cyan-300 hover:text-white transition-all cursor-pointer shadow-sm"
            title="Return to Nova Hub AI Hero Showcase"
          >
            <Home className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Nova Hero Hub</span>
          </button>
        )}

        {/* Model Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#09122c] hover:bg-[#0f1d44] border border-cyan-500/30 text-xs sm:text-sm font-medium text-slate-200 transition-all cursor-pointer shadow-sm"
          >
            <selectedModelObj.icon className={`w-4 h-4 ${selectedModelObj.color}`} />
            <span className="truncate max-w-[110px] sm:max-w-none">{selectedModelObj.name}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${modelDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {modelDropdownOpen && (
            <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-[#081028] shadow-2xl p-2 z-50 animate-fade-in border border-cyan-500/30 backdrop-blur-xl">
              <div className="px-3 py-2 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider border-b border-white/5">
                Select Neural Architecture
              </div>
              <div className="mt-1 space-y-1">
                {MODELS.map((m) => {
                  const IconComp = m.icon;
                  const isSelected = m.id === settings.selectedModel;
                  return (
                    <button
                      key={m.id}
                      onClick={() => handleSelectModel(m.id)}
                      className={`w-full text-left p-2.5 rounded-xl flex items-start gap-3 transition-colors cursor-pointer ${
                        isSelected ? 'bg-cyan-500/20 border border-cyan-400/40 text-white' : 'hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <div className="mt-0.5 p-1 rounded-lg bg-white/5">
                        <IconComp className={`w-4 h-4 ${m.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-200">{m.name}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">
                            {m.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1 leading-normal">
                          {m.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Center Chat Title */}
      <div className="hidden lg:flex items-center justify-center gap-2 truncate max-w-xs xl:max-w-md text-center">
        <NovaHubLogo size="sm" animated={false} />
        <h2 className="text-xs font-semibold text-slate-300 truncate">
          {activeChat ? activeChat.title : 'Nova Hub AI Workspace'}
        </h2>
      </div>

      {/* Right Quick Actions */}
      <div className="flex items-center gap-1.5">
        {/* Live Voice Mode Button */}
        {onOpenVoice && (
          <button
            onClick={onOpenVoice}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/30 text-cyan-300 text-xs font-medium transition-all cursor-pointer shadow-sm"
            title="Start Live Voice Session"
          >
            <Mic className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Voice Mode</span>
          </button>
        )}

        <button
          onClick={() => createNewChat()}
          className="p-2 rounded-xl hover:bg-white/5 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
          title="New Chat (Ctrl+N)"
        >
          <Plus className="w-4 h-4 text-cyan-400" />
        </button>

        {activeChat && (
          <>
            <button
              onClick={handleExportChat}
              className="p-2 rounded-xl hover:bg-white/5 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Export Conversation (.md)"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={() => deleteChat(activeChat.id)}
              className="p-2 rounded-xl hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Delete Chat"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}

        {onOpenSettings && (
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Settings & System"
          >
            <Settings className="w-4 h-4" />
          </button>
        )}
      </div>
    </header>
  );
};


