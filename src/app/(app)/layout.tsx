'use client';
import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Logo } from '@/components/shared/logo';
import { Card, CardContent } from '@/components/ui/card';

export default function AppLayout({ children }: { children: React.ReactNode }) {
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
            <div className="mt-auto p-2">
              {/* User button can be re-added here if auth is implemented */}
            </div>
          </CardContent>
        </Card>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
