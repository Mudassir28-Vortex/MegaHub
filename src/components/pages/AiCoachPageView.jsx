import React, { useState, useRef, useEffect } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Volume2, 
  ShieldCheck, 
  HelpCircle, 
  BookOpen, 
  Layers, 
  RotateCcw,
  User
} from 'lucide-react';
import { getAiCoachResponse } from '../../services/aiCoachService';

export function AiCoachPageView() {
  const { 
    surahData, 
    currentAyah, 
    language, 
    triggerAiGuideTour, 
    showToast 
  } = useNoor();

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Assalamu Alaikum! I am your NOOR AI Quran Learning Assistant. How can I assist your Quran studies today? You can ask about Tajweed rules, word meanings, Surah backgrounds, or learning techniques.",
      type: 'general',
      source: null,
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (customPrompt) => {
    const textToSend = customPrompt || inputText;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      type: 'user',
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await getAiCoachResponse(textToSend, {
        currentSurah: surahData.name,
        currentAyah,
        language
      });

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: response.text,
          type: response.type,
          source: response.source,
          timestamp: 'Just now'
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: "I am ready to assist with verified references. Please consult a qualified Islamic scholar for definitive rulings.",
          type: 'general',
          source: 'Educational Guidance',
          timestamp: 'Just now'
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    "What is the main theme of Surah Al-Fatihah?",
    "Explain the rule of Ghunnah in Tajweed",
    "How many verses in Surah Al-Baqarah?",
    "Give me tips for memorizing 1 page a day"
  ];

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#0d1629] to-[#070b16] border border-emerald-500/20 p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-2">
            <Bot className="w-3.5 h-3.5" />
            <span>Islamic Learning AI Assistant</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-syne">
            NOOR AI Quran Coach & Knowledge Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-outfit mt-1">
            Ask questions regarding Quran structure, Tajweed definitions, Arabic grammar, and personalized Hifz planning.
          </p>
        </div>

        <button
          onClick={triggerAiGuideTour}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition-all flex-shrink-0"
        >
          <Volume2 className="w-4 h-4" />
          <span>Spoken Audio Tour</span>
        </button>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-[#0b101e] border border-white/[0.08] rounded-3xl shadow-2xl flex flex-col h-[600px] overflow-hidden">
        
        {/* Guardrail Disclaimer Banner */}
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2.5 flex items-center justify-between text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Educational Guidance Only: AI responses cite verified references. Consult qualified human scholars for formal Fatwas.</span>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'user' ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300' : 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-amber-500/10 border border-amber-500/30 text-slate-100'
                  : 'bg-[#0e1628] border border-white/[0.08] text-slate-200'
              }`}>
                {msg.source && (
                  <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-white/[0.06] text-[10px] font-mono text-emerald-400">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Source: {msg.source}</span>
                  </div>
                )}
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <span className="text-[9px] font-mono text-slate-500 block text-right mt-2">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-[#0e1628] border border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs text-slate-400 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>NOOR AI is retrieving verified references...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="p-3 bg-[#080d19] border-t border-white/[0.06] flex items-center gap-2 overflow-x-auto no-scrollbar">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-300 hover:text-emerald-300 transition-colors whitespace-nowrap flex-shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3.5 bg-[#0a101f] border-t border-white/[0.08] flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about Tajweed rules, Ayah meanings, Surah history..."
            className="flex-1 bg-[#0e1628] border border-white/[0.08] focus:border-emerald-500/50 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:brightness-110 transition-all"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
