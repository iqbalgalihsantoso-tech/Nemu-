import React, { useState } from 'react';
import { MapPin, PlusCircle, Menu, X, Compass, Layers, Info, Store, ShieldCheck, LogIn, LogOut, User as UserIcon, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentTab: 'jelajah' | 'kategori' | 'event' | 'tentang' | 'business' | 'admin';
  onNavClick: (tab: 'jelajah' | 'kategori' | 'event' | 'tentang' | 'business' | 'admin') => void;
  onOpenClaimModal: () => void;
  onOpenAuthModal: () => void;
  canManageBusiness?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavClick,
  onOpenClaimModal,
  onOpenAuthModal,
  canManageBusiness = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleNav = (tab: 'jelajah' | 'kategori' | 'event' | 'tentang' | 'business' | 'admin') => {
    onNavClick(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Wordmark & Subtitle */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={() => handleNav('jelajah')}
          >
            <div className="w-10 h-10 rounded-xl bg-nemu-navy flex items-center justify-center text-white shadow-subtle group-hover:bg-slate-800 transition-colors">
              <span className="font-extrabold text-xl tracking-tight text-white">N</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-nemu-navy">NEMU</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-nemu-navy-100 text-nemu-navy-800 px-2.5 py-0.5 rounded-full border border-slate-200">
                  <MapPin className="w-3 h-3 text-nemu-accent" />
                  Bandar Lampung
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Temuin Tempat Favoritmu</p>
            </div>
          </div>

          {/* Desktop Navigation: Jelajah, Kategori, Tentang + Modul Admin */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => handleNav('jelajah')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentTab === 'jelajah'
                  ? 'text-nemu-navy bg-slate-100 font-bold'
                  : 'text-slate-600 hover:text-nemu-navy hover:bg-slate-50'
              }`}
            >
              <Compass className="w-4 h-4 text-nemu-accent" />
              Jelajah
            </button>

            <button
              onClick={() => handleNav('kategori')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentTab === 'kategori'
                  ? 'text-nemu-navy bg-slate-100 font-bold'
                  : 'text-slate-600 hover:text-nemu-navy hover:bg-slate-50'
              }`}
            >
              <Layers className="w-4 h-4 text-slate-500" />
              Kategori
            </button>

            <button
              onClick={() => handleNav('event')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentTab === 'event'
                  ? 'text-nemu-navy bg-slate-100 font-bold'
                  : 'text-slate-600 hover:text-nemu-navy hover:bg-slate-50'
              }`}
            >
              <Calendar className="w-4 h-4 text-nemu-accent" />
              Event
            </button>

            <button
              onClick={() => handleNav('tentang')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentTab === 'tentang'
                  ? 'text-nemu-navy bg-slate-100 font-bold'
                  : 'text-slate-600 hover:text-nemu-navy hover:bg-slate-50'
              }`}
            >
              <Info className="w-4 h-4 text-slate-500" />
              Tentang
            </button>

            {/* Role-based Portal links */}
            {(user?.role === 'OWNER' || canManageBusiness) && (
              <>
                <div className="h-5 w-[1px] bg-slate-200 mx-2" />
                <button
                  onClick={() => handleNav('business')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    currentTab === 'business'
                      ? 'text-emerald-700 bg-emerald-50 font-bold'
                      : 'text-slate-500 hover:text-emerald-700 hover:bg-slate-50'
                  }`}
                >
                  <Store className="w-3.5 h-3.5 text-emerald-600" />
                  Dashboard Owner
                </button>
              </>
            )}

            {user?.role === 'ADMIN' && (
              <>
                <div className="h-5 w-[1px] bg-slate-200 mx-2" />
                <button
                  onClick={() => handleNav('admin')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    currentTab === 'admin'
                      ? 'text-indigo-700 bg-indigo-50 font-bold'
                      : 'text-slate-500 hover:text-indigo-700 hover:bg-slate-50'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  Admin
                </button>
              </>
            )}
          </nav>

          {/* Right Action: Auth & CTA Daftarkan Usaha */}
          <div className="hidden md:flex items-center gap-2.5">
            {user ? (
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
                <UserIcon className="w-3.5 h-3.5 text-nemu-navy" />
                <span className="text-xs font-semibold text-nemu-navy max-w-[120px] truncate">{user.name}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">{user.role}</span>
                <button
                  onClick={logout}
                  className="ml-1 p-1 text-slate-400 hover:text-red-600 transition-colors"
                  title="Keluar"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-nemu-navy hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5 text-nemu-accent" />
                Masuk
              </button>
            )}

            <button
              onClick={onOpenClaimModal}
              className="inline-flex items-center gap-2 bg-nemu-navy hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-subtle hover:shadow-card transition-all duration-150 active:scale-95"
            >
              <PlusCircle className="w-4 h-4 text-nemu-accent" />
              Daftarkan Usaha
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenClaimModal}
              className="inline-flex items-center gap-1 bg-nemu-navy text-white text-xs font-bold px-3 py-1.5 rounded-lg"
            >
              <PlusCircle className="w-3.5 h-3.5 text-nemu-accent" />
              Daftar Usaha
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer / Bottom Sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-1 animate-fadeIn shadow-lg">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 pt-2 pb-1">Navigasi Utama</p>
          <button
            onClick={() => handleNav('jelajah')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
              currentTab === 'jelajah' ? 'bg-slate-100 text-nemu-navy' : 'text-slate-600'
            }`}
          >
            <Compass className="w-4 h-4 text-nemu-accent" />
            Jelajah Rekomendasi
          </button>
          <button
            onClick={() => handleNav('kategori')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
              currentTab === 'kategori' ? 'bg-slate-100 text-nemu-navy' : 'text-slate-600'
            }`}
          >
            <Layers className="w-4 h-4 text-slate-500" />
            Kategori Tempat
          </button>
          <button
            onClick={() => handleNav('tentang')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
              currentTab === 'tentang' ? 'bg-slate-100 text-nemu-navy' : 'text-slate-600'
            }`}
          >
            <Info className="w-4 h-4 text-slate-500" />
            Tentang NEMU
          </button>

          <div className="pt-2 border-t border-slate-100 my-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 pb-1">Portal Khusus</p>
            <button
              onClick={() => handleNav('business')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold ${
                currentTab === 'business' ? 'bg-emerald-50 text-emerald-800' : 'text-slate-600'
              }`}
            >
              <Store className="w-4 h-4 text-emerald-600" />
              Business Center UMKM
            </button>
            <button
              onClick={() => handleNav('admin')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold ${
                currentTab === 'admin' ? 'bg-indigo-50 text-indigo-800' : 'text-slate-600'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Admin Moderasi
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
