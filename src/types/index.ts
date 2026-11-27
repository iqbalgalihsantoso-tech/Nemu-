export type District = 
  | 'Way Halim'
  | 'Teluk Betung'
  | 'Pahoman'
  | 'Enggal'
  | 'Kedaton'
  | 'Sukarame'
  | 'Kemiling'
  | 'Rajabasa';

export type Category = 
  | 'Cafe'
  | 'Resto'
  | 'Angkringan/Street Food'
  | 'Pusat Oleh-oleh'
  | 'Workspace'
  | 'UMKM Kuliner';

export type PriceLevel = 'budget' | 'medium' | 'premium'; // <25k, 25k-50k, >50k

export interface MenuItem {
  id: string;
  name: string;
  category: 'Makanan' | 'Minuman' | 'Snack' | 'Paket Hemat';
  price: number;
  description: string;
  isPopular?: boolean;
  image?: string;
  isAvailable: boolean;
}

export interface DayHour {
  day: string;
  open: string;
  close: string;
  isClosed?: boolean;
}

export interface Place {
  id: string;
  name: string;
  slug: string;
  category: Category;
  district: District;
  address: string;
  landmark?: string;
  description: string;
  priceRange: {
    min: number;
    max: number;
  };
  priceLevel: PriceLevel;
  facilities: string[];
  purposes: string[]; // 'Nugas/WFC', 'Nongkrong Santai', 'Makan Bareng Keluarga', 'Kencan/Meeting'
  images: string[];
  openingHours: DayHour[];
  phone: string;
  whatsapp: string;
  instagram?: string;
  mapsUrl: string;
  isVerified: boolean;
  isSponsored?: boolean;
  publicationStatus?: 'Published' | 'Draft' | 'In Review';
  menu: MenuItem[];
  createdAt: string;
  lastUpdated: string;
}

export interface ClaimSubmission {
  id: string;
  businessName: string;
  ownerName: string;
  ownerPhone: string;
  district: District;
  category: Category;
  address: string;
  facilities: string[];
  priceMin: number;
  priceMax: number;
  openTime: string;
  closeTime: string;
  proofType: string;
  submittedAt: string;
  status: 'Menunggu Verifikasi' | 'Disetujui' | 'Perlu Perbaikan' | 'Ditolak';
  rejectionReason?: string;
  revisionNotes?: string;
}

export interface PlaceReport {
  id: string;
  placeId: string;
  placeName: string;
  issueType: 'Jam Buka Salah' | 'Harga Berubah' | 'Sudah Tutup' | 'Fasilitas Tidak Sesuai' | 'Lainnya';
  notes: string;
  reportedAt: string;
  status: 'Baru' | 'Ditinjau' | 'Selesai Ditindaklanjuti';
}
