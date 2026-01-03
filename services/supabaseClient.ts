
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, BLOG_SUPABASE_URL, BLOG_SUPABASE_ANON_KEY } from '../constants.ts';

// Initialize Main Supabase client (Jobs, etc)
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Initialize Blog Supabase client (Separate DB)
export const blogSupabase = createClient(BLOG_SUPABASE_URL, BLOG_SUPABASE_ANON_KEY);
