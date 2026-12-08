import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { AuthForms } from '../components/auth/AuthForms';
import { Sparkles, ShieldCheck, LogOut } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  // If already logged in
  if (user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-cinema-900 border border-purple-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
          <div className="relative inline-block">
            <img
              src={user.avatar_url}
              alt={user.full_name}
              className="w-20 h-20 rounded-full mx-auto ring-4 ring-purple-500/40 shadow-neon-violet object-cover"
            />
            {user.role === 'admin' && (
              <span className="absolute bottom-0 right-0 p-1 bg-purple-600 rounded-full text-white shadow">
                <ShieldCheck className="w-4 h-4" />
              </span>
            )}
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">{user.full_name}</h2>
            <p className="text-xs text-gray-400 font-mono mt-0.5">{user.email}</p>
            <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/30 uppercase">
              Role: {user.role}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {isAdmin && (
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate('/admin')}
                className="w-full shadow-neon-violet"
              >
                <ShieldCheck className="w-4 h-4" />
                Buka Dashboard Admin
              </Button>
            )}

            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('/')}
              className="w-full"
            >
              Mulai Membaca Manhwa
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={signOut}
              className="w-full border-rose-500/40 text-rose-400 hover:bg-rose-950/30"
            >
              <LogOut className="w-4 h-4" />
              Keluar dari Akun
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-cinema-900 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Brand Header */}
        <div className="text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center shadow-neon-violet mb-3">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-wide">
            Masuk ke <span className="text-purple-400">MovaNime</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Masuk sebagai Member (Email / Google) atau Admin Panel
          </p>
        </div>

        <AuthForms
          onUserSuccess={() => navigate('/')}
          onAdminSuccess={() => navigate('/admin')}
        />
      </div>
    </div>
  );
};
