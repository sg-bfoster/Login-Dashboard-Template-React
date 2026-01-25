import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../config/supabase';

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  signIn: (email: string, password: string) => ReturnType<
    typeof supabase.auth.signInWithPassword
  >;
  signOut: () => ReturnType<typeof supabase.auth.signOut>;
  initialize: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialized, setInitialized] = useState(false);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        setUser(session?.user ?? null);
      })
      .catch(() => setUser(null))
      .finally(() => setInitialized(true));

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const result = await supabase.auth.signInWithPassword({ email, password });
    if (!result.error && result.data?.session) {
      setUser(result.data.session.user);
    }
    return result;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    return supabase.auth.signOut().catch(() => ({ error: null }));
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isInitialized,
    signIn,
    signOut,
    initialize: () =>
      supabase.auth.getSession().then(({ data: { session } }) => setUser(session?.user ?? null)),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- useAuth is a hook, not a component
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
