"use client";

import { useState, useCallback, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  deduplicate?: boolean;
}

export function TagInput({
  tags,
  onChange,
  placeholder = "Type and press Enter...",
  deduplicate = false,
}: TagInputProps) {
  const [inputValue, setInputValue] = useState("");

  const addTags = useCallback(
    (text: string) => {
      const newTags = text
        .split(/\n/)
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      if (newTags.length === 0) return;

      let combined = [...tags, ...newTags];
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
    },
    [tags, onChange, deduplicate]
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (inputValue.trim()) {
        addTags(inputValue);
        setInputValue("");
      }
    } else if (
      e.key === "Backspace" &&
      inputValue === "" &&
      tags.length > 0
    ) {
      onChange(tags.slice(0, -1));
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text");
    if (pasted.includes("\n")) {
      e.preventDefault();
      addTags(pasted);
      setInputValue("");
    }
  };

  const removeTag = (index: number) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5 min-h-[32px]">
        {tags.map((tag, index) => (
          <Badge key={`${tag}-${index}`} variant="secondary" className="gap-1 text-xs">
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="ml-0.5 hover:text-destructive"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      <Input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        placeholder={placeholder}
      />
    </div>
  );
}
