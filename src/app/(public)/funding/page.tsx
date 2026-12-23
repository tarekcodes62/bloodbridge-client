'use client';

import { useEffect, useState } from 'react';
import { Heart, HeartHandshake, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

import FundingTable from '@/components/funding/funding-table';
import { apiRequest } from '@/lib/api/api-client';
import { Reveal } from '@/components/shared/reveal';

import type { Funding } from '@/types/funding';
import type { ApiResponse, Pagination } from '@/types/api';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface FundingListData {
  fundings: Funding[];
  pagination: Pagination;
}

interface CheckoutData {
  url?: string;
  checkoutUrl?: string;
}

export default function FundingPage() {
  const [fundings, setFundings] = useState<Funding[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    let active = true;

    const loadFundings = async () => {
      try {
        const response = await apiRequest<ApiResponse<FundingListData>>(
          '/funding?page=1&limit=50',
          { method: 'GET' },
        );

        if (active) {
          setFundings(response.data.fundings ?? []);
        }
      } catch (error) {
        if (active) {
          toast.error(
            error instanceof Error
              ? error.message
              : 'Unable to load funding records.',
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void loadFundings();

    return () => {
      active = false;
    };
  }, []);

  const handlePayment = async () => {
    const parsedAmount = Number(amount);

    if (!amount.trim() || !Number.isInteger(parsedAmount)) {
      toast.error('Please enter a valid whole amount.');
      return;
    }

    if (parsedAmount < 1 || parsedAmount > 1000000) {
      toast.error('Amount must be between ৳1 and ৳1,000,000.');
      return;
    }

    setIsPaying(true);

    try {
      const response = await apiRequest<ApiResponse<CheckoutData>>(
        '/payments/create-checkout-session',
        {
          method: 'POST',
          body: JSON.stringify({ amount: parsedAmount }),
        },
      );

      const checkoutUrl = response.data.url ?? response.data.checkoutUrl;

      if (!checkoutUrl) {
        throw new Error('Stripe Checkout URL was not returned.');
      }

      window.location.assign(checkoutUrl);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to start payment. Please try again.',
      );

      setIsPaying(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F3ED]">
      {/* Hero */}
      <section className="bg-[#641C32] px-4 py-16 text-white sm:py-20">
        <Reveal>
          <div className="container-custom mx-auto max-w-5xl text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white/10">
              <HeartHandshake className="size-7 text-[#D9B99B]" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#D9B99B]">
              Support the mission
            </p>

            <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
              Every contribution
              <br className="hidden sm:block" /> makes a difference.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              Your support helps BloodBridge connect people, raise awareness,
              and build a stronger blood donation community.
            </p>

            <Button
              onClick={() => setIsDialogOpen(true)}
              className="mt-8 h-12 rounded-xl bg-[#D9B99B] px-7 font-semibold text-[#641C32] hover:bg-white"
            >
              <Heart className="mr-2 size-4" />
              Give Fund
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Funding Records */}
      <section className="container-custom mx-auto max-w-5xl px-4 py-16 sm:py-20">
        <Reveal>
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#A8324A]">
              Community Support
            </p>

            <h2 className="mt-2 font-heading text-3xl text-[#253B3B] sm:text-4xl">
              Funding Contributions
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#737773]">
              Every contribution represents someone who believes in helping
              others. Thank you to everyone supporting our mission.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {isLoading ? (
            <div className="flex flex-col items-center py-16">
              <Loader2 className="size-8 animate-spin text-[#641C32]" />
              <p className="mt-4 text-sm text-[#737773]">
                Loading funding records...
              </p>
            </div>
          ) : (
            <FundingTable fundings={fundings} />
          )}
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E5DED5] bg-white p-4">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#641C32]" />
            <p className="text-xs leading-6 text-[#737773]">
              Payments are securely processed through Stripe. A funding
              contribution is recorded after successful payment verification.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Payment Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[calc(100%-2rem)] rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-[#253B3B]">
              Support BloodBridge
            </DialogTitle>

            <DialogDescription className="text-[#737773]">
              Enter the amount you would like to contribute.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 pt-3">
            <div className="space-y-2">
              <label
                htmlFor="funding-amount"
                className="text-sm font-semibold text-[#253B3B]"
              >
                Funding Amount (BDT)
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#641C32]">
                  ৳
                </span>

                <Input
                  id="funding-amount"
                  type="number"
                  min="65"
                  max="1000000"
                  step="1"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={event => setAmount(event.target.value)}
                  className="h-12 border-[#E5DED5] pl-9"
                  disabled={isPaying}
                />
              </div>

              <p className="text-xs text-[#737773]">
                Minimum ৳65 · Maximum ৳1,000,000
              </p>
            </div>

            <Button
              onClick={handlePayment}
              disabled={isPaying}
              className="h-12 w-full rounded-xl bg-[#641C32] font-semibold text-white hover:bg-[#A8324A]"
            >
              {isPaying ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Redirecting...
                </>
              ) : (
                'Continue to Secure Payment'
              )}
            </Button>

            <p className="text-center text-xs text-[#737773]">
              You will be redirected to Stripe Checkout.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
