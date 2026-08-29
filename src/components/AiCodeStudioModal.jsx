import React, { useState } from 'react';
import { X, Code2, Terminal, Play, Copy, Check, Sparkles, FileCode, Bug, Zap, Cpu, Trash2, HelpCircle, RefreshCw } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { geminiService } from '../services/geminiService';

const CODE_TEMPLATES = [
  {
    id: 'react-hook',
    title: 'React Custom Socket Hook',
    lang: 'typescript',
    desc: 'Stateful WebSocket auto-reconnect hook with backoff',
    code: `import { useState, useEffect, useRef, useCallback } from 'react';

export function useNovaSocket<T = any>(url: string, options = {}) {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<'CONNECTED' | 'DISCONNECTED' | 'CONNECTING'>('DISCONNECTED');
  const wsRef = useRef<WebSocket | null>(null);

  const connect = useCallback(() => {
    setStatus('CONNECTING');
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => setStatus('CONNECTED');
    ws.onmessage = (event) => {
      try {
        setData(JSON.parse(event.data));
      } catch {
        setData(event.data as any);
      }
    };
    ws.onclose = () => {
      setStatus('DISCONNECTED');
      setTimeout(connect, 3000); // Auto reconnect backoff
    };
  }, [url]);

  useEffect(() => {
    connect();
    return () => wsRef.current?.close();
  }, [connect]);

  const send = (payload: any) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(typeof payload === 'string' ? payload : JSON.stringify(payload));
    }
  };

  return { data, status, send };
}`
  },
  {
    id: 'fastapi-endpoint',
    title: 'FastAPI High-Speed API',
    lang: 'python',
    desc: 'Async streaming endpoint with rate-limiting and Pydantic validation',
    code: `from fastapi import FastAPI, HTTPException, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
import asyncio

app = FastAPI(title="NovaHub AI Inference Engine")

class GenerationRequest(BaseModel):
    prompt: str = Field(..., min_length=3, max_length=4000)
    temperature: float = Field(0.7, ge=0.0, le=2.0)
    stream: bool = True

@app.post("/api/v1/generate")
async def generate_completion(req: GenerationRequest):
    async def token_stream():
        tokens = ["Synthesizing", " cosmic", " AI", " neural", " vectors..."]
        for token in tokens:
            await asyncio.sleep(0.08)
            yield f"data: {token}\\n\\n"
    
    return StreamingResponse(token_stream(), media_type="text/event-stream")`
  },
  {
    id: 'tailwind-css',
    title: 'CSS Iridescent Swirl Keyframes',
    lang: 'css',
    desc: 'Pure GPU-accelerated CSS animated vortex swirl',
    code: `@keyframes novaGlowPulse {
  0% {
    transform: rotate(0deg) scale(1);
    filter: hue-rotate(0deg) drop-shadow(0 0 20px rgba(6, 182, 212, 0.6));
  }
  50% {
    transform: rotate(180deg) scale(1.04);
    filter: hue-rotate(90deg) drop-shadow(0 0 40px rgba(168, 85, 247, 0.8));
  }
  100% {
    transform: rotate(360deg) scale(1);
    filter: hue-rotate(0deg) drop-shadow(0 0 20px rgba(6, 182, 212, 0.6));
  }
}

.nova-core-effect {
  animation: novaGlowPulse 8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}`
  }
];

const LANGUAGES = ['typescript', 'javascript', 'python', 'html', 'css', 'sql', 'rust', 'go', 'bash'];

