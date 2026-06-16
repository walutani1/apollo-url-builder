import type {
  SeniorityKey,
  EmployeeRangeValue,
  IndustryDictionary,
} from "@/types/filters";

export const BASE_URL = "https://app.apollo.io/#/people";

export const SENIORITY_OPTIONS: { label: string; value: SeniorityKey }[] = [
  { label: "VP", value: "vp" },
  { label: "Head", value: "head" },
  { label: "Director", value: "director" },
  { label: "C Suite", value: "c_suite" },
  { label: "Senior", value: "senior" },
  { label: "Owner", value: "owner" },
  { label: "Founder", value: "founder" },
  { label: "Manager", value: "manager" },
];

export const EMPLOYEE_RANGE_OPTIONS: {
  label: string;
  value: EmployeeRangeValue;
}[] = [
  { label: "1-10", value: "1,10" },
  { label: "11-20", value: "11,20" },
  { label: "21-50", value: "21,50" },
  { label: "51-100", value: "51,100" },
  { label: "101-200", value: "101,200" },
  { label: "201-500", value: "201,500" },
  { label: "501-1,000", value: "501,1000" },
  { label: "1,001-2,000", value: "1001,2000" },
  { label: "2,001-5,000", value: "2001,5000" },
  { label: "5,001-10,000", value: "5001,10000" },
  { label: "10,000+", value: "10001" },
];

export const SEED_INDUSTRIES: IndustryDictionary = {
  "Medical Devices": "5567e1b97369641ea9690200",
  "Hospital & Health Care": "5567cdde73696439812c0000",
  Biotechnology: "5567d08e7369645dbc4b0000",
  Chemicals: "5567e21e73696426a1030000",
  "Medical Practice": "5567d0467369645dbc200000",
  Pharmaceuticals: "5567e0eb73696410e4bd1200",
  Research: "5567e09f736964160ebb0100",
  "Information Technology & Services": "5567cd4773696439b10b0000",
  Animation: "5567e1337369641ad2970000",
  "Industrial Automation": "5567e1337369641ad2970000",
  "Computer Games": "5567cd8b736964540d0f0000",
  "Computer Software": "5567cd4e7369643b70010000",
  "Staffing & Recruiting": "5567e09973696410db020800",
  Semiconductors: "5567e0d87369640e5aa30c00",
  "Mechanical or Industrial Engineering": "5567ce2673696453d95c0000",
  "Consumer Services": "5567d1127261697f2b1d0000",
  "Consumer & Network Security": "5567cd877369644cf94b0000",
  "Computer Hardware": "5567e0d47369641233eb0600",
  "Computer Networking": "5567cdbe7369643b78360000",
  "Information Services": "5567e0c97369640d2b3b1600",
  Internet: "5567cd4d736964397e020000",
  Telecommunications: "5567cd4c7369644d39080000",
  "Electrical/Electronic Manufacturing": "5567cd4c73696439c9030000",
  "Food & Beverages": "5567ce1e7369643b806a0000",
  "Food Production": "5567e1b3736964208b280000",
  Farming: "5567cd4f7369644d2d010000",
  Ranching: "5567fd5a73696442b0f20000",
  "Health, Wellness & Fitness": "5567cddb7369644d250c0000",
};

export const CURATED_LOCATIONS: string[] = [
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "France",
  "Australia",
  "India",
  "Netherlands",
  "Switzerland",
  "Sweden",
  "Ireland",
  "Singapore",
  "Japan",
  "Brazil",
  "Israel",
  "Spain",
  "Italy",
  "Belgium",
  "Denmark",
  "Norway",
  "Finland",
  "Austria",
  "New Zealand",
  "South Korea",
  "China",
  "Mexico",
  "Poland",
  "Portugal",
  "South Africa",
  "United Arab Emirates",
];

// Canonical parameter order as specified
export const PARAM_ORDER = [
  "personTitles",
  "personSeniorities",
  "sortByField",
  "sortAscending",
  "personLocations",
  "organizationIndustryTagIds",
  "organizationNumEmployeesRanges",
  "page",
] as const;
