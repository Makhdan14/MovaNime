import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Flame, Compass, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  // Hide mobile bottom nav on the reader page for full immersion
  if (location.pathname.includes('/read/')) {
    return null;
  }

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-cinema-900/90 backdrop-blur-lg border-t border-white/10 px-4 py-2">
      <div className="flex items-center justify-around">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
            isActive('/') ? 'text-purple-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </Link>

        <Link
          to="/?filter=popular"
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
            location.search.includes('popular') ? 'text-purple-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Flame className="w-5 h-5" />
          <span className="text-[10px]">Populer</span>
        </Link>

        <Link
          to="/?filter=all"
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
            location.search.includes('all') ? 'text-purple-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px]">Jelajah</span>
        </Link>

        {isAdmin ? (
          <Link
            to="/admin"
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
              isActive('/admin') ? 'text-purple-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <span className="text-[10px]">Admin</span>
          </Link>
        ) : (
          <Link
            to="/login"
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
              isActive('/login') ? 'text-purple-400 font-semibold' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {user ? (
              <img src={user.avatar_url} alt="Profile" className="w-5 h-5 rounded-full ring-1 ring-purple-500" />
            ) : (
              <User className="w-5 h-5" />
            )}
            <span className="text-[10px]">{user ? 'Profil' : 'Masuk'}</span>
          </Link>
        )}
      </div>
    </div>
  );
};