export const AiCodeStudioModal = ({ isOpen, onClose, onSendToChat }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(CODE_TEMPLATES[0]);
  const [userPrompt, setUserPrompt] = useState('Create a responsive glassmorphic navbar with search bar and user profile dropdown');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeCode, setActiveCode] = useState(CODE_TEMPLATES[0].code);
  const [activeLang, setActiveLang] = useState(CODE_TEMPLATES[0].lang);
  const [activeAction, setActiveAction] = useState('generate');
  const [copied, setCopied] = useState(false);
  const [explanation, setExplanation] = useState('');

  if (!isOpen) return null;

  const handleExecuteAction = async (actionType) => {
    setActiveAction(actionType);
    setIsGenerating(true);
    setExplanation('');

    try {
      const res = await geminiService.executeCodeAction({
        prompt: userPrompt,
        code: activeCode,
        action: actionType,
        language: activeLang,
      });

      if (res.result) {
        // Check if result contains code blocks
        const codeBlockRegex = /```(?:\w+)?\n([\s\S]*?)```/;
        const match = res.result.match(codeBlockRegex);

        if (match && match[1]) {
          setActiveCode(match[1].trim());
          // Extract text outside code block as explanation
          const textOutside = res.result.replace(codeBlockRegex, '').trim();
          if (textOutside) {
            setExplanation(textOutside);
          }
        } else {
          if (actionType === 'explain') {
            setExplanation(res.result);
          } else {
            setActiveCode(res.result);
          }
        }
      }
    } catch (err) {
      console.error('Code assistant error:', err);
      setExplanation(`⚠️ Request failed: ${err.message || 'Check server connection'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClearCode = () => {
    setActiveCode('');
    setExplanation('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-2xl border border-cyan-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-gradient-to-r from-cyan-950/40 via-slate-900/60 to-purple-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                AI Code Assistant
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  NovaHub CodeEngine
                </span>
              </h2>
              <p className="text-xs text-slate-400">Generate, explain, fix, and refactor production code with Gemini</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Prompt input */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                Describe code to generate or modify
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Language:</span>
                <select
                  value={activeLang}
                  onChange={(e) => setActiveLang(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-cyan-300 focus:outline-none focus:border-cyan-500"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>{lang.toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                placeholder="e.g. Write a TypeScript binary search tree with tree rebalancing..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
              <button
                type="button"
                onClick={() => handleExecuteAction('generate')}
                disabled={isGenerating || !userPrompt.trim()}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 via-cyan-500 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isGenerating && activeAction === 'generate' ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                Generate
              </button>
            </div>
          </div>

          {/* Action Bar (Explain, Fix, Refactor, Clear) */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleExecuteAction('explain')}
                disabled={isGenerating || !activeCode}
                className="px-3 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-40"
              >
                <HelpCircle className="w-3.5 h-3.5" /> Explain Code
              </button>
              <button
                onClick={() => handleExecuteAction('fix')}
                disabled={isGenerating || !activeCode}
                className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-40"
              >
                <Bug className="w-3.5 h-3.5" /> Fix Bugs
              </button>
              <button
                onClick={() => handleExecuteAction('refactor')}
                disabled={isGenerating || !activeCode}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-40"
              >
                <Zap className="w-3.5 h-3.5" /> Refactor
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleClearCode}
                className="px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs text-slate-400 hover:text-rose-300 flex items-center gap-1 transition-colors"
                title="Clear code"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium mr-1">Templates:</span>
            {CODE_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                onClick={() => {
                  setSelectedTemplate(tmpl);
                  setActiveCode(tmpl.code);
                  setActiveLang(tmpl.lang);
                  setExplanation('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  selectedTemplate.id === tmpl.id
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-300'
                    : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {tmpl.title}
              </button>
            ))}
          </div>

          {/* Explanation panel if present */}
          {explanation && (
            <div className="p-4 rounded-xl bg-slate-900/80 border border-purple-500/30 text-xs text-slate-200 space-y-2 whitespace-pre-wrap leading-relaxed">
              <div className="font-semibold text-purple-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> NovaHub Analysis:
              </div>
              <p>{explanation}</p>
            </div>
          )}

          {/* Code Viewer */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono text-slate-300">
                  language: <span className="text-cyan-400">{activeLang}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
                <button
                  onClick={() => {
                    if (onSendToChat) {
                      onSendToChat(`Here is the code block:\n\`\`\`${activeLang}\n${activeCode}\n\`\`\``);
                      onClose();
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 text-xs font-medium transition-colors"
                >
                  Open in Chat
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-800 shadow-xl bg-[#0b0f19]">
              <CodeBlock language={activeLang} value={activeCode || '// Empty code buffer. Type a prompt or select a template above.'} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
