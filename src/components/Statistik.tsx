import React from 'react';
import { statsData } from '../data/dummyData';
import { Users, Store, ShoppingBag, PiggyBank, CreditCard, TrendingUp, Award } from 'lucide-react';

export const Statistik: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-red-700 via-red-800 to-emerald-900 text-white relative overflow-hidden shadow-xl">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-400 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-amber-300 text-xs font-bold uppercase tracking-widest block mb-1">
            Capaian & Pertumbuhan Terkini
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Statistik Perkembangan KDKMP Suka Mulya
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {/* Members Stat */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center hover:bg-white/15 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-red-500/30 text-white flex items-center justify-center mx-auto mb-3">
              <Users className="w-5 h-5 text-amber-300" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-white block">
              {statsData.memberCount.toLocaleString('id-ID')}
            </span>
            <span className="text-xs text-slate-200 font-medium block mt-1">
              Anggota Aktif
            </span>
          </div>

          {/* UMKM Stat */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center hover:bg-white/15 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-amber-500/30 text-white flex items-center justify-center mx-auto mb-3">
              <Store className="w-5 h-5 text-amber-300" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-amber-300 block">
              {statsData.umkmCount}
            </span>
            <span className="text-xs text-slate-200 font-medium block mt-1">
              Mitra UMKM Desa
            </span>
          </div>

          {/* Products Stat */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center hover:bg-white/15 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-white flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="w-5 h-5 text-emerald-300" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-white block">
              {statsData.productCount}
            </span>
            <span className="text-xs text-slate-200 font-medium block mt-1">
              Produk Waserda
            </span>
          </div>

          {/* Savings Stat */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center hover:bg-white/15 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-white flex items-center justify-center mx-auto mb-3">
              <PiggyBank className="w-5 h-5 text-emerald-300" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-emerald-300 block">
              Rp {(statsData.totalSavingsMillion / 1000).toFixed(2)} M
            </span>
            <span className="text-xs text-slate-200 font-medium block mt-1">
              Nilai Simpanan
            </span>
          </div>

          {/* Loans Stat */}
          <div className="col-span-2 md:col-span-1 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center hover:bg-white/15 transition-all transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-xl bg-red-500/30 text-white flex items-center justify-center mx-auto mb-3">
              <CreditCard className="w-5 h-5 text-amber-300" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-white block">
              Rp {(statsData.totalLoansMillion / 1000).toFixed(2)} M
            </span>
            <span className="text-xs text-slate-200 font-medium block mt-1">
              Penyaluran Pinjaman
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
