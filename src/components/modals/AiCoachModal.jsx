import React, { useState, useRef, useEffect } from 'react';
import { useNoor } from '../../context/NoorContext';
import { getAiCoachResponse } from '../../services/aiCoachService';
import { Bot, Send, Sparkles, X, User, CheckCircle2, BookOpen, Volume2 } from 'lucide-react';

export function AiCoachModal() {
  const { isAiCoachModalOpen, setIsAiCoachModalOpen, language, showToast } = useNoor();

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Assalamu Alaikum! I am your AI Quran Learning Assistant. How can I help you today with Tajweed, Hifz, Tafsir, or Quran navigation?",
      followUps: [
        "Explain Qalqalah rule in Tajweed",
        "Give me a 30-day Hifz plan for Juz 30",
        "Tafsir of Ayah 1:5 in Surah Al-Fatihah",
        "What is the difference between Ikhfa & Idgham?"
      ]
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isAiCoachModalOpen) return null;

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputPrompt;
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    try {
      const response = await getAiCoachResponse(text, language);
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        title: response.title,
        text: response.content,
        followUps: response.followUps
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      showToast("Could not generate AI response", "error");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0b101e] border border-purple-500/30 rounded-3xl shadow-2xl shadow-purple-950/80 flex flex-col h-[620px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-purple-950/60 via-[#0d1427] to-[#0b101e] border-b border-purple-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 p-1 flex items-center justify-center shadow-md">
              <Bot className="w-6 h-6 text-purple-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">NOOR AI Coach</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-purple-500/30 text-purple-300 rounded border border-purple-400/40">
                  Grounded Islamic Assistant
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Authentic Tafsir, Tajweed & Hifz Guidance</span>
            </div>
          </div>

          <button
            onClick={() => setIsAiCoachModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isAi = msg.sender === 'ai';
            return (
              <div key={msg.id} className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}>
                {isAi && (
                  <div className="w-8 h-8 rounded-xl bg-purple-900/60 border border-purple-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-purple-300" />
                  </div>
                )}

                <div className={`max-w-[82%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                  isAi 
                    ? 'bg-[#11192e] border border-white/[0.08] text-slate-200 shadow-md' 
                    : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium shadow-md'
                }`}>
                  {msg.title && (
                    <div className="font-bold text-amber-300 mb-1 flex items-center gap-1.5 text-xs">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>{msg.title}</span>
                    </div>
                  )}

                  <div className="whitespace-pre-line space-y-1">
                    {msg.text}
                  </div>

                  {/* Suggestion Chips */}
                  {msg.followUps && msg.followUps.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                      {msg.followUps.map((chip, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(chip)}
                          className="px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/25 text-[11px] font-medium transition-colors text-left"
                        >
                          💬 {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {!isAi && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-900/60 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-4 h-4 text-emerald-300" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-purple-300/80 p-2">
              <Bot className="w-4 h-4 animate-bounce" />
              <span>NOOR AI Coach is consulting verified Islamic references...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#080d19] border-t border-white/[0.08]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything about Tajweed, Hifz, Tafsir, or Quran verses..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              className="flex-1 bg-[#121c33] border border-white/[0.1] focus:border-purple-500/50 rounded-2xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-400 outline-none transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={!inputPrompt.trim() || isTyping}
              className="p-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 text-white shadow-md shadow-purple-950 transition-all flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-slate-500 mt-1 text-center">
            Grounded in Quran, Sunnah & classical Tafsir. Difficult rulings should be verified with a qualified scholar.
          </p>
        </div>

      </div>
    </div>
  );
}
