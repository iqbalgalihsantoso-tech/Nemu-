import React from 'react';
import { MapPin, ShieldCheck, ArrowUpRight, Sparkles, Star } from 'lucide-react';
import { Place } from '../types';

interface PlaceCardProps {
  place: Place;
  onSelect: (place: Place) => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place, onSelect }) => {
  // Format price in Indonesian Rupiah e.g. Rp 15.000 - Rp 40.000
  const formatIDR = (num: number) => {
    return `Rp ${num.toLocaleString('id-ID')}`;
  };

  return (
    <div
      onClick={() => onSelect(place)}
      className={`group bg-white rounded-card shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col overflow-hidden cursor-pointer active:scale-[0.99] border ${
        place.isSponsored 
          ? 'border-amber-300/80 ring-1 ring-amber-300/40 bg-gradient-to-b from-amber-50/20 to-white' 
          : 'border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {/* 16:9 Photo Thumbnail */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
        <img
          src={place.images[0]}
          alt={place.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          {/* Category Tag */}
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-900/85 text-white backdrop-blur-sm shadow-sm">
            {place.category}
          </span>

          {/* Sponsored or Verified Pill (Ethical & Distinct) */}
          <div className="flex items-center gap-1">
            {place.isSponsored ? (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-nemu-accent text-white shadow-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-white" />
                Promosi Mitra
              </span>
            ) : place.isVerified ? (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white backdrop-blur-sm shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Terverifikasi
              </span>
            ) : null}
          </div>
        </div>

        {/* Bottom Thumbnail Overlay for Price */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/95 text-nemu-navy backdrop-blur-sm shadow-sm">
            {formatIDR(place.priceRange.min)} - {formatIDR(place.priceRange.max)}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Location & Status */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="flex items-center gap-1 font-semibold text-slate-600 truncate">
              <MapPin className="w-3.5 h-3.5 text-nemu-accent shrink-0" />
              {place.district}, Bandar Lampung
            </span>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Buka
            </span>
          </div>

          {/* Place Title */}
          <h3 className="font-bold text-slate-900 text-base group-hover:text-nemu-navy line-clamp-1">
            {place.name}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
            {place.description}
          </p>
        </div>

        {/* Facility Chips & CTA Indicator */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          {/* Ringkas Facilities Chips */}
          <div className="flex items-center gap-1.5 overflow-hidden">
            {place.facilities.slice(0, 2).map((fac) => (
              <span
                key={fac}
                className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md truncate"
              >
                {fac}
              </span>
            ))}
            {place.facilities.length > 2 && (
              <span className="text-[10px] font-medium text-slate-400">
                +{place.facilities.length - 2}
              </span>
            )}
          </div>

          {/* Action indicator */}
          <div className="text-nemu-navy group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 text-xs font-bold shrink-0">
            <span>Detail</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>
    </div>
  );
};
