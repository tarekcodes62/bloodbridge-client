import type { ReactNode } from 'react';
import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { requireDashboardUser } from '@/lib/auth/auth-session';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  await requireDashboardUser();

  return <DashboardShell>{children}</DashboardShell>;
}
