import React, { useState } from 'react';
import { productsData } from '../data/dummyData';
import { KoperasiProduct } from '../types';
import { ShoppingBag, Search, Tag, Phone, ShoppingCart, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ProdukKoperasiProps {
  onSelectProduct: (product: KoperasiProduct) => void;
}

export const ProdukKoperasi: React.FC<ProdukKoperasiProps> = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'Semua',
    'Pupuk',
    'Bibit',
    'Sarana Pertanian',
    'Sembako',
    'Hasil Pertanian',
    'Produk UMKM',
  ];

  const filteredProducts = productsData.filter((item) => {
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="produk" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-200">
            <ShoppingBag className="w-3.5 h-3.5 text-red-700" />
            <span>Waserda & Toko Tani KDKMP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Produk Koperasi & Sarana Tani
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Pupuk NPK, Bibit Sawit Unggul, Beras Organik, Pakan Ikan, Sembako, & Hasil Olahan
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Category Filter */}
        <div className="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs mb-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari pupuk, bibit, sembako..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
            >
              {/* Product Thumbnail */}
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-md shadow-sm">
                    {product.category}
                  </span>
                </div>

                {product.featured && (
                  <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded shadow-sm uppercase">
                    Unggulan
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <span className="bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded text-[11px] font-medium border border-white/20">
                    Stok: {product.stock} {product.unit}
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm leading-snug group-hover:text-red-600 transition-colors mb-2 line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                    {product.description}
                  </p>

                  <div className="text-base font-black text-emerald-700 mb-4">
                    {formatRupiah(product.price)}
                    <span className="text-[10px] text-slate-400 font-normal ml-1">
                      / {product.unit}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center space-x-2">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center space-x-1 transition-colors"
                  >
                    <span>Detail</span>
                  </button>

                  <a
                    href={`https://wa.me/6281275649001?text=${encodeURIComponent(
                      `Halo KDKMP Suka Mulya, saya ingin memesan/membeli produk: ${product.name} (${formatRupiah(
                        product.price
                      )} / ${product.unit}). Mohon info stok dan pengiriman.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center space-x-1 transition-colors shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Pesan WA</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <ShoppingBag className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="text-slate-700 font-bold text-sm">Produk tidak ditemukan.</p>
          </div>
        )}
      </div>
    </section>
  );
};
