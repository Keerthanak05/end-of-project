import { UserManagement } from '@/components/admin/user-management';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">User Management</h2>
      <p className="text-muted-foreground">
        Here you can manage all users in the system.
      </p>
      <UserManagement />
    </div>
  );
}
