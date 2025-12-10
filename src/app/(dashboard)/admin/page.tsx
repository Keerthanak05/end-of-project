'use client';

import { UserManagement } from '@/components/admin/user-management';
import { useEffect, useState } from 'react';

export default function AdminDashboardPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">User Management</h2>
      <p className="text-muted-foreground">
        Here you can manage all users in the system.
      </p>
      {isClient && <UserManagement />}
    </div>
  );
}