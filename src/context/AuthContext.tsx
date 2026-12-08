import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { User as SupabaseAuthUser } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { UserProfile, UserRole } from '../types/manhwa.types';

interface AuthActionResult {
  success: boolean;
  error?: string;
  needsEmailConfirmation?: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAdmin: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<{ redirected: boolean }>;
  signInWithEmail: (email: string, pass: string) => Promise<AuthActionResult>;
  signUpWithEmail: (email: string, pass: string, fullName: string) => Promise<AuthActionResult>;
  signInWithAdmin: (email: string, pass: string) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
  loginDemoUser: (role?: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const translateSupabaseAuthError = (message: string): string => {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau password salah. Jika belum memiliki akun, silakan daftar terlebih dahulu.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi. Cek kotak masuk / folder spam email Anda (atau nonaktifkan "Confirm email" di Supabase Auth Settings).';
  }
  if (lower.includes('user already registered') || lower.includes('already been registered')) {
    return 'Email ini sudah terdaftar. Silakan gunakan tab Masuk untuk login.';
  }
  if (lower.includes('password should be at least')) {
    return 'Password minimal harus 6 karakter.';
  }
  if (lower.includes('unable to validate email address') || lower.includes('invalid email')) {
    return 'Format alamat email tidak valid.';
  }
  if (lower.includes('provider is not enabled') || lower.includes('unsupported provider')) {
    return 'Login Google OAuth belum diaktifkan di Supabase Dashboard (Authentication > Providers > Google). Silakan login menggunakan Email & Password atau aktifkan Google Provider terlebih dahulu.';
  }
  if (lower.includes('email rate limit exceeded') || lower.includes('rate limit')) {
    return 'Terlalu banyak percobaan login/daftar. Silakan tunggu beberapa menit lalu coba lagi.';
  }
  return message;
};

const extractOAuthCallbackError = (): string | null => {
  const searchParams = new URLSearchParams(window.location.search);
  const hashString = window.location.hash.startsWith('#') ? window.location.hash.slice(1) : window.location.hash;
  const hashParams = new URLSearchParams(hashString);

  const errorDesc =
    searchParams.get('error_description') ||
    hashParams.get('error_description') ||
    searchParams.get('error') ||
    hashParams.get('error');

  if (!errorDesc) return null;

  // Clean URL parameters so the error doesn't persist on page reload
  const cleanUrl = window.location.pathname;
  window.history.replaceState({}, document.title, cleanUrl);

  return translateSupabaseAuthError(decodeURIComponent(errorDesc.replace(/\+/g, ' ')));
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('movanime_demo_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const fetchUserProfile = useCallback(async (authUser: SupabaseAuthUser) => {
    const userId = authUser.id;
    const email = authUser.email || '';
    const metadata = authUser.user_metadata || {};
    const metaName = metadata.full_name || metadata.name || email.split('@')[0] || 'Pembaca';
    const metaAvatar =
      metadata.avatar_url ||
      metadata.picture ||
      `https://api.dicebear.com/7.x/bottts/svg?seed=${userId}`;
    const isDefaultAdmin = email.toLowerCase() === 'admin@gmail.com';
    const defaultRole: UserRole = isDefaultAdmin ? 'admin' : 'user';

    try {
      const { data, error } = await (supabase.from('profiles') as any)
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (!error && data) {
        const row = data as any;
        setUser({
          id: row.id,
          email: row.email || email,
          full_name: row.full_name || metaName,
          avatar_url: row.avatar_url || metaAvatar,
          role: (row.role as UserRole) || defaultRole,
          created_at: row.created_at
        });
        return;
      }

      // Row missing in public.profiles — attempt to create it so comments/bookmarks FK works
      const fallbackProfile: UserProfile = {
        id: userId,
        email,
        full_name: metaName,
        avatar_url: metaAvatar,
        role: defaultRole,
        created_at: new Date().toISOString()
      };

      const { data: inserted } = await (supabase.from('profiles') as any)
        .upsert(
          {
            id: userId,
            email,
            full_name: metaName,
            avatar_url: metaAvatar,
            role: defaultRole
          },
          { onConflict: 'id' }
        )
        .select()
        .maybeSingle();

      if (inserted) {
        setUser({
          id: inserted.id,
          email: inserted.email || email,
          full_name: inserted.full_name || metaName,
          avatar_url: inserted.avatar_url || metaAvatar,
          role: (inserted.role as UserRole) || defaultRole,
          created_at: inserted.created_at
        });
      } else {
        setUser(fallbackProfile);
      }
    } catch (err) {
      console.error('Fetch profile error:', err);
      setUser({
        id: userId,
        email,
        full_name: metaName,
        avatar_url: metaAvatar,
        role: defaultRole,
        created_at: new Date().toISOString()
      });
    }
  }, []);

  useEffect(() => {
    const urlError = extractOAuthCallbackError();
    if (urlError) {
      setAuthError(urlError);
    }

    if (!isSupabaseConfigured()) {
      setIsLoading(false);
      return;
    }

    const checkSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.error('Session check error:', error);
        }
        if (session?.user) {
          localStorage.removeItem('movanime_demo_user');
          await fetchUserProfile(session.user);
        } else {
          // Keep demo user only if explicitly stored, otherwise null
          const savedDemo = localStorage.getItem('movanime_demo_user');
          if (!savedDemo) {
            setUser(null);
          }
        }
      } catch (err) {
        console.error('Session check error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        localStorage.removeItem('movanime_demo_user');
        await fetchUserProfile(session.user);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        localStorage.removeItem('movanime_demo_user');
      }
      setIsLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [fetchUserProfile]);

