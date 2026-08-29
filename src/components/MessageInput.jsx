import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowUp, 
  Paperclip, 
  Mic, 
  Square, 
  X, 
  FileText, 
  Image as ImageIcon, 
  Brain, 
  Globe2, 
  Sparkles,
  ChevronUp,
  Film,
  Gamepad2,
  Code2,
  Bot
} from 'lucide-react';
import { useChat } from '../context/ChatContext';

export const MessageInput = ({ onOpenVoice, onOpenTools }) => {
  const { sendMessage, isStreaming, stopStreaming, showToast, settings, updateSettings } = useChat();
  const [text, setText] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [deepThinking, setDeepThinking] = useState(true);
  const [webSearch, setWebSearch] = useState(true);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-resize textarea height smoothly
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [text]);

  const handleSend = () => {
    if (isStreaming) return;
    if (!text.trim() && attachments.length === 0) return;

    sendMessage(text, attachments);
    setText('');
    setAttachments([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newAttachments = files.map((file) => ({
      name: file.name,
      size: (file.size / 1024).toFixed(1) + ' KB',
      type: file.type,
      url: URL.createObjectURL(file),
    }));

    setAttachments((prev) => [...prev, ...newAttachments]);
    showToast(`Attached ${files.length} file(s)`, 'info');
    e.target.value = '';
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const insertPromptPrefix = (prefix) => {
    setText((prev) => `${prefix} ${prev}`);
    setToolsMenuOpen(false);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-4 pt-1 select-none">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple
        className="hidden"
      />

      {/* Main Glassmorphic Glowing Input Container */}
      <div className="nova-prompt-wrapper">
        <div className="nova-prompt-inner flex flex-col p-2.5 sm:p-3 transition-all duration-300">
          
          {/* File Attachment Previews */}
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 px-2 pt-1 pb-2 border-b border-white/5">
              {attachments.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-xs text-slate-200 shadow-md animate-fade-in"
                >
                  {file.type.startsWith('image/') ? (
                    <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                  )}
                  <span className="truncate max-w-[130px] font-medium">{file.name}</span>
                  <span className="text-[10px] text-slate-500">{file.size}</span>
                  <button
                    onClick={() => removeAttachment(idx)}
                    className="p-0.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Auto-growing Textarea */}
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Nova Hub AI anything… (Enter to send, Shift+Enter for new line)"
            rows={1}
            className="w-full bg-transparent px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none resize-none text-sm sm:text-base leading-relaxed max-h-[200px]"
          />

          {/* Bottom Controls Toolbar */}
          <div className="flex items-center justify-between pt-2 px-1">
            {/* Left Action Buttons & Chips */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {/* Attachment Button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-white/5 transition-colors cursor-pointer"
                title="Attach files or images"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {/* Think / Deep Reasoning Mode Toggle */}
              <button
                onClick={() => {
                  setDeepThinking(!deepThinking);
                  showToast(deepThinking ? 'Deep Thinking disabled' : 'Deep Thinking activated', 'info');
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  deepThinking
                    ? 'bg-purple-500/15 border border-purple-400/40 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                    : 'bg-white/5 border border-white/5 text-slate-400 hover:text-slate-200'
                }`}
                title="Toggle Deep Step-by-Step Reasoning"
              >
                <Brain className={`w-3.5 h-3.5 ${deepThinking ? 'text-purple-400 animate-pulse' : ''}`} />
                <span className="hidden sm:inline">Think</span>
              </button>

              {/* Web Search Mode Toggle */}
              <button
                onClick={() => {
                  setWebSearch(!webSearch);
                  showToast(webSearch ? 'Web Grounding disabled' : 'Web Grounding active', 'info');
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  webSearch
                    ? 'bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.2)]'
                    : 'bg-white/5 border border-white/5 text-slate-400 hover:text-slate-200'
                }`}
                title="Toggle Real-time Web Grounding"
              >
                <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Search</span>
              </button>

              {/* AI Tools Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setToolsMenuOpen(!toolsMenuOpen)}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-xs text-slate-300 transition-colors cursor-pointer"
                  title="Select AI tool"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="hidden md:inline">Tools</span>
                  <ChevronUp className={`w-3 h-3 text-slate-400 transition-transform ${toolsMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {toolsMenuOpen && (
                  <div className="absolute bottom-full left-0 mb-2 w-52 rounded-2xl bg-[#09122c] border border-cyan-500/30 p-1.5 shadow-2xl z-30 animate-fade-in backdrop-blur-xl">
                    <div className="text-[10px] font-mono uppercase text-slate-400 px-2.5 py-1">Quick Generator</div>
                    <button
                      onClick={() => insertPromptPrefix('Generate a photorealistic image of')}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors text-left"
                    >
                      <ImageIcon className="w-4 h-4 text-amber-400" />
                      <span>AI Image Studio</span>
                    </button>
                    <button
                      onClick={() => insertPromptPrefix('Create a 4K cinematic video scene of')}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-slate-200 hover:bg-pink-500/15 hover:text-pink-300 transition-colors text-left"
                    >
                      <Film className="w-4 h-4 text-pink-400" />
                      <span>AI Video Engine</span>
                    </button>
                    <button
                      onClick={() => insertPromptPrefix('Build a responsive web application for')}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-300 transition-colors text-left"
                    >
                      <Globe2 className="w-4 h-4 text-cyan-400" />
                      <span>Website Builder</span>
                    </button>
                    <button
                      onClick={() => insertPromptPrefix('Build a 3D WebGL game in Three.js featuring')}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-slate-200 hover:bg-purple-500/15 hover:text-purple-300 transition-colors text-left"
                    >
                      <Gamepad2 className="w-4 h-4 text-purple-400" />
                      <span>3D Game Builder</span>
                    </button>
                    <button
                      onClick={() => insertPromptPrefix('Write high-performance code in Python/TypeScript for')}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-slate-200 hover:bg-sky-500/15 hover:text-sky-300 transition-colors text-left"
                    >
                      <Code2 className="w-4 h-4 text-sky-400" />
                      <span>Code Synthesis</span>
                    </button>
                    <button
                      onClick={() => insertPromptPrefix('Deploy an autonomous multi-agent swarm to execute')}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-slate-200 hover:bg-indigo-500/15 hover:text-indigo-300 transition-colors text-left"
                    >
                      <Bot className="w-4 h-4 text-indigo-400" />
                      <span>Agent Swarms</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Voice Mode Button */}
              {onOpenVoice && (
                <button
                  onClick={onOpenVoice}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-white/5 hover:border-cyan-500/40 transition-all cursor-pointer shadow-sm"
                  title="Start Real-time Voice Session"
                >
                  <Mic className="w-4 h-4" />
                </button>
              )}

              {/* Send or Stop Button */}
              {isStreaming ? (
                <button
                  onClick={stopStreaming}
                  className="flex items-center justify-center w-9 h-9 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/40 transition-all shadow-md cursor-pointer"
                  title="Stop Generating"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              ) : (
                <button
                  onClick={handleSend}
                  disabled={!text.trim() && attachments.length === 0}
                  className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-300 shadow-md ${
                    text.trim() || attachments.length > 0
                      ? 'bg-gradient-to-tr from-cyan-500 via-blue-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 active:scale-95 cursor-pointer'
                      : 'bg-white/5 text-slate-600 cursor-not-allowed border border-white/5'
                  }`}
                  title="Send Prompt (Enter)"
                >
                  <ArrowUp className="w-4 h-4 stroke-[2.5]" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Futuristic Bottom Disclaimer */}
      <p className="text-[11px] text-center text-slate-500 mt-2 font-mono">
        Nova Hub AI can make mistakes. Verify critical code and parameters.
      </p>
    </div>
  );
};

