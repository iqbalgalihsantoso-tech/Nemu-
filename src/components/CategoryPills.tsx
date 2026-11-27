import React from 'react';
import { Coffee, Utensils, Laptop, Users, Clock, Flame, Sparkles } from 'lucide-react';

interface CategoryPillsProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

interface CategoryItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const CATEGORY_ITEMS: CategoryItem[] = [
  { id: 'all', label: 'Semua Kategori', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'Cafe & Kopi', label: 'Cafe & Kopi', icon: <Coffee className="w-4 h-4" /> },
  { id: 'UMKM Kuliner', label: 'UMKM Kuliner', icon: <Flame className="w-4 h-4" /> },
  { id: 'Makan Berat', label: 'Makan Berat', icon: <Utensils className="w-4 h-4" /> },
  { id: 'Tempat Nugas', label: 'Tempat Nugas', icon: <Laptop className="w-4 h-4" /> },
  { id: 'Ramah Keluarga', label: 'Ramah Keluarga', icon: <Users className="w-4 h-4" /> },
  { id: 'Buka 24 Jam', label: 'Buka 24 Jam', icon: <Clock className="w-4 h-4" /> },
];

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {CATEGORY_ITEMS.map((item) => {
          const isActive = selectedCategory === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectCategory(item.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                isActive
                  ? 'bg-nemu-navy text-white border-nemu-navy shadow-subtle scale-[1.02]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span className={isActive ? 'text-nemu-accent' : 'text-slate-400'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
