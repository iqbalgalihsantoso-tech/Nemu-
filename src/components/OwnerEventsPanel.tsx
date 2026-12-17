import React, { useState, useEffect, useCallback } from 'react';
import {
  Calendar,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Upload,
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  X,
  Ticket,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NemuEvent, EventCategory, EventStatus, Place } from '../types';
import {
  EVENT_CATEGORIES,
  EVENT_STATUS_LABELS,
  formatEventDate,
  formatEventTime,
  formatTicketPrice,
} from '../utils/eventUtils';

interface OwnerBusiness {
  id: string;
  name: string;
  address: string;
  district: string;
}

interface OwnerEventsPanelProps {
  activePlace?: Place;
}

export const OwnerEventsPanel: React.FC<OwnerEventsPanelProps> = ({ activePlace }) => {
  const { token } = useAuth();
  const [events, setEvents] = useState<NemuEvent[]>([]);
  const [businesses, setBusinesses] = useState<OwnerBusiness[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<NemuEvent | null>(null);
  const [previewEvent, setPreviewEvent] = useState<NemuEvent | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<NemuEvent | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingPoster, setUploadingPoster] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [businessId, setBusinessId] = useState('');
  const [category, setCategory] = useState<EventCategory>('Live Music');
  const [description, setDescription] = useState('');
  const [poster, setPoster] = useState<string>('');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('19:00');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('22:00');
  const [location, setLocation] = useState('');
  const [ticketType, setTicketType] = useState<'gratis' | 'berbayar'>('gratis');
  const [ticketPrice, setTicketPrice] = useState<number>(0);
  const [registrationUrl, setRegistrationUrl] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [bizRes, evtRes] = await Promise.all([
        fetch('/api/owner/businesses', { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/owner/events${statusFilter !== 'all' ? `?status=${statusFilter}` : ''}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      const bizData = await bizRes.json();
      const evtData = await evtRes.json();
      if (bizRes.ok) {
        const fetched = bizData.businesses || [];
        if (activePlace && !fetched.some((b: { id: string }) => b.id === activePlace.id)) {
          fetched.unshift({
            id: activePlace.id,
            name: activePlace.name,
            address: activePlace.address,
            district: activePlace.district,
          });
        }
        setBusinesses(fetched);
      }
      if (evtRes.ok) setEvents(evtData.events || []);
    } catch {
      setNotice({ type: 'error', text: 'Gagal memuat data event.' });
    } finally {
      setLoading(false);
    }
  }, [token, statusFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openCreateForm = () => {
    setEditingEvent(null);
    setTitle('');
    const defaultBiz = businesses[0];
    setBusinessId(defaultBiz?.id || '');
    setLocation(defaultBiz?.address || '');
    setCategory('Live Music');
    setDescription('');
    setPoster('');
    const today = new Date().toISOString().slice(0, 10);
    setStartDate(today);
    setStartTime('19:00');
    setEndDate(today);
    setEndTime('22:00');
    setTicketType('gratis');
    setTicketPrice(0);
    setRegistrationUrl('');
    setContactInfo('');
    setAdditionalInfo('');
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditForm = (evt: NemuEvent) => {
    setEditingEvent(evt);
    setTitle(evt.title);
    setBusinessId(evt.business_id);
    setCategory(evt.category);
    setDescription(evt.description);
    setPoster(evt.poster || '');
    setStartDate(evt.start_datetime.slice(0, 10));
    setStartTime(evt.start_datetime.slice(11, 16) || '19:00');
    setEndDate(evt.end_datetime.slice(0, 10));
    setEndTime(evt.end_datetime.slice(11, 16) || '22:00');
    setLocation(evt.location);
    setTicketType(evt.ticket_type);
    setTicketPrice(evt.ticket_price || 0);
    setRegistrationUrl(evt.registration_url || '');
    setContactInfo(evt.contact_information || '');
    setAdditionalInfo(evt.additional_information || '');
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleBusinessChange = (newBizId: string) => {
    setBusinessId(newBizId);
    const found = businesses.find((b) => b.id === newBizId);
    if (found && !editingEvent) {
      setLocation(found.address);
    }
  };

  const handlePosterFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setFormError('Format poster harus JPG, PNG, atau WEBP.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setFormError('Ukuran poster maksimal 3MB.');
      return;
    }
    setFormError(null);
    setUploadingPoster(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res = await fetch('/api/owner/events/upload-poster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ dataUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal mengunggah poster.');
      setPoster(data.url);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal mengunggah poster.');
    } finally {
      setUploadingPoster(false);
    }
  };

  const handleSave = async (targetStatus: 'draft' | 'pending') => {
    if (!token) return;
    setFormError(null);

    const start_datetime = `${startDate}T${startTime}:00+07:00`;
    const end_datetime = `${endDate}T${endTime}:00+07:00`;

    if (!title.trim() || !businessId || !description.trim() || !location.trim()) {
      setFormError('Mohon lengkapi semua field wajib.');
      return;
    }
    if (Date.parse(end_datetime) <= Date.parse(start_datetime)) {
      setFormError('Waktu selesai harus setelah waktu mulai.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title: title.trim(),
        business_id: businessId,
        category,
        description: description.trim(),
        poster: poster || null,
        start_datetime,
        end_datetime,
        location: location.trim(),
        ticket_type: ticketType,
        ticket_price: ticketType === 'berbayar' ? Number(ticketPrice) : 0,
        registration_url: registrationUrl.trim() || null,
        contact_information: contactInfo.trim() || null,
        additional_information: additionalInfo.trim() || null,
        business_name: businesses.find((b) => b.id === businessId)?.name || activePlace?.name || null,
        status: targetStatus,
      };

      const url = editingEvent ? `/api/owner/events/${editingEvent.id}` : '/api/owner/events';
      const method = editingEvent ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan event.');

      setIsFormOpen(false);
      setNotice({
        type: 'success',
        text:
          targetStatus === 'draft'
            ? 'Event berhasil disimpan sebagai Draft.'
            : 'Event berhasil diajukan untuk ditinjau Admin.',
      });
      loadData();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget || !token) return;
    try {
      const res = await fetch(`/api/owner/events/${deleteTarget.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Gagal menghapus event.');
      }
      setDeleteTarget(null);
      setNotice({ type: 'success', text: 'Event berhasil dihapus.' });
      loadData();
    } catch (err) {
      setNotice({ type: 'error', text: err instanceof Error ? err.message : 'Gagal menghapus event.' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-nemu-navy">Event Saya</h2>
          <p className="text-sm text-slate-500">Kelola event, live music, dan agenda spesial di tempat usaha Anda.</p>
        </div>
        <button
          onClick={openCreateForm}
          disabled={businesses.length === 0}
          className="inline-flex items-center gap-2 bg-nemu-navy hover:bg-slate-800 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-subtle transition-colors disabled:opacity-50"
        >
          <Plus className="w-4 h-4 text-nemu-accent" />
          Tambah Event
        </button>
      </div>

      {notice && (
        <div
          className={`flex items-center justify-between p-3.5 rounded-xl border text-xs sm:text-sm font-medium ${
            notice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <div className="flex items-center gap-2">
            {notice.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{notice.text}</span>
          </div>
          <button onClick={() => setNotice(null)} className="p-1 hover:opacity-70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter Status */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'Semua Event' },
          { key: 'pending', label: 'Menunggu Persetujuan' },
          { key: 'published', label: 'Dipublikasikan' },
          { key: 'rejected', label: 'Ditolak' },
          { key: 'draft', label: 'Draft' },
          { key: 'completed', label: 'Selesai' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setStatusFilter(f.key as any)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              statusFilter === f.key
                ? 'bg-nemu-navy text-white border-nemu-navy'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Event List */}
      {loading ? (
        <div className="py-12 text-center text-sm text-slate-500">Memuat daftar event...</div>
      ) : events.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-700">Belum ada event</p>
          <p className="text-xs text-slate-500 mt-1">Klik tombol "+ Tambah Event" untuk mulai membuat agenda acara.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((evt) => {
            const st = EVENT_STATUS_LABELS[evt.status] || EVENT_STATUS_LABELS.draft;
            return (
              <div key={evt.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-subtle flex flex-col">
                <div className="flex gap-4 p-4">
                  <div className="w-24 h-28 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    {evt.poster ? (
                      <img src={evt.poster} alt={evt.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Calendar className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${st.badgeClass}`}>
                        {st.label}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">{evt.category}</span>
                    </div>
                    <h3 className="text-base font-bold text-nemu-navy mt-1.5 truncate">{evt.title}</h3>
                    <p className="text-xs font-medium text-slate-600 truncate">{evt.business_name}</p>
                    <div className="mt-2 space-y-1 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-nemu-accent shrink-0" />
                        <span>{formatEventDate(evt.start_datetime)} • {formatEventTime(evt.start_datetime)} WIB</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Ticket className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{formatTicketPrice(evt.ticket_type, evt.ticket_price)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {evt.status === 'rejected' && evt.rejection_reason && (
                  <div className="mx-4 mb-3 p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    <span className="font-bold">Alasan Penolakan: </span>
                    {evt.rejection_reason}
                  </div>
                )}

                <div className="mt-auto px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setPreviewEvent(evt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200/70"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </button>
                  <button
                    onClick={() => openEditForm(evt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-nemu-navy hover:bg-slate-200/70"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => setDeleteTarget(evt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-elevated border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-nemu-navy">
                {editingEvent ? 'Edit Event' : 'Tambah Event Baru'}
              </h3>
              <button onClick={() => setIsFormOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Event *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: Acoustic Night & Coffee Pairing"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tempat Usaha *</label>
                  <select
                    value={businessId}
                    onChange={(e) => handleBusinessChange(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {businesses.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori Event *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EventCategory)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {EVENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Deskripsi Event *</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Jelaskan detail acara, bintang tamu, atau promo yang ditawarkan..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Poster Event (JPG/PNG/WEBP, maks 3MB)</label>
                  <div className="flex items-center gap-4">
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                      <Upload className="w-4 h-4 text-nemu-accent" />
                      {uploadingPoster ? 'Mengunggah...' : 'Pilih Poster'}
                      <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handlePosterFile} />
                    </label>
                    {poster && (
                      <img src={poster} alt="Preview poster" className="w-16 h-16 rounded-lg object-cover border border-slate-200" />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Mulai *</label>
                  <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jam Mulai *</label>
                  <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Selesai *</label>
                  <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Jam Selesai *</label>
                  <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lokasi / Alamat Event *</label>
                  <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Harga Tiket</label>
                  <select
                    value={ticketType}
                    onChange={(e) => setTicketType(e.target.value as 'gratis' | 'berbayar')}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="gratis">Gratis</option>
                    <option value="berbayar">Berbayar</option>
                  </select>
                </div>

                {ticketType === 'berbayar' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Nominal Harga (Rp)</label>
                    <input
                      type="number"
                      min={0}
                      value={ticketPrice}
                      onChange={(e) => setTicketPrice(Number(e.target.value))}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Link Pendaftaran / Reservasi (Opsional)</label>
                  <input
                    type="url"
                    value={registrationUrl}
                    onChange={(e) => setRegistrationUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kontak Informasi (Opsional)</label>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="WhatsApp / Instagram"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Informasi Tambahan (Opsional)</label>
                  <input
                    type="text"
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    placeholder="Dress code, kapasitas, syarat & ketentuan..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSave('draft')}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Simpan Draft
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSave('pending')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-nemu-navy text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {submitting ? 'Menyimpan...' : 'Ajukan untuk Ditinjau'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-elevated border border-slate-200 w-full max-w-lg overflow-hidden">
            {previewEvent.poster && (
              <img src={previewEvent.poster} alt={previewEvent.title} className="w-full h-56 object-cover" />
            )}
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-nemu-accent">{previewEvent.category}</span>
                <button onClick={() => setPreviewEvent(null)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="text-xl font-bold text-nemu-navy">{previewEvent.title}</h3>
              <p className="text-sm text-slate-600">{previewEvent.description}</p>
              <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-100">
                <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {formatEventDate(previewEvent.start_datetime)} • {formatEventTime(previewEvent.start_datetime)} WIB</p>
                <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {previewEvent.location}</p>
                <p className="flex items-center gap-1.5"><Ticket className="w-3.5 h-3.5" /> {formatTicketPrice(previewEvent.ticket_type, previewEvent.ticket_price)}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-elevated border border-slate-200 w-full max-w-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-nemu-navy">Hapus Event?</h3>
            <p className="text-xs text-slate-600">
              Apakah Anda yakin ingin menghapus event <strong>{deleteTarget.title}</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteTarget(null)} className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100">
                Batal
              </button>
              <button onClick={handleDeleteConfirm} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700">
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
