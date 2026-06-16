import { getPresets, savePreset, loadPreset, deletePreset } from "@/lib/presets";
import { DEFAULT_FILTER_VALUES } from "@/types/filters";

beforeEach(() => {
  localStorage.clear();
});

describe("presets", () => {
  it("returns empty array when no presets exist", () => {
    expect(getPresets()).toEqual([]);
  });

  it("saves and loads a preset", () => {
    const filters = {
      ...DEFAULT_FILTER_VALUES,
      personTitles: ["CEO"],
      page: 2,
    };
    savePreset("Test Preset", filters);

    const loaded = loadPreset("Test Preset");
    expect(loaded).toEqual(filters);
  });

  it("overwrites a preset with the same name", () => {
    savePreset("MyPreset", {
      ...DEFAULT_FILTER_VALUES,
      personTitles: ["CEO"],
    });
    savePreset("MyPreset", {
      ...DEFAULT_FILTER_VALUES,
      personTitles: ["CTO"],
    });

    const presets = getPresets();
    expect(presets).toHaveLength(1);
    expect(presets[0].filters.personTitles).toEqual(["CTO"]);
  });

  it("deletes a preset", () => {
    savePreset("ToDelete", DEFAULT_FILTER_VALUES);
    expect(getPresets()).toHaveLength(1);

    deletePreset("ToDelete");
    expect(getPresets()).toHaveLength(0);
  });

  it("returns null for non-existent preset", () => {
    expect(loadPreset("NonExistent")).toBeNull();
  });

  it("handles multiple presets", () => {
    savePreset("Preset A", DEFAULT_FILTER_VALUES);
    savePreset("Preset B", {
      ...DEFAULT_FILTER_VALUES,
      personTitles: ["VP"],
    });

    const presets = getPresets();
    expect(presets).toHaveLength(2);
  });
});
