import React, { useState, useMemo } from 'react';
import { useNoor } from '../../context/NoorContext';
import { ReciterCard } from '../reciters/ReciterCard';
import { ReciterProfileView } from '../reciters/ReciterProfileView';
import { 
  Search, 
  X, 
  Heart, 
  History, 
  Sparkles, 
  Filter, 
  ArrowUpDown, 
  Radio, 
  Play, 
  Clock, 
  RotateCcw,
  BookOpen
} from 'lucide-react';

export function ReciterPageView() {
  const { 
    qariList, 
    activeReciterProfileId, 
    setActiveReciterProfileId,
    favoriteQaris,
    recentlyPlayed,
    playSurahWithQari,
    showToast
  } = useNoor();

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All'); // 'All' | 'Murattal' | 'Mujawwad' | 'Muallim' | 'Kids Repeat'
  const [filterFavoritesOnly, setFilterFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'alpha'

  // If a Qari profile is currently active, render the dedicated profile view
  const activeQari = useMemo(() => {
    if (!activeReciterProfileId) return null;
    return qariList.find(q => q.id === activeReciterProfileId) || null;
  }, [activeReciterProfileId, qariList]);

  // Filtered & Sorted Reciters List
  const filteredReciters = useMemo(() => {
    return qariList
      .filter(qari => {
        // Search filter (English, Arabic, Style, Country)
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = 
          !q ||
          qari.name.toLowerCase().includes(q) ||
          qari.shortName?.toLowerCase().includes(q) ||
          qari.arabicName.includes(q) ||
          qari.style.toLowerCase().includes(q) ||
          qari.country.toLowerCase().includes(q);

        // Recitation type filter
        const matchesType = 
          selectedType === 'All' || 
          qari.recitationType === selectedType;

        // Favorites filter
        const matchesFavorite = 
          !filterFavoritesOnly || 
          favoriteQaris.includes(qari.id);

        return matchesSearch && matchesType && matchesFavorite;
      })
      .sort((a, b) => {
        if (sortBy === 'alpha') {
          return a.name.localeCompare(b.name);
        }
        // Default popular rank
        return (a.popularRank || 99) - (b.popularRank || 99);
      });
  }, [qariList, searchQuery, selectedType, filterFavoritesOnly, favoriteQaris, sortBy]);

  // If viewing a Qari's profile
  if (activeQari) {
    return (
      <ReciterProfileView 
        qari={activeQari} 
        onBack={() => setActiveReciterProfileId(null)} 
      />
    );
  }

  // Format relative timestamp
  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Recently';
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0c1427]/90 via-[#0a1122]/95 to-[#060a14] p-6 sm:p-7 rounded-3xl border border-white/[0.08] shadow-2xl backdrop-blur-xl relative overflow-hidden">
        
        {/* Subtle Decorative Geometry */}
        <div className="absolute right-0 top-0 w-64 h-64 opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-emerald-400">
            <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
          </svg>
        </div>

        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Radio className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-syne">
              Authentic Quran Recitations
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-syne tracking-tight">
            Quran Reciters
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Listen to authentic Quran recitations from trusted Qaris. Discover diverse recitation styles, Murattal, Mujawwad, and educational Muallim recordings.
          </p>
        </div>

        {/* Total Catalog Badge */}
        <div className="flex items-center gap-3 relative z-10 self-start md:self-auto">
          <div className="px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm text-right">
            <div className="text-lg font-bold text-white font-mono">{qariList.length}</div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Trusted Qaris</div>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm text-right">
            <div className="text-lg font-bold text-emerald-300 font-mono">114</div>
            <div className="text-[10px] uppercase tracking-wider text-emerald-400">Surahs / Qari</div>
          </div>
        </div>

      </div>

      {/* Recently Played Strip (Requirement 11) */}
      {recentlyPlayed && recentlyPlayed.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-syne">
              <History className="w-3.5 h-3.5 text-emerald-400" />
              <span>Recently Played</span>
            </h2>
            <span className="text-[11px] text-slate-500">Quick Resume</span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            {recentlyPlayed.slice(0, 6).map((item, idx) => {
              const targetQari = qariList.find(q => q.id === item.qariId) || qariList[0];
              return (
                <div
                  key={`${item.qariId}-${item.surahNumber}-${idx}`}
                  onClick={() => playSurahWithQari(targetQari, item.surahNumber)}
                  className="flex-shrink-0 flex items-center gap-3 p-3 rounded-2xl bg-[#0b1222]/80 hover:bg-[#111a30] border border-white/[0.08] hover:border-emerald-500/40 transition-all cursor-pointer group shadow-sm"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate max-w-[130px] font-syne">
                        {item.surahName}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">
                        ({item.surahNumber})
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 truncate max-w-[150px]">
                      {item.qariName}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search & Filters Toolbar (Requirement 1, 8, 9) */}
      <div className="space-y-4 bg-[#090f1d]/80 backdrop-blur-xl p-4 sm:p-5 rounded-3xl border border-white/[0.08] shadow-xl">
        
        {/* Large Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Reciter by name (e.g. Mishary, Husary, Sudais, Minshawi, عبد الباسط)..."
            className="w-full bg-[#060a14] border border-white/[0.1] focus:border-emerald-500/70 focus:ring-1 focus:ring-emerald-500/30 rounded-2xl pl-11 pr-11 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/[0.08] transition-colors"
              title="Clear Search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pt-1 border-t border-white/[0.06]">
          
          {/* Recitation Types Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
            <span className="text-xs text-slate-500 font-semibold mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Style:
            </span>
            {['All', 'Murattal', 'Mujawwad', 'Muallim', 'Kids Repeat'].map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/50 shadow-sm shadow-emerald-950/40'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white border border-transparent hover:bg-white/[0.08]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Right Filters: Favorites Only & Sort */}
          <div className="flex items-center gap-2 self-start lg:self-auto">
            
            {/* Favorites Toggle */}
            <button
              onClick={() => setFilterFavoritesOnly(!filterFavoritesOnly)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                filterFavoritesOnly
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white border-white/[0.06]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${filterFavoritesOnly ? 'fill-rose-400 text-rose-400' : 'text-slate-400'}`} />
              <span>Favorites ({favoriteQaris.length})</span>
            </button>

            {/* Sort Selector */}
            <div className="flex items-center gap-1 bg-[#060a14] border border-white/[0.08] rounded-xl p-1 text-xs">
              <button
                onClick={() => setSortBy('popular')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  sortBy === 'popular'
                    ? 'bg-white/[0.1] text-emerald-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Popular
              </button>
              <button
                onClick={() => setSortBy('alpha')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  sortBy === 'alpha'
                    ? 'bg-white/[0.1] text-emerald-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                A-Z
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Reciter Grid / Results Section */}
      <div className="space-y-3">
        
        {/* Results Header Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span>
            Showing <strong className="text-white">{filteredReciters.length}</strong> {filteredReciters.length === 1 ? 'reciter' : 'reciters'}
            {selectedType !== 'All' && <span> • Style: <strong className="text-emerald-400">{selectedType}</strong></span>}
            {filterFavoritesOnly && <span className="text-rose-400 font-medium"> • Favorites Only</span>}
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>Clear search "{searchQuery}"</span>
            </button>
          )}
        </div>

        {/* Empty States */}
        {filteredReciters.length === 0 ? (
          <div className="text-center py-16 px-6 bg-[#090f1d]/90 rounded-3xl border border-white/[0.08] space-y-4 max-w-lg mx-auto">
            {filterFavoritesOnly ? (
              <>
                <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mx-auto">
                  <Heart className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white font-syne">
                    You haven't added any favorite reciters yet.
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Explore our trusted catalog of world-renowned Qaris and tap the heart icon on any reciter card to save them here for quick access.
                  </p>
                </div>
                <button
                  onClick={() => { setFilterFavoritesOnly(false); setSelectedType('All'); setSearchQuery(''); }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black text-xs font-bold shadow-lg shadow-emerald-950/50 transition-all cursor-pointer"
                >
                  Explore Reciters
                </button>
              </>
            ) : (
              <>
                <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                  <Radio className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white font-syne">
                    No reciters found
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    No Qaris matched your search "{searchQuery}". Try searching by English transliteration, Arabic spelling (e.g. مشاري, الحصري, السديس), or clear filters.
                  </p>
                </div>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedType('All'); setFilterFavoritesOnly(false); }}
                  className="px-5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-all cursor-pointer"
                >
                  Reset All Filters
                </button>
              </>
            )}
          </div>
        ) : (
          /* Responsive Reciter Cards Grid (Requirement 2 & 14) */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredReciters.map(qari => (
              <ReciterCard
                key={qari.id}
                qari={qari}
                onOpenProfile={(id) => setActiveReciterProfileId(id)}
              />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
