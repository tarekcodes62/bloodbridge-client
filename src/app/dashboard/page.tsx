'use client';

import { authClient } from '@/lib/auth/auth-client';
import { AdminDashboardHome } from '@/components/dashboard/admin-dashboard-home';
import { DonorDashboardHome } from '@/components/dashboard/donor-dashboard-home';

interface DashboardUser {
  name: string;
  role: 'admin' | 'donor' | 'volunteer';
}

export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="space-y-5">
        <div className="h-40 animate-pulse rounded-2xl bg-[#E5DED5]/60" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map(item => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl bg-[#E5DED5]/60"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="rounded-2xl border border-[#E5DED5] bg-white p-8 text-center">
        <p className="text-[#737773]">
          Please log in to access your dashboard.
        </p>
      </div>
    );
  }

  const user = session.user as typeof session.user & DashboardUser;

  if (user.role === 'admin' || user.role === 'volunteer') {
    return <AdminDashboardHome name={user.name} role={user.role} />;
  }

  if (user.role === 'donor') {
    return <DonorDashboardHome name={user.name} />;
  }

  return (
    <div className="rounded-2xl border border-[#E5DED5] bg-white p-8 text-center">
      <p className="text-[#737773]">
        Your account does not have a supported dashboard role.
      </p>
    </div>
  );
}
