export interface VillageInfo {
  name: string;
  subdistrict: string;
  regency: string;
  province: string;
  history: string;
  location: {
    address: string;
    description: string;
    coordinates: { lat: number; lng: number };
    mapEmbedUrl: string;
  };
  demographics: {
    population: number;
    households: number;
    male: number;
    female: number;
    primaryLivelihood: string[];
  };
  potentials: {
    natural: string[];
    agriculture: string[];
    plantation: string[];
    livestock: string[];
    fishery: string[];
  };
}

export interface KoperasiInfo {
  name: string;
  code: string;
  establishedYear: number;
  legalityNumber: string;
  about: string;
  vision: string;
  missions: string[];
  goals: string[];
  values: { title: string; desc: string; icon: string }[];
  motto: string;
  officeBuildingImg: string;
}

export interface OrganizationMember {
  id: string;
  name: string;
  position: string;
  category: 'Pengurus' | 'Pengawas' | 'Pengelola Unit Usaha';
  photo: string;
  description: string;
  phone?: string;
  email?: string;
}

export interface VillagePotentialItem {
  id: string;
  category: 'Pertanian' | 'Perkebunan' | 'Peternakan' | 'Perikanan' | 'Pariwisata';
  title: string;
  subtitle: string;
  description: string;
  image: string;
  yieldPerYear?: string;
  highlights: string[];
}

export interface UMKMItem {
  id: string;
  name: string;
  owner: string;
  category: string;
  products: string[];
  address: string;
  phone: string;
  image: string;
  description: string;
  establishedYear?: number;
  rating?: number;
}

export interface KoperasiProduct {
  id: string;
  name: string;
  price: number;
  category: 'Pupuk' | 'Bibit' | 'Sarana Pertanian' | 'Sembako' | 'Hasil Pertanian' | 'Produk UMKM';
  stock: number;
  unit: string;
  image: string;
  description: string;
  supplier?: string;
  featured?: boolean;
}

export interface LoanSimulationInput {
  amount: number;
  tenorMonths: number;
  loanType: 'Modal Usaha' | 'Produktif' | 'Konsumtif';
}

export interface MemberRegistrationForm {
  fullName: string;
  nik: string;
  kkNumber: string;
  pob: string;
  dob: string;
  gender: 'Laki-laki' | 'Perempuan';
  address: string;
  rtRw: string;
  hamlet: string; // Dusun
  phone: string;
  email: string;
  job: string;
  ktpFileName?: string;
  kkFileName?: string;
  photoFileName?: string;
  agreedToTerms: boolean;
}

export interface StatsData {
  memberCount: number;
  umkmCount: number;
  productCount: number;
  totalSavingsMillion: number;
  totalLoansMillion: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kegiatan Koperasi' | 'Musyawarah' | 'Pelatihan' | 'UMKM' | 'Pertanian' | 'Perkebunan' | 'Simpan Pinjam';
  image: string;
  date: string;
  caption: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  author: string;
  date: string;
  category: string;
  summary: string;
  content: string;
  thumbnail: string;
  readTime: string;
}

export interface ContactInfo {
  address: string;
  phoneWhatsapp: string;
  email: string;
  operatingHours: string;
  googleMapEmbed: string;
}
