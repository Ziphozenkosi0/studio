'use client';

import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { SupabaseProvider, useSupabase } from '@/lib/supabase/provider';
import { SupabaseConfigBlocker } from '@/components/supabase/supabase-config-blocker';

function AppContent({ children }: { children: React.ReactNode }) {
  const { isConfigured } = useSupabase();

  return (
    <SupabaseConfigBlocker isConfigured={isConfigured}>
      {children}
      <Toaster />
    </SupabaseConfigBlocker>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>AI StudyBuddy</title>
        <meta name="description" content="Your personal AI-powered learning assistant." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Code+Pro&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased min-h-screen')}>
        <SupabaseProvider>
          <AppContent>{children}</AppContent>
        </SupabaseProvider>
      </body>
    </html>
  );
}
