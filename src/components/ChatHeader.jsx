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
  Layers, 
  Image as ImageIcon, 
  AudioLines, 
  Code2, 
  Search,
  Bot
} from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { VortexLogo } from './VortexLogo';

const MODELS = [
  {
    id: 'vortex-4-ultra',
    name: 'Vortex 4.0 Ultra',
    tag: 'Flagship',
    description: 'Deep reasoning, multimodal vision & creative synthesis',
    icon: Sparkles,
    color: 'text-purple-400',
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    tag: 'Fastest',
    description: 'Sub-second streaming for rapid conversations & summaries',
    icon: Zap,
    color: 'text-cyan-400',
  },
  {
    id: 'vortex-codepilot',
    name: 'Vortex CodePilot',
    tag: 'Coding',
    description: 'Specialized for algorithms, debugging & full-stack development',
    icon: Cpu,
    color: 'text-emerald-400',
  },
];

export const ChatHeader = ({ onOpenHero, onOpenTool }) => {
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

    const markdownContent = `# ${activeChat.title}\n*Exported from VortexMax AI on ${new Date().toLocaleDateString()}*\n\n` +
      activeChat.messages
        .map(
          (m) =>
            `### ${m.role === 'user' ? 'User' : 'VortexMax AI'} (${new Date(m.timestamp).toLocaleTimeString()})\n\n${m.content}\n`
        )
        .join('\n---\n\n');

    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeChat.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Chat history exported as Markdown', 'success');
  };

  return (
    <header className="h-16 px-4 border-b border-dark-border/80 bg-dark-sidebar/95 backdrop-blur-md flex items-center justify-between z-20 sticky top-0">
      {/* Left controls */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl hover:bg-dark-hover text-slate-300 hover:text-white transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {onOpenHero && (
          <button
            onClick={onOpenHero}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/25 text-xs font-semibold text-purple-300 hover:text-white transition-colors"
            title="Return to VortexMax Landing Hub"
          >
            <Home className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Vortex Hub</span>
          </button>
        )}

        {/* Model Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-dark-card/90 hover:bg-dark-border/60 border border-dark-border text-xs md:text-sm font-medium text-slate-200 transition-all"
          >
            <selectedModelObj.icon className={`w-4 h-4 ${selectedModelObj.color}`} />
            <span className="truncate max-w-[120px] md:max-w-none">{selectedModelObj.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {modelDropdownOpen && (
            <div className="absolute left-0 mt-2 w-72 rounded-2xl glass-modal shadow-2xl p-2 z-50 animate-fade-in border border-dark-border">
              <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-dark-border/40">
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
                      className={`w-full text-left p-2.5 rounded-xl flex items-start space-x-3 transition-colors ${
                        isSelected ? 'bg-purple-500/20 border border-purple-500/30' : 'hover:bg-dark-hover'
                      }`}
                    >
                      <div className="mt-0.5">
                        <IconComp className={`w-4 h-4 ${m.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-200">{m.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-dark-border text-slate-300">
                            {m.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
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
      <div className="hidden lg:block truncate max-w-md text-center">
        <h2 className="text-sm font-medium text-slate-300 truncate flex items-center justify-center gap-1.5">
          <VortexLogo size="sm" />
          {activeChat ? activeChat.title : 'VortexMax Workspace'}
        </h2>
      </div>

      {/* Right Quick Actions */}
      <div className="flex items-center space-x-1.5">
        {onOpenTool && (
          <div className="hidden sm:flex items-center gap-1 mr-1">
            <button
              onClick={() => onOpenTool('image')}
              className="p-2 rounded-xl bg-slate-900 hover:bg-purple-950/40 text-purple-400 border border-slate-800 hover:border-purple-500/30 transition-colors"
              title="Open AI Image Studio"
            >
              <ImageIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenTool('voice')}
              className="p-2 rounded-xl bg-slate-900 hover:bg-pink-950/40 text-pink-400 border border-slate-800 hover:border-pink-500/30 transition-colors"
              title="Open AI Voice Synthesizer"
            >
              <AudioLines className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenTool('code')}
              className="p-2 rounded-xl bg-slate-900 hover:bg-cyan-950/40 text-cyan-400 border border-slate-800 hover:border-cyan-500/30 transition-colors"
              title="Open AI Code Studio"
            >
              <Code2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenTool('search')}
              className="p-2 rounded-xl bg-slate-900 hover:bg-indigo-950/40 text-indigo-400 border border-slate-800 hover:border-indigo-500/30 transition-colors"
              title="Open Smart AI Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        )}

        <button
          onClick={() => createNewChat()}
          className="p-2 rounded-xl hover:bg-dark-hover text-slate-300 hover:text-white transition-colors"
          title="New Chat (Ctrl+N)"
        >
          <Plus className="w-5 h-5 text-cyan-400" />
        </button>

        {activeChat && (
          <>
            <button
              onClick={handleExportChat}
              className="p-2 rounded-xl hover:bg-dark-hover text-slate-300 hover:text-white transition-colors"
              title="Export Conversation"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={() => deleteChat(activeChat.id)}
              className="p-2 rounded-xl hover:bg-dark-hover text-slate-400 hover:text-rose-400 transition-colors"
              title="Delete Chat"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </header>
  );
};

