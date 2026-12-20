'use client';

import { getDistricts, getUpazilasByDistrictId } from '@/lib/utils/location';

interface LocationSelectProps {
  district: string;
  upazila: string;
  onDistrictChange: (value: string) => void;
  onUpazilaChange: (value: string) => void;
}

export const LocationSelect = ({
  district,
  upazila,
  onDistrictChange,
  onUpazilaChange,
}: LocationSelectProps) => {
  const districts = getDistricts();

  const selectedDistrict = districts.find(item => item.name === district);

  const upazilas = selectedDistrict
    ? getUpazilasByDistrictId(selectedDistrict.id)
    : [];

  const handleDistrictChange = (value: string) => {
    onDistrictChange(value);

    // Reset upazila when district changes
    onUpazilaChange('');
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* District Select */}
      <div className="space-y-2">
        <label htmlFor="district" className="text-sm font-medium">
          District
        </label>

        <select
          id="district"
          value={district}
          onChange={event => handleDistrictChange(event.target.value)}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-red-600"
        >
          <option value="">Select District</option>

          {districts.map(item => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* Upazila Select */}
      <div className="space-y-2">
        <label htmlFor="upazila" className="text-sm font-medium">
          Upazila
        </label>

        <select
          id="upazila"
          value={upazila}
          onChange={event => onUpazilaChange(event.target.value)}
          disabled={!district}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-red-600 disabled:cursor-not-allowed disabled:bg-gray-100"
        >
          <option value="">Select Upazila</option>

          {upazilas.map(item => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
