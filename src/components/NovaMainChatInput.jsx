import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, 
  Globe, 
  Image as ImageIcon, 
  Code, 
  PenLine, 
  Mic, 
  MoreHorizontal, 
  Send,
  Paperclip,
  Sparkles,
  Zap,
  Bot,
  FileCode,
  X
} from 'lucide-react';

export const NovaMainChatInput = ({ 
  onSubmit, 
  onVoiceOpen, 
  onToolSelect,
  initialText = ''
}) => {
  const [inputPrompt, setInputPrompt] = useState(initialText);
  const [activeMode, setActiveMode] = useState(null); // 'web' | 'image' | 'code' | 'write' | null
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialText) {
      setInputPrompt(initialText);
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    }
  }, [initialText]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    const trimmed = inputPrompt.trim();
    if (!trimmed && attachedFiles.length === 0) return;

    if (onSubmit) {
      onSubmit(trimmed, activeMode, attachedFiles);
    }
    setInputPrompt('');
    setAttachedFiles([]);
  };

  const toggleMode = (modeId) => {
    if (activeMode === modeId) {
      setActiveMode(null);
    } else {
      setActiveMode(modeId);
      if (onToolSelect) onToolSelect(modeId);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newFiles = files.map((f) => ({
        id: Math.random().toString(36).substring(7),
        name: f.name,
        size: (f.size / 1024).toFixed(1) + ' KB',
        type: f.type
      }));
      setAttachedFiles([...attachedFiles, ...newFiles]);
    }
  };

  const removeFile = (id) => {
    setAttachedFiles(attachedFiles.filter((f) => f.id !== id));
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 select-none">
      
      {/* Outer Floating Glass Card Container */}
      <div className="relative rounded-3xl bg-[#090f28]/85 backdrop-blur-2xl border border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(99,102,241,0.15)] transition-all duration-300 focus-within:border-indigo-400/50 focus-within:shadow-[0_15px_50px_rgba(0,0,0,0.6),0_0_45px_rgba(99,102,241,0.25)] p-3 sm:p-4">
        
        {/* Hidden File Input */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          multiple 
          className="hidden" 
        />

        {/* Attached Files Strip */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2 px-1">
            {attachedFiles.map((file) => (
              <div 
                key={file.id}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-xs text-indigo-200"
              >
                <Paperclip className="w-3 h-3 text-indigo-400" />
                <span className="max-w-[140px] truncate">{file.name}</span>
                <span className="text-[10px] text-slate-400">({file.size})</span>
                <button 
                  onClick={() => removeFile(file.id)}
                  className="p-0.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input Text Area */}
        <div className="relative w-full">
          <textarea
            ref={textareaRef}
            rows={2}
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask MegaHub anything..."
            className="w-full bg-transparent text-slate-100 placeholder:text-slate-400 text-sm sm:text-base font-normal resize-none focus:outline-none px-2 py-1 leading-relaxed max-h-36 overflow-y-auto"
          />
        </div>

        {/* Bottom Actions Row: Action Chips on Left, Big Glowing Send Button on Right */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.05] gap-2">
          
          {/* Action Chips */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap overflow-x-auto no-scrollbar py-0.5">
            
            {/* + Plus / Attachment Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              type="button"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] hover:border-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer flex-shrink-0"
              title="Add attachment or files"
            >
              <Plus className="w-4 h-4" />
            </button>

            {/* Web Chip */}
            <button
              type="button"
              onClick={() => toggleMode('web')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer flex-shrink-0 ${
                activeMode === 'web'
                  ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50 shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06]'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>Web</span>
            </button>

            {/* Image Chip */}
            <button
              type="button"
              onClick={() => toggleMode('image')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer flex-shrink-0 ${
                activeMode === 'image'
                  ? 'bg-purple-600/30 text-purple-300 border border-purple-500/50 shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-purple-400" />
              <span>Image</span>
            </button>

            {/* Code Chip */}
            <button
              type="button"
              onClick={() => toggleMode('code')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer flex-shrink-0 ${
                activeMode === 'code'
                  ? 'bg-amber-600/30 text-amber-300 border border-amber-500/50 shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06]'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-amber-400" />
              <span>Code</span>
            </button>

            {/* Write Chip */}
            <button
              type="button"
              onClick={() => toggleMode('write')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer flex-shrink-0 ${
                activeMode === 'write'
                  ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50 shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06]'
              }`}
            >
              <PenLine className="w-3.5 h-3.5 text-emerald-400" />
              <span>Write</span>
            </button>

            {/* Voice Chip */}
            <button
              type="button"
              onClick={() => onVoiceOpen && onVoiceOpen()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.06] transition-all cursor-pointer flex-shrink-0"
            >
              <Mic className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">Voice</span>
            </button>

            {/* More Menu Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] transition-all cursor-pointer flex-shrink-0"
              >
                <MoreHorizontal className="w-3.5 h-3.5" />
                <span className="hidden md:inline">More</span>
              </button>

              {showMoreMenu && (
                <div 
                  className="absolute bottom-10 left-0 w-52 rounded-2xl bg-[#090f28] border border-white/10 shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-2xl"
                  onMouseLeave={() => setShowMoreMenu(false)}
                >
                  <div className="px-3 py-1 text-[10px] font-mono uppercase text-slate-400 font-bold border-b border-white/[0.06]">
                    Specialized Tools
                  </div>
                  <button
                    onClick={() => {
                      if (onToolSelect) onToolSelect('video');
                      setShowMoreMenu(false);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                    <span>Video Diffusion Studio</span>
                  </button>
                  <button
                    onClick={() => {
                      if (onToolSelect) onToolSelect('game');
                      setShowMoreMenu(false);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    <span>WebGL 3D Engine</span>
                  </button>
                  <button
                    onClick={() => {
                      if (onToolSelect) onToolSelect('agents');
                      setShowMoreMenu(false);
                    }}
                    className="w-full text-left p-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-300 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Agent Swarm Orchestrator</span>
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Glowing Circular Send Button on Far Right */}
          <button
            type="button"
            onClick={handleSend}
            disabled={!inputPrompt.trim() && attachedFiles.length === 0}
            className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 cursor-pointer ${
              inputPrompt.trim() || attachedFiles.length > 0
                ? 'bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/40 hover:scale-105 active:scale-95 hover:shadow-indigo-500/60'
                : 'bg-white/[0.06] text-slate-500 cursor-not-allowed'
            }`}
            title="Send Message (Enter)"
          >
            <Send className="w-4 h-4 fill-current transform -rotate-12 translate-x-0.5 -translate-y-0.5" />
          </button>

        </div>

      </div>

    </div>
  );
};

export default NovaMainChatInput;
