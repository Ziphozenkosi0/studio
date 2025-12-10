'use client';

import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider, initializeFirebase } from '@/firebase';
import { FirebaseConfigBlocker } from '@/components/firebase/firebase-config-blocker';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isConfigValid } = initializeFirebase();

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
        <FirebaseConfigBlocker isConfigValid={isConfigValid}>
          <FirebaseClientProvider>
            {children}
            <Toaster />
          </FirebaseClientProvider>
        </FirebaseConfigBlocker>
      </body>
    </html>
  );
}
