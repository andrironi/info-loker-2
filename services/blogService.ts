
import { blogSupabase } from './supabaseClient.ts';
import { BlogPost } from '../types.ts';

const formatDate = (isoString: string): string => {
  if (!isoString) return '-';
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
  try { return new Date(isoString).toLocaleDateString('id-ID', options); } catch (e) { return isoString; }
};

const calculateReadTime = (content: string): string => {
  if (!content) return '1 min baca';
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min baca`;
};

const getPlaceholderImage = (id: string | number) => {
  const images = [
     'https://placehold.co/800x400/e2e8f0/475569?text=Karir+Sukses',
     'https://placehold.co/800x400/f1f5f9/475569?text=Tips+Dunia+Kerja',
     'https://placehold.co/800x400/e2e8f0/475569?text=Pengembangan+Diri',
     'https://placehold.co/800x400/f8fafc/475569?text=Wawasan+HR',
     'https://placehold.co/800x400/e2e8f0/475569?text=Strategi+Karir'
  ];
  return images[String(id).length % images.length];
};

const mapToBlogPost = (data: any): BlogPost => {
    return {
      id: data.id,
      title: data.title || 'Tanpa Judul',
      excerpt: data.meta_desc || (data.content ? data.content.substring(0, 120).replace(/<[^>]*>?/gm, '') + '...' : 'Tidak ada ringkasan.'),
      content: data.content || '',
      image: data.image || getPlaceholderImage(data.id),
      category: data.category || 'Artikel',
      author: data.writer || 'Admin',
      date: formatDate(data.created_at),
      readTime: calculateReadTime(data.content || ''),
      slug: data.slug || data.id
    };
};

export const fetchAllPosts = async (): Promise<BlogPost[]> => {
  try {
    const { data, error } = await blogSupabase.from('blog_posts').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []).map((post: any) => mapToBlogPost(post));
  } catch (err) { return []; }
};

export const fetchBlogPostBySlug = async (slug: string): Promise<BlogPost | undefined> => {
  try {
    const { data, error } = await blogSupabase.from('blog_posts').select('*').eq('slug', slug).maybeSingle();
    if (error) throw error;
    if (!data) {
        const { data: idData } = await blogSupabase.from('blog_posts').select('*').eq('id', slug).maybeSingle();
        if (idData) return mapToBlogPost(idData);
        return undefined;
    }
    return mapToBlogPost(data);
  } catch (err) { return undefined; }
};
