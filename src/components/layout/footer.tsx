import Link from 'next/link';
import { ArrowUpRight, Droplet } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Donation Requests', href: '/donation-requests' },
  { label: 'Find Donors', href: '/search' },
  { label: 'Funding', href: '/funding' },
  { label: 'Login', href: '/login' },
  { label: 'Become a Donor', href: '/register' },
];

export function Footer() {
  return (
    <footer className="bg-[#253B3B] text-[#F7F3ED]">
      <div className="container-custom py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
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

          <div className="md:justify-self-end">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#D9B99B]">
              Explore BloodBridge
            </h3>

            <ul className="space-y-4">
              {footerLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F7F3ED]/80 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#F7F3ED]/15 pt-6">
          <p className="text-xs text-[#F7F3ED]/60">
            © {new Date().getFullYear()} BloodBridge. Every Drop Connects a
            Life.
          </p>
        </div>
      </div>
    </footer>
  );
}
