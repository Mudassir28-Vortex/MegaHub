import React from 'react';
import { useNoor } from '../../context/NoorContext';
import { BookOpen, X, Sparkles, ChevronRight, Headphones } from 'lucide-react';

export function QuranStoriesModal() {
  const { isQuranStoriesModalOpen, setIsQuranStoriesModalOpen, showToast } = useNoor();

  if (!isQuranStoriesModalOpen) return null;

  const stories = [
    {
      title: "Prophet Yusuf (AS): The Best of Stories",
      surah: "Surah Yusuf (12)",
      desc: "A timeless Quranic narrative of patience, trials in the well, resilience against temptation, and ultimate triumph.",
      image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?w=300&auto=format&fit=crop&q=80"
    },
    {
      title: "People of the Cave (Ashab al-Kahf)",
      surah: "Surah Al-Kahf (18)",
      desc: "Young believers who stood firm upon faith against tyranny and were protected by Allah in a miraculous deep sleep.",
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=300&auto=format&fit=crop&q=80"
    },
    {
      title: "Prophet Musa (AS) & The Parting of the Sea",
      surah: "Surah Ta-Ha (20) & Ash-Shu'ara (26)",
      desc: "The confrontation with Pharaoh, unwavering trust in Allah, and the miraculous salvation of Bani Israil.",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0b101e] border border-amber-500/30 rounded-3xl shadow-2xl shadow-amber-950/80 flex flex-col h-[600px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-amber-950/60 via-[#0d1427] to-[#0b101e] border-b border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-600 p-1 flex items-center justify-center shadow-md">
              <BookOpen className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-syne">Stories from the Quran</h3>
              <span className="text-[11px] text-slate-400">Authentic Lessons & Historical Exegesis</span>
            </div>
          </div>

          <button
            onClick={() => setIsQuranStoriesModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stories List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#0e162a] border border-white/[0.06] hover:border-amber-500/30 transition-all flex flex-col sm:flex-row gap-4 group"
            >
              <div className="w-full sm:w-28 h-24 rounded-xl overflow-hidden flex-shrink-0 relative">
                <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-amber-400 font-semibold">{story.surah}</span>
                  <h4 className="text-xs font-bold text-slate-100 mt-0.5">{story.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{story.desc}</p>
                </div>

                <div className="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-white/[0.04]">
                  <button
                    onClick={() => showToast(`Playing narrative audio: ${story.title}`, "info")}
                    className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    <Headphones className="w-3 h-3" />
                    <span>Listen Story</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
