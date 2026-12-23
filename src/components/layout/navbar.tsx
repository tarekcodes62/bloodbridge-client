'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Droplet,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { authClient } from '@/lib/auth/auth-client';
import Image from 'next/image';
import { toast } from 'sonner';

const navLinks = [
  {
    label: 'Donation Requests',
    href: '/donation-requests',
  },
  {
    label: 'Find Donors',
    href: '/search',
  },
  {
    label: 'Funding',
    href: '/funding',
  },
];

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const { data: session, isPending } = authClient.useSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const user = session?.user;

  const handleLogout = async () => {
    await authClient.signOut();

    setProfileMenuOpen(false);
    setMobileMenuOpen(false);

    toast.success('You have been logged out successfully.');
    router.push('/');
    router.refresh();
  };

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const menuVariants = {
    closed: {
      height: 0,
      opacity: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: 'easeInOut' as const,
      },
    },
    open: {
      height: 'auto',
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.35,
        ease: 'easeOut' as const,
      },
    },
  };

  const itemVariants = {
    closed: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -8,
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5ded5] bg-[#f7f3ed]/95 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-19 items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => {
              setMobileMenuOpen(false);
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              });
            }}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="BloodBridge Home"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#641c32] text-white transition-transform duration-300 group-hover:-rotate-6">
              <Droplet size={23} fill="currentColor" strokeWidth={1.5} />
            </span>

            <span className="font-[family-name:var(--font-heading)] text-[25px] leading-none text-[#641c32]">
              BloodBridge
              <span className="ml-0.5 text-[#a8324a]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? 'text-[#641c32]'
                    : 'text-[#59625e] hover:text-[#a8324a]'
                }`}
              >
                {item.label}

                {isActive(item.href) && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#a8324a]" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden items-center gap-3 lg:flex">
            {isPending ? (
              <div className="h-10 w-28 animate-pulse rounded-full bg-[#eee8e0]" />
            ) : user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-2 rounded-full border border-[#e5ded5] bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#a8324a]"
                  aria-expanded={profileMenuOpen}
                  aria-label="Open user menu"
                >
                  {user.image ? (
                    <Image
                      width={36}
                      height={36}
                      src={user.image}
                      alt={user.name || 'User avatar'}
                      className="size-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-9 items-center justify-center rounded-full bg-[#641c32] text-sm font-bold text-white">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  )}

                  <span className="max-w-24 truncate text-sm font-semibold text-[#253b3b]">
                    {user.name}
                  </span>

                  <ChevronDown
                    size={15}
                    className={`text-[#737773] transition-transform ${
                      profileMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: -8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-[#e5ded5] bg-white p-2 shadow-xl"
                    >
                      <div className="border-b border-[#eee8e0] px-3 py-3">
                        <p className="truncate text-sm font-bold text-[#253b3b]">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-[#737773]">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        href="/dashboard"
                        onClick={() => setProfileMenuOpen(false)}
                        className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#253b3b] hover:bg-[#f7f3ed]"
                      >
                        <LayoutDashboard size={17} />
                        Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#a8324a] hover:bg-[#fbf0f1]"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2.5 text-sm font-bold text-[#641c32] transition hover:text-[#a8324a]"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="rounded-full bg-[#641c32] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#a8324a]"
                >
                  Become a Donor
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex size-10 items-center justify-center rounded-full border border-[#e5ded5] text-[#641c32] transition-colors hover:bg-white lg:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileMenuOpen ? 'close' : 'menu'}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, rotate: -45, scale: 0.8 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.18 }}
              >
                {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        {/* Animated Mobile Navigation */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              key="mobile-navigation"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="overflow-hidden border-t border-[#e5ded5] lg:hidden"
            >
              <div className="py-5">
                <nav className="flex flex-col gap-1">
                  {navLinks.map((item, index) => (
                    <motion.div
                      key={item.href}
                      custom={index}
                      variants={itemVariants}
                      initial="closed"
                      animate="open"
                      transition={{
                        delay: shouldReduceMotion ? 0 : index * 0.06,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                          isActive(item.href)
                            ? 'bg-[#f0e4e5] text-[#641c32]'
                            : 'text-[#59625e] hover:bg-white'
                        }`}
                      >
                        {item.label}

                        {isActive(item.href) && (
                          <span className="size-1.5 rounded-full bg-[#a8324a]" />
                        )}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-4 border-t border-[#e5ded5] pt-4">
                  {isPending ? (
                    <div className="h-10 animate-pulse rounded-lg bg-[#eee8e0]" />
                  ) : user ? (
                    <div className="space-y-2">
                      <motion.div
                        variants={itemVariants}
                        initial="closed"
                        animate="open"
                        className="flex items-center gap-3 px-3 py-2"
                      >
                        <span className="flex size-10 items-center justify-center overflow-hidden rounded-full bg-[#641c32] text-white">
                          {user.image ? (
                            <Image
                              width={40}
                              height={40}
                              src={user.image}
                              alt={user.name || 'User avatar'}
                              className="size-full object-cover"
                            />
                          ) : (
                            user.name?.charAt(0).toUpperCase() || 'U'
                          )}
                        </span>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#253b3b]">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-[#737773]">
                            {user.email}
                          </p>
                        </div>
                      </motion.div>

                      <Link
                        href="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-[#253b3b] transition hover:bg-white"
                      >
                        <LayoutDashboard size={17} />
                        Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-[#a8324a] transition hover:bg-white"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-3 px-2">
                      <Link
                        href="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 rounded-full border border-[#641c32] px-4 py-3 text-center text-sm font-bold text-[#641c32] transition hover:bg-white"
                      >
                        Login
                      </Link>

                      <Link
                        href="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 rounded-full bg-[#641c32] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#a8324a]"
                      >
                        Join as Donor
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
