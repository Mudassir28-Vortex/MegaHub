import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { 
  Compass, 
  X, 
  MapPin, 
  Bell, 
  BellOff, 
  Clock, 
  Sun, 
  Moon, 
  Sunrise, 
  Sunset,
  Navigation
} from 'lucide-react';

export function PrayerTimesModal() {
  const { 
    isPrayerTimesModalOpen, 
    setIsPrayerTimesModalOpen, 
    selectedCity, 
    setSelectedCity, 
    prayerCities,
    prayerSchedule,
    prayerReminderEnabled,
    setPrayerReminderEnabled,
    showToast 
  } = useNoor();

  const [activeTab, setActiveTab] = useState('times'); // 'times' | 'qibla'

  if (!isPrayerTimesModalOpen) return null;

  const prayers = [
    { name: "Fajr", time: prayerSchedule.fajr, icon: Sunrise, color: "text-indigo-400" },
    { name: "Sunrise", time: prayerSchedule.sunrise, icon: Sun, color: "text-amber-400" },
    { name: "Dhuhr", time: prayerSchedule.dhuhr, icon: Sun, color: "text-amber-300" },
    { name: "Asr", time: prayerSchedule.asr, icon: Sun, color: "text-orange-400", next: true },
    { name: "Maghrib", time: prayerSchedule.maghrib, icon: Sunset, color: "text-rose-400" },
    { name: "Isha", time: prayerSchedule.isha, icon: Moon, color: "text-indigo-300" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#0b101e] border border-emerald-500/30 rounded-3xl shadow-2xl shadow-emerald-950/80 flex flex-col max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/60 via-[#0d1427] to-[#0b101e] border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 p-1 flex items-center justify-center shadow-md">
              <Clock className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 font-syne">Prayer Times & Qibla</h3>
                <span className="px-1.5 py-0.2 text-[9px] font-extrabold uppercase bg-emerald-500/30 text-emerald-300 rounded border border-emerald-400/40">
                  Accurate Timings
                </span>
              </div>
              <span className="text-[11px] text-slate-400">{selectedCity.name} • Calculation: Karachi (UISC)</span>
            </div>
          </div>

          <button
            onClick={() => setIsPrayerTimesModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* City Switcher Bar */}
        <div className="bg-[#090e1b] px-4 py-2 border-b border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>Select City:</span>
          </div>

          <select
            value={selectedCity.name}
            onChange={(e) => {
              const city = prayerCities.find(c => c.name === e.target.value);
              if (city) {
                setSelectedCity(city);
                showToast(`Location set to ${city.name}`, "info");
              }
            }}
            className="bg-[#11192e] text-xs text-slate-200 border border-white/[0.1] rounded-xl px-2.5 py-1 outline-none"
          >
            {prayerCities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          
          {/* Next Prayer Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-emerald-900/30 border border-emerald-500/30 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400">Upcoming Salah</span>
              <h4 className="text-xl font-bold text-emerald-300 font-syne mt-0.5">
                {prayerSchedule.nextPrayer} • {prayerSchedule.nextPrayerTime}
              </h4>
              <span className="text-[11px] text-amber-300 font-mono">
                {prayerSchedule.remainingFormatted} remaining
              </span>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-2xl">
              🕌
            </div>
          </div>

          {/* 5 Prayers Grid */}
          <div className="space-y-2">
            {prayers.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border flex items-center justify-between transition-colors ${
                    p.next
                      ? 'bg-emerald-500/10 border-emerald-400/50 shadow-sm'
                      : 'bg-[#0e162a] border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${p.color}`} />
                    </div>
                    <span className={`text-xs font-bold ${p.next ? 'text-emerald-300' : 'text-slate-200'}`}>
                      {p.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-100">
                      {p.time}
                    </span>
                    {p.next && (
                      <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-emerald-500/30 text-emerald-300 rounded-md">
                        Next
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Qibla Direction Compass Preview */}
          <div className="p-4 rounded-2xl bg-[#0e162a] border border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <Navigation className="w-5 h-5 text-amber-400 rotate-45 animate-pulse" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-100">Qibla Direction</h5>
                <span className="text-[11px] text-slate-400">267.4° West-Southwest from {selectedCity.name.split(',')[0]}</span>
              </div>
            </div>

            <span className="font-mono text-xs text-amber-300 font-bold">
              🕋 Makkah: 2,750 km
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <button
            onClick={() => {
              setPrayerReminderEnabled(!prayerReminderEnabled);
              showToast(prayerReminderEnabled ? "Adhan disabled" : "Adhan enabled", "info");
            }}
            className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400"
          >
            {prayerReminderEnabled ? <Bell className="w-4 h-4 text-emerald-400" /> : <BellOff className="w-4 h-4 text-slate-500" />}
            <span>Adhan Notification: {prayerReminderEnabled ? "Enabled" : "Disabled"}</span>
          </button>

          <button
            onClick={() => setIsPrayerTimesModalOpen(false)}
            className="px-4 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-semibold"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
