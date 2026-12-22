'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Droplet,
  Loader2,
  Send,
} from 'lucide-react';

import { authClient } from '@/lib/auth/auth-client';
import { apiRequest } from '@/lib/api/api-client';
import { BLOOD_GROUPS } from '@/lib/constants';

import type { ApiResponse } from '@/types/api';
import type {
  DonationRequest,
  CreateDonationRequestInput,
} from '@/types/donation-request';

import { LocationSelect } from '@/components/shared/location-select';
import { Reveal } from '@/components/shared/reveal';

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

type SessionUser = {
  name?: string;
  email?: string;
  status?: string;
};

export default function CreateDonationRequestPage() {
  const router = useRouter();
  const session = authClient.useSession();

  const currentUser = session.data?.user as SessionUser | undefined;
  const isBlocked = currentUser?.status === 'blocked';

  const [recipientName, setRecipientName] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [donationDate, setDonationDate] = useState('');
  const [donationTime, setDonationTime] = useState('');
  const [requestMessage, setRequestMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!session.isPending && !session.data) {
      router.replace('/login');
    }
  }, [session.isPending, session.data, router]);

  const today = new Date().toLocaleDateString('en-CA');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!currentUser) {
      toast.error('Please Login to create a donation request.');
      router.push('/login');
      return;
    }

    if (isBlocked) {
      toast.error('Your account is blocked. You cannot create a request.');
      return;
    }

    if (!district || !upazila) {
      toast.error("Please select your recipient's district and upazila.");
      return;
    }

    if (!bloodGroup) {
      toast.error('Please select a blood group.');
      return;
    }

    if (donationDate < today) {
      toast.error('Please select today or a future date.');
      return;
    }

    const payload: CreateDonationRequestInput = {
      recipientName: recipientName.trim(),
      recipientDistrict: district,
      recipientUpazila: upazila,
      hospitalName: hospitalName.trim(),
      fullAddress: fullAddress.trim(),
      bloodGroup: bloodGroup as CreateDonationRequestInput['bloodGroup'],
      donationDate,
      donationTime,
      requestMessage: requestMessage.trim(),
    };

    try {
      setSubmitting(true);

      await apiRequest<ApiResponse<DonationRequest>>('/donation-requests', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      toast.success('Donation request created successfully.');

      router.push('/dashboard/my-donation-requests');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to create donation request.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (session.isPending || !session.data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#641C32]" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      {/* Heading */}
      <Reveal>
        <div className="space-y-3">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="-ml-3 text-[#737773] hover:text-[#641C32]"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A8324A]">
              Help someone in need
            </p>

            <h1 className="mt-2 font-heading text-3xl text-[#253B3B] sm:text-4xl">
              Create Donation Request
            </h1>

            <p className="mt-2 text-sm text-[#737773]">
              Share the details below to request a blood donation.
            </p>
          </div>
        </div>
      </Reveal>

      {isBlocked && (
        <Reveal delay={0.1}>
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Your account is currently blocked. You cannot create a donation
            request.
          </div>
        </Reveal>
      )}

      <form onSubmit={handleSubmit}>
        <div className="overflow-hidden rounded-xl border border-[#E5DED5] bg-white shadow-sm">
          <div className="h-2 bg-[#641C32]" />

          <div className="space-y-8 p-5 sm:p-8">
            {/* Requester information */}
            <Reveal>
              <section className="space-y-4">
                <div>
                  <h2 className="font-heading text-xl text-[#253B3B]">
                    Requester Information
                  </h2>
                  <p className="mt-1 text-sm text-[#737773]">
                    Your account information is filled automatically.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="requesterName">Your Name</Label>
                    <Input
                      id="requesterName"
                      value={currentUser?.name ?? ''}
                      readOnly
                      className="bg-[#F7F3ED]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requesterEmail">Your Email</Label>
                    <Input
                      id="requesterEmail"
                      type="email"
                      value={currentUser?.email ?? ''}
                      readOnly
                      className="bg-[#F7F3ED]"
                    />
                  </div>
                </div>
              </section>
            </Reveal>

            <div className="border-t border-[#E5DED5]" />

            {/* Recipient information */}
            <Reveal delay={0.1}>
              <section className="space-y-5">
                <div>
                  <h2 className="font-heading text-xl text-[#253B3B]">
                    Recipient Information
                  </h2>
                  <p className="mt-1 text-sm text-[#737773]">
                    Enter the details of the person who needs blood.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recipientName">Recipient Name *</Label>
                  <Input
                    id="recipientName"
                    placeholder="Enter recipient's full name"
                    value={recipientName}
                    onChange={event => setRecipientName(event.target.value)}
                    required
                    disabled={submitting || isBlocked}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Recipient Location *</Label>
                  <LocationSelect
                    district={district}
                    upazila={upazila}
                    onDistrictChange={setDistrict}
                    onUpazilaChange={setUpazila}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalName">Hospital Name *</Label>
                    <Input
                      id="hospitalName"
                      placeholder="Enter hospital name"
                      value={hospitalName}
                      onChange={event => setHospitalName(event.target.value)}
                      required
                      disabled={submitting || isBlocked}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group *</Label>
                    <Select
                      value={bloodGroup}
                      onValueChange={value => {
                        if (value) setBloodGroup(value);
                      }}
                      disabled={submitting || isBlocked}
                    >
                      <SelectTrigger id="bloodGroup">
                        <div className="flex items-center gap-2">
                          <Droplet className="h-4 w-4 text-[#A8324A]" />
                          <SelectValue placeholder="Select blood group" />
                        </div>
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullAddress">Full Address *</Label>
                  <Textarea
                    id="fullAddress"
                    placeholder="Enter hospital address, road, area, and other details"
                    value={fullAddress}
                    onChange={event => setFullAddress(event.target.value)}
                    required
                    rows={3}
                    disabled={submitting || isBlocked}
                  />
                </div>
              </section>
            </Reveal>

            <div className="border-t border-[#E5DED5]" />

            {/* Donation schedule */}
            <Reveal delay={0.1}>
              <section className="space-y-5">
                <div>
                  <h2 className="font-heading text-xl text-[#253B3B]">
                    Donation Schedule
                  </h2>
                  <p className="mt-1 text-sm text-[#737773]">
                    When is the blood donation needed?
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="donationDate">Donation Date *</Label>
                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737773]" />
                      <Input
                        id="donationDate"
                        type="date"
                        min={today}
                        value={donationDate}
                        onChange={event => setDonationDate(event.target.value)}
                        required
                        disabled={submitting || isBlocked}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="donationTime">Donation Time *</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737773]" />
                      <Input
                        id="donationTime"
                        type="time"
                        value={donationTime}
                        onChange={event => setDonationTime(event.target.value)}
                        required
                        disabled={submitting || isBlocked}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>
              </section>
            </Reveal>

            <div className="border-t border-[#E5DED5]" />

            {/* Additional message */}
            <Reveal delay={0.1}>
              <section className="space-y-4">
                <div>
                  <h2 className="font-heading text-xl text-[#253B3B]">
                    Additional Message
                  </h2>
                  <p className="mt-1 text-sm text-[#737773]">
                    Share any important information for potential donors.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requestMessage">Request Message *</Label>
                  <Textarea
                    id="requestMessage"
                    placeholder="Explain why blood is needed and share any helpful details..."
                    value={requestMessage}
                    onChange={event => setRequestMessage(event.target.value)}
                    required
                    rows={4}
                    disabled={submitting || isBlocked}
                  />
                </div>
              </section>
            </Reveal>

            {/* Submit */}
            <Reveal delay={0.1}>
              <div className="flex flex-col-reverse gap-3 border-t border-[#E5DED5] pt-6 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/dashboard')}
                  disabled={submitting}
                  className="border-[#E5DED5]"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={submitting || isBlocked}
                  className="bg-[#641C32] text-white hover:bg-[#A8324A]"
                >
                  {submitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="mr-2 h-4 w-4" />
                  )}
                  {submitting ? 'Submitting...' : 'Create Request'}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </form>
    </div>
  );
}
