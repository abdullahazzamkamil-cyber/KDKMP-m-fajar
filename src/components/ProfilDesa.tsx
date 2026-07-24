import React from 'react';
import { villageData } from '../data/dummyData';
import { MapPin, Users, History, TreePine, Sprout, Fish, Anchor, Landmark, Navigation } from 'lucide-react';

export const ProfilDesa: React.FC = () => {
  return (
    <section id="profil-desa" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-emerald-200">
            <Landmark className="w-3.5 h-3.5 text-emerald-700" />
            <span>Mengenal Desa Kami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Profil Desa Suka Mulya
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Kecamatan Bangkinang, Kabupaten Kampar, Provinsi Riau
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* History & Geographic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* History Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Sejarah Desa</h3>
                <span className="text-xs text-slate-500 font-medium">Latar Belakang & Perkembangan</span>
              </div>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {villageData.history}
            </p>
            <div className="bg-red-50/60 rounded-xl p-4 border border-red-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-red-800">Tahun Berdiri Definitif:</span>
              <span className="text-sm font-extrabold text-red-700">1984</span>
            </div>
          </div>

          {/* Geographic Location & Map Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Letak Geografis</h3>
                <span className="text-xs text-slate-500 font-medium">Aksesibilitas & Wilayah</span>
              </div>
            </div>
            <p className="text-slate-600 text-sm mb-4 leading-relaxed">
              {villageData.location.description}
            </p>
            <div className="bg-slate-100 rounded-xl p-3 mb-4 text-xs font-medium text-slate-700 flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{villageData.location.address}</span>
            </div>
            {/* Interactive Google Map Frame */}
            <div className="w-full h-48 rounded-xl overflow-hidden border border-slate-200 shadow-inner">
              <iframe
                title="Peta Desa Suka Mulya Bangkinang Kampar"
                src={villageData.location.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Demographics & Primary Livelihood */}
        <div className="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-2xl p-6 sm:p-10 text-white shadow-xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-emerald-800/80 text-emerald-200 text-xs font-bold px-3 py-1 rounded-full mb-3">
                <Users className="w-3.5 h-3.5" />
                <span>Demografi Warga</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                Jumlah Penduduk & Kartu Keluarga
              </h3>
              <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
                Masyarakat Desa Suka Mulya yang heterogen, rukun, dan berdaya saing tinggi dalam kerangka gotong royong.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 col-span-2">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <span className="text-slate-300 text-xs font-medium block">Total Penduduk</span>
                <span className="text-2xl sm:text-3xl font-black text-amber-400">
                  {villageData.demographics.population.toLocaleString('id-ID')}
                </span>
                <span className="text-[11px] text-emerald-200 block mt-1">Jiwa</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <span className="text-slate-300 text-xs font-medium block">Jumlah KK</span>
                <span className="text-2xl sm:text-3xl font-black text-white">
                  {villageData.demographics.households.toLocaleString('id-ID')}
                </span>
                <span className="text-[11px] text-emerald-200 block mt-1">Kepala Keluarga</span>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <span className="text-slate-300 text-xs font-medium block">Laki-Laki</span>
                <span className="text-xl font-bold text-white">
                  {villageData.demographics.male.toLocaleString('id-ID')} Jiwa
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <span className="text-slate-300 text-xs font-medium block">Perempuan</span>
                <span className="text-xl font-bold text-white">
                  {villageData.demographics.female.toLocaleString('id-ID')} Jiwa
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <span className="text-xs text-emerald-300 font-bold uppercase tracking-wider block mb-3">
              Mata Pencaharian Utama Penduduk:
            </span>
            <div className="flex flex-wrap gap-2">
              {villageData.demographics.primaryLivelihood.map((item, idx) => (
                <span
                  key={idx}
                  className="bg-white/15 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/20"
                >
                  ✓ {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Natural & Sector Potentials Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-emerald-500 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <TreePine className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Potensi Alam</h4>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {villageData.potentials.natural.map((item, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-emerald-500 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center font-bold">
                <Sprout className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Potensi Pertanian</h4>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {villageData.potentials.agriculture.map((item, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-emerald-500 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Landmark className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Potensi Perkebunan</h4>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {villageData.potentials.plantation.map((item, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-emerald-500 transition-colors">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold">
                <Anchor className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Potensi Peternakan</h4>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {villageData.potentials.livestock.map((item, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-emerald-500 transition-colors md:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Fish className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">Potensi Perikanan & Sentra Salai Patin</h4>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
              {villageData.potentials.fishery.map((item, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
