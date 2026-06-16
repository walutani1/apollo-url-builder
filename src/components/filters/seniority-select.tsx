"use client";

import { Label } from "@/components/ui/label";
import { MultiSelectCheckbox } from "@/components/shared/multi-select-checkbox";
import { SENIORITY_OPTIONS } from "@/lib/constants";
import type { SeniorityKey } from "@/types/filters";

interface SenioritySelectProps {
  value: SeniorityKey[];
  onChange: (seniorities: SeniorityKey[]) => void;
}

export function SenioritySelect({ value, onChange }: SenioritySelectProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Seniorities</Label>
      <MultiSelectCheckbox
        options={SENIORITY_OPTIONS}
        selected={value}
        onChange={(selected) => onChange(selected as SeniorityKey[])}
      />
    </div>
  );
}
