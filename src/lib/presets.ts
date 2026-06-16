import type { FilterFormValues, Preset } from "@/types/filters";

const STORAGE_KEY = "apollo_filter_presets";

/**
 * Get all saved presets from localStorage.
 */
export function getPresets(): Preset[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as Preset[];
    } catch {
      return [];
    }
  }
  return [];
}

/**
 * Save a named preset. Overwrites if name already exists.
 */
export function savePreset(name: string, filters: FilterFormValues): void {
  const presets = getPresets();
  const existing = presets.findIndex((p) => p.name === name);
  const preset: Preset = {
    name,
    filters,
    createdAt: new Date().toISOString(),
  };

  if (existing >= 0) {
    presets[existing] = preset;
  } else {
    presets.push(preset);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
}

/**
 * Load a preset by name. Returns null if not found.
 */
export function loadPreset(name: string): FilterFormValues | null {
  const presets = getPresets();
  const found = presets.find((p) => p.name === name);
  return found?.filters ?? null;
}

/**
 * Delete a preset by name.
 */
export function deletePreset(name: string): void {
  const presets = getPresets().filter((p) => p.name !== name);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
}
