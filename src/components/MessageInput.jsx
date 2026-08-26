import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, MicOff, Square, X, FileText, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useChat } from '../context/ChatContext';

export const MessageInput = () => {
  const { sendMessage, isStreaming, stopStreaming, activeChat, showToast } = useChat();
  const [text, setText] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const speechRecognitionRef = useRef(null);

  // Auto resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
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

  // File Upload Handlers
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newAttachments = files.map((file) => ({
      name: file.name,
      size: file.size,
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

  // Speech Recognition Handler
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Web Speech Recognition API is not supported in this browser.', 'error');
      return;
    }

    if (isListening) {
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.stop();
      }
      setIsListening(false);
    } else {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsListening(true);
          showToast('Listening... Speak now', 'info');
        };

        recognition.onresult = (event) => {
          const transcript = Array.from(event.results)
            .map((result) => result[0].transcript)
            .join('');
          setText(transcript);
        };

        recognition.onerror = () => {
          setIsListening(false);
          showToast('Voice input error. Please try again.', 'error');
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        speechRecognitionRef.current = recognition;
        recognition.start();
      } catch (e) {
        setIsListening(false);
        showToast('Failed to start voice input', 'error');
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4 pt-2">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple
        className="hidden"
      />

      <div className="relative rounded-2xl bg-dark-card border border-dark-border focus-within:border-cyan-500/60 transition-all shadow-xl shadow-black/40 overflow-hidden">
        {/* Attachment preview pills */}
        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 px-4 pt-3 pb-1 border-b border-dark-border/40">
            {attachments.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-dark-border/60 border border-dark-border text-xs text-slate-200"
              >
                {file.type.startsWith('image/') ? (
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                )}
                <span className="truncate max-w-[140px]">{file.name}</span>
                <button
                  onClick={() => removeAttachment(idx)}
                  className="p-0.5 rounded hover:bg-dark-hover text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Text Area */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask MegaHub AI anything... (Press Enter to send, Shift+Enter for new line)"
          rows={1}
          className="w-full bg-transparent px-4 py-3.5 text-slate-100 placeholder-slate-500 focus:outline-none resize-none text-sm md:text-base leading-relaxed max-h-[180px]"
        />

        {/* Bottom Toolbar inside composer */}
        <div className="flex items-center justify-between px-3 py-2 bg-dark-bg/40 border-t border-dark-border/30">
          <div className="flex items-center space-x-1.5 text-slate-400">
            {/* File attach button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-xl hover:bg-dark-hover hover:text-cyan-400 transition-colors"
              title="Attach File"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            {/* Voice input button */}
            <button
              onClick={toggleVoiceInput}
              className={`p-2 rounded-xl transition-colors ${
                isListening
                  ? 'bg-rose-500/20 text-rose-400 animate-pulse border border-rose-500/30'
                  : 'hover:bg-dark-hover hover:text-cyan-400'
              }`}
              title={isListening ? 'Stop Voice Input' : 'Voice Input'}
            >
              {isListening ? <MicOff className="w-4 h-4 text-rose-400" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Active voice indicator */}
            {isListening && (
              <span className="text-xs text-rose-400 font-medium animate-pulse ml-1">
                Listening...
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              {text.length} chars
            </span>

            {/* Send or Stop Button */}
            {isStreaming ? (
              <button
                onClick={stopStreaming}
                className="flex items-center space-x-1 px-3.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 transition-all font-medium text-xs shadow-md"
                title="Stop Generation"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop</span>
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!text.trim() && attachments.length === 0}
                className={`p-2 rounded-xl transition-all shadow-md ${
                  text.trim() || attachments.length > 0
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-90 shadow-cyan-500/20'
                    : 'bg-dark-border/40 text-slate-600 cursor-not-allowed'
                }`}
                title="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <p className="text-[11px] text-center text-slate-500 mt-2">
        MegaHub AI can make mistakes. Verify important information.
      </p>
    </div>
  );
};
