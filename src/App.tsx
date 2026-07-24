import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProfilDesa } from './components/ProfilDesa';
import { ProfilKoperasi } from './components/ProfilKoperasi';
import { StrukturOrganisasi } from './components/StrukturOrganisasi';
import { PotensiDesa } from './components/PotensiDesa';
import { UmkmDesa } from './components/UmkmDesa';
import { ProdukKoperasi } from './components/ProdukKoperasi';
import { SimpanPinjam } from './components/SimpanPinjam';
import { PendaftaranAnggota } from './components/PendaftaranAnggota';
import { Statistik } from './components/Statistik';
import { Galeri } from './components/Galeri';
import { Artikel } from './components/Artikel';
import { Kontak } from './components/Kontak';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { UMKMItem, KoperasiProduct } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [modalType, setModalType] = useState<'umkm' | 'product' | null>(null);
  const [modalData, setModalData] = useState<UMKMItem | KoperasiProduct | null>(null);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth',
      });
    }
  };

  // Scroll observer to track active section
  useEffect(() => {
    const sectionIds = [
      'beranda',
      'profil-desa',
      'profil-koperasi',
      'struktur',
      'potensi',
      'umkm',
      'produk',
      'simpan-pinjam',
      'pendaftaran',
      'galeri',
      'artikel',
      'kontak',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectUmkm = (umkm: UMKMItem) => {
    setModalType('umkm');
    setModalData(umkm);
  };

  const handleSelectProduct = (product: KoperasiProduct) => {
    setModalType('product');
    setModalData(product);
  };

  const handleCloseModal = () => {
    setModalType(null);
    setModalData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-red-600 selection:text-white">
      {/* Sticky Header Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero onNavigate={handleNavigate} />

        {/* 2. Profil Desa */}
        <ProfilDesa />

        {/* 3. Profil Koperasi */}
        <ProfilKoperasi />

        {/* 4. Struktur Organisasi */}
        <StrukturOrganisasi />

        {/* 5. Potensi Desa */}
        <PotensiDesa />

        {/* 6. UMKM Desa */}
        <UmkmDesa onSelectUmkm={handleSelectUmkm} />

        {/* 7. Produk Koperasi */}
        <ProdukKoperasi onSelectProduct={handleSelectProduct} />

        {/* 8. Simpan Pinjam & Calculator */}
        <SimpanPinjam />

        {/* 9. Pendaftaran Anggota Baru */}
        <PendaftaranAnggota />

        {/* 10. Statistik Capaian */}
        <Statistik />

        {/* 11. Galeri Kegiatan */}
        <Galeri />

        {/* 12. Artikel & Berita */}
        <Artikel />

        {/* 13. Kontak & Map */}
        <Kontak />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Detail Modal for UMKM / Product */}
      {modalType && (
        <DetailModal type={modalType} data={modalData} onClose={handleCloseModal} />
      )}
    </div>
  );
}
