import React, { useState } from 'react';
import { Check, Copy, Code2 } from 'lucide-react';
import highlight from 'highlight.js';

export const CodeBlock = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = code ? code.trim().split('\n').length : 1;

  // Highlight syntax using highlight.js
  const getHighlightedCode = () => {
    if (!code) return '';
    try {
      if (language && highlight.getLanguage(language)) {
        return highlight.highlight(code, { language }).value;
      }
      return highlight.highlightAuto(code).value;
    } catch (e) {
      return code;
    }
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-dark-border bg-[#0b0f19] shadow-lg">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-dark-card/90 border-b border-dark-border text-xs text-slate-400">
        <div className="flex items-center space-x-2">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <span className="font-mono font-medium text-slate-300 uppercase tracking-wider">
            {language || 'text'}
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-500">{lineCount} {lineCount === 1 ? 'line' : 'lines'}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-dark-border/50 hover:bg-dark-border text-slate-300 hover:text-white transition-all text-xs"
          title="Copy Code"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <div className="overflow-x-auto text-sm">
        <pre className="p-4 m-0 font-mono text-slate-200 leading-relaxed selection:bg-cyan-500/40">
          <code
            dangerouslySetInnerHTML={{ __html: getHighlightedCode() }}
            className={`hljs ${language ? `language-${language}` : ''}`}
          />
        </pre>
      </div>
    </div>
  );
};
