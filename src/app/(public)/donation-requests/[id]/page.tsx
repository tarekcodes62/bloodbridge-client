'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Droplet,
  HeartHandshake,
  Hospital,
  MapPin,
  MapPinned,
  UserRound,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

import { apiRequest } from '@/lib/api/api-client';
import { authClient } from '@/lib/auth/auth-client';
import { DONATION_STATUS_LABELS } from '@/lib/constants';

import type { DonationRequest } from '@/types/donation-request';
import type { ApiResponse } from '@/types/api';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Reveal } from '@/components/shared/reveal';

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('en-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function DonationRequestDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const requestId = params.id;

  const { data: session, isPending: isSessionPending } =
    authClient.useSession();

  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDonateDialogOpen, setIsDonateDialogOpen] = useState(false);
  const [isDonating, setIsDonating] = useState(false);

  // Fetch donation request without updating component state.
  const fetchRequest = useCallback(async (): Promise<DonationRequest> => {
    const response = await apiRequest<ApiResponse<DonationRequest>>(
      `/donation-requests/${requestId}`,
      { method: 'GET' },
    );

    return response.data;
  }, [requestId]);

  // Load donation request after authentication is confirmed.
  useEffect(() => {
    if (isSessionPending) return;

    if (!session?.user) {
      router.replace('/login');
      return;
    }

    let isActive = true;

    const loadRequest = async () => {
      try {
        const data = await fetchRequest();

        if (isActive) {
          setRequest(data);
        }
      } catch (error) {
        if (isActive) {
          toast.error(
            error instanceof Error
              ? error.message
              : 'Unable to load donation request.',
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadRequest();

    return () => {
      isActive = false;
    };
  }, [session, isSessionPending, router, fetchRequest]);

  // Confirm donation.
  const handleDonate = async () => {
    if (!session?.user) {
      router.push('/login');
      return;
    }

    try {
      setIsDonating(true);

      await apiRequest<ApiResponse<DonationRequest>>(
        `/donation-requests/${requestId}/respond`,
        { method: 'PATCH' },
      );

      const updatedRequest = await fetchRequest();
      setRequest(updatedRequest);

      setIsDonateDialogOpen(false);

      toast.success('Thank you! You are now connected with this request.');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to confirm your donation.',
      );
    } finally {
      setIsDonating(false);
    }
  };

  // Loading state.
  if (isSessionPending || isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F3ED]">
        <div className="text-center">
          <Loader2 className="mx-auto animate-spin text-[#641C32]" size={34} />
          <p className="mt-3 text-sm text-[#737773]">
            Loading donation request...
          </p>
        </div>
      </div>
    );
  }

  if (!session?.user) return null;

  // Request not found state.
  if (!request) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F3ED] px-4">
        <Reveal>
          <div className="text-center">
            <h2 className="font-heading text-3xl text-[#641C32]">
              Request not found
            </h2>

            <p className="mt-3 text-sm text-[#737773]">
              This donation request may no longer be available.
            </p>

            <Link href="/donation-requests">
              <Button className="mt-6 rounded-full bg-[#641C32] text-white">
                <ArrowLeft size={16} />
                Back to requests
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  const isOwnRequest = request.requesterId === session.user.id;
  const canDonate = request.status === 'pending' && !isOwnRequest;

  const information = [
    {
      label: 'Recipient',
      value: request.recipientName,
      icon: UserRound,
    },
    {
      label: 'Blood group',
      value: request.bloodGroup,
      icon: Droplet,
    },
    {
      label: 'District',
      value: request.recipientDistrict,
      icon: MapPin,
    },
    {
      label: 'Upazila',
      value: request.recipientUpazila,
      icon: MapPinned,
    },
    {
      label: 'Hospital',
      value: request.hospitalName,
      icon: Hospital,
    },
    {
      label: 'Full address',
      value: request.fullAddress,
      icon: MapPin,
    },
    {
      label: 'Donation date',
      value: formatDate(request.donationDate),
      icon: CalendarDays,
    },
    {
      label: 'Donation time',
      value: request.donationTime,
      icon: Clock3,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3ED] px-4 py-10 sm:px-6 sm:py-14">
      <div className="container-custom mx-auto max-w-5xl">
        <Reveal>
          <Link
            href="/donation-requests"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#641C32] hover:text-[#A8324A]"
          >
            <ArrowLeft size={17} />
            Back to donation requests
          </Link>
        </Reveal>

        {/* Page Header */}
        <Reveal delay={0.1}>
          <div className="mb-8 rounded-3xl bg-[#641C32] p-6 text-white sm:p-9">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C9B5]">
                  Donation request details
                </p>

                <h1 className="mt-3 font-heading text-3xl sm:text-4xl">
                  Help save a life.
                </h1>

                <p className="mt-3 text-sm text-white/75">
                  Your willingness to donate can make a real difference.
                </p>
              </div>

              <div className="flex size-24 shrink-0 items-center justify-center rounded-3xl bg-white/10">
                <span className="font-heading text-4xl text-[#E8C9B5]">
                  {request.bloodGroup}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Request Information */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <Reveal delay={0.15}>
            <Card className="h-full rounded-3xl border-[#E5DED5] shadow-sm">
              <CardHeader className="border-b border-[#E5DED5] px-6 py-5 sm:px-8">
                <CardTitle className="font-heading text-2xl text-[#253B3B]">
                  Request information
                </CardTitle>
              </CardHeader>

              <CardContent className="grid grid-cols-1 gap-7 p-6 sm:grid-cols-2 sm:p-8">
                {information.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal
                      key={item.label}
                      delay={index * 0.06}
                      className="min-w-0"
                    >
                      <div className="flex min-w-0 gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F8E9E9] text-[#A8324A]">
                          <Icon size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs text-[#737773]">{item.label}</p>

                          <p className="mt-1 wrap-break-word text-sm font-semibold text-[#253B3B]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}

                <Reveal className="sm:col-span-2" delay={0.2}>
                  <div>
                    <p className="text-xs text-[#737773]">Request message</p>

                    <p className="mt-2 rounded-2xl bg-[#F7F3ED] p-4 text-sm leading-7 text-[#253B3B]">
                      {request.requestMessage}
                    </p>
                  </div>
                </Reveal>
              </CardContent>
            </Card>
          </Reveal>

          {/* Request Status */}
          <div className="space-y-5">
            <Reveal delay={0.2}>
              <Card className="rounded-3xl border-[#E5DED5] shadow-sm">
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#737773]">
                    Request status
                  </p>

                  <span className="mt-3 inline-flex rounded-full bg-[#FFF3E8] px-4 py-2 text-sm font-semibold text-[#9A5B24]">
                    {DONATION_STATUS_LABELS[request.status]}
                  </span>

                  <div className="my-5 h-px bg-[#E5DED5]" />

                  <p className="text-xs text-[#737773]">Requested by</p>

                  <p className="mt-2 font-semibold text-[#253B3B]">
                    {request.requesterName}
                  </p>

                  {request.status === 'inprogress' && request.donorName && (
                    <div className="mt-5">
                      <p className="text-xs text-[#737773]">Donor</p>

                      <p className="mt-2 font-semibold text-[#253B3B]">
                        {request.donorName}
                      </p>
                    </div>
                  )}

                  {canDonate && (
                    <Button
                      onClick={() => setIsDonateDialogOpen(true)}
                      className="mt-6 h-12 w-full rounded-full bg-[#641C32] font-semibold text-white hover:bg-[#A8324A]"
                    >
                      <HeartHandshake size={18} />
                      Donate now
                    </Button>
                  )}

                  {isOwnRequest && (
                    <p className="mt-5 text-sm leading-6 text-[#737773]">
                      You cannot donate to your own donation request.
                    </p>
                  )}

                  {!canDonate && !isOwnRequest && (
                    <p className="mt-5 text-sm leading-6 text-[#737773]">
                      This request is no longer accepting donors.
                    </p>
                  )}
                </CardContent>
              </Card>
            </Reveal>

            {/* Donation Note */}
            <Reveal delay={0.3}>
              <div className="rounded-2xl border border-[#D9B99B] bg-[#FDF9F4] p-5">
                <div className="flex items-center gap-2 text-[#641C32]">
                  <HeartHandshake size={19} />
                  <p className="text-sm font-semibold">
                    Every donation matters
                  </p>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#737773]">
                  Please make sure you are eligible and healthy before donating
                  blood.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Donation Confirmation Dialog */}
      <Dialog open={isDonateDialogOpen} onOpenChange={setIsDonateDialogOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-2xl">
          <Reveal>
            <div>
              <DialogHeader>
                <DialogTitle className="font-heading text-2xl text-[#641C32]">
                  Confirm your donation
                </DialogTitle>

                <DialogDescription>
                  Please confirm your details before responding to this request.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-3">
                <div className="rounded-xl bg-[#F7F3ED] p-4">
                  <p className="text-xs text-[#737773]">Donor name</p>

                  <p className="mt-1 font-semibold text-[#253B3B]">
                    {session.user.name}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F3ED] p-4">
                  <p className="text-xs text-[#737773]">Donor email</p>

                  <p className="mt-1 break-all font-semibold text-[#253B3B]">
                    {session.user.email}
                  </p>
                </div>

                <p className="text-sm leading-6 text-[#737773]">
                  By confirming, you agree to respond as a donor for this blood
                  donation request.
                </p>
              </div>

              <DialogFooter className="flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isDonating}
                  onClick={() => setIsDonateDialogOpen(false)}
                  className="rounded-full"
                >
                  Cancel
                </Button>

                <Button
                  type="button"
                  disabled={isDonating}
                  onClick={handleDonate}
                  className="rounded-full bg-[#641C32] text-white hover:bg-[#A8324A]"
                >
                  {isDonating ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    'Confirm donation'
                  )}
                </Button>
              </DialogFooter>
            </div>
          </Reveal>
        </DialogContent>
      </Dialog>
    </div>
  );
}
