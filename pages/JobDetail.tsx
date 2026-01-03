
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchJobById, fetchRelatedJobs } from '../services/jobService';
import { Job } from '../types';
import Modal from '../components/Modal';
import { useToast } from '../context/ToastContext';
import SEO from '../components/SEO.tsx';

const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedJobs, setRelatedJobs] = useState<Job[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      setLoading(true);
      window.scrollTo(0, 0);
      try {
        const jobData = await fetchJobById(id);
        setJob(jobData);
        if (jobData) {
            const related = await fetchRelatedJobs(jobData.id, jobData.job_type || 'Full-time');
            setRelatedJobs(related);
        }
      } catch (error) {
        console.error("Error loading job details:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  // SSG Optimization: JSON-LD Structured Data for Google Job Search
  useEffect(() => {
    if (!job) return;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data-job';
    
    const structuredData = {
      "@context": "https://schema.org/",
      "@type": "JobPosting",
      "title": job.job_title,
      "description": job.job_description,
      "datePosted": job.created_at,
      "validThrough": job.application_deadline ? new Date(job.application_deadline).toISOString() : undefined,
      "employmentType": job.job_type === "Full-time" ? "FULL_TIME" : job.job_type === "Part-time" ? "PART_TIME" : "OTHER",
      "hiringOrganization": {
        "@type": "Organization",
        "name": job.company_name,
        "logo": "https://i.postimg.cc/Wzm2GF0m/Desain-tanpa-judul-3.png"
      },
      "jobLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": job.full_address || job.company_address,
          "addressLocality": job.company_address,
          "addressRegion": "Indonesia",
          "addressCountry": "ID"
        }
      },
      "baseSalary": {
        "@type": "MonetaryAmount",
        "currency": "IDR",
        "value": {
          "@type": "QuantitativeValue",
          "unitText": "MONTH"
        }
      }
    };
    
    script.innerHTML = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const oldScript = document.getElementById('structured-data-job');
      if (oldScript) document.head.removeChild(oldScript);
    };
  }, [job]);

  const handleShare = async () => {
    if (!job) return;
    const shareUrl = window.location.href;
    const shareTitle = `Loker ${job.job_title} - ${job.company_name}`;
    const shareText = `Halo, cek lowongan kerja menarik ini: ${job.job_title} di ${job.company_name}. Info lengkap di: ${shareUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') setShareMenuOpen(true);
      }
    } else {
      setShareMenuOpen(true);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link disalin ke clipboard!');
    } catch (err) {
      showToast('Gagal menyalin link.');
    }
    setShareMenuOpen(false);
  };

  const shareWA = () => {
    const text = `Cek lowongan kerja ini: ${job?.job_title} di ${job?.company_name}. Link: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    setShareMenuOpen(false);
  };

  const shareFB = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
    setShareMenuOpen(false);
  };

  const shareTelegram = () => {
    const text = `Lowongan Kerja: ${job?.job_title} - ${job?.company_name}`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(text)}`, '_blank');
    setShareMenuOpen(false);
  };

  const handleApply = () => {
    if (!job || !job.company_phone) {
        showToast('Nomor WhatsApp tidak tersedia.');
        return;
    }
    let phone = job.company_phone.replace(/[^0-9]/g, '');
    if (phone.startsWith('0')) phone = '62' + phone.slice(1);
    const message = `Halo ${job.company_name}, saya tertarik dengan lowongan "${job.job_title}". Apakah masih tersedia? Saya ingin melamar.`;
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setModalOpen(false);
  };

  const handleApplyEmail = () => {
    if (!job || !job.company_email) {
        showToast('Email perusahaan tidak tersedia.');
        return;
    }
    const subject = `Lamaran Pekerjaan: ${job.job_title} - ${job.company_name}`;
    const body = `Yth. HRD ${job.company_name},\n\nSaya tertarik untuk melamar posisi "${job.job_title}" yang dimuat di Info Loker. Berikut saya lampirkan CV saya.`;
    window.location.href = `mailto:${job.company_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setModalOpen(false);
  };

  const formatHumanDate = (dateString: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    const diffInDays = Math.floor(diffInSeconds / (3600 * 24));

    if (diffInSeconds < 3600) return 'Baru saja';
    if (diffInDays < 1) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
    if (diffInDays < 7) return `${diffInDays} hari yang lalu`;
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  if (loading) {
    return (
        <div className="text-center py-20">
            <i className="fa-solid fa-circle-notch fa-spin text-brand-600 text-3xl"></i>
            <p className="mt-3 text-slate-400">Memuat detail lowongan...</p>
        </div>
    );
  }

  if (!job) {
    return (
        <div className="text-center py-20">
            <h3 className="text-lg font-bold text-slate-800">Lowongan Tidak Ditemukan</h3>
            <Link to="/" className="text-brand-600 font-bold hover:underline">Kembali ke Beranda</Link>
        </div>
    );
  }

  const qualifications = (job.qualifications || "").split('\n').filter(r => r.trim() !== '');
  const benefits = (job.job_benefit || "").split('\n').filter(b => b.trim() !== '');

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 w-full pb-24 relative">
        <SEO 
          title={`Lowongan Kerja ${job.job_title} di ${job.company_name}`}
          description={`Lamar sekarang: Lowongan kerja ${job.job_title} di ${job.company_name}. Gaji: ${job.salary}. Cek kualifikasi di Info Loker.`}
          ogType="article"
        />

        {shareMenuOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShareMenuOpen(false)}></div>
            <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Bagikan Lowongan</h3>
                <button onClick={() => setShareMenuOpen(false)} className="text-slate-400"><i className="fa-solid fa-xmark"></i></button>
              </div>
              <div className="p-6 grid grid-cols-4 gap-4">
                <button onClick={shareWA} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl shadow-sm"><i className="fa-brands fa-whatsapp"></i></div>
                  <span className="text-[10px] font-semibold text-slate-600">WhatsApp</span>
                </button>
                <button onClick={shareFB} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl shadow-sm"><i className="fa-brands fa-facebook-f"></i></div>
                  <span className="text-[10px] font-semibold text-slate-600">Facebook</span>
                </button>
                <button onClick={shareTelegram} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center text-xl shadow-sm"><i className="fa-brands fa-telegram"></i></div>
                  <span className="text-[10px] font-semibold text-slate-600">Telegram</span>
                </button>
                <button onClick={copyLink} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center text-xl shadow-sm"><i className="fa-solid fa-link"></i></div>
                  <span className="text-[10px] font-semibold text-slate-600">Salin Link</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 items-start animate-fade-in">
            <main className="w-full lg:flex-1 min-w-0 space-y-6">
                <nav className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm mb-6">
                    <Link to="/" className="text-slate-500 hover:text-brand-700 transition p-2 rounded-full inline-flex items-center">
                        <i className="fa-solid fa-arrow-left text-md mr-2"></i><span>Kembali ke Daftar</span>
                    </Link>
                </nav>

                <article className="space-y-6">
                  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                      <header className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-3xl text-brand-700 shrink-0 shadow-inner">
                              <i className="fa-solid fa-building"></i>
                          </div>
                          <div>
                              <h1 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">{job.job_title}</h1>
                              <p className="text-brand-700 font-medium mt-1">{job.company_name}</p>
                          </div>
                      </header>
                      <div className="mt-6 flex flex-wrap gap-2">
                          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold border border-blue-100 uppercase">{job.job_type}</span>
                          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-md text-xs font-semibold border border-slate-200"><i className="fa-solid fa-location-dot mr-1"></i> {job.company_address}</span>
                          <span className="bg-green-50 text-green-700 px-3 py-1 rounded-md text-xs font-semibold border border-green-100">{job.salary}</span>
                      </div>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3 text-xs text-slate-400">
                          <span>Dipublikasikan:</span>
                          <time className="font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded">{formatHumanDate(job.created_at)}</time>
                      </div>
                      <section>
                          <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider border-b border-slate-100 pb-2">Deskripsi Pekerjaan</h2>
                          <div className="text-slate-600 leading-relaxed whitespace-pre-line text-sm">{job.job_description}</div>
                      </section>
                  </div>
                </article>

                <div className="flex gap-2 pt-2">
                    <button onClick={handleShare} className="w-1/3 sm:w-1/4 bg-white border border-slate-300 text-slate-700 font-bold py-2 rounded-xl hover:bg-slate-50 transition flex items-center justify-center gap-1 text-sm">
                        <i className="fa-solid fa-share-nodes"></i> <span className="hidden sm:inline">Bagikan</span>
                    </button>
                    <button onClick={() => setModalOpen(true)} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl transition shadow-lg shadow-green-600/20 active:scale-95">Lamar Sekarang</button>
                </div>
            </main>

            <aside className="w-full lg:w-80 shrink-0 space-y-4">
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><i className="fa-solid fa-layer-group text-brand-600"></i> Lowongan Terkait</h3>
                    <div className="space-y-3">
                        {relatedJobs.length > 0 ? relatedJobs.map(rJob => (
                             <div key={rJob.id} onClick={() => navigate(`/job/${rJob.id}`)} className="bg-white p-3 rounded-lg border border-slate-100 hover:border-brand-300 transition cursor-pointer group">
                                <h4 className="font-bold text-slate-800 text-sm group-hover:text-brand-600 line-clamp-1">{rJob.job_title}</h4>
                                <p className="text-xs text-slate-500 mb-2">{rJob.company_name}</p>
                             </div>
                        )) : <p className="text-xs text-slate-400 text-center py-4">Belum ada lowongan sejenis.</p>}
                    </div>
                </div>
            </aside>
        </div>

        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} job={job} onApply={handleApply} onApplyEmail={handleApplyEmail} />
    </div>
  );
};

export default JobDetail;
