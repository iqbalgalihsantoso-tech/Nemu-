import React from 'react';
import { Search, MapPin, SlidersHorizontal, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedDistrict: string;
  onDistrictChange: (district: string) => void;
  onQuickThemeClick: (theme: string) => void;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  selectedDistrict,
  onDistrictChange,
  onQuickThemeClick,
  onOpenMobileFilters,
  activeFilterCount,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:pt-14 sm:pb-16 bg-gradient-to-b from-white via-slate-50/60 to-transparent border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Container */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-nemu-navy-50 border border-slate-200 text-xs font-semibold text-nemu-navy">
            <Sparkles className="w-3.5 h-3.5 text-nemu-accent" />
            <span>Platform Penemuan Tempat Lokal Kota Bandar Lampung</span>
          </div>

          {/* Exact Headline as requested */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-nemu-navy tracking-tight leading-tight">
            Temuin tempat yang cocok <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-nemu-navy via-slate-800 to-nemu-accent">
              buat kamu.
            </span>
          </h1>

          {/* Exact Sub-headline as requested */}
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Cari tempat nongkrong, nugas, kuliner UMKM, atau santai keluarga di Bandar Lampung.
          </p>

          {/* Search Box Bar */}
          <div className="pt-2">
            <div className="bg-white p-2 rounded-2xl shadow-card border border-slate-200/90 flex flex-col sm:flex-row items-center gap-2 transition-all focus-within:border-nemu-navy/40 focus-within:ring-2 focus-within:ring-nemu-navy/10">
              
              {/* Keyword Search Input with exact placeholder */}
              <div className="flex items-center gap-3 px-3 w-full py-1">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari cafe nugas di Way Halim, mie ayam Pahoman, dll..."
                  className="w-full text-xs sm:text-sm md:text-base text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="text-xs text-slate-400 hover:text-slate-600 font-bold px-1"
                    title="Hapus pencarian"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Area Quick Dropdown (Desktop) */}
              <div className="hidden sm:flex items-center border-l border-slate-200 pl-3 pr-2 py-1 shrink-0">
                <MapPin className="w-4 h-4 text-nemu-accent mr-1.5 shrink-0" />
                <select
                  value={selectedDistrict}
                  onChange={(e) => onDistrictChange(e.target.value)}
                  className="text-xs font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer pr-1"
                >
                  <option value="all">Semua Area</option>
                  <option value="Pahoman">Pahoman</option>
                  <option value="Way Halim">Way Halim</option>
                  <option value="Teluk Betung">Teluk Betung</option>
                  <option value="Kedaton">Kedaton</option>
                  <option value="Enggal">Enggal</option>
                  <option value="Rajabasa">Rajabasa</option>
                  <option value="Sukarame">Sukarame</option>
                  <option value="Kemiling">Kemiling</option>
                </select>
              </div>

              {/* Mobile Filter Toggle Button */}
              <div className="flex sm:hidden w-full gap-2 pt-1 border-t border-slate-100">
                <button
                  onClick={onOpenMobileFilters}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-nemu-navy" />
                  Filter Cepat {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </button>
              </div>

            </div>
          </div>

          {/* Quick Theme Intent Chips */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2 text-xs">
            <span className="text-slate-400 font-medium text-[11px] mr-1">Rekomendasi Cepat:</span>
            {[
              { label: 'Spot Nugas', filter: 'Nugas/WFC' },
              { label: 'Makan Bareng Keluarga', filter: 'Makan Bareng Keluarga' },
              { label: 'Ngopi Pagi', filter: 'Ngopi Pagi' },
              { label: 'Buka 24 Jam', filter: '24hours' },
              { label: 'Hemat < 25rb', filter: 'budget' },
            ].map((tag) => (
              <button
                key={tag.label}
                onClick={() => onQuickThemeClick(tag.filter)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-600 hover:text-nemu-navy border border-slate-200 transition-all font-medium text-[11px]"
              >
                {tag.label}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
