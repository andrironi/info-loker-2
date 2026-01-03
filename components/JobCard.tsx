
import React from 'react';
import Link from 'next/link';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <Link href={`/job/${job.id}`} className="block h-full">
      <article className="bg-white rounded-lg border border-slate-200 p-4 hover:border-brand-400 hover:shadow-md transition duration-200 cursor-pointer flex flex-col h-full group">
        <div className="flex justify-between items-start mb-3">
          <div className="w-10 h-10 rounded bg-slate-50 flex items-center justify-center text-lg border border-slate-100 text-brand-700 shrink-0">
            <i className="fa-solid fa-building"></i>
          </div>
          <span className="bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide">
            {job.job_type}
          </span>
        </div>
        
        <h3 className="text-sm font-bold text-slate-900 mb-0.5 leading-snug line-clamp-2 group-hover:text-brand-700 transition">
          {job.job_title}
        </h3>
        
        <p className="text-xs text-slate-500 mb-3 font-medium line-clamp-1">
          {job.company_name}
        </p>

        <div className="mt-auto space-y-1 pt-3 border-t border-slate-50">
          <div className="flex items-center text-slate-500 text-[10px] sm:text-xs">
            <i className="fa-solid fa-location-dot w-4 text-slate-400 text-center mr-1"></i>
            <span className="truncate">{job.company_address}</span>
          </div>
          <div className="flex items-center text-slate-500 text-[10px] sm:text-xs">
            <i className="fa-solid fa-money-bill w-4 text-slate-400 text-center mr-1"></i>
            <span className="truncate font-semibold text-emerald-600">{job.salary}</span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default JobCard;
