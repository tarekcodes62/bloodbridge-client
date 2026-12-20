'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ArrowRight, HeartHandshake } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default function FundingSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F7F3ED] px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-[#E5DED5] bg-white p-7 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#E8F2E9]">
          <CheckCircle2 className="size-11 text-green-700" />
        </div>

        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[#A8324A]">
          Payment submitted
        </p>

        <h1 className="mt-3 font-heading text-3xl text-[#253B3B] sm:text-4xl">
          Thank you for your support!
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#737773]">
          Your payment has been submitted to Stripe. Your contribution will
          appear in the funding records after our server verifies the payment.
        </p>

        {sessionId && (
          <p className="mt-5 break-all rounded-xl bg-[#F7F3ED] p-3 text-left text-xs text-[#737773]">
            Reference: {sessionId}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3">
          <Button className="h-12 rounded-xl bg-[#641C32] text-white hover:bg-[#A8324A]">
            <Link href="/funding">
              <HeartHandshake className="mr-2 size-4" />
              View Funding Records
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>

          <Button
            variant="outline"
            className="h-12 rounded-xl border-[#E5DED5] text-[#253B3B]"
          >
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
