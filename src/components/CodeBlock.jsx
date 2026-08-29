import React, { useState } from 'react';
import { Check, Copy, Code2, Download, Play, ExternalLink } from 'lucide-react';
import highlight from 'highlight.js';

export const CodeBlock = ({ language, code, onRunPreview }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extMap = {
      javascript: 'js',
      typescript: 'ts',
      tsx: 'tsx',
      jsx: 'jsx',
      python: 'py',
      rust: 'rs',
      go: 'go',
      html: 'html',
      css: 'css',
      json: 'json'
    };
    const ext = extMap[language?.toLowerCase()] || 'txt';
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nova-synthesis-${Date.now()}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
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

  const canPreview = ['html', 'jsx', 'tsx', 'javascript', 'react'].includes(language?.toLowerCase());

  return (
    <div className="my-4 rounded-2xl overflow-hidden border border-cyan-500/20 bg-[#050b1d] shadow-2xl">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#09122c]/90 border-b border-white/8 text-xs text-slate-400">
        <div className="flex items-center space-x-2">
          <div className="p-1 rounded-md bg-cyan-500/10 text-cyan-400">
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <span className="font-mono font-bold text-cyan-300 uppercase tracking-wider text-[11px]">
            {language || 'code'}
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400 text-[11px] font-mono">{lineCount} {lineCount === 1 ? 'line' : 'lines'}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Run Preview Button if available */}
          {canPreview && onRunPreview && (
            <button
              onClick={() => onRunPreview(code, language)}
              className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 transition-all text-xs cursor-pointer font-medium"
              title="Run in Interactive Studio"
            >
              <Play className="w-3 h-3 fill-current" />
              <span className="hidden sm:inline">Preview</span>
            </button>
          )}

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors"
            title="Download Code File"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all text-xs font-medium cursor-pointer"
            title="Copy Code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div className="overflow-x-auto text-xs sm:text-sm">
        <pre className="p-4 m-0 font-mono text-slate-200 leading-relaxed selection:bg-cyan-500/30">
          <code
            dangerouslySetInnerHTML={{ __html: getHighlightedCode() }}
            className={`hljs ${language ? `language-${language}` : ''}`}
          />
        </pre>
      </div>
    </div>
  );
};

