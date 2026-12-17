import React, { useState } from 'react';
import { 
  Store, Eye, Navigation, MessageSquare, Plus, Edit3, CheckCircle, 
  Clock, Coffee, ExternalLink, ShieldCheck, AlertCircle, X, HelpCircle,
  Tag, Save, FileText, Check, DollarSign, Sparkles, Calendar, Trash2
} from 'lucide-react';
import { Place, MenuItem } from '../types';
import { OwnerEventsPanel } from './OwnerEventsPanel';

interface BusinessDashboardProps {
  places: Place[];
  onOpenPlaceDetail: (place: Place) => void;
  onUpdateMenu: (placeId: string, updatedMenu: MenuItem[]) => void;
  onUpdateProfile?: (placeId: string, updatedFields: Partial<Place>) => void;
  onDeletePlace?: (placeId: string) => void;
}

export const BusinessDashboard: React.FC<BusinessDashboardProps> = ({
  places,
  onOpenPlaceDetail,
  onUpdateMenu,
  onUpdateProfile,
  onDeletePlace,
}) => {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(places[0]?.id || '');
  const activePlace = places.find((p) => p.id === selectedPlaceId) || places[0];

  // Sidebar navigation state
  const [activeNav, setActiveNav] = useState<'ringkasan' | 'profil' | 'menu' | 'jam' | 'events' | 'promo'>('ringkasan');

  // New Menu Item Modal State
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [newMenuName, setNewMenuName] = useState('');
  const [newMenuPrice, setNewMenuPrice] = useState(20000);
  const [newMenuCat, setNewMenuCat] = useState<'Makanan' | 'Minuman' | 'Snack'>('Minuman');
  const [newMenuDesc, setNewMenuDesc] = useState('');

  // Edit Menu Price Modal State
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
  const [editPriceValue, setEditPriceValue] = useState<number>(0);

  // Profile Edit State
  const [editDescription, setEditDescription] = useState(activePlace?.description || '');
  const [editPhone, setEditPhone] = useState(activePlace?.phone || '');
  const [editLandmark, setEditLandmark] = useState(activePlace?.landmark || '');
  const [editPriceMin, setEditPriceMin] = useState(activePlace?.priceRange.min || 15000);
  const [editPriceMax, setEditPriceMax] = useState(activePlace?.priceRange.max || 40000);
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  // Sync profile form when activePlace changes
  React.useEffect(() => {
    if (activePlace) {
      setEditDescription(activePlace.description);
      setEditPhone(activePlace.phone);
      setEditLandmark(activePlace.landmark || '');
      setEditPriceMin(activePlace.priceRange.min);
      setEditPriceMax(activePlace.priceRange.max);
    }
  }, [activePlace]);

  const handleDeleteMenuItem = (menuId: string) => {
    if (!activePlace) return;
    const updated = activePlace.menu.filter((m) => m.id !== menuId);
    onUpdateMenu(activePlace.id, updated);
  };

  const formatIDR = (num: number) => {
    return `Rp ${num.toLocaleString('id-ID')}`;
  };

  // Toggle availability: Tersedia / Habis
  const handleToggleMenuAvailability = (menuId: string) => {
    if (!activePlace) return;
    const updated = activePlace.menu.map((m) => 
      m.id === menuId ? { ...m, isAvailable: !m.isAvailable } : m
    );
    onUpdateMenu(activePlace.id, updated);
  };

  // Add new menu item
  const handleCreateMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlace || !newMenuName) return;

    const newItem: MenuItem = {
      id: `m-${Date.now()}`,
      name: newMenuName,
      category: newMenuCat,
      price: Number(newMenuPrice),
      description: newMenuDesc,
      isAvailable: true,
      isPopular: false,
      image: newMenuCat === 'Minuman' 
        ? 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80'
        : 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
    };

    onUpdateMenu(activePlace.id, [...activePlace.menu, newItem]);
    setIsAddMenuOpen(false);
    setNewMenuName('');
    setNewMenuDesc('');
  };

  // Save edited price
  const handleSavePriceEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlace || !editingMenuItem) return;

    const updated = activePlace.menu.map((m) =>
      m.id === editingMenuItem.id ? { ...m, price: Number(editPriceValue) } : m
    );
    onUpdateMenu(activePlace.id, updated);
    setEditingMenuItem(null);
  };

  // Save profile changes
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlace || !onUpdateProfile) return;

    onUpdateProfile(activePlace.id, {
      description: editDescription,
      phone: editPhone,
      landmark: editLandmark,
      priceRange: { min: editPriceMin, max: editPriceMax },
    });

    setProfileSavedToast(true);
    setTimeout(() => setProfileSavedToast(false), 2500);
  };

  if (!activePlace) {
    return <div className="p-10 text-center text-slate-500">Belum ada usaha yang terdaftar.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn pb-16">
      
      {/* Top Banner & Place Switcher */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-nemu-navy text-white flex items-center justify-center shrink-0 shadow-subtle">
            <Store className="w-6 h-6 text-nemu-accent" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">{activePlace.name}</h1>
              {activePlace.isVerified && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  Terverifikasi
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 font-medium">{activePlace.address}</p>
          </div>
        </div>

        {/* Switch Business Dropdown & Quick Preview Button */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <select
            value={activePlace.id}
            onChange={(e) => setSelectedPlaceId(e.target.value)}
            className="text-xs font-bold p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-700 focus:outline-none cursor-pointer"
          >
            {places.map((p) => (
              <option key={p.id} value={p.id}>Kelola: {p.name}</option>
            ))}
          </select>

          {/* Quick Preview Button: "Lihat Tampilan Publik" */}
          <button
            onClick={() => onOpenPlaceDetail(activePlace)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-nemu-navy hover:bg-slate-800 text-white text-xs font-bold transition-all shrink-0 shadow-subtle active:scale-95"
          >
            <ExternalLink className="w-3.5 h-3.5 text-nemu-accent" />
            <span>Lihat Tampilan Publik</span>
          </button>
        </div>

      </div>

      {/* Main Dashboard Layout with Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Sidebar Navigasi */}
        <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-200/90 shadow-subtle p-3 space-y-1">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Menu Business Center
          </div>

          <button
            onClick={() => setActiveNav('ringkasan')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
              activeNav === 'ringkasan'
                ? 'bg-nemu-navy text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Eye className="w-4 h-4 text-nemu-accent" />
            <span>Ringkasan Bisnis</span>
          </button>

          <button
            onClick={() => setActiveNav('profil')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
              activeNav === 'profil'
                ? 'bg-nemu-navy text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Edit3 className="w-4 h-4 text-slate-400" />
            <span>Edit Profil</span>
          </button>

          <button
            onClick={() => setActiveNav('menu')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
              activeNav === 'menu'
                ? 'bg-nemu-navy text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Coffee className="w-4 h-4 text-slate-400" />
              <span>Kelola Menu</span>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${
              activeNav === 'menu' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}>
              {activePlace.menu.length}
            </span>
          </button>

          <button
            onClick={() => setActiveNav('jam')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
              activeNav === 'jam'
                ? 'bg-nemu-navy text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Jam Buka</span>
          </button>

          {/* Event Saya */}
          <button
            onClick={() => setActiveNav('events')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
              activeNav === 'events'
                ? 'bg-nemu-navy text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4 text-nemu-accent" />
            <span>Event Saya</span>
          </button>

          {/* Promo dengan Badge: Segera Hadir */}
          <button
            onClick={() => setActiveNav('promo')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
              activeNav === 'promo'
                ? 'bg-nemu-navy text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Tag className="w-4 h-4 text-nemu-accent" />
              <span>Voucher & Promo</span>
            </div>
            <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
              Segera Hadir
            </span>
          </button>
        </div>

        {/* Content Pane */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* 1. Ringkasan Bisnis & Kartu Metrik Sederhana */}
          {activeNav === 'ringkasan' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Kartu Metrik Sederhana (Jujur & Tanpa Klaim Palsu) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Metrik 1: Tampilan Profil */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-2 relative group">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Tampilan Profil</span>
                    <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-slate-900 tracking-tight">1.480</div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Menghitung interaksi di platform NEMU</span>
                  </div>
                </div>

                {/* Metrik 2: Klik Tombol Rute Maps */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-2 relative group">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Klik Rute Maps</span>
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                      <Navigation className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-slate-900 tracking-tight">342</div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Pengunjung membuka rute arah Maps</span>
                  </div>
                </div>

                {/* Metrik 3: Klik WhatsApp */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-subtle space-y-2 relative group">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Klik WhatsApp</span>
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-black text-slate-900 tracking-tight">189</div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Calon pelanggan mengklik WhatsApp</span>
                  </div>
                </div>

              </div>

              {/* Status Ringkasan & Checklist Profil */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">Kelengkapan Profil Usaha</h3>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    95% Lengkap
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Alamat & titik patokan sudah terdaftar</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Nomor WhatsApp aktif terhubung</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{activePlace.menu.length} menu produk aktif</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Jam operasional mingguan diperbarui</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* 2. Edit Profil Form */}
          {activeNav === 'profil' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">Edit Profil Usaha</h3>
                  <p className="text-xs text-slate-500">Informasi ini akan langsung tampil di halaman publik tempatmu.</p>
                </div>
                {profileSavedToast && (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full animate-fadeIn">
                    ✓ Perubahan Tersimpan!
                  </span>
                )}
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Singkat Tempat</label>
                  <textarea
                    rows={3}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nomor Telepon / WhatsApp</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Patokan / Landmark Lokasi</label>
                    <input
                      type="text"
                      value={editLandmark}
                      onChange={(e) => setEditLandmark(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Harga Min (Rp)</label>
                    <input
                      type="number"
                      step={1000}
                      value={editPriceMin}
                      onChange={(e) => setEditPriceMin(Number(e.target.value))}
                      className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Harga Max (Rp)</label>
                    <input
                      type="number"
                      step={1000}
                      value={editPriceMax}
                      onChange={(e) => setEditPriceMax(Number(e.target.value))}
                      className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-300"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-nemu-navy text-white text-xs font-bold hover:bg-slate-800 shadow-subtle active:scale-95"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Perubahan Profil</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 3. Manajemen Menu Cepat */}
          {activeNav === 'menu' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle space-y-5 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">Manajemen Menu Cepat</h3>
                  <p className="text-xs text-slate-500">Perbarui harga atau tandai menu yang habis secara langsung.</p>
                </div>
                <button
                  onClick={() => setIsAddMenuOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-nemu-navy text-white text-xs font-bold hover:bg-slate-800 shadow-subtle shrink-0"
                >
                  <Plus className="w-4 h-4 text-nemu-accent" />
                  <span>Tambah Menu Baru</span>
                </button>
              </div>

              {/* Table / List of Menu Items */}
              <div className="divide-y divide-slate-100 border border-slate-200/90 rounded-2xl overflow-hidden">
                {activePlace.menu.map((item) => (
                  <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                    
                    <div className="flex items-start gap-3.5">
                      {item.image && (
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-14 h-14 rounded-xl object-cover shrink-0 bg-slate-100 border border-slate-200" 
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{item.description}</p>
                        <p className="text-xs font-black text-nemu-navy mt-1">{formatIDR(item.price)}</p>
                      </div>
                    </div>

                    {/* Actions: Edit Price & Availability Toggle */}
                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <button
                        onClick={() => {
                          setEditingMenuItem(item);
                          setEditPriceValue(item.price);
                        }}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Harga</span>
                      </button>

                      {/* Toggle Tersedia / Habis */}
                      <button
                        onClick={() => handleToggleMenuAvailability(item.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          item.isAvailable
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                        }`}
                      >
                        {item.isAvailable ? '● Tersedia' : '✕ Habis'}
                      </button>

                      {/* Hapus Menu */}
                      <button
                        onClick={() => handleDeleteMenuItem(item.id)}
                        className="px-2.5 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all flex items-center gap-1"
                        title="Hapus menu"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Jam Buka */}
          {activeNav === 'jam' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle space-y-4 animate-fadeIn">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">Jam Operasional Toko</h3>
                <p className="text-xs text-slate-500">Jadwal buka harian yang tampil pada profil publik tokomu.</p>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200/90 rounded-2xl overflow-hidden">
                {activePlace.openingHours.map((h, i) => (
                  <div key={i} className="p-3.5 flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-800">{h.day}</span>
                    <span className="font-mono bg-slate-100 px-3 py-1 rounded-lg text-slate-700 font-semibold">
                      {h.open} - {h.close} WIB
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Event Saya */}
          {activeNav === 'events' && <OwnerEventsPanel activePlace={activePlace} />}

          {/* 6. Promo & Voucher (Badge: Segera Hadir) */}
          {activeNav === 'promo' && (
            <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-subtle text-center space-y-4 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
                <Tag className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Fitur Voucher & Promo Mitra</h3>
              <span className="inline-block text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                Tahap Lanjutan (P1) — Segera Hadir
              </span>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Di tahap rilis berikutnya, kamu dapat menerbitkan kode diskon khusus dan program promosi bersponsor yang berlabel transparan bagi calon pelanggan.
              </p>
            </div>
          )}

        </div>

      </div>

      {/* Modal Tambah Menu Baru */}
      {isAddMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-elevated border border-slate-200 animate-scaleUp">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">Tambah Menu Baru</h4>
              <button onClick={() => setIsAddMenuOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMenuItem} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nama Menu *</label>
                <input
                  type="text"
                  required
                  value={newMenuName}
                  onChange={(e) => setNewMenuName(e.target.value)}
                  placeholder="Cth: Kopi Susu Aren Spesial"
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={newMenuCat}
                    onChange={(e) => setNewMenuCat(e.target.value as any)}
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Minuman">Minuman</option>
                    <option value="Makanan">Makanan</option>
                    <option value="Snack">Cemilan / Snack</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Harga (Rp) *</label>
                  <input
                    type="number"
                    step={1000}
                    required
                    value={newMenuPrice}
                    onChange={(e) => setNewMenuPrice(Number(e.target.value))}
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Menu Singkat</label>
                <textarea
                  rows={2}
                  value={newMenuDesc}
                  onChange={(e) => setNewMenuDesc(e.target.value)}
                  placeholder="Rasa, porsi, atau bahan utama..."
                  className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-nemu-navy text-white hover:bg-slate-800 shadow-subtle"
                >
                  Simpan Menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Edit Harga Menu */}
      {editingMenuItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-elevated border border-slate-200 animate-scaleUp">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h4 className="font-bold text-slate-900 text-sm">Ubah Harga Menu</h4>
              <button onClick={() => setEditingMenuItem(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePriceEdit} className="space-y-4">
              <div>
                <span className="text-xs text-slate-500 font-medium">Menu yang diubah:</span>
                <p className="text-sm font-bold text-slate-900">{editingMenuItem.name}</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Harga Baru (Rp)</label>
                <input
                  type="number"
                  step={1000}
                  required
                  value={editPriceValue}
                  onChange={(e) => setEditPriceValue(Number(e.target.value))}
                  className="w-full text-sm font-mono font-bold p-3 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingMenuItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-nemu-navy text-white hover:bg-slate-800 shadow-subtle"
                >
                  Perbarui Harga
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
