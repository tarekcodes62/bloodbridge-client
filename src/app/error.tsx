'use client';

import { AlertTriangle, RefreshCw } from 'lucide-react';
import Link from 'next/link';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F3ED] px-6 py-16">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-[#A8324A]/10">
          <AlertTriangle className="h-10 w-10 text-[#A8324A]" />
        </div>

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#A8324A]">
          Something went wrong
        </p>

        <h1 className="font-[var(--font-heading)] text-4xl leading-tight text-[#253B3B]">
          We couldn&apos;t load this page.
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#737773]">
          An unexpected error occurred. Please try again. If the problem
          continues, return to the homepage.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#641C32] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A8324A]"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#D9B99B] px-7 py-3.5 text-sm font-semibold text-[#641C32] transition-colors hover:bg-white"
          >
            Back to Home
          </Link>
        </div>

        <p className="mt-14 text-sm text-[#737773]">
          BloodBridge — Every Drop Connects a Life.
        </p>
      </div>
    </main>
  );
}
