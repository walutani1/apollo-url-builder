"use client";

import { useState, useRef } from "react";
import { Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { IndustryDictionary } from "@/types/filters";

interface IndustryManagerProps {
  industryDict: IndustryDictionary;
  onImport: (dict: IndustryDictionary) => void;
}

export function IndustryManager({
  industryDict,
  onImport,
}: IndustryManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState("");

  const handleExport = () => {
    const json = JSON.stringify(industryDict, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "apollo-industry-mapping.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError("");
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (typeof parsed !== "object" || Array.isArray(parsed)) {
          setImportError("Invalid format: expected a JSON object { name: id }");
          return;
        }
        onImport(parsed as IndustryDictionary);
      } catch {
        setImportError("Failed to parse JSON file");
      }
    };
    reader.readAsText(file);

    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs text-muted-foreground">
        Industry Dictionary ({Object.keys(industryDict).length} entries)
      </Label>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={handleExport}
          className="gap-1.5 h-8 text-xs"
        >
          <Download className="h-3 w-3" />
          Export
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          className="gap-1.5 h-8 text-xs"
        >
          <Upload className="h-3 w-3" />
          Import
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
      </div>
      {importError && (
        <p className="text-xs text-destructive">{importError}</p>
      )}
    </div>
  );
}
