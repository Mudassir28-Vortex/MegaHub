import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  User, 
  Copy, 
  Check, 
  RotateCw, 
  Volume2, 
  VolumeX, 
  ThumbsUp, 
  ThumbsDown, 
  FileText,
  Brain,
  ChevronDown,
  ChevronRight,
  Share2,
  Sparkles
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import MiniAiOrb from './MiniAiOrb';
import { useChat } from '../context/ChatContext';

export const MessageItem = ({ message, isLastAiMessage, onRunPreview }) => {
  const { regenerateResponse, isStreaming, showToast } = useChat();
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [thoughtExpanded, setThoughtExpanded] = useState(false);

  const isUser = message.role === 'user';

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    showToast('Copied to clipboard', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeechToggle = () => {
    if (!('speechSynthesis' in window)) {
      showToast('Text-to-speech is not supported in this browser', 'error');
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(message.content);
      utterance.rate = 1.05;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleFeedback = (type) => {
    setFeedback(prev => prev === type ? null : type);
    showToast(type === 'like' ? 'Feedback recorded!' : 'Feedback noted.', 'success');
  };

  return (
    <div className={`py-6 px-4 md:px-8 transition-all animate-fade-in ${
      isUser ? 'bg-transparent' : 'bg-[#04091c]/60 border-y border-white/5'
    }`}>
      <div className="max-w-3xl mx-auto flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0 mt-0.5 select-none">
          {isUser ? (
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-md border border-cyan-400/40">
              <User className="w-4 h-4" />
            </div>
          ) : (
            <MiniAiOrb 
              size="sm" 
              isResponding={message.isStreaming} 
            />
          )}
        </div>

        {/* Message Content Area */}
        <div className="flex-1 min-w-0">
          {/* Header Metadata */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-slate-200">
                {isUser ? 'You' : 'Nova Hub AI'}
              </span>
              {!isUser && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  {message.model || 'Nova 4.8 Ultra'}
                </span>
              )}
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          {/* User Attachments Preview if any */}
          {isUser && message.attachments && message.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {message.attachments.map((file, idx) => (
                <div key={idx} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-slate-300">
                  <FileText className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="truncate max-w-[150px]">{file.name}</span>
                  <span className="text-slate-500 text-[10px]">({file.size})</span>
                </div>
              ))}
            </div>
          )}

          {/* Collapsible AI Thought Process if available */}
          {!isUser && message.thought && (
            <div className="mb-3 rounded-xl bg-purple-950/20 border border-purple-500/20 overflow-hidden">
              <button
                onClick={() => setThoughtExpanded(!thoughtExpanded)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-purple-300 hover:bg-purple-500/10 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Brain className="w-3.5 h-3.5 text-purple-400" />
                  <span>Thought for 3 seconds</span>
                </div>
                {thoughtExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
              {thoughtExpanded && (
                <div className="px-3.5 py-2.5 text-xs font-mono text-slate-300 border-t border-purple-500/15 leading-relaxed bg-black/30">
                  {message.thought}
                </div>
              )}
            </div>
          )}

          {/* Message Markdown / Body */}
          <div className="text-slate-200 text-sm sm:text-base leading-relaxed">
            {isUser ? (
              <p className="whitespace-pre-wrap">{message.content}</p>
            ) : (
              <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:p-0 prose-pre:bg-transparent">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || '');
                      return !inline && match ? (
                        <CodeBlock
                          language={match[1]}
                          code={String(children).replace(/\n$/, '')}
                          onRunPreview={onRunPreview}
                        />
                      ) : (
                        <code className="px-1.5 py-0.5 rounded-md bg-white/10 text-cyan-300 font-mono text-xs" {...props}>
                          {children}
                        </code>
                      );
                    },
                    img({ src, alt }) {
                      return (
                        <div className="my-4 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl group">
                          <img
                            src={src}
                            alt={alt}
                            className="w-full max-h-[420px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          {alt && (
                            <div className="px-4 py-2 bg-[#081028] text-xs font-mono text-slate-400 border-t border-white/5">
                              {alt}
                            </div>
                          )}
                        </div>
                      );
                    },
                    table({ children }) {
                      return (
                        <div className="overflow-x-auto my-4 rounded-xl border border-white/10">
                          <table className="w-full text-left text-xs border-collapse">
                            {children}
                          </table>
                        </div>
                      );
                    },
                    th({ children }) {
                      return (
                        <th className="px-3.5 py-2.5 bg-slate-900/90 text-cyan-300 font-bold border-b border-white/10">
                          {children}
                        </th>
                      );
                    },
                    td({ children }) {
                      return (
                        <td className="px-3.5 py-2 border-b border-white/5 text-slate-300">
                          {children}
                        </td>
                      );
                    }
                  }}
                >
                  {message.content || (message.isStreaming ? '▌' : '')}
                </ReactMarkdown>
              </div>
            )}

            {/* Streaming Typing Indicator */}
            {message.isStreaming && (
              <div className="flex items-center gap-2 mt-3 text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs font-mono text-cyan-300/80">Nova is synthesizing response...</span>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {!message.isStreaming && message.content && (
            <div className="flex items-center gap-2 mt-4 text-slate-400 pt-2 border-t border-white/5">
              <button
                onClick={handleCopyMessage}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-slate-200 transition-colors text-xs flex items-center gap-1 cursor-pointer"
                title="Copy Message"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="text-[11px]">Copy</span>
              </button>

              <button
                onClick={handleSpeechToggle}
                className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors text-xs flex items-center gap-1 cursor-pointer ${
                  speaking ? 'text-cyan-400 bg-cyan-500/10' : 'hover:text-slate-200'
                }`}
                title={speaking ? 'Stop Speech' : 'Read Aloud'}
              >
                {speaking ? <VolumeX className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span className="text-[11px]">{speaking ? 'Stop' : 'Read'}</span>
              </button>

              {!isUser && (
                <>
                  <button
                    onClick={() => handleFeedback('like')}
                    className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer ${
                      feedback === 'like' ? 'text-cyan-400 bg-cyan-500/10' : 'hover:text-slate-200'
                    }`}
                    title="Good response"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleFeedback('dislike')}
                    className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer ${
                      feedback === 'dislike' ? 'text-rose-400 bg-rose-500/10' : 'hover:text-slate-200'
                    }`}
                    title="Bad response"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                  </button>

                  {isLastAiMessage && (
                    <button
                      onClick={() => regenerateResponse(message.id)}
                      disabled={isStreaming}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 hover:text-white transition-colors border border-white/10 cursor-pointer ml-auto"
                      title="Regenerate response"
                    >
                      <RotateCw className="w-3 h-3 text-cyan-400" />
                      <span>Regenerate</span>
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

