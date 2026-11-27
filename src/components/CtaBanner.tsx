import React from 'react';
import { Store, PlusCircle, ArrowRight, Sparkles } from 'lucide-react';

interface CtaBannerProps {
  onOpenClaimModal: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenClaimModal }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-nemu-navy text-white p-6 sm:p-10 shadow-elevated border border-slate-800">
      {/* Background Subtle Accents */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-nemu-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Dukungan Ekosistem Usaha Lokal</span>
          </div>

          <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug">
            Punya Cafe atau Usaha Kuliner di Bandar Lampung?
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Daftarkan gratis di NEMU agar makin dikenal masyarakat, mahasiswa, dan wisatawan yang mencari tempat favorit mereka.
          </p>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button
            onClick={onOpenClaimModal}
            className="inline-flex items-center justify-center gap-2 bg-nemu-accent hover:bg-nemu-accent-hover text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-2xl shadow-card transition-all active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Daftarkan Usaha Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
