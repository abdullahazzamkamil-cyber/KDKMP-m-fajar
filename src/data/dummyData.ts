import {
  VillageInfo,
  KoperasiInfo,
  OrganizationMember,
  VillagePotentialItem,
  UMKMItem,
  KoperasiProduct,
  StatsData,
  GalleryItem,
  ArticleItem,
  ContactInfo,
} from '../types';

import heroBg from '../assets/images/hero_kdkmp_suka_mulya_1784860679096.jpg';
import officeImg from '../assets/images/kdkmp_office_building_1784860692204.jpg';

export const villageData: VillageInfo = {
  name: 'Desa Suka Mulya',
  subdistrict: 'Kecamatan Bangkinang',
  regency: 'Kabupaten Kampar',
  province: 'Provinsi Riau',
  history:
    'Desa Suka Mulya berdiri secara definitif pada tahun 1984 dari pemekaran wilayah Bangkinang Kota. Berada di sepanjang lanskap perbukitan dan hamparan tanah subur Kampar, Desa Suka Mulya tumbuh berkembang dari pemukiman agraris menjadi pusat pengolahan hasil pertanian, perkebunan kelapa sawit, karet, dan perikanan air tawar terkemuka di Kampar.',
  location: {
    address: 'Jl. Lintas Pekanbaru - Bangkinang KM 52, Desa Suka Mulya, Kec. Bangkinang, Kab. Kampar, Riau 28411',
    description: 'Berjarak sekitar 7 km dari pusat Kota Bangkinang (Ibu Kota Kabupaten Kampar) dan 52 km dari Kota Pekanbaru.',
    coordinates: { lat: 0.3341, lng: 101.0315 },
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15958.83592186022!2d101.0182415!3d0.3341051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d533fa12345677%3A0x87654321fedcba98!2sBangkinang%2C%20Kampar%20Regency%2C%20Riau!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
  },
  demographics: {
    population: 4850,
    households: 1240,
    male: 2460,
    female: 2390,
    primaryLivelihood: [
      'Petani Kelapa Sawit & Karet',
      'Pembudidaya Ikan Patin & Nila',
      'Pelaku UMKM & Pengrajin Tenun',
      'Pedagang & Pegawai Koperasi',
    ],
  },
  potentials: {
    natural: ['Aliran Sungai Kampar', 'Tanah Aluvial & Podsolik Organik', 'Hutan Desa Konservasi'],
    agriculture: ['Padi Sawah Lahan Basah', 'Jagung Hibrida', 'Sayur Hortikultura Organic'],
    plantation: ['Kelapa Sawit Rakyat', 'Karet Alam (Latex)', 'Pinang Batara'],
    livestock: ['Sapi Potong Brahman Cross', 'Kambing PE (Etawa)', 'Ayam Kampung Unggul'],
    fishery: ['Budidaya Patin Kolam Terpal', 'Nila Merah Air Deras', 'Pengolahan Salai Patin'],
  },
};

