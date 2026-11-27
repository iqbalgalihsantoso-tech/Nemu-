import React from 'react';
import { MapPin, Shield, Info, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand & Purpose */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-nemu-accent flex items-center justify-center text-white font-black text-lg">
                N
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">NEMU</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Platform penemuan tempat lokal dan kurasi UMKM untuk masyarakat Kota Bandar Lampung. Membantu menemukan tempat yang tepat berdasarkan kebutuhan nyata — budget, menu, colokan, Wi-Fi, dan suasana.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-nemu-accent" />
              <span>Fokus Peluncuran Awal: Kota Bandar Lampung, Lampung</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Modul & Navigasi</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><span className="hover:text-white transition-colors cursor-pointer">Cari Cafe & Nugas</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Kuliner UMKM Legendaris</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Pendaftaran Usaha Lokal</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Panduan Verifikasi Bisnis</span></li>
            </ul>
          </div>

          {/* Data Ethics & Transparency */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Prinsip & Legalitas</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Tanpa Ulasan Fiktif</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-sky-400" />
                <span>Label Sponsor Transparan</span>
              </li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Kebijakan Privasi</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Syarat Ketentuan Layanan</span></li>
            </ul>
          </div>

        </div>

        {/* Responsible Disclaimer from PRD */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} NEMU (Temuin Tempat Favoritmu). Dibuat untuk ekosistem UMKM & masyarakat Bandar Lampung.
          </p>
          <p className="text-[11px] text-slate-500 text-center md:text-right max-w-xl">
            *Catatan: NEMU adalah direktori rekomendasi tempat independen. Promosi berbayar selalu ditandai dengan label resmi. Data analitik disajikan sebagai data indikatif interaksi platform.
          </p>
        </div>
      </div>
    </footer>
  );
};
