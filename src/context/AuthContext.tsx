import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { UserProfile, UserRole } from '../types/manhwa.types';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithAdmin: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  loginDemoUser: (role?: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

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

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setIsLoading(false);
      return;
    }

    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          await fetchUserProfile(session.user.id, session.user.email || '');
        } else {
          setUser(null);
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
        await fetchUserProfile(session.user.id, session.user.email || '');
      } else {
        if (event === 'SIGNED_OUT') {
          setUser(null);
          localStorage.removeItem('movanime_demo_user');
        }
      }
      setIsLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId: string, email: string) => {
    try {
      const { data, error } = await (supabase.from('profiles') as any)
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !data) {
        const isDefaultAdmin = email.toLowerCase() === 'admin@gmail.com';
        setUser({
          id: userId,
          email,
          full_name: email.split('@')[0],
          avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${userId}`,
          role: isDefaultAdmin ? 'admin' : 'user',
          created_at: new Date().toISOString()
        });
      } else {
        const row = data as any;
        setUser({
          id: row.id,
          email: row.email,
          full_name: row.full_name || row.email.split('@')[0],
          avatar_url: row.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${row.id}`,
          role: row.role as UserRole,
          created_at: row.created_at
        });
      }
    } catch (err) {
      console.error('Fetch profile error:', err);
    }
  };

  const signInWithGoogle = async () => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      if (error) {
        console.error('Google OAuth error:', error);
        throw error;
      }
    } else {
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
    }
  };

  const signInWithAdmin = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    // 1. Authenticate with real Supabase Auth first when configured
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pass
      });
      if (error) {
        console.warn('Supabase Auth error:', error.message);
        return { 
          success: false, 
          error: `Login Supabase gagal: ${error.message}. Pastikan akun ${email} sudah dibuat di Authentication > Users di Supabase.` 
        };
      }
      if (data.user) {
        await fetchUserProfile(data.user.id, data.user.email || '');
        return { success: true };
      }
    }

    // 2. Demo fallback when Supabase credentials are not yet configured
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
        signInWithGoogle,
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
