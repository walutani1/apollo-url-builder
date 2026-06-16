"use client";

import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ValidationStatusProps {
  errors: string[];
  hasFilters: boolean;
}

export function ValidationStatus({ errors, hasFilters }: ValidationStatusProps) {
  if (!hasFilters) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <AlertCircle className="h-4 w-4" />
        <span className="text-sm">Add filters to generate a URL</span>
      </div>
    );
  }

  if (errors.length > 0) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" />
            Blocked
          </Badge>
          <span className="text-sm text-muted-foreground">
            {errors.length} {errors.length === 1 ? "error" : "errors"}
          </span>
        </div>
        <div className="space-y-1">
          {errors.map((error, i) => (
            <p key={i} className="text-sm text-destructive">
              {error}
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Badge
        variant="outline"
        className="gap-1 border-green-500 text-green-600"
      >
        <CheckCircle2 className="h-3 w-3" />
        Valid
      </Badge>
      <span className="text-sm text-muted-foreground">URL ready</span>
    </div>
  );
}
