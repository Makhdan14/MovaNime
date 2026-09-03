import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Search, User, ShieldCheck, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { AuthModal } from '../auth/AuthModal';

export const Navbar: React.FC = () => {
  const { user, isAdmin, signOut } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-cinema border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 flex items-center justify-center shadow-neon-violet group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white animate-pulse-subtle" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-white via-gray-100 to-purple-200 bg-clip-text text-transparent">
                MOVA<span className="text-purple-400">NIME</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-purple-400/80 -mt-1 font-semibold">
                Cinematic Reader
              </span>
            </div>
          </Link>

          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-6 relative">
            <input
              type="text"
              placeholder="Cari manhwa favorit, solo, leveling, murim..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-cinema-850/80 text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500/40 transition-all"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </form>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
            <Link to="/" className="hover:text-purple-400 transition-colors">Beranda</Link>
            <Link to="/?filter=popular" className="hover:text-purple-400 transition-colors">Populer</Link>
            <Link to="/?filter=ongoing" className="hover:text-purple-400 transition-colors">Ongoing</Link>
            <Link to="/?filter=completed" className="hover:text-purple-400 transition-colors">Tamat</Link>
          </nav>

          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link to="/admin">
                <Button variant="outline" size="sm" className="hidden sm:inline-flex border-purple-500/60 bg-purple-950/40 text-purple-300">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  Admin Panel
                </Button>
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-cinema-800/80 border border-white/5">
                  <img
                    src={user.avatar_url}
                    alt={user.full_name}
                    className="w-7 h-7 rounded-full object-cover ring-1 ring-purple-500/40"
                  />
                  <div className="hidden sm:flex flex-col text-left">
                    <span className="text-xs font-semibold text-gray-200 leading-tight truncate max-w-[120px]">
                      {user.full_name}
                    </span>
                    <span className="text-[10px] text-purple-400 uppercase font-mono leading-tight">
                      {user.role}
                    </span>
                  </div>
                </div>

                <button
                  onClick={signOut}
                  title="Keluar"
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsAuthOpen(true)}
              >
                <User className="w-4 h-4" />
                Masuk
              </Button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/5 bg-cinema-900/95 px-4 py-4 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative mb-3">
              <input
                type="text"
                placeholder="Cari manhwa..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cinema-800 text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-2 rounded-xl border border-white/10"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </form>

            <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-lg bg-cinema-850 hover:bg-purple-950/40">Beranda</Link>
              <Link to="/?filter=popular" onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-lg bg-cinema-850 hover:bg-purple-950/40">Populer</Link>
              <Link to="/?filter=ongoing" onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-lg bg-cinema-850 hover:bg-purple-950/40">Ongoing</Link>
              <Link to="/?filter=completed" onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-lg bg-cinema-850 hover:bg-purple-950/40">Tamat</Link>
            </div>

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 w-full p-2.5 rounded-lg bg-purple-950/50 border border-purple-500/40 text-purple-300 text-sm font-medium"
              >
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                Buka Dashboard Admin
              </Link>
            )}
          </div>
        )}
      </header>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};
