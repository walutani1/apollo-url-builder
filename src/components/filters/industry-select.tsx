"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Plus, Link, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { IndustryDictionary } from "@/types/filters";
import { extractIndustryIdsFromUrl } from "@/lib/industry-mapping";

interface IndustrySelectProps {
  selected: string[];
  onChange: (industries: string[]) => void;
  industryDict: IndustryDictionary;
  onAddIndustry: (name: string, id: string) => void;
}

export function IndustrySelect({
  selected,
  onChange,
  industryDict,
  onAddIndustry,
}: IndustrySelectProps) {
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newId, setNewId] = useState("");
  const [apolloUrl, setApolloUrl] = useState("");
  const [urlError, setUrlError] = useState("");

  const industryNames = Object.keys(industryDict).sort();

  const toggle = (name: string) => {
    if (selected.includes(name)) {
      onChange(selected.filter((n) => n !== name));
    } else {
      onChange([...selected, name]);
    }
  };

  const handleAddManual = () => {
    const trimmedName = newName.trim();
    const trimmedId = newId.trim();
    if (trimmedName && trimmedId) {
      onAddIndustry(trimmedName, trimmedId);
      setNewName("");
      setNewId("");
      setDialogOpen(false);
    }
  };

  const handleExtractFromUrl = () => {
    setUrlError("");
    const ids = extractIndustryIdsFromUrl(apolloUrl);
    if (ids.length === 0) {
      setUrlError(
        "No organizationIndustryTagIds[] found in this URL. Make sure to paste an Apollo People Search URL with exactly one industry selected."
      );
      return;
    }
    if (ids.length > 1) {
      setUrlError(
        "Multiple industry IDs found. Please paste a URL with exactly one industry selected for accurate mapping."
      );
      return;
    }
    setNewId(ids[0]);
    setApolloUrl("");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Industries</Label>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button type="button" variant="ghost" size="sm" className="h-7 text-xs gap-1">
              <Plus className="h-3 w-3" />
              Add Industry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Industry</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label className="text-sm">
                  Option 1: Paste Apollo URL to extract ID
                </Label>
                <div className="flex gap-2">
                  <Input
                    value={apolloUrl}
                    onChange={(e) => {
                      setApolloUrl(e.target.value);
                      setUrlError("");
                    }}
                    placeholder="Paste Apollo People Search URL..."
                    className="text-sm"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={handleExtractFromUrl}
                    disabled={!apolloUrl.trim()}
                  >
                    <Link className="h-4 w-4" />
                  </Button>
                </div>
                {urlError && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {urlError}
                  </p>
                )}
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    or enter manually
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Industry Name</Label>
                <Input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Automotive"
                  className="text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Industry Tag ID</Label>
                <Input
                  value={newId}
                  onChange={(e) => setNewId(e.target.value)}
                  placeholder="e.g., 5567cd4773696439b10b0000"
                  className="text-sm font-mono"
                />
              </div>

              <Button
                onClick={handleAddManual}
                disabled={!newName.trim() || !newId.trim()}
                className="w-full"
              >
                Add Industry
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between font-normal"
          >
            {selected.length === 0
              ? "Select industries..."
              : `${selected.length} selected`}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0" align="start">
          <Command>
            <CommandInput placeholder="Search industries..." />
            <CommandList>
              <CommandEmpty>
                No industries found. Add one using the button above.
              </CommandEmpty>
              <CommandGroup>
                {industryNames.map((name) => (
                  <CommandItem
                    key={name}
                    value={name}
                    onSelect={() => toggle(name)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selected.includes(name)
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    <span className="flex-1">{name}</span>
                    <span className="text-xs text-muted-foreground font-mono ml-2">
                      {industryDict[name]?.slice(0, 8)}...
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selected.map((name) => (
            <Badge
              key={name}
              variant={industryDict[name] ? "secondary" : "destructive"}
              className="gap-1 text-xs"
            >
              {name}
              {!industryDict[name] && (
                <AlertCircle className="h-3 w-3" />
              )}
              <button
                type="button"
                onClick={() => toggle(name)}
                className="ml-0.5 hover:text-destructive"
              >
                &times;
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
