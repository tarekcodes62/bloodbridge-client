'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { toast } from 'sonner';
import { ShieldCheck, ShieldOff, UserRound, Users } from 'lucide-react';

import { apiRequest } from '@/lib/api/api-client';
import { USER_STATUSES } from '@/lib/constants';

import type { ApiResponse, Pagination } from '@/types/api';
import type { AdminUser } from '@/types/user';
import type { UserRole, UserStatus } from '@/types';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AdminUserList {
  users: AdminUser[];
  pagination: Pagination;
}

export default function AllUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const limit = 10;

  useEffect(() => {
    let isActive = true;

    const loadUsers = async () => {
      try {
        const query = new URLSearchParams({
          page: String(currentPage),
          limit: String(limit),
        });

        if (statusFilter !== 'all') {
          query.set('status', statusFilter);
        }

        const response = await apiRequest<ApiResponse<AdminUserList>>(
          `/admin/users?${query.toString()}`,
        );

        if (!isActive) return;

        setUsers(response.data.users);
        setPagination(response.data.pagination);
      } catch (error) {
        if (!isActive) return;

        toast.error(
          error instanceof Error ? error.message : 'Failed to load users.',
        );
      } finally {
        if (isActive) setLoading(false);
      }
    };

    void loadUsers();

    return () => {
      isActive = false;
    };
  }, [currentPage, statusFilter, refreshKey]);

  const handleFilterChange = (value: string | null) => {
    if (!value) return;

    setStatusFilter(value);
    setCurrentPage(1);
    setLoading(true);
  };

  const handleStatusChange = async (user: AdminUser, status: UserStatus) => {
    const action = status === 'blocked' ? 'block' : 'unblock';

    if (!window.confirm(`Are you sure you want to ${action} ${user.name}?`)) {
      return;
    }

    try {
      setActionLoading(user._id);

      await apiRequest<ApiResponse<AdminUser>>(
        `/admin/users/${user._id}/status`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status }),
        },
      );

      toast.success(
        status === 'blocked'
          ? 'User blocked successfully.'
          : 'User unblocked successfully.',
      );

      setRefreshKey(previous => previous + 1);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to update user status.',
      );
    } finally {
      setActionLoading(null);
    }
  };

  const handleRoleChange = async (user: AdminUser, role: UserRole) => {
    if (
      !window.confirm(`Are you sure you want to make ${user.name} an ${role}?`)
    ) {
      return;
    }

    try {
      setActionLoading(user._id);

      await apiRequest<ApiResponse<AdminUser>>(
        `/admin/users/${user._id}/role`,
        {
          method: 'PATCH',
          body: JSON.stringify({ role }),
        },
      );

      toast.success(`User role updated to ${role}.`);
      setRefreshKey(previous => previous + 1);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to update user role.',
      );
    } finally {
      setActionLoading(null);
    }
  };

  const totalPages = pagination?.totalPages ?? 1;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-[#A8324A]">
            <Users size={16} />
            User Management
          </p>

          <h1 className="font-heading text-3xl text-[#253B3B]">All Users</h1>

          <p className="mt-2 text-sm text-[#737773]">
            Manage user accounts, permissions and account status.
          </p>
        </div>

        <div className="w-full sm:w-48">
          <Select value={statusFilter} onValueChange={handleFilterChange}>
            <SelectTrigger className="w-full bg-white">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Users</SelectItem>
              {USER_STATUSES.map(status => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E5DED5] bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-[#737773]">Total users</p>
            <p className="mt-1 text-2xl font-semibold text-[#253B3B]">
              {pagination?.totalUsers ?? users.length}
            </p>
          </div>

          <div className="flex size-12 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#641C32]">
            <Users size={22} />
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-48 items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#641C32] border-t-transparent" />
          </div>
        ) : users.length === 0 ? (
          <div className="py-16 text-center">
            <Users className="mx-auto mb-3 text-[#A8A29E]" size={36} />
            <h3 className="font-heading text-xl text-[#253B3B]">
              No users found
            </h3>
            <p className="mt-2 text-sm text-[#737773]">
              There are no users matching this filter.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-212.5 text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5DED5] text-xs uppercase tracking-wide text-[#737773]">
                    <th className="px-3 py-4 font-semibold">User</th>
                    <th className="px-3 py-4 font-semibold">Blood Group</th>
                    <th className="px-3 py-4 font-semibold">Role</th>
                    <th className="px-3 py-4 font-semibold">Status</th>
                    <th className="px-3 py-4 font-semibold">Joined</th>
                    <th className="px-3 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users.map(user => (
                    <tr
                      key={user._id}
                      className="border-b border-[#E5DED5] last:border-0"
                    >
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F7F3ED] text-[#641C32]">
                            {user.image ? (
                              <Image
                                src={user.image}
                                alt={user.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              <UserRound size={19} />
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-[#253B3B]">
                              {user.name}
                            </p>
                            <p className="max-w-52 truncate text-xs text-[#737773]">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-4 font-semibold text-[#641C32]">
                        {user.bloodGroup}
                      </td>

                      <td className="px-3 py-4">
                        <span className="rounded-full bg-[#F7F3ED] px-3 py-1 text-xs font-medium capitalize text-[#253B3B]">
                          {user.role}
                        </span>
                      </td>

                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                            user.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-3 py-4 whitespace-nowrap text-[#737773]">
                        {formatDate(user.createdAt)}
                      </td>

                      <td className="px-3 py-4">
                        <div className="flex flex-wrap justify-end gap-2">
                          {user.role !== 'admin' && (
                            <>
                              {user.status === 'active' ? (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={actionLoading === user._id}
                                  onClick={() =>
                                    handleStatusChange(user, 'blocked')
                                  }
                                  className="border-red-200 text-red-600 hover:bg-red-50"
                                >
                                  <ShieldOff size={14} className="mr-1" />
                                  Block
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={actionLoading === user._id}
                                  onClick={() =>
                                    handleStatusChange(user, 'active')
                                  }
                                  className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                >
                                  <ShieldCheck size={14} className="mr-1" />
                                  Unblock
                                </Button>
                              )}

                              {user.role === 'donor' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={actionLoading === user._id}
                                  onClick={() =>
                                    handleRoleChange(user, 'volunteer')
                                  }
                                >
                                  Make Volunteer
                                </Button>
                              )}

                              <Button
                                size="sm"
                                disabled={actionLoading === user._id}
                                onClick={() => handleRoleChange(user, 'admin')}
                                className="bg-[#641C32] text-white hover:bg-[#A8324A]"
                              >
                                Make Admin
                              </Button>
                            </>
                          )}

                          {user.role === 'admin' && (
                            <span className="flex items-center gap-1 text-xs font-medium text-[#737773]">
                              <ShieldCheck size={15} />
                              Admin account
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#E5DED5] pt-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#737773]">
                Page {currentPage} of {totalPages}
              </p>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage(page => page - 1)}
                >
                  Previous
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(page => page + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
