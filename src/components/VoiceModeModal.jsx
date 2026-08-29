import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Volume2, Sparkles, Radio, Globe, Send } from 'lucide-react';
import MiniAiOrb from './MiniAiOrb';

const SUPPORTED_VOICE_LANGS = [
  { code: 'auto', name: 'Auto-Detect Language' },
  { code: 'en-US', name: 'English (US)' },
  { code: 'ur-PK', name: 'Urdu / Roman Urdu (اردو)' },
  { code: 'hi-IN', name: 'Hindi / Hinglish (हिन्दी)' },
  { code: 'ar-SA', name: 'Arabic (العربية)' },
  { code: 'es-ES', name: 'Spanish (Español)' },
  { code: 'fr-FR', name: 'French (Français)' },
  { code: 'de-DE', name: 'German (Deutsch)' },
  { code: 'tr-TR', name: 'Turkish (Türkçe)' },
  { code: 'ja-JP', name: 'Japanese (日本語)' },
  { code: 'zh-CN', name: 'Chinese (中文)' },
  { code: 'pt-BR', name: 'Portuguese (Português)' },
  { code: 'ru-RU', name: 'Russian (Русский)' },
];

export default function VoiceModeModal({ isOpen, onClose, onTranscriptSubmit }) {
  const [isListening, setIsListening] = useState(true);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [selectedLang, setSelectedLang] = useState('auto');
  const [detectedLanguage, setDetectedLanguage] = useState('');
  const [aiSpeechText, setAiSpeechText] = useState('Listening to your voice... Speak naturally in any language.');
  const [audioLevel, setAudioLevel] = useState(0.4);
  const audioIntervalRef = useRef(null);
  const recognitionRef = useRef(null);

  // Initialize SpeechRecognition if available in browser
  useEffect(() => {
    if (!isOpen) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = selectedLang === 'auto' ? 'en-US' : selectedLang;

        recognition.onresult = (event) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          if (currentTranscript.trim()) {
            setTranscript(currentTranscript);
            setAiSpeechText(`Hearing: "${currentTranscript}"`);

            // Detect Urdu/Hindi/Arabic script if present
            if (/[\u0600-\u06FF]/.test(currentTranscript)) {
              setDetectedLanguage('Urdu / Arabic');
            } else if (/[\u0900-\u097F]/.test(currentTranscript)) {
              setDetectedLanguage('Hindi');
            } else if (/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(currentTranscript)) {
              setDetectedLanguage('Japanese / Chinese');
            }
          }
        };

        recognition.onerror = (err) => {
          console.warn('SpeechRecognition error:', err);
        };

        recognition.start();
        recognitionRef.current = recognition;
      } catch (err) {
        console.warn('Could not start SpeechRecognition:', err);
      }
    }

    audioIntervalRef.current = setInterval(() => {
      if (isListening || isAiSpeaking) {
        setAudioLevel(0.2 + Math.random() * 0.7);
      } else {
        setAudioLevel(0.1);
      }
    }, 120);

    // Initial greeting
    const timer = setTimeout(() => {
      const greeting = 'Hello! I am Nova Hub AI. What would you like to ask or explore today?';
      setAiSpeechText(greeting);
      setIsAiSpeaking(true);
      speakText(greeting);
    }, 600);

    return () => {
      clearInterval(audioIntervalRef.current);
      clearTimeout(timer);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isOpen, selectedLang]);

  const speakText = (text, langCode = 'en-US') => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      if (selectedLang !== 'auto') {
        utterance.lang = selectedLang;
      }
      utterance.onend = () => {
        setIsAiSpeaking(false);
        setIsListening(true);
      };
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => {
        setIsAiSpeaking(false);
        setIsListening(true);
      }, 3000);
    }
  };

  const handleSendVoicePrompt = (promptText) => {
    const textToSend = promptText || transcript;
    if (!textToSend.trim()) return;

    setIsListening(false);
    setIsAiSpeaking(true);
    setAiSpeechText(`Synthesizing Nova Hub AI response for: "${textToSend}"...`);

    if (onTranscriptSubmit) {
      onTranscriptSubmit(textToSend);
    }

    setTimeout(() => {
      const response = `Nova Hub AI is generating your response in the workspace.`;
      setAiSpeechText(response);
      speakText(response);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in">
      {/* Background ambient radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-purple-600/15 blur-[100px] pointer-events-none" />

      {/* Main Glass Modal Panel */}
      <div className="relative w-full max-w-lg rounded-3xl bg-[#060c20]/95 border border-cyan-500/30 p-6 sm:p-8 shadow-[0_0_80px_rgba(6,182,212,0.25)] flex flex-col items-center text-center">
        
        {/* Header Controls */}
        <div className="w-full flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Nova Hub AI Voice Live</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Selection Bar */}
        <div className="w-full flex items-center justify-center gap-2 mb-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="bg-transparent border-none text-xs text-slate-200 outline-none cursor-pointer pr-1"
            >
              {SUPPORTED_VOICE_LANGS.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-[#0b132b] text-slate-200">
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          {detectedLanguage && (
            <span className="px-2 py-0.5 rounded-md bg-purple-500/20 border border-purple-400/30 text-[11px] text-purple-300">
              {detectedLanguage}
            </span>
          )}
        </div>

        {/* Central Animated Orb with Soundwaves */}
        <div className="relative my-4 py-2 flex items-center justify-center">
          <MiniAiOrb
            size="hero"
            isResponding={isAiSpeaking}
            isVoiceActive={true}
            audioLevel={audioLevel}
          />
        </div>

        {/* Status indicator */}
        <div className="mt-2 flex items-center gap-2 text-sm font-medium">
          {isAiSpeaking ? (
            <span className="flex items-center gap-2 text-cyan-300">
              <Volume2 className="w-4 h-4 animate-bounce text-cyan-400" />
              Nova Hub AI is speaking...
            </span>
          ) : isListening ? (
            <span className="flex items-center gap-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Listening to voice...
            </span>
          ) : (
            <span className="text-slate-400">Microphone Paused</span>
          )}
        </div>

        {/* Dynamic Voice Caption */}
        <p className="mt-3 text-sm sm:text-base text-slate-200 font-medium px-4 min-h-[50px] flex items-center justify-center leading-relaxed">
          "{aiSpeechText}"
        </p>

        {/* Multi-language Quick Prompt Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 max-w-md">
          <button
            onClick={() => handleSendVoicePrompt('Explain quantum computing in simple steps')}
            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-xs text-slate-300 hover:text-cyan-200 transition-all cursor-pointer"
          >
            ⚛️ Simple steps
          </button>
          <button
            onClick={() => handleSendVoicePrompt('Mujhe ek React dashboard component bana kar do')}
            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-xs text-slate-300 hover:text-emerald-200 transition-all cursor-pointer"
          >
            🇵🇰 Roman Urdu React
          </button>
          <button
            onClick={() => handleSendVoicePrompt('Write a modern website landing page concept')}
            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-purple-500/15 border border-white/10 hover:border-purple-400/40 text-xs text-slate-300 hover:text-purple-200 transition-all cursor-pointer"
          >
            🚀 Website concept
          </button>
        </div>

        {/* Action Bar */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={() => {
              if (isListening) {
                if (recognitionRef.current) {
                  try { recognitionRef.current.stop(); } catch (e) {}
                }
                setIsListening(false);
              } else {
                if (recognitionRef.current) {
                  try { recognitionRef.current.start(); } catch (e) {}
                }
                setIsListening(true);
              }
            }}
            className={`p-3.5 rounded-2xl border transition-all duration-300 ${
              isListening
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
            title={isListening ? 'Mute Microphone' : 'Start Listening'}
          >
            {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          {transcript && (
            <button
              onClick={() => handleSendVoicePrompt(transcript)}
              className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm transition-all shadow-lg shadow-cyan-500/25"
            >
              <Send className="w-4 h-4" />
              <span>Send Prompt</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-300 hover:text-white font-medium text-sm transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
