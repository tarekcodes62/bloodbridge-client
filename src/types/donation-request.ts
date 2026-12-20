import type { BloodGroup, DonationRequestStatus } from '@/types';

export interface DonationRequest {
  _id: string;

  requesterId: string;
  requesterName: string;
  requesterEmail: string;

  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;

  hospitalName: string;
  fullAddress: string;

  bloodGroup: BloodGroup;

  donationDate: string;
  donationTime: string;
  requestMessage: string;

  status: DonationRequestStatus;

  donorId?: string | null;
  donorName?: string | null;
  donorEmail?: string | null;

  createdAt: string;
  updatedAt: string;
}

export type CreateDonationRequestInput = Pick<
  DonationRequest,
  | 'recipientName'
  | 'recipientDistrict'
  | 'recipientUpazila'
  | 'hospitalName'
  | 'fullAddress'
  | 'bloodGroup'
  | 'donationDate'
  | 'donationTime'
  | 'requestMessage'
>;

export type UpdateDonationRequestInput = Partial<CreateDonationRequestInput>;
