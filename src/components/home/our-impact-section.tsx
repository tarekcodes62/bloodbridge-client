'use client';

import { useEffect, useState } from 'react';
import { Users, HandHeart, Droplets, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';

interface Statistics {
  totalUsers: number;
  totalFunding: number;
  totalDonationRequests: number;
}

interface ApiResponse {
  success: boolean;
  data: Statistics;
}

const initialStatistics: Statistics = {
  totalUsers: 0,
  totalFunding: 0,
  totalDonationRequests: 0,
};

const impactItems = [
  {
    key: 'totalUsers',
    label: 'Community Members',
    description: 'People united by the purpose of saving lives.',
    icon: Users,
    suffix: '+',
  },
  {
    key: 'totalDonationRequests',
    label: 'Blood Requests',
    description: 'People reaching out when every moment matters.',
    icon: Droplets,
    suffix: '+',
  },
  {
    key: 'totalFunding',
    label: 'Total Contributions',
    description: 'Support that helps keep our mission moving.',
    icon: HandHeart,
    suffix: '',
    currency: true,
  },
] as const;

export function OurImpactSection() {
  const [statistics, setStatistics] = useState<Statistics>(initialStatistics);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '');

        if (!baseUrl) {
          throw new Error('API URL is not configured.');
        }

        const apiBaseUrl = baseUrl.endsWith('/api')
          ? baseUrl
          : `${baseUrl}/api`;

        const response = await fetch(`${apiBaseUrl}/public/statistics`, {
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch statistics.');
        }

        const result: ApiResponse = await response.json();

        if (!result.success || !result.data) {
          throw new Error('Invalid statistics response.');
        }

        setStatistics(result.data);
      } catch (err) {
        console.error('Statistics fetch error:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  const formatValue = (value: number, currency = false) => {
    const formatted = new Intl.NumberFormat('en-BD', {
      maximumFractionDigits: 0,
    }).format(value);

    return currency ? `৳${formatted}` : formatted;
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#641C32] py-20 sm:py-24 lg:py-28">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[300px] w-[300px] rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-[#A8324A]/20 blur-3xl"
      />

      <div className="container-custom relative">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9B99B]/30 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C8AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9B99B]" />
              Our Impact
            </span>

            <h2 className="mt-6 font-heading text-4xl leading-tight text-[#F7F3ED] sm:text-5xl lg:text-6xl">
              Small Acts.
              <br />
              <span className="text-[#D9B99B]">Life-changing Impact.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#F7F3ED]/65 sm:text-base">
              Behind every number is a person, a helping hand, and a story of
              hope. Together, we are building a community where every drop
              connects a life.
            </p>
          </div>
        </Reveal>

        {error ? (
          <p className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-8 text-center text-sm text-[#F7F3ED]/70">
            Impact statistics are currently unavailable.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {impactItems.map((item, index) => {
              const Icon = item.icon;
              const value = statistics[item.key];

              return (
                <Reveal key={item.key}>
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#F7F3ED] p-7 shadow-[0_18px_50px_rgba(20,0,8,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(20,0,8,0.22)] sm:p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#641C32]/[0.07] text-[#A8324A] transition-colors duration-300 group-hover:bg-[#641C32] group-hover:text-white">
                        <Icon size={23} strokeWidth={1.7} />
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="text-[#A8324A]/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A8324A]"
                      />
                    </div>

                    <div className="mt-10">
                      <p className="font-heading text-4xl tracking-tight text-[#641C32] sm:text-5xl">
                        {loading
                          ? '...'
                          : formatValue(
                              value,
                              'currency' in item && item.currency,
                            )}
                        {!loading && item.suffix}
                      </p>

                      <h3 className="mt-4 text-base font-bold text-[#253B3B]">
                        {item.label}
                      </h3>

                      <p className="mt-2 max-w-xs text-sm leading-6 text-[#737773]">
                        {item.description}
                      </p>
                    </div>

                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#A8324A] transition-all duration-500 group-hover:w-full" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <Reveal>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-5">
            <span className="text-sm text-[#F7F3ED]/55">
              Every Drop Connects a Life.
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#D9B99B]/60 sm:block" />
            <span className="text-sm font-medium text-[#D9B99B]">
              Be part of the change.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
