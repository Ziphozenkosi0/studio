'use client';
import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { UserButton } from '@/components/layout/user-button';
import { Logo } from '@/components/shared/logo';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/lib/supabase/use-auth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      const redirectTo = pathname ? `?redirect_to=${pathname}` : '';
      router.push(`/login${redirectTo}`);
    }
  }, [user, loading, router, pathname]);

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
