
import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Syarat dan Ketentuan (TOS)</h1>
        <p className="text-slate-500 text-sm mb-8">Terakhir diperbarui: 24 Mei 2024</p>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-10 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">1. Penerimaan Ketentuan</h2>
            <p className="text-slate-600 leading-relaxed">
              Dengan mengakses atau menggunakan platform JobHunter ID, Anda setuju untuk terikat oleh Syarat dan Ketentuan ini dan semua hukum dan peraturan yang berlaku. Jika Anda tidak setuju dengan ketentuan ini, Anda dilarang menggunakan atau mengakses situs ini.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">2. Tanggung Jawab Pengguna</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Sebagai pengguna, Anda setuju untuk:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>Memberikan informasi yang akurat, lengkap, dan terbaru.</li>
              <li>Menjaga kerahasiaan akun dan kata sandi Anda.</li>
              <li>Tidak menggunakan platform untuk tujuan ilegal atau melanggar hukum.</li>
              <li>Tidak mengunggah konten yang mengandung virus atau kode berbahaya lainnya.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">3. Hak Kekayaan Intelektual</h2>
            <p className="text-slate-600 leading-relaxed">
              Semua materi yang ada di JobHunter ID, termasuk logo, teks, grafis, dan kode, adalah milik JobHunter ID atau pemberi lisensinya dan dilindungi oleh undang-undang hak cipta dan kekayaan intelektual lainnya. Anda dilarang menduplikasi atau menggunakan materi tersebut tanpa izin tertulis.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">4. Batasan Tanggung Jawab</h2>
            <p className="text-slate-600 leading-relaxed">
              JobHunter ID menyediakan platform "sebagaimana adanya". Kami tidak menjamin bahwa platform akan selalu tersedia, bebas dari kesalahan, atau bahwa penggunaan platform akan menjamin Anda mendapatkan pekerjaan. Kami tidak bertanggung jawab atas kerugian langsung atau tidak langsung yang timbul dari penggunaan platform ini.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-4">5. Perubahan Ketentuan</h2>
            <p className="text-slate-600 leading-relaxed">
              Kami berhak untuk mengubah atau mengganti Syarat dan Ketentuan ini kapan saja tanpa pemberitahuan sebelumnya. Penggunaan berkelanjutan Anda atas platform setelah perubahan tersebut merupakan penerimaan Anda terhadap ketentuan baru.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-100 italic text-slate-500 text-sm">
            Catatan: Pelanggaran terhadap syarat dan ketentuan ini dapat mengakibatkan penangguhan atau penghapusan akun Anda secara permanen.
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
