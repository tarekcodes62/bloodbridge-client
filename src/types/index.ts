import {
  BLOOD_GROUPS,
  USER_ROLES,
  USER_STATUSES,
  DONATION_REQUEST_STATUSES,
} from '@/lib/constants';

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export type UserRole = (typeof USER_ROLES)[number];

export type UserStatus = (typeof USER_STATUSES)[number];

export type DonationRequestStatus = (typeof DONATION_REQUEST_STATUSES)[number];

export type { User, UserProfile, AdminUser } from './user';

export type {
  DonationRequest,
  CreateDonationRequestInput,
  UpdateDonationRequestInput,
} from './donation-request';

export type { Funding } from './funding';

export type { DashboardStatistics } from './dashboard';

export type { District, Upazila } from './location';
