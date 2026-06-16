import type { IndustryDictionary } from "@/types/filters";
import { SEED_INDUSTRIES } from "./constants";

const STORAGE_KEY = "apollo_industry_dict";

/**
 * Get the industry dictionary from localStorage, seeding with defaults if empty.
 */
export function getIndustryDictionary(): IndustryDictionary {
  if (typeof window === "undefined") return { ...SEED_INDUSTRIES };

  const stored = localStorage.getItem(STORAGE_KEY);
  // Merge seed defaults under stored data so new seeds always appear
  const parsed = stored ? (() => { try { return JSON.parse(stored) as IndustryDictionary; } catch { return null; } })() : null;
  const merged = { ...SEED_INDUSTRIES, ...parsed };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  return merged;
}

/**
 * Save the entire industry dictionary to localStorage.
 */
export function setIndustryDictionary(dict: IndustryDictionary): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dict));
}

/**
 * Add a single industry to the dictionary.
 */
export function addIndustry(name: string, id: string): void {
  const dict = getIndustryDictionary();
  dict[name] = id;
  setIndustryDictionary(dict);
}

/**
 * Remove a single industry from the dictionary.
 */
export function removeIndustry(name: string): void {
  const dict = getIndustryDictionary();
  delete dict[name];
  setIndustryDictionary(dict);
}

/**
 * Extract industry tag IDs from an Apollo URL.
 * Returns an array of ID strings found in the URL.
 */
export function extractIndustryIdsFromUrl(url: string): string[] {
  const ids: string[] = [];
  // Match organizationIndustryTagIds[]=VALUE patterns
  const regex = /organizationIndustryTagIds(?:%5B%5D|\[\])=([^&]+)/gi;
  let match;
  while ((match = regex.exec(url)) !== null) {
    const id = decodeURIComponent(match[1]);
    if (id) ids.push(id);
  }
  return ids;
}

/**
 * Export the industry dictionary as a JSON string.
 */
export function exportIndustryDictionary(): string {
  const dict = getIndustryDictionary();
  return JSON.stringify(dict, null, 2);
}

/**
 * Import an industry dictionary from a JSON string. Merges with existing.
 */
export function importIndustryDictionary(json: string): IndustryDictionary {
  const imported = JSON.parse(json) as IndustryDictionary;
  const current = getIndustryDictionary();
  const merged = { ...current, ...imported };
  setIndustryDictionary(merged);
  return merged;
}
