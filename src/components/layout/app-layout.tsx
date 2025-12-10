'use client';
import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from '../ui/sidebar';
import { SidebarNav } from './sidebar-nav';
import { UserButton } from './user-button';
import { Logo } from '../shared/logo';
import { Card, CardContent } from '../ui/card';
import { useAuth as useFirebaseAuth } from '@/firebase/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '../ui/skeleton';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useFirebaseAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Logo />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon">
        <Card className="h-full flex flex-col">
          <CardContent className="p-2 flex flex-col h-full">
            <div className="p-2 flex items-center justify-between">
              <div className="group-data-[collapsible=icon]:hidden">
                <Logo />
              </div>
              <SidebarTrigger />
            </div>
            <div className="flex-1 mt-4">
              <SidebarNav />
            </div>
            <div className="mt-auto">
              <UserButton />
            </div>
          </CardContent>
        </Card>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
