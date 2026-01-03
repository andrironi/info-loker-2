
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import JobDetail from './pages/JobDetail.tsx';
import Shop from './pages/Shop.tsx';
import Blog from './pages/Blog.tsx';
import BlogDetail from './pages/BlogDetail.tsx';
import AboutUs from './pages/AboutUs.tsx';
import PrivacyPolicy from './pages/PrivacyPolicy.tsx';
import TermsOfService from './pages/TermsOfService.tsx';
import ScrollToTop from './components/ScrollToTop.tsx';
import Toast from './components/Toast.tsx';
import { ToastProvider } from './context/ToastContext.tsx';

const NotFound: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300 text-4xl">
      <i className="fa-solid fa-magnifying-glass"></i>
    </div>
    <h1 className="text-3xl font-bold text-slate-800 mb-2">Halaman Tidak Ditemukan</h1>
    <p className="text-slate-500 mb-8 max-w-md">Maaf, halaman yang Anda tuju mungkin telah dipindahkan atau tidak pernah ada.</p>
    <Link to="/" className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-brand-600/20 active:scale-95">
      Kembali ke Beranda
    </Link>
  </div>
);

const App: React.FC = () => {
  return (
    <ToastProvider>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/job/:id" element={<JobDetail />} />
            <Route path="/toko" element={<Shop />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/tentang-kami" element={<AboutUs />} />
            <Route path="/kebijakan-privasi" element={<PrivacyPolicy />} />
            <Route path="/tos" element={<TermsOfService />} />
            <Route path="/ai-karir" element={<div className="p-10 text-center">Halaman Ai Karir (Segera Hadir)</div>} />
            <Route path="/posting" element={<div className="p-10 text-center">Halaman Pasang Loker (Segera Hadir)</div>} />
            {/* Catch-all route for SPA handling */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
        <Toast />
      </div>
    </ToastProvider>
  );
};

export default App;
