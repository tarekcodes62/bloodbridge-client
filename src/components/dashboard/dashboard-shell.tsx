'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth/auth-client';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

type UserRole = 'admin' | 'donor' | 'volunteer';

type DashboardUser = {
  role?: UserRole;
};

interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user as DashboardUser | undefined;
  const role = user?.role;

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace('/login');
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3ED]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#E5DED5] border-t-[#641C32]" />
      </div>
    );
  }

  if (!role || !['admin', 'donor', 'volunteer'].includes(role)) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F7F3ED]">
      <DashboardSidebar
        role={role}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-72">
        <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
