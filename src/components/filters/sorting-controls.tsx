"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SortingControlsProps {
  page: number;
  sortByField: string;
  sortAscending: boolean;
  onPageChange: (page: number) => void;
  onSortByFieldChange: (field: string) => void;
  onSortAscendingChange: (ascending: boolean) => void;
}

const SORT_FIELD_OPTIONS = [
  { label: "[none]", value: "[none]" },
  { label: "recommendations_score", value: "recommendations_score" },
  { label: "person_name.raw", value: "person_name.raw" },
  { label: "person_title.raw", value: "person_title.raw" },
  { label: "organization_name.raw", value: "organization_name.raw" },
];

export function SortingControls({
  page,
  sortByField,
  sortAscending,
  onPageChange,
  onSortByFieldChange,
  onSortAscendingChange,
}: SortingControlsProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Sorting & Pagination</Label>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Page</Label>
          <Input
            type="number"
            min={1}
            value={page}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val >= 1) onPageChange(val);
            }}
            className="h-9"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Sort By</Label>
          <Select value={sortByField} onValueChange={onSortByFieldChange}>
            <SelectTrigger className="h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_FIELD_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="sort-ascending"
          checked={sortAscending}
          onCheckedChange={onSortAscendingChange}
        />
        <Label htmlFor="sort-ascending" className="text-sm font-normal cursor-pointer">
          Sort Ascending
        </Label>
      </div>
    </div>
  );
}
