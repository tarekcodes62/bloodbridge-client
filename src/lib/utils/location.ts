import districtsJson from '@/data/bangladesh/districts.json';
import upazilasJson from '@/data/bangladesh/upazilas.json';

import type { District, Upazila } from '@/types/location';

type GeoJsonEntry = {
  type: string;
  data?: unknown[];
};

const getJsonData = (json: GeoJsonEntry[]): unknown[] => {
  const tableEntry = json.find(item => item.type === 'table');

  return Array.isArray(tableEntry?.data) ? tableEntry.data : [];
};

const districts = getJsonData(districtsJson) as District[];
const upazilas = getJsonData(upazilasJson) as Upazila[];

export const getDistricts = (): District[] => districts;

export const getUpazilas = (): Upazila[] => upazilas;

export const getUpazilasByDistrictId = (districtId: string): Upazila[] => {
  return upazilas.filter(upazila => upazila.district_id === districtId);
};
