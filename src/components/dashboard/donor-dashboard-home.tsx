'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Droplets,
  Plus,
  Search,
  HeartHandshake,
} from 'lucide-react';
import { toast } from 'sonner';

import { apiRequest } from '@/lib/api/api-client';
import type { ApiResponse } from '@/types/api';
import type { DonationRequest } from '@/types/donation-request';

import { DashboardWelcome } from './dashboard-welcome';
import { Reveal } from '@/components/shared/reveal';

interface DonationRequestList {
  requests: DonationRequest[];
  pagination: {
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

interface DonorDashboardHomeProps {
  name: string;
}

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700',
  inprogress: 'bg-blue-50 text-blue-700',
  done: 'bg-emerald-50 text-emerald-700',
  canceled: 'bg-red-50 text-red-700',
};

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  inprogress: 'In Progress',
  done: 'Done',
  canceled: 'Canceled',
};

export function DonorDashboardHome({ name }: DonorDashboardHomeProps) {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchRequests = async () => {
      try {
        const result = await apiRequest<ApiResponse<DonationRequestList>>(
          '/donation-requests/my-requests?page=1&limit=3',
        );

        if (active) {
          setRequests(result.data.requests);
        }
      } catch (error) {
        if (active) {
          toast.error(
            error instanceof Error
              ? error.message
              : 'Failed to load donation requests.',
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchRequests();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <Reveal>
        <DashboardWelcome
          name={name}
          description="Thank you for being part of a community that saves lives. Your willingness to donate can make a meaningful difference."
        />
      </Reveal>

      {/* Loading State */}
      {loading && (
        <div className="h-48 animate-pulse rounded-2xl bg-[#E5DED5]/60" />
      )}

      {/* Empty State */}
      {!loading && requests.length === 0 && (
        <Reveal>
          <section className="relative overflow-hidden rounded-[28px] border border-[#E5DED5] bg-white p-7 sm:p-10">
            <div className="absolute -right-12 -top-12 size-48 rounded-full bg-[#F7F3ED]" />
            <div className="absolute -bottom-16 -left-12 size-48 rounded-full bg-[#F7F3ED]/70" />

            <div className="relative z-10">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-[#F7F3ED] text-[#A8324A]">
                <HeartHandshake className="size-8" />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
                Your journey starts here
              </p>

              <h2 className="mt-3 max-w-xl font-heading text-3xl leading-tight text-[#253B3B] sm:text-4xl">
                Your first step could make a life-changing difference.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#737773]">
                You haven&apos;t created any donation requests yet. Start by
                creating a request or explore people in your community who need
                blood.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/dashboard/create-donation-request"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#641C32] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A8324A]"
                >
                  <Plus className="size-4" />
                  Create Donation Request
                </Link>

                <Link
                  href="/donation-requests"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5DED5] bg-white px-6 py-3.5 text-sm font-semibold text-[#641C32] transition-colors hover:bg-[#F7F3ED]"
                >
                  <Search className="size-4" />
                  Explore Requests
                </Link>
              </div>

              <div className="mt-9 flex items-start gap-3 border-t border-[#E5DED5] pt-6">
                <Droplets className="mt-0.5 size-5 shrink-0 text-[#A8324A]" />

                <p className="text-sm leading-6 text-[#737773]">
                  Every blood donation matters. Your small act of kindness can
                  become someone&apos;s biggest hope.
                </p>
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* Recent Donation Requests */}
      {!loading && requests.length > 0 && (
        <section>
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-2xl text-[#253B3B]">
                  Recent Donation Requests
                </h2>

                <p className="mt-1 text-sm text-[#737773]">
                  Your latest donation requests.
                </p>
              </div>

              <Link
                href="/dashboard/my-donation-requests"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#641C32] transition-colors hover:text-[#A8324A]"
              >
                View all requests
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-4">
            {requests.map((request, index) => (
              <Reveal key={request._id} delay={index * 0.1}>
                <article className="rounded-2xl border border-[#E5DED5] bg-white p-5 transition-shadow hover:shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#641C32]">
                        <Droplets className="size-5" />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#253B3B]">
                          {request.recipientName}
                        </h3>

                        <p className="mt-1 text-sm text-[#737773]">
                          {request.recipientDistrict},{' '}
                          {request.recipientUpazila}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[request.status] ??
                        'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {statusLabels[request.status] ?? request.status}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E5DED5] pt-4 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-[#737773]">Blood Group</p>
                      <p className="mt-1 font-semibold text-[#641C32]">
                        {request.bloodGroup}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#737773]">Donation Date</p>
                      <p className="mt-1 text-sm font-medium text-[#253B3B]">
                        {request.donationDate}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#737773]">Donation Time</p>
                      <p className="mt-1 text-sm font-medium text-[#253B3B]">
                        {request.donationTime}
                      </p>
                    </div>
                  </div>

                  {request.status === 'inprogress' && request.donorName && (
                    <div className="mt-4 rounded-lg bg-[#F7F3ED] p-3">
                      <p className="text-xs text-[#737773]">Donor</p>
                      <p className="mt-1 text-sm font-medium text-[#253B3B]">
                        {request.donorName}
                        {request.donorEmail ? ` · ${request.donorEmail}` : ''}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 flex justify-end">
                    <Link
                      href={`/donation-requests/${request._id}`}
                      className="text-sm font-semibold text-[#641C32] hover:text-[#A8324A]"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
