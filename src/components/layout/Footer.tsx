import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-cinema-950 border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8 text-gray-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Col 1: Brand & Bio */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center shadow-neon-violet">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-lg text-white tracking-wider">
              MOVA<span className="text-purple-400">NIME</span>
            </span>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm max-w-md leading-relaxed">
            Platform baca manhwa, manhua, dan manga modern dengan tema <strong className="text-gray-200">Premium Cinematic Dark Mode</strong>. Bersih, cepat, bebas pop-up mengganggu, dan dioptimalkan secara mendalam untuk pengalaman membaca vertikal di layar smartphone.
          </p>
          <div className="flex items-center gap-2 text-xs text-purple-400/90 font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>Tanpa Iklan Pop-up • Fast CDN Mirror • Mobile-First</span>
          </div>
        </div>

        {/* Col 2: Navigasi */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Navigasi</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" className="hover:text-purple-400 transition-colors">Beranda Utama</Link></li>
            <li><Link to="/?filter=popular" className="hover:text-purple-400 transition-colors">Manhwa Terpopuler</Link></li>
            <li><Link to="/?filter=ongoing" className="hover:text-purple-400 transition-colors">Status Ongoing</Link></li>
            <li><Link to="/login" className="hover:text-purple-400 transition-colors">Masuk Akun / Admin</Link></li>
          </ul>
        </div>

        {/* Col 3: Disclaimer */}
        <div className="space-y-3">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Disclaimer</h4>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Semua gambar dan konten komik adalah hak cipta dari penulis dan penerbit aslinya. Platform ini dibangun semata-mata untuk tujuan presentasi, edukasi, dan kenyamanan membaca para penggemar.
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} MovaNime. Built with React, TypeScript & Supabase.</p>
        <p className="flex items-center gap-1">
          Dibuat dengan <Heart className="w-3.5 h-3.5 text-purple-500 fill-purple-500" /> untuk komunitas manhwa Indonesia.
        </p>
      </div>
    </footer>
  );
};
