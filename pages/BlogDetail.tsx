
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchBlogPostBySlug } from '../services/blogService.ts';
import { BlogPost } from '../types.ts';
import SEO from '../components/SEO.tsx';
import { useToast } from '../context/ToastContext';

const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { showToast } = useToast();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadPost = async () => {
      if (slug) {
        setLoading(true);
        const foundPost = await fetchBlogPostBySlug(slug);
        setPost(foundPost || null);
        setLoading(false);
      }
    };
    loadPost();
  }, [slug]);

  // SSG Optimization: JSON-LD Article Data
  useEffect(() => {
    if (!post) return;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data-article';
    
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "image": [post.image],
      "datePublished": new Date(post.date).toISOString(),
      "author": [{
          "@type": "Person",
          "name": post.author,
          "url": window.location.origin
      }]
    };
    
    script.innerHTML = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const oldScript = document.getElementById('structured-data-article');
      if (oldScript) document.head.removeChild(oldScript);
    };
  }, [post]);

  const shareWhatsApp = () => {
    if (!post) return;
    const text = `Baca artikel ini: ${post.title} - ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const shareLinkedIn = () => {
    if (!post) return;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link artikel disalin!');
    } catch (err) {
      showToast('Gagal menyalin link.');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="loader ease-linear rounded-full border-2 border-t-2 border-slate-200 h-8 w-8"></div></div>;
  if (!post) return <div className="text-center py-20"><Link to="/blog" className="text-brand-600 font-bold">Kembali ke Blog</Link></div>;

  return (
    <div className="bg-white min-h-screen pb-20">
      <SEO title={post.title} description={post.excerpt} ogImage={post.image} ogType="article" />
      
      <div className="w-full h-64 md:h-96 relative bg-slate-100">
         <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 -mt-20 relative z-10">
        <Link to="/blog" className="inline-flex items-center text-white/90 hover:text-white mb-6 text-sm font-medium transition drop-shadow-md">
            <i className="fa-solid fa-arrow-left mr-2"></i> Kembali ke Blog
        </Link>

        <article className="bg-white rounded-xl shadow-xl border border-slate-100 p-6 md:p-10 animate-fade-in">
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                    <span className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">{post.category}</span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="text-slate-500 text-xs font-medium">{post.readTime}</span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500"><i className="fa-solid fa-user"></i></div>
                        <div>
                            <p className="text-sm font-bold text-slate-800">{post.author}</p>
                            <time className="text-xs text-slate-500">{post.date}</time>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={shareWhatsApp} className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 hover:text-green-600 hover:bg-green-50 flex items-center justify-center transition" title="WhatsApp">
                            <i className="fa-brands fa-whatsapp"></i>
                        </button>
                        <button onClick={shareLinkedIn} className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition" title="LinkedIn">
                            <i className="fa-brands fa-linkedin-in"></i>
                        </button>
                        <button onClick={copyToClipboard} className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition" title="Salin">
                            <i className="fa-solid fa-link"></i>
                        </button>
                    </div>
                </div>
            </header>

            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-base" dangerouslySetInnerHTML={{ __html: post.content }}></div>
        </article>
      </main>
    </div>
  );
};

export default BlogDetail;
