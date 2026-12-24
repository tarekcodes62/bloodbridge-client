import Link from 'next/link';
import { ShieldAlert, Mail, ArrowLeft, Heart, LockKeyhole } from 'lucide-react';

export default function AccountBlockedPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F7F3ED] px-4 py-12">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 size-80 rounded-full bg-[#641C32]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 size-80 rounded-full bg-[#A8324A]/5 blur-3xl" />

      <div className="relative w-full max-w-lg">
        {/* Brand */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#641C32] text-white">
            <Heart size={21} fill="currentColor" />
          </div>

          <span className="font-heading text-2xl text-[#641C32]">
            BloodBridge
          </span>
        </Link>

        {/* Main Card */}
        <div className="rounded-3xl border border-[#E5DED5] bg-white p-6 text-center shadow-[0_15px_60px_rgba(37,59,59,0.06)] sm:p-10">
          {/* Icon */}
          <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-3xl bg-red-50 text-red-600">
            <ShieldAlert size={40} strokeWidth={1.6} />
          </div>

          {/* Status */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-600">
            <LockKeyhole size={14} />
            Account Restricted
          </div>

          {/* Heading */}
          <h1 className="font-heading text-3xl text-[#253B3B] sm:text-4xl">
            Account Blocked
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#737773]">
            Your BloodBridge account has been blocked by the administrator. You
            currently cannot access your account or use our services.
          </p>

          {/* Information */}
          <div className="mt-8 rounded-2xl border border-[#E5DED5] bg-[#F7F3ED] p-5 text-left">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#641C32]">
                <Mail size={18} />
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[#253B3B]">
                  Need assistance?
                </h2>

                <p className="mt-1 text-sm leading-6 text-[#737773]">
                  If you believe this restriction was made by mistake, please
                  contact the BloodBridge administration team for assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#641C32] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#A8324A]"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <Link
              href="/contact"
              className="flex h-12 items-center justify-center rounded-xl border border-[#E5DED5] px-5 text-sm font-semibold text-[#253B3B] transition-colors hover:bg-[#F7F3ED]"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs text-[#737773]">
          Every Drop Connects a Life.
        </p>
      </div>
    </main>
  );
}
