import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, Check, X, AlertTriangle, FileText, Search, 
  MapPin, Clock, Info, Building2, BarChart3, AlertCircle, 
  Eye, Trash2, Edit3, ChevronLeft, ChevronRight, CheckCircle2,
  Lock, RotateCcw, Calendar
} from 'lucide-react';
import { Place, ClaimSubmission, PlaceReport } from '../types';
import { AdminEventsPanel } from './AdminEventsPanel';

interface AdminConsoleProps {
  submissions: ClaimSubmission[];
  reports: PlaceReport[];
  places: Place[];
  onApproveSubmission: (subId: string) => void;
  onRequestRevisionSubmission: (subId: string, notes: string) => void;
  onRejectSubmission: (subId: string, reason: string) => void;
  onUpdateReportStatus: (reportId: string, status: 'Baru' | 'Ditinjau' | 'Selesai Ditindaklanjuti') => void;
  onTogglePlaceStatus: (placeId: string) => void;
  onDeletePlace: (placeId: string) => void;
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({
  submissions,
  reports,
  places,
  onApproveSubmission,
  onRequestRevisionSubmission,
  onRejectSubmission,
  onUpdateReportStatus,
  onTogglePlaceStatus,
  onDeletePlace,
}) => {
  const [activeTab, setActiveTab] = useState<'submissions' | 'places' | 'reports' | 'events'>('submissions');

  // Search & Filter state for Places Table
  const [placeSearch, setPlaceSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Published' | 'Draft' | 'In Review'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal States
  const [rejectingSubId, setRejectingSubId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const [revisionSubId, setRevisionSubId] = useState<string | null>(null);
  const [revisionNotes, setRevisionNotes] = useState('');

  const [confirmDeletePlaceId, setConfirmDeletePlaceId] = useState<string | null>(null);

  // 1. Header Quick Stats Calculations
  const totalRegistered = places.length;
  const pendingCount = submissions.filter((s) => s.status === 'Menunggu Verifikasi').length;
  const activeReportsCount = reports.filter((r) => r.status !== 'Selesai Ditindaklanjuti').length;
  const activePlacesCount = places.filter((p) => p.publicationStatus !== 'Draft').length;

  // 3. Filtered & Paginated Places
  const filteredPlaces = useMemo(() => {
    return places.filter((p) => {
      const matchQuery = 
        p.name.toLowerCase().includes(placeSearch.toLowerCase()) ||
        p.district.toLowerCase().includes(placeSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(placeSearch.toLowerCase());
      
      const currentStatus = p.publicationStatus || 'Published';
      const matchStatus = statusFilter === 'all' || currentStatus === statusFilter;

      return matchQuery && matchStatus;
    });
  }, [places, placeSearch, statusFilter]);

  const totalPages = Math.ceil(filteredPlaces.length / itemsPerPage) || 1;
  const paginatedPlaces = filteredPlaces.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handlers for Modals
  const handleConfirmReject = () => {
    if (!rejectingSubId) return;
    onRejectSubmission(rejectingSubId, rejectReason || 'Bukti kepemilikan atau data kontak tidak valid.');
    setRejectingSubId(null);
    setRejectReason('');
  };

  const handleConfirmRevision = () => {
    if (!revisionSubId) return;
    onRequestRevisionSubmission(revisionSubId, revisionNotes || 'Mohon lengkapi foto buku menu atau nomor WhatsApp yang aktif.');
    setRevisionSubId(null);
    setRevisionNotes('');
  };

  const handleConfirmDelete = () => {
    if (!confirmDeletePlaceId) return;
    onDeletePlace(confirmDeletePlaceId);
    setConfirmDeletePlaceId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn pb-16">
      
      {/* 5. Batasan Akses & Disclaimer */}
      <div className="p-3.5 px-4 rounded-2xl bg-amber-50 border border-amber-200/90 text-xs text-amber-900 flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="font-semibold">
            Akses Terbatas Administrator NEMU. Semua tindakan moderasi dicatat dalam riwayat audit sistem.
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-200/60 text-amber-900 px-2 py-0.5 rounded-md">
          Internal Only
        </span>
      </div>

      {/* 1. Header Admin & Quick Stats */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-nemu-navy tracking-tight">
            Admin Moderasi & Konsol Data
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pengawasan keabsahan listing UMKM, verifikasi pendaftaran baru, dan penanganan laporan masyarakat Bandar Lampung.
          </p>
        </div>

        {/* 4 Quick Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          
          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Tempat Terdaftar
            </span>
            <div className="text-2xl sm:text-3xl font-black text-nemu-navy">{totalRegistered}</div>
            <p className="text-[10px] text-slate-400">Seluruh data direktori</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
              Menunggu Verifikasi
            </span>
            <div className="text-2xl sm:text-3xl font-black text-amber-600">{pendingCount}</div>
            <p className="text-[10px] text-slate-400">Antrean pendaftaran baru</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
              Laporan Masuk
            </span>
            <div className="text-2xl sm:text-3xl font-black text-rose-600">{activeReportsCount}</div>
            <p className="text-[10px] text-slate-400">Koreksi informasi warga</p>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
              Tempat Aktif (Tayang)
            </span>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600">{activePlacesCount}</div>
            <p className="text-[10px] text-slate-400">Dapat ditemukan publik</p>
          </div>

        </div>
      </div>

      {/* Main Tabs Container */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
        
        {/* Tab Headers */}
        <div className="flex border-b border-slate-200 px-5 pt-3 gap-6 sm:gap-8 bg-slate-50/50 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('submissions')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative flex items-center gap-2 shrink-0 ${
              activeTab === 'submissions'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>Verifikasi Usaha Baru (Approval Queue)</span>
            {pendingCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[11px] flex items-center justify-center font-black">
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('places')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative shrink-0 ${
              activeTab === 'places'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Manajemen Data Tempat ({places.length})
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative flex items-center gap-2 shrink-0 ${
              activeTab === 'reports'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>Laporan Pengguna</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
              {reports.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`pb-3.5 text-xs sm:text-sm font-bold transition-all relative flex items-center gap-2 shrink-0 ${
              activeTab === 'events'
                ? 'text-nemu-navy border-b-2 border-nemu-navy font-extrabold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-nemu-accent" />
            <span>Manajemen Event</span>
          </button>
        </div>

        {activeTab === 'events' && (
          <div className="p-5 sm:p-6 animate-fadeIn">
            <AdminEventsPanel />
          </div>
        )}

        {/* 2. TAB: Verifikasi Usaha Baru (Approval Queue) */}
        {activeTab === 'submissions' && (
          <div className="p-5 sm:p-6 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">Antrean Pendaftaran Masuk</h3>
                <p className="text-xs text-slate-500">Tinjau keabsahan pendaftaran UMKM sebelum diterbitkan secara publik.</p>
              </div>
            </div>

            {submissions.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <h4 className="font-bold text-slate-800 text-sm">Semua Pengajuan Telah Selesai Dimoderasi</h4>
                <p className="text-xs text-slate-500">Tidak ada pengajuan yang tertunda saat ini.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {submissions.map((sub) => {
                  const isPending = sub.status === 'Menunggu Verifikasi';
                  const isApproved = sub.status === 'Disetujui';
                  const isRevision = sub.status === 'Perlu Perbaikan';
                  const isRejected = sub.status === 'Ditolak';

                  return (
                    <div
                      key={sub.id}
                      className="p-5 rounded-2xl border border-slate-200 bg-white shadow-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:border-slate-300 transition-all"
                    >
                      {/* Left: Detail Usaha, Pemohon, & Bukti */}
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-extrabold text-slate-900 text-base">{sub.businessName}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {sub.category}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-nemu-navy-100 text-nemu-navy">
                            {sub.district}
                          </span>

                          {/* Status Badge berkode warna */}
                          {isApproved && (
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Disetujui
                            </span>
                          )}
                          {isPending && (
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">
                              <Clock className="w-3 h-3" /> Menunggu Verifikasi
                            </span>
                          )}
                          {isRevision && (
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                              Perlu Perbaikan
                            </span>
                          )}
                          {isRejected && (
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                              Ditolak
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-600 font-medium">Alamat: {sub.address}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                          <p>Pemilik / Kontak: <strong className="text-slate-800">{sub.ownerName}</strong> ({sub.ownerPhone})</p>
                          <p>Jam Operasional: <strong className="text-slate-800">{sub.openTime} - {sub.closeTime} WIB</strong></p>
                          <p>Kisaran Harga: <strong className="text-slate-800">Rp {sub.priceMin.toLocaleString('id-ID')} - Rp {sub.priceMax.toLocaleString('id-ID')}</strong></p>
                          <p>Bukti Kepemilikan: <strong className="text-indigo-600">{sub.proofType}</strong></p>
                        </div>

                        {sub.revisionNotes && (
                          <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-800">
                            <strong>Catatan Perbaikan:</strong> {sub.revisionNotes}
                          </div>
                        )}

                        {sub.rejectionReason && (
                          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                            <strong>Alasan Penolakan:</strong> {sub.rejectionReason}
                          </div>
                        )}
                      </div>

                      {/* Right: Aksi Moderasi (Setujui, Minta Perbaikan, Tolak) */}
                      {isPending && (
                        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 self-end md:self-center">
                          <button
                            onClick={() => onApproveSubmission(sub.id)}
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-subtle active:scale-95"
                          >
                            <Check className="w-4 h-4" />
                            <span>Setujui</span>
                          </button>

                          <button
                            onClick={() => {
                              setRevisionSubId(sub.id);
                              setRevisionNotes('');
                            }}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-bold transition-all"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Minta Perbaikan</span>
                          </button>

                          <button
                            onClick={() => {
                              setRejectingSubId(sub.id);
                              setRejectReason('');
                            }}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Tolak</span>
                          </button>
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* 3. TAB: Manajemen Data Tempat (Tabel Responsif + Search + Pagination) */}
        {activeTab === 'places' && (
          <div className="p-5 sm:p-6 space-y-4 animate-fadeIn">
            
            {/* Search Bar & Status Filter Header */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={placeSearch}
                  onChange={(e) => {
                    setPlaceSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Cari nama tempat, kecamatan, atau kategori..."
                  className="w-full text-xs p-2.5 pl-9 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                />
              </div>

              {/* Status Filter Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-medium">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value as any);
                    setCurrentPage(1);
                  }}
                  className="text-xs font-bold p-2 rounded-xl border border-slate-300 bg-white text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="all">Semua Status</option>
                  <option value="Published">Published (Aktif)</option>
                  <option value="Draft">Draft (Nonaktif)</option>
                  <option value="In Review">In Review</option>
                </select>
              </div>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto border border-slate-200/90 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-600 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Nama Tempat</th>
                    <th className="p-3.5">Kategori</th>
                    <th className="p-3.5">Area (Kecamatan)</th>
                    <th className="p-3.5">Status Publikasi</th>
                    <th className="p-3.5">Pembaruan</th>
                    <th className="p-3.5 text-right">Aksi Moderasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedPlaces.map((p) => {
                    const status = p.publicationStatus || 'Published';
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="p-3.5 font-bold text-slate-900">{p.name}</td>
                        <td className="p-3.5 text-slate-600">{p.category}</td>
                        <td className="p-3.5 text-slate-600">{p.district}</td>
                        
                        {/* Status Badge berkode warna */}
                        <td className="p-3.5">
                          {status === 'Published' && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                              <Check className="w-3 h-3" /> Published
                            </span>
                          )}
                          {status === 'Draft' && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              Draft
                            </span>
                          )}
                          {status === 'In Review' && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              In Review
                            </span>
                          )}
                        </td>

                        <td className="p-3.5 text-slate-400 font-mono">{p.lastUpdated}</td>

                        {/* Actions: Toggle Status, Delete */}
                        <td className="p-3.5 text-right space-x-1.5">
                          <button
                            onClick={() => onTogglePlaceStatus(p.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                              status === 'Published'
                                ? 'border-amber-200 text-amber-700 hover:bg-amber-50'
                                : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                            }`}
                          >
                            {status === 'Published' ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>

                          <button
                            onClick={() => setConfirmDeletePlaceId(p.id)}
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Hapus Tempat"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
              <span>
                Menampilkan {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredPlaces.length)} dari {filteredPlaces.length} data
              </span>

              <div className="flex items-center gap-1">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-2 font-bold text-nemu-navy">Halaman {currentPage} dari {totalPages}</span>
                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}

        {/* 4. TAB: Laporan Pengguna (Moderation Reports) */}
        {activeTab === 'reports' && (
          <div className="p-5 sm:p-6 space-y-4 animate-fadeIn">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">Laporan Data Tidak Sesuai dari Warga</h3>
              <p className="text-xs text-slate-500">Tinjau laporan perubahan jam buka, harga menu, atau tempat yang tutup permanen.</p>
            </div>

            {reports.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">Belum ada laporan dari pengguna.</p>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {reports.map((rep) => {
                  const isBaru = rep.status === 'Baru';
                  const isDitinjau = rep.status === 'Ditinjau';
                  const isSelesai = rep.status === 'Selesai Ditindaklanjuti';

                  return (
                    <div key={rep.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{rep.placeName}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-100 text-rose-800">
                            {rep.issueType}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{rep.reportedAt}</span>
                        </div>
                        <p className="text-xs text-slate-600 italic leading-relaxed">"{rep.notes}"</p>
                      </div>

                      {/* Status & Update Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        {isBaru && (
                          <button
                            onClick={() => onUpdateReportStatus(rep.id, 'Ditinjau')}
                            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-subtle"
                          >
                            Tandai Ditinjau
                          </button>
                        )}
                        {isDitinjau && (
                          <button
                            onClick={() => onUpdateReportStatus(rep.id, 'Selesai Ditindaklanjuti')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-subtle"
                          >
                            Selesaikan Tindak Lanjut
                          </button>
                        )}
                        {isSelesai && (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            Selesai Ditindaklanjuti
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Modal Konfirmasi Tolak Pengajuan */}
      {rejectingSubId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-elevated border border-slate-200 animate-scaleUp">
            <h4 className="font-bold text-slate-900 text-base">Alasan Penolakan Usaha</h4>
            <p className="text-xs text-slate-500">
              Tuliskan alasan penolakan secara jelas agar dapat disampaikan kepada pemilik UMKM.
            </p>
            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Cth: Foto bukan milik sendiri, nomor WhatsApp tidak dapat dihubungi, atau data duplikat."
              className="w-full text-xs p-3 rounded-2xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRejectingSubId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 shadow-subtle"
              >
                Kirim Penolakan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Minta Perbaikan Pengajuan */}
      {revisionSubId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-elevated border border-slate-200 animate-scaleUp">
            <h4 className="font-bold text-slate-900 text-base">Catatan Perbaikan Data</h4>
            <p className="text-xs text-slate-500">
              Jelaskan bagian data yang perlu diperbaiki oleh pemilik usaha (misal: foto spanduk atau koreksi titik patokan).
            </p>
            <textarea
              rows={3}
              value={revisionNotes}
              onChange={(e) => setRevisionNotes(e.target.value)}
              placeholder="Cth: Mohon unggah ulang foto daftar menu yang lebih terbaca."
              className="w-full text-xs p-3 rounded-2xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRevisionSubId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmRevision}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 shadow-subtle"
              >
                Kirim Catatan Perbaikan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Tempat */}
      {confirmDeletePlaceId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-elevated border border-slate-200 text-center animate-scaleUp">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">Hapus Tempat Ini?</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tindakan ini akan menghapus listing secara permanen dari sistem NEMU.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => setConfirmDeletePlaceId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 shadow-subtle"
              >
                Ya, Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
