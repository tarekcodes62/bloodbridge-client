'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Droplet,
  PlusCircle,
  ClipboardList,
  Wallet,
  UserRound,
  LogOut,
  X,
  HeartHandshake,
} from 'lucide-react';
import { toast } from 'sonner';

import { authClient } from '@/lib/auth/auth-client';
import { Button } from '@/components/ui/button';

type UserRole = 'admin' | 'donor' | 'volunteer';

interface DashboardSidebarProps {
  role: UserRole;
  open: boolean;
  onClose: () => void;
}

const navigationByRole: Record<
  UserRole,
  { label: string; href: string; icon: React.ElementType }[]
> = {
  donor: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    {
      label: 'My Donation Requests',
      href: '/dashboard/my-donation-requests',
      icon: ClipboardList,
    },
    {
      label: 'Create Request',
      href: '/dashboard/create-donation-request',
      icon: PlusCircle,
    },
    { label: 'My Profile', href: '/dashboard/profile', icon: UserRound },
  ],
  admin: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'All Users', href: '/dashboard/all-users', icon: Users },
    {
      label: 'All Blood Requests',
      href: '/dashboard/all-blood-donation-request',
      icon: ClipboardList,
    },
    { label: 'Funding', href: '/funding', icon: Wallet },
    { label: 'My Profile', href: '/dashboard/profile', icon: UserRound },
  ],
  volunteer: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    {
      label: 'All Blood Requests',
      href: '/dashboard/all-blood-donation-request',
      icon: ClipboardList,
    },
    { label: 'My Profile', href: '/dashboard/profile', icon: UserRound },
  ],
};

export function DashboardSidebar({
  role,
  open,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navigation = navigationByRole[role];

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      toast.success('Logged out successfully.');
      router.replace('/login');
    } catch {
      toast.error('Unable to logout. Please try again.');
    }
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E5DED5] bg-white transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-[#E5DED5] px-6">
          <Link href="/" onClick={onClose} className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#641C32] text-white">
              <Droplet className="h-6 w-6 fill-current" />
            </div>

            <div>
              <h2 className="font-heading text-2xl text-[#641C32]">
                BloodBridge
              </h2>
              <p className="text-[10px] tracking-[0.15em] text-[#737773]">
                EVERY DROP CONNECTS A LIFE
              </p>
            </div>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A8324A]">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map(item => {
              const Icon = item.icon;

              const isActive =
                item.href === '/dashboard'
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#641C32] text-white shadow-sm'
                      : 'text-[#737773] hover:bg-[#F7F3ED] hover:text-[#641C32]'
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="my-7 border-t border-[#E5DED5]" />

          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[#737773] transition hover:bg-[#F7F3ED] hover:text-[#641C32]"
          >
            <HeartHandshake className="h-5 w-5" />
            Visit Website
          </Link>
        </div>

        {/* Logout */}
        <div className="border-t border-[#E5DED5] p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[#A8324A] transition hover:bg-[#F7F3ED]"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
