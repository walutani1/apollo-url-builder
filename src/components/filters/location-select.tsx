"use client";

import { Label } from "@/components/ui/label";
import { SearchableMultiSelect } from "@/components/shared/searchable-multi-select";
import { CURATED_LOCATIONS } from "@/lib/constants";

interface LocationSelectProps {
  value: string[];
  onChange: (locations: string[]) => void;
}

export function LocationSelect({ value, onChange }: LocationSelectProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Locations</Label>
      <SearchableMultiSelect
        options={CURATED_LOCATIONS}
        selected={value}
        onChange={onChange}
        placeholder="Select locations..."
        allowCustom
        customPlaceholder="Add custom location..."
      />
    </div>
  );
}
