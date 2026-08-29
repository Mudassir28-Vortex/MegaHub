import React, { useState } from 'react';
import { 
  X, 
  PenLine, 
  Sparkles, 
  Copy, 
  Check, 
  RotateCcw, 
  FileText, 
  ArrowRight, 
  Languages, 
  Sliders, 
  RefreshCw,
  Zap,
  AlignLeft
} from 'lucide-react';
import { geminiService } from '../services/geminiService';

const WRITE_ACTIONS = [
  { id: 'polish', label: 'Polish & Refine', desc: 'Enhance clarity, vocabulary, and conciseness' },
  { id: 'summarize', label: 'Summarize', desc: 'Distill into high-impact bullet points' },
  { id: 'expand', label: 'Expand & Elaborate', desc: 'Add depth, examples, and comprehensive context' },
  { id: 'grammar', label: 'Fix Grammar & Typos', desc: 'Correct syntax, punctuation, and phrasing errors' },
  { id: 'professional', label: 'Professional Tone', desc: 'Executive, polished corporate tone' },
  { id: 'creative', label: 'Creative & Engaging', desc: 'Captivating storytelling and vivid imagery' },
  { id: 'casual', label: 'Casual & Friendly', desc: 'Approachable, warm conversational style' },
];

const PRESET_TEMPLATES = [
  {
    title: 'Executive Update',
    text: 'Hey team, we finished the product milestone this week. Most metrics are up and user retention looks pretty good. Let me know if you have questions before our all-hands on Friday.'
  },
  {
    title: 'Product Pitch',
    text: 'NovaHub AI is a fast AI workspace that combines chat, image generation, voice interaction, and coding intelligence into a single glassmorphic dashboard.'
  },
  {
    title: 'Technical Summary',
    text: 'The server uses Express with Server-Sent Events to stream tokens from Google Gemini API with sub-second latency and zero client-side key exposure.'
  }
];

export const AiWriteStudioModal = ({ isOpen, onClose, onSendToChat }) => {
  const [inputText, setInputText] = useState(PRESET_TEMPLATES[0].text);
  const [outputText, setOutputText] = useState('');
  const [activeAction, setActiveAction] = useState('polish');
  const [customInstruction, setCustomInstruction] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleExecute = async (actionId = activeAction) => {
    if (!inputText.trim()) return;
    setActiveAction(actionId);
    setIsProcessing(true);

    try {
      const res = await geminiService.executeWriteAction({
        text: inputText,
        action: actionId,
        customInstruction: customInstruction.trim() || undefined,
      });

      setOutputText(res.result || '');
    } catch (err) {
      console.error('Write action error:', err);
      setOutputText(`⚠️ Processing failed: ${err.message || 'Check server connection'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyOutput = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const wordCount = (str) => str.trim() ? str.trim().split(/\s+/).length : 0;
  const charCount = (str) => str.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col rounded-2xl border border-indigo-500/30 bg-[#0c101c]/95 shadow-2xl text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-purple-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <PenLine className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                AI Write & Edit Studio
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  NovaHub Synthesis v3.7
                </span>
              </h2>
              <p className="text-xs text-slate-400">Transform, polish, summarize, and adapt your writing with Google Gemini</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Action Selector Pills */}
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Select Transformation Mode
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
              {WRITE_ACTIONS.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleExecute(action.id)}
                  disabled={isProcessing}
                  className={`p-2.5 rounded-xl text-left border transition-all text-xs flex flex-col justify-between cursor-pointer ${
                    activeAction === action.id
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200 shadow-md shadow-indigo-500/10'
                      : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <span className="font-semibold block truncate">{action.label}</span>
                  <span className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{action.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Preset Prompts */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Sample drafts:</span>
            {PRESET_TEMPLATES.map((tmpl, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(tmpl.text);
                  setOutputText('');
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-xs text-slate-300 transition-colors"
              >
                {tmpl.title}
              </button>
            ))}
          </div>

          {/* Dual Column Editor: Input & Output */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[280px]">
            {/* Input Column */}
            <div className="flex flex-col rounded-xl bg-slate-900/60 border border-slate-800/80 p-4">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-400" /> Original Draft
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  {wordCount(inputText)} words • {charCount(inputText)} chars
                </span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste or write your raw draft here..."
                className="flex-1 w-full bg-transparent text-slate-200 text-sm placeholder-slate-500 focus:outline-none resize-none leading-relaxed"
                rows={8}
              />
              <div className="pt-2 flex justify-between items-center border-t border-slate-800/60">
                <button
                  onClick={() => setInputText('')}
                  className="text-xs text-slate-500 hover:text-rose-400 transition-colors"
                >
                  Clear input
                </button>
                <button
                  onClick={() => handleExecute(activeAction)}
                  disabled={isProcessing || !inputText.trim()}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  Execute
                </button>
              </div>
            </div>

            {/* Output Column */}
            <div className="flex flex-col rounded-xl bg-slate-900/80 border border-indigo-500/30 p-4">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI Refined Output
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  {wordCount(outputText)} words • {charCount(outputText)} chars
                </span>
              </div>
              
              <div className="flex-1 w-full overflow-y-auto text-sm text-slate-100 whitespace-pre-wrap leading-relaxed">
                {isProcessing ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-2 py-8">
                    <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin" />
                    <p className="text-xs font-mono text-slate-400">Synthesizing with Gemini...</p>
                  </div>
                ) : outputText ? (
                  outputText
                ) : (
                  <p className="text-slate-500 text-xs italic py-8 text-center">
                    Select a mode above or click "Execute" to generate the refined output.
                  </p>
                )}
              </div>

              {/* Output Actions */}
              {outputText && !isProcessing && (
                <div className="pt-2 flex justify-end gap-2 border-t border-slate-800/60">
                  <button
                    onClick={handleCopyOutput}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 flex items-center gap-1 transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    onClick={() => {
                      if (onSendToChat) {
                        onSendToChat(`[Refined Text - ${activeAction}]:\n${outputText}`);
                        onClose();
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 text-xs font-medium transition-colors"
                  >
                    Insert to Chat
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Optional Custom Instructions Input */}
          <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 flex items-center gap-3">
            <Sliders className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={customInstruction}
              onChange={(e) => setCustomInstruction(e.target.value)}
              placeholder="Optional: Add custom instructions (e.g. 'Make it under 100 words and include 3 emojis')"
              className="flex-1 bg-transparent text-xs text-slate-200 placeholder-slate-500 focus:outline-none"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default AiWriteStudioModal;
