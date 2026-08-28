import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  GraduationCap, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  Award,
  Layers,
  Search,
  BookMarked
} from 'lucide-react';

export function LearnPageView() {
  const { 
    setActiveTab, 
    setReaderMode, 
    setActive15LinePage, 
    setActiveQaidaPage,
    showToast 
  } = useNoor();

  const [selectedTrack, setSelectedTrack] = useState('foundations'); // 'foundations' | 'stories' | 'vocab'

  const tracks = [
    {
      id: 'foundations',
      title: 'Noorani Qaida & Tajweed Foundations',
      lessons: '31 Lessons • Takhti 1 to 16',
      desc: 'Learn single letters (Mufradat), compound joined letters (Murakkabat), and vowel signs (Harakat).',
      badge: 'Step 1: Absolute Beginner',
      action: () => {
        setActiveTab('quran');
        setReaderMode('qaida');
        setActiveQaidaPage(1);
        showToast("Opened Takhti 1: Huroof Mufradat", "success");
      }
    },
    {
      id: '15line-madrasah',
      title: '15-Line Madrasah Quran Reading',
      lessons: '611 Pages • Complete 30 Juz',
      desc: 'Master fluent recitation using the standard South Asian Madrasah Mushaf with exact line structures.',
      badge: 'Step 2: Fluent Recitation',
      action: () => {
        setActiveTab('quran');
        setReaderMode('15line');
        setActive15LinePage(16);
        showToast("Switched to 15-Line Madrasah Quran (Page 16)", "success");
      }
    },
    {
      id: 'word-by-word',
      title: 'Word-by-Word Vocabulary & Grammar',
      lessons: '80% of Quranic Vocabulary',
      desc: 'Understand the linguistic root words, noun/verb forms, and direct translation of frequent Quran words.',
      badge: 'Step 3: Comprehension',
      action: () => {
        setActiveTab('quran');
        setReaderMode('mushaf');
        showToast("Switched to Digital Surah with Word Analysis", "info");
      }
    }
  ];

  const quranStories = [
    {
      title: "The Patience of Prophet Ayyub (Job)",
      surah: "Surah Al-Anbiya & Sad",
      summary: "Enduring immense trials with steadfast gratitude and reliance upon Allah's infinite mercy.",
      ayahRef: "21:83-84"
    },
    {
      title: "Prophet Musa and Al-Khidr",
      surah: "Surah Al-Kahf",
      summary: "The quest for divine wisdom, humility in seeking knowledge, and understanding Allah's destiny.",
      ayahRef: "18:60-82"
    },
    {
      title: "The Companions of the Cave (Ashab al-Kahf)",
      surah: "Surah Al-Kahf",
      summary: "Youth who sought sanctuary to protect their faith in Tawheed and slept for centuries under divine protection.",
      ayahRef: "18:9-26"
    }
  ];

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-950/60 via-[#0d1629] to-[#070b16] border border-teal-500/20 p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Islamic Curriculum & Quranic Knowledge</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-syne">
            Structured Quran Learning Pathways
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-outfit mt-1">
            Progress systematically from Noorani Qaida alphabets to fluent 15-Line Tilawat, vocabulary, and stories.
          </p>
        </div>

        <button
          onClick={() => {
            setActiveTab('quran');
            setReaderMode('qaida');
          }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold shadow-lg shadow-emerald-500/20"
        >
          <BookOpen className="w-4 h-4" />
          <span>Launch Noorani Qaida</span>
        </button>
      </div>

      {/* Pathways Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tracks.map((trk) => (
          <div
            key={trk.id}
            onClick={trk.action}
            className="group rounded-3xl p-5 bg-[#0b101e] border border-white/[0.08] hover:border-teal-400/50 transition-all flex flex-col justify-between cursor-pointer hover:shadow-xl shadow-teal-950/20"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                  {trk.badge}
                </span>
                <span className="text-xs font-mono text-slate-400">{trk.lessons}</span>
              </div>
              <h3 className="text-base font-bold text-slate-100 group-hover:text-teal-300 transition-colors font-syne mb-2">
                {trk.title}
              </h3>
              <p className="text-xs text-slate-400 font-outfit leading-relaxed">
                {trk.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.06] mt-4 flex items-center justify-between text-xs font-bold text-teal-400">
              <span>Start Learning</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Quran Stories Section */}
      <div className="bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-100 font-syne">Stories from the Noble Quran (قصص القرآن)</h2>
            <p className="text-xs text-slate-400 font-outfit">Verified lessons and timeless wisdom from the Prophets of Allah.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quranStories.map((story, i) => (
            <div key={i} className="p-4 rounded-2xl bg-[#090f1d] border border-white/[0.06] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-200 font-syne">{story.title}</span>
                  <span className="text-[10px] font-mono text-amber-400">{story.ayahRef}</span>
                </div>
                <p className="text-xs text-slate-400 font-outfit leading-relaxed mb-3">{story.summary}</p>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">{story.surah}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
