import React, { useState } from 'react';
import { articlesData } from '../data/dummyData';
import { ArticleItem } from '../types';
import { Newspaper, Calendar, User, Clock, ArrowRight, X } from 'lucide-react';

export const Artikel: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  return (
    <section id="artikel" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-200">
            <Newspaper className="w-3.5 h-3.5 text-red-700" />
            <span>Kabar Desa & Koperasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Berita & Artikel Terkini
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Informasi Kegiatan, Prestasi KDKMP Suka Mulya, & Tips Edukasi Pertanian
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articlesData.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-md shadow-sm">
                    {article.category}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 text-white text-[11px] font-medium flex items-center space-x-2">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-amber-300" />
                    <span>{article.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1 text-emerald-300">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-red-600 transition-colors mb-2 line-clamp-2">
                    {article.title}
                  </h3>

                  <div className="flex items-center space-x-1 text-xs text-slate-500 mb-3 font-medium">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>Oleh: {article.author}</span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-6">
                    {article.summary}
                  </p>
                </div>

                {/* Read Button */}
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="w-full bg-slate-900 hover:bg-red-600 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reader Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-slate-100 text-slate-500 hover:text-slate-800 p-2 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4">
                <span className="bg-red-100 text-red-800 font-extrabold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider mb-2 inline-block">
                  {selectedArticle.category}
                </span>
                <h2 className="text-2xl font-black text-slate-900 leading-snug">
                  {selectedArticle.title}
                </h2>
                <div className="flex items-center space-x-3 text-xs text-slate-500 mt-2 pb-4 border-b border-slate-100">
                  <span>Penulis: {selectedArticle.author}</span>
                  <span>•</span>
                  <span>{selectedArticle.date}</span>
                </div>
              </div>

              <img
                src={selectedArticle.thumbnail}
                alt={selectedArticle.title}
                className="w-full h-64 object-cover rounded-2xl mb-6 shadow-md"
                referrerPolicy="no-referrer"
              />

              <div
                className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
