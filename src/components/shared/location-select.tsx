'use client';

import { getDistricts, getUpazilasByDistrictId } from '@/lib/utils/location';

import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface LocationSelectProps {
  district: string;
  upazila: string;
  onDistrictChange: (value: string) => void;
  onUpazilaChange: (value: string) => void;
}

export function LocationSelect({
  district,
  upazila,
  onDistrictChange,
  onUpazilaChange,
}: LocationSelectProps) {
  const districts = getDistricts();

  const selectedDistrict = districts.find(item => item.name === district);

  const upazilas = selectedDistrict
    ? getUpazilasByDistrictId(selectedDistrict.id)
    : [];

  const handleDistrictChange = (value: string | null) => {
    const nextDistrict = value ?? '';

    onDistrictChange(nextDistrict);
    onUpazilaChange('');
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div className="min-w-0 space-y-2">
        <Label htmlFor="district">District</Label>

        <Select value={district || null} onValueChange={handleDistrictChange}>
          <SelectTrigger
            id="district"
            className="h-12 w-full min-w-0 rounded-xl border-[#E5DED5]"
          >
            <SelectValue placeholder="Select district" />
          </SelectTrigger>

          <SelectContent>
            {districts.map(item => (
              <SelectItem key={item.id} value={item.name}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-w-0 space-y-2">
        <Label htmlFor="upazila">Upazila</Label>

        <Select
          value={upazila || null}
          onValueChange={value => onUpazilaChange(value ?? '')}
          disabled={!selectedDistrict}
        >
          <SelectTrigger
            id="upazila"
            className="h-12 w-full min-w-0 rounded-xl border-[#E5DED5]"
          >
            <SelectValue placeholder="Select upazila" />
          </SelectTrigger>

          <SelectContent>
            {upazilas.map(item => (
              <SelectItem key={item.id} value={item.name}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
