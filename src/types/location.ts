export interface District {
  id: number;
  division_id: number;
  name: string;
  bn_name: string;
}

export interface Upazila {
  id: number;
  district_id: number;
  name: string;
  bn_name: string;
}
