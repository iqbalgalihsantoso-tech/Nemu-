import React, { useState, useEffect, useCallback } from 'react';
import {
  Calendar,
  Search,
  MapPin,
  Clock,
  Ticket,
  ExternalLink,
  Share2,
  ArrowLeft,
  Store,
  Check,
  Filter,
} from 'lucide-react';
import { NemuEvent } from '../types';
import {
  EVENT_CATEGORIES,
  formatEventDate,
  formatEventTime,
  formatTicketPrice,
} from '../utils/eventUtils';

interface EventsPageProps {
  onOpenPlaceById: (placeId: string) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onOpenPlaceById }) => {
  const [events, setEvents] = useState<NemuEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [ticketType, setTicketType] = useState<'all' | 'gratis' | 'berbayar'>('all');
  const [timeFilter, setTimeFilter] = useState<'all' | 'today' | 'tomorrow' | 'week' | 'month' | 'date'>('all');
  const [customDate, setCustomDate] = useState('');

  // Selected event for detail view
  const [selectedEvent, setSelectedEvent] = useState<NemuEvent | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (category !== 'all') params.set('category', category);
      if (ticketType !== 'all') params.set('ticket_type', ticketType);
      if (timeFilter === 'date' && customDate) {
        params.set('date', customDate);
      } else if (timeFilter !== 'all' && timeFilter !== 'date') {
        params.set('time', timeFilter);
      }

      const res = await fetch(`/api/events?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal memuat daftar event.');
      setEvents(data.events || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }, [search, category, ticketType, timeFilter, customDate]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleShare = async (evt: NemuEvent) => {
    const shareUrl = `${window.location.origin}/?event=${evt.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: evt.title,
          text: `${evt.title} di ${evt.business_name} — NEMU Bandar Lampung`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // ignore
    }
  };

  if (selectedEvent) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <button
          onClick={() => setSelectedEvent(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-nemu-navy"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Event
        </button>

        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-card">
          {selectedEvent.poster ? (
            <img
              src={selectedEvent.poster}
              alt={selectedEvent.title}
              className="w-full max-h-[420px] object-cover bg-slate-100"
            />
          ) : (
            <div className="w-full h-56 bg-slate-100 flex items-center justify-center text-slate-400">
              <Calendar className="w-12 h-12" />
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-nemu-accent/10 text-nemu-accent">
                {selectedEvent.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Ticket className="w-3.5 h-3.5" />
                {formatTicketPrice(selectedEvent.ticket_type, selectedEvent.ticket_price)}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-nemu-navy">{selectedEvent.title}</h1>
              <p className="text-sm font-semibold text-slate-600 mt-1 flex items-center gap-1.5">
                <Store className="w-4 h-4 text-nemu-accent" />
                {selectedEvent.business_name}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-nemu-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Waktu Pelaksanaan</p>
                  <p className="text-xs text-slate-600">
                    {formatEventDate(selectedEvent.start_datetime)} • {formatEventTime(selectedEvent.start_datetime)} WIB
                  </p>
                  <p className="text-xs text-slate-500">
                    s/d {formatEventDate(selectedEvent.end_datetime)} • {formatEventTime(selectedEvent.end_datetime)} WIB
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-nemu-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Lokasi</p>
                  <p className="text-xs text-slate-600">{selectedEvent.location}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-nemu-navy">Deskripsi Acara</h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{selectedEvent.description}</p>
            </div>

            {(selectedEvent.contact_information || selectedEvent.additional_information) && (
              <div className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-600">
                {selectedEvent.contact_information && (
                  <p><strong>Kontak Informasi:</strong> {selectedEvent.contact_information}</p>
                )}
                {selectedEvent.additional_information && (
                  <p><strong>Informasi Tambahan:</strong> {selectedEvent.additional_information}</p>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => onOpenPlaceById(selectedEvent.business_id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-nemu-navy text-white text-xs sm:text-sm font-bold hover:bg-slate-800 transition-colors"
              >
                <Store className="w-4 h-4 text-nemu-accent" />
                Lihat Detail Tempat
              </button>

              {selectedEvent.business_maps_url && (
                <a
                  href={selectedEvent.business_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-bold hover:bg-slate-50"
                >
                  <MapPin className="w-4 h-4 text-nemu-accent" />
                  Lihat Lokasi
                </a>
              )}

              {selectedEvent.registration_url && (
                <a
                  href={selectedEvent.registration_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-nemu-accent text-white text-xs sm:text-sm font-bold hover:bg-nemu-accent-hover"
                >
                  <ExternalLink className="w-4 h-4" />
                  Daftar / Reservasi
                </a>
              )}

              <button
                onClick={() => handleShare(selectedEvent)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-bold hover:bg-slate-50 ml-auto"
              >
                {copiedShare ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                {copiedShare ? 'Link Disalin' : 'Bagikan Event'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nemu-accent uppercase tracking-wider">
            <Calendar className="w-4 h-4" /> Event & Agenda Bandar Lampung
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-nemu-navy mt-1">
            Temukan Acara Seru di Cafe & Resto
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Live music, workshop, nobar, hingga promo spesial dari tempat favoritmu.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-subtle space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama event, cafe, resto, atau kategori..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-nemu-accent/30"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            <option value="all">Semua Kategori</option>
            {EVENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={ticketType}
            onChange={(e) => setTicketType(e.target.value as any)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
          >
            <option value="all">Semua Harga</option>
            <option value="gratis">Gratis</option>
            <option value="berbayar">Berbayar</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
            <Filter className="w-3.5 h-3.5" /> Waktu:
          </span>
          {[
            { key: 'all', label: 'Semua' },
            { key: 'today', label: 'Hari Ini' },
            { key: 'tomorrow', label: 'Besok' },
            { key: 'week', label: 'Minggu Ini' },
            { key: 'month', label: 'Bulan Ini' },
            { key: 'date', label: 'Pilih Tanggal' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTimeFilter(t.key as any)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                timeFilter === t.key
                  ? 'bg-nemu-navy text-white border-nemu-navy'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
          {timeFilter === 'date' && (
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
            />
          )}
        </div>
      </div>

      {/* Event Grid */}
      {loading ? (
        <div className="py-16 text-center text-sm text-slate-500">Memuat event...</div>
      ) : error ? (
        <div className="py-12 text-center text-sm text-red-600">{error}</div>
      ) : events.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-base font-bold text-slate-700">Belum ada event yang sesuai</p>
          <p className="text-xs text-slate-500 mt-1">Coba ubah filter pencarian atau pantau terus agenda terbaru di NEMU.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-nemu-navy">Event Mendatang</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((evt) => (
              <div
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-subtle hover:shadow-card transition-all cursor-pointer flex flex-col group"
              >
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  {evt.poster ? (
                    <img
                      src={evt.poster}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Calendar className="w-10 h-10" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-nemu-navy shadow-xs">
                    {evt.category}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600 text-white shadow-xs">
                    {formatTicketPrice(evt.ticket_type, evt.ticket_price)}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-bold text-nemu-navy line-clamp-2 group-hover:text-nemu-accent transition-colors">
                    {evt.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 mt-1 flex items-center gap-1">
                    <Store className="w-3.5 h-3.5 text-nemu-accent shrink-0" />
                    {evt.business_name}
                  </p>

                  <div className="mt-auto pt-3 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {formatEventDate(evt.start_datetime)} • {formatEventTime(evt.start_datetime)} WIB
                    </p>
                    <p className="flex items-center gap-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
