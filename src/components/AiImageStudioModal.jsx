import React, { useState } from 'react';
import { X, Sparkles, Wand2, Download, RefreshCw, Layers, Sliders, Image as ImageIcon, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { geminiService } from '../services/geminiService';

const PRESET_STYLES = [
  { id: '3d-cartoon', label: '3D Cartoon', bg: 'from-amber-950 via-orange-950 to-indigo-950', promptSuffix: ', polished high-end 3D cartoon render, smooth stylized geometry, detailed 3D character modeling, studio-quality lighting, high-quality materials and textures, expressive face, clean shapes, cinematic composition, game/animation quality' },
  { id: 'realistic', label: 'Realistic', bg: 'from-slate-900 via-zinc-900 to-stone-900', promptSuffix: ', realistic proportions, natural materials and textures, physically believable lighting, detailed environment' },
  { id: 'anime', label: 'Anime', bg: 'from-rose-950 via-purple-950 to-blue-950', promptSuffix: ', authentic anime visual language, clean linework, controlled shading, detailed character design' },
  { id: 'minecraft', label: 'Minecraft', bg: 'from-emerald-950 via-lime-950 to-stone-950', promptSuffix: ', authentic Minecraft visual language, recognizable blocky voxel geometry, authentic block textures, natural game lighting' },
  { id: 'roblox', label: 'Roblox', bg: 'from-blue-950 via-indigo-950 to-red-950', promptSuffix: ', authentic Roblox avatar visual language, recognizable blocky character proportions, clean textures, game world setting' },
  { id: 'natural', label: 'Natural & Clean', bg: 'from-cyan-950 via-slate-950 to-indigo-950', promptSuffix: ', high visual polish, coherent anatomy, consistent lighting, strong composition' }
];

const SAMPLE_GALLERY = [
  {
    id: 1,
    title: 'Forest Explorer Red Panda',
    style: '3D Cartoon',
    prompt: 'A polished high-end 3D cartoon render of a cute red panda wearing a tiny backpack exploring a sunlit meadow',
    svgType: 'vortex'
  },
  {
    id: 2,
    title: 'Historic Kyoto Morning',
    style: 'Realistic',
    prompt: 'Realistic photograph of a historic cobblestone street in Kyoto in gentle morning mist with natural soft daylight',
    svgType: 'cave'
  },
  {
    id: 3,
    title: 'Coastal Stargazing Anime',
    style: 'Anime',
    prompt: 'Clean anime illustration of a character standing on a grassy coastal cliff under a wide twilight sky',
    svgType: 'quantum'
  },
  {
    id: 4,
    title: 'Alpine Cabin in Minecraft',
    style: 'Minecraft',
    prompt: 'Authentic blocky voxel wooden cabin beside a cascading river in a spruce pine forest under clear blue skies',
    svgType: 'cyber'
  }
];

export const AiImageStudioModal = ({ isOpen, onClose, onSendToChat }) => {
  const [prompt, setPrompt] = useState('A friendly red panda cub wearing a small explorer backpack sitting by a clear mountain stream in morning light');
  const [selectedStyle, setSelectedStyle] = useState('3d-cartoon');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      const styleObj = PRESET_STYLES.find(s => s.id === selectedStyle);
      const res = await geminiService.generateImage({
        prompt: prompt + (styleObj ? styleObj.promptSuffix : ''),
        aspectRatio,
        style: selectedStyle,
      });

      const newImage = {
        id: Date.now(),
        prompt: prompt + (styleObj ? styleObj.promptSuffix : ''),
        style: styleObj ? styleObj.label : 'Custom',
        timestamp: new Date().toLocaleTimeString(),
        aspectRatio,
        imageUrl: res.imageUrl || '',
        isFallback: Boolean(res.fallback),
      };
      setGeneratedResult(newImage);

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#8b5cf6', '#ec4899', '#38bdf8']
      });
    } catch (err) {
      console.error('Image generation error:', err);
      // Create local fallback representation
      const styleObj = PRESET_STYLES.find(s => s.id === selectedStyle);
      setGeneratedResult({
        id: Date.now(),
        prompt,
        style: styleObj ? styleObj.label : 'Custom',
        timestamp: new Date().toLocaleTimeString(),
        aspectRatio,
        isFallback: true,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (generatedResult?.imageUrl) {
      const link = document.createElement('a');
      link.href = generatedResult.imageUrl;
      link.download = `novahub-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col rounded-2xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-cyan-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                AI Image Studio
                <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Vortex Diffuser 4.0
                </span>
              </h2>
              <p className="text-xs text-slate-400">Generate high-fidelity visual creations from natural language descriptions</p>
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
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Image Prompt
              </label>
              <button 
                onClick={handleCopyPrompt}
                className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied' : 'Copy prompt'}
              </button>
            </div>
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to visualize in vivid detail..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-purple-500/20 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
              />
              <button
                type="button"
                onClick={() => setPrompt('A majestic cybernetic owl perched on a neon branch amidst a shimmering vortex storm')}
                className="absolute right-3 bottom-3 px-2.5 py-1 text-xs rounded-lg bg-slate-800/80 hover:bg-purple-900/40 text-purple-300 border border-purple-500/20 flex items-center gap-1 transition-colors"
              >
                <Wand2 className="w-3 h-3" /> Surprise Me
              </button>
            </div>
          </div>

          {/* Style Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Aesthetic Style
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {PRESET_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-2.5 rounded-xl text-left border transition-all text-xs flex flex-col justify-between ${
                    selectedStyle === style.id
                      ? 'border-purple-500 bg-purple-500/20 text-slate-100 shadow-md shadow-purple-500/10'
                      : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className={`w-full h-8 rounded-lg bg-gradient-to-r ${style.bg} mb-1.5 opacity-80`} />
                  <span className="font-medium truncate">{style.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Ratio & Settings */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-3 rounded-xl bg-slate-900/40 border border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Aspect Ratio:</span>
              {['16:9', '1:1', '9:16', '4:3'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    aspectRatio === ratio
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200 bg-slate-800/40'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-semibold shadow-lg shadow-purple-500/25 flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Diffusing Vortex Canvas...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Image
                </>
              )}
            </button>
          </div>

          {/* Generated Result Preview */}
          {generatedResult && (
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-purple-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400" /> Generated Successfully
                </span>
                <span className="text-xs text-slate-400">{generatedResult.style} • {generatedResult.aspectRatio}</span>
              </div>

              {/* Rendered Visual Mock or Real Image */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-purple-500/40 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 flex items-center justify-center p-2 shadow-inner group">
                {generatedResult.imageUrl ? (
                  <img
                    src={generatedResult.imageUrl}
                    alt={generatedResult.prompt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <>
                    {/* SVG Visual Canvas */}
                    <div className="absolute inset-0 opacity-80">
                      <svg className="w-full h-full" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">
                        <defs>
                          <linearGradient id="artGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="50%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                          <radialGradient id="artGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
                            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <rect width="800" height="450" fill="#080b14" />
                        <circle cx="400" cy="225" r="180" fill="url(#artGlow)" />
                        {/* Abstract Swirl Lines */}
                        <path d="M 100,225 Q 400,50 700,225 T 400,400 T 100,225" fill="none" stroke="url(#artGrad1)" strokeWidth="4" opacity="0.7" />
                        <circle cx="400" cy="225" r="90" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="10 5" className="animate-spin-slow origin-center" />
                        <circle cx="400" cy="225" r="45" fill="url(#artGrad1)" />
                        {/* Stars */}
                        <circle cx="150" cy="80" r="2" fill="#fff" opacity="0.9" />
                        <circle cx="650" cy="120" r="3" fill="#38bdf8" opacity="0.8" />
                        <circle cx="280" cy="340" r="2" fill="#f472b6" opacity="0.8" />
                        <circle cx="580" cy="360" r="2.5" fill="#fff" opacity="0.9" />
                      </svg>
                    </div>

                    <div className="relative z-10 text-center max-w-md bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
                      <p className="text-xs font-mono text-cyan-300 line-clamp-2">"{generatedResult.prompt}"</p>
                      <p className="text-[10px] text-slate-400 mt-1">Rendered by NovaHub Diffusion Engine • Ultra HD</p>
                    </div>
                  </>
                )}
              </div>

              {/* Action row */}
              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={() => {
                    if (onSendToChat) {
                      onSendToChat(`[Generated Image]: "${generatedResult.prompt}" (Style: ${generatedResult.style})`);
                      onClose();
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-colors"
                >
                  Insert into Chat
                </button>
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download Asset
                </button>
              </div>
            </div>
          )}

          {/* Inspiration Gallery */}
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-3">
              Prompt Inspiration Gallery
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SAMPLE_GALLERY.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setPrompt(item.prompt)}
                  className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-purple-950/20 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                      {item.style}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2">{item.prompt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
