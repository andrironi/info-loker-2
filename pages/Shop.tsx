
import React, { useEffect, useState } from 'react';
import { Product } from '../types.ts';
import { fetchProducts } from '../services/shopService.ts';

const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleProductClick = (link?: string) => {
    if (link) {
      window.open(link, '_blank');
    } else {
      console.warn("No link provided for product");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-gradient-to-r from-brand-600 to-indigo-600 rounded-xl p-6 text-white mb-8 shadow-md relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold mb-2">Diskon Spesial Pengguna Baru!</h2>
              <p className="text-brand-100 text-sm">Gunakan kode <span className="font-mono bg-white/20 px-2 py-0.5 rounded text-white font-bold">BARUKERJA</span> untuk diskon 20%.</p>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
             <i className="fa-solid fa-tags text-9xl"></i>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="loader ease-linear rounded-full border-2 border-t-2 border-slate-300 h-8 w-8 mb-3"></div>
            <p className="text-slate-400 text-sm">Memuat produk...</p>
          </div>
        ) : (
          <>
            {products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg hover:border-brand-300 transition group flex flex-col h-full cursor-pointer" onClick={() => handleProductClick(product.link)}>
                    <div className="aspect-square bg-slate-100 relative overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                        onError={(e) => { (e.target as HTMLImageElement).src='https://placehold.co/400x400/e2e8f0/475569?text=Image+Error'; }}
                      />
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-slate-700 shadow-sm border border-slate-100">
                        {product.category}
                      </div>
                    </div>
                    <div className="p-3 flex flex-col flex-grow">
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-800 line-clamp-2 mb-1 group-hover:text-brand-700 transition leading-snug" title={product.title}>
                        {product.title}
                      </h3>
                      <div className="flex items-center gap-1 mb-2">
                        <div className="flex text-yellow-400 text-[10px]">
                          <i className="fa-solid fa-star"></i>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium">{product.rating}</span>
                        <span className="text-[10px] text-slate-300 mx-1">•</span>
                        <span className="text-[10px] text-slate-500">{product.sold} terjual</span>
                      </div>
                      <div className="mt-auto pt-2 border-t border-slate-50 flex justify-between items-center">
                        <span className="text-sm font-bold text-emerald-600">{product.price}</span>
                        <button className="bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white w-7 h-7 rounded-full flex items-center justify-center transition shadow-sm">
                          <i className="fa-solid fa-cart-shopping text-xs"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">Belum ada produk yang tersedia saat ini.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Shop;
