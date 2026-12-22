'use client';

import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { toast } from 'sonner';

import { apiRequest } from '@/lib/api/api-client';

type StatisticsPeriod = 'daily' | 'weekly' | 'monthly';

type StatisticsItem = {
  label: string;
  requests: number;
};

type StatisticsResponse = {
  success: boolean;
  data: StatisticsItem[];
  message?: string;
};

export function DonationRequestStatistics() {
  const [period, setPeriod] = useState<StatisticsPeriod>('daily');
  const [statistics, setStatistics] = useState<StatisticsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setIsLoading(true);

        const response = await apiRequest<StatisticsResponse>(
          `/admin/donation-requests/statistics?period=${period}`,
        );

        setStatistics(response.data);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : 'Failed to load donation statistics.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, [period]);

  return (
    <section className="rounded-2xl border border-[#E5DED5] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-heading text-xl text-[#253B3B] sm:text-2xl">
            Donation Request Statistics
          </h2>
          <p className="mt-1 text-sm text-[#737773]">
            Track donation requests over time.
          </p>
        </div>

        <div className="flex gap-2">
          {(['daily', 'weekly', 'monthly'] as const).map(item => (
            <button
              key={item}
              type="button"
              onClick={() => setPeriod(item)}
              className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition-colors ${
                period === item
                  ? 'bg-[#641C32] text-white'
                  : 'bg-[#F7F3ED] text-[#253B3B] hover:bg-[#EDE5DC]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="h-75 w-full">
        {isLoading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#E5DED5] border-t-[#641C32]" />
          </div>
        ) : statistics.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-[#737773]">
            No donation request statistics available.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={statistics}
              margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5DED5"
              />

              <XAxis
                dataKey="label"
                tick={{ fill: '#737773', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fill: '#737773', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                cursor={{ fill: '#F7F3ED' }}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #E5DED5',
                }}
              />

              <Bar
                dataKey="requests"
                name="Donation Requests"
                fill="#641C32"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