export const koperasiData: KoperasiInfo = {
  name: 'KDKMP Suka Mulya',
  code: 'KDKMP-BM-KMP-008',
  establishedYear: 2021,
  legalityNumber: 'AHU-0012489.AH.01.26.TAHUN.2021',
  about:
    'Koperasi Desa/Kelurahan Merah Putih (KDKMP) Suka Mulya adalah lembaga ekonomi gotong royong berbasis kerakyatan di Desa Suka Mulya, Kecamatan Bangkinang, Kabupaten Kampar. Hadir untuk memperkuat ketahanan pangan desa, memberikan solusi permodalan terjangkau, menampung hasil panen warga, serta menyalurkan produk sarana pertanian berkualitras tinggi.',
  vision:
    'Menjadi Koperasi Desa Percontohan Berbasis Digital & Gotong Royong yang Unggul, Mandiri, dan Menyejahterakan Seluruh Masyarakat Desa Suka Mulya pada Tahun 2030.',
  missions: [
    'Meningkatkan kesejahteraan ekonomi anggota melalui unit usaha terpadu pertanian, perkebunan, dan simpan pinjam.',
    'Menyediakan sarana produksi pertanian (pupuk, bibit, pakan) berkualitas dengan harga terjangkau.',
    'Memfasilitasi pemasaran hasil bumi dan produk UMKM Desa ke pasar nasional dan internasional.',
    'Memberikan layanan keuangan syariah dan konvensional inklusif yang transparan dan akuntabel.',
    'Membangun ekosistem teknologi digital dalam operasional dan transaksi anggota koperasi.',
  ],
  goals: [
    'Mewujudkan kemandirian pupuk dan bibit berkualitas bagi petani sawit & hortikultura Desa.',
    'Meningkatkan taraf hidup 1.000+ keluarga petani dan wirausahawan desa.',
    'Menghasilkan nilai sisa hasil usaha (SHU) yang kompetitif dan berkeadilan bagi seluruh anggota.',
  ],
  values: [
    {
      title: 'Gotong Royong',
      desc: 'Saling bahu membahu membangun ekonomi bersama tanpa meninggalkan siapapun.',
      icon: 'Users',
    },
    {
      title: 'Transparansi',
      desc: 'Pengelolaan keuangan dan laporan usaha yang terbuka, dapat diakses setiap saat oleh anggota.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Inovasi Digital',
      desc: 'Pemanfaatan teknologi tepat guna untuk efisiensi transaksi, simpanan, dan pemasaran produk.',
      icon: 'Smartphone',
    },
    {
      title: 'Keberlanjutan',
      desc: 'Prinsip kelestarian lingkungan dalam produksi sawit, perikanan, dan pertanian terpadu.',
      icon: 'Sprout',
    },
  ],
  motto: 'Bersama Mengabdi, Bersatu Membangun, Bersama Sejahtera.',
  officeBuildingImg: officeImg,
};

export const organizationData: OrganizationMember[] = [
  {
    id: 'org-1',
    name: 'H. Ahmad Subagyo, S.P.',
    position: 'Ketua Koperasi',
    category: 'Pengurus',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    description: 'Praktisi Pertanian Berkelanjutan & Tokoh Masyarakat Desa Suka Mulya dengan pengalaman 15+ tahun mengelola kelompok tani.',
    phone: '0812-7564-9001',
    email: 'ahmad.subagyo@kdkmp-sukamulya.id',
  },
  {
    id: 'org-2',
    name: 'Hj. Siti Rahmah, M.Si.',
    position: 'Wakil Ketua',
    category: 'Pengurus',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    description: 'Penggerak Ekonomi UMKM Perempuan & Dosen Pendamping Lapangan Pengabdian Masyarakat.',
    phone: '0813-8871-2002',
    email: 'siti.rahmah@kdkmp-sukamulya.id',
  },
  {
    id: 'org-3',
    name: 'Budi Santoso, S.Kom.',
    position: 'Sekretaris',
    category: 'Pengurus',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    description: 'Pakar Sistem Informasi Manajemen & Pengelola Digitalisasi Pendaftaran Anggota Koperasi.',
    phone: '0852-6410-3003',
    email: 'budi.santoso@kdkmp-sukamulya.id',
  },
  {
    id: 'org-4',
    name: 'Dra. Nurhayati, Ak.',
    position: 'Bendahara',
    category: 'Pengurus',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    description: 'Auditor Keuangan & Pengelola Transaksi Simpan Pinjam dan Laporan SHU Koperasi.',
    phone: '0812-9900-4004',
    email: 'nurhayati@kdkmp-sukamulya.id',
  },
  {
    id: 'org-5',
    name: 'Drs. H. Syamsul Bahri',
    position: 'Ketua Pengawas',
    category: 'Pengawas',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    description: 'Tokoh Adat Kampar & Mantan Kepala Desa yang Mengawasi Tata Kelola Koperasi.',
    phone: '0821-4321-5005',
  },
  {
    id: 'org-6',
    name: 'Rahmat Hidayat, S.P.',
    position: 'Manager Unit Sarana Pertanian & Waserda',
    category: 'Pengelola Unit Usaha',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    description: 'Penanggung Jawab Penyaluran Pupuk Bersubsidi, Pakan Ikan, dan Gudang Logistik Koperasi.',
    phone: '0813-7766-6006',
  },
  {
    id: 'org-7',
    name: 'Ir. Hendra Wijaya',
    position: 'Manager Unit Simpan Pinjam & Permodalan',
    category: 'Pengelola Unit Usaha',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
    description: 'Analis Kredit Usaha Mikro & Pembimbing Simulasi Pinjaman Modal Petani.',
    phone: '0822-8811-7007',
  },
];

