'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, Heart, Trash2, Droplet, Filter, Pencil } from 'lucide-react';

import { apiRequest } from '@/lib/api/api-client';
import { authClient } from '@/lib/auth/auth-client';
import {
  DONATION_REQUEST_STATUSES,
  DONATION_STATUS_LABELS,
} from '@/lib/constants';

import type { ApiResponse, Pagination } from '@/types/api';
import type { DonationRequest } from '@/types/donation-request';
import type { UserRole } from '@/types';

import { Reveal } from '@/components/shared/reveal';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface DonationRequestList {
  requests: DonationRequest[];
  pagination: Pagination;
}

type DashboardUser = {
  role?: UserRole;
};

export default function AllBloodDonationRequestsPage() {
  const router = useRouter();

  const session = authClient.useSession();
  const user = session.data?.user as DashboardUser | undefined;
  const role = user?.role;

  const isAdmin = role === 'admin';

  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [selectedRequest, setSelectedRequest] =
    useState<DonationRequest | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const limit = 10;

  // Load all donation requests
  useEffect(() => {
    if (session.isPending || !role) return;

    let isActive = true;

    const loadRequests = async () => {
      try {
        const query = new URLSearchParams({
          page: String(currentPage),
          limit: String(limit),
        });

        if (statusFilter !== 'all') {
          query.set('status', statusFilter);
        }

        const response = await apiRequest<ApiResponse<DonationRequestList>>(
          `/admin/donation-requests?${query.toString()}`,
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
        if (isActive) setLoading(false);
      }
    };

    void loadRequests();

    return () => {
      isActive = false;
    };
  }, [currentPage, statusFilter, refreshKey, role, session.isPending]);

  const handleFilterChange = (value: string | null) => {
    if (!value) return;

    setStatusFilter(value);
    setCurrentPage(1);
    setLoading(true);
  };

  // Update donation status (Admin and Volunteer)
  const handleStatusUpdate = async (
    request: DonationRequest,
    status: 'done' | 'canceled',
  ) => {
    try {
      setActionLoading(request._id);

      await apiRequest<ApiResponse<DonationRequest>>(
        `/admin/donation-requests/${request._id}/status`,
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

      setRefreshKey(previous => previous + 1);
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

  // Delete request (Admin only)
  const handleDelete = async () => {
    if (!selectedRequest || !isAdmin) return;

    try {
      setActionLoading(selectedRequest._id);

      await apiRequest<ApiResponse<null>>(
        `/admin/donation-requests/${selectedRequest._id}`,
        { method: 'DELETE' },
      );

      toast.success('Donation request deleted successfully.');

      setDeleteDialogOpen(false);
      setSelectedRequest(null);

      if (requests.length === 1 && currentPage > 1) {
        setCurrentPage(previous => previous - 1);
      } else {
        setRefreshKey(previous => previous + 1);
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to delete donation request.',
      );
    } finally {
      setActionLoading(null);
    }
  };

  const totalPages = pagination?.totalPages ?? 1;

  const formatDate = (date: string) => {
    const [year, month, day] = date.slice(0, 10).split('-').map(Number);

    return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (session.isPending) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#641C32] border-t-transparent" />
      </div>
    );
  }

  if (!role || (role !== 'admin' && role !== 'volunteer')) {
    return (
      <div className="py-16 text-center">
        <h2 className="font-heading text-2xl text-[#253B3B]">
          Access restricted
        </h2>

        <p className="mt-2 text-sm text-[#737773]">
          You do not have permission to view this page.
        </p>

        <Button
          className="mt-5 bg-[#641C32] text-white hover:bg-[#A8324A]"
          onClick={() => router.replace('/dashboard')}
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-[#A8324A]">
                <Droplet size={16} />
                Donation Management
              </p>

              <h1 className="font-heading text-3xl text-[#253B3B]">
                All Blood Donation Requests
              </h1>

              <p className="mt-2 text-sm text-[#737773]">
                View and manage blood donation requests from all users.
              </p>
            </div>

            <div className="w-full sm:w-52">
              <Select value={statusFilter} onValueChange={handleFilterChange}>
                <SelectTrigger className="w-full bg-white">
                  <Filter size={15} className="mr-2 text-[#737773]" />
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
          </div>
        </Reveal>

        {/* Summary */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-[#E5DED5] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#737773]">Total requests</p>

                <p className="mt-1 text-2xl font-semibold text-[#253B3B]">
                  {pagination?.totalRequests ?? requests.length}
                </p>
              </div>

              <div className="flex size-12 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#641C32]">
                <Heart size={22} />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Requests Table */}
        <Reveal delay={0.2}>
          <div className="rounded-2xl border border-[#E5DED5] bg-white p-4 sm:p-5">
            {loading ? (
              <div className="flex min-h-48 items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#641C32] border-t-transparent" />
              </div>
            ) : requests.length === 0 ? (
              <div className="py-16 text-center">
                <Droplet size={36} className="mx-auto mb-3 text-[#A8A29E]" />

                <h3 className="font-heading text-xl text-[#253B3B]">
                  No donation requests found
                </h3>

                <p className="mt-2 text-sm text-[#737773]">
                  No requests match the selected status.
                </p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-262.5 text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E5DED5] text-xs uppercase tracking-wide text-[#737773]">
                        <th className="px-3 py-4 font-semibold">Recipient</th>
                        <th className="px-3 py-4 font-semibold">Location</th>
                        <th className="px-3 py-4 font-semibold">Blood Group</th>
                        <th className="px-3 py-4 font-semibold">Date & Time</th>
                        <th className="px-3 py-4 font-semibold">Requester</th>
                        <th className="px-3 py-4 font-semibold">Donor</th>
                        <th className="px-3 py-4 font-semibold">Status</th>
                        <th className="px-3 py-4 text-right font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {requests.map(request => (
                        <tr
                          key={request._id}
                          className="border-b border-[#E5DED5] last:border-0"
                        >
                          <td className="px-3 py-4">
                            <p className="font-semibold text-[#253B3B]">
                              {request.recipientName}
                            </p>

                            <p className="mt-1 text-xs text-[#737773]">
                              {request.hospitalName}
                            </p>
                          </td>

                          <td className="px-3 py-4 text-[#737773]">
                            {request.recipientDistrict},{' '}
                            {request.recipientUpazila}
                          </td>

                          <td className="px-3 py-4">
                            <span className="rounded-full bg-[#F7F3ED] px-3 py-1 font-semibold text-[#641C32]">
                              {request.bloodGroup}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-3 py-4 text-[#737773]">
                            <p>{formatDate(request.donationDate)}</p>
                            <p className="mt-1 text-xs">
                              {request.donationTime}
                            </p>
                          </td>

                          <td className="px-3 py-4">
                            <p className="font-medium text-[#253B3B]">
                              {request.requesterName}
                            </p>

                            <p className="max-w-40 truncate text-xs text-[#737773]">
                              {request.requesterEmail}
                            </p>
                          </td>

                          <td className="px-3 py-4">
                            {request.status === 'inprogress' ? (
                              <>
                                <p className="font-medium text-[#253B3B]">
                                  {request.donorName || 'Donor'}
                                </p>

                                <p className="max-w-40 truncate text-xs text-[#737773]">
                                  {request.donorEmail}
                                </p>
                              </>
                            ) : (
                              <span className="text-xs text-[#A8A29E]">
                                Not assigned
                              </span>
                            )}
                          </td>

                          <td className="px-3 py-4">
                            <span
                              className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                                request.status === 'pending'
                                  ? 'bg-amber-50 text-amber-700'
                                  : request.status === 'inprogress'
                                    ? 'bg-blue-50 text-blue-700'
                                    : request.status === 'done'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-red-50 text-red-700'
                              }`}
                            >
                              {DONATION_STATUS_LABELS[request.status]}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="px-3 py-4">
                            <div className="flex flex-wrap justify-end gap-2">
                              {/* View - Admin and Volunteer */}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  router.push(
                                    `/donation-requests/${request._id}`,
                                  )
                                }
                              >
                                <Eye size={14} className="mr-1" />
                                View
                              </Button>

                              {/* Edit - Admin only */}
                              {isAdmin && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={actionLoading === request._id}
                                  onClick={() =>
                                    router.push(
                                      `/dashboard/edit-donation-request/${request._id}`,
                                    )
                                  }
                                  className="border-[#D9B99B] text-[#641C32] hover:bg-[#F7F3ED]"
                                >
                                  <Pencil size={14} className="mr-1" />
                                  Edit
                                </Button>
                              )}

                              {/* Done / Cancel - Admin and Volunteer */}
                              {request.status === 'inprogress' && (
                                <>
                                  <Button
                                    size="sm"
                                    disabled={actionLoading === request._id}
                                    onClick={() =>
                                      handleStatusUpdate(request, 'done')
                                    }
                                    className="bg-emerald-700 text-white hover:bg-emerald-800"
                                  >
                                    Done
                                  </Button>

                                  <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={actionLoading === request._id}
                                    onClick={() =>
                                      handleStatusUpdate(request, 'canceled')
                                    }
                                    className="border-red-200 text-red-600 hover:bg-red-50"
                                  >
                                    Cancel
                                  </Button>
                                </>
                              )}

                              {/* Delete - Admin only */}
                              {isAdmin && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={actionLoading === request._id}
                                  onClick={() => {
                                    setSelectedRequest(request);
                                    setDeleteDialogOpen(true);
                                  }}
                                  className="border-red-200 text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 size={14} />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#E5DED5] pt-4 sm:flex-row sm:items-center">
                  <p className="text-sm text-[#737773]">
                    Page {currentPage} of {totalPages}
                  </p>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={currentPage <= 1}
                      onClick={() => setCurrentPage(previous => previous - 1)}
                    >
                      Previous
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      disabled={currentPage >= totalPages}
                      onClick={() => setCurrentPage(previous => previous + 1)}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deleteDialogOpen}
        onOpenChange={open => {
          setDeleteDialogOpen(open);

          if (!open && actionLoading === null) {
            setSelectedRequest(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-heading text-xl text-[#253B3B]">
              Delete Donation Request?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete this donation request? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {selectedRequest && (
            <div className="rounded-xl border border-[#E5DED5] bg-[#F7F3ED] p-4">
              <p className="font-semibold text-[#253B3B]">
                {selectedRequest.recipientName}
              </p>

              <p className="mt-1 text-sm text-[#737773]">
                {selectedRequest.bloodGroup} ·{' '}
                {selectedRequest.recipientDistrict}
              </p>
            </div>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={actionLoading !== null}>
              Keep Request
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={actionLoading !== null}
              onClick={event => {
                event.preventDefault();
                void handleDelete();
              }}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {actionLoading ? 'Deleting...' : 'Delete Request'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
