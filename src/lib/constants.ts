export const BLOOD_GROUPS = [
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
] as const;

export const USER_ROLES = ['admin', 'donor', 'volunteer'] as const;

export const USER_STATUSES = ['active', 'blocked'] as const;

export const DONATION_REQUEST_STATUSES = [
  'pending',
  'inprogress',
  'done',
  'canceled',
] as const;

export const DONATION_STATUS_LABELS = {
  pending: 'Pending',
  inprogress: 'In Progress',
  done: 'Done',
  canceled: 'Canceled',
} as const;
