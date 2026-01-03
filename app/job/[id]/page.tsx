
import React from 'react';
import { Metadata } from 'next';
import { fetchJobById, fetchRelatedJobs } from '../../../services/jobService';
import JobDetailClient from './JobDetailClient'; // Komponen interaktif (Lamar, Share)
import Link from 'next/link';

interface Props {
  params: { id: string };
}

// SSR SEO: Metadata dinamis berdasarkan data pekerjaan
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await fetchJobById(params.id);
  if (!job) return { title: 'Lowongan Tidak Ditemukan' };
  
  return {
    title: `Loker ${job.job_title} - ${job.company_name}`,
    description: `Lamar posisi ${job.job_title} di ${job.company_name}. ${job.job_description.substring(0, 150)}...`,
  };
}

export default async function JobPage({ params }: Props) {
  const job = await fetchJobById(params.id);
  
  if (!job) {
    return (
      <div className="text-center py-20">
        <h3 className="text-lg font-bold text-slate-800">Lowongan Tidak Ditemukan</h3>
        <Link href="/" className="text-brand-600 font-bold hover:underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  const relatedJobs = await fetchRelatedJobs(job.id, job.job_type || 'Full-time');

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 w-full pb-24 relative">
      <nav className="bg-white rounded-lg border border-slate-200 p-3 shadow-sm mb-6">
          <Link href="/" className="text-slate-500 hover:text-brand-700 transition inline-flex items-center text-sm">
              <i className="fa-solid fa-arrow-left mr-2"></i> Kembali ke Daftar
          </Link>
      </nav>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="w-full lg:flex-1 space-y-6">
          <header className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-3xl text-brand-700 shrink-0">
                <i className="fa-solid fa-building"></i>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900">{job.job_title}</h1>
                <p className="text-brand-700 font-medium">{job.company_name}</p>
              </div>
            </div>
          </header>

          <article className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider border-b pb-2">Deskripsi</h2>
            <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {job.job_description}
            </div>
          </article>
          
          {/* Komponen Client untuk tombol Lamar dan Share */}
          <JobDetailClient job={job} />
        </div>

        <aside className="w-full lg:w-80 shrink-0">
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-800 mb-4 text-sm">Lowongan Terkait</h3>
            <div className="space-y-3">
              {relatedJobs.map(rJob => (
                <Link key={rJob.id} href={`/job/${rJob.id}`} className="block bg-white p-3 rounded-lg border border-slate-100 hover:border-brand-300 transition">
                  <h4 className="font-bold text-slate-800 text-xs line-clamp-1">{rJob.job_title}</h4>
                  <p className="text-[10px] text-slate-500">{rJob.company_name}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
      
      {/* JSON-LD for Google Jobs disisipkan langsung dari server */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "JobPosting",
            "title": job.job_title,
            "description": job.job_description,
            "hiringOrganization": { "@type": "Organization", "name": job.company_name },
            "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressLocality": job.company_address, "addressCountry": "ID" } }
          }),
        }}
      />
    </div>
  );
}
