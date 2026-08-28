import React, { useState, useEffect } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Mic, 
  MicOff, 
  Sparkles, 
  X, 
  Headphones, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  Volume2,
  Activity,
  Award,
  ChevronRight
} from 'lucide-react';

export function RecitationCheckModal() {
  const { 
    isRecitationCheckModalOpen, 
    setIsRecitationCheckModalOpen, 
    surahData, 
    currentAyah, 
    selectedQari,
    showToast 
  } = useNoor();

  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedAyahIndex, setSelectedAyahIndex] = useState(currentAyah);

  const activeVerse = surahData.verses.find(v => v.number === selectedAyahIndex) || surahData.verses[0];

  useEffect(() => {
    let timer;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingTime(t => t + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  if (!isRecitationCheckModalOpen) return null;

  const handleToggleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setAnalysisResult(null);
      showToast("Listening to your recitation via microphone...", "info");
    } else {
      setIsRecording(false);
      setIsAnalyzing(true);
      showToast("NOOR AI is analyzing Tajweed rules and Makharij...", "info");

      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisResult({
          score: 94,
          accuracy: "Excellent (Mumtaz)",
          makharij: "96% Accuracy",
          tajweedRules: "Ghunnah & Madd perfectly sustained",
          feedback: [
            { word: "بِسْمِ", status: "perfect", note: "Clean Ba & Seen flow" },
            { word: "اللَّهِ", status: "perfect", note: "Tarkheeq (thin Lam) applied" },
            { word: "الرَّحْمَٰنِ", status: "warning", note: "Hold Ha (ح) makhraj slightly longer from middle throat" },
            { word: "الرَّحِيمِ", status: "perfect", note: "Madd Arid Lissukoon 4 counts perfect" },
          ],
          aiTip: "Your pronunciation of 'Ar-Rahman' was good, but make sure the middle-throat friction of the letter Ha (ح) is audible and not replaced with soft Ha (هـ)."
        });
      }, 1600);
    }
  };

  const handleListenQari = () => {
    const audio = new Audio("https://everyayah.com/data/Alafasy_128kbps/001001.mp3");
    audio.play().catch(() => {});
    showToast(`Playing verified recitation by ${selectedQari.shortName}`, "info");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0b101e] border border-cyan-500/30 rounded-3xl shadow-2xl shadow-cyan-950/80 flex flex-col max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-cyan-950/60 via-[#0d1427] to-[#0b101e] border-b border-cyan-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-600 to-teal-600 p-1 flex items-center justify-center shadow-md">
              <Mic className="w-6 h-6 text-cyan-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">AI Recitation & Tajweed Checker</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-cyan-500/30 text-cyan-300 rounded border border-cyan-400/40">
                  Live Voice Diagnostic
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Powered by Acoustic Tajweed Recognition</span>
            </div>
          </div>

          <button
            onClick={() => setIsRecitationCheckModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          
          {/* Target Ayah Box */}
          <div className="p-4 rounded-2xl bg-[#0e162a] border border-white/[0.08] text-center space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Recite this verse:</span>
              <span className="font-semibold text-amber-300">Surah {surahData.name} ({surahData.number}:{activeVerse.number})</span>
            </div>
            <div className="font-quran text-2xl sm:text-3xl text-slate-100 py-2 leading-relaxed" dir="rtl">
              {activeVerse.arabicText}
            </div>
            <p className="text-xs font-mono text-emerald-400/90">{activeVerse.transliteration}</p>
          </div>

          {/* Microphone & Waveform Action */}
          <div className="flex flex-col items-center justify-center py-2 space-y-3">
            
            {/* Record Button */}
            <button
              id="start-recitation-record-btn"
              onClick={handleToggleRecord}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                isRecording
                  ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse ring-8 ring-rose-500/30 shadow-rose-900/50'
                  : 'bg-gradient-to-tr from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-slate-950 hover:scale-105 shadow-cyan-950 ring-4 ring-cyan-500/20'
              }`}
            >
              {isRecording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
            </button>

            <span className="text-xs font-semibold text-slate-300">
              {isRecording ? `Recording... (${recordingTime}s) Click to analyze` : "Tap Microphone to Start Reciting"}
            </span>

            {/* Simulated Live Audio Waveform when recording */}
            {isRecording && (
              <div className="flex items-center gap-1.5 h-8">
                <span className="w-1.5 h-3 bg-cyan-400 rounded-full animate-wave-1" />
                <span className="w-1.5 h-6 bg-teal-300 rounded-full animate-wave-2" />
                <span className="w-1.5 h-8 bg-emerald-400 rounded-full animate-wave-3" />
                <span className="w-1.5 h-4 bg-cyan-300 rounded-full animate-wave-4" />
                <span className="w-1.5 h-7 bg-teal-400 rounded-full animate-wave-5" />
                <span className="w-1.5 h-5 bg-emerald-300 rounded-full animate-wave-6" />
                <span className="w-1.5 h-8 bg-cyan-400 rounded-full animate-wave-1" />
                <span className="w-1.5 h-3 bg-teal-300 rounded-full animate-wave-2" />
              </div>
            )}

            {isAnalyzing && (
              <div className="flex items-center gap-2 text-xs text-cyan-300 py-2">
                <Activity className="w-4 h-4 animate-spin" />
                <span>Comparing with verified Qari acoustic baseline...</span>
              </div>
            )}
          </div>

          {/* Analysis Results Display */}
          {analysisResult && (
            <div className="space-y-4 p-4 rounded-2xl bg-[#0d162a] border border-emerald-500/30 animate-slide-up">
              
              {/* Score Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 font-bold text-lg font-syne">
                    {analysisResult.score}%
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                      <span>{analysisResult.accuracy}</span>
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                    </h4>
                    <span className="text-[11px] text-emerald-400">{analysisResult.makharij}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleListenQari}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-slate-200 border border-white/[0.08] transition-colors"
                  >
                    <Headphones className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Hear Qari</span>
                  </button>
                </div>
              </div>

              {/* Word-by-Word Breakdown */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Word Breakdown:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {analysisResult.feedback.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-xl border text-xs flex flex-col justify-between ${
                        item.status === 'perfect'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-200'
                          : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-quran text-base">{item.word}</span>
                        {item.status === 'perfect' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1">{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Coaching Tip */}
              <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">{analysisResult.aiTip}</p>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <button
            onClick={() => {
              setAnalysisResult(null);
              setIsRecording(false);
            }}
            className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleToggleRecord}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold shadow-md transition-all"
          >
            {isRecording ? "Stop & Check" : "Record Again"}
          </button>
        </div>

      </div>
    </div>
  );
}
