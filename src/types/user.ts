import type { BloodGroup, UserRole, UserStatus } from '@/types';

export interface User {
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  role: UserRole;
  status: UserStatus;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  createdAt: string;
  updatedAt: string;
}

export type UserProfile = Pick<
  User,
  '_id' | 'name' | 'email' | 'image' | 'bloodGroup' | 'district' | 'upazila'
>;

export type AdminUser = User;
