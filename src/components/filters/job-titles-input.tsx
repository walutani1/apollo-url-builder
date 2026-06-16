"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { TagInput } from "@/components/shared/tag-input";

interface JobTitlesInputProps {
  value: string[];
  onChange: (titles: string[]) => void;
  deduplicate: boolean;
  onDeduplicateChange: (deduplicate: boolean) => void;
}

export function JobTitlesInput({
  value,
  onChange,
  deduplicate,
  onDeduplicateChange,
}: JobTitlesInputProps) {
  const [bulkText, setBulkText] = useState("");
  const [showBulk, setShowBulk] = useState(false);

  const handleBulkAdd = () => {
    const newTitles = bulkText
      .split(/\n/)
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    if (newTitles.length === 0) return;

    let combined = [...value, ...newTitles];
    if (deduplicate) {
      const seen = new Set<string>();
      combined = combined.filter((t) => {
        const lower = t.toLowerCase();
        if (seen.has(lower)) return false;
        seen.add(lower);
        return true;
      });
    }
    onChange(combined);
    setBulkText("");
    setShowBulk(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Job Titles</Label>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Switch
              id="dedupe-toggle"
              checked={deduplicate}
              onCheckedChange={onDeduplicateChange}
              className="scale-75"
            />
            <Label
              htmlFor="dedupe-toggle"
              className="text-xs text-muted-foreground cursor-pointer"
            >
              De-dupe
            </Label>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => setShowBulk(!showBulk)}
          >
            {showBulk ? "Hide Bulk Paste" : "Bulk Paste"}
          </Button>
        </div>
      </div>

      {showBulk && (
        <div className="space-y-2">
          <Textarea
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder="Paste job titles, one per line..."
            rows={4}
            className="text-sm"
          />
          <Button
            type="button"
            size="sm"
            onClick={handleBulkAdd}
            disabled={!bulkText.trim()}
          >
            Add All
          </Button>
        </div>
      )}

      <TagInput
        tags={value}
        onChange={onChange}
        placeholder="Type a job title and press Enter..."
        deduplicate={deduplicate}
      />
    </div>
  );
}
