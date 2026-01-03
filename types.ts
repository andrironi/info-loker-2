export interface Job {
  id: string;
  job_title: string;
  company_name: string;
  company_address: string;
  job_type: string;
  salary: string;
  job_description: string;
  qualifications: string;
  application_deadline: string;
  phone: string;
  created_at: string;
  min_education?: string;
  company_email?: string;
  company_phone?: string;
  job_benefit?: string;
  how_claim?: string;
  full_address?: string;
}

export interface JobFilter {
  keyword: string;
  location: string;
  type: string;
}

export interface ToastContextType {
  showToast: (message: string) => void;
}

export interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  category: string;
  rating: number;
  sold: number;
  link?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Added full content
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  slug: string; // Added slug for SEO friendly URLs
}