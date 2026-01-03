
import React from 'react';
import { fetchJobs } from '../services/jobService';
import JobCard from '../components/JobCard';
import HomeClient from './HomeClient'; // Komponen client untuk search & filter

export default async function HomePage({
  searchParams,
}: {
  searchParams: { q?: string; l?: string; t?: string };
}) {
  // SSR: Data diambil langsung saat request di server
  const filters = {
    keyword: searchParams.q || '',
    location: searchParams.l || '',
    type: searchParams.t || '',
  };
  
  const jobs = await fetchJobs(filters);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section tetap di server, Form Search dipindah ke Client Component */}
      <header className="bg-slate-900 relative overflow-hidden pt-12 pb-16 px-4">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-2xl md:text-4xl font-bold mb-2 text-white tracking-tight">
            Temukan Karir Impian Anda di Indonesia
          </h1>
          <p className="text-slate-400 mb-6 text-sm md:text-base">Portal lowongan kerja terpercaya dengan ribuan update setiap hari</p>
          
          <HomeClient initialFilters={filters} />
        </div>
      </header>

      <main id="results-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 pb-12 w-full">
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-3 mb-4 flex justify-between items-center">
          <h2 className="text-sm font-semibold text-slate-700">
            Lowongan Tersedia
            <span className="text-[10px] font-normal text-slate-500 ml-2 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
              {jobs.length}
            </span>
          </h2>
        </div>

        {jobs.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg border border-dashed border-slate-200">
            <h3 className="text-sm font-semibold text-slate-700">Tidak ada lowongan ditemukan</h3>
            <p className="text-xs text-slate-500 mt-1">Gunakan kata kunci atau lokasi yang berbeda.</p>
          </div>
        )}
      </main>
    </div>
  );
}
