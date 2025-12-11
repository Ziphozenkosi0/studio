'use client';

import { Book, Home, MessageSquare, Newspaper, Upload } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '../ui/sidebar';

const navItems = [
  { href: '/chat', icon: <MessageSquare />, label: 'AI Tutor' },
  { href: '/summarize', icon: <Newspaper />, label: 'Summarizer' },
  { href: '/flashcards', icon: <Book />, label: 'Flashcards' },
  { href: '/upload', icon: <Upload />, label: 'Upload Document' },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === '/'}
            tooltip="Home"
          >
            <Link href="/">
              <Home />
              <span>Home</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
            tooltip={item.label}
          >
            <Link href={item.href}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
