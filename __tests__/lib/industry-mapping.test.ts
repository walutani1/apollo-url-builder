import {
  getIndustryDictionary,
  addIndustry,
  removeIndustry,
  extractIndustryIdsFromUrl,
  exportIndustryDictionary,
  importIndustryDictionary,
} from "@/lib/industry-mapping";
import { SEED_INDUSTRIES } from "@/lib/constants";

beforeEach(() => {
  localStorage.clear();
});

describe("getIndustryDictionary", () => {
  it("seeds with default industries on first load", () => {
    const dict = getIndustryDictionary();
    expect(dict).toEqual(SEED_INDUSTRIES);
  });

  it("merges stored entries over the seed defaults", () => {
    const custom = { Custom: "abc123" };
    localStorage.setItem("apollo_industry_dict", JSON.stringify(custom));
    const dict = getIndustryDictionary();
    // The stored custom entry is present...
    expect(dict["Custom"]).toBe("abc123");
    // ...and seed defaults are still merged in so newly shipped seeds appear.
    expect(dict["Medical Devices"]).toBe(SEED_INDUSTRIES["Medical Devices"]);
  });
});

describe("addIndustry", () => {
  it("adds a new industry and persists it", () => {
    addIndustry("Automotive", "auto123");
    const dict = getIndustryDictionary();
    expect(dict["Automotive"]).toBe("auto123");
    // Should also have the seed industries
    expect(dict["Medical Devices"]).toBe("5567e1b97369641ea9690200");
  });
});

describe("removeIndustry", () => {
  it("removes a user-added industry from the dictionary", () => {
    addIndustry("Automotive", "auto123");
    expect(getIndustryDictionary()["Automotive"]).toBe("auto123");
    removeIndustry("Automotive");
    const updated = getIndustryDictionary();
    expect(updated["Automotive"]).toBeUndefined();
  });
});

describe("extractIndustryIdsFromUrl", () => {
  it("extracts a single industry ID from an Apollo URL", () => {
    const url =
      "https://app.apollo.io/#/people?organizationIndustryTagIds[]=5567e1b97369641ea9690200&page=1";
    const ids = extractIndustryIdsFromUrl(url);
    expect(ids).toEqual(["5567e1b97369641ea9690200"]);
  });

  it("extracts multiple industry IDs", () => {
    const url =
      "https://app.apollo.io/#/people?organizationIndustryTagIds[]=aaa&organizationIndustryTagIds[]=bbb";
    const ids = extractIndustryIdsFromUrl(url);
    expect(ids).toEqual(["aaa", "bbb"]);
  });

  it("returns empty array for URL without industry params", () => {
    const url = "https://app.apollo.io/#/people?page=1";
    const ids = extractIndustryIdsFromUrl(url);
    expect(ids).toEqual([]);
  });

  it("handles URL-encoded brackets", () => {
    const url =
      "https://app.apollo.io/#/people?organizationIndustryTagIds%5B%5D=abc123";
    const ids = extractIndustryIdsFromUrl(url);
    expect(ids).toEqual(["abc123"]);
  });
});

describe("export/import", () => {
  it("exports dictionary as JSON", () => {
    getIndustryDictionary(); // seed
    const json = exportIndustryDictionary();
    const parsed = JSON.parse(json);
    expect(parsed).toEqual(SEED_INDUSTRIES);
  });

  it("imports and merges with existing dictionary", () => {
    getIndustryDictionary(); // seed
    const imported = { Automotive: "auto123", Chemicals: "override" };
    const merged = importIndustryDictionary(JSON.stringify(imported));
    expect(merged["Automotive"]).toBe("auto123");
    expect(merged["Chemicals"]).toBe("override");
    expect(merged["Medical Devices"]).toBe("5567e1b97369641ea9690200");
  });
});
