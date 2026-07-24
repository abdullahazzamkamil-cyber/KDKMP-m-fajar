import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { contactData } from '../data/dummyData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={`https://wa.me/${contactData.phoneWhatsapp}?text=${encodeURIComponent(
        'Halo Admin KDKMP Suka Mulya, saya ingin bertanya mengenai keanggotaan/produk/pinjaman koperasi.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center space-x-2 transition-all transform hover:scale-110 active:scale-95 group border-2 border-white"
      aria-label="Hubungi Koperasi via WhatsApp"
    >
      <MessageCircle className="w-6 h-6 animate-bounce" />
      <span className="hidden md:inline-block text-xs font-bold pr-1">Chat WhatsApp</span>
    </a>
  );
};
