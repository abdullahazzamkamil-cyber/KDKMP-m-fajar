import React from 'react';
import { UserPlus, Compass, ArrowRight, ShieldCheck, Sprout, TrendingUp, Users, Award } from 'lucide-react';
import heroBg from '../assets/images/hero_kdkmp_suka_mulya_1784860679096.jpg';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="beranda" className="pt-28 sm:pt-36 pb-16 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Professional Polish Banner Card */}
        <div className="relative bg-red-600 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden text-white shadow-xl mb-10 border border-red-500">
          {/* Background Image with Gradient & Decorative Blur Elements */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroBg}
              alt="KDKMP Suka Mulya Bangkinang Kampar Riau"
              className="w-full h-full object-cover object-center opacity-25 scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-red-700 via-red-600/95 to-emerald-950/90" />
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-20 -mt-20 blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/20 rounded-full -ml-16 -mb-16 blur-xl pointer-events-none" />
          </div>

          <div className="relative z-10 max-w-3xl">
            {/* Header Badges */}
            <div className="inline-flex items-center space-x-2 bg-emerald-800/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-700/60 text-xs font-bold text-white shadow-md mb-6">
              <span className="text-amber-400 font-extrabold uppercase tracking-widest text-[10px] bg-emerald-900/80 px-2 py-0.5 rounded">
                KDKMP SUKA MULYA
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-100 font-medium text-[11px]">Kecamatan Bangkinang, Kampar</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none mb-4">
              Selamat Datang di <br />
              <span className="text-amber-400">KDKMP Suka Mulya</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-red-100 font-semibold mb-6 leading-relaxed">
              Bersama Membangun Ekonomi Desa yang Maju, Mandiri, dan Sejahtera
            </p>

            <p className="text-xs sm:text-sm text-white/90 mb-8 leading-relaxed max-w-2xl font-normal">
              Lembaga ekonomi gotong royong terpadu penggerak perkebunan kelapa sawit, pertanian organik, budidaya patin, unit usaha toko Waserda, dan simpan pinjam di Desa Suka Mulya, Kabupaten Kampar, Riau.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-8">
              <button
                onClick={() => onNavigate('pendaftaran')}
                className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-red-950 font-extrabold rounded-xl text-sm shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5 group"
              >
                <UserPlus className="w-4 h-4" />
                <span>Daftar Anggota</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('potensi')}
                className="px-6 py-3.5 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all"
              >
                <Compass className="w-4 h-4 text-emerald-300" />
                <span>Potensi Desa</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Highlight Stats Cards Grid (Matching Design Metadata) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Anggota Aktif</p>
            <p className="text-2xl sm:text-3xl font-bold text-emerald-700 mt-1">1,248</p>
            <p className="text-[10px] text-emerald-600 mt-1 font-semibold">+12 Bulan Ini</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Unit UMKM</p>
            <p className="text-2xl sm:text-3xl font-bold text-red-600 mt-1">84</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Binaan Koperasi</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Simpanan</p>
            <p className="text-2xl sm:text-3xl font-bold text-amber-600 mt-1">4.2M</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Rupiah (IDR)</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Plafon Pinjaman</p>
            <p className="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">1.8M</p>
            <p className="text-[10px] text-slate-500 mt-1 font-medium">Plafon Bergulir</p>
          </div>
        </div>
      </div>
    </section>
  );
};

