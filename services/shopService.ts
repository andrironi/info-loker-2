
import { blogSupabase } from './supabaseClient.ts';
import { Product } from '../types.ts';

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await blogSupabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []).map((item: any) => ({
      id: item.id,
      title: item.name, 
      price: typeof item.price === 'number' ? `Rp ${item.price.toLocaleString('id-ID')}` : item.price,
      image: item.image || 'https://placehold.co/400x400/e2e8f0/475569?text=Produk',
      category: item.category || 'Umum',
      rating: Number((4.0 + Math.random()).toFixed(1)), 
      sold: Math.floor(Math.random() * 200) + 5,
      link: item.affiliate_link
    }));
  } catch (err) { return []; }
};
