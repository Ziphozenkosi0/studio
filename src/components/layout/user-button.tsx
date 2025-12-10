import { Avatar, AvatarFallback } from '../ui/avatar';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '../ui/sidebar';

export function UserButton() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="User Profile">
            <Avatar className="h-7 w-7">
                <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <span>Student</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
