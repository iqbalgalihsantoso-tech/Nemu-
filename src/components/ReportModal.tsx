import React, { useState } from 'react';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Place, PlaceReport } from '../types';

interface ReportModalProps {
  place: Place | null;
  onClose: () => void;
  onSubmitReport: (report: PlaceReport) => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  place,
  onClose,
  onSubmitReport,
}) => {
  if (!place) return null;

  const [issueType, setIssueType] = useState<PlaceReport['issueType']>('Jam Buka Salah');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport: PlaceReport = {
      id: `rep-${Date.now()}`,
      placeId: place.id,
      placeName: place.name,
      issueType,
      notes,
      reportedAt: 'Baru saja',
      status: 'Baru',
    };
    onSubmitReport(newReport);
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-elevated">
        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <h4 className="font-bold text-slate-900 text-sm">Laporkan Data Tidak Sesuai</h4>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="text-center py-4 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h5 className="font-bold text-slate-900 text-sm">Laporan Berhasil Dikirim</h5>
            <p className="text-xs text-slate-600">
              Terima kasih telah membantu menjaga keakuratan direktori tempat di Bandar Lampung.
            </p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-nemu-navy text-white text-xs font-bold rounded-xl"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-xs text-slate-600">
              Tempat yang dilaporkan: <strong className="text-nemu-navy">{place.name}</strong>
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Jenis Ketidaksesuaian</label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value as any)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white"
              >
                <option value="Jam Buka Salah">Jam Buka Salah</option>
                <option value="Harga Berubah">Harga Menu Berubah</option>
                <option value="Sudah Tutup">Tempat Sudah Tutup / Pindah</option>
                <option value="Fasilitas Tidak Sesuai">Fasilitas Tidak Sesuai</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Keterangan / Koreksi</label>
              <textarea
                required
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tuliskan detail koreksi Anda agar kami verifikasi..."
                className="w-full text-xs p-2 rounded-xl border border-slate-300"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
              >
                Kirim Laporan
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
