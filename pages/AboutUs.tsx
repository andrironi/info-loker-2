
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Tentang JobHunter ID</h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Menghubungkan talenta terbaik dengan peluang karir yang tepat di seluruh Indonesia.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 space-y-12">
          
          {/* Mission & Vision */}
          <section className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center text-2xl">
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Misi Kami</h2>
              <p className="text-slate-600 leading-relaxed">
                Menyediakan platform yang transparan, mudah diakses, dan efisien bagi pencari kerja dan perusahaan untuk bertemu dan tumbuh bersama. Kami percaya setiap orang berhak mendapatkan pekerjaan yang sesuai dengan minat dan keahlian mereka.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl">
                <i className="fa-solid fa-eye"></i>
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Visi Kami</h2>
              <p className="text-slate-600 leading-relaxed">
                Menjadi portal lowongan kerja nomor satu di Indonesia yang mengedepankan inovasi teknologi, keamanan data, dan kepuasan pengguna dalam ekosistem profesional.
              </p>
            </div>
          </section>

          {/* Story */}
          <section className="border-t border-slate-100 pt-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Cerita Kami</h2>
            <div className="prose prose-slate max-w-none text-slate-600">
              <p>
                JobHunter ID dimulai dari sebuah ide sederhana: memudahkan proses mencari kerja di era digital yang semakin kompleks. Berawal dari komunitas kecil pencari kerja, kami menyadari bahwa banyak talenta hebat yang kesulitan menemukan informasi lowongan kerja yang valid dan berkualitas.
              </p>
              <p>
                Sejak didirikan, kami telah membantu ribuan profesional menemukan rumah baru bagi karir mereka. Kami terus berinovasi dengan fitur-fitur baru seperti AI Karir dan sistem filtrasi yang cerdas untuk memastikan pengalaman pengguna tetap yang terbaik.
              </p>
            </div>
          </section>

          {/* Core Values */}
          <section className="border-t border-slate-100 pt-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Nilai-Nilai Kami</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-2">
                <div className="mx-auto w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-shield-halved"></i>
                </div>
                <h3 className="font-bold text-sm text-slate-800 uppercase">Integritas</h3>
              </div>
              <div className="space-y-2">
                <div className="mx-auto w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-bolt"></i>
                </div>
                <h3 className="font-bold text-sm text-slate-800 uppercase">Inovasi</h3>
              </div>
              <div className="space-y-2">
                <div className="mx-auto w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-users"></i>
                </div>
                <h3 className="font-bold text-sm text-slate-800 uppercase">Kolaborasi</h3>
              </div>
              <div className="space-y-2">
                <div className="mx-auto w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-heart"></i>
                </div>
                <h3 className="font-bold text-sm text-slate-800 uppercase">Empati</h3>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
