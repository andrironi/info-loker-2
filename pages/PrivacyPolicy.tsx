
import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Kebijakan Privasi</h1>
        <p className="text-slate-500 text-sm mb-8">Terakhir diperbarui: 24 Mei 2024</p>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-10 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">1. Informasi yang Kami Kumpulkan</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Kami mengumpulkan informasi untuk memberikan layanan yang lebih baik kepada semua pengguna kami. Informasi yang kami kumpulkan meliputi:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>Informasi profil dasar (nama, alamat email, nomor telepon) saat Anda mendaftar atau melamar pekerjaan.</li>
              <li>Dokumen CV dan portofolio yang Anda unggah ke platform kami.</li>
              <li>Data interaksi, termasuk pencarian pekerjaan dan aplikasi yang Anda kirimkan.</li>
              <li>Informasi teknis seperti alamat IP, jenis perangkat, dan data browser.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">2. Cara Kami Menggunakan Informasi</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Kami menggunakan informasi yang kami kumpulkan untuk tujuan berikut:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>Memproses lamaran kerja Anda ke perusahaan terkait.</li>
              <li>Memberikan rekomendasi pekerjaan yang relevan melalui fitur AI Karir kami.</li>
              <li>Berkomunikasi dengan Anda mengenai pembaruan layanan atau pemberitahuan penting.</li>
              <li>Meningkatkan fungsionalitas dan keamanan platform kami.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">3. Keamanan Data</h2>
            <p className="text-slate-600 leading-relaxed">
              Kami bekerja keras untuk melindungi JobHunter ID dan pengguna kami dari akses tidak sah ke atau pengubahan, pengungkapan, atau penghancuran informasi yang tidak sah yang kami pegang. Kami menggunakan enkripsi standar industri untuk melindungi transmisi data Anda.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">4. Cookies</h2>
            <p className="text-slate-600 leading-relaxed">
              Kami menggunakan cookies untuk mengenali preferensi Anda dan melacak kunjungan Anda ke platform kami demi memberikan pengalaman yang lebih personal. Anda dapat mengatur browser Anda untuk menolak cookies, namun beberapa fitur layanan kami mungkin tidak berfungsi dengan baik tanpa cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">5. Kontak Kami</h2>
            <p className="text-slate-600 leading-relaxed">
              Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi kami di <span className="text-brand-600 font-medium">privacy@jobhunter.id</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
