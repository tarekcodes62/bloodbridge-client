'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Droplet,
  MapPin,
  MapPinned,
  HeartHandshake,
} from 'lucide-react';
import { toast } from 'sonner';

import { apiRequest } from '@/lib/api/api-client';
import { DONATION_STATUS_LABELS } from '@/lib/constants';

import type { DonationRequest } from '@/types/donation-request';
import type { ApiResponse, Pagination } from '@/types/api';

import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/shared/reveal';

interface DonationRequestList {
  requests: DonationRequest[];
  pagination: Pagination;
}

const ITEMS_PER_PAGE = 10;

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function DonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchDonationRequests = async () => {
      setIsLoading(true);

      try {
        const response = await apiRequest<ApiResponse<DonationRequestList>>(
          `/donation-requests?page=${currentPage}&limit=${ITEMS_PER_PAGE}`,
          {
            method: 'GET',
            authenticated: false,
          },
        );

        if (!isActive) return;

        setRequests(response.data.requests);
        setPagination(response.data.pagination);
      } catch (error) {
        if (!isActive) return;

        toast.error(
          error instanceof Error
            ? error.message
            : 'Unable to load donation requests.',
        );

        setRequests([]);
        setPagination(null);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchDonationRequests();

    return () => {
      isActive = false;
    };
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-[#F7F3ED]">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#641C32] px-4 py-16 text-white sm:px-6 sm:py-20">
        <div className="absolute -right-20 -top-24 size-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 size-80 rounded-full border border-white/10" />

        <div className="container-custom relative mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C9B5]">
                <Droplet size={14} />
                Be someone&apos;s hope
              </span>

              <h1 className="font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
                Every request is
                <span className="block text-[#E8C9B5]">
                  a chance to save a life.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Explore blood donation requests from people who need your help.
                One donation can make a life-changing difference.
              </p>

              <Link href="/search">
                <Button className="mt-8 h-12 rounded-full bg-white px-7 font-semibold text-[#641C32] hover:bg-[#F7F3ED]">
                  Find a donor
                  <ArrowRight size={17} />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Requests */}
      <section className="section-spacing px-4 sm:px-6">
        <div className="container-custom mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
                  Community requests
                </p>

                <h2 className="mt-2 font-heading text-3xl text-[#253B3B] sm:text-4xl">
                  People who need you
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-[#737773]">
                  Browse active requests and discover where your donation could
                  make a difference.
                </p>
              </div>

              {!isLoading && pagination && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DED5] bg-white px-4 py-2 shadow-sm">
                  <span className="size-2 rounded-full bg-[#A8324A]" />
                  <p className="text-sm font-medium text-[#253B3B]">
                    <span className="font-bold text-[#641C32]">
                      {pagination.totalRequests}
                    </span>{' '}
                    pending requests
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Loading */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-72 animate-pulse rounded-2xl border border-[#E5DED5] bg-white"
                />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && requests.length === 0 && (
            <Reveal>
              <div className="rounded-3xl border border-dashed border-[#D9B99B] bg-white px-5 py-16 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#F7F3ED] text-[#A8324A]">
                  <HeartHandshake size={30} />
                </div>

                <h3 className="mt-5 font-heading text-2xl text-[#253B3B]">
                  No pending requests right now
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#737773]">
                  There are currently no active blood donation requests. Please
                  check back later.
                </p>

                <Link href="/search">
                  <Button className="mt-6 rounded-full bg-[#641C32] px-6 text-white hover:bg-[#A8324A]">
                    Search donors
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </Reveal>
          )}

          {/* Request Cards */}
          {!isLoading && requests.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {requests.map((request, index) => (
                <Reveal
                  key={request._id}
                  className="h-full"
                  delay={index * 0.08}
                >
                  <article className="group flex h-full flex-col rounded-2xl border border-[#E5DED5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B99B] hover:shadow-lg sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#737773]">
                          Blood required
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                          <span className="flex size-12 items-center justify-center rounded-xl bg-[#F8E9E9] font-heading text-xl text-[#A8324A]">
                            {request.bloodGroup}
                          </span>

                          <span className="text-sm font-semibold text-[#253B3B]">
                            {request.recipientName}
                          </span>
                        </div>
                      </div>

                      <span className="rounded-full bg-[#FFF3E8] px-3 py-1.5 text-xs font-semibold text-[#9A5B24]">
                        {DONATION_STATUS_LABELS[request.status]}
                      </span>
                    </div>

                    <div className="my-5 h-px bg-[#E5DED5]" />

                    <div className="flex-1 space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin
                          className="mt-0.5 shrink-0 text-[#A8324A]"
                          size={17}
                        />
                        <div>
                          <p className="text-xs text-[#737773]">Location</p>
                          <p className="mt-1 text-sm font-medium text-[#253B3B]">
                            {request.recipientUpazila},{' '}
                            {request.recipientDistrict}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPinned
                          className="mt-0.5 shrink-0 text-[#A8324A]"
                          size={17}
                        />
                        <div>
                          <p className="text-xs text-[#737773]">Hospital</p>
                          <p className="mt-1 wrap-break-word text-sm font-medium text-[#253B3B]">
                            {request.hospitalName}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <CalendarDays
                          className="shrink-0 text-[#A8324A]"
                          size={17}
                        />
                        <div>
                          <p className="text-xs text-[#737773]">
                            Donation date
                          </p>
                          <p className="mt-1 text-sm font-medium text-[#253B3B]">
                            {formatDate(request.donationDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock3 className="shrink-0 text-[#A8324A]" size={17} />
                        <div>
                          <p className="text-xs text-[#737773]">
                            Donation time
                          </p>
                          <p className="mt-1 text-sm font-medium text-[#253B3B]">
                            {request.donationTime}
                          </p>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/donation-requests/${request._id}`}
                      className="mt-6"
                    >
                      <Button
                        variant="outline"
                        className="h-11 w-full rounded-full border-[#641C32] text-[#641C32] transition-colors hover:bg-[#641C32] hover:text-white"
                      >
                        View details
                        <ArrowRight size={16} />
                      </Button>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!isLoading && pagination && pagination.totalPages > 1 && (
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(page => page - 1)}
                  className="rounded-full border-[#D9B99B] text-[#641C32]"
                >
                  Previous
                </Button>

                <span className="px-3 text-sm font-medium text-[#253B3B]">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>

                <Button
                  variant="outline"
                  disabled={currentPage >= pagination.totalPages}
                  onClick={() => setCurrentPage(page => page + 1)}
                  className="rounded-full border-[#D9B99B] text-[#641C32]"
                >
                  Next
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}
