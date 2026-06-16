"use client";

import { Textarea } from "@/components/ui/textarea";

interface UrlDisplayProps {
  url: string;
}

export function UrlDisplay({ url }: UrlDisplayProps) {
  if (!url) {
    return (
      <Textarea
        readOnly
        value=""
        placeholder="Generated URL will appear here..."
        rows={6}
        className="font-mono text-xs resize-none bg-muted/50"
      />
    );
  }

  return (
    <Textarea
      readOnly
      value={url}
      rows={6}
      className="font-mono text-xs resize-none"
    />
  );
}
