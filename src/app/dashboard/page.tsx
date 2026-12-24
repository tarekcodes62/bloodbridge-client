import { AdminDashboardHome } from '@/components/dashboard/admin-dashboard-home';
import { DonorDashboardHome } from '@/components/dashboard/donor-dashboard-home';
import { requireDashboardUser } from '@/lib/auth/auth-session';

export default async function DashboardPage() {
  const user = await requireDashboardUser();

  if (user.role === 'admin' || user.role === 'volunteer') {
    return <AdminDashboardHome name={user.name} role={user.role} />;
  }

  if (user.role === 'donor') {
    return <DonorDashboardHome name={user.name} />;
  }

  return null;
}
