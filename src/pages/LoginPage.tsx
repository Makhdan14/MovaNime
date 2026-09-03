import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Sparkles, ShieldCheck, User, Mail, KeyRound, AlertCircle, LogOut } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { user, isAdmin, signInWithGoogle, signInWithAdmin, signOut, loginDemoUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');
  const [adminEmail, setAdminEmail] = useState<string>('admin@gmail.com');
  const [adminPassword, setAdminPassword] = useState<string>('admin1');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      await signInWithGoogle();
      navigate('/');
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal login via Google OAuth');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    const result = await signInWithAdmin(adminEmail, adminPassword);
    setIsLoading(false);

    if (result.success) {
      navigate('/admin');
    } else {
      setErrorMsg(result.error || 'Login admin gagal');
    }
  };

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
            Pilih metode masuk yang sesuai dengan akun Anda
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-cinema-950 p-1 rounded-xl border border-white/5">
          <button
            type="button"
            onClick={() => { setActiveTab('user'); setErrorMsg(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'user'
                ? 'bg-purple-600 text-white shadow-neon-violet'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            Pembaca (User)
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('admin'); setErrorMsg(null); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'admin'
                ? 'bg-purple-600 text-white shadow-neon-violet'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Panel
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/30 flex items-center gap-2.5 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Tab User: Google OAuth */}
        {activeTab === 'user' ? (
          <div className="space-y-4">
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-900 font-semibold text-sm transition-all shadow-md active:scale-[0.99] disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.14z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              Masuk dengan Akun Google
            </button>

            <div className="relative flex items-center justify-center my-4">
              <div className="border-t border-white/10 w-full" />
              <span className="bg-cinema-900 px-3 text-[11px] text-gray-500 uppercase font-mono">
                atau pratinjau cepat
              </span>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => {
                loginDemoUser('user');
                navigate('/');
              }}
              className="w-full text-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Masuk Cepat Mode Tamu (Tanpa Login)
            </Button>
          </div>
        ) : (
          /* Tab Admin: Email & Password */
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-300 flex items-center justify-between">
              <span>Kredensial Admin statis:</span>
              <span className="font-mono font-bold bg-purple-900/80 px-2 py-0.5 rounded text-[11px]">
                admin@gmail.com / admin1
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Email Administrator
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  required
                  className="w-full bg-cinema-850 text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Password Administrator
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                  className="w-full bg-cinema-850 text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500"
                />
                <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isLoading}
              className="w-full shadow-neon-violet"
            >
              <ShieldCheck className="w-4 h-4" />
              Masuk Dashboard Admin
            </Button>
          </form>
        )}

      </div>
    </div>
  );
};
