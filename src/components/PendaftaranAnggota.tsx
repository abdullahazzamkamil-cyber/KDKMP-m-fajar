import React, { useState } from 'react';
import { MemberRegistrationForm } from '../types';
import { UserPlus, Upload, CheckCircle2, AlertCircle, FileText, Printer, Download, ShieldCheck, X } from 'lucide-react';

interface PendaftaranAnggotaProps {
  onSuccessSubmitted?: (formData: MemberRegistrationForm, regId: string) => void;
}

export const PendaftaranAnggota: React.FC<PendaftaranAnggotaProps> = () => {
  const [formData, setFormData] = useState<MemberRegistrationForm>({
    fullName: '',
    nik: '',
    kkNumber: '',
    pob: '',
    dob: '',
    gender: 'Laki-laki',
    address: '',
    rtRw: '001/001',
    hamlet: 'Dusun I',
    phone: '',
    email: '',
    job: 'Petani Kelapa Sawit',
    ktpFileName: '',
    kkFileName: '',
    photoFileName: '',
    agreedToTerms: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRegId, setSubmittedRegId] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData((prev) => ({ ...prev, [fieldName]: file.name }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Nama Lengkap wajib diisi.';
    
    if (!formData.nik.trim()) {
      newErrors.nik = 'NIK wajib diisi.';
    } else if (!/^\d{16}$/.test(formData.nik.trim())) {
      newErrors.nik = 'NIK harus berupa 16 digit angka.';
    }

    if (!formData.kkNumber.trim()) {
      newErrors.kkNumber = 'Nomor KK wajib diisi.';
    } else if (!/^\d{16}$/.test(formData.kkNumber.trim())) {
      newErrors.kkNumber = 'Nomor KK harus berupa 16 digit angka.';
    }

    if (!formData.pob.trim()) newErrors.pob = 'Tempat Lahir wajib diisi.';
    if (!formData.dob.trim()) newErrors.dob = 'Tanggal Lahir wajib diisi.';
    if (!formData.address.trim()) newErrors.address = 'Alamat lengkap wajib diisi.';
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Nomor HP/WhatsApp wajib diisi.';
    } else if (!/^[0-9+]{10,14}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Nomor HP tidak valid (10-14 digit angka).';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid.';
    }

    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms = 'Anda harus menyetujui syarat dan ketentuan Koperasi.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const randomId = `REG-KDKMP-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRegId(randomId);
      setShowSuccessModal(true);
    }
  };

  return (
    <section id="pendaftaran" className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-red-200">
            <UserPlus className="w-3.5 h-3.5 text-red-700" />
            <span>Keanggotaan Terbuka Warga</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Formulir Pendaftaran Anggota Baru
          </h2>
          <p className="mt-3 text-slate-600 text-sm">
            KDKMP Suka Mulya, Kecamatan Bangkinang, Kabupaten Kampar, Riau
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 to-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Main Form Container */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Info Group */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center space-x-2">
                <FileText className="w-4 h-4 text-red-600" />
                <span>1. Data Identitas Diri</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nama Lengkap (sesuai KTP) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Contoh: Budi Santoso"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
                </div>

                {/* NIK */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    NIK (16 Digit) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nik"
                    maxLength={16}
                    value={formData.nik}
                    onChange={handleInputChange}
                    placeholder="140301xxxxxxxxxx"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.nik ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.nik && <p className="text-[11px] text-red-600 mt-1">{errors.nik}</p>}
                </div>

                {/* KK Number */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nomor KK (16 Digit) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="kkNumber"
                    maxLength={16}
                    value={formData.kkNumber}
                    onChange={handleInputChange}
                    placeholder="140301xxxxxxxxxx"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.kkNumber ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.kkNumber && <p className="text-[11px] text-red-600 mt-1">{errors.kkNumber}</p>}
                </div>

                {/* Place & Date of Birth */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Tempat Lahir <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="pob"
                    value={formData.pob}
                    onChange={handleInputChange}
                    placeholder="Bangkinang"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.pob ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.pob && <p className="text-[11px] text-red-600 mt-1">{errors.pob}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Tanggal Lahir <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.dob ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.dob && <p className="text-[11px] text-red-600 mt-1">{errors.dob}</p>}
                </div>

                {/* Gender */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>

                {/* Job */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Pekerjaan Utama
                  </label>
                  <select
                    name="job"
                    value={formData.job}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Petani Kelapa Sawit">Petani Kelapa Sawit</option>
                    <option value="Petani Padi / Hortikultura">Petani Padi / Hortikultura</option>
                    <option value="Pembudidaya Ikan Patin">Pembudidaya Ikan Patin</option>
                    <option value="Pelaku UMKM Desa">Pelaku UMKM Desa</option>
                    <option value="Pedagang">Pedagang</option>
                    <option value="Pegawai Swasta / PNS">Pegawai Swasta / PNS</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Address & Contact Group */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>2. Alamat & Kontak WhatsApp</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Alamat Lengkap (Jalan / Gang / No. Rumah) <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Jl. Utama Desa Suka Mulya No. 42"
                    className={`w-full px-3.5 py-2 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.address ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.address && <p className="text-[11px] text-red-600 mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Dusun</label>
                  <select
                    name="hamlet"
                    value={formData.hamlet}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Dusun I">Dusun I (Muria)</option>
                    <option value="Dusun II">Dusun II (Sawit Indah)</option>
                    <option value="Dusun III">Dusun III (Patin Asri)</option>
                    <option value="Dusun IV">Dusun IV (Suka Maju)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">RT / RW</label>
                  <input
                    type="text"
                    name="rtRw"
                    value={formData.rtRw}
                    onChange={handleInputChange}
                    placeholder="002 / 001"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nomor WhatsApp Active <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="081234567890"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Email (opsional)</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="nama@email.com"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-red-500'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Document Upload Preview Group */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center space-x-2">
                <Upload className="w-4 h-4 text-amber-600" />
                <span>3. Upload Berkas Lampiran</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Upload KTP */}
                <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50 hover:bg-slate-100 transition-colors">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-xs font-bold text-slate-700 block">Upload KTP</span>
                  <span className="text-[10px] text-slate-400 block mb-2">JPG, PNG, PDF (Max 2MB)</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    id="ktpUpload"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, 'ktpFileName')}
                  />
                  <label
                    htmlFor="ktpUpload"
                    className="inline-block bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    Pilih File
                  </label>
                  {formData.ktpFileName && (
                    <p className="text-[10px] text-emerald-700 font-bold truncate mt-2">
                      ✓ {formData.ktpFileName}
                    </p>
                  )}
                </div>

                {/* Upload KK */}
                <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50 hover:bg-slate-100 transition-colors">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-xs font-bold text-slate-700 block">Upload KK</span>
                  <span className="text-[10px] text-slate-400 block mb-2">JPG, PNG, PDF (Max 2MB)</span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    id="kkUpload"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, 'kkFileName')}
                  />
                  <label
                    htmlFor="kkUpload"
                    className="inline-block bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    Pilih File
                  </label>
                  {formData.kkFileName && (
                    <p className="text-[10px] text-emerald-700 font-bold truncate mt-2">
                      ✓ {formData.kkFileName}
                    </p>
                  )}
                </div>

                {/* Upload Pas Foto */}
                <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50 hover:bg-slate-100 transition-colors">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <span className="text-xs font-bold text-slate-700 block">Upload Pas Foto 3x4</span>
                  <span className="text-[10px] text-slate-400 block mb-2">JPG, PNG (Max 2MB)</span>
                  <input
                    type="file"
                    accept="image/*"
                    id="photoUpload"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, 'photoFileName')}
                  />
                  <label
                    htmlFor="photoUpload"
                    className="inline-block bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-[11px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    Pilih File
                  </label>
                  {formData.photoFileName && (
                    <p className="text-[10px] text-emerald-700 font-bold truncate mt-2">
                      ✓ {formData.photoFileName}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Checkbox Agreement */}
            <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-200">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleInputChange}
                  className="mt-0.5 w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500"
                />
                <span className="text-xs text-slate-700 leading-relaxed font-medium">
                  Saya menyatakan bahwa seluruh data yang saya isikan adalah benar dan bersedia mematuhi Anggaran Dasar / Anggaran Rumah Tangga (AD/ART) serta kewajiban simpanan KDKMP Suka Mulya.
                </span>
              </label>
              {errors.agreedToTerms && (
                <p className="text-[11px] text-red-600 font-bold mt-1.5">{errors.agreedToTerms}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 px-6 rounded-2xl text-sm shadow-xl shadow-red-600/20 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
            >
              <UserPlus className="w-5 h-5" />
              <span>Kirim Formulir Pendaftaran Anggota</span>
            </button>
          </form>
        </div>

        {/* Success Modal & Printable Registration Receipt */}
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
              <button
                onClick={() => setShowSuccessModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Pendaftaran Berhasil Dikirim!</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Terima kasih, data keanggotaan Anda telah berhasil dicatat dalam sistem KDKMP Suka Mulya.
                </p>
              </div>

              {/* Bukti Pendaftaran Card */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs text-slate-700 space-y-2 mb-6">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="font-bold text-slate-500">Nomor Registrasi:</span>
                  <span className="font-mono font-extrabold text-red-700 text-sm">{submittedRegId}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Pendaftar:</span>
                  <span className="font-bold text-slate-900">{formData.fullName}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">NIK:</span>
                  <span className="font-mono text-slate-900">{formData.nik}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">WhatsApp:</span>
                  <span className="font-bold text-emerald-700">{formData.phone}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Dusun:</span>
                  <span className="font-medium text-slate-900">{formData.hamlet}</span>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-slate-500 font-bold">Status Berkas:</span>
                  <span className="bg-amber-100 text-amber-800 font-bold text-[10px] px-2 py-0.5 rounded-md">
                    Menunggu Verifikasi Pengurus
                  </span>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak Bukti Daftar</span>
                </button>

                <a
                  href={`https://wa.me/6281275649001?text=${encodeURIComponent(
                    `Halo KDKMP Suka Mulya, saya telah mengisi pendaftaran anggota online dengan No Registrasi: ${submittedRegId}, Nama: ${formData.fullName}. Mohon verifikasi data saya.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2"
                >
                  <span>Konfirmasi WA</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
