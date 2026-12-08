"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import {
  CUSTOM_ICONS,
  LUCIDE_ICON_NAMES,
} from "@/lib/icons/icon-registry";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";
import { Label } from "@/ui/components/ui/label";

interface IconPickerProps {
  name: string;
  defaultValue?: string | null;
  value?: string;
  onChange?: (value: string) => void;
  allowEmpty?: boolean;
  label?: string;
}

interface IconOption {
  value: string;
  label: string;
  source: "custom" | "lucide";
  searchText: string;
}

const ALL_ICON_OPTIONS: IconOption[] = [
  ...CUSTOM_ICONS.map((item) => ({
    value: `custom:${item.name}`,
    label: item.label || item.name,
    source: "custom" as const,
    searchText: `${item.name} ${item.label}`.toLowerCase(),
  })),
  ...LUCIDE_ICON_NAMES.map((iconName) => ({
    value: `lucide:${iconName}`,
    label: iconName,
    source: "lucide" as const,
    searchText: iconName.toLowerCase(),
  })),
];

export function IconPicker({
  name,
  defaultValue,
  value,
  onChange,
  allowEmpty = false,
  label = "Icône",
}: IconPickerProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const selected = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState<"all" | "custom" | "lucide">(
    "all",
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const triggerId = useId();

  const selectedOption = useMemo(
    () => ALL_ICON_OPTIONS.find((opt) => opt.value === selected),
    [selected],
  );

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 0);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [open]);

  const selectValue = (next: string) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
    setOpen(false);
    setQuery("");
  };

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ICON_OPTIONS.filter((opt) => {
      if (sourceFilter !== "all" && opt.source !== sourceFilter) return false;
      if (!q) return true;
      return opt.searchText.includes(q);
    });
  }, [query, sourceFilter]);

  return (
    <div ref={containerRef} className="grid gap-1.5 relative">
      {label && <Label htmlFor={triggerId}>{label}</Label>}
      <input type="hidden" name={name} value={selected} />

      <div className="relative">
        <button
          id={triggerId}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="icon-picker-trigger flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input px-3 py-1 text-sm transition-colors hover:bg-accent/40 focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <span className="flex items-center gap-2 min-w-0 truncate">
            {selected ? (
              <>
                <DynamicIcon value={selected} size={16} className="shrink-0" />
                <span className="truncate">
                  {selectedOption?.label ?? selected}
                </span>
              </>
            ) : (
              <span className="text-muted-foreground truncate">
                Sélectionner une icône...
              </span>
            )}
          </span>

          <span className="flex items-center gap-1.5 shrink-0">
            {allowEmpty && selected && (
              <span
                role="button"
                tabIndex={0}
                title="Retirer l'icône"
                onClick={(e) => {
                  e.stopPropagation();
                  selectValue("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    selectValue("");
                  }
                }}
                className="rounded p-0.5 text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                <X className="h-3.5 w-3.5" />
              </span>
            )}
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>

        {open && (
          <div className="absolute left-0 right-0 z-50 mt-1 rounded-md border bg-popover text-popover-foreground shadow-lg">
            <div className="flex items-center gap-2 border-b px-3 py-2">
              <Search className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une icône..."
                className="icon-picker-search text-sm bg-transparent text-foreground placeholder:text-muted-foreground"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-muted-foreground hover:text-foreground"
                  title="Effacer la recherche"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 border-b px-2 py-1.5 text-xs">
              {(
                [
                  { id: "all", label: "Toutes" },
                  { id: "custom", label: "Portfolio" },
                  { id: "lucide", label: "Lucide" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSourceFilter(item.id)}
                  data-selected={sourceFilter === item.id ? "true" : "false"}
                  className={`icon-picker-option rounded px-2 py-1 text-xs transition-colors ${
                    sourceFilter === item.id
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div role="listbox" className="max-h-60 overflow-y-auto p-1">
              {filteredOptions.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted-foreground">
                  Aucune icône trouvée.
                </p>
              ) : (
                filteredOptions.map((opt) => {
                  const isSelected = selected === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-selected={isSelected ? "true" : "false"}
                      onClick={() => selectValue(opt.value)}
                      className="icon-picker-option flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-left text-sm transition-colors"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <DynamicIcon
                          value={opt.value}
                          size={16}
                          className="shrink-0"
                        />
                        <span className="truncate">{opt.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] text-muted-foreground opacity-50">
                          {opt.source === "custom" ? "Portfolio" : "Lucide"}
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