export const potentialsData: VillagePotentialItem[] = [
  {
    id: 'pot-1',
    category: 'Perkebunan',
    title: 'Kelapa Sawit Rakyat Unggul',
    subtitle: 'Komoditas Utama Penopang Ekonomi Desa',
    description: 'Luas perkebunan kelapa sawit swadaya warga Desa Suka Mulya mencapai 1.450 hektar dengan produktivitas Tandan Buah Segar (TBS) mencapai 24 ton/ha/tahun. Ditunjang kemitraan KDKMP dengan pabrik pengolahan kelapa sawit.',
    image: 'https://images.unsplash.com/photo-1599813390881-ebc629828551?auto=format&fit=crop&w=800&q=80',
    yieldPerYear: '34.800 Ton TBS / Tahun',
    highlights: ['Varietas DxP Socfindo & Topaz', 'Sertifikasi ISPO Swadaya', 'Sistem Timbang Digital Koperasi'],
  },
  {
    id: 'pot-2',
    category: 'Perikanan',
    title: 'Budidaya & Pengolahan Salai Patin',
    subtitle: 'Sentra Patin Terbesar di Kabupaten Kampar',
    description: 'Memanfaatkan debit air bersih alami dari anak sungai Kampar, Desa Suka Mulya memiliki lebih dari 320 unit kolam budidaya ikan Patin dan Nila. Koperasi memfasilitasi pengolahan Ikan Salai Patin Asap khas Kampar.',
    image: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80',
    yieldPerYear: '120 Ton Salai Patin / Tahun',
    highlights: ['Sentra Patin Kampar', 'Toko Salai Asap Terstandar BPOM', 'Pakan Mandiri Koperasi'],
  },
  {
    id: 'pot-3',
    category: 'Pertanian',
    title: 'Padi Sawah Organik & Hortikultura',
    subtitle: 'Lumbung Pangan Berkelanjutan Bangkinang',
    description: 'Sawah irigasi teknis seluas 210 hektar menghasilkan beras organik kualitas premium. Di samping padi, warga membudidayakan cabai merah keriting, jagung hibrida, dan semangka.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    yieldPerYear: '1.260 Ton Gabah Kering Panen',
    highlights: ['Beras Organik Suka Mulya', 'Irigasi Teknis Modern', 'Pupuk Hayati Cair Koperasi'],
  },
  {
    id: 'pot-4',
    category: 'Perkebunan',
    title: 'Karet Alam (Latex) & Pinang',
    subtitle: 'Komoditas Perkebunan Pendukung',
    description: 'Perkebunan karet rakyat seluas 400 hektar memasok karet lateks berkualitas ke industri pembekuan karet di Pekanbaru, didukung tanaman sela pinang hibrida.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    yieldPerYear: '480 Ton Lateks Kering',
    highlights: ['Bahan Beku Olah Karet (BOKAR) Clean', 'Pinang Betara Ekspor'],
  },
  {
    id: 'pot-5',
    category: 'Peternakan',
    title: 'Peternakan Sapi Potong & Kambing PE',
    subtitle: 'Integrasi Sapi-Sawit (SISKA)',
    description: 'Menerapkan sistem integrasi sapi-sawit dengan memanfaatkan pelepah sawit sebagai pakan olahan hiasan serta kotoran sapi sebagai pupuk organik sawit.',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80',
    yieldPerYear: '450 Ekor Sapi & 600 Kambing',
    highlights: ['System SISKA Terpadu', 'Pupuk Kompos Organik Padat', 'Bibit Unggul Sapi Brahman'],
  },
  {
    id: 'pot-6',
    category: 'Pariwisata',
    title: 'Wisata Edukasi Danau & Agrowisata Sawit',
    subtitle: 'Destinasi Wisata Alami Desa Suka Mulya',
    description: 'Lokasi ekowisata danau bekas galian air tenang dengan fasilitas wahana air, spot foto rumah pohon, pasar kuliner tradisional, dan tur edukasi panen sawit & patin.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    yieldPerYear: '15.000+ Pengunjung / Tahun',
    highlights: ['Spot Wisata Kuliner Salai', 'Sewa Perahu & Camping Ground', 'Wisata Edukasi Pertanian'],
  },
];

