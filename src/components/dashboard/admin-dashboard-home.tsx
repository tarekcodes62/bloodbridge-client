'use client';

import { useEffect, useState } from 'react';
import { Users, Wallet, Droplets } from 'lucide-react';
import { toast } from 'sonner';

import { apiRequest } from '@/lib/api/api-client';
import { DashboardStatistics } from '@/types/dashboard';
import { ApiResponse } from '@/types/api';

import { DashboardWelcome } from './dashboard-welcome';
import { StatisticsCard } from './statistics-card';
import { DonationRequestStatistics } from './donation-request-statistics';
import { Reveal } from '@/components/shared/reveal';

interface AdminDashboardHomeProps {
  name: string;
  role: 'admin' | 'volunteer';
}

export function AdminDashboardHome({ name, role }: AdminDashboardHomeProps) {
  const [statistics, setStatistics] = useState<DashboardStatistics | null>(
    null,
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchStatistics = async () => {
      try {
        const result = await apiRequest<ApiResponse<DashboardStatistics>>(
          '/dashboard/statistics',
        );

        if (active) {
          setStatistics(result.data);
        }
      } catch (error) {
        if (active) {
          toast.error(
            error instanceof Error
              ? error.message
              : 'Failed to load dashboard statistics.',
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchStatistics();

    return () => {
      active = false;
    };
  }, []);

  const isAdmin = role === 'admin';

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <Reveal>
        <DashboardWelcome
          name={name}
          description={
            isAdmin
              ? 'Manage BloodBridge activities, monitor donations, and help connect people in need with generous donors.'
              : 'Stay informed about donation activities and help keep the BloodBridge community moving.'
          }
        />
      </Reveal>

      {/* Statistics Section */}
      <section>
        <Reveal>
          <div className="mb-5">
            <h2 className="font-heading text-2xl text-[#253B3B]">
              {isAdmin ? 'Platform Overview' : 'Community Overview'}
            </h2>

            <p className="mt-1 text-sm text-[#737773]">
              A quick overview of BloodBridge activities.
            </p>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map(item => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl bg-[#E5DED5]/60"
              />
            ))}
          </div>
        ) : statistics ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Reveal delay={0.05}>
              <StatisticsCard
                title="Total Users"
                value={statistics.totalUsers.toLocaleString()}
                description="Registered members in BloodBridge"
                icon={<Users className="size-6" />}
              />
            </Reveal>

            <Reveal delay={0.15}>
              <StatisticsCard
                title="Total Funding"
                value={`৳${statistics.totalFunding.toLocaleString()}`}
                description="Total successful contributions"
                icon={<Wallet className="size-6" />}
              />
            </Reveal>

            <Reveal delay={0.25}>
              <StatisticsCard
                title="Donation Requests"
                value={statistics.totalDonationRequests.toLocaleString()}
                description="Total requests created on the platform"
                icon={<Droplets className="size-6" />}
              />
            </Reveal>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E5DED5] bg-white p-8 text-center">
            <p className="text-sm text-[#737773]">
              Dashboard statistics could not be loaded.
            </p>
          </div>
        )}
      </section>

      {/* Donation Statistics Chart */}
      <Reveal delay={0.15}>
        <DonationRequestStatistics />
      </Reveal>
    </div>
  );
}
