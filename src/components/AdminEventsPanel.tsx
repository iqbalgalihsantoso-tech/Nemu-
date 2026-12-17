import React, { useState, useEffect, useCallback } from 'react';
import {
  Calendar,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Eye,
  X,
  AlertCircle,
  Clock,
  MapPin,
  Ticket,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NemuEvent, EventStatus } from '../types';
import {
  EVENT_STATUS_LABELS,
  formatEventDate,
  formatEventTime,
  formatTicketPrice,
} from '../utils/eventUtils';

interface EventStats {
  total: number;
  pending: number;
  published: number;
  rejected: number;
  draft: number;
  completed: number;
  cancelled: number;
}

export const AdminEventsPanel: React.FC = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState<NemuEvent[]>([]);
  const [stats, setStats] = useState<EventStats>({
    total: 0,
    pending: 0,
    published: 0,
    rejected: 0,
    draft: 0,
    completed: 0,
    cancelled: 0,
  });
  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [selectedEvent, setSelectedEvent] = useState<NemuEvent | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (searchQuery.trim()) params.set('q', searchQuery.trim());

      const [statsRes, listRes] = await Promise.all([
        fetch('/api/admin/events/stats', { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/admin/events?${params.toString()}`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      const statsData = await statsRes.json();
      const listData = await listRes.json();
      if (statsRes.ok && statsData.stats) setStats(statsData.stats);
      if (listRes.ok) setEvents(listData.events || []);
    } catch {
      setNotice({ type: 'error', text: 'Gagal memuat data manajemen event.' });
    } finally {
      setLoading(false);
    }
  }, [token, statusFilter, searchQuery]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleApprove = async (evt: NemuEvent) => {
    if (!token) return;
    setProcessing(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/events/${evt.id}/approve`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyetujui event.');
      setSelectedEvent(null);
      setNotice({ type: 'success', text: `Event "${evt.title}" disetujui dan dipublikasikan.` });
      loadData();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async (evt: NemuEvent) => {
    if (!token) return;
    if (!rejectReason.trim()) {
      setActionError('Alasan penolakan wajib diisi.');
      return;
    }
    setProcessing(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/events/${evt.id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ reason: rejectReason.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menolak event.');
      setSelectedEvent(null);
      setRejectReason('');
      setNotice({ type: 'success', text: `Event "${evt.title}" ditolak.` });
      loadData();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async (evt: NemuEvent) => {
    if (!token) return;
    setProcessing(true);
    try {
      const res = await fetch(`/api/admin/events/${evt.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Gagal menghapus event.');
      }
      setSelectedEvent(null);
      setNotice({ type: 'success', text: `Event "${evt.title}" dihapus.` });
      loadData();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Event', value: stats.total, color: 'text-nemu-navy' },
          { label: 'Menunggu', value: stats.pending, color: 'text-amber-600' },
          { label: 'Dipublikasikan', value: stats.published, color: 'text-emerald-600' },
          { label: 'Ditolak', value: stats.rejected, color: 'text-red-600' },
          { label: 'Selesai', value: stats.completed, color: 'text-slate-600' },
          { label: 'Dibatalkan', value: stats.cancelled, color: 'text-rose-600' },
        ].map((item) => (
          <div key={item.label} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-subtle">
            <p className="text-[11px] font-semibold text-slate-500">{item.label}</p>
            <p className={`text-2xl font-extrabold mt-1 ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {notice && (
        <div
          className={`flex items-center justify-between p-3.5 rounded-xl border text-xs sm:text-sm font-medium ${
            notice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <span>{notice.text}</span>
          <button onClick={() => setNotice(null)} className="p-1 hover:opacity-70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama event, tempat usaha, atau owner..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium"
        >
          <option value="all">Semua Status</option>
          <option value="pending">Menunggu Persetujuan</option>
          <option value="published">Dipublikasikan</option>
          <option value="rejected">Ditolak</option>
          <option value="draft">Draft</option>
          <option value="completed">Selesai</option>
          <option value="cancelled">Dibatalkan</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-subtle">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">Memuat daftar event...</div>
        ) : events.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">Tidak ada event ditemukan.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">Tempat Usaha & Owner</th>
                  <th className="py-3 px-4">Jadwal</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {events.map((evt) => {
                  const st = EVENT_STATUS_LABELS[evt.status] || EVENT_STATUS_LABELS.draft;
                  return (
                    <tr key={evt.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                            {evt.poster ? (
                              <img src={evt.poster} alt={evt.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <Calendar className="w-4 h-4" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-nemu-navy">{evt.title}</p>
                            <p className="text-xs text-slate-500">{evt.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-800">{evt.business_name}</p>
                        <p className="text-xs text-slate-500">{evt.owner_name}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {formatEventDate(evt.start_datetime)}
                        <br />
                        {formatEventTime(evt.start_datetime)} WIB
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${st.badgeClass}`}>
                          {st.label}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedEvent(evt);
                            setRejectReason(evt.rejection_reason || '');
                            setActionError(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-nemu-navy text-white text-xs font-semibold hover:bg-slate-800"
                        >
                          <Eye className="w-3.5 h-3.5" /> Tinjau
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Moderation Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-elevated border border-slate-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-nemu-navy">Detail & Moderasi Event</h3>
              <button onClick={() => setSelectedEvent(null)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              {selectedEvent.poster && (
                <img src={selectedEvent.poster} alt={selectedEvent.title} className="w-full h-52 object-cover rounded-xl border border-slate-200" />
              )}

              <div>
                <span className="text-xs font-bold text-nemu-accent">{selectedEvent.category}</span>
                <h4 className="text-xl font-bold text-nemu-navy mt-0.5">{selectedEvent.title}</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Penyelenggara: <strong>{selectedEvent.business_name}</strong> ({selectedEvent.owner_name} • {selectedEvent.owner_email})
                </p>
              </div>

              <p className="text-sm text-slate-700 whitespace-pre-line">{selectedEvent.description}</p>

              <div className="bg-slate-50 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-600 border border-slate-200">
                <p className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-nemu-accent" /> {formatEventDate(selectedEvent.start_datetime)} ({formatEventTime(selectedEvent.start_datetime)} - {formatEventTime(selectedEvent.end_datetime)} WIB)</p>
                <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {selectedEvent.location}</p>
                <p className="flex items-center gap-2"><Ticket className="w-3.5 h-3.5 text-slate-400" /> {formatTicketPrice(selectedEvent.ticket_type, selectedEvent.ticket_price)}</p>
              </div>

              {actionError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{actionError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Alasan Penolakan (wajib diisi jika menolak)
                </label>
                <textarea
                  rows={2}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Contoh: Informasi acara tidak lengkap / Poster tidak sesuai..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={processing}
                onClick={() => handleDelete(selectedEvent)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-3.5 h-3.5" /> Hapus
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => handleReject(selectedEvent)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                >
                  <XCircle className="w-3.5 h-3.5" /> Tolak
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => handleApprove(selectedEvent)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Setujui & Publikasikan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
