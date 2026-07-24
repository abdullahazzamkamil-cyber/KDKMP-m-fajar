import React, { useState } from 'react';
import { organizationData } from '../data/dummyData';
import { Users, Phone, Mail, Award, Filter } from 'lucide-react';

export const StrukturOrganisasi: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<string>('Semua');

  const categories = ['Semua', 'Pengurus', 'Pengawas', 'Pengelola Unit Usaha'];

  const filteredMembers =
    filterCategory === 'Semua'
      ? organizationData
      : organizationData.filter((m) => m.category === filterCategory);

  return (
    <section id="struktur" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-200">
            <Users className="w-3.5 h-3.5 text-red-700" />
            <span>Manajemen Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Struktur Organisasi KDKMP Suka Mulya
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Pengurus, Pengawas, dan Pengelola Unit Usaha Profesional Amanah
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterCategory === cat
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
            >
              {/* Member Photo Header */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm ${
                      member.category === 'Pengurus'
                        ? 'bg-red-600'
                        : member.category === 'Pengawas'
                        ? 'bg-emerald-700'
                        : 'bg-amber-600'
                    }`}
                  >
                    {member.category}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-extrabold text-lg text-white leading-tight drop-shadow-sm">
                    {member.name}
                  </h3>
                  <span className="text-amber-300 text-xs font-bold block mt-0.5">
                    {member.position}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {member.description}
                </p>

                {/* Contact info footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  {member.phone && (
                    <a
                      href={`https://wa.me/${member.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-emerald-700 hover:text-emerald-800 font-bold"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{member.phone}</span>
                    </a>
                  )}
                  {member.email && (
                    <span className="truncate max-w-[140px] text-[11px] text-slate-400">
                      {member.email}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
