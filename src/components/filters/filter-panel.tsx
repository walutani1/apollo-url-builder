"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { JobTitlesInput } from "./job-titles-input";
import { SenioritySelect } from "./seniority-select";
import { LocationSelect } from "./location-select";
import { EmployeeRangeSelect } from "./employee-range-select";
import { IndustrySelect } from "./industry-select";
import { SortingControls } from "./sorting-controls";
import type {
  FilterFormValues,
  SeniorityKey,
  EmployeeRangeValue,
  IndustryDictionary,
} from "@/types/filters";

interface FilterPanelProps {
  filters: FilterFormValues;
  industryDict: IndustryDictionary;
  deduplicate: boolean;
  onDeduplicateChange: (deduplicate: boolean) => void;
  onFiltersChange: (filters: FilterFormValues) => void;
  onAddIndustry: (name: string, id: string) => void;
}

export function FilterPanel({
  filters,
  industryDict,
  deduplicate,
  onDeduplicateChange,
  onFiltersChange,
  onAddIndustry,
}: FilterPanelProps) {
  const update = (partial: Partial<FilterFormValues>) => {
    onFiltersChange({ ...filters, ...partial });
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <JobTitlesInput
          value={filters.personTitles}
          onChange={(personTitles) => update({ personTitles })}
          deduplicate={deduplicate}
          onDeduplicateChange={onDeduplicateChange}
        />
        <Separator />
        <SenioritySelect
          value={filters.personSeniorities}
          onChange={(personSeniorities: SeniorityKey[]) =>
            update({ personSeniorities })
          }
        />
        <Separator />
        <LocationSelect
          value={filters.personLocations}
          onChange={(personLocations) => update({ personLocations })}
        />
        <Separator />
        <EmployeeRangeSelect
          value={filters.organizationNumEmployeesRanges}
          onChange={(organizationNumEmployeesRanges: EmployeeRangeValue[]) =>
            update({ organizationNumEmployeesRanges })
          }
        />
        <Separator />
        <IndustrySelect
          selected={filters.selectedIndustryNames}
          onChange={(selectedIndustryNames) =>
            update({ selectedIndustryNames })
          }
          industryDict={industryDict}
          onAddIndustry={onAddIndustry}
        />
        <Separator />
        <SortingControls
          page={filters.page}
          sortByField={filters.sortByField}
          sortAscending={filters.sortAscending}
          onPageChange={(page) => update({ page })}
          onSortByFieldChange={(sortByField) => update({ sortByField })}
          onSortAscendingChange={(sortAscending) => update({ sortAscending })}
        />
      </CardContent>
    </Card>
  );
}
