
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { fetchJobs } from '../services/jobService.ts';
import { Job, JobFilter } from '../types.ts';
import JobCard from '../components/JobCard.tsx';
import SEO from '../components/SEO.tsx';

const Home: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  
  const filterRef = useRef({ keyword, location, type });

  useEffect(() => {
    filterRef.current = { keyword, location, type };
  }, [keyword, location, type]);

  const loadJobs = useCallback(async (overrideFilters?: Partial<JobFilter>) => {
    setLoading(true);
    try {
      const activeFilters: JobFilter = {
        keyword: overrideFilters?.keyword ?? filterRef.current.keyword,
        location: overrideFilters?.location ?? filterRef.current.location,
        type: overrideFilters?.type ?? filterRef.current.type
      };
      const data = await fetchJobs(activeFilters);
      setJobs(data);
    } catch (error) {
      console.error("Gagal memuat lowongan:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]); 

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    loadJobs();
    
    const mainSection = document.getElementById('results-section');
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newType = e.target.value;
    setType(newType);
    loadJobs({ type: newType });
  };
  
  const resetFilters = () => {
    setKeyword('');
    setLocation('');
    setType('');
    loadJobs({ keyword: '', location: '', type: '' });
  };

  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Daftar Lowongan Kerja Terbaru"
        description="Temukan ribuan lowongan kerja terbaru 2024 dari berbagai perusahaan ternama di Indonesia. Cari berdasarkan lokasi dan tipe pekerjaan."
      />
      
      {/* Hero Header Section */}
      <header className="bg-slate-900 relative overflow-hidden pt-12 pb-16 px-4">
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', 
            backgroundSize: '24px 24px' 
          }}
        ></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-2xl md:text-4xl font-bold mb-2 text-white tracking-tight">
            Temukan Karir Impian Anda di Indonesia
          </h1>
          <p className="text-slate-400 mb-6 text-sm md:text-base">Portal lowongan kerja terpercaya dengan ribuan update setiap hari</p>
          
          <form 
            onSubmit={handleSearch}
            className="bg-white p-1.5 rounded-lg shadow-lg max-w-2xl mx-auto flex flex-col sm:flex-row gap-1.5 mt-2"
          >
            <div className="flex-1 flex items-center bg-white px-3 py-2 rounded border border-slate-200 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500 transition">
              <i className="fa-solid fa-magnifying-glass text-slate-400 mr-2.5"></i>
              <input 
                type="text" 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Posisi atau Perusahaan" 
                className="bg-transparent w-full outline-none text-slate-800 placeholder-slate-400 border-none focus:ring-0 p-0 text-sm"
                aria-label="Cari posisi atau perusahaan"
              />
            </div>
            <div className="flex-1 flex items-center bg-white px-3 py-2 rounded border border-slate-200 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500 transition">
              <i className="fa-solid fa-location-dot text-slate-400 mr-2.5"></i>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Lokasi" 
                className="bg-transparent w-full outline-none text-slate-800 placeholder-slate-400 border-none focus:ring-0 p-0 text-sm"
                aria-label="Lokasi pekerjaan"
              />
            </div>
            <button 
              type="submit"
              className="bg-brand-700 hover:bg-brand-800 text-white px-6 py-2 rounded font-medium transition shadow-sm sm:w-auto w-full flex items-center justify-center gap-2 active:bg-brand-900"
            >
              Cari Loker
            </button>
          </form>
        </div>
      </header>

      {/* Main Content Section */}
      <main id="results-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 pb-12 w-full scroll-mt-24">
        
        <section aria-labelledby="results-title">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-3 mb-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 id="results-title" className="text-sm font-semibold text-slate-700 flex items-center">
              Hasil Pencarian Lowongan
              <span className="text-[10px] font-normal text-slate-500 ml-2 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                {loading ? '...' : jobs.length}
              </span>
            </h2>
            
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
              <div className="flex gap-2 min-w-max">
                <div className="relative">
                  <select 
                    value={type}
                    onChange={handleTypeChange}
                    className="appearance-none bg-white border border-slate-300 text-slate-700 py-1.5 pl-3 pr-8 rounded text-xs font-medium focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 cursor-pointer"
                    aria-label="Tipe pekerjaan"
                  >
                    <option value="">Semua Tipe</option>
                    <option value="Full Time">Full-time</option>
                    <option value="Part Time">Part-time</option>
                    <option value="Remote">Remote</option>
                    <option value="Contract">Contract</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {loading && (
            <div className="flex flex-col items-center justify-center py-16" aria-live="polite">
              <div className="loader ease-linear rounded-full border-2 border-t-2 border-slate-200 h-8 w-8 mb-3"></div>
              <p className="text-slate-400 text-xs font-medium">Memuat data lowongan...</p>
            </div>
          )}

          {!loading && jobs.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {jobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          {!loading && jobs.length === 0 && (
            <div className="text-center py-16 bg-white rounded-lg border border-slate-200 border-dashed">
              <div className="bg-slate-50 p-4 rounded-full inline-block mb-3">
                <i className="fa-regular fa-folder-open text-2xl text-slate-300"></i>
              </div>
              <h3 className="text-sm font-semibold text-slate-700">Tidak ada lowongan ditemukan</h3>
              <p className="text-xs text-slate-500 mt-1">Coba gunakan kata kunci atau lokasi yang berbeda.</p>
              <button 
                onClick={resetFilters}
                className="mt-4 text-brand-700 font-medium text-xs hover:underline"
              >
                Reset Semua Filter
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Home;
