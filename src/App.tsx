import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { CategoryPills } from './components/CategoryPills';
import { CuratedSection } from './components/CuratedSection';
import { SearchExplorePage } from './components/SearchExplorePage';
import { PlaceDetailPage } from './components/PlaceDetailPage';
import { CtaBanner } from './components/CtaBanner';
import { ClaimBusinessModal } from './components/ClaimBusinessModal';
import { BusinessDashboard } from './components/BusinessDashboard';
import { AdminConsole } from './components/AdminConsole';
import { ReportModal } from './components/ReportModal';
import { AuthModal } from './components/AuthModal';
import { EventsPage } from './components/EventsPage';
import { useAuth } from './context/AuthContext';

import { Place, ClaimSubmission, PlaceReport, MenuItem, District, Category } from './types';
import { INITIAL_PLACES, INITIAL_SUBMISSIONS, INITIAL_REPORTS } from './data/mockData';
import { filterPlaces, sortPlaces, FilterCriteria } from './utils/filterEngine';
import { Laptop, Flame, Sunset, Info, Shield, Compass } from 'lucide-react';

export const App: React.FC = () => {
  const { user } = useAuth();
  // Navigation Tab State
  const [currentTab, setCurrentTab] = useState<'beranda' | 'jelajah' | 'kategori' | 'event' | 'tentang' | 'business' | 'admin'>('beranda');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Master Data States
  const [places, setPlaces] = useState<Place[]>(INITIAL_PLACES);
  const [submissions, setSubmissions] = useState<ClaimSubmission[]>(INITIAL_SUBMISSIONS);
  const [reports, setReports] = useState<PlaceReport[]>(INITIAL_REPORTS);

  // Pure Multi-Criteria Filter State
  const [criteria, setCriteria] = useState<FilterCriteria>({
    query: '',
    selectedDistricts: [],
    selectedCategories: [],
    budget: 'all',
    selectedFacilities: [],
    selectedPurposes: [],
    sortBy: 'relevance',
  });

  // Selected place for Full Place Detail Page (Sprint 3)
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [placeToReport, setPlaceToReport] = useState<Place | null>(null);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

  // Loading shimmer state for simulated reactive filter
  const [isShimmering, setIsShimmering] = useState(false);

  useEffect(() => {
    setIsShimmering(true);
    const timer = setTimeout(() => setIsShimmering(false), 180);
    const canManageBusiness = Boolean(
    user &&
      (user.role === 'OWNER' ||
        (user.role === 'USER' &&
          submissions.some(
            (s) =>
              s.ownerEmail?.toLowerCase() === user.email.toLowerCase() ||
              s.ownerName?.toLowerCase() === user.name.toLowerCase()
          )))
  );

  const handleDeletePlace = (placeId: string) => {
    setPlaces((prev) => prev.filter((p) => p.id !== placeId));
    if (selectedPlace?.id === placeId) {
      setSelectedPlace(null);
    }
  };

  return () => clearTimeout(timer);
  }, [criteria]);

  // Scroll to top when selected place changes
  useEffect(() => {
    if (selectedPlace) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedPlace]);

  // Pure Reactive Filtering and Sorting
  const filteredAndSortedPlaces = useMemo(() => {
    const filtered = filterPlaces(places, criteria);
    return sortPlaces(filtered, criteria.sortBy);
  }, [places, criteria]);

  // Reset criteria
  const handleResetCriteria = () => {
    setCriteria({
      query: '',
      selectedDistricts: [],
      selectedCategories: [],
      budget: 'all',
      selectedFacilities: [],
      selectedPurposes: [],
      sortBy: 'relevance',
    });
  };

  // Quick theme intent click from Hero
  const handleQuickThemeClick = (theme: string) => {
    handleResetCriteria();
    if (theme === 'budget') {
      setCriteria((prev) => ({ ...prev, budget: 'under25' }));
    } else if (theme === '24hours') {
      setCriteria((prev) => ({ ...prev, selectedFacilities: ['Stopkontak/Colokan'] }));
    } else {
      setCriteria((prev) => ({ ...prev, selectedPurposes: [theme] }));
    }
    setSelectedPlace(null);
    setCurrentTab('jelajah');
  };

  // Quick category select
  const handleQuickCategorySelect = (cat: string) => {
    if (cat === 'all') {
      handleResetCriteria();
    } else {
      setCriteria((prev) => ({
        ...prev,
        selectedCategories: [cat as Category],
      }));
    }
    setSelectedPlace(null);
    setCurrentTab('jelajah');
  };

  // Curated Lists for Homepage
  const nugasPlaces = useMemo(() => {
    return places.filter((p) => p.purposes.includes('Nugas/WFC') || p.facilities.includes('Wi-Fi Kencang'));
  }, [places]);

  const legendarisPlaces = useMemo(() => {
    return places.filter((p) => p.category === 'UMKM Kuliner' || p.category === 'Resto' || p.category === 'Pusat Oleh-oleh');
  }, [places]);

  const nyorePlaces = useMemo(() => {
    return places.filter((p) => p.district === 'Pahoman' || p.district === 'Teluk Betung');
  }, [places]);

  // Handlers for Data Updates
  const handleAddNewClaim = (sub: ClaimSubmission) => {
    setSubmissions((prev) => [sub, ...prev]);
  };

  const handleApproveSubmission = (subId: string) => {
    const sub = submissions.find((s) => s.id === subId);
    if (!sub) return;

    setSubmissions((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, status: 'Disetujui' } : s))
    );

    const newPlace: Place = {
      id: `place-${Date.now()}`,
      name: sub.businessName,
      slug: sub.businessName.toLowerCase().replace(/\s+/g, '-'),
      category: sub.category,
      district: sub.district,
      address: sub.address,
      description: `Usaha kuliner dan tempat lokal di ${sub.district}, Bandar Lampung. Dikelola oleh ${sub.ownerName}.`,
      priceRange: { min: sub.priceMin, max: sub.priceMax },
      priceLevel: sub.priceMin <= 25000 ? 'budget' : 'medium',
      facilities: sub.facilities,
      purposes: ['Nongkrong Santai', 'Makan Bareng Keluarga'],
      images: [
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
      ],
      openingHours: [
        { day: 'Senin', open: sub.openTime, close: sub.closeTime },
        { day: 'Selasa', open: sub.openTime, close: sub.closeTime },
        { day: 'Rabu', open: sub.openTime, close: sub.closeTime },
        { day: 'Kamis', open: sub.openTime, close: sub.closeTime },
        { day: 'Jumat', open: sub.openTime, close: sub.closeTime },
        { day: 'Sabtu', open: sub.openTime, close: sub.closeTime },
        { day: 'Minggu', open: sub.openTime, close: sub.closeTime },
      ],
      phone: sub.ownerPhone,
      whatsapp: sub.ownerPhone.replace(/^0/, '62'),
      mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(sub.businessName + ' ' + sub.district + ' Bandar Lampung')}`,
      isVerified: true,
      isSponsored: false,
      menu: [
        {
          id: `m-init-1`,
          name: 'Menu Andalan ' + sub.businessName,
          category: 'Makanan',
          price: sub.priceMin,
          description: 'Spesial racikan lokal segar pilihan.',
          isPopular: true,
          isAvailable: true,
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80',
        }
      ],
      createdAt: new Date().toISOString(),
      lastUpdated: 'Baru saja',
    };

    setPlaces((prev) => [newPlace, ...prev]);
  };

  const handleRejectSubmission = (subId: string, reason: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === subId ? { ...s, status: 'Ditolak', rejectionReason: reason } : s
      )
    );
  };

  const handleRequestRevisionSubmission = (subId: string, notes: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === subId ? { ...s, status: 'Perlu Perbaikan', revisionNotes: notes } : s
      )
    );
  };

  const handleUpdateReportStatus = (reportId: string, status: 'Baru' | 'Ditinjau' | 'Selesai Ditindaklanjuti') => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status } : r))
    );
  };

  const handleTogglePlaceStatus = (placeId: string) => {
    setPlaces((prev) =>
      prev.map((p) => {
        if (p.id === placeId) {
          const current = p.publicationStatus || 'Published';
          const next = current === 'Published' ? 'Draft' : 'Published';
          return { ...p, publicationStatus: next };
        }
        return p;
      })
    );
  };

  const handleDeletePlace = (placeId: string) => {
    setPlaces((prev) => prev.filter((p) => p.id !== placeId));
  };

  const handleSubmitReport = (newRep: PlaceReport) => {
    setReports((prev) => [newRep, ...prev]);
  };

  const handleUpdateMenu = (placeId: string, updatedMenu: MenuItem[]) => {
    setPlaces((prev) =>
      prev.map((p) => (p.id === placeId ? { ...p, menu: updatedMenu } : p))
    );
  };

  const handleUpdateProfile = (placeId: string, updatedFields: Partial<Place>) => {
    setPlaces((prev) =>
      prev.map((p) => (p.id === placeId ? { ...p, ...updatedFields } : p))
    );
  };

  const canManageBusiness = Boolean(
    user &&
      (user.role === 'OWNER' ||
        (user.role === 'USER' &&
          submissions.some(
            (s) =>
              s.ownerEmail?.toLowerCase() === user.email.toLowerCase() ||
              s.ownerName?.toLowerCase() === user.name.toLowerCase()
          )))
  );

  const handleDeletePlace = (placeId: string) => {
    setPlaces((prev) => prev.filter((p) => p.id !== placeId));
    if (selectedPlace?.id === placeId) {
      setSelectedPlace(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-nemu-bg font-sans text-slate-900 selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. Navbar Responsif */}
      <Navbar
        currentTab={currentTab === 'beranda' ? 'jelajah' : (currentTab as any)}
        onNavClick={(tab) => {
          setSelectedPlace(null);
          if (tab === 'jelajah') {
            setCurrentTab('jelajah');
          } else {
            setCurrentTab(tab as any);
          }
        }}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        canManageBusiness={canManageBusiness}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        
        {/* DETAIL VIEW: High-Converting Place Detail Page (Sprint 3) */}
        {selectedPlace ? (
          <PlaceDetailPage
            place={selectedPlace}
            allPlaces={places}
            onBack={() => setSelectedPlace(null)}
            onSelectPlace={(p) => setSelectedPlace(p)}
            onOpenReportModal={(p) => setPlaceToReport(p)}
          />
        ) : (
          <>
            {/* VIEW 1: BERANDA (Curated Homepage Discovery) */}
            {currentTab === 'beranda' && (
              <div className="space-y-12">
                
                {/* Hero Section */}
                <HeroSection
                  searchQuery={criteria.query}
                  onSearchChange={(q) => {
                    setCriteria((prev) => ({ ...prev, query: q }));
                    setCurrentTab('jelajah');
                  }}
                  selectedDistrict={criteria.selectedDistricts[0] || 'all'}
                  onDistrictChange={(dist) => {
                    if (dist === 'all') {
                      setCriteria((prev) => ({ ...prev, selectedDistricts: [] }));
                    } else {
                      setCriteria((prev) => ({ ...prev, selectedDistricts: [dist as District] }));
                    }
                    setCurrentTab('jelajah');
                  }}
                  onQuickThemeClick={handleQuickThemeClick}
                  onOpenMobileFilters={() => setCurrentTab('jelajah')}
                  activeFilterCount={0}
                />

                {/* Container */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 pb-16">
                  
                  {/* Kategori Cepat */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Jelajahi Berdasarkan Kategori
                      </h3>
                      <button
                        onClick={() => setCurrentTab('jelajah')}
                        className="text-xs font-bold text-nemu-navy hover:text-nemu-accent"
                      >
                        Buka Halaman Filter Lengkap →
                      </button>
                    </div>
                    <CategoryPills
                      selectedCategory="all"
                      onSelectCategory={handleQuickCategorySelect}
                    />
                  </div>

                  {/* Curated Sections */}
                  <CuratedSection
                    title="Spot Favorit Buat Nugas"
                    subtitle="Koneksi Wi-Fi kencang, banyak colokan di tiap sudut meja, dan suasana tenang untuk produktivitas."
                    badgeText="Rekomendasi Mahasiswa & WFC"
                    badgeColor="bg-sky-100 text-sky-800"
                    icon={<Laptop className="w-5 h-5" />}
                    places={nugasPlaces}
                    onSelectPlace={(p) => setSelectedPlace(p)}
                    onViewAll={() => handleQuickThemeClick('Nugas/WFC')}
                  />

                  <CuratedSection
                    title="Kuliner Lokal Legendaris & UMKM"
                    subtitle="Citarasa autentik kebanggaan Bandar Lampung yang melegenda, dari bebek sambal belur hingga olahan pisang khas."
                    badgeText="Kuliner Autentik Lampung"
                    badgeColor="bg-amber-100 text-amber-900"
                    icon={<Flame className="w-5 h-5" />}
                    places={legendarisPlaces}
                    onSelectPlace={(p) => setSelectedPlace(p)}
                    onViewAll={() => handleQuickCategorySelect('UMKM Kuliner')}
                  />

                  <CuratedSection
                    title="Tempat Nyore Santai di Pahoman & Teluk"
                    subtitle="Menikmati senja dengan semilir angin sejuk pepohonan Pahoman atau arsitektur klasik Teluk Betung."
                    badgeText="Suasana Santai Sore"
                    badgeColor="bg-rose-100 text-rose-800"
                    icon={<Sunset className="w-5 h-5" />}
                    places={nyorePlaces}
                    onSelectPlace={(p) => setSelectedPlace(p)}
                    onViewAll={() => {
                      setCriteria((prev) => ({ ...prev, selectedDistricts: ['Pahoman'] }));
                      setCurrentTab('jelajah');
                    }}
                  />

                  {/* Bottom CTA Banner */}
                  <CtaBanner onOpenClaimModal={() => setIsClaimModalOpen(true)} />

                </div>

              </div>
            )}

            {/* VIEW 2: SEARCH & EXPLORE PAGE (Sprint 2) */}
            {currentTab === 'jelajah' && (
              <SearchExplorePage
                places={filteredAndSortedPlaces}
                criteria={criteria}
                onUpdateCriteria={setCriteria}
                onResetCriteria={handleResetCriteria}
                onSelectPlace={(p) => setSelectedPlace(p)}
                isShimmering={isShimmering}
              />
            )}

            {/* VIEW 3: KATEGORI */}
            {currentTab === 'kategori' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-nemu-navy tracking-tight">Kategori Tempat</h1>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">Pilih kategori yang sesuai dengan kebutuhan kulinermu di Bandar Lampung.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { cat: 'Cafe', desc: 'Tempat ngopi santai, espresso bar, dan roastery lokal.' },
                    { cat: 'UMKM Kuliner', desc: 'Warung makan lokal, bebek sambal belur, dan olahan khas.' },
                    { cat: 'Resto', desc: 'Restoran keluarga, saung lesehan, dan Begadang Minang klasik.' },
                    { cat: 'Workspace', desc: 'Coworking space dan cafe produktif dengan stopkontak mandiri.' },
                    { cat: 'Angkringan/Street Food', desc: 'Jajanan malam PKOR, warkop kekinian, dan sate-satean.' },
                    { cat: 'Pusat Oleh-oleh', desc: 'Sentra keripik pisang, kemplang, dan bubuk kopi robusta.' },
                  ].map((item) => (
                    <div
                      key={item.cat}
                      onClick={() => handleQuickCategorySelect(item.cat)}
                      className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-subtle hover:border-slate-300 hover:shadow-card cursor-pointer transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-900 text-base">{item.cat}</h3>
                        <Compass className="w-4 h-4 text-nemu-accent" />
                      </div>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 4: TENTANG */}
            {currentTab === 'event' && (
              <EventsPage
                onOpenPlaceById={(placeId) => {
                  const found = places.find((p) => p.id === placeId);
                  if (found) setSelectedPlace(found);
                }}
              />
            )}

            {/* VIEW 4: TENTANG */}
            {currentTab === 'tentang' && (
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-fadeIn">
                <div className="space-y-3 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-nemu-navy-50 text-nemu-navy text-xs font-semibold">
                    <Info className="w-3.5 h-3.5 text-nemu-accent" />
                    <span>Tentang Platform NEMU</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-nemu-navy tracking-tight">
                    Temuin Tempat Favoritmu
                  </h1>
                  <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                    NEMU hadir untuk mempermudah masyarakat menemukan tempat makan, cafe nugas, dan UMKM di Kota Bandar Lampung sesuai kebutuhan nyata.
                  </p>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-subtle space-y-6 text-sm text-slate-700 leading-relaxed">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-2">Visi & Misi</h3>
                    <p>
                      Menjadi direktori rekomendasi tempat lokal yang transparan, mudah diakses, dan berpihak pada pertumbuhan pelaku usaha mikro, kecil, dan menengah di Bandar Lampung.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <Shield className="w-4 h-4 text-emerald-600" />
                      <span>Komitmen Integritas Data & Transparansi Sponsor</span>
                    </div>
                    <p className="text-slate-600">
                      NEMU tidak menggunakan rating bot atau ulasan fiktif. Seluruh data diverifikasi secara berkala. Penempatan promosi berbayar selalu ditandai dengan badge "Promosi Mitra" agar tidak mengaburkan rekomendasi organik.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 5: BUSINESS CENTER (OWNER & REGISTERED USER) */}
            {currentTab === 'business' && canManageBusiness && (
              <BusinessDashboard
                places={places}
                onOpenPlaceDetail={(p) => setSelectedPlace(p)}
                onUpdateMenu={handleUpdateMenu}
                onUpdateProfile={handleUpdateProfile}
                onDeletePlace={handleDeletePlace}
              />
            )}

            {/* VIEW 6: ADMIN CONSOLE (ADMIN ONLY) */}
            {currentTab === 'admin' && user?.role === 'ADMIN' && (
              <AdminConsole
                submissions={submissions}
                reports={reports}
                places={places}
                onApproveSubmission={handleApproveSubmission}
                onRequestRevisionSubmission={handleRequestRevisionSubmission}
                onRejectSubmission={handleRejectSubmission}
                onUpdateReportStatus={handleUpdateReportStatus}
                onTogglePlaceStatus={handleTogglePlaceStatus}
                onDeletePlace={handleDeletePlace}
              />
            )}

            {/* Auth Modal */}
            <AuthModal
              isOpen={isAuthModalOpen}
              onClose={() => setIsAuthModalOpen(false)}
              onSuccess={(loggedUser) => {
                setSelectedPlace(null);
                if (loggedUser.role === 'ADMIN') setCurrentTab('admin');
                else if (loggedUser.role === 'OWNER') setCurrentTab('business');
                else setCurrentTab('beranda');
              }}
            />
          </>
        )}

      </main>

      {/* Universal Footer */}
      <Footer />

      {/* Global Modals */}
      <ClaimBusinessModal
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
        onSubmitClaim={handleAddNewClaim}
      />

      <ReportModal
        place={placeToReport}
        onClose={() => setPlaceToReport(null)}
        onSubmitReport={handleSubmitReport}
      />

    </div>
  );
};

export default App;
