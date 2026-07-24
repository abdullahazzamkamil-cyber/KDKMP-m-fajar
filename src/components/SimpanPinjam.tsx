import React, { useState } from 'react';
import { Calculator, ShieldCheck, CreditCard, Coins, CheckCircle, ArrowRight, HelpCircle, Phone } from 'lucide-react';

export const SimpanPinjam: React.FC = () => {
  // Calculator state
  const [loanAmount, setLoanAmount] = useState<number>(10000000); // 10 Juta default
  const [tenorMonths, setTenorMonths] = useState<number>(12); // 12 bulan
  const [loanType, setLoanType] = useState<'Modal Usaha' | 'Produktif' | 'Konsumtif'>('Modal Usaha');

  // Flat interest rate per month: 0.8% for Modal Usaha & Produktif, 1.0% for Konsumtif
  const interestRatePerMonth = loanType === 'Konsumtif' ? 0.01 : 0.008;

  const monthlyPrincipal = loanAmount / tenorMonths;
  const monthlyInterest = loanAmount * interestRatePerMonth;
  const monthlyInstallment = Math.round(monthlyPrincipal + monthlyInterest);
  const totalInterest = Math.round(monthlyInterest * tenorMonths);
  const totalPayment = Math.round(loanAmount + totalInterest);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="simpan-pinjam" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-emerald-200">
            <Calculator className="w-3.5 h-3.5 text-emerald-700" />
            <span>Unit Keuangan Inklusif</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Layanan Simpan Pinjam & Simulasi Angsuran
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Solusi Keuangan Transparan, Amanah, Tanpa Agunan Berlebih untuk Anggota Koperasi
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Simpanan & Pinjaman Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Simpanan Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Coins className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Program Simpanan</h3>
                <span className="text-xs text-slate-500 font-medium">Investasi Bersama Anggota Desa</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">1. Simpanan Pokok</h4>
                  <span className="bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    1x Saat Daftar
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Setoran wajib satu kali saat awal menjadi anggota KDKMP sebesar <strong className="text-emerald-800">Rp 100.000</strong>. Tidak dapat ditarik selama menjadi anggota.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">2. Simpanan Wajib</h4>
                  <span className="bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Rutin Bulanan
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Setoran rutin bulanan anggota sebesar <strong className="text-slate-900">Rp 20.000 / bulan</strong> untuk memperkuat permodalan usaha bersama.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">3. Simpanan Sukarela (Tabungan Desa)</h4>
                  <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded">
                    Bebas Diambil
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Tabungan fleksibel bebas nominal yang dapat disetor dan ditarik sewaktu-waktu dengan bagi hasil SHU tahunan menarik.
                </p>
              </div>
            </div>
          </div>

          {/* Pinjaman Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center font-bold">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Program Pinjaman Usaha</h3>
                <span className="text-xs text-slate-500 font-medium">Bantuan Modal Tani, Ternak & UMKM</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-red-50/60 border border-red-100">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">1. Pinjaman Modal Usaha</h4>
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Jasa 0.8% / bln
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Khusus pengembangan usaha kebun sawit, pakan patin, sarana tani, dan modal toko UMKM hingga <strong className="text-red-700">Rp 50.000.000</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">2. Pinjaman Produktif Tani</h4>
                  <span className="bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Bayar Pasca Panen
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Pinjaman paket pupuk & bibit sawit/padi dengan skema angsuran fleksibel disesuaikan siklus masa panen.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">3. Pinjaman Konsumtif Anggota</h4>
                  <span className="bg-slate-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    Jasa 1.0% / bln
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bantuan dana darurat kebutuhan pendidikan anak, renovasi rumah, dan perlengkapan keluarga anggota.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Loan Simulator Box */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800">
          <div className="flex items-center space-x-3 mb-8 pb-6 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-white">
                Simulasi Pinjaman Interaktif KDKMP
              </h3>
              <p className="text-slate-400 text-xs">
                Hitung estimasi angsuran per bulan secara cepat dan transparan
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Loan Type */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-2 uppercase tracking-wider">
                  Jenis Pinjaman:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Modal Usaha', 'Produktif', 'Konsumtif'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setLoanType(type)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                        loanType === type
                          ? 'bg-red-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Loan Amount Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Jumlah Pinjaman:
                  </label>
                  <span className="text-lg font-black text-amber-400">
                    {formatRupiah(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000000"
                  max="50000000"
                  step="1000000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-medium mt-1">
                  <span>Rp 1.000.000</span>
                  <span>Rp 25.000.000</span>
                  <span>Rp 50.000.000</span>
                </div>
              </div>

              {/* Tenor Selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-2 uppercase tracking-wider">
                  Lama Angsuran (Tenor Bulan):
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[6, 12, 18, 24, 36].map((m) => (
                    <button
                      key={m}
                      onClick={() => setTenorMonths(m)}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                        tenorMonths === m
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {m} Bln
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulation Output Card */}
            <div className="lg:col-span-5 bg-slate-800/80 rounded-2xl p-6 border border-slate-700 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block mb-1">
                  Hasil Simulasi Angsuran
                </span>
                <h4 className="text-sm font-bold text-slate-200 mb-6">
                  {loanType} • Tenor {tenorMonths} Bulan
                </h4>

                <div className="space-y-4 mb-6">
                  <div className="bg-slate-900/90 rounded-xl p-4 border border-emerald-500/30">
                    <span className="text-xs text-slate-400 block font-medium">
                      Estimasi Angsuran Per Bulan:
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-400 block mt-1">
                      {formatRupiah(monthlyInstallment)}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-1">
                      (Sudah termasuk pokok + jasa flat {(interestRatePerMonth * 100).toFixed(1)}%/bln)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                      <span className="text-slate-400 block text-[11px]">Total Jasa (Bunga):</span>
                      <span className="font-bold text-amber-300">{formatRupiah(totalInterest)}</span>
                    </div>
                    <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-700">
                      <span className="text-slate-400 block text-[11px]">Total Pengembalian:</span>
                      <span className="font-bold text-white">{formatRupiah(totalPayment)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Apply Action Button */}
              <a
                href={`https://wa.me/6281275649001?text=${encodeURIComponent(
                  `Halo Pengurus KDKMP Suka Mulya, saya bermaksud mengajukan pinjaman dengan hasil simulasi:\n\n- Jenis: ${loanType}\n- Jumlah: ${formatRupiah(
                    loanAmount
                  )}\n- Tenor: ${tenorMonths} bulan\n- Estimasi Angsuran: ${formatRupiah(
                    monthlyInstallment
                  )}/bulan.\n\nMohon petunjuk syarat dan prosedur pendaftarannya.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Ajukan Pinjaman via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
