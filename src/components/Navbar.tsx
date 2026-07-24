import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Building2,
  Phone,
  UserPlus,
  Compass,
  FileText,
  ShoppingBag,
  Store,
  Calculator,
  Image,
  Newspaper,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Building2 },
    { id: 'profil-desa', label: 'Profil Desa', icon: Compass },
    { id: 'profil-koperasi', label: 'Profil Koperasi', icon: ShieldCheck },
    { id: 'struktur', label: 'Struktur Organisasi', icon: FileText },
    { id: 'potensi', label: 'Potensi Desa', icon: Compass },
    { id: 'umkm', label: 'UMKM Desa', icon: Store },
    { id: 'produk', label: 'Produk', icon: ShoppingBag },
    { id: 'simpan-pinjam', label: 'Simpan Pinjam', icon: Calculator },
    { id: 'pendaftaran', label: 'Pendaftaran', icon: UserPlus },
    { id: 'galeri', label: 'Galeri', icon: Image },
    { id: 'artikel', label: 'Artikel', icon: Newspaper },
    { id: 'kontak', label: 'Kontak', icon: Phone },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner Ribbon Red-White-Green */}
      <div className="bg-emerald-800 text-white text-xs py-1.5 px-4 font-medium border-b border-emerald-700/50 shadow-xs hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3 text-slate-100">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-700/60 text-amber-300 font-bold text-[10px] uppercase tracking-wider border-l-2 border-amber-400">
              KEC. BANGKINANG
            </span>
            <span className="text-slate-200">KDKMP Suka Mulya • Kabupaten Kampar, Provinsi Riau</span>
          </div>
          <div className="flex items-center space-x-4 text-emerald-100 text-[11px]">
            <span>Senin - Sabtu: 08.00 - 16.00 WIB</span>
            <a
              href="https://wa.me/6281275649001"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 font-bold text-amber-400 flex items-center space-x-1 transition-colors"
            >
              <Phone className="w-3 h-3 text-amber-300" />
              <span>0812-7564-9001</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-slate-100'
            : 'bg-white/90 backdrop-blur-sm py-3 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <div
              onClick={() => handleLinkClick('beranda')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-emerald-800 rounded-full flex items-center justify-center shadow-md border border-emerald-700 p-1 group-hover:scale-105 transition-transform">
                <div className="w-6 h-6 bg-red-600 rounded-sm rotate-45 flex items-center justify-center">
                  <span className="text-[10px] font-extrabold text-white -rotate-45">MP</span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5">
                  <span className="font-extrabold text-slate-900 text-base tracking-tight leading-tight">
                    KDKMP Suka Mulya
                  </span>
                  <span className="hidden md:inline-block bg-red-100 text-red-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded border border-red-200 uppercase tracking-wider">
                    Merah Putih
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-bold tracking-wider uppercase">
                  Bangkinang • Kampar • Riau
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center space-x-1 ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-800 border-l-2 border-emerald-600 shadow-xs'
                        : 'text-slate-600 hover:text-emerald-700 hover:bg-slate-100/80'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CTA Button & Mobile Toggle */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleLinkClick('pendaftaran')}
                className="hidden sm:inline-flex items-center space-x-1.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md shadow-red-600/20 transition-all transform hover:-translate-y-0.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Daftar Anggota</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-200 px-4 pt-3 pb-6 space-y-1 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="p-2 mb-2 bg-gradient-to-r from-red-50 to-emerald-50 rounded-xl border border-slate-200">
              <p className="text-xs font-bold text-slate-800">
                Koperasi Desa Merah Putih Suka Mulya
              </p>
              <p className="text-[11px] text-slate-500">
                Kec. Bangkinang, Kab. Kampar, Prov. Riau
              </p>
            </div>

            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-red-600'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <IconComp className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                </button>
              );
            })}

            <div className="pt-3">
              <button
                onClick={() => handleLinkClick('pendaftaran')}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md"
              >
                <UserPlus className="w-4 h-4" />
                <span>Pendaftaran Anggota Baru</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
