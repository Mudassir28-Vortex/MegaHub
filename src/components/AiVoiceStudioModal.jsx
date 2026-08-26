import React, { useState, useEffect, useRef } from 'react';
import { X, Mic, Volume2, Play, Square, Sparkles, Sliders, RefreshCw, AudioLines, Download, Check } from 'lucide-react';

const VOICE_PRESETS = [
  { id: 'vortex-aurora', name: 'Aurora Vortex', tone: 'Calm, Futuristic, Clear', gender: 'Female', pitch: 1.1, rate: 1.0 },
  { id: 'vortex-quantum', name: 'Quantum Orion', tone: 'Deep, Resonant, Authoritative', gender: 'Male', pitch: 0.85, rate: 0.95 },
  { id: 'vortex-nova', name: 'Nova Echo', tone: 'Energetic, Friendly, Bright', gender: 'Female', pitch: 1.25, rate: 1.05 },
  { id: 'vortex-titan', name: 'Titan Core', tone: 'Cinematic, Rich, Smooth', gender: 'Male', pitch: 0.75, rate: 0.9 }
];

export const AiVoiceStudioModal = ({ isOpen, onClose }) => {
  const [text, setText] = useState('Welcome to VortexMax AI. Your creativity is unlimited, powered by the most advanced neural audio synthesizer.');
  const [selectedVoice, setSelectedVoice] = useState(VOICE_PRESETS[0]);
  const [pitch, setPitch] = useState(1.0);
  const [rate, setRate] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [browserVoices, setBrowserVoices] = useState([]);
  const [waveformActive, setWaveformActive] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const updateVoices = () => {
        const available = window.speechSynthesis.getVoices();
        setBrowserVoices(available);
      };
      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  if (!isOpen) return null;

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech Synthesis is not supported in this browser window.');
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setWaveformActive(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = pitch;
    utterance.rate = rate;

    // Pick best match voice
    if (browserVoices.length > 0) {
      const match = browserVoices.find(v => 
        selectedVoice.gender === 'Female' 
          ? (v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Google UK English Female'))
          : (v.name.includes('Male') || v.name.includes('David') || v.name.includes('Alex') || v.name.includes('Google UK English Male'))
      );
      if (match) utterance.voice = match;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setWaveformActive(true);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setWaveformActive(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setWaveformActive(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleSelectPreset = (preset) => {
    setSelectedVoice(preset);
    setPitch(preset.pitch);
    setRate(preset.rate);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col rounded-2xl border border-purple-500/30 bg-[#0c101c]/95 shadow-2xl glow-vortex text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-gradient-to-r from-purple-950/40 via-slate-900/60 to-pink-950/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
              <AudioLines className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                AI Voice Synthesizer
                <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                  Neural Wave 3.0
                </span>
              </h2>
              <p className="text-xs text-slate-400">Generate studio-quality voiceovers and lifelike speech with neural models</p>
            </div>
          </div>

          <button
            onClick={() => {
              if (window.speechSynthesis) window.speechSynthesis.cancel();
              onClose();
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Text Script Input */}
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Voiceover Script
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter speech text here..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-purple-500/20 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all resize-none"
            />
          </div>

          {/* Voice Models */}
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Neural Voice Model
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VOICE_PRESETS.map((voice) => (
                <div
                  key={voice.id}
                  onClick={() => handleSelectPreset(voice)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedVoice.id === voice.id
                      ? 'border-pink-500 bg-pink-500/15 shadow-md shadow-pink-500/10'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${selectedVoice.id === voice.id ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{voice.name}</div>
                      <div className="text-[11px] text-slate-400">{voice.tone}</div>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-300">
                    {voice.gender}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Equalizer & Audio Waveform Display */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Animated Audio Equalizer Bars */}
            <div className="flex items-end justify-center gap-1.5 h-16 w-full max-w-md py-2">
              {[12, 28, 45, 18, 55, 34, 48, 60, 25, 40, 52, 19, 38, 58, 22, 44, 30, 50, 15, 35].map((height, i) => (
                <div
                  key={i}
                  className="w-2 rounded-full transition-all duration-150"
                  style={{
                    height: waveformActive ? `${Math.max(10, (height * Math.random() * 1.3) % 55)}px` : '6px',
                    background: waveformActive 
                      ? 'linear-gradient(to top, #ec4899, #a855f7, #38bdf8)' 
                      : 'rgba(100, 116, 139, 0.3)'
                  }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between w-full mt-2 pt-2 border-t border-slate-900 text-xs text-slate-400">
              <span>Status: {waveformActive ? 'Synthesizing & Playing Audio' : 'Standby'}</span>
              <span>Model: {selectedVoice.name}</span>
            </div>
          </div>

          {/* Pitch & Rate Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-400 font-medium">Pitch Modulation</span>
                <span className="text-pink-400 font-mono">{pitch.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.8"
                step="0.05"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full accent-pink-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-400 font-medium">Speech Rate / Speed</span>
                <span className="text-pink-400 font-mono">{rate.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.05"
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full accent-pink-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => {
                setText('The future of artificial intelligence is here. Create, explore, and vortex with next-generation neural tools.');
              }}
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              Reset to Sample
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSpeak}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-pink-500/25 flex items-center gap-2 transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Square className="w-4 h-4 fill-white" />
                    Stop Voice
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    Synthesize & Play
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
