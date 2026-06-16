"use client";

import { useState, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FilterPanel } from "./filters/filter-panel";
import { OutputPanel } from "./output/output-panel";
import { PresetManager } from "./presets/preset-manager";
import { IndustryManager } from "./industry/industry-manager";
import { buildApolloPeopleUrl } from "@/lib/url-builder";
import { filterFormSchema } from "@/lib/schemas";
import {
  getIndustryDictionary,
  setIndustryDictionary,
  addIndustry,
} from "@/lib/industry-mapping";
import {
  getPresets,
  savePreset,
  loadPreset,
  deletePreset,
} from "@/lib/presets";
import type {
  FilterFormValues,
  IndustryDictionary,
  Preset,
} from "@/types/filters";
import { DEFAULT_FILTER_VALUES } from "@/types/filters";

export function ApolloUrlBuilder() {
  // SSR is disabled via dynamic import, so localStorage is always available
  const [industryDict, setIndustryDict] = useState<IndustryDictionary>(
    () => getIndustryDictionary()
  );
  const [presets, setPresets] = useState<Preset[]>(() => getPresets());
  const [deduplicate, setDeduplicate] = useState(false);

  // react-hook-form with zod validation
  const { control, reset, getValues } = useForm<FilterFormValues>({
    resolver: zodResolver(filterFormSchema),
    defaultValues: DEFAULT_FILTER_VALUES,
    mode: "onChange",
  });

  // Watch all form values reactively for URL generation
  const filters = useWatch({ control }) as FilterFormValues;

  // Build the URL reactively from watched form values
  const buildResult = useMemo(
    () => buildApolloPeopleUrl(filters, industryDict),
    [filters, industryDict]
  );

  const hasFilters =
    filters.personTitles?.length > 0 ||
    filters.personSeniorities?.length > 0 ||
    filters.personLocations?.length > 0 ||
    filters.organizationNumEmployeesRanges?.length > 0 ||
    filters.selectedIndustryNames?.length > 0;

  const handleFiltersChange = (newFilters: FilterFormValues) => {
    // Use reset to batch-update all fields while keeping form state consistent
    reset(newFilters, { keepDefaultValues: true });
  };

  const handleAddIndustry = (name: string, id: string) => {
    addIndustry(name, id);
    setIndustryDict(getIndustryDictionary());
  };

  const handleImportIndustries = (imported: IndustryDictionary) => {
    const merged = { ...industryDict, ...imported };
    setIndustryDictionary(merged);
    setIndustryDict(merged);
  };

  const handleSavePreset = (name: string) => {
    savePreset(name, getValues());
    setPresets(getPresets());
  };

  const handleLoadPreset = (name: string) => {
    const loaded = loadPreset(name);
    if (loaded) {
      reset(loaded, { keepDefaultValues: true });
    }
  };

  const handleDeletePreset = (name: string) => {
    deletePreset(name);
    setPresets(getPresets());
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">
            Apollo 1.0 URL Builder
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Build deterministic Apollo People Search URLs with explicit query
            parameters
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel — Filters */}
          <div className="space-y-6">
            <FilterPanel
              filters={filters}
              industryDict={industryDict}
              deduplicate={deduplicate}
              onDeduplicateChange={setDeduplicate}
              onFiltersChange={handleFiltersChange}
              onAddIndustry={handleAddIndustry}
            />
            <IndustryManager
              industryDict={industryDict}
              onImport={handleImportIndustries}
            />
          </div>

          {/* Right Panel — Output */}
          <div className="space-y-6">
            <OutputPanel
              url={buildResult.url}
              errors={buildResult.errors}
              hasFilters={hasFilters}
            />
            <PresetManager
              currentFilters={filters}
              presets={presets}
              onSave={handleSavePreset}
              onLoad={handleLoadPreset}
              onDelete={handleDeletePreset}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
