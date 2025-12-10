'use client';
import { useState, useEffect } from 'react';
import { useSupabase } from './provider';
import type { User, SignInWithPasswordCredentials, SignUpWithPasswordCredentials } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
  const { supabase } = useSupabase();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function getUser() {
      if (!supabase) {
          setLoading(false);
          return;
      }
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    }

    getUser();

    if (!supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === 'SIGNED_IN') {
        // can redirect here if needed
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, router]);

  const signUpWithEmail = async (email: string, password: string, options?: { [key: string]: any }) => {
    if (!supabase) throw new Error('Supabase client not available');
    const credentials: SignUpWithPasswordCredentials = { email, password, options: {data: options} };
    return supabase.auth.signUp(credentials);
  };

  const signInWithEmail = async (email: string, password: string) => {
    if (!supabase) throw new Error('Supabase client not available');
    const credentials: SignInWithPasswordCredentials = { email, password };
    return supabase.auth.signInWithPassword(credentials);
  };

  const signOut = async () => {
    if (!supabase) throw new Error('Supabase client not available');
    await supabase.auth.signOut();
    setUser(null);
  };

  return {
    user,
    loading,
    signUpWithEmail,
    signInWithEmail,
    signOut,
  };
};
