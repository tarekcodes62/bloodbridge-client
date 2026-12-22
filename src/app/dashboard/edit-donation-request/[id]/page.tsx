'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

import { apiRequest } from '@/lib/api/api-client';
import { authClient } from '@/lib/auth/auth-client';
import { BLOOD_GROUPS } from '@/lib/constants';
import { LocationSelect } from '@/components/shared/location-select';
import { Reveal } from '@/components/shared/reveal';

import type { ApiResponse } from '@/types/api';
import type { DonationRequest } from '@/types/donation-request';
import type { BloodGroup } from '@/types';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type UserRole = 'admin' | 'donor' | 'volunteer';

type DashboardUser = {
  role?: UserRole;
};

interface EditRequestForm {
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
}

const initialForm: EditRequestForm = {
  recipientName: '',
  recipientDistrict: '',
  recipientUpazila: '',
  hospitalName: '',
  fullAddress: '',
  bloodGroup: 'A+',
  donationDate: '',
  donationTime: '',
  requestMessage: '',
};

export default function EditDonationRequestPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const session = authClient.useSession();

  const user = session.data?.user as DashboardUser | undefined;
  const userRole = user?.role;

  const isAdmin = userRole === 'admin';

  const dashboardPath = isAdmin
    ? '/dashboard/all-blood-donation-request'
    : '/dashboard/my-donation-requests';

  const requestId = params.id;

  const [formData, setFormData] = useState<EditRequestForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (session.isPending) return;

    let isActive = true;

    const loadRequest = async () => {
      if (userRole !== 'admin' && userRole !== 'donor') {
        toast.error('You do not have permission to edit this request.');
        router.replace('/dashboard');
        setLoading(false);
        return;
      }

      try {
        const response = await apiRequest<ApiResponse<DonationRequest>>(
          `/donation-requests/${requestId}`,
        );

        if (!isActive) return;

        const request = response.data;

        if (!isAdmin && request.status !== 'pending') {
          toast.error('Only pending donation requests can be edited.');
          router.replace(dashboardPath);
          return;
        }

        setFormData({
          recipientName: request.recipientName,
          recipientDistrict: request.recipientDistrict,
          recipientUpazila: request.recipientUpazila,
          hospitalName: request.hospitalName,
          fullAddress: request.fullAddress,
          bloodGroup: request.bloodGroup,
          donationDate: request.donationDate.slice(0, 10),
          donationTime: request.donationTime,
          requestMessage: request.requestMessage,
        });
      } catch (error) {
        if (!isActive) return;

        toast.error(
          error instanceof Error
            ? error.message
            : 'Failed to load donation request.',
        );

        router.replace(dashboardPath);
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadRequest();

    return () => {
      isActive = false;
    };
  }, [requestId, router, session.isPending, userRole, isAdmin, dashboardPath]);

  const handleChange = (field: keyof EditRequestForm, value: string) => {
    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (userRole !== 'admin' && userRole !== 'donor') {
      toast.error('You do not have permission to edit this request.');
      return;
    }

    if (!formData.recipientDistrict || !formData.recipientUpazila) {
      toast.error('Please select recipient district and upazila.');
      return;
    }

    try {
      setSaving(true);

      const endpoint = isAdmin
        ? `/admin/donation-requests/${requestId}`
        : `/donation-requests/${requestId}`;

      await apiRequest<ApiResponse<DonationRequest>>(endpoint, {
        method: 'PATCH',
        body: JSON.stringify(formData),
      });

      toast.success('Donation request updated successfully.');
      router.replace(dashboardPath);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to update donation request.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (session.isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#641C32] border-t-transparent" />
      </div>
    );
  }

  if (userRole !== 'admin' && userRole !== 'donor') {
    return null;
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href={dashboardPath}
              className="mb-3 inline-flex items-center gap-2 text-sm text-[#737773] transition hover:text-[#641C32]"
            >
              <ArrowLeft size={16} />
              {isAdmin ? 'Back to All Requests' : 'Back to My Requests'}
            </Link>

            <h1 className="font-heading text-3xl text-[#253B3B]">
              Edit Donation Request
            </h1>

            <p className="mt-2 text-sm text-[#737773]">
              {isAdmin
                ? 'Update donation request information.'
                : 'Update the information of your pending donation request.'}
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-[#E5DED5] bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <h2 className="font-heading text-xl text-[#253B3B]">
                Recipient Information
              </h2>

              <p className="mt-1 text-sm text-[#737773]">
                Update the recipient and hospital details.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient Name</Label>

                <Input
                  id="recipientName"
                  value={formData.recipientName}
                  onChange={event =>
                    handleChange('recipientName', event.target.value)
                  }
                  placeholder="Enter recipient name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital Name</Label>

                <Input
                  id="hospitalName"
                  value={formData.hospitalName}
                  onChange={event =>
                    handleChange('hospitalName', event.target.value)
                  }
                  placeholder="Enter hospital name"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Recipient District & Upazila</Label>

              <LocationSelect
                district={formData.recipientDistrict}
                upazila={formData.recipientUpazila}
                onDistrictChange={value => {
                  setFormData(previous => ({
                    ...previous,
                    recipientDistrict: value,
                    recipientUpazila: '',
                  }));
                }}
                onUpazilaChange={value =>
                  handleChange('recipientUpazila', value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fullAddress">Full Address</Label>

              <Textarea
                id="fullAddress"
                value={formData.fullAddress}
                onChange={event =>
                  handleChange('fullAddress', event.target.value)
                }
                placeholder="Enter hospital full address"
                rows={3}
                required
              />
            </div>
          </div>

          <div className="border-t border-[#E5DED5]" />

          <div className="space-y-5">
            <div>
              <h2 className="font-heading text-xl text-[#253B3B]">
                Donation Information
              </h2>

              <p className="mt-1 text-sm text-[#737773]">
                Update the required blood group and donation schedule.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Blood Group</Label>

                <Select
                  value={formData.bloodGroup}
                  onValueChange={value => {
                    if (value) {
                      handleChange('bloodGroup', value);
                    }
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>

                  <SelectContent>
                    {BLOOD_GROUPS.map(group => (
                      <SelectItem key={group} value={group}>
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="donationDate">Donation Date</Label>

                <Input
                  id="donationDate"
                  type="date"
                  value={formData.donationDate}
                  onChange={event =>
                    handleChange('donationDate', event.target.value)
                  }
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="donationTime">Donation Time</Label>

                <Input
                  id="donationTime"
                  type="time"
                  value={formData.donationTime}
                  onChange={event =>
                    handleChange('donationTime', event.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="requestMessage">Request Message</Label>

              <Textarea
                id="requestMessage"
                value={formData.requestMessage}
                onChange={event =>
                  handleChange('requestMessage', event.target.value)
                }
                placeholder="Write a short message about your blood donation request..."
                rows={4}
                required
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#E5DED5] pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(dashboardPath)}
              disabled={saving}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={saving}
              className="bg-[#641C32] text-white hover:bg-[#A8324A]"
            >
              <Save size={16} className="mr-2" />
              {saving ? 'Saving Changes...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Reveal>
    </div>
  );
}
