'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Settings,
  UserCircle,
  Upload,
  History,
  BookOpen,
  GraduationCap,
  Bot,
} from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

type NavItem = {
  href: string;
  icon: React.ReactNode;
  label: string;
};

const getNavItems = (role: string): NavItem[] => {
  const baseItems = [
    { href: `/${role}`, icon: <LayoutDashboard />, label: 'Dashboard' },
  ];

  switch (role) {
    case 'admin':
      return [
        ...baseItems,
        { href: '/admin/users', icon: <Users />, label: 'User Management' },
        { href: '/admin/settings', icon: <Settings />, label: 'Settings' },
        { href: '/admin/profile', icon: <UserCircle />, label: 'Profile' },
      ];
    case 'teacher':
      return [
        ...baseItems,
        { href: '/teacher/upload', icon: <Upload />, label: 'Upload Sheets' },
        { href: '/teacher/history', icon: <History />, label: 'History' },
        { href: '/teacher/settings', icon: <Settings />, label: 'Settings' },
        { href: '/teacher/profile', icon: <UserCircle />, label: 'Profile' },
      ];
    case 'student':
      return [
        ...baseItems,
        { href: '/student/courses', icon: <BookOpen />, label: 'Courses' },
        { href: '/student/grades', icon: <GraduationCap />, label: 'Grades' },
        { href: '/student/chatbot', icon: <Bot />, label: 'Chatbot' },
        { href: '/student/settings', icon: <Settings />, label: 'Settings' },
        { href: '/student/profile', icon: <UserCircle />, label: 'Profile' },
      ];
    default:
      return [];
  }
};

export function DashboardNav({ role }: { role: string }) {
  const pathname = usePathname();
  const navItems = getNavItems(role);

  return (
    <nav className="flex-1 overflow-y-auto">
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                <a>
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
