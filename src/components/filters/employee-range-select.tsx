"use client";

import { Label } from "@/components/ui/label";
import { MultiSelectCheckbox } from "@/components/shared/multi-select-checkbox";
import { EMPLOYEE_RANGE_OPTIONS } from "@/lib/constants";
import type { EmployeeRangeValue } from "@/types/filters";

interface EmployeeRangeSelectProps {
  value: EmployeeRangeValue[];
  onChange: (ranges: EmployeeRangeValue[]) => void;
}

export function EmployeeRangeSelect({
  value,
  onChange,
}: EmployeeRangeSelectProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Employee Ranges</Label>
      <MultiSelectCheckbox
        options={EMPLOYEE_RANGE_OPTIONS}
        selected={value}
        onChange={(selected) => onChange(selected as EmployeeRangeValue[])}
      />
    </div>
  );
}
