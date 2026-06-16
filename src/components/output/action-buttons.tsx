"use client";

import { useState } from "react";
import { Copy, ExternalLink, ClipboardCheck, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ActionButtonsProps {
  url: string;
}

export function ActionButtons({ url }: ActionButtonsProps) {
  const [copied, setCopied] = useState<"url" | "qs" | null>(null);

  const copyUrl = async () => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied("url");
    setTimeout(() => setCopied(null), 2000);
  };

  const copyQueryString = async () => {
    if (!url) return;
    const qs = url.includes("?") ? url.split("?")[1] : "";
    await navigator.clipboard.writeText(qs);
    setCopied("qs");
    setTimeout(() => setCopied(null), 2000);
  };

  const openInTab = () => {
    if (!url) return;
    window.open(url, "_blank");
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        onClick={copyUrl}
        disabled={!url}
        className="gap-1.5"
      >
        {copied === "url" ? (
          <ClipboardCheck className="h-4 w-4" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
        {copied === "url" ? "Copied!" : "Copy URL"}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={copyQueryString}
        disabled={!url}
        className="gap-1.5"
      >
        {copied === "qs" ? (
          <ClipboardCheck className="h-4 w-4" />
        ) : (
          <Scissors className="h-4 w-4" />
        )}
        {copied === "qs" ? "Copied!" : "Copy Query String"}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={openInTab}
        disabled={!url}
        className="gap-1.5"
      >
        <ExternalLink className="h-4 w-4" />
        Open in Tab
      </Button>
    </div>
  );
}
