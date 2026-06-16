import type {
  FilterFormValues,
  IndustryDictionary,
  BuildResult,
} from "@/types/filters";
import { BASE_URL } from "./constants";
import { encodeParamValue, formatEmployeeRange } from "./encoding";

/**
 * Pure, deterministic function to build an Apollo 1.0 People Search URL.
 * Returns either a complete URL or a list of validation errors.
 */
export function buildApolloPeopleUrl(
  filters: FilterFormValues,
  industryDict: IndustryDictionary
): BuildResult {
  const errors: string[] = [];
  const params: string[] = [];

  // Helper to add repeated array params
  const addArrayParams = (key: string, values: string[]) => {
    for (const value of values) {
      params.push(`${key}[]=${encodeParamValue(value)}`);
    }
  };

  // 1. personTitles[] (in user order)
  if (filters.personTitles.length > 0) {
    addArrayParams("personTitles", filters.personTitles);
  }

  // 2. personSeniorities[] (in user order)
  if (filters.personSeniorities.length > 0) {
    addArrayParams("personSeniorities", filters.personSeniorities);
  }

  // 3. sortByField — always included (default "[none]" per Apollo convention)
  const sortField = filters.sortByField || "[none]";
  params.push(`sortByField=${encodeParamValue(sortField)}`);

  // 4. sortAscending — always included
  params.push(`sortAscending=${filters.sortAscending}`);

  // 5. personLocations[] (in user order)
  if (filters.personLocations.length > 0) {
    addArrayParams("personLocations", filters.personLocations);
  }

  // 6. organizationIndustryTagIds[] — resolve names to IDs
  if (filters.selectedIndustryNames.length > 0) {
    const resolvedIds: string[] = [];
    for (const name of filters.selectedIndustryNames) {
      const id = industryDict[name];
      if (!id) {
        errors.push(
          `Industry "${name}" is missing its tag ID. Paste a single-industry Apollo URL or enter the ID manually to resolve it.`
        );
      } else {
        resolvedIds.push(id);
      }
    }
    // Only add IDs if there are no errors (we block on any missing ID)
    if (errors.length === 0) {
      addArrayParams("organizationIndustryTagIds", resolvedIds);
    }
  }

  // 7. organizationNumEmployeesRanges[]
  if (filters.organizationNumEmployeesRanges.length > 0) {
    for (const range of filters.organizationNumEmployeesRanges) {
      params.push(
        `organizationNumEmployeesRanges[]=${formatEmployeeRange(range)}`
      );
    }
  }

  // 8. page
  params.push(`page=${filters.page}`);

  // If there are errors, return them without a URL
  if (errors.length > 0) {
    return { url: "", errors };
  }

  const queryString = params.join("&");
  return {
    url: `${BASE_URL}?${queryString}`,
    errors: [],
  };
}
