import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Moon, 
  Sun, 
  Clock, 
  MapPin, 
  Bell, 
  BellOff, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2,
  Calendar,
  Volume2
} from 'lucide-react';

export function DeenPageView() {
  const { 
    selectedCity, 
    setSelectedCity, 
    prayerCities, 
    prayerSchedule, 
    prayerReminderEnabled, 
    setPrayerReminderEnabled,
    dailyReminder,
    showToast 
  } = useNoor();

  const [activeDhikrCount, setActiveDhikrCount] = useState(33);
  const [currentTasbeeh, setCurrentTasbeeh] = useState(0);

  const authenticDuas = [
    {
      title: "Morning Remembrance",
      arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ",
      translation: "We have entered a new morning and the entire dominion belongs to Allah, and all praise is for Allah.",
      reference: "Sahih Muslim 2723"
    },
    {
      title: "Seeking Beneficial Knowledge",
      arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلاً مُتَقَبَّلاً",
      translation: "O Allah, I ask You for knowledge that is of benefit, a good provision, and deeds that will be accepted.",
      reference: "Sunan Ibn Majah 925"
    },
    {
      title: "Forgiveness & Mercy (Sayyid al-Istighfar)",
      arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ",
      translation: "O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant.",
      reference: "Sahih al-Bukhari 6306"
    }
  ];

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-950/60 via-[#0d1629] to-[#070b16] border border-indigo-500/20 p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-2">
            <Moon className="w-3.5 h-3.5" />
            <span>Daily Deen & Worldwide Prayer Schedule</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-syne">
            Salah Times, Qibla & Authentic Adhkar
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-outfit mt-1">
            Track daily obligatory prayers, maintain your daily Adhkar routines, and recite verified prophetic supplications.
          </p>
        </div>

        {/* City Selector */}
        <div className="flex items-center gap-2 bg-[#0a101f] p-1.5 rounded-2xl border border-white/[0.08]">
          <MapPin className="w-4 h-4 text-indigo-400 ml-2" />
          <select
            value={selectedCity.id}
            onChange={(e) => {
              const city = prayerCities.find(c => c.id === e.target.value);
              if (city) {
                setSelectedCity(city);
                showToast(`Prayer location set to ${city.name}`, "success");
              }
            }}
            className="bg-transparent text-xs font-bold text-slate-200 outline-none pr-3 cursor-pointer py-1"
          >
            {prayerCities.map((city) => (
              <option key={city.id} value={city.id} className="bg-[#0b101e] text-slate-200">
                {city.name} ({city.country})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 5 Daily Prayers Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {(prayerSchedule?.prayers || []).map((p, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
              p.isNext
                ? 'bg-gradient-to-b from-indigo-500/20 to-blue-500/10 border-indigo-400/60 shadow-lg shadow-indigo-950/50'
                : 'bg-[#0b101e] border-white/[0.06]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-300 font-syne">{p.name}</span>
              {p.isNext && (
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase rounded bg-indigo-500 text-white">
                  Next
                </span>
              )}
            </div>
            <span className="text-lg sm:text-xl font-bold font-mono text-slate-100">{p.time}</span>
            <span className="text-[10px] text-slate-400 mt-2 font-quran">{p.arabic}</span>
          </div>
        ))}
      </div>

      {/* Dua & Digital Tasbeeh Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Authentic Prophetic Duas */}
        <div className="lg:col-span-8 bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-100 font-syne">Verified Daily Prophetic Supplications (الأدعية النبوية)</h2>
            <span className="text-xs font-mono text-emerald-400">Authentic Sources Only</span>
          </div>

          <div className="flex flex-col gap-3">
            {authenticDuas.map((dua, i) => (
              <div key={i} className="p-4 rounded-2xl bg-[#090f1d] border border-white/[0.06] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">{dua.title}</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-white/[0.05] px-2 py-0.5 rounded">{dua.reference}</span>
                </div>
                <p className="text-base font-quran text-emerald-200 text-right leading-loose" dir="rtl">
                  {dua.arabic}
                </p>
                <p className="text-xs text-slate-400 font-outfit italic">
                  "{dua.translation}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Tasbeeh Counter */}
        <div className="lg:col-span-4 bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between items-center text-center">
          <div className="w-full">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">Digital Tasbeeh</span>
            <h3 className="text-base font-bold text-slate-100 font-syne mb-2">SubhanAllah • Alhamdulillah • Allahu Akbar</h3>
            <p className="text-xs text-slate-400 font-outfit">Tap the counter circle to increment your daily dhikr.</p>
          </div>

          {/* Big Interactive Tap Counter */}
          <div 
            onClick={() => {
              setCurrentTasbeeh(prev => (prev + 1) % (activeDhikrCount + 1));
              if (currentTasbeeh + 1 === activeDhikrCount) {
                showToast(`Alhamdulillah! Completed ${activeDhikrCount} Tasbeeh cycle`, "success");
              }
            }}
            className="w-40 h-40 rounded-full bg-gradient-to-tr from-indigo-600/30 to-blue-600/20 border-2 border-indigo-400/40 hover:border-indigo-400 flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-all shadow-xl shadow-indigo-950/50 my-6"
          >
            <span className="text-4xl font-black font-mono text-slate-100">{currentTasbeeh}</span>
            <span className="text-xs font-mono text-indigo-300">/ {activeDhikrCount}</span>
          </div>

          <div className="w-full flex items-center justify-between pt-4 border-t border-white/[0.06]">
            <button
              onClick={() => setCurrentTasbeeh(0)}
              className="text-xs text-slate-400 hover:text-rose-400 transition-colors font-mono"
            >
              Reset Counter
            </button>
            <div className="flex items-center gap-1.5">
              {[33, 100].map(cnt => (
                <button
                  key={cnt}
                  onClick={() => { setActiveDhikrCount(cnt); setCurrentTasbeeh(0); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                    activeDhikrCount === cnt ? 'bg-indigo-500 text-white' : 'bg-white/[0.05] text-slate-400'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
