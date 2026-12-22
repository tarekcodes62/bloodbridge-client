'use client';

import { useState, type FormEvent } from 'react';
import { Search, Droplet, Users, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import DonorCard from '@/components/search/donor-card';
import { ExportDonorsPDF } from '@/components/search/export-donors-pdf';
import { LocationSelect } from '@/components/shared/location-select';
import { Reveal } from '@/components/shared/reveal';

import { BLOOD_GROUPS } from '@/lib/constants';
import { apiRequest } from '@/lib/api/api-client';

import type { User } from '@/types/user';
import type { ApiResponse } from '@/types/api';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SearchResponseData {
  donors?: User[];
  users?: User[];
}

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');

  const [donors, setDonors] = useState<User[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!bloodGroup || !district || !upazila) {
      toast.error('Please select blood group, district and upazila.');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    setDonors([]);

    try {
      const params = new URLSearchParams({
        bloodGroup,
        district,
        upazila,
      });

      const response = await apiRequest<
        ApiResponse<User[] | SearchResponseData>
      >(`/search?${params.toString()}`, {
        method: 'GET',
        authenticated: false,
      });

      const result = response.data;

      const foundDonors = Array.isArray(result)
        ? result
        : (result.donors ?? result.users ?? []);

      setDonors(foundDonors);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to search donors. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F3ED]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#641C32] px-4 py-16 text-white sm:py-20">
        <Reveal>
          <div className="container-custom relative z-10 mx-auto max-w-5xl text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white/10">
              <Droplet className="size-7 fill-white" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-[#D9B99B]">
              Find a blood donor
            </p>

            <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
              Someone nearby can
              <br className="hidden sm:block" /> make a difference.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              Search for active blood donors in your area. A simple search could
              help connect someone with the support they need.
            </p>
          </div>
        </Reveal>

        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 size-80 rounded-full border border-white/10" />
      </section>

      {/* Search Form */}
      <section className="container-custom relative z-20 mx-auto -mt-8 max-w-5xl px-4">
        <Reveal delay={0.15}>
          <div className="rounded-2xl border border-[#E5DED5] bg-white p-5 shadow-xl sm:p-8">
            <div className="mb-7">
              <h2 className="font-heading text-2xl text-[#253B3B] sm:text-3xl">
                Search blood donors
              </h2>
              <p className="mt-2 text-sm text-[#737773]">
                Select your required blood group and location.
              </p>
            </div>

            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {/* Blood Group */}
                <div className="min-w-0 space-y-2">
                  <label className="text-sm font-semibold text-[#253B3B]">
                    Blood Group
                  </label>

                  <Select
                    value={bloodGroup}
                    onValueChange={value => setBloodGroup(value ?? '')}
                  >
                    <SelectTrigger className="h-12 w-full border-[#E5DED5] bg-white">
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

                {/* District and Upazila */}
                <div className="md:col-span-2">
                  <LocationSelect
                    district={district}
                    upazila={upazila}
                    onDistrictChange={setDistrict}
                    onUpazilaChange={setUpazila}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#641C32] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#A8324A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="size-4" />
                    Search Donors
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </section>

      {/* Search Results */}
      <section className="container-custom mx-auto max-w-5xl px-4 py-16 sm:py-20">
        {!hasSearched ? (
          <Reveal>
            <div className="py-10 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-white">
                <Users className="size-7 text-[#641C32]" />
              </div>

              <h2 className="mt-5 font-heading text-2xl text-[#253B3B]">
                Find your matching donors
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#737773]">
                Choose a blood group and your location above. Matching active
                donors will appear here after your search.
              </p>
            </div>
          </Reveal>
        ) : isLoading ? (
          <div className="flex flex-col items-center py-12">
            <Loader2 className="size-8 animate-spin text-[#641C32]" />
            <p className="mt-4 text-sm text-[#737773]">
              Finding matching donors...
            </p>
          </div>
        ) : donors.length > 0 ? (
          <>
            <Reveal>
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#A8324A]">
                    Search Results
                  </p>

                  <h2 className="mt-2 font-heading text-3xl text-[#253B3B]">
                    Matching donors
                  </h2>

                  <p className="mt-2 text-sm text-[#737773]">
                    Showing {donors.length} matching donor
                    {donors.length !== 1 ? 's' : ''}.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-[#641C32]">
                    <Droplet className="size-4 fill-[#A8324A]" />
                    <span className="font-semibold">{bloodGroup}</span>
                    <span className="text-[#737773]">·</span>
                    <span>{district}</span>
                    <span className="text-[#737773]">·</span>
                    <span>{upazila}</span>
                  </div>

                  <ExportDonorsPDF donors={donors} />
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {donors.map((donor, index) => (
                <Reveal key={donor._id} delay={index * 0.08} className="h-full">
                  <DonorCard donor={donor} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <Reveal>
            <div className="py-10 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-white">
                <Search className="size-7 text-[#641C32]" />
              </div>

              <h2 className="mt-5 font-heading text-2xl text-[#253B3B]">
                No donors found
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#737773]">
                We couldn&apos;t find active donors matching your selected blood
                group and location. Try another location.
              </p>
            </div>
          </Reveal>
        )}
      </section>
    </main>
  );
}
