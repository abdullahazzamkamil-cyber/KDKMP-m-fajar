import React from 'react';
import { Building2, Phone, Mail, MapPin, Facebook, Instagram, Youtube, ArrowUp } from 'lucide-react';
import { contactData } from '../data/dummyData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-white to-emerald-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <span className="text-red-500 font-black text-xs">KDKMP</span>
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-white text-lg">KDKMP Suka Mulya</h3>
                <p className="text-[11px] text-slate-400">Merah Putih Bangkinang Kampar Riau</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Koperasi Desa/Kelurahan Merah Putih Suka Mulya adalah penggerak ekonomi gotong royong terpadu berbasis pertanian, perkebunan sawit, perikanan patin, toko Waserda, dan simpan pinjam desa.
            </p>

            <div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors text-xs"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-red-600 pl-2.5">
              Tautan Cepat
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => onNavigate('beranda')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Beranda
              </button>
              <button
                onClick={() => onNavigate('profil-desa')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Profil Desa
              </button>
              <button
                onClick={() => onNavigate('profil-koperasi')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Profil Koperasi
              </button>
              <button
                onClick={() => onNavigate('struktur')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Struktur Organisasi
              </button>
              <button
                onClick={() => onNavigate('potensi')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Potensi Desa
              </button>
              <button
                onClick={() => onNavigate('umkm')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › UMKM Desa
              </button>
              <button
                onClick={() => onNavigate('produk')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Produk Waserda
              </button>
              <button
                onClick={() => onNavigate('simpan-pinjam')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Simpan Pinjam
              </button>
              <button
                onClick={() => onNavigate('pendaftaran')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Pendaftaran Anggota
              </button>
              <button
                onClick={() => onNavigate('kontak')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                › Kontak Kantor
              </button>
            </div>
          </div>

          {/* Contact Info Footer */}
          <div className="lg:col-span-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Kantor Layanan
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{contactData.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WA: 0812-7564-9001</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{contactData.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} KDKMP Suka Mulya - Kecamatan Bangkinang, Kabupaten Kampar, Provinsi Riau. Hak Cipta Dilindungi.</p>
          <button
            onClick={scrollToTop}
            className="p-2 bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white rounded-xl transition-colors flex items-center space-x-1"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
