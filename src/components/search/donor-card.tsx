'use client';

import { useState } from 'react';
import { Droplet, MapPin, UserRound } from 'lucide-react';
import type { User } from '@/types/user';

interface DonorCardProps {
  donor: Pick<User, 'name' | 'image' | 'bloodGroup' | 'district' | 'upazila'>;
}

export default function DonorCard({ donor }: DonorCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group rounded-2xl border border-[#E5DED5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B99B] hover:shadow-lg">
      <div className="flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F7F3ED]">
          {donor.image && !imageError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={donor.image}
              alt={donor.name}
              className="size-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <UserRound className="size-8 text-[#641C32]" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-semibold text-[#253B3B]">
            {donor.name}
          </h3>

          <div className="mt-1 flex items-center gap-1.5 text-sm text-[#737773]">
            <MapPin className="size-4 shrink-0" />
            <span className="truncate">
              {donor.upazila}, {donor.district}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center justify-center rounded-xl bg-[#F7F3ED] px-3 py-2">
          <Droplet className="size-5 fill-[#A8324A] text-[#A8324A]" />
          <span className="mt-1 text-sm font-bold text-[#641C32]">
            {donor.bloodGroup}
          </span>
        </div>
      </div>

      <div className="mt-5 border-t border-[#E5DED5] pt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-[#737773]">
          Donor Location
        </p>
        <p className="mt-1 text-sm font-medium text-[#253B3B]">
          {donor.district}, Bangladesh
        </p>
      </div>
    </article>
  );
}
