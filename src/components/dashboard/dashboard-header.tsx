'use client';

import { Menu, UserRound } from 'lucide-react';
import Link from 'next/link';

import { authClient } from '@/lib/auth/auth-client';
import { Button } from '@/components/ui/button';

interface DashboardHeaderProps {
  onMenuClick: () => void;
}

type DashboardUser = {
  name: string;
  email: string;
  image?: string | null;
  role?: 'admin' | 'donor' | 'volunteer';
};

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const session = authClient.useSession();
  const user = session.data?.user as DashboardUser | undefined;

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E5DED5] bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="text-[#641C32] lg:hidden"
          aria-label="Open dashboard menu"
        >
          <Menu className="h-6 w-6" />
        </Button>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#A8324A]">
            BloodBridge
          </p>
          <h1 className="font-heading text-lg text-[#253B3B] sm:text-xl">
            Dashboard
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-[#253B3B]">
            {user?.name ?? 'BloodBridge User'}
          </p>
          <p className="text-xs capitalize text-[#737773]">
            {user?.role ?? 'Member'}
          </p>
        </div>

        <Link
          href="/dashboard/profile"
          aria-label="View profile"
          className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#E5DED5] bg-[#F7F3ED] text-[#641C32]"
        >
          {user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name ?? 'Profile'}
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound className="h-5 w-5" />
          )}
        </Link>
      </div>
    </header>
  );
}
