"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ValidationStatus } from "./validation-status";
import { UrlDisplay } from "./url-display";
import { ActionButtons } from "./action-buttons";

interface OutputPanelProps {
  url: string;
  errors: string[];
  hasFilters: boolean;
}

export function OutputPanel({ url, errors, hasFilters }: OutputPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Output</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ValidationStatus errors={errors} hasFilters={hasFilters} />
        <Separator />
        <UrlDisplay url={url} />
        <ActionButtons url={url} />
      </CardContent>
    </Card>
  );
}
