'use client';

import Link from 'next/link';
import { ArrowLeft, HeartHandshake, XCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function FundingCancelPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F7F3ED] px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-[#E5DED5] bg-white p-7 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#FCEBEC]">
          <XCircle className="size-11 text-[#A8324A]" />
        </div>

        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[#A8324A]">
          Payment cancelled
        </p>

        <h1 className="mt-3 font-heading text-3xl text-[#253B3B] sm:text-4xl">
          No worries!
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#737773]">
          Your payment process was cancelled. No funding contribution has been
          recorded from this cancelled checkout. You can return and try again
          whenever you are ready.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Button className="h-12 rounded-xl bg-[#641C32] text-white hover:bg-[#A8324A]">
            <Link href="/funding" className="flex items-center">
              <HeartHandshake className="mr-2 size-4" />
              Try Again
            </Link>
          </Button>

          <Button
            variant="outline"
            className="h-12 rounded-xl border-[#E5DED5] text-[#253B3B]"
          >
            <Link href="/" className="flex items-center">
              <ArrowLeft className="mr-2 size-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
