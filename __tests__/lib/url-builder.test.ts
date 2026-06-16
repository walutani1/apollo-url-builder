import { buildApolloPeopleUrl } from "@/lib/url-builder";
import type { FilterFormValues, IndustryDictionary } from "@/types/filters";
import { DEFAULT_FILTER_VALUES } from "@/types/filters";

const INDUSTRY_DICT: IndustryDictionary = {
  "Medical Devices": "5567e1b97369641ea9690200",
  "Hospital & Health Care": "5567cdde73696439812c0000",
  Research: "5567e09f736964160ebb0100",
};

function makeFilters(
  overrides: Partial<FilterFormValues> = {}
): FilterFormValues {
  return { ...DEFAULT_FILTER_VALUES, ...overrides };
}

describe("buildApolloPeopleUrl", () => {
  it("generates base URL with just page for empty filters", () => {
    const result = buildApolloPeopleUrl(makeFilters(), INDUSTRY_DICT);
    expect(result.errors).toHaveLength(0);
    expect(result.url).toBe("https://app.apollo.io/#/people?sortByField=%5Bnone%5D&sortAscending=false&page=1");
  });

  it("includes personTitles in user order", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ personTitles: ["CEO", "CTO"] }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain(
      "personTitles[]=CEO&personTitles[]=CTO"
    );
  });

  it("encodes special characters in titles", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ personTitles: ["R&D", "VP (Sales)"] }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain("personTitles[]=R%26D");
    expect(result.url).toContain("personTitles[]=VP%20%28Sales%29");
  });

  it("includes personSeniorities with correct values", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ personSeniorities: ["vp", "c_suite"] }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain(
      "personSeniorities[]=vp&personSeniorities[]=c_suite"
    );
  });

  it("includes sortByField encoded", () => {
    const result = buildApolloPeopleUrl(makeFilters(), INDUSTRY_DICT);
    expect(result.url).toContain("sortByField=%5Bnone%5D");
  });

  it("includes personLocations encoded", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ personLocations: ["United States", "United Kingdom"] }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain(
      "personLocations[]=United%20States"
    );
    expect(result.url).toContain(
      "personLocations[]=United%20Kingdom"
    );
  });

  it("resolves industry names to IDs", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ selectedIndustryNames: ["Medical Devices"] }),
      INDUSTRY_DICT
    );
    expect(result.errors).toHaveLength(0);
    expect(result.url).toContain(
      "organizationIndustryTagIds[]=5567e1b97369641ea9690200"
    );
  });

  it("blocks output when industry ID is missing", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ selectedIndustryNames: ["Unknown Industry"] }),
      INDUSTRY_DICT
    );
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.url).toBe("");
    expect(result.errors[0]).toContain("Unknown Industry");
  });

  it("blocks output when any industry ID is missing (even if others are valid)", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({
        selectedIndustryNames: ["Medical Devices", "Unknown Industry"],
      }),
      INDUSTRY_DICT
    );
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.url).toBe("");
  });

  it("encodes employee ranges correctly — bounded", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ organizationNumEmployeesRanges: ["101,200"] }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain(
      "organizationNumEmployeesRanges[]=101%2C200"
    );
  });

  it("encodes employee ranges correctly — open-ended 10000+", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ organizationNumEmployeesRanges: ["10001"] }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain(
      "organizationNumEmployeesRanges[]=10001"
    );
  });

  it("maintains deterministic canonical parameter order", () => {
    const filters = makeFilters({
      personTitles: ["Research scientist"],
      personSeniorities: ["vp"],
      personLocations: ["United States"],
      selectedIndustryNames: ["Medical Devices"],
      organizationNumEmployeesRanges: ["101,200"],
      page: 1,
      sortByField: "[none]",
      sortAscending: false,
    });

    const result = buildApolloPeopleUrl(filters, INDUSTRY_DICT);
    expect(result.errors).toHaveLength(0);

    const url = result.url;
    const qs = url.split("?")[1];
    const paramKeys = qs.split("&").map((p) => p.split("=")[0]);

    // Verify canonical order
    const titleIdx = paramKeys.indexOf("personTitles[]");
    const seniorityIdx = paramKeys.indexOf("personSeniorities[]");
    const sortFieldIdx = paramKeys.indexOf("sortByField");
    const sortAscIdx = paramKeys.indexOf("sortAscending");
    const locationIdx = paramKeys.indexOf("personLocations[]");
    const industryIdx = paramKeys.indexOf("organizationIndustryTagIds[]");
    const employeeIdx = paramKeys.indexOf(
      "organizationNumEmployeesRanges[]"
    );
    const pageIdx = paramKeys.indexOf("page");

    expect(titleIdx).toBeLessThan(seniorityIdx);
    expect(seniorityIdx).toBeLessThan(sortFieldIdx);
    expect(sortFieldIdx).toBeLessThan(sortAscIdx);
    expect(sortAscIdx).toBeLessThan(locationIdx);
    expect(locationIdx).toBeLessThan(industryIdx);
    expect(industryIdx).toBeLessThan(employeeIdx);
    expect(employeeIdx).toBeLessThan(pageIdx);
  });

  it("produces the same URL for the same input (deterministic)", () => {
    const filters = makeFilters({
      personTitles: ["CEO", "CTO"],
      personSeniorities: ["director", "vp"],
      personLocations: ["Canada"],
      selectedIndustryNames: ["Research"],
      organizationNumEmployeesRanges: ["201,500"],
      page: 2,
    });

    const result1 = buildApolloPeopleUrl(filters, INDUSTRY_DICT);
    const result2 = buildApolloPeopleUrl(filters, INDUSTRY_DICT);
    expect(result1.url).toBe(result2.url);
  });

  it("keys use literal [] brackets, never encoded as %5B%5D", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({
        personTitles: ["CEO"],
        personSeniorities: ["vp"],
        personLocations: ["US"],
        selectedIndustryNames: ["Research"],
        organizationNumEmployeesRanges: ["1,10"],
      }),
      INDUSTRY_DICT
    );
    expect(result.url).toContain("personTitles[]=");
    expect(result.url).toContain("personSeniorities[]=");
    expect(result.url).toContain("personLocations[]=");
    expect(result.url).toContain("organizationIndustryTagIds[]=");
    expect(result.url).toContain("organizationNumEmployeesRanges[]=");
    // Must NOT contain encoded brackets in keys
    expect(result.url).not.toContain("personTitles%5B%5D");
    expect(result.url).not.toContain("personSeniorities%5B%5D");
    expect(result.url).not.toContain("personLocations%5B%5D");
    expect(result.url).not.toContain("organizationIndustryTagIds%5B%5D");
    expect(result.url).not.toContain("organizationNumEmployeesRanges%5B%5D");
  });

  it("always includes sortByField and sortAscending even with empty sortByField", () => {
    const result = buildApolloPeopleUrl(
      makeFilters({ sortByField: "" }),
      INDUSTRY_DICT
    );
    // Should fall back to [none] when empty
    expect(result.url).toContain("sortByField=%5Bnone%5D");
    expect(result.url).toContain("sortAscending=false");
  });

  it("matches the spec example output", () => {
    const filters = makeFilters({
      personTitles: ["Research scientist", "R&D"],
      personSeniorities: ["vp"],
      personLocations: ["United States"],
      selectedIndustryNames: ["Medical Devices"],
      organizationNumEmployeesRanges: ["101,200"],
      page: 1,
      sortByField: "[none]",
      sortAscending: false,
    });

    const result = buildApolloPeopleUrl(filters, INDUSTRY_DICT);
    expect(result.errors).toHaveLength(0);

    const expected =
      "https://app.apollo.io/#/people?" +
      "personTitles[]=Research%20scientist&" +
      "personTitles[]=R%26D&" +
      "personSeniorities[]=vp&" +
      "sortByField=%5Bnone%5D&" +
      "sortAscending=false&" +
      "personLocations[]=United%20States&" +
      "organizationIndustryTagIds[]=5567e1b97369641ea9690200&" +
      "organizationNumEmployeesRanges[]=101%2C200&" +
      "page=1";

    expect(result.url).toBe(expected);
  });
});
