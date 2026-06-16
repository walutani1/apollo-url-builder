export type SeniorityKey =
  | "vp"
  | "head"
  | "director"
  | "c_suite"
  | "senior"
  | "owner"
  | "founder"
  | "manager";

export type EmployeeRangeValue =
  | "1,10"
  | "11,20"
  | "21,50"
  | "51,100"
  | "101,200"
  | "201,500"
  | "501,1000"
  | "1001,2000"
  | "2001,5000"
  | "5001,10000"
  | "10001";

export interface FilterFormValues {
  personTitles: string[];
  personSeniorities: SeniorityKey[];
  personLocations: string[];
  organizationNumEmployeesRanges: EmployeeRangeValue[];
  selectedIndustryNames: string[];
  page: number;
  sortByField: string;
  sortAscending: boolean;
}

export interface IndustryEntry {
  name: string;
  id: string;
}

export interface IndustryDictionary {
  [name: string]: string; // name -> tag ID
}

export interface Preset {
  name: string;
  filters: FilterFormValues;
  createdAt: string;
}

export interface BuildResult {
  url: string;
  errors: string[];
}

export const DEFAULT_FILTER_VALUES: FilterFormValues = {
  personTitles: [],
  personSeniorities: [],
  personLocations: [],
  organizationNumEmployeesRanges: [],
  selectedIndustryNames: [],
  page: 1,
  sortByField: "[none]",
  sortAscending: false,
};
