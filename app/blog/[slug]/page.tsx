
import React from 'react';
import { Metadata } from 'next';
import { fetchBlogPostBySlug } from '../../../services/blogService';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await fetchBlogPostBySlug(params.slug);
  if (!post) return { title: 'Artikel Tidak Ditemukan' };
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: [post.image],
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await fetchBlogPostBySlug(params.slug);

  if (!post) {
    return (
      <div className="text-center py-20">
        <Link href="/blog" className="text-brand-600 font-bold">Kembali ke Blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="w-full h-64 md:h-96 relative bg-slate-100">
         <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
      </div>

      <main className="max-w-3xl mx-auto px-4 -mt-20 relative z-10">
        <Link href="/blog" className="inline-flex items-center text-white mb-6 text-sm drop-shadow-md">
            <i className="fa-solid fa-arrow-left mr-2"></i> Kembali ke Blog
        </Link>

        <article className="bg-white rounded-xl shadow-xl border border-slate-100 p-6 md:p-10">
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                    <span className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-xs font-bold uppercase">{post.category}</span>
                    <span className="text-slate-500 text-xs font-medium">{post.readTime}</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">{post.title}</h1>
                <div className="flex items-center gap-3 border-b pb-6">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500"><i className="fa-solid fa-user"></i></div>
                    <div>
                        <p className="text-sm font-bold text-slate-800">{post.author}</p>
                        <time className="text-xs text-slate-500">{post.date}</time>
                    </div>
                </div>
            </header>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }}></div>
        </article>
      </main>
    </div>
  );
}
