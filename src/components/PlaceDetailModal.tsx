import React, { useState } from 'react';
import { 
  X, MapPin, Phone, MessageSquare, ExternalLink, ShieldCheck, 
  Clock, Share2, AlertCircle, Sparkles, CheckCircle2, ChevronRight,
  Wifi, Coffee, Utensils
} from 'lucide-react';
import { Place } from '../types';

interface PlaceDetailModalProps {
  place: Place | null;
  onClose: () => void;
  onOpenReportModal: (place: Place) => void;
}

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  place,
  onClose,
  onOpenReportModal,
}) => {
  if (!place) return null;

  const [activeTab, setActiveTab] = useState<'menu' | 'facilities' | 'hours' | 'about'>('menu');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const formatIDR = (num: number) => {
    return `Rp ${num.toLocaleString('id-ID')}`;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl shadow-elevated border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Floating Close Bar */}
        <div className="relative">
          {/* Main Hero Gallery */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-slate-900">
            <img
              src={place.images[selectedImageIndex] || place.images[0]}
              alt={place.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition-all backdrop-blur-md"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Badges on Top Left */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/95 text-nemu-navy shadow-sm">
                {place.category}
              </span>
              {place.isVerified && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-600 text-white flex items-center gap-1 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Terverifikasi NEMU
                </span>
              )}
              {place.isSponsored && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-nemu-accent text-white flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Promosi Mitra
                </span>
              )}
            </div>

            {/* Place Title on Hero Bottom */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-xs text-slate-300 font-medium flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-nemu-accent" />
                {place.district}, Bandar Lampung
              </p>
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight drop-shadow-sm">
                {place.name}
              </h2>
            </div>
          </div>

          {/* Thumbnail Strip if Multiple Images */}
          {place.images.length > 1 && (
            <div className="flex gap-2 p-3 bg-slate-100 overflow-x-auto border-b border-slate-200">
              {place.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImageIndex === idx ? 'border-nemu-navy scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Action Bar (Google Maps, WhatsApp, Share) */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Rentang Harga:</span>
              <span className="text-xs sm:text-sm font-bold text-nemu-navy">
                {formatIDR(place.priceRange.min)} - {formatIDR(place.priceRange.max)}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={place.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-nemu-navy text-white text-xs font-semibold hover:bg-slate-800 transition-all shadow-subtle"
              >
                <ExternalLink className="w-3.5 h-3.5 text-nemu-accent" />
                Buka Rute Maps
              </a>
              <a
                href={`https://wa.me/${place.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-all shadow-subtle"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-all"
              >
                <Share2 className="w-3.5 h-3.5" />
                {copied ? 'Tersalin!' : 'Bagikan'}
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 gap-6">
            <button
              onClick={() => setActiveTab('menu')}
              className={`pb-3 text-xs sm:text-sm font-bold transition-all relative ${
                activeTab === 'menu'
                  ? 'text-nemu-navy border-b-2 border-nemu-navy'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Daftar Menu & Harga ({place.menu.length})
            </button>
            <button
              onClick={() => setActiveTab('facilities')}
              className={`pb-3 text-xs sm:text-sm font-bold transition-all relative ${
                activeTab === 'facilities'
                  ? 'text-nemu-navy border-b-2 border-nemu-navy'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Fasilitas & Suasana
            </button>
            <button
              onClick={() => setActiveTab('hours')}
              className={`pb-3 text-xs sm:text-sm font-bold transition-all relative ${
                activeTab === 'hours'
                  ? 'text-nemu-navy border-b-2 border-nemu-navy'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Jam Operasional
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`pb-3 text-xs sm:text-sm font-bold transition-all relative ${
                activeTab === 'about'
                  ? 'text-nemu-navy border-b-2 border-nemu-navy'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Tentang & Lokasi
            </button>
          </div>

          {/* Tab 1: Menu Items */}
          {activeTab === 'menu' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500">
                *Daftar menu disediakan langsung oleh pengelola tempat atau diverifikasi oleh tim kurasi NEMU.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {place.menu.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 transition-all flex justify-between items-start gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</span>
                        {item.isPopular && (
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                            Favorit
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                      <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs sm:text-sm font-extrabold text-nemu-navy">
                        {formatIDR(item.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Facilities & Atmosphere */}
          {activeTab === 'facilities' && (
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Fasilitas Tersedia</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {place.facilities.map((fac) => (
                    <div
                      key={fac}
                      className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Cocok Untuk Keperluan</h4>
                <div className="flex flex-wrap gap-2">
                  {place.purposes.map((purp) => (
                    <span
                      key={purp}
                      className="px-3 py-1 rounded-full bg-nemu-navy text-white text-xs font-semibold"
                    >
                      {purp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Operating Hours */}
          {activeTab === 'hours' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 pb-2 border-b border-slate-200">
                  <Clock className="w-4 h-4 text-nemu-accent" />
                  <span>Jadwal Buka (Waktu Indonesia Barat / WIB)</span>
                </div>
                {place.openingHours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-xs py-1 text-slate-700">
                    <span className="font-semibold">{h.day}</span>
                    <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-200">
                      {h.isClosed ? 'Tutup' : `${h.open} - ${h.close} WIB`}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Pembaruan terakhir jadwal: {place.lastUpdated}. Silakan konfirmasi via kontak sebelum berkunjung pada hari libur nasional.
              </p>
            </div>
          )}

          {/* Tab 4: About & Address */}
          {activeTab === 'about' && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Deskripsi Tempat</h4>
                <p>{place.description}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <h5 className="font-bold text-slate-900">Alamat Lengkap</h5>
                <p className="text-slate-600">{place.address}</p>
                {place.landmark && (
                  <p className="text-xs text-slate-500 font-medium">Patokan: {place.landmark}</p>
                )}
              </div>

              {place.instagram && (
                <p className="text-xs text-slate-500">
                  Instagram Resmi: <span className="font-bold text-nemu-navy">{place.instagram}</span>
                </p>
              )}
            </div>
          )}

          {/* Report Inaccurate Info Link (PRD compliance) */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>Data diverifikasi oleh tim NEMU.</span>
            <button
              onClick={() => onOpenReportModal(place)}
              className="text-slate-500 hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              Laporkan data tidak sesuai
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
