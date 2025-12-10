'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { DashboardNav } from '@/components/dashboard-nav';
import { UserMenu } from '@/components/user-menu';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const role = pathname.split('/')[1] || '';
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getRoleDisplayName = (role: string) => {
    if (!role) return '';
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2 p-2">
            <GraduationCap className="size-6 text-primary" />
            <span className="text-lg font-semibold">AutoGrade</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <DashboardNav role={role} />
        </SidebarContent>
        <SidebarFooter className="p-2 border-t">
          {/* Footer content if any */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <SidebarTrigger className="sm:hidden" />
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold capitalize">{getRoleDisplayName(role)} Dashboard</h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {isClient && <UserMenu />}
          </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
