'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  CalendarDays,
  Clock,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  XCircle,
  Loader2,
  Plus,
  MapPin,
  Droplet,
} from 'lucide-react';

import { apiRequest } from '@/lib/api/api-client';
import {
  DONATION_REQUEST_STATUSES,
  DONATION_STATUS_LABELS,
} from '@/lib/constants';

import type { ApiResponse, Pagination } from '@/types/api';
import type { DonationRequest } from '@/types/donation-request';
import type { DonationRequestStatus } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Reveal } from '@/components/shared/reveal';

interface DonationRequestList {
  requests: DonationRequest[];
  pagination: Pagination;
}

const statusStyles: Record<DonationRequestStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  inprogress: 'bg-blue-50 text-blue-700 border-blue-200',
  done: 'bg-green-50 text-green-700 border-green-200',
  canceled: 'bg-gray-100 text-gray-600 border-gray-200',
};

const formatDate = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);

  if (!year || !month || !day) return date;

  return new Date(year, month - 1, day).toLocaleDateString('en-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export default function MyDonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] =
    useState<DonationRequest | null>(null);

  const limit = 10;

  useEffect(() => {
    let isActive = true;

    const loadRequests = async () => {
      setLoading(true);

      try {
        const query = new URLSearchParams({
          page: String(currentPage),
          limit: String(limit),
        });

        if (statusFilter !== 'all') {
          query.set('status', statusFilter);
        }

        const response = await apiRequest<ApiResponse<DonationRequestList>>(
          `/donation-requests/my-requests?${query.toString()}`,
        );

        if (!isActive) return;

        setRequests(response.data.requests);
        setPagination(response.data.pagination);
      } catch (error) {
        if (!isActive) return;

        toast.error(
          error instanceof Error
            ? error.message
            : 'Failed to load donation requests.',
        );
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadRequests();

    return () => {
      isActive = false;
    };
  }, [currentPage, statusFilter]);

  const refreshRequests = async () => {
    const query = new URLSearchParams({
      page: String(currentPage),
      limit: String(limit),
    });

    if (statusFilter !== 'all') {
      query.set('status', statusFilter);
    }

    const response = await apiRequest<ApiResponse<DonationRequestList>>(
      `/donation-requests/my-requests?${query.toString()}`,
    );

    setRequests(response.data.requests);
    setPagination(response.data.pagination);
  };

  const handleFilterChange = (value: string | null) => {
    if (!value) return;

    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleDelete = async () => {
    if (!selectedRequest) return;

    try {
      setActionLoading(selectedRequest._id);

      await apiRequest<ApiResponse<null>>(
        `/donation-requests/${selectedRequest._id}`,
        { method: 'DELETE' },
      );

      toast.success('Donation request deleted successfully.');

      setDeleteDialogOpen(false);
      setSelectedRequest(null);

      if (requests.length === 1 && currentPage > 1) {
        setCurrentPage(previous => previous - 1);
      } else {
        await refreshRequests();
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to delete request.',
      );
    } finally {
      setActionLoading(null);
    }
  };

  const handleStatusUpdate = async (
    request: DonationRequest,
    status: 'done' | 'canceled',
  ) => {
    try {
      setActionLoading(request._id);

      await apiRequest<ApiResponse<DonationRequest>>(
        `/donation-requests/${request._id}/status`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status }),
        },
      );

      toast.success(
        status === 'done'
          ? 'Donation marked as completed.'
          : 'Donation request canceled.',
      );

      await refreshRequests();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to update donation status.',
      );
    } finally {
      setActionLoading(null);
    }
  };

  const totalPages = pagination?.totalPages ?? 1;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Heading */}
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A8324A]">
              Your activity
            </p>

            <h1 className="mt-2 font-heading text-3xl text-[#253B3B] sm:text-4xl">
              My Donation Requests
            </h1>

            <p className="mt-2 text-sm text-[#737773]">
              Manage and track the blood donation requests you have created.
            </p>
          </div>

          <Button className="bg-[#641C32] text-white hover:bg-[#A8324A]">
            <Link
              href="/dashboard/create-donation-request"
              className="flex items-center"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Request
            </Link>
          </Button>
        </div>
      </Reveal>

      {/* Filter */}
      <Reveal delay={0.1}>
        <div className="flex flex-col gap-3 rounded-xl border border-[#E5DED5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-[#253B3B]">All your requests</h2>
            <p className="text-sm text-[#737773]">
              Filter requests by their current status.
            </p>
          </div>

          <Select value={statusFilter} onValueChange={handleFilterChange}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Requests</SelectItem>
              {DONATION_REQUEST_STATUSES.map(status => (
                <SelectItem key={status} value={status}>
                  {DONATION_STATUS_LABELS[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Reveal>

      {/* Request list */}
      {loading ? (
        <div className="flex min-h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#641C32]" />
        </div>
      ) : requests.length === 0 ? (
        <Reveal>
          <Card className="border-[#E5DED5] bg-white">
            <CardContent className="flex min-h-64 flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F3ED]">
                <Droplet className="h-8 w-8 text-[#A8324A]" />
              </div>

              <h3 className="font-heading text-2xl text-[#253B3B]">
                No donation requests found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-[#737773]">
                {statusFilter === 'all'
                  ? "You haven't created any donation requests yet."
                  : `You don't have any ${DONATION_STATUS_LABELS[statusFilter as DonationRequestStatus].toLowerCase()} requests.`}
              </p>

              {statusFilter === 'all' && (
                <Button className="mt-5 bg-[#641C32] hover:bg-[#A8324A]">
                  <Link
                    href="/dashboard/create-donation-request"
                    className="flex items-center"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Request
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </Reveal>
      ) : (
        <div className="space-y-4">
          {requests.map((request, index) => {
            const isBusy = actionLoading === request._id;

            return (
              <Reveal key={request._id} delay={index * 0.08}>
                <Card className="overflow-hidden border-[#E5DED5] bg-white shadow-sm">
                  <CardContent className="space-y-5 p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading text-xl text-[#253B3B]">
                            {request.recipientName}
                          </h3>

                          <span
                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[request.status]}`}
                          >
                            {DONATION_STATUS_LABELS[request.status]}
                          </span>
                        </div>

                        <p className="flex items-center gap-2 text-sm text-[#737773]">
                          <MapPin className="h-4 w-4 text-[#A8324A]" />
                          {request.recipientUpazila},{' '}
                          {request.recipientDistrict}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 rounded-lg bg-[#F7F3ED] px-4 py-2">
                        <Droplet className="h-5 w-5 text-[#A8324A]" />
                        <span className="font-semibold text-[#641C32]">
                          {request.bloodGroup}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 border-y border-[#E5DED5] py-4 sm:grid-cols-3">
                      <div>
                        <p className="text-xs text-[#737773]">Hospital</p>
                        <p className="mt-1 text-sm font-medium text-[#253B3B]">
                          {request.hospitalName}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#737773]">Donation Date</p>
                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#253B3B]">
                          <CalendarDays className="h-4 w-4 text-[#A8324A]" />
                          {formatDate(request.donationDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#737773]">Donation Time</p>
                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#253B3B]">
                          <Clock className="h-4 w-4 text-[#A8324A]" />
                          {request.donationTime}
                        </p>
                      </div>
                    </div>

                    {request.status === 'inprogress' && (
                      <div className="rounded-lg bg-[#F7F3ED] p-3 text-sm text-[#253B3B]">
                        <p>
                          <span className="font-semibold">Donor:</span>{' '}
                          {request.donorName ?? 'Not available'}
                        </p>
                        <p className="mt-1 break-all">
                          <span className="font-semibold">Email:</span>{' '}
                          {request.donorEmail ?? 'Not available'}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Link
                          href={`/donation-requests/${request._id}`}
                          className="flex items-center"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Link>
                      </Button>

                      {request.status === 'pending' && (
                        <>
                          <Button size="sm" variant="outline">
                            <Link
                              href={`/dashboard/edit-donation-request/${request._id}`}
                              className="flex items-center"
                            >
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() => {
                              setSelectedRequest(request);
                              setDeleteDialogOpen(true);
                            }}
                            className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </Button>
                        </>
                      )}

                      {request.status === 'inprogress' && (
                        <>
                          <Button
                            size="sm"
                            disabled={isBusy}
                            onClick={() => handleStatusUpdate(request, 'done')}
                            className="flex items-center bg-green-700 text-white hover:bg-green-800"
                          >
                            {isBusy ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                            )}
                            Done
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isBusy}
                            onClick={() =>
                              handleStatusUpdate(request, 'canceled')
                            }
                            className="flex items-center border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {!loading && requests.length > 0 && totalPages > 1 && (
        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DED5] bg-white p-4">
            <p className="text-sm text-[#737773]">
              Page {currentPage} of {totalPages}
            </p>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(previous => previous - 1)}
              >
                Previous
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(previous => previous + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </Reveal>
      )}

      {/* Delete confirmation dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-[#253B3B]">
              Delete Donation Request?
            </DialogTitle>

            <DialogDescription>
              Are you sure you want to delete the request for{' '}
              <span className="font-semibold text-[#641C32]">
                {selectedRequest?.recipientName}
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              variant="outline"
              disabled={!!actionLoading}
              onClick={() => setDeleteDialogOpen(false)}
            >
              Keep Request
            </Button>

            <Button
              onClick={handleDelete}
              disabled={!!actionLoading}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {actionLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="mr-2 h-4 w-4" />
              )}
              Delete Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
