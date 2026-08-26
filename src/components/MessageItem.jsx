import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  Bot, 
  User, 
  Copy, 
  Check, 
  RotateCw, 
  Volume2, 
  VolumeX, 
  ThumbsUp, 
  ThumbsDown, 
  FileText,
  Sparkles 
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { useChat } from '../context/ChatContext';

export const MessageItem = ({ message, isLastAiMessage }) => {
  const { regenerateResponse, isStreaming, showToast } = useChat();
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'like' | 'dislike'

  const isUser = message.role === 'user';

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    showToast('Message copied to clipboard', 'info');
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
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleFeedback = (type) => {
    setFeedback(prev => prev === type ? null : type);
    showToast(type === 'like' ? 'Feedback recorded! Thank you.' : 'Feedback noted.', 'success');
  };

  return (
    <div className={`py-6 px-4 md:px-8 transition-colors ${
      isUser ? 'bg-transparent' : 'bg-dark-card/40 border-y border-dark-border/40'
    }`}>
      <div className="max-w-4xl mx-auto flex items-start space-x-4">
        {/* Avatar */}
        <div className="flex-shrink-0 mt-0.5">
          {isUser ? (
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-md font-semibold text-sm">
              <User className="w-5 h-5" />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-dark-bg rounded-[10.5px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="flex-1 min-w-0">
          {/* Header metadata */}
          <div className="flex items-center space-x-2 mb-1.5">
            <span className="font-semibold text-sm text-slate-200">
              {isUser ? 'You' : 'MegaHub AI'}
            </span>
            {!isUser && (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {message.model || 'MegaHub Ultra'}
              </span>
            )}
            <span className="text-xs text-slate-500">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          {/* User Attachments Preview if any */}
          {isUser && message.attachments && message.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {message.attachments.map((file, idx) => (
                <div key={idx} className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-dark-border/60 border border-dark-border text-xs text-slate-300">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span className="truncate max-w-[160px]">{file.name}</span>
                  <span className="text-slate-500">({(file.size / 1024).toFixed(1)} KB)</span>
                </div>
              ))}
            </div>
          )}

          {/* Message Text / Markdown */}
          <div className="text-slate-200 text-sm md:text-base leading-relaxed prose-dark">
            {isUser ? (
              <p className="whitespace-pre-wrap">{message.content}</p>
            ) : (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <CodeBlock
                        language={match[1]}
                        code={String(children).replace(/\n$/, '')}
                      />
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {message.content || (message.isStreaming ? '▌' : '')}
              </ReactMarkdown>
            )}

            {/* Streaming Typing Dot Animation */}
            {message.isStreaming && (
              <div className="flex items-center space-x-1.5 mt-3 text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-typing-dot" style={{ animationDelay: '0s' }}></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-typing-dot" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-typing-dot" style={{ animationDelay: '0.4s' }}></span>
                <span className="text-xs text-slate-500 ml-2 font-mono">Generating response...</span>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {!message.isStreaming && message.content && (
            <div className="flex items-center space-x-3 mt-3 text-slate-400">
              <button
                onClick={handleCopyMessage}
                className="p-1.5 rounded-md hover:bg-dark-hover hover:text-slate-200 transition-colors text-xs flex items-center space-x-1"
                title="Copy Message"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>

              <button
                onClick={handleSpeechToggle}
                className={`p-1.5 rounded-md hover:bg-dark-hover transition-colors text-xs flex items-center space-x-1 ${
                  speaking ? 'text-cyan-400 bg-cyan-500/10' : 'hover:text-slate-200'
                }`}
                title={speaking ? 'Stop Speech' : 'Read Aloud'}
              >
                {speaking ? <VolumeX className="w-4 h-4 text-cyan-400 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {!isUser && (
                <>
                  <button
                    onClick={() => handleFeedback('like')}
                    className={`p-1.5 rounded-md hover:bg-dark-hover transition-colors ${
                      feedback === 'like' ? 'text-cyan-400 bg-cyan-500/10' : 'hover:text-slate-200'
                    }`}
                    title="Good response"
                  >
                    <ThumbsUp className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleFeedback('dislike')}
                    className={`p-1.5 rounded-md hover:bg-dark-hover transition-colors ${
                      feedback === 'dislike' ? 'text-rose-400 bg-rose-500/10' : 'hover:text-slate-200'
                    }`}
                    title="Bad response"
                  >
                    <ThumbsDown className="w-4 h-4" />
                  </button>

                  {isLastAiMessage && (
                    <button
                      onClick={() => regenerateResponse(message.id)}
                      disabled={isStreaming}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-md bg-dark-border/40 hover:bg-dark-border text-xs text-slate-300 hover:text-white transition-colors border border-dark-border/60"
                      title="Regenerate response"
                    >
                      <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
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
