import React, { useState } from 'react';
import { galleryData } from '../data/dummyData';
import { GalleryItem } from '../types';
import { Image, Maximize2, Calendar, Tag, X } from 'lucide-react';

export const Galeri: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = [
    'Semua',
    'Kegiatan Koperasi',
    'Musyawarah',
    'Pelatihan',
    'UMKM',
    'Pertanian',
    'Simpan Pinjam',
  ];

  const filteredItems =
    selectedCategory === 'Semua'
      ? galleryData
      : galleryData.filter((item) => item.category === selectedCategory);

  return (
    <section id="galeri" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-emerald-200">
            <Image className="w-3.5 h-3.5 text-emerald-700" />
            <span>Dokumentasi Kegiatan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Galeri Kegiatan KDKMP Suka Mulya
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Kumpulan Momen Musyawarah RAT, Panen Raya, Pelatihan UMKM, & Layanan Anggota
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-1"
            >
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3 left-3">
                  <span className="bg-red-600/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg">
                    {item.category}
                  </span>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur-md text-white p-2 rounded-xl">
                  <Maximize2 className="w-4 h-4 text-amber-300" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-bold text-sm text-white leading-snug line-clamp-1 mb-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-1 text-[11px] text-slate-300 font-medium">
                    <Calendar className="w-3 h-3 text-emerald-400" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
            <div className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 text-white">
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-10 bg-slate-950/80 text-white p-2 rounded-full hover:bg-slate-800"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-slate-900">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                    {lightboxItem.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-emerald-400" />
                    <span>{lightboxItem.date}</span>
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{lightboxItem.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {lightboxItem.caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
