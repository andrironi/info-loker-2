
import { supabase } from './supabaseClient.ts';
import { Job, JobFilter } from '../types.ts';
import { JOB_TYPES } from '../constants.ts';

// Mock data for fallback with staggered dates to test sorting
const mockJobData: Job[] = [
  {
    id: 'mock-1',
    job_title: "Frontend Developer",
    company_name: "TechCorp Inc.",
    company_address: "Jakarta Selatan",
    job_type: "Full-time",
    salary: "Rp 12jt - 18jt",
    job_description: "Kami mencari pengembang frontend yang berpengalaman dalam React dan Tailwind CSS.",
    qualifications: "Pengalaman React.js\nMemahami REST API\nBisa bekerja dalam tim",
    application_deadline: "2023-12-31",
    phone: "6281234567890",
    created_at: new Date().toISOString(),
    min_education: "S1/Diploma",
    company_email: "hr@techcorp.com",
    company_phone: "021-12345678",
    how_claim: "Kirim CV ke email atau WhatsApp",
    full_address: "Jl. Sudirman No. 1, Jakarta"
  },
  {
    id: 'mock-2',
    job_title: "Digital Marketing Lead",
    company_name: "Growth Agency",
    company_address: "Remote (Bandung)",
    job_type: "Contract",
    salary: "Rp 8jt - 12jt",
    job_description: "Bertanggung jawab atas strategi pemasaran digital.",
    qualifications: "SEO/SEM Expert\nGoogle Analytics",
    application_deadline: "2023-11-20",
    phone: "628987654321",
    created_at: new Date(Date.now() - 86400000).toISOString(),
    min_education: "S1",
    company_phone: "+6281298765432"
  },
  ...Array.from({ length: 10 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (i + 2)); 
    return {
      id: `mock-dummy-${i}`,
      job_title: `Posisi Contoh ${i + 1}`,
      company_name: `Perusahaan Demo ${i + 1}`,
      company_address: "Surabaya",
      job_type: JOB_TYPES[i % JOB_TYPES.length],
      salary: "Rp 5jt - 10jt",
      job_description: "Deskripsi pekerjaan dummy untuk keperluan demo.",
      qualifications: "Syarat A\nSyarat B",
      application_deadline: "2023-12-31",
      phone: "6280000000",
      created_at: date.toISOString(),
      company_phone: "628111222333"
    };
  })
];

export const fetchJobs = async (filters: JobFilter): Promise<Job[]> => {
  try {
    let query = supabase.from('job_vacancies').select('*');

    if (filters.keyword) {
      query = query.or(`job_title.ilike.%${filters.keyword}%,company_name.ilike.%${filters.keyword}%`);
    }
    if (filters.location) {
      query = query.ilike('company_address', `%${filters.location}%`);
    }
    if (filters.type) {
      query = query.ilike('job_type', `%${filters.type}%`);
    }

    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;

    if (error) throw error;
    
    return (data || []).map(job => ({
      ...job,
      job_title: job.job_title || 'No Title',
      company_name: job.company_name || 'Anonymous',
      company_address: job.company_address || 'Unspecified Location',
      job_type: job.job_type || 'Unknown',
      salary: job.salary || 'UMK',
      created_at: job.created_at || new Date().toISOString()
    }));
  } catch (error) {
    console.warn("Terjadi masalah koneksi, memuat data simulasi...");
    return mockJobData
      .filter(job => {
        const kw = filters.keyword?.toLowerCase() || '';
        const loc = filters.location?.toLowerCase() || '';
        const ty = filters.type?.toLowerCase() || '';
        
        const matchKeyword = !kw || 
          (job.job_title?.toLowerCase().includes(kw)) || 
          (job.company_name?.toLowerCase().includes(kw));
        
        const matchLocation = !loc || 
          (job.company_address?.toLowerCase().includes(loc));
        
        const matchType = !ty || 
          (job.job_type?.toLowerCase().includes(ty));
          
        return matchKeyword && matchLocation && matchType;
      })
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
};

export const fetchJobById = async (id: string): Promise<Job | null> => {
  if (id.startsWith('mock-')) return mockJobData.find(j => j.id === id) || null;
  try {
    const { data, error } = await supabase.from('job_vacancies').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    return data as Job;
  } catch (error) {
    return mockJobData.find(j => j.id === id) || null;
  }
};

export const fetchRelatedJobs = async (currentJobId: string, jobType: string): Promise<Job[]> => {
  try {
    const { data, error } = await supabase
      .from('job_vacancies')
      .select('*')
      .ilike('job_type', `%${jobType}%`)
      .neq('id', currentJobId)
      .order('created_at', { ascending: false })
      .limit(4);
    if (error) throw error;
    return data as Job[];
  } catch (error) {
    return [];
  }
};
