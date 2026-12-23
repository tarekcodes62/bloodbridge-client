'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Heart,
  Loader2,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { apiRequest } from '@/lib/api/api-client';
import { toast } from 'sonner';

type VerificationResponse = {
  success: boolean;
  message: string;
  data: {
    funding: unknown;
  };
};

type PaymentStatus = 'loading' | 'success' | 'failed';

export default function FundingSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [status, setStatus] = useState<PaymentStatus>('loading');

  const verificationRef = useRef<{
    sessionId: string;
    promise: Promise<VerificationResponse>;
  } | null>(null);

  useEffect(() => {
    let active = true;

    const verifyPayment = async () => {
      try {
        if (!sessionId) {
          throw new Error('Payment session information is missing.');
        }

        // Reuse the same verification request for this session.
        if (verificationRef.current?.sessionId !== sessionId) {
          const promise = apiRequest<VerificationResponse>(
            '/payments/verify-session',
            {
              method: 'POST',
              body: JSON.stringify({ sessionId }),
            },
          );

          verificationRef.current = {
            sessionId,
            promise,
          };
        }

        const result = await verificationRef.current.promise;

        if (!result.success) {
          throw new Error(result.message);
        }

        if (active) {
          setStatus('success');
          toast.success('Your funding payment was verified!');
        }
      } catch (error) {
        if (active) {
          setStatus('failed');
          toast.error(
            error instanceof Error
              ? error.message
              : 'Payment verification failed.',
          );
        }
      }
    };

    verifyPayment();

    return () => {
      active = false;
    };
  }, [sessionId]);

  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#F7F3ED] px-4 py-16 sm:px-6">
      <div className="pointer-events-none absolute -left-28 top-10 size-72 rounded-full border border-[#D9B99B]/30" />
      <div className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full border border-[#D9B99B]/30" />

      <div className="relative w-full max-w-2xl">
        <div className="overflow-hidden rounded-[28px] border border-[#E5DED5] bg-white shadow-[0_20px_70px_rgba(37,59,59,0.07)]">
          {/* Brand header */}
          <div className="flex items-center justify-between border-b border-[#E5DED5] px-6 py-5 sm:px-10">
            <Link href="/" className="flex items-center gap-2 text-[#641C32]">
              <Heart className="size-5 fill-[#641C32]" />
              <span className="font-heading text-xl font-bold">
                BloodBridge
              </span>
            </Link>

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#737773]">
              Funding
            </span>
          </div>

          <div className="px-6 py-12 text-center sm:px-12 sm:py-16">
            {status === 'loading' && (
              <div className="mx-auto max-w-md">
                <div className="mx-auto mb-8 flex size-24 items-center justify-center rounded-full bg-[#F7F3ED]">
                  <Loader2 className="size-10 animate-spin text-[#641C32]" />
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A8324A]">
                  Payment Verification
                </p>

                <h1 className="font-heading text-3xl text-[#253B3B] sm:text-4xl">
                  Just a moment...
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#737773]">
                  We are securely verifying your contribution. Please keep this
                  page open for a moment.
                </p>

                <div className="mx-auto mt-8 h-1.5 w-40 overflow-hidden rounded-full bg-[#E5DED5]">
                  <div className="h-full w-1/2 animate-pulse rounded-full bg-[#641C32]" />
                </div>
              </div>
            )}

            {status === 'success' && (
              <div className="mx-auto max-w-md">
                <div className="relative mx-auto mb-8 flex size-28 items-center justify-center rounded-full bg-[#F7F3ED]">
                  <div className="absolute inset-2 rounded-full border border-[#D9B99B]" />
                  <CheckCircle2 className="size-14 text-[#641C32]" />
                  <span className="absolute -right-1 top-1 flex size-9 items-center justify-center rounded-full bg-[#253B3B] text-white">
                    <Check className="size-5" />
                  </span>
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A8324A]">
                  Contribution Confirmed
                </p>

                <h1 className="font-heading text-4xl leading-tight text-[#253B3B] sm:text-5xl">
                  Your kindness
                  <span className="block text-[#641C32]">
                    makes a difference.
                  </span>
                </h1>

                <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#737773] sm:text-base">
                  Your payment has been verified successfully. Thank you for
                  helping us connect donors with people who need blood.
                </p>

                <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E5DED5] bg-[#F7F3ED] p-4 text-left">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#641C32]" />
                  <div>
                    <p className="text-sm font-semibold text-[#253B3B]">
                      Payment verified securely
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#737773]">
                      Your funding record has been saved to BloodBridge.
                    </p>
                  </div>
                </div>

                <Link
                  href="/funding"
                  className="mt-9 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#641C32] px-6 text-sm font-medium text-white transition hover:bg-[#A8324A] sm:w-auto sm:min-w-56"
                >
                  View Funding Records
                  <ArrowRight className="ml-2 size-4" />
                </Link>

                <p className="mt-6 text-xs text-[#737773]">
                  Every Drop Connects a Life.
                </p>
              </div>
            )}

            {status === 'failed' && (
              <div className="mx-auto max-w-md">
                <div className="mx-auto mb-8 flex size-24 items-center justify-center rounded-full bg-[#F7F3ED]">
                  <XCircle className="size-12 text-[#A8324A]" />
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#A8324A]">
                  Verification Unsuccessful
                </p>

                <h1 className="font-heading text-3xl text-[#253B3B] sm:text-4xl">
                  We couldn&apos;t verify your payment.
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#737773]">
                  Your payment status could not be confirmed. Please check your
                  funding records before attempting another payment.
                </p>

                <Link
                  href="/funding"
                  className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#641C32] px-6 text-sm font-medium text-white transition hover:bg-[#A8324A]"
                >
                  Return to Funding
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-[#E5DED5] px-6 py-5 text-center">
            <p className="text-xs tracking-wide text-[#737773]">
              Together, we can make every drop count.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
