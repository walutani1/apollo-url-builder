import { z } from "zod/v4";

const seniorityValues = [
  "vp",
  "head",
  "director",
  "c_suite",
  "senior",
  "owner",
  "founder",
  "manager",
] as const;

const employeeRangeValues = [
  "1,10",
  "11,20",
  "21,50",
  "51,100",
  "101,200",
  "201,500",
  "501,1000",
  "1001,2000",
  "2001,5000",
  "5001,10000",
  "10001",
] as const;

export const filterFormSchema = z.object({
  personTitles: z.array(z.string().trim().min(1, "Title cannot be empty")),
  personSeniorities: z.array(z.enum(seniorityValues)),
  personLocations: z.array(z.string().trim().min(1, "Location cannot be empty")),
  organizationNumEmployeesRanges: z.array(z.enum(employeeRangeValues)),
  selectedIndustryNames: z.array(z.string().min(1)),
  page: z.number().int().min(1, "Page must be at least 1"),
  sortByField: z.string(),
  sortAscending: z.boolean(),
});

export type FilterFormSchema = z.infer<typeof filterFormSchema>;
