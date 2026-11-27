import React, { useState } from 'react';
import { Place, District, Category } from '../types';
import { PlaceCard } from './PlaceCard';
import { FilterSidebar } from './FilterSidebar';
import { FilterCriteria } from '../utils/filterEngine';
import { 
  Search, SlidersHorizontal, ArrowUpDown, SearchX, X, RotateCcw, 
  MapPin, Sparkles, Filter 
} from 'lucide-react';

interface SearchExplorePageProps {
  places: Place[];
  criteria: FilterCriteria;
  onUpdateCriteria: (updater: (prev: FilterCriteria) => FilterCriteria) => void;
  onResetCriteria: () => void;
  onSelectPlace: (place: Place) => void;
  isShimmering: boolean;
}

export const SearchExplorePage: React.FC<SearchExplorePageProps> = ({
  places,
  criteria,
  onUpdateCriteria,
  onResetCriteria,
  onSelectPlace,
  isShimmering,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Calculate active filter count
  const activeCount = 
    criteria.selectedDistricts.length +
    criteria.selectedCategories.length +
    (criteria.budget !== 'all' ? 1 : 0) +
    criteria.selectedFacilities.length +
    criteria.selectedPurposes.length +
    (criteria.query.trim() !== '' ? 1 : 0);

  // Quick togglers
  const toggleDistrict = (district: District) => {
    onUpdateCriteria((prev) => ({
      ...prev,
      selectedDistricts: prev.selectedDistricts.includes(district)
        ? prev.selectedDistricts.filter((d) => d !== district)
        : [...prev.selectedDistricts, district],
    }));
  };

  const toggleCategory = (category: Category) => {
    onUpdateCriteria((prev) => ({
      ...prev,
      selectedCategories: prev.selectedCategories.includes(category)
        ? prev.selectedCategories.filter((c) => c !== category)
        : [...prev.selectedCategories, category],
    }));
  };

  const handleBudgetChange = (budget: 'all' | 'under25' | '25to50' | 'above50') => {
    onUpdateCriteria((prev) => ({ ...prev, budget }));
  };

  const toggleFacility = (facility: string) => {
    onUpdateCriteria((prev) => ({
      ...prev,
      selectedFacilities: prev.selectedFacilities.includes(facility)
        ? prev.selectedFacilities.filter((f) => f !== facility)
        : [...prev.selectedFacilities, facility],
    }));
  };

  const togglePurpose = (purpose: string) => {
    onUpdateCriteria((prev) => ({
      ...prev,
      selectedPurposes: prev.selectedPurposes.includes(purpose)
        ? prev.selectedPurposes.filter((p) => p !== purpose)
        : [...prev.selectedPurposes, purpose],
    }));
  };

  const handleSearchChange = (val: string) => {
    onUpdateCriteria((prev) => ({ ...prev, query: val }));
  };

  const handleSortChange = (val: 'relevance' | 'price-asc' | 'newest') => {
    onUpdateCriteria((prev) => ({ ...prev, sortBy: val }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      
      {/* 1. Header Pencarian & Active Filter Bar */}
      <div className="space-y-4">
        
        {/* Main Search Input & Mobile Filter Toggle */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch">
          
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={criteria.query}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Cari tempat, kuliner, bebek belur, kopi, area, atau fasilitas..."
              className="w-full pl-12 pr-10 py-3 rounded-2xl bg-white border border-slate-200/90 shadow-subtle text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-nemu-navy/20 focus:border-nemu-navy transition-all"
            />
            {criteria.query && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-3.5 p-0.5 text-slate-400 hover:text-slate-700 font-bold"
                title="Hapus pencarian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 shadow-subtle text-xs font-bold text-slate-800 shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4 text-nemu-navy" />
            <span>Filter Kriteria</span>
            {activeCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-nemu-accent text-white text-[11px] flex items-center justify-center font-black">
                {activeCount}
              </span>
            )}
          </button>

        </div>

        {/* Results Count & Sorting Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-nemu-navy tracking-tight">
              Jelajah Tempat Bandar Lampung
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
              Menampilkan <strong className="text-slate-900">{places.length} tempat</strong> di Bandar Lampung
            </p>
          </div>

          {/* 3. Sorting Control */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Urutkan:</span>
            <select
              value={criteria.sortBy}
              onChange={(e) => handleSortChange(e.target.value as any)}
              className="text-xs font-bold py-2 px-3 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none cursor-pointer shadow-subtle"
            >
              <option value="relevance">Paling Relevan</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="newest">Terbaru Ditambahkan</option>
            </select>
          </div>
        </div>

        {/* Removable Active Filter Chips Bar */}
        {activeCount > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 p-3 rounded-2xl bg-slate-100/70 border border-slate-200/80">
            <span className="text-[11px] font-bold text-slate-500 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-nemu-accent" />
              Filter Aktif:
            </span>

            {/* Keyword Chip */}
            {criteria.query.trim() && (
              <button
                onClick={() => handleSearchChange('')}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-nemu-navy text-white px-2.5 py-1 rounded-full shadow-xs hover:bg-slate-800"
              >
                <span>Kata Kunci: "{criteria.query}"</span>
                <X className="w-3 h-3" />
              </button>
            )}

            {/* Districts Chips */}
            {criteria.selectedDistricts.map((dist) => (
              <button
                key={dist}
                onClick={() => toggleDistrict(dist)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-slate-800 border border-slate-200 px-2.5 py-1 rounded-full shadow-xs hover:bg-slate-50"
              >
                <span>Area: {dist}</span>
                <X className="w-3 h-3 text-slate-400 hover:text-slate-700" />
              </button>
            ))}

            {/* Categories Chips */}
            {criteria.selectedCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-slate-800 border border-slate-200 px-2.5 py-1 rounded-full shadow-xs hover:bg-slate-50"
              >
                <span>Kategori: {cat}</span>
                <X className="w-3 h-3 text-slate-400 hover:text-slate-700" />
              </button>
            ))}

            {/* Budget Chip */}
            {criteria.budget !== 'all' && (
              <button
                onClick={() => handleBudgetChange('all')}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-slate-800 border border-slate-200 px-2.5 py-1 rounded-full shadow-xs hover:bg-slate-50"
              >
                <span>Budget: {criteria.budget === 'under25' ? '< Rp 25.000' : criteria.budget === '25to50' ? 'Rp 25.000 - Rp 50.000' : '> Rp 50.000'}</span>
                <X className="w-3 h-3 text-slate-400 hover:text-slate-700" />
              </button>
            )}

            {/* Facilities Chips */}
            {criteria.selectedFacilities.map((fac) => (
              <button
                key={fac}
                onClick={() => toggleFacility(fac)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-slate-800 border border-slate-200 px-2.5 py-1 rounded-full shadow-xs hover:bg-slate-50"
              >
                <span>{fac}</span>
                <X className="w-3 h-3 text-slate-400 hover:text-slate-700" />
              </button>
            ))}

            {/* Purposes Chips */}
            {criteria.selectedPurposes.map((purp) => (
              <button
                key={purp}
                onClick={() => togglePurpose(purp)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white text-slate-800 border border-slate-200 px-2.5 py-1 rounded-full shadow-xs hover:bg-slate-50"
              >
                <span>{purp}</span>
                <X className="w-3 h-3 text-slate-400 hover:text-slate-700" />
              </button>
            ))}

            {/* Reset All Button */}
            <button
              onClick={onResetCriteria}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-nemu-accent hover:text-nemu-accent-hover px-2 py-1 ml-auto transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Semua Filter
            </button>
          </div>
        )}

      </div>

      {/* Main Two-Column Layout (Sidebar + Results Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start pt-2">
        
        {/* 2. Desktop Multi-Criteria Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <FilterSidebar
            selectedDistricts={criteria.selectedDistricts}
            onToggleDistrict={toggleDistrict}
            selectedCategories={criteria.selectedCategories}
            onToggleCategory={toggleCategory}
            budget={criteria.budget}
            onBudgetChange={handleBudgetChange}
            selectedFacilities={criteria.selectedFacilities}
            onToggleFacility={toggleFacility}
            selectedPurposes={criteria.selectedPurposes}
            onTogglePurpose={togglePurpose}
            onResetFilters={onResetCriteria}
            activeFilterCount={activeCount}
          />
        </div>

        {/* 4. Result Grid & Dynamic States */}
        <div className="lg:col-span-3">
          
          {isShimmering ? (
            /* Skeleton Loading State Shimmer */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div key={idx} className="rounded-card bg-white p-4 border border-slate-200 space-y-3 shadow-subtle">
                  <div className="aspect-[16/9] w-full rounded-xl animate-shimmer" />
                  <div className="h-4 w-3/4 rounded animate-shimmer" />
                  <div className="h-3 w-1/2 rounded animate-shimmer" />
                  <div className="h-3 w-1/3 rounded animate-shimmer" />
                </div>
              ))}
            </div>
          ) : places.length === 0 ? (
            /* Empty State with exact requested text */
            <div className="p-12 sm:p-16 text-center rounded-3xl bg-white border border-slate-200 shadow-subtle space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <SearchX className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg">
                Belum ketemu tempat yang pas dengan filter ini
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Coba gunakan kata kunci pencarian yang lebih umum atau kurangi beberapa pilihan filter fasilitas dan area.
              </p>
              <button
                onClick={onResetCriteria}
                className="px-6 py-3 bg-nemu-navy text-white text-xs font-bold rounded-xl shadow-subtle hover:bg-slate-800 transition-all active:scale-95"
              >
                Atur Ulang Filter
              </button>
            </div>
          ) : (
            /* Responsive Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {places.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onSelect={onSelectPlace}
                />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Mobile Drawer Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn">
          <div className="w-full max-w-xs bg-white h-full p-5 overflow-y-auto animate-scaleUp">
            <FilterSidebar
              selectedDistricts={criteria.selectedDistricts}
              onToggleDistrict={toggleDistrict}
              selectedCategories={criteria.selectedCategories}
              onToggleCategory={toggleCategory}
              budget={criteria.budget}
              onBudgetChange={handleBudgetChange}
              selectedFacilities={criteria.selectedFacilities}
              onToggleFacility={toggleFacility}
              selectedPurposes={criteria.selectedPurposes}
              onTogglePurpose={togglePurpose}
              onResetFilters={onResetCriteria}
              activeFilterCount={activeCount}
              isMobileModal={true}
              onCloseMobileModal={() => setMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
};
