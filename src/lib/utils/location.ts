import districtsJson from '@/data/bangladesh/districts.json';
import upazilasJson from '@/data/bangladesh/upazilas.json';

import type { District, Upazila } from '@/types/location';

type JsonData = {
  type: string;
  data?: unknown[];
};

const getJsonData = (json: JsonData[]): unknown[] => {
  const dataEntry = json.find(item => item.type === 'data');

  return dataEntry?.data ?? [];
};

const districts = getJsonData(districtsJson) as District[];
const upazilas = getJsonData(upazilasJson) as Upazila[];

export const getDistricts = (): District[] => districts;

export const getUpazilas = (): Upazila[] => upazilas;

export const getUpazilasByDistrictId = (districtId: number): Upazila[] => {
  return upazilas.filter(upazila => upazila.district_id === districtId);
};