  const signInWithGoogle = async (): Promise<{ redirected: boolean }> => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) {
        console.error('Google OAuth error:', error);
        throw new Error(translateSupabaseAuthError(error.message));
      }
      return { redirected: true };
    }

    const demoReader: UserProfile = {
      id: 'u-google-' + Date.now(),
      email: 'reader.google@example.com',
      full_name: 'Pembaca Google MovaNime',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
      role: 'user',
      created_at: new Date().toISOString()
    };
    setUser(demoReader);
    localStorage.setItem('movanime_demo_user', JSON.stringify(demoReader));
    return { redirected: false };
  };

  const signInWithEmail = async (email: string, pass: string): Promise<AuthActionResult> => {
    const normalizedEmail = email.trim();
    if (!normalizedEmail || !pass) {
      return { success: false, error: 'Email dan password wajib diisi.' };
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password: pass
      });
      if (error) {
        return {
          success: false,
          error: translateSupabaseAuthError(error.message)
        };
      }
      if (data.user) {
        localStorage.removeItem('movanime_demo_user');
        await fetchUserProfile(data.user);
        return { success: true };
      }
      return { success: false, error: 'Gagal memulai sesi login.' };
    }

    // Demo fallback when Supabase credentials are not configured
    const demoMember: UserProfile = {
      id: 'user-demo-' + Date.now(),
      email: normalizedEmail,
      full_name: normalizedEmail.split('@')[0] || 'Member MovaNime',
      avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(normalizedEmail)}`,
      role: normalizedEmail.toLowerCase() === 'admin@gmail.com' ? 'admin' : 'user',
      created_at: new Date().toISOString()
    };
    setUser(demoMember);
    localStorage.setItem('movanime_demo_user', JSON.stringify(demoMember));
    return { success: true };
  };

  const signUpWithEmail = async (
    email: string,
    pass: string,
    fullName: string
  ): Promise<AuthActionResult> => {
    const normalizedEmail = email.trim();
    const cleanName = fullName.trim() || normalizedEmail.split('@')[0];

    if (!normalizedEmail || !pass) {
      return { success: false, error: 'Email dan password wajib diisi.' };
    }
    if (pass.length < 6) {
      return { success: false, error: 'Password minimal 6 karakter.' };
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password: pass,
        options: {
          data: {
            full_name: cleanName
          },
          emailRedirectTo: `${window.location.origin}/login`
        }
      });

      if (error) {
        return {
          success: false,
          error: translateSupabaseAuthError(error.message)
        };
      }

      // Supabase returns empty identities if user already exists when email confirmation is enabled
      if (data.user && data.user.identities && data.user.identities.length === 0) {
        return {
          success: false,
          error: 'Email ini sudah terdaftar. Silakan pindah ke tab Masuk untuk login.'
        };
      }

      if (data.session && data.user) {
        localStorage.removeItem('movanime_demo_user');
        await fetchUserProfile(data.user);
        return { success: true, needsEmailConfirmation: false };
      }

      if (data.user && !data.session) {
        return { success: true, needsEmailConfirmation: true };
      }

      return { success: false, error: 'Pendaftaran gagal. Silakan coba lagi.' };
    }

    // Demo fallback
    const demoMember: UserProfile = {
      id: 'user-demo-' + Date.now(),
      email: normalizedEmail,
      full_name: cleanName,
      avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(normalizedEmail)}`,
      role: 'user',
      created_at: new Date().toISOString()
    };
    setUser(demoMember);
    localStorage.setItem('movanime_demo_user', JSON.stringify(demoMember));
    return { success: true, needsEmailConfirmation: false };
  };

  const signInWithAdmin = async (email: string, pass: string): Promise<AuthActionResult> => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: pass
      });
      if (error) {
        console.warn('Supabase Auth error:', error.message);
        return {
          success: false,
          error: `Login Supabase gagal: ${translateSupabaseAuthError(error.message)}. Pastikan akun ${email} sudah dibuat di Authentication > Users di Supabase.`
        };
      }
      if (data.user) {
        localStorage.removeItem('movanime_demo_user');
        await fetchUserProfile(data.user);
        return { success: true };
      }
    }

    if (email === 'admin@gmail.com' && pass === 'admin1') {
      const adminProfile: UserProfile = {
        id: 'admin-movanime-001',
        email: 'admin@gmail.com',
        full_name: 'Super Admin MovaNime',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
        role: 'admin',
        created_at: new Date().toISOString()
      };
      setUser(adminProfile);
      localStorage.setItem('movanime_demo_user', JSON.stringify(adminProfile));
      return { success: true };
    }

    return {
      success: false,
      error: 'Kredensial tidak valid. Gunakan admin@gmail.com / admin1 untuk akses Admin.'
    };
  };

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem('movanime_demo_user');
  };

  const loginDemoUser = (role: UserRole = 'user') => {
    const demo: UserProfile = {
      id: role === 'admin' ? 'admin-movanime-001' : 'user-demo-' + Math.floor(Math.random() * 1000),
      email: role === 'admin' ? 'admin@gmail.com' : 'pembaca@movanime.id',
      full_name: role === 'admin' ? 'MovaNime Admin' : 'Shadow Reader',
      avatar_url: role === 'admin'
        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
      role,
      created_at: new Date().toISOString()
    };
    setUser(demo);
    localStorage.setItem('movanime_demo_user', JSON.stringify(demo));
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAdmin,
        authError,
        clearAuthError,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signInWithAdmin,
        signOut,
        loginDemoUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
