import React from 'react';
import { UMKMItem, KoperasiProduct } from '../types';
import { X, Phone, MapPin, User, Star, Tag, Building, ShoppingCart, CheckCircle2 } from 'lucide-react';

interface DetailModalProps {
  type: 'umkm' | 'product';
  data: UMKMItem | KoperasiProduct | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ type, data, onClose }) => {
  if (!data) return null;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  if (type === 'umkm') {
    const umkm = data as UMKMItem;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-100 text-slate-500 hover:text-slate-800 p-2 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative h-56 rounded-2xl overflow-hidden mb-6 bg-slate-100">
            <img
              src={umkm.image}
              alt={umkm.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider mb-1 inline-block">
                {umkm.category}
              </span>
              <h2 className="text-2xl font-black text-white leading-tight">{umkm.name}</h2>
            </div>
          </div>

          <div className="space-y-4 text-xs text-slate-700 mb-6">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="flex items-center space-x-1.5 font-bold text-slate-800">
                <User className="w-4 h-4 text-red-600" />
                <span>Pemilik Usaha:</span>
              </span>
              <span className="font-semibold text-slate-900">{umkm.owner}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="flex items-center space-x-1.5 font-bold text-slate-800">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Alamat UMKM:</span>
              </span>
              <span className="font-medium text-slate-900">{umkm.address}</span>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-2">Deskripsi Usaha:</h4>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                {umkm.description}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-2">Katalog Produk yang Dihasilkan:</h4>
              <div className="flex flex-wrap gap-2">
                {umkm.products.map((prod, i) => (
                  <span
                    key={i}
                    className="bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{prod}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${umkm.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
              `Halo ${umkm.name}, saya melihat profil UMKM Anda di Website KDKMP Suka Mulya dan tertarik memesan produk.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-md"
          >
            <Phone className="w-4 h-4" />
            <span>Hubungi Pemilik UMKM via WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  if (type === 'product') {
    const prod = data as KoperasiProduct;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-100 text-slate-500 hover:text-slate-800 p-2 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative h-56 rounded-2xl overflow-hidden mb-6 bg-slate-100">
            <img
              src={prod.image}
              alt={prod.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                {prod.category}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="text-xl font-black text-white leading-tight">{prod.name}</h2>
            </div>
          </div>

          <div className="space-y-4 text-xs text-slate-700 mb-6">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex justify-between items-center">
              <div>
                <span className="text-slate-500 block text-[11px] font-medium">Harga Resmi Koperasi:</span>
                <span className="text-2xl font-black text-emerald-800">{formatRupiah(prod.price)}</span>
              </div>
              <span className="bg-emerald-700 text-white text-xs font-bold px-3 py-1 rounded-lg">
                Stok: {prod.stock} {prod.unit}
              </span>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-2">Deskripsi Produk:</h4>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                {prod.description}
              </p>
            </div>

            {prod.supplier && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-600">
                <span className="font-bold text-slate-800">Pemasok / Distributor:</span> {prod.supplier}
              </div>
            )}
          </div>

          <a
            href={`https://wa.me/6281275649001?text=${encodeURIComponent(
              `Halo KDKMP Suka Mulya, saya bermaksud memesan produk ${prod.name} sejumlah... Mohon informasi tata cara pembayaran dan pengirimannya.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-md"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Pesan Sekarang via WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return null;
};
