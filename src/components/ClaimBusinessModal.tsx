import React, { useState } from 'react';
import { 
  X, CheckCircle2, ChevronRight, ChevronLeft, Store, Shield, 
  Upload, Image, AlertCircle, Sparkles, FileText, Check 
} from 'lucide-react';
import { District, Category, ClaimSubmission } from '../types';
import { DISTRICTS, CATEGORIES, ALL_FACILITIES, ALL_PURPOSES } from '../data/mockData';

interface ClaimBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitClaim: (submission: ClaimSubmission) => void;
}

export const ClaimBusinessModal: React.FC<ClaimBusinessModalProps> = ({
  isOpen,
  onClose,
  onSubmitClaim,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  // Step 1: Info Dasar
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<Category>('Cafe');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');

  // Step 2: Lokasi & Operasional
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState<District>('Way Halim');
  const [landmark, setLandmark] = useState('');
  const [openTime, setOpenTime] = useState('09:00');
  const [closeTime, setCloseTime] = useState('22:00');
  const [priceMin, setPriceMin] = useState(15000);
  const [priceMax, setPriceMax] = useState(40000);

  // Step 3: Fasilitas & Suasana
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([
    'Wi-Fi Kencang', 
    'Stopkontak/Colokan', 
    'Ruang AC'
  ]);
  const [selectedPurposes, setSelectedPurposes] = useState<string[]>([
    'Nugas/WFC', 
    'Nongkrong Santai'
  ]);

  // Step 4: Upload Media Mock
  const [uploadedStorePhoto, setUploadedStorePhoto] = useState<string | null>('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80');
  const [uploadedMenuPhoto, setUploadedMenuPhoto] = useState<string | null>('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80');

  // Step 5: Verifikasi & Pernyataan
  const [proofType, setProofType] = useState('NIB (Nomor Induk Berusaha)');
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Validation Error States
  const [validationError, setValidationError] = useState('');

  const toggleFacility = (fac: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(fac) ? prev.filter((f) => f !== fac) : [...prev, fac]
    );
  };

  const togglePurpose = (purp: string) => {
    setSelectedPurposes((prev) =>
      prev.includes(purp) ? prev.filter((p) => p !== purp) : [...prev, purp]
    );
  };

  // Step Navigation with Validations
  const handleNextStep = () => {
    setValidationError('');

    // Validate Step 1
    if (step === 1) {
      if (!businessName.trim()) {
        setValidationError('Nama bisnis wajib diisi.');
        return;
      }
      if (!ownerName.trim()) {
        setValidationError('Nama penanggung jawab wajib diisi.');
        return;
      }
      // Simple Indo phone validation
      const cleanPhone = ownerPhone.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 9) {
        setValidationError('Nomor WhatsApp tidak valid (minimal 10 digit angka).');
        return;
      }
      if (businessEmail && !businessEmail.includes('@')) {
        setValidationError('Format email bisnis tidak valid.');
        return;
      }
    }

    // Validate Step 2
    if (step === 2) {
      if (!address.trim()) {
        setValidationError('Alamat lengkap bisnis wajib diisi.');
        return;
      }
      if (priceMin <= 0 || priceMax <= priceMin) {
        setValidationError('Rentang harga tidak valid (Harga Maksimal harus lebih tinggi dari Minimal).');
        return;
      }
    }

    // Validate Step 3
    if (step === 3) {
      if (selectedFacilities.length === 0) {
        setValidationError('Pilih minimal satu fasilitas yang tersedia.');
        return;
      }
    }

    setStep((prev) => prev + 1);
  };

  // Submit Claim Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!agreedTerms) {
      setValidationError('Anda wajib menyetujui pernyataan keaslian kepemilikan usaha.');
      return;
    }

    const generatedTicket = `NEMU-BL-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(generatedTicket);

    const newSubmission: ClaimSubmission = {
      id: `sub-${Date.now()}`,
      businessName,
      ownerName,
      ownerPhone,
      district,
      category,
      address: `${address}${landmark ? ` (Patokan: ${landmark})` : ''}`,
      facilities: selectedFacilities,
      priceMin,
      priceMax,
      openTime,
      closeTime,
      proofType,
      submittedAt: '16 Oktober 2026, Baru saja',
      status: 'Menunggu Verifikasi',
    };

    onSubmitClaim(newSubmission);
    setIsSuccess(true);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setStep(1);
    setValidationError('');
    setBusinessName('');
    setOwnerName('');
    setOwnerPhone('');
    setBusinessEmail('');
    setAddress('');
    setLandmark('');
    setAgreedTerms(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-xl rounded-3xl shadow-elevated border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-nemu-navy flex items-center justify-center text-white shadow-subtle">
              <Store className="w-5 h-5 text-nemu-accent" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">Daftarkan atau Klaim Usaha</h3>
              <p className="text-xs text-slate-500">Pendaftaran gratis untuk ekosistem UMKM Kota Bandar Lampung</p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 5-Step Progress Bar Indicator */}
        {!isSuccess && (
          <div className="px-6 pt-4 pb-2 bg-white border-b border-slate-100">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="font-bold text-nemu-navy">Langkah {step} dari 5</span>
              <span className="text-[11px] font-semibold text-slate-600">
                {step === 1 && 'Info Dasar Usaha'}
                {step === 2 && 'Lokasi & Operasional'}
                {step === 3 && 'Fasilitas & Suasana'}
                {step === 4 && 'Upload Foto & Menu'}
                {step === 5 && 'Verifikasi & Pernyataan'}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-nemu-navy transition-all duration-300 rounded-full"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Validation Error Banner */}
        {validationError && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {isSuccess ? (
            /* State Pasca-Submit (Layar Sukses dengan Tiket) */
            <div className="text-center py-6 space-y-4 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-subtle">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                  Pengajuan Sedang Ditinjau Admin
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
                  Pengajuan Berhasil Dikirim!
                </h4>
              </div>

              {/* Nomor Tiket Pengajuan */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 max-w-sm mx-auto text-center space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Nomor Tiket Pengajuan
                </span>
                <p className="text-xl font-mono font-extrabold text-nemu-navy tracking-wider">
                  {ticketId}
                </p>
                <p className="text-[11px] text-slate-500">
                  Simpan nomor tiket ini untuk pengecekan status pengajuan.
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Terima kasih, <strong>{ownerName}</strong>. Profil <strong>{businessName}</strong> ({district}) sedang divalidasi oleh tim kurasi NEMU. Notifikasi persetujuan akan dikirimkan ke nomor WhatsApp <strong>{ownerPhone}</strong>.
              </p>

              <div className="pt-2">
                <button
                  onClick={handleResetAndClose}
                  className="px-6 py-3 bg-nemu-navy text-white text-xs font-bold rounded-xl shadow-subtle hover:bg-slate-800 transition-all active:scale-95"
                >
                  Selesai & Tutup Jendela
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* STEP 1: Info Dasar */}
              {step === 1 && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Bisnis / Tempat Kuliner *
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Cth: Kopi Rimbun Pahoman, Bebek Asap Way Halim"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy focus:ring-1 focus:ring-nemu-navy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kategori Usaha *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-nemu-navy font-medium"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nama Pemilik / Pengelola *
                      </label>
                      <input
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Nama penanggung jawab"
                        className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Nomor WhatsApp Pemilik *
                      </label>
                      <input
                        type="tel"
                        required
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value)}
                        placeholder="0812-xxxx-xxxx"
                        className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Bisnis (Opsional)
                    </label>
                    <input
                      type="email"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="kontak@bisnis.com"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: Lokasi & Operasional */}
              {step === 2 && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kecamatan di Bandar Lampung *
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value as District)}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-nemu-navy font-medium"
                    >
                      {DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Alamat Lengkap *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Jl. Raden Intan No. 45, Way Halim..."
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Titik Patokan / Landmark (Membantu Pengunjung)
                    </label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="Cth: Seberang Stadion Pahoman, Dekat Bundaran PKOR"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-nemu-navy"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Jam Buka Harian (WIB)</label>
                      <input
                        type="time"
                        value={openTime}
                        onChange={(e) => setOpenTime(e.target.value)}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Jam Tutup Harian (WIB)</label>
                      <input
                        type="time"
                        value={closeTime}
                        onChange={(e) => setCloseTime(e.target.value)}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Harga Min (Rp)</label>
                      <input
                        type="number"
                        step={1000}
                        value={priceMin}
                        onChange={(e) => setPriceMin(Number(e.target.value))}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Estimasi Harga Max (Rp)</label>
                      <input
                        type="number"
                        step={1000}
                        value={priceMax}
                        onChange={(e) => setPriceMax(Number(e.target.value))}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Fasilitas & Suasana */}
              {step === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Pilih Fasilitas yang Tersedia di Tempat *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {ALL_FACILITIES.map((fac) => {
                        const isChecked = selectedFacilities.includes(fac);
                        return (
                          <button
                            type="button"
                            key={fac}
                            onClick={() => toggleFacility(fac)}
                            className={`p-2.5 rounded-xl text-xs font-semibold text-left border flex items-center justify-between transition-all ${
                              isChecked
                                ? 'bg-nemu-navy text-white border-nemu-navy shadow-xs'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate">{fac}</span>
                            {isChecked && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Kesesuaian Suasana / Tujuan Kunjungan
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_PURPOSES.map((purp) => {
                        const isSelected = selectedPurposes.includes(purp);
                        return (
                          <button
                            type="button"
                            key={purp}
                            onClick={() => togglePurpose(purp)}
                            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${
                              isSelected
                                ? 'bg-nemu-navy text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {purp}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Upload Menu & Foto Tempat (Drag-and-Drop Placeholder) */}
              {step === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Foto Etalase / Bagian Depan Tempat Usaha
                    </label>
                    <div className="p-4 border-2 border-dashed border-slate-300 rounded-2xl text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
                      {uploadedStorePhoto ? (
                        <div className="flex items-center gap-3 text-left">
                          <img 
                            src={uploadedStorePhoto} 
                            alt="Preview toko" 
                            className="w-16 h-12 object-cover rounded-lg border border-slate-200" 
                          />
                          <div className="flex-1">
                            <span className="text-xs font-bold text-slate-800">foto-tempat-tampak-depan.jpg</span>
                            <p className="text-[11px] text-emerald-600 font-medium">✓ Siap diunggah (1.2 MB)</p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                          <p className="text-xs font-bold text-slate-700">Tarik & lepas foto tempat ke sini</p>
                          <p className="text-[11px] text-slate-400">Format PNG, JPG hingga 5MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Foto Buku Menu / Makanan Andalan
                    </label>
                    <div className="p-4 border-2 border-dashed border-slate-300 rounded-2xl text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer relative">
                      {uploadedMenuPhoto ? (
                        <div className="flex items-center gap-3 text-left">
                          <img 
                            src={uploadedMenuPhoto} 
                            alt="Preview menu" 
                            className="w-16 h-12 object-cover rounded-lg border border-slate-200" 
                          />
                          <div className="flex-1">
                            <span className="text-xs font-bold text-slate-800">daftar-menu-harga-2026.jpg</span>
                            <p className="text-[11px] text-emerald-600 font-medium">✓ Siap diunggah (980 KB)</p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <Image className="w-6 h-6 text-slate-400 mx-auto" />
                          <p className="text-xs font-bold text-slate-700">Tarik & lepas foto menu utama ke sini</p>
                          <p className="text-[11px] text-slate-400">Format PNG, JPG hingga 5MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    *Foto asli membantu tim kurasi NEMU memverifikasi keabsahan profil usahamu lebih cepat.
                  </p>
                </div>
              )}

              {/* STEP 5: Verifikasi & Pernyataan */}
              {step === 5 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Jenis Bukti Verifikasi Kepemilikan *
                    </label>
                    <select
                      value={proofType}
                      onChange={(e) => setProofType(e.target.value)}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 bg-white font-medium"
                    >
                      <option value="NIB (Nomor Induk Berusaha)">NIB (Nomor Induk Berusaha)</option>
                      <option value="Akun Instagram Resmi Bisnis">Akun Instagram Resmi Bisnis</option>
                      <option value="Foto Spanduk Toko & Nota Fisik">Foto Spanduk Toko & Nota Fisik</option>
                    </select>
                  </div>

                  {/* Summary of submission */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-600">
                    <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                      Ringkasan Pengajuan:
                    </span>
                    <p>Nama Usaha: <strong>{businessName}</strong> ({category})</p>
                    <p>Lokasi: <strong>{district}</strong> — {address}</p>
                    <p>Estimasi Harga: <strong>Rp {priceMin.toLocaleString('id-ID')} - Rp {priceMax.toLocaleString('id-ID')}</strong></p>
                  </div>

                  {/* Pernyataan Hukum & Tanggung Jawab */}
                  <label className="flex items-start gap-2.5 p-3 rounded-2xl border border-slate-200 hover:bg-slate-50 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="mt-0.5 text-nemu-navy focus:ring-nemu-navy rounded"
                    />
                    <span className="text-xs text-slate-700 leading-relaxed">
                      Saya menyatakan dengan sadar bahwa saya adalah pemilik sah atau perwakilan resmi dari <strong>{businessName || 'usaha ini'}</strong> dan seluruh data yang disampaikan adalah benar untuk dimoderasi oleh tim NEMU.
                    </span>
                  </label>
                </div>
              )}

              {/* Footer Form Controls */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setValidationError('');
                      setStep(step - 1);
                    }}
                    className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Kembali
                  </button>
                ) : <div />}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-nemu-navy text-white text-xs font-bold hover:bg-slate-800 shadow-subtle active:scale-95"
                  >
                    <span>Langkah Selanjutnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-subtle active:scale-95"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Kirim Pengajuan</span>
                  </button>
                )}
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