export const umkmData: UMKMItem[] = [
  {
    id: 'umkm-1',
    name: 'Salai Patin Kampar Suka Mulya',
    owner: 'Hj. Syamsiah',
    category: 'Olahan Makanan',
    products: ['Salai Patin Asap', 'Abon Ikan Patin', 'Kerupuk Kulit Patin'],
    address: 'Dusun II, RT 03/RW 01, Desa Suka Mulya',
    phone: '0812-7890-1122',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    description: 'Produsen spesialis Salai Patin khas Kampar dengan pengasapan kayu bakau alami tanpa bahan pengawet.',
    establishedYear: 2015,
    rating: 4.9,
  },
  {
    id: 'umkm-2',
    name: 'Keripik Nangka & Pisang Lumer "Mulia"',
    owner: 'Ibu Nurbaiti',
    category: 'Camilan & Keripik',
    products: ['Keripik Nangka Vacuum', 'Keripik Pisang Salai Cokelat', 'Stik Ubi Ungu'],
    address: 'Dusun I, RT 01/RW 02, Desa Suka Mulya',
    phone: '0853-6677-8899',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
    description: 'Pelopor cemilan renyah olahan hasil kebun kebun lokal Bangkinang dengan kemasan pouch modern higienis.',
    establishedYear: 2018,
    rating: 4.8,
  },
  {
    id: 'umkm-3',
    name: 'Tenun Songket Kampar "Suka Riau"',
    owner: 'Ibu Mariani & Kelompok Tenun',
    category: 'Kerajinan & Batik',
    products: ['Kain Songket Motif Kampar', 'Samping Tenun Pria', 'Tanjak Melayu Riau'],
    address: 'Dusun III, RT 02/RW 03, Desa Suka Mulya',
    phone: '0813-7123-4567',
    image: 'https://images.unsplash.com/photo-1606744888344-493238951221?auto=format&fit=crop&w=600&q=80',
    description: 'Pengrajin tenun benang emas tradisional Riau yang melestarikan warisan budaya Kampar.',
    establishedYear: 2012,
    rating: 5.0,
  },
  {
    id: 'umkm-4',
    name: 'Madulampung Hutan Kampar',
    owner: 'Pak Zulkifli',
    category: 'Hasil Alam',
    products: ['Madu Murni Sialang', 'Madu Kelulut/Trigona', 'Propolis Alami'],
    address: 'Dusun IV, RT 01/RW 04, Desa Suka Mulya',
    phone: '0821-9080-7060',
    image: 'https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=600&q=80',
    description: 'Panen madu hutan alami dari pohon Sialang pedalaman Bangkinang yang dijamin 100% murni.',
    establishedYear: 2016,
    rating: 4.9,
  },
  {
    id: 'umkm-5',
    name: 'Gula Merah Aren Bangkinang',
    owner: 'Pak Herman Usna',
    category: 'Pertanian & Olahan',
    products: ['Gula Aren Cetak Batang', 'Gula Semut Organik', 'Sirup Aren Liquid'],
    address: 'Dusun II, RT 04/RW 02, Desa Suka Mulya',
    phone: '0852-1122-3344',
    image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=600&q=80',
    description: 'Produsen gula aren asli dari nira pohon aren perbukitan Kampar tanpa campuran bahan kimia.',
    establishedYear: 2014,
    rating: 4.7,
  },
  {
    id: 'umkm-6',
    name: 'Pupuk Organik Padat "Barokah Tani"',
    owner: 'H. Rusli & Kelompok Tani 02',
    category: 'Pertanian',
    products: ['Pupuk Kompos Kasgot', 'Bio-Char Pelepah Sawit', 'Amanah Bio Fertilizer'],
    address: 'Dusun I, RT 03/RW 01, Desa Suka Mulya',
    phone: '0812-3344-5566',
    image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80',
    description: 'Olahan kompos ramah lingkungan gabungan limbah ternak sapi dan pelepah sawit terfermentasi.',
    establishedYear: 2020,
    rating: 4.8,
  },
];

