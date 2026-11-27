import React from 'react';
import { Place } from '../types';
import { PlaceCard } from './PlaceCard';
import { ChevronRight } from 'lucide-react';

interface CuratedSectionProps {
  title: string;
  subtitle: string;
  badgeText: string;
  badgeColor?: string;
  icon: React.ReactNode;
  places: Place[];
  onSelectPlace: (place: Place) => void;
  onViewAll?: () => void;
}

export const CuratedSection: React.FC<CuratedSectionProps> = ({
  title,
  subtitle,
  badgeText,
  badgeColor = 'bg-nemu-navy text-white',
  icon,
  places,
  onSelectPlace,
  onViewAll,
}) => {
  if (places.length === 0) return null;

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${badgeColor}`}>
              {badgeText}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-nemu-accent">{icon}</div>
            <h2 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight">
              {title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {subtitle}
          </p>
        </div>

        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-xs font-bold text-nemu-navy hover:text-nemu-accent flex items-center gap-1 self-start sm:self-auto transition-colors"
          >
            <span>Lihat Semua</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Horizontal Scroll on Mobile (-mx-4 px-4 for full-bleed feel), Grid on Desktop */}
      <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 scrollbar-none">
        <div className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 min-w-max sm:min-w-0">
          {places.map((place) => (
            <div key={place.id} className="w-[280px] sm:w-auto shrink-0 snap-start">
              <PlaceCard place={place} onSelect={onSelectPlace} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
