import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Sliders, 
  Globe, 
  Volume2, 
  BookOpen, 
  Sparkles, 
  Moon, 
  Bell, 
  ShieldCheck, 
  Save, 
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

export function SettingsPageView() {
  const { 
    language, 
    setLanguage, 
    languages, 
    selectedQari, 
    selectQari, 
    qariList, 
    readerTheme, 
    setReaderTheme, 
    tajweedEnabled, 
    setTajweedEnabled, 
    prayerReminderEnabled, 
    setPrayerReminderEnabled,
    selectedCity,
    setSelectedCity,
    prayerCities,
    playbackSpeed,
    setPlaybackSpeed,
    showToast 
  } = useNoor();

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveAll = () => {
    setSavedSuccess(true);
    showToast("Preferences saved to local storage successfully", "success");
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-[#0d1629] to-[#070b16] border border-white/[0.08] p-6 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>Application Settings & Preferences</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-syne">
            Customization & Quran Experience
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-outfit mt-1">
            Configure reciter audio, Tajweed color coding, prayer notifications, and UI languages.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all cursor-pointer flex-shrink-0"
        >
          {savedSuccess ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{savedSuccess ? 'Settings Saved' : 'Save Preferences'}</span>
        </button>
      </div>

      {/* Settings Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* 1. Language & Locale */}
        <div className="bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Globe className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-slate-100 font-syne">UI & Quran Language</h3>
            </div>
            <p className="text-xs text-slate-400 font-outfit mb-4">
              Switch the complete user interface and translations between 10 supported world languages.
            </p>

            <div className="grid grid-cols-2 gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    showToast(`Language set to ${lang.label}`, "info");
                  }}
                  className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between ${
                    language === lang.code
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm shadow-emerald-950'
                      : 'bg-[#090f1d] hover:bg-[#121c32] text-slate-300 border-white/[0.06]'
                  }`}
                >
                  <span>{lang.label}</span>
                  <span className="text-[10px] font-mono opacity-60 uppercase">{lang.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Reciter & Audio Engine */}
        <div className="bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Volume2 className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-slate-100 font-syne">Default Qari & Audio Recitation</h3>
            </div>
            <p className="text-xs text-slate-400 font-outfit mb-4">
              Choose your primary verified Qari for synchronized recitation playback.
            </p>

            <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar pr-1">
              {qariList.slice(0, 5).map((qari) => (
                <button
                  key={qari.id}
                  onClick={() => selectQari(qari, false)}
                  className={`w-full p-2.5 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between ${
                    selectedQari.id === qari.id
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-[#090f1d] hover:bg-[#121c32] text-slate-300 border-white/[0.06]'
                  }`}
                >
                  <div>
                    <span className="block font-bold">{qari.name}</span>
                    <span className="text-[10px] text-slate-400">{qari.style}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">{qari.quality}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] mt-4 flex items-center justify-between">
            <span className="text-xs text-slate-400">Recitation Speed:</span>
            <div className="flex items-center gap-1.5">
              {[0.75, 1.0, 1.25, 1.5].map((spd) => (
                <button
                  key={spd}
                  onClick={() => { setPlaybackSpeed(spd); showToast(`Speed set to ${spd}x`, "info"); }}
                  className={`px-2 py-1 rounded-lg text-xs font-mono font-bold ${
                    playbackSpeed === spd ? 'bg-amber-500 text-slate-950' : 'bg-white/[0.05] text-slate-400'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Tajweed & Reader Theme */}
        <div className="bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Sparkles className="w-5 h-5 text-sky-400" />
              <h3 className="text-base font-bold text-slate-100 font-syne">Tajweed & Canvas Aesthetics</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-[#090f1d] border border-white/[0.06]">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Color-Coded Tajweed</h4>
                  <p className="text-[10px] text-slate-400">Highlight Ghunnah, Madd, Qalqalah, and Ikhfa</p>
                </div>
                <button
                  onClick={() => { setTajweedEnabled(!tajweedEnabled); showToast(`Tajweed highlighting ${!tajweedEnabled ? 'enabled' : 'disabled'}`, "info"); }}
                  className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                    tajweedEnabled ? 'bg-emerald-500' : 'bg-slate-700'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    tajweedEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-300 block mb-2">Mushaf Canvas Theme</span>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'midnight', label: 'Midnight', bg: 'bg-[#070b16]', border: 'border-white/20' },
                    { id: 'emerald', label: 'Emerald', bg: 'bg-[#061814]', border: 'border-emerald-500/40' },
                    { id: 'gold', label: 'Gold', bg: 'bg-[#1a140a]', border: 'border-amber-500/40' },
                    { id: 'sepia', label: 'Madrasah', bg: 'bg-[#15110c]', border: 'border-orange-500/40' }
                  ].map((thm) => (
                    <button
                      key={thm.id}
                      onClick={() => { setReaderTheme(thm.id); showToast(`Theme switched to ${thm.label}`, "info"); }}
                      className={`p-2 rounded-xl border text-center text-xs font-bold ${thm.bg} ${
                        readerTheme === thm.id ? `${thm.border} ring-2 ring-emerald-400 text-white` : 'border-white/[0.06] text-slate-400'
                      }`}
                    >
                      {thm.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Prayer City & Adhan */}
        <div className="bg-[#0b101e] border border-white/[0.08] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Moon className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-bold text-slate-100 font-syne">Prayer City & Alerts</h3>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-slate-300 block mb-2">Selected Location</span>
                <select
                  value={selectedCity.id}
                  onChange={(e) => {
                    const city = prayerCities.find(c => c.id === e.target.value);
                    if (city) {
                      setSelectedCity(city);
                      showToast(`City set to ${city.name}`, "success");
                    }
                  }}
                  className="w-full bg-[#090f1d] border border-white/[0.08] text-xs font-semibold text-slate-200 rounded-xl p-2.5 outline-none"
                >
                  {prayerCities.map((city) => (
                    <option key={city.id} value={city.id} className="bg-[#0b101e]">
                      {city.name}, {city.country}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-[#090f1d] border border-white/[0.06]">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Prayer Reminders</h4>
                  <p className="text-[10px] text-slate-400">Gentle spoken adhan alert at prayer time</p>
                </div>
                <button
                  onClick={() => { setPrayerReminderEnabled(!prayerReminderEnabled); showToast(`Prayer reminders ${!prayerReminderEnabled ? 'enabled' : 'disabled'}`, "info"); }}
                  className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                    prayerReminderEnabled ? 'bg-indigo-500' : 'bg-slate-700'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                    prayerReminderEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
