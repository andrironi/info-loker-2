
import React from 'react';
import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import { ToastProvider } from '../context/ToastContext';
import './globals.css'; // Asumsi file css tailwind

export const metadata: Metadata = {
  title: 'Info Loker - Cari Lowongan Kerja Terbaru 2024',
  description: 'Temukan ribuan lowongan kerja terbaru di seluruh Indonesia. Portal loker terpercaya untuk karir impian Anda.',
  keywords: 'loker terbaru, cari kerja, info lowongan kerja, karir indonesia',
  openGraph: {
    title: 'Info Loker - Cari Lowongan Kerja Terbaru 2024',
    description: 'Portal lowongan kerja terpercaya di Indonesia.',
    images: ['https://i.postimg.cc/Wzm2GF0m/Desain-tanpa-judul-3.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="text-slate-600 bg-slate-50 antialiased">
        <ToastProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow w-full">
              {children}
            </main>
            <Footer />
            <Toast />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
