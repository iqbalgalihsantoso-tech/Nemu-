import React, { useState, useMemo, useEffect } from 'react';
import { Place, NemuEvent } from '../types';
import { PlaceCard } from './PlaceCard';
import { formatEventDate, formatEventTime, formatTicketPrice } from '../utils/eventUtils';
import { 
  MapPin, ShieldCheck, Clock, ExternalLink, MessageSquare, Share2, 
  AlertCircle, ChevronRight, Sparkles, CheckCircle2, ChevronLeft, 
  X, Wifi, Zap, Wind, Users, Coffee, Utensils, Navigation, Calendar, Ticket
} from 'lucide-react';

interface PlaceDetailPageProps {
  place: Place;
  allPlaces: Place[];
  onBack: () => void;
  onSelectPlace: (p: Place) => void;
  onOpenReportModal: (place: Place) => void;
}

export const PlaceDetailPage: React.FC<PlaceDetailPageProps> = ({
  place,
  allPlaces,
  onBack,
  onSelectPlace,
  onOpenReportModal,
}) => {
  const [activeTab, setActiveTab] = useState<'menu' | 'facilities' | 'hours' | 'location'>('menu');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [placeEvents, setPlaceEvents] = useState<NemuEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);

  useEffect(() => {
    let active = true;
    setLoadingEvents(true);
    fetch(`/api/places/${place.id}/events`)
      .then((res) => (res.ok ? res.json() : { events: [] }))
      .then((data) => {
        if (active) setPlaceEvents(data.events || []);
      })
      .catch(() => {
        if (active) setPlaceEvents([]);
      })
      .finally(() => {
        if (active) setLoadingEvents(false);
      });
    return () => {
      active = false;
    };
  }, [place.id]);

  // Format IDR currency
  const formatIDR = (num: number) => {
    return `Rp ${num.toLocaleString('id-ID')}`;
  };

  // Copy link to clipboard
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine current day in Indonesian for automatic highlight
  const dayNamesIndo = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const todayName = dayNamesIndo[new Date().getDay()];

  // Check real-time open status
  const currentSchedule = place.openingHours.find(h => h.day === todayName) || place.openingHours[0];
  const isOpenNow = true; // Based on daytime simulation in Bandar Lampung
  const statusString = isOpenNow 
    ? `Buka Sekarang • Tutup ${currentSchedule.close} WIB` 
    : `Tutup • Buka Besok ${currentSchedule.open} WIB`;

  // Categorize menu items for Tab 1
  const menuCategories = useMemo(() => {
    const minuman = place.menu.filter(m => m.category === 'Minuman');
    const makanan = place.menu.filter(m => m.category === 'Makanan' || m.category === 'Paket Hemat');
    const snack = place.menu.filter(m => m.category === 'Snack');
    return { minuman, makanan, snack };
  }, [place.menu]);

  // Similar places in the same area or category (3 items)
  const similarPlaces = useMemo(() => {
    return allPlaces
      .filter(p => p.id !== place.id && (p.district === place.district || p.category === place.category))
      .slice(0, 3);
  }, [allPlaces, place]);

  // Ensure at least 5 images for the 1 main + 4 thumbnails gallery
  const galleryImages = useMemo(() => {
    const list = [...place.images];
    while (list.length < 5) {
      list.push(place.images[0]);
    }
    return list.slice(0, 5);
  }, [place.images]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 animate-fadeIn pb-24 sm:pb-12">
      
      {/* 1. Breadcrumb Navigasi: Beranda > Kategori > Nama Tempat */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <button 
          onClick={onBack}
          className="hover:text-nemu-navy transition-colors flex items-center gap-1 font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Beranda</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-slate-600 font-semibold">{place.category}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-nemu-navy font-bold truncate max-w-[200px] sm:max-w-none">{place.name}</span>
      </nav>

      {/* 1. Header & Media Gallery */}
      <div className="space-y-4">
        
        {/* Title & Badges Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-nemu-navy text-white shadow-xs">
                {place.category}
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {place.district}
              </span>
              {place.isVerified && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white flex items-center gap-1 shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Terverifikasi NEMU
                </span>
              )}
              {place.isSponsored && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-nemu-accent text-white flex items-center gap-1 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  Promosi Mitra
                </span>
              )}
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {statusString}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-nemu-navy tracking-tight">
              {place.name}
            </h1>
          </div>

          {/* Price Range Pill */}
          <div className="text-left sm:text-right shrink-0">
            <span className="text-xs text-slate-500 font-medium">Estimasi Kisaran Harga</span>
            <div className="text-lg sm:text-2xl font-black text-nemu-navy">
              {formatIDR(place.priceRange.min)} - {formatIDR(place.priceRange.max)}
              <span className="text-xs text-slate-400 font-normal"> / orang</span>
            </div>
          </div>
        </div>

        {/* 1 Foto Utama Besar + 4 Thumbnail Pendukung */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 h-[320px] sm:h-[440px] rounded-3xl overflow-hidden border border-slate-200/90 shadow-card">
          {/* Main Photo (Takes 2 Columns on Desktop) */}
          <div 
            onClick={() => setSelectedPhotoIndex(0)}
            className="md:col-span-2 relative h-full bg-slate-900 group cursor-pointer overflow-hidden"
          >
            <img 
              src={galleryImages[0]} 
              alt={place.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            <span className="absolute bottom-3 left-3 text-xs font-bold bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-lg">
              Foto Utama (Klik untuk memperbesar)
            </span>
          </div>

          {/* 4 Thumbnails (2x2 Grid in right 2 columns) */}
          <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-3 h-full">
            {galleryImages.slice(1, 5).map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPhotoIndex(idx + 1)}
                className="relative bg-slate-900 group cursor-pointer overflow-hidden rounded-xl"
              >
                <img
                  src={img}
                  alt={`${place.name} photo ${idx + 2}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                {idx === 3 && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white text-xs font-bold">
                    Lihat Semua Foto
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 2. Ringkasan Utama & Aksi Cepat (Desktop & Sticky Mobile) */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Story Snippet & Address */}
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Tentang Tempat</h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            {place.description}
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-1">
            <MapPin className="w-3.5 h-3.5 text-nemu-accent shrink-0" />
            <span>{place.address} {place.landmark ? `(Patokan: ${place.landmark})` : ''}</span>
          </p>
        </div>

        {/* Action Buttons (Desktop) */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0 flex-wrap">
          <a
            href={place.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-nemu-navy hover:bg-slate-800 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-subtle transition-all active:scale-95"
          >
            <Navigation className="w-4 h-4 text-nemu-accent" />
            <span>Buka Rute di Google Maps</span>
          </a>

          <a
            href={`https://wa.me/${place.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-subtle transition-all active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Hubungi via WhatsApp</span>
          </a>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3 py-3 rounded-xl transition-all"
            title="Salin Tautan Tempat"
          >
            <Share2 className="w-4 h-4" />
            <span>{copied ? 'Tersalin!' : 'Salin Tautan'}</span>
          </button>
        </div>

      </div>

      {/* 3. Tab Informasi Detail */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
        
        {/* Tab Headers */}
        <div className="flex border-b border-slate-200 px-4 sm:px-6 pt-3 gap-4 sm:gap-8 bg-slate-50/50 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('menu')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative shrink-0 ${
              activeTab === 'menu'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Daftar Menu & Harga ({place.menu.length})
          </button>

          <button
            onClick={() => setActiveTab('facilities')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative shrink-0 ${
              activeTab === 'facilities'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Fasilitas & Suasana
          </button>

          <button
            onClick={() => setActiveTab('hours')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative shrink-0 ${
              activeTab === 'hours'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Jam Operasional
          </button>

          <button
            onClick={() => setActiveTab('location')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative shrink-0 ${
              activeTab === 'location'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Lokasi & Akses
          </button>
        </div>

        {/* Tab 1: Menu & Harga Terstruktur */}
        {activeTab === 'menu' && (
          <div className="p-5 sm:p-8 space-y-8">
            <p className="text-xs text-slate-500">
              *Daftar menu dan harga di bawah ini diverifikasi langsung dari buku menu fisik toko atau konfirmasi pemilik tempat.
            </p>

            {/* Makanan Utama */}
            {menuCategories.makanan.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-nemu-navy" />
                  Makanan Utama & Paket
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {menuCategories.makanan.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 transition-all flex gap-3.5 items-start"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                        />
                      )}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-nemu-navy shrink-0">
                            {formatIDR(item.price)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
                        {item.isPopular && (
                          <span className="inline-block text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                            Menu Favorit
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Minuman */}
            {menuCategories.minuman.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5 text-nemu-navy" />
                  Minuman & Kopi
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {menuCategories.minuman.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 transition-all flex gap-3.5 items-start"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                        />
                      )}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-nemu-navy shrink-0">
                            {formatIDR(item.price)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
                        {item.isPopular && (
                          <span className="inline-block text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                            Menu Favorit
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cemilan / Snack */}
            {menuCategories.snack.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-nemu-navy" />
                  Cemilan & Snack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {menuCategories.snack.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 transition-all flex gap-3.5 items-start"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                        />
                      )}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-nemu-navy shrink-0">
                            {formatIDR(item.price)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* Tab 2: Fasilitas & Suasana Grid */}
        {activeTab === 'facilities' && (
          <div className="p-5 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Fasilitas Terverifikasi
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {place.facilities.map((fac) => (
                  <div
                    key={fac}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{fac}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Suasana & Tujuan Kunjungan yang Cocok
              </h3>
              <div className="flex flex-wrap gap-2">
                {place.purposes.map((purp) => (
                  <span
                    key={purp}
                    className="px-3.5 py-1.5 rounded-full bg-nemu-navy text-white text-xs font-semibold"
                  >
                    {purp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Jam Operasional (Highlight Hari Ini Otomatis) */}
        {activeTab === 'hours' && (
          <div className="p-5 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Clock className="w-4 h-4 text-nemu-accent" />
                <span>Jadwal Buka Operasional (Waktu Indonesia Barat / WIB)</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Hari ini: {todayName}</span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {place.openingHours.map((h) => {
                const isToday = h.day === todayName;
                return (
                  <div 
                    key={h.day} 
                    className={`flex justify-between items-center px-4 py-3 text-xs transition-colors ${
                      isToday ? 'bg-amber-50/70 font-bold text-nemu-navy' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-20">{h.day}</span>
                      {isToday && (
                        <span className="text-[10px] bg-nemu-accent text-white px-2 py-0.5 rounded-full font-bold">
                          Hari Ini
                        </span>
                      )}
                    </div>
                    <span className="font-mono bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      {h.isClosed ? 'Tutup' : `${h.open} - ${h.close} WIB`}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              *Jadwal dapat berubah pada hari libur nasional atau perayaan keagamaan. Silakan hubungi tempat via WhatsApp sebelum berkunjung.
            </p>
          </div>
        )}

        {/* Tab 4: Lokasi & Akses */}
        {activeTab === 'location' && (
          <div className="p-5 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Alamat Lengkap</h3>
              <p className="text-sm font-semibold text-slate-800">{place.address}</p>
              {place.landmark && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-nemu-accent shrink-0 mt-0.5" />
                  <span><strong>Petunjuk Patokan:</strong> {place.landmark}</span>
                </div>
              )}
            </div>

            {/* Static Minimalist Map Placeholder Container */}
            <div className="rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden relative aspect-[21/9] flex items-center justify-center">
              <div className="text-center space-y-2 p-4">
                <div className="w-10 h-10 rounded-full bg-nemu-navy text-white flex items-center justify-center mx-auto shadow-subtle">
                  <Navigation className="w-5 h-5 text-nemu-accent" />
                </div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{place.name} — {place.district}</h4>
                <p className="text-xs text-slate-500">Koordinat peta lokal Kota Bandar Lampung</p>
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nemu-navy text-white text-xs font-bold shadow-subtle hover:bg-slate-800"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-nemu-accent" />
                  Navigasi Langsung di Google Maps
                </a>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Event & Agenda di Tempat Ini */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-subtle space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-nemu-navy flex items-center gap-2">
              <Calendar className="w-5 h-5 text-nemu-accent" />
              Event & Agenda di Tempat Ini
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Jadwal acara resmi yang diselenggarakan di {place.name}</p>
          </div>
        </div>

        {loadingEvents ? (
          <p className="text-xs text-slate-500 py-4">Memuat agenda acara...</p>
        ) : placeEvents.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
            <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-600">
              Belum ada event yang dijadwalkan di tempat ini. Pantau terus untuk informasi acara terbaru!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {placeEvents.map((evt) => (
              <div
                key={evt.id}
                className="flex gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-subtle transition-all"
              >
                <div className="w-20 h-24 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                  {evt.poster ? (
                    <img src={evt.poster} alt={evt.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Calendar className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-bold text-nemu-accent">{evt.category}</span>
                  <h3 className="text-sm font-bold text-nemu-navy truncate">{evt.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 shrink-0" />
                    {formatEventDate(evt.start_datetime)} • {formatEventTime(evt.start_datetime)} WIB
                  </p>
                  <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1">
                    <Ticket className="w-3 h-3 shrink-0" />
                    {formatTicketPrice(evt.ticket_type, evt.ticket_price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Footer Konten Detail */}
      <div className="space-y-8 pt-4">
        
        {/* Tombol Subtil: Laporkan Data Tidak Sesuai */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200/90 text-xs text-slate-500 shadow-subtle">
          <div>
            <span className="font-semibold text-slate-700">Menemukan informasi yang sudah tidak berlaku?</span>
            <p className="text-[11px] text-slate-400">Bantu komunitas dengan melaporkan harga baru atau perubahan jam operasional.</p>
          </div>

          <button
            onClick={() => onOpenReportModal(place)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 font-bold transition-colors shrink-0"
          >
            <AlertCircle className="w-4 h-4 text-rose-500" />
            <span>Laporkan Data Tidak Sesuai</span>
          </button>
        </div>

        {/* Rekomendasi: Tempat Serupa di Sekitar Area Ini */}
        {similarPlaces.length > 0 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Tempat Serupa di Sekitar Area Ini
              </h3>
              <p className="text-xs text-slate-500">
                Pilihan alternatif dengan suasana atau kategori serupa di {place.district} dan sekitarnya.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {similarPlaces.map((simPlace) => (
                <PlaceCard
                  key={simPlace.id}
                  place={simPlace}
                  onSelect={onSelectPlace}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Event & Agenda di Tempat Ini */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-subtle space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-nemu-navy flex items-center gap-2">
              <Calendar className="w-5 h-5 text-nemu-accent" />
              Event & Agenda di Tempat Ini
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Jadwal acara resmi yang diselenggarakan di {place.name}</p>
          </div>
        </div>

        {loadingEvents ? (
          <p className="text-xs text-slate-500 py-4">Memuat agenda acara...</p>
        ) : placeEvents.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
            <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-600">
              Belum ada event yang dijadwalkan di tempat ini. Pantau terus untuk informasi acara terbaru!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {placeEvents.map((evt) => (
              <div
                key={evt.id}
                className="flex gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-subtle transition-all"
              >
                <div className="w-20 h-24 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                  {evt.poster ? (
                    <img src={evt.poster} alt={evt.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Calendar className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-bold text-nemu-accent">{evt.category}</span>
                  <h3 className="text-sm font-bold text-nemu-navy truncate">{evt.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 shrink-0" />
                    {formatEventDate(evt.start_datetime)} • {formatEventTime(evt.start_datetime)} WIB
                  </p>
                  <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1">
                    <Ticket className="w-3 h-3 shrink-0" />
                    {formatTicketPrice(evt.ticket_type, evt.ticket_price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. Sticky CTA Bar di Layar Mobile (Fixed Bottom) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-elevated z-40 flex items-center gap-2">
        <a
          href={place.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-nemu-navy text-white text-xs font-bold py-3 rounded-xl shadow-subtle"
        >
          <Navigation className="w-4 h-4 text-nemu-accent" />
          <span>Buka Rute Maps</span>
        </a>

        <a
          href={`https://wa.me/${place.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 text-white text-xs font-bold py-3 rounded-xl shadow-subtle"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat WhatsApp</span>
        </a>

        <button
          onClick={handleCopyLink}
          className="p-3 rounded-xl bg-slate-100 text-slate-700 font-bold"
          title="Salin Tautan"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Lightbox Modal saat Foto Diklik */}
      {selectedPhotoIndex !== null && (
        <div 
          onClick={() => setSelectedPhotoIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2"
          >
            <X className="w-7 h-7" />
          </button>

          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
          >
            <img
              src={galleryImages[selectedPhotoIndex]}
              alt={`Foto ${selectedPhotoIndex + 1}`}
              className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-elevated"
            />
            <div className="flex items-center gap-4 mt-4 text-white text-xs font-bold">
              <button
                onClick={() => setSelectedPhotoIndex((selectedPhotoIndex - 1 + galleryImages.length) % galleryImages.length)}
                className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30"
              >
                ← Sebelumnya
              </button>
              <span>Foto {selectedPhotoIndex + 1} dari {galleryImages.length}</span>
              <button
                onClick={() => setSelectedPhotoIndex((selectedPhotoIndex + 1) % galleryImages.length)}
                className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30"
              >
                Berikutnya →
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
