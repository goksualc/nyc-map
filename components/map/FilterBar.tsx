"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

export interface MapFilters {
  budgetMax: number | null;
  commuteMax: number | null;
  vibeMin: number | null;
  nightlifeMin: number | null;
  quietMin: number | null;
  foodMin: number | null;
}

export const DEFAULT_FILTERS: MapFilters = {
  budgetMax: null,
  commuteMax: null,
  vibeMin: null,
  nightlifeMin: null,
  quietMin: null,
  foodMin: null,
};

type FilterKey = keyof MapFilters;

interface FilterDef {
  key: FilterKey;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
}

const FILTER_DEFS: FilterDef[] = [
  {
    key: "budgetMax",
    label: "$ Budget",
    min: 1500,
    max: 4500,
    step: 100,
    format: (v) => `< $${v.toLocaleString()}`,
  },
  {
    key: "commuteMax",
    label: "Commute",
    min: 10,
    max: 60,
    step: 5,
    format: (v) => `< ${v} min`,
  },
  {
    key: "vibeMin",
    label: "Vibe",
    min: 0,
    max: 100,
    step: 10,
    format: (v) => `${v}+ energy`,
  },
  {
    key: "nightlifeMin",
    label: "Nightlife",
    min: 0,
    max: 10,
    step: 1,
    format: (v) => `${v}+ / 10`,
  },
  {
    key: "quietMin",
    label: "Quiet",
    min: 0,
    max: 10,
    step: 1,
    format: (v) => `${v}+ / 10`,
  },
  {
    key: "foodMin",
    label: "Food",
    min: 0,
    max: 10,
    step: 1,
    format: (v) => `${v}+ / 10`,
  },
];

export default function FilterBar({
  filters,
  setFilters,
}: {
  filters: MapFilters;
  setFilters: React.Dispatch<React.SetStateAction<MapFilters>>;
}) {
  const [openKey, setOpenKey] = useState<FilterKey | null>(null);
  const activeCount = Object.values(filters).filter((v) => v !== null).length;

  return (
    <div className="relative">
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        {FILTER_DEFS.map((def) => {
          const active = filters[def.key] !== null;
          return (
            <button
              key={def.key}
              onClick={() => setOpenKey(openKey === def.key ? null : def.key)}
              className={`tap-shrink flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                active
                  ? "border-ink bg-taxi text-ink"
                  : "border-ink/20 text-ink-soft hover:border-ink/50"
              }`}
            >
              {active ? def.format(filters[def.key] as number) : def.label}
              <ChevronDown className="h-3 w-3" />
            </button>
          );
        })}
        {activeCount > 0 && (
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="tap-shrink flex shrink-0 items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-ink-soft hover:border-tomato hover:text-tomato"
          >
            Clear
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {openKey && (
        <>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setOpenKey(null)}
          />
          {FILTER_DEFS.filter((d) => d.key === openKey).map((def) => (
            <div
              key={def.key}
              className="absolute left-0 top-full z-30 mt-2 w-64 rounded-2xl border border-ink bg-paper p-4 shadow-[3px_3px_0_0_var(--color-ink)]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wide">
                  {def.label}
                </span>
                <span className="font-mono text-xs text-ink-soft">
                  {filters[def.key] !== null
                    ? def.format(filters[def.key] as number)
                    : "any"}
                </span>
              </div>
              <input
                type="range"
                min={def.min}
                max={def.max}
                step={def.step}
                value={(filters[def.key] as number) ?? def.min}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, [def.key]: Number(e.target.value) }))
                }
                className="vibe-slider w-full"
              />
              {filters[def.key] !== null && (
                <button
                  onClick={() => setFilters((f) => ({ ...f, [def.key]: null }))}
                  className="mt-3 font-mono text-[10px] uppercase tracking-wide text-ink-soft underline"
                >
                  reset
                </button>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export function applyFilters<T extends { neighborhood: import("@/lib/types").Neighborhood }>(
  items: T[],
  filters: MapFilters
): T[] {
  return items.filter(({ neighborhood: n }) => {
    if (filters.budgetMax !== null && n.medianRent > filters.budgetMax) return false;
    if (filters.commuteMax !== null && n.commuteToMidtown > filters.commuteMax)
      return false;
    if (filters.nightlifeMin !== null && n.nightlife < filters.nightlifeMin)
      return false;
    if (filters.quietMin !== null && n.quiet < filters.quietMin) return false;
    if (filters.foodMin !== null && n.food < filters.foodMin) return false;
    if (filters.vibeMin !== null) {
      const energy =
        (n.nightlife * 0.5 + n.creativeEnergy * 0.3 + (10 - n.quiet) * 0.2) * 10;
      if (energy < filters.vibeMin) return false;
    }
    return true;
  });
}
