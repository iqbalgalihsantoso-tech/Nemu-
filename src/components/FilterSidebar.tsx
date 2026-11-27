import React from 'react';
import { Filter, X, Check, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { District, Category } from '../types';
import { DISTRICTS, CATEGORIES, ALL_FACILITIES, ALL_PURPOSES } from '../data/mockData';

interface FilterSidebarProps {
  selectedDistricts: District[];
  onToggleDistrict: (district: District) => void;
  selectedCategories: Category[];
  onToggleCategory: (category: Category) => void;
  budget: 'all' | 'under25' | '25to50' | 'above50';
  onBudgetChange: (budget: 'all' | 'under25' | '25to50' | 'above50') => void;
  selectedFacilities: string[];
  onToggleFacility: (facility: string) => void;
  selectedPurposes: string[];
  onTogglePurpose: (purpose: string) => void;
  onResetFilters: () => void;
  activeFilterCount: number;
  isMobileModal?: boolean;
  onCloseMobileModal?: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedDistricts,
  onToggleDistrict,
  selectedCategories,
  onToggleCategory,
  budget,
  onBudgetChange,
  selectedFacilities,
  onToggleFacility,
  selectedPurposes,
  onTogglePurpose,
  onResetFilters,
  activeFilterCount,
  isMobileModal = false,
  onCloseMobileModal,
}) => {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200/90 shadow-subtle p-5 space-y-6 ${isMobileModal ? 'border-none shadow-none p-0' : ''}`}>
      
      {/* Header Panel */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-nemu-navy" />
          <h3 className="font-bold text-slate-900 text-sm">Filter Kriteria</h3>
          {activeFilterCount > 0 && (
            <span className="text-[11px] font-bold bg-nemu-accent text-white px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={onResetFilters}
              className="text-xs text-slate-500 hover:text-nemu-navy font-semibold flex items-center gap-1 transition-colors"
              title="Reset semua filter"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
          {isMobileModal && onCloseMobileModal && (
            <button
              onClick={onCloseMobileModal}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
              aria-label="Tutup filter"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* 1. Filter Kecamatan/Area */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Kecamatan / Area
          </label>
          {selectedDistricts.length > 0 && (
            <span className="text-[10px] font-bold text-nemu-navy bg-slate-100 px-1.5 py-0.2 rounded">
              {selectedDistricts.length} terpilih
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {DISTRICTS.map((dist) => {
            const isSelected = selectedDistricts.includes(dist);
            return (
              <button
                key={dist}
                onClick={() => onToggleDistrict(dist)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold text-left transition-all truncate flex items-center justify-between border ${
                  isSelected
                    ? 'bg-nemu-navy text-white border-nemu-navy shadow-xs font-bold'
                    : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{dist}</span>
                {isSelected && <Check className="w-3 h-3 shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Filter Kategori Tempat */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Kategori
          </label>
          {selectedCategories.length > 0 && (
            <span className="text-[10px] font-bold text-nemu-navy bg-slate-100 px-1.5 py-0.2 rounded">
              {selectedCategories.length} terpilih
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const isChecked = selectedCategories.includes(cat);
            return (
              <label
                key={cat}
                onClick={() => onToggleCategory(cat)}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs text-slate-700 select-none transition-colors"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    isChecked
                      ? 'bg-nemu-navy border-nemu-navy text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className={isChecked ? 'font-bold text-nemu-navy' : ''}>
                  {cat}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 3. Filter Kisaran Budget */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Kisaran Budget
        </label>
        <div className="space-y-1.5">
          {[
            { id: 'all', label: 'Semua Budget' },
            { id: 'under25', label: 'Under Rp 25.000' },
            { id: '25to50', label: 'Rp 25.000 - Rp 50.000' },
            { id: 'above50', label: '> Rp 50.000' },
          ].map((item) => (
            <label
              key={item.id}
              onClick={() => onBudgetChange(item.id as any)}
              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs text-slate-700 select-none transition-colors"
            >
              <input
                type="radio"
                name="budgetFilterRadio"
                checked={budget === item.id}
                onChange={() => onBudgetChange(item.id as any)}
                className="text-nemu-navy focus:ring-nemu-navy w-3.5 h-3.5"
              />
              <span className={budget === item.id ? 'font-bold text-nemu-navy' : ''}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Filter Kebutuhan & Fasilitas (Multi-checkbox) */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Kebutuhan & Fasilitas
        </label>
        <div className="space-y-1.5">
          {ALL_FACILITIES.map((facility) => {
            const isChecked = selectedFacilities.includes(facility);
            return (
              <label
                key={facility}
                onClick={() => onToggleFacility(facility)}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs text-slate-700 select-none transition-colors"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    isChecked
                      ? 'bg-nemu-navy border-nemu-navy text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className={isChecked ? 'font-bold text-nemu-navy' : ''}>
                  {facility}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Filter Tujuan Kunjungan */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Tujuan Kunjungan
        </label>
        <div className="flex flex-wrap gap-1.5">
          {ALL_PURPOSES.map((purpose) => {
            const isSelected = selectedPurposes.includes(purpose);
            return (
              <button
                key={purpose}
                onClick={() => onTogglePurpose(purpose)}
                className={`text-[11px] px-2.5 py-1 rounded-md font-semibold transition-all ${
                  isSelected
                    ? 'bg-nemu-navy text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {purpose}
              </button>
            );
          })}
        </div>
      </div>

      {isMobileModal && (
        <div className="pt-4 border-t border-slate-200">
          <button
            onClick={onCloseMobileModal}
            className="w-full py-3 bg-nemu-navy text-white font-bold rounded-xl text-sm shadow-subtle"
          >
            Terapkan Filter ({activeFilterCount})
          </button>
        </div>
      )}

    </div>
  );
};
