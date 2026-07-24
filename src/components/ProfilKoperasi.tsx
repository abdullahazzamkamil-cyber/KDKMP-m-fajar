import React from 'react';
import { koperasiData } from '../data/dummyData';
import { ShieldCheck, Target, Award, Heart, CheckCircle2, Building, Users, Smartphone, Sprout } from 'lucide-react';

export const ProfilKoperasi: React.FC = () => {
  const valueIcons: Record<string, React.ReactNode> = {
    Users: <Users className="w-5 h-5 text-red-600" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
    Smartphone: <Smartphone className="w-5 h-5 text-blue-600" />,
    Sprout: <Sprout className="w-5 h-5 text-amber-600" />,
  };

  return (
    <section id="profil-koperasi" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-200">
            <ShieldCheck className="w-3.5 h-3.5 text-red-700" />
            <span>Lembaga Ekonomi Gotong Royong</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Profil KDKMP Suka Mulya
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Koperasi Desa/Kelurahan Merah Putih Suka Mulya
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* About & Office Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <Building className="w-6 h-6 text-red-600" />
                <span>Tentang KDKMP Suka Mulya</span>
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
                {koperasiData.about}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <span className="text-xs text-slate-500 font-medium block">Nomor Legalitas Badan Hukum:</span>
                  <span className="text-xs font-extrabold text-red-700 font-mono block mt-1">
                    {koperasiData.legalityNumber}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200">
                  <span className="text-xs text-slate-500 font-medium block">Tahun Berdiri:</span>
                  <span className="text-sm font-extrabold text-emerald-700 block mt-1">
                    Tahun {koperasiData.establishedYear}
                  </span>
                </div>
              </div>
            </div>

            {/* Motto Box */}
            <div className="bg-gradient-to-r from-red-600 via-red-700 to-emerald-700 text-white rounded-xl p-5 shadow-md flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-red-200 block">
                  Motto Koperasi
                </span>
                <p className="text-base sm:text-lg font-bold italic mt-0.5">
                  "{koperasiData.motto}"
                </p>
              </div>
              <Award className="w-8 h-8 text-amber-300 shrink-0 ml-4 hidden sm:block" />
            </div>
          </div>

          {/* Office Image Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
              <img
                src={koperasiData.officeBuildingImg}
                alt="Gedung Kantor KDKMP Suka Mulya Bangkinang"
                className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white p-4 bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/20">
                <span className="text-xs font-bold text-emerald-400 block">Kantor Layanan Utama</span>
                <p className="text-sm font-bold text-white">Gedung KDKMP Suka Mulya</p>
                <span className="text-[11px] text-slate-300 block">Jl. Utama Koperasi No. 01, Bangkinang Kampar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vision, Mission, Goals Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Vision Card */}
          <div className="bg-gradient-to-br from-red-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-red-800/50">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-600/80 text-white flex items-center justify-center font-bold">
                <Target className="w-5 h-5 text-amber-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Visi Koperasi</h3>
            </div>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic font-medium">
              "{koperasiData.vision}"
            </p>
          </div>

          {/* Goals Card */}
          <div className="bg-gradient-to-br from-emerald-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-emerald-800/50">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/80 text-white flex items-center justify-center font-bold">
                <Award className="w-5 h-5 text-amber-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Tujuan Koperasi</h3>
            </div>
            <ul className="space-y-3">
              {koperasiData.goals.map((goal, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-emerald-100">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Missions Full Card */}
        <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-16">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
            <Target className="w-5 h-5 text-emerald-600" />
            <span>Misi KDKMP Suka Mulya</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {koperasiData.missions.map((mission, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 border border-slate-200 flex items-start space-x-3 hover:border-emerald-500 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {mission}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Grid */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8 flex items-center justify-center space-x-2">
            <Heart className="w-6 h-6 text-red-600" />
            <span>Nilai-Nilai Koperasi</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {koperasiData.values.map((val, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                  {valueIcons[val.icon] || <ShieldCheck className="w-6 h-6 text-red-600" />}
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-2">{val.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