export const productsData: KoperasiProduct[] = [
  {
    id: 'prod-1',
    name: 'Pupuk NPK Mutiara 16-16-16 (50kg)',
    price: 580000,
    category: 'Pupuk',
    stock: 240,
    unit: 'Karung 50 Kg',
    image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=600&q=80',
    description: 'Pupuk seimbang NPK Berkualitas tinggi untuk mempercepat pertumbuhan kelapa sawit, padi, dan tanaman buah.',
    supplier: 'PT Pupuk Indonesia (Distributor KDKMP)',
    featured: true,
  },
  {
    id: 'prod-2',
    name: 'Bibit Kelapa Sawit Unggul DxP Socfindo (Sertifikasi)',
    price: 45000,
    category: 'Bibit',
    stock: 1500,
    unit: 'Polybag Siap Tanam',
    image: 'https://images.unsplash.com/photo-1599813390881-ebc629828551?auto=format&fit=crop&w=600&q=80',
    description: 'Bibit kelapa sawit varietas unggul bersertifikasi Dinas Perkebunan Riau, tahan penyakit busuk pangkal batang.',
    supplier: 'Pembibitan Resmi KDKMP Suka Mulya',
    featured: true,
  },
  {
    id: 'prod-3',
    name: 'Beras Premium Organik "Suka Mulya" (10kg)',
    price: 145000,
    category: 'Hasil Pertanian',
    stock: 350,
    unit: 'Karung 10 Kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    description: 'Beras putih pulen hasil panen petani sawah Desa Suka Mulya, bebas pestisida kimia, kaya nutrisi.',
    supplier: 'Unit Pengolahan Padi KDKMP',
    featured: true,
  },
  {
    id: 'prod-4',
    name: 'Pakan Ikan Patin Floating Feed FF-99 (30kg)',
    price: 385000,
    category: 'Sarana Pertanian',
    stock: 180,
    unit: 'Karung 30 Kg',
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80',
    description: 'Pakan pelet apung kadar protein tinggi 30% untuk mempercepat pembesaran ikan Patin & Nila.',
    supplier: 'Unit Pakan Mandiri Koperasi',
    featured: false,
  },
  {
    id: 'prod-5',
    name: 'Salai Ikan Patin Asap Super (1 kg)',
    price: 110000,
    category: 'Produk UMKM',
    stock: 85,
    unit: 'Kemasan Vacuum 1 Kg',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    description: 'Ikan patin asap pilihan rasa gurih khas Kampar, awet tahan lama tanpa bahan pengawet.',
    supplier: 'UMKM Salai Patin Hj. Syamsiah',
    featured: true,
  },
  {
    id: 'prod-6',
    name: 'Minyak Goreng Sawit Kita (2 Liter)',
    price: 31000,
    category: 'Sembako',
    stock: 500,
    unit: 'Pouch 2 Liter',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    description: 'Minyak goreng kelapa sawit jernih kualitas minyak goreng rakyat Waserda KDKMP.',
    supplier: 'Waserda Merah Putih',
    featured: false,
  },
  {
    id: 'prod-7',
    name: 'Gula Pasir Kristal Putih (1 kg)',
    price: 17500,
    category: 'Sembako',
    stock: 800,
    unit: 'Kemasan 1 Kg',
    image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=600&q=80',
    description: 'Gula kristal manis bersih untuk konsumsi harian keluarga desa.',
    supplier: 'Waserda Merah Putih',
    featured: false,
  },
  {
    id: 'prod-8',
    name: 'Pupuk Organik Hayati Cair Bio-Suka (5 Liter)',
    price: 95000,
    category: 'Pupuk',
    stock: 120,
    unit: 'Jerigen 5 Liter',
    image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=600&q=80',
    description: 'Pupuk hayati mikrobiologi pembenah tanah & penyubur akar tanaman sawit serta sayur.',
    supplier: 'KDKMP Unit Inovasi Tani',
    featured: false,
  },
];

