
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllPosts } from '../services/blogService.ts';
import { BlogPost } from '../types.ts';

const Blog: React.FC = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      const data = await fetchAllPosts();
      setPosts(data);
      setLoading(false);
    };
    loadPosts();
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen w-full pb-12 pt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="loader ease-linear rounded-full border-2 border-t-2 border-slate-300 h-8 w-8 mb-3"></div>
            <p className="text-slate-400 text-sm">Memuat artikel...</p>
          </div>
        ) : (
          <>
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <div 
                    key={post.id} 
                    onClick={() => navigate(`/blog/${post.slug}`)}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col h-full group cursor-pointer"
                  >
                    <div className="h-48 relative overflow-hidden bg-slate-200">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src='https://placehold.co/800x400/e2e8f0/475569?text=Image+Error'; }}
                      />
                      <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-bold text-white">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex items-center text-[10px] text-slate-400 mb-2 space-x-2">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-2 leading-snug group-hover:text-brand-600 transition">
                        {post.title}
                      </h3>
                      <p className="text-slate-500 text-sm line-clamp-3 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                        <span className="text-xs font-medium text-slate-600">{post.author}</span>
                        <span className="text-brand-600 text-xs font-semibold flex items-center group-hover:underline">
                            Baca <i className="fa-solid fa-arrow-right ml-1 text-[10px]"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-slate-500">Belum ada artikel yang tersedia.</p>
              </div>
            )}
            {posts.length > 0 && (
              <div className="mt-10 text-center">
                  <button className="px-6 py-2.5 border border-slate-300 rounded-lg text-slate-600 font-medium text-sm hover:bg-slate-50 transition hover:border-slate-400">
                      Muat Lebih Banyak
                  </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Blog;
