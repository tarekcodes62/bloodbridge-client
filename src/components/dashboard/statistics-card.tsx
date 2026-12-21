import type { ReactNode } from 'react';

interface StatisticsCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}

export function StatisticsCard({
  title,
  value,
  description,
  icon,
}: StatisticsCardProps) {
  return (
    <div className="rounded-2xl border border-[#E5DED5] bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#737773]">{title}</p>
          <h2 className="mt-3 font-heading text-3xl text-[#253B3B]">{value}</h2>
        </div>

        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#641C32]">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-xs text-[#737773]">{description}</p>
    </div>
  );
}