export const statsData: StatsData = {
  memberCount: 845,
  umkmCount: 42,
  productCount: 28,
  totalSavingsMillion: 3450, // Rp 3.45 Miliar
  totalLoansMillion: 2890, // Rp 2.89 Miliar
};

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Rapat Anggota Tahunan (RAT) KDKMP Suka Mulya 2025',
    category: 'Musyawarah',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    date: '15 Februari 2025',
    caption: 'Pelaksanaan RAT Tahun Buku 2024 yang dihadiri oleh 600+ anggota aktif dan Kepala Dinas Koperasi Kabupaten Kampar.',
  },
  {
    id: 'gal-2',
    title: 'Panen Raya Padi Sawah Organik Bersama Petani Desa',
    category: 'Pertanian',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    date: '10 November 2025',
    caption: 'Kegiatan panen padi organik seluas 50 hektar dengan mesin pemanen modern pendampingan KDKMP.',
  },
  {
    id: 'gal-3',
    title: 'Pelatihan Digital Marketing & Kemasan untuk UMKM Desa',
    category: 'Pelatihan',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    date: '22 Januari 2026',
    caption: 'Bimbingan teknis peningkatan daya saing produk olahan salai patin dan keripik nangka Suka Mulya.',
  },
  {
    id: 'gal-4',
    title: 'Penyaluran Pupuk NPK & Bibit Sawit Bersubsidi',
    category: 'Kegiatan Koperasi',
    image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=800&q=80',
    date: '04 Maret 2026',
    caption: 'Distribusi pupuk tepat sasaran bagi kelompok tani kelapa sawit anggota KDKMP.',
  },
  {
    id: 'gal-5',
    title: 'Sentra Pembuatan Ikan Salai Patin Asap Tradisional',
    category: 'UMKM',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    date: '18 Mei 2026',
    caption: 'Proses produksi higienis pengasapan ikan patin segar hasil tangkapan kolam warga desa.',
  },
  {
    id: 'gal-6',
    title: 'Layanan Simpan Pinjam Kelompok Usaha Perempuan',
    category: 'Simpan Pinjam',
    image: 'https://images.unsplash.com/photo-1556742049-0a67d5f048d0?auto=format&fit=crop&w=800&q=80',
    date: '12 Juni 2026',
    caption: 'Penyerahan bantuan modal usaha mikro produktif bagi kelompok usaha warung dan jajanan desa.',
  },
];

