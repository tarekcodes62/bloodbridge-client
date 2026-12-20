import type { Funding } from '@/types/funding';

interface FundingTableProps {
  fundings: Funding[];
}

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'N/A';
  }

  return parsedDate.toLocaleDateString('en-BD', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function FundingTable({ fundings }: FundingTableProps) {
  if (fundings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D9B99B] bg-white px-5 py-14 text-center">
        <h3 className="font-heading text-2xl text-[#253B3B]">
          No funding records yet
        </h3>
        <p className="mt-2 text-sm text-[#737773]">
          Be the first to support the BloodBridge community.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5DED5] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-150 text-left">
          <thead className="bg-[#F7F3ED]">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#737773]">
                #
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#737773]">
                Supporter
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#737773]">
                Amount
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#737773]">
                Funding Date
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E5DED5]">
            {fundings.map((funding, index) => (
              <tr
                key={funding._id}
                className="transition-colors hover:bg-[#F7F3ED]/60"
              >
                <td className="px-6 py-5 text-sm text-[#737773]">
                  {index + 1}
                </td>

                <td className="px-6 py-5">
                  <p className="font-semibold text-[#253B3B]">
                    {funding.userName}
                  </p>
                  <p className="mt-1 text-xs text-[#737773]">
                    {funding.userEmail}
                  </p>
                </td>

                <td className="px-6 py-5">
                  <span className="font-semibold text-[#641C32]">
                    ৳{funding.amount.toLocaleString('en-BD')}
                  </span>
                </td>

                <td className="px-6 py-5 text-sm text-[#737773]">
                  {formatDate(funding.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
