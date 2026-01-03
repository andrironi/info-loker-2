
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const isActive = (path: string) => location.pathname === path 
    ? "bg-brand-50 text-brand-600" 
    : "text-gray-900 hover:bg-brand-50 hover:text-brand-600";

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="header-logo flex">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-2xl font-bold text-indigo-600 flex items-center hover:text-indigo-700 transition duration-150">
                <img 
                  src="https://i.postimg.cc/Wzm2GF0m/Desain-tanpa-judul-3.png" 
                  alt="Info Loker" 
                  className="inline-block mr-2 max-h-[48px] w-auto"
                  onError={(e) => { 
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('placehold.co')) {
                      target.src = 'https://placehold.co/400x100/6366f1/ffffff?text=info+loker';
                    }
                  }}
                />
              </Link>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
            <Link to="/" className={`${isActive('/')} px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out`}>Lowongan</Link>
            <Link to="/ai-karir" className={`${isActive('/ai-karir')} px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out`}>Ai Karir</Link>
            <Link to="/blog" className={`${isActive('/blog')} px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out`}>Blog</Link>
            <Link to="/toko" className={`${isActive('/toko')} px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out`}>Toko</Link>
            <Link to="/posting" className="bg-brand-700 text-white hover:bg-brand-800 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out shadow-md">Pasang loker</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center sm:hidden">
            <button 
              onClick={toggleMobileMenu}
              type="button" 
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-brand-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500"
            >
              <span className="sr-only">Buka menu utama</span>
              {!isMobileMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="sm:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-900 hover:bg-brand-50 hover:text-brand-600 block px-3 py-2 rounded-md text-base font-medium transition duration-150 ease-in-out">Lowongan</Link>
            <Link to="/ai-karir" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-900 hover:bg-brand-50 hover:text-brand-600 block px-3 py-2 rounded-md text-base font-medium transition duration-150 ease-in-out">Ai Karir</Link>
            <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-900 hover:bg-brand-50 hover:text-brand-600 block px-3 py-2 rounded-md text-base font-medium transition duration-150 ease-in-out">Blog</Link>
            <Link to="/toko" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-900 hover:bg-brand-50 hover:text-brand-600 block px-3 py-2 rounded-md text-base font-medium transition duration-150 ease-in-out">Toko</Link>
            <Link to="/posting" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-700 text-white hover:bg-brand-800 block px-3 py-2 rounded-md text-base font-medium mt-1 transition duration-150 ease-in-out">Pasang loker</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