export const articlesData: ArticleItem[] = [
  {
    id: 'art-1',
    title: 'KDKMP Suka Mulya Raih Penghargaan Koperasi Desa Terbaik Se-Kabupaten Kampar',
    slug: 'kdkmp-suka-mulya-koperasi-terbaik-kampar',
    author: 'Tim Humas KDKMP',
    date: '12 Juli 2026',
    category: 'Prestasi',
    readTime: '4 menit baca',
    thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    summary: 'KDKMP Suka Mulya berhasil meraih piala penghargaan Koperasi Mandiri Berprestasi tingkat Kabupaten Kampar berkat inovasi digitalisasi layanan dan pemberdayaan ekonomi sawit.',
    content: `
      <p class="mb-4"><strong>BANGKINANG (12/07/2026)</strong> — Koperasi Desa/Kelurahan Merah Putih (KDKMP) Suka Mulya resmi dianugerahi penghargaan sebagai Koperasi Desa Terbaik peringkat pertama se-Kabupaten Kampar tahun 2026.</p>
      <p class="mb-4">Penghargaan bergengsi ini diserahkan langsung oleh Pj. Bupati Kampar dalam puncak peringatan Hari Koperasi Nasional ke-79 di Lapangan Merdeka Bangkinang.</p>
      <h3 class="text-xl font-bold my-3 text-red-700">Tiga Inovasi Kunci KDKMP Suka Mulya</h3>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Digitalisasi Pendaftaran & Simpanan:</strong> Aplikasi web microsite yang memudahkan warga mendaftar anggota dan mengecek simulasi pinjaman secara real-time.</li>
        <li><strong>Unit Waserda & Sarana Tani Terpadu:</strong> Jaminan ketersediaan pupuk NPK dan pakan ikan patin dengan harga stabil di bawah harga eceran pasar bebas.</li>
        <li><strong>Program Kemitraan Sawit ISPO:</strong> Pendampingan sertifikasi sawit swadaya bagi 400+ keluarga petani di Desa Suka Mulya.</li>
      </ul>
      <p class="mb-4">Ketua KDKMP Suka Mulya, H. Ahmad Subagyo, S.P., menyampaikan apresiasi tinggi kepada seluruh anggota dan pengurus. "Kemenangan ini adalah bukti nyata gotong royong warga Desa Suka Mulya. Koperasi adalah milik kita bersama," tegasnya.</p>
    `,
  },
  {
    id: 'art-2',
    title: 'Tips Mengoptimalkan Hasil Panen Sawit dengan Pupuk Berimbang di Musim Hujan',
    slug: 'tips-pupuk-sawit-musim-hujan',
    author: 'Ir. Hendra Wijaya',
    date: '28 Juni 2026',
    category: 'Edukasi Tani',
    readTime: '5 menit baca',
    thumbnail: 'https://images.unsplash.com/photo-1599813390881-ebc629828551?auto=format&fit=crop&w=800&q=80',
    summary: 'Panduan praktis bagi anggota petani sawit Desa Suka Mulya dalam mengatur jadwal pemupukan NPK dan pupuk organik agar tidak tercuci air hujan.',
    content: `
      <p class="mb-4">Musim hujan sering menjadi tantangan tersendiri bagi petani sawit di Kampar. Dosis pupuk yang salah bisa menyebabkan nutrisi terbuang erosi air hujan sebelum diserap akar.</p>
      <h3 class="text-xl font-bold my-3 text-emerald-800">Langkah Pemupukan Efektif:</h3>
      <ol class="list-decimal pl-6 mb-4 space-y-2">
        <li>Gunakan metode piringan bersih seluas 2 meter dari pangkal batang.</li>
        <li>Aplikasikan pupuk cair organik Bio-Suka terlebih dahulu sebagai perekat mikrobia tanah.</li>
        <li>Taburkan NPK Mutiara 16-16-16 secara melingkar di batas tajuk terluar daun.</li>
        <li>Hindari memupuk saat hujan deras tercurah. Pilihlah pagi hari usai hujan gerimis reda.</li>
      </ol>
      <p>KDKMP Suka Mulya menyediakan stok pupuk teruji dan konsultasi gratis di Kantor Waserda Koperasi setiap hari kerja.</p>
    `,
  },
  {
    id: 'art-3',
    title: 'Pemasaran Salai Patin Suka Mulya Tembus Pasar Swalayan Pekanbaru & Medan',
    slug: 'pemasaran-salai-patin-pekanbaru-medan',
    author: 'Siti Rahmah, M.Si.',
    date: '15 Mei 2026',
    category: 'UMKM & Usaha',
    readTime: '3 menit baca',
    thumbnail: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    summary: 'KDKMP berhasil memfasilitasi legalitas P-IRT, Halal, dan kemasan kedap udara higienis untuk produk Salai Patin olahan warga.',
    content: `
      <p class="mb-4">Produk unggulan kuliner Salai Ikan Patin buatan warga Desa Suka Mulya kini resmi memasuki jaringan retail swalayan modern di Pekanbaru, Dumai, hingga Kota Medan.</p>
      <p class="mb-4">Melalui pendampingan KDKMP Suka Mulya, produk yang dulu dijual dalam kantong plastik polos kini dikemas rapi dengan piringan alumunium pouch vacuum, sertifikat Halal BPJPH, dan kode barcode registrasi BPOM.</p>
      <p>Hal ini mendongkrak omzet UMKM pembuat salai hingga 300% dibandingkan tahun sebelumnya.</p>
    `,
  },
];

export const contactData: ContactInfo = {
  address: 'Jl. Utama Koperasi No. 01, Desa Suka Mulya, Kecamatan Bangkinang, Kabupaten Kampar, Provinsi Riau 28411',
  phoneWhatsapp: '6281275649001', // Standard WhatsApp format without +
  email: 'info@kdkmp-sukamulya.id',
  operatingHours: 'Senin - Sabtu: 08.00 - 16.00 WIB (Minggu & Hari Libur Nasional Tutup)',
  googleMapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15958.83592186022!2d101.0182415!3d0.3341051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d533fa12345677%3A0x87654321fedcba98!2sBangkinang%2C%20Kampar%20Regency%2C%20Riau!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid',
};
