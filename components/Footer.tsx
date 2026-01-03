
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-12 pt-10 border-t border-indigo-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">
          
          {/* Column 1 */}
          <div>
            <div className="header-logo flex">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-2xl font-bold text-indigo-600 flex items-center hover:text-indigo-700 transition duration-150">
                  <img 
                    src="https://i.ibb.co.com/SwZs6w6G/Desain-tanpa-judul-4.png" 
                    alt="Info Loker" 
                    className="inline-block mr-2 max-h-[48px]"
                    onError={(e) => { (e.target as HTMLImageElement).src='https://placehold.co/400x100/6366f1/ffffff?text=info+loker'; }}
                  />
                </Link>
              </div>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Menyediakan solusi digital inovatif untuk membantu pencari kerja menemukan karir impian dan perusahaan mendapatkan talenta terbaik.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                <i className="fa-brands fa-facebook text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                <i className="fa-brands fa-instagram text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                <i className="fa-brands fa-twitter text-lg"></i>
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-indigo-300">Tentang Kami</h3>
            <ul className="space-y-2">
              <li><Link to="/tentang-kami" className="text-gray-400 hover:text-white transition duration-150 text-sm">Tentang kami</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition duration-150 text-sm">Blog</Link></li>
              <li><Link to="/kebijakan-privasi" className="text-gray-400 hover:text-white transition duration-150 text-sm">Kebijakan privasi</Link></li>
              <li><Link to="/tos" className="text-gray-400 hover:text-white transition duration-150 text-sm">TOS</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-indigo-300">Layanan Kami</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition duration-150 text-sm">Lowongan</Link></li>
              <li><Link to="/ai-karir" className="text-gray-400 hover:text-white transition duration-150 text-sm">Ai Karir</Link></li>
              <li><Link to="/toko" className="text-gray-400 hover:text-white transition duration-150 text-sm">Toko</Link></li>
              <li><Link to="/posting" className="text-gray-400 hover:text-white transition duration-150 text-sm">Pasang loker</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-indigo-300">Kontak Kami</h3>
            <p className="text-gray-400 text-sm">
              Gedung JobHunter ID, <br />
              Jakarta Selatan, Indonesia
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Email: hello@jobhunter.id <br />
              Telp: +62 812-3456-7890
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 pb-6 mt-4">
          <p className="text-center text-gray-500 text-sm">
            &copy; {currentYear} info loker. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
