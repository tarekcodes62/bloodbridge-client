import Link from 'next/link';
import { ArrowLeft, Droplet, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F7F3ED] px-6 py-16">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#D9B99B]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#A8324A]/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-xl text-center">
        {/* Brand */}
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-[#641C32]"
        >
          <Droplet className="h-7 w-7 fill-[#A8324A] text-[#A8324A]" />
          <span className="text-xl font-bold tracking-tight">BloodBridge</span>
        </Link>

        {/* Error illustration */}
        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center rounded-full border border-[#D9B99B]/60 bg-white/70 shadow-sm">
          <SearchX className="h-16 w-16 text-[#A8324A]" />
          <span className="absolute -right-3 -top-3 rounded-full bg-[#641C32] px-4 py-2 text-sm font-bold text-white">
            404
          </span>
        </div>

        {/* Message */}
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#A8324A]">
          Page not found
        </p>

        <h1 className="font-(--font-heading) text-4xl leading-tight text-[#253B3B] sm:text-5xl">
          This page seems to be missing.
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#737773]">
          The page you are looking for may have been moved, removed, or the link
          might be incorrect. Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#641C32] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A8324A] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/donation-requests"
            className="inline-flex w-full items-center justify-center rounded-full border border-[#D9B99B] px-7 py-3.5 text-sm font-semibold text-[#641C32] transition-colors hover:bg-white sm:w-auto"
          >
            Explore Donation Requests
          </Link>
        </div>

        <p className="mt-14 text-sm text-[#737773]">
          Every Drop Connects a Life.
        </p>
      </div>
    </main>
  );
}
