import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  User,
  Sparkles,
  KeyRound,
  Mail,
  AlertCircle,
  CheckCircle2,
  UserPlus,
  LogIn
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

interface AuthFormsProps {
  defaultTab?: 'user' | 'admin';
  onUserSuccess?: () => void;
  onAdminSuccess?: () => void;
  showAdminDefaultHint?: boolean;
}

export const AuthForms: React.FC<AuthFormsProps> = ({
  defaultTab = 'user',
  onUserSuccess,
  onAdminSuccess,
  showAdminDefaultHint = true
}) => {
  const {
    authError,
    clearAuthError,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signInWithAdmin,
    loginDemoUser
  } = useAuth();

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'user' | 'admin'>(defaultTab);
  const [memberMode, setMemberMode] = useState<'login' | 'register'>('login');

  // Member form state
  const [fullName, setFullName] = useState<string>('');
  const [memberEmail, setMemberEmail] = useState<string>('');
  const [memberPassword, setMemberPassword] = useState<string>('');

  // Admin form state
  const [adminEmail, setAdminEmail] = useState<string>('admin@gmail.com');
  const [adminPassword, setAdminPassword] = useState<string>('admin1');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (authError) {
      setErrorMsg(authError);
    }
  }, [authError]);

  const resetMessages = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    clearAuthError();
  };

  const handleMemberSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    resetMessages();

    if (memberMode === 'login') {
      const result = await signInWithEmail(memberEmail, memberPassword);
      setIsLoading(false);
      if (result.success) {
        if (onUserSuccess) {
          onUserSuccess();
        } else {
          navigate('/');
        }
      } else {
        setErrorMsg(result.error || 'Gagal masuk. Periksa kembali email dan password Anda.');
      }
      return;
    }

    const result = await signUpWithEmail(memberEmail, memberPassword, fullName);
    setIsLoading(false);

    if (result.success) {
      if (result.needsEmailConfirmation) {
        setSuccessMsg(
          'Pendaftaran berhasil! Silakan cek kotak masuk (atau folder spam) email Anda untuk klik link verifikasi sebelum login.'
        );
        setMemberMode('login');
        setMemberPassword('');
      } else if (onUserSuccess) {
        onUserSuccess();
      } else {
        navigate('/');
      }
    } else {
      setErrorMsg(result.error || 'Pendaftaran gagal. Silakan coba lagi.');
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    resetMessages();
    try {
      const res = await signInWithGoogle();
      if (!res.redirected) {
        if (onUserSuccess) {
          onUserSuccess();
        } else {
          navigate('/');
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal login via Google OAuth';
      setErrorMsg(msg);
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    resetMessages();

    const result = await signInWithAdmin(adminEmail, adminPassword);
    setIsLoading(false);

    if (result.success) {
      if (onAdminSuccess) {
        onAdminSuccess();
      } else {
        navigate('/admin');
      }
    } else {
      setErrorMsg(result.error || 'Login admin gagal');
    }
  };

  const handleDemoUser = () => {
    resetMessages();
    loginDemoUser('user');
    if (onUserSuccess) {
      onUserSuccess();
    } else {
      navigate('/');
    }
  };

  return (
    <div>
      {/* Role Tabs */}
      <div className="flex bg-cinema-950 p-1 rounded-xl border border-white/5 mb-5">
        <button
          type="button"
          onClick={() => {
            setActiveTab('user');
            resetMessages();
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'user'
              ? 'bg-purple-600 text-white shadow-neon-violet'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <User className="w-4 h-4" />
          Member (Pembaca)
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('admin');
            resetMessages();
          }}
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
        <div className="mb-4 p-3 rounded-xl bg-rose-950/50 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300 leading-relaxed">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30 flex items-start gap-2.5 text-xs text-emerald-300 leading-relaxed">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* ==================== TAB MEMBER ==================== */}
      {activeTab === 'user' ? (
        <div className="space-y-4">
          {/* Login vs Register Toggle */}
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setMemberMode('login');
                resetMessages();
              }}
              className={`flex-1 py-1.5 rounded-lg border font-semibold transition-all ${
                memberMode === 'login'
                  ? 'bg-purple-950/60 border-purple-500/50 text-purple-200'
                  : 'bg-cinema-850/60 border-white/5 text-gray-400 hover:text-white'
              }`}
            >
              Masuk Akun
            </button>
            <button
              type="button"
              onClick={() => {
                setMemberMode('register');
                resetMessages();
              }}
              className={`flex-1 py-1.5 rounded-lg border font-semibold transition-all ${
                memberMode === 'register'
                  ? 'bg-purple-950/60 border-purple-500/50 text-purple-200'
                  : 'bg-cinema-850/60 border-white/5 text-gray-400 hover:text-white'
              }`}
            >
              Daftar Baru
            </button>
          </div>

          <form onSubmit={handleMemberSubmit} className="space-y-3">
            {memberMode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">
                  Nama Tampilan
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Contoh: Sung Jinwoo"
                    className="w-full bg-cinema-850 text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Email Member
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  required
                  placeholder="nama@email.com"
                  className="w-full bg-cinema-850 text-sm text-gray-200 placeholder-gray-500 pl-10 pr-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={memberPassword}
                  onChange={(e) => setMemberPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder={memberMode === 'register' ? 'Minimal 6 karakter' : 'Masukkan password'}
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
              {memberMode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  Masuk sebagai Member
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Daftar Akun Member
                </>
              )}
            </Button>
          </form>

          <div className="relative flex items-center justify-center my-3">
            <div className="border-t border-white/10 w-full" />
            <span className="bg-cinema-900 px-3 text-[11px] text-gray-500 uppercase font-mono">
              atau
            </span>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-900 font-semibold text-sm transition-all shadow-md active:scale-[0.99] disabled:opacity-50"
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

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleDemoUser}
            className="w-full text-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Mode Tamu Cepat (Pratinjau Lokal)
          </Button>

          <p className="text-[11px] text-gray-500 text-center leading-relaxed">
            Masuk dengan akun Member (Email atau Google) agar komentar Anda tersimpan permanen di server.
          </p>
        </div>
      ) : (
        /* ==================== TAB ADMIN ==================== */
        <form onSubmit={handleAdminLogin} className="space-y-4">
          {showAdminDefaultHint && (
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-300 flex items-center justify-between gap-2 flex-wrap">
              <span>Kredensial Admin default:</span>
              <span className="font-mono font-bold bg-purple-900/80 px-2 py-0.5 rounded text-[11px]">
                admin@gmail.com / admin1
              </span>
            </div>
          )}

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
            className="w-full mt-2 shadow-neon-violet"
          >
            <ShieldCheck className="w-4 h-4" />
            Masuk sebagai Admin
          </Button>
        </form>
      )}
    </div>
  );
};
