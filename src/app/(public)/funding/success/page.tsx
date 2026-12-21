'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { apiRequest } from '@/lib/api/api-client';
import { toast } from 'sonner';

type VerificationResponse = {
  success: boolean;
  message: string;
  data: {
    funding: unknown;
  };
};

export default function FundingSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const router = useRouter();

  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>(
    'loading',
  );

  useEffect(() => {
    let active = true;

    const verifyPayment = async () => {
      if (!sessionId) {
        setStatus('failed');
        return;
      }

      try {
        const result = await apiRequest<VerificationResponse>(
          '/payments/verify-session',
          {
            method: 'POST',
            body: JSON.stringify({ sessionId }),
          },
        );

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
    <main className="container-custom section-spacing flex min-h-[65vh] items-center justify-center">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        {status === 'loading' && (
          <>
            <Loader2 className="mx-auto mb-5 size-14 animate-spin text-primary" />
            <h1 className="font-heading text-3xl">Verifying Your Payment</h1>
            <p className="mt-3 text-muted-foreground">
              Please wait while we verify your funding transaction.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="mx-auto mb-5 size-14 text-green-600" />
            <h1 className="font-heading text-3xl">
              Thank You for Your Support!
            </h1>
            <p className="mt-3 text-muted-foreground">
              Your payment has been verified and your funding record has been
              saved successfully.
            </p>
            <Button className="mt-6" onClick={() => router.push('/funding')}>
              View Funding Records
            </Button>
          </>
        )}

        {status === 'failed' && (
          <>
            <XCircle className="mx-auto mb-5 size-14 text-destructive" />
            <h1 className="font-heading text-3xl">Verification Failed</h1>
            <p className="mt-3 text-muted-foreground">
              We could not verify your payment. Please check your funding
              records before trying again.
            </p>
            <Button className="mt-6" onClick={() => router.push('/funding')}>
              Back to Funding
            </Button>
          </>
        )}
      </div>
    </main>
  );
}
