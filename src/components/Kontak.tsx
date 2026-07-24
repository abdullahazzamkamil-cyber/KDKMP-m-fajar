import React from 'react';
import { contactData } from '../data/dummyData';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, MessageCircle } from 'lucide-react';

export const Kontak: React.FC = () => {
  return (
    <section id="kontak" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-emerald-200">
            <Phone className="w-3.5 h-3.5 text-emerald-700" />
            <span>Pusat Pelayanan Anggota</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hubungi KDKMP Suka Mulya
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Kantor Layanan Utama, WhatsApp Layanan Cepat, Email, & Peta Lokasi
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-red-500 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">Alamat Kantor Koperasi</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{contactData.address}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-emerald-500 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-base mb-1">WhatsApp & Call Center</h3>
                  <p className="text-xs text-slate-600 mb-2">0812-7564-9001 (Senin - Sabtu)</p>
                  <a
                    href={`https://wa.me/${contactData.phoneWhatsapp}?text=${encodeURIComponent(
                      'Halo Admin KDKMP Suka Mulya, saya ingin bertanya mengenai layanan koperasi.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                  >
                    <span>Kirim Pesan WhatsApp</span>
                    <Send className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-blue-500 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">Email Resmi</h3>
                  <p className="text-xs text-slate-600 font-mono">{contactData.email}</p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-amber-500 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1">Jam Operasional Kantor</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{contactData.operatingHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Frame Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-lg flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-red-600" />
                <span>Peta Lokasi Kantor KDKMP Suka Mulya</span>
              </h3>
              <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                Bangkinang, Kampar
              </span>
            </div>

            <div className="w-full h-96 rounded-xl overflow-hidden border border-slate-200 shadow-inner">
              <iframe
                title="Google Maps Lokasi KDKMP Suka Mulya Bangkinang"
                src={contactData.googleMapEmbed}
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
      </div>
    </section>
  );
};
