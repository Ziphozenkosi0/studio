'use client';

import { createContext, useContext } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseBrowserClient, isSupabaseConfigured } from './client';

type SupabaseContextType = {
  supabase: SupabaseClient | null;
  isConfigured: boolean;
};

const SupabaseContext = createContext<SupabaseContextType>({
  supabase: null,
  isConfigured: false,
});

export const SupabaseProvider = ({ children }: { children: React.ReactNode }) => {
  const isConfigured = isSupabaseConfigured();
  const supabase = isConfigured ? getSupabaseBrowserClient() : null;

  return (
    <SupabaseContext.Provider value={{ supabase, isConfigured }}>
      {children}
    </SupabaseContext.Provider>
  );
};

export const useSupabase = () => {
  const context = useContext(SupabaseContext);
  if (context === undefined) {
    throw new Error('useSupabase must be used within a SupabaseProvider');
  }
  return context;
};
