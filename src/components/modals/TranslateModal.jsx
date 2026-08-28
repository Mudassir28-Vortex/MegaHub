import React, { useState } from 'react';
import { useNoor } from '../../context/NoorContext';
import { Globe2, X, Search, Check, Sparkles } from 'lucide-react';

export function TranslateModal() {
  const { isTranslateModalOpen, setIsTranslateModalOpen, showToast } = useNoor();

  const [selectedLang, setSelectedLang] = useState('ur');

  const translations = [
    { code: 'ur', name: 'Urdu', author: 'Fateh Muhammad Jalandhry', text: 'شروع اللہ کا نام لے کر جو بڑا مہربان نہایت رحم والا ہے' },
    { code: 'en', name: 'English', author: 'Saheeh International', text: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.' },
    { code: 'tr', name: 'Turkish', author: 'Diyanet Isleri', text: 'Rahman ve Rahim olan Allah\'in adiyla.' },
    { code: 'id', name: 'Indonesian', author: 'Kemenag', text: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.' },
    { code: 'fr', name: 'French', author: 'Muhammad Hamidullah', text: 'Au nom d\'Allah, le Tout Misericordieux, le Tres Misericordieux.' },
    { code: 'bn', name: 'Bengali', author: 'Muhiuddin Khan', text: 'পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে শুরু করছি।' },
    { code: 'hi', name: 'Hindi', author: 'Farooq Khan & Nadwi', text: 'अल्लाह के नाम से, जो बड़ा मेहरबान, बेहद रहम वाला है।' },
  ];

  if (!isTranslateModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0b101e] border border-amber-500/30 rounded-3xl shadow-2xl shadow-amber-950/80 flex flex-col h-[600px] max-h-[90vh] overflow-hidden animate-slide-up">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-amber-950/60 via-[#0d1427] to-[#0b101e] border-b border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-600 to-yellow-600 p-1 flex items-center justify-center shadow-md">
              <Globe2 className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-syne">Quran Translations</h3>
              <span className="text-[11px] text-slate-400">50+ Verified Global Languages</span>
            </div>
          </div>

          <button
            onClick={() => setIsTranslateModalOpen(false)}
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of translations */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {translations.map((item) => {
            const isSelected = selectedLang === item.code;
            return (
              <div
                key={item.code}
                onClick={() => {
                  setSelectedLang(item.code);
                  showToast(`Selected ${item.name} translation`, "info");
                }}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-400/50 shadow-md'
                    : 'bg-[#0e162a] hover:bg-[#121c35] border-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between pb-1 border-b border-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-100">{item.name}</span>
                    <span className="text-[10px] text-slate-400">({item.author})</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                </div>
                <p className="text-xs text-slate-200 mt-2 leading-relaxed font-serif">
                  "{item.text}"
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-[#080d19] border-t border-white/[0.08] flex items-center justify-between text-xs">
          <span className="text-slate-400">Translations vetted by recognized Islamic academies</span>
          <button
            onClick={() => setIsTranslateModalOpen(false)}
            className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors"
          >
            Apply Translation
          </button>
        </div>

      </div>
    </div>
  );
}
