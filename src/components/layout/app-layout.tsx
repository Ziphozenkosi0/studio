import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from '../ui/sidebar';
import { SidebarNav } from './sidebar-nav';
import { UserButton } from './user-button';
import { Logo } from '../shared/logo';
import { Card, CardContent } from '../ui/card';

export function AppLayout({ children }: { children: React.ReactNode }) {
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
