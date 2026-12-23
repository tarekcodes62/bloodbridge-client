'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  Droplet,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Donation Requests', href: '/donation-requests' },
  { label: 'Find Donors', href: '/search' },
  { label: 'Funding', href: '/funding' },
  { label: 'Become a Donor', href: '/register' },
];

const supportEmail = 'bloodbridge.support@gmail.com';
const contactNumber = '+8801XXXXXXXXX';

export function Footer() {
  const pathname = usePathname();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-[#253B3B] text-[#F7F3ED]">
      <div className="container-custom py-14 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                });
              }}
              className="inline-flex items-center gap-2"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-[#A8324A]">
                <Droplet className="size-5 fill-current" />
              </span>

              <span className="font-heading text-2xl">BloodBridge</span>
            </Link>

            <h2 className="mt-7 max-w-lg font-heading text-3xl leading-tight md:text-4xl">
              A small act of kindness can become someone&apos;s second chance.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#D9B99B]">
              Connecting blood donors with people in need. Together, we can make
              every drop count.
            </p>

            <Link
              href="/register"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#A8324A] px-6 py-3 text-sm font-semibold transition hover:bg-[#8E293F]"
            >
              Join as a donor
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#D9B99B]">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={link.href === '/' ? handleHomeClick : undefined}
                    className="text-sm text-[#F7F3ED]/75 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#D9B99B]">
              Support & Contact
            </h3>

            <div className="space-y-5">
              {/* Email */}
              <a
                href={`mailto:${supportEmail}`}
                className="group flex items-start gap-3"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#D9B99B] transition group-hover:bg-[#A8324A] group-hover:text-white">
                  <Mail className="size-4" />
                </span>

                <span>
                  <span className="block text-xs text-[#D9B99B]">Email us</span>

                  <span className="mt-1 block break-all text-sm text-[#F7F3ED]/85 transition group-hover:text-white">
                    {supportEmail}
                  </span>
                </span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${contactNumber}`}
                className="group flex items-start gap-3"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#D9B99B] transition group-hover:bg-[#A8324A] group-hover:text-white">
                  <Phone className="size-4" />
                </span>

                <span>
                  <span className="block text-xs text-[#D9B99B]">Call us</span>

                  <span className="mt-1 block text-sm text-[#F7F3ED]/85 transition group-hover:text-white">
                    {contactNumber}
                  </span>
                </span>
              </a>

              {/* Help */}
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#D9B99B]">
                  <MessageCircle className="size-4" />
                </span>

                <span>
                  <span className="block text-xs text-[#D9B99B]">
                    Need help?
                  </span>

                  <span className="mt-1 block text-sm text-[#F7F3ED]/85">
                    We&apos;re here to support you.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#F7F3ED]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#F7F3ED]/60">
            © {new Date().getFullYear()} BloodBridge. Every Drop Connects a
            Life.
          </p>

          <p className="text-xs text-[#D9B99B]">
            Made with care, for humanity.
          </p>
        </div>
      </div>
    </footer>
  );
}
