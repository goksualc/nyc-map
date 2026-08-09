"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Neighborhood, NeighborhoodMatch } from "@/lib/types";
import FilterBar, { applyFilters, type MapFilters } from "./FilterBar";

interface Props {
  matches: NeighborhoodMatch[] | null;
  allNeighborhoods: Neighborhood[];
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  filters: MapFilters;
  setFilters: React.Dispatch<React.SetStateAction<MapFilters>>;
}

export default function ResultsPanel({
  matches,
  allNeighborhoods,
  selectedSlug,
  onSelect,
  filters,
  setFilters,
}: Props) {
  const hasQuiz = matches !== null;

  const list: { neighborhood: Neighborhood; score: number | null }[] = hasQuiz
    ? applyFilters(matches!, filters).map((m) => ({
        neighborhood: m.neighborhood,
        score: m.score,
      }))
    : applyFilters(
        allNeighborhoods.map((n) => ({ neighborhood: n, score: null })),
        filters
      );

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-ink/10 px-5 pb-4 pt-5 sm:px-7 sm:pt-7">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          {hasQuiz ? "Your NYC" : "Explore NYC"}
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
          {hasQuiz ? "Where you belong" : "25 neighborhoods"}
        </h1>
        <p className="mt-1.5 font-body text-sm text-ink-soft">
          {hasQuiz
            ? "Based on your answers, these neighborhoods feel most like you."
            : "Browse the city, or take the quiz for a personal ranking."}
        </p>

        {!hasQuiz && (
          <Link
            href="/quiz"
            className="tap-shrink mt-4 inline-flex items-center gap-2 rounded-full border border-ink bg-taxi px-4 py-2.5 font-body text-sm font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
          >
            Take the 2-min quiz
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}

        <div className="mt-4">
          <FilterBar filters={filters} setFilters={setFilters} />
        </div>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-3 sm:px-7">
        {list.length === 0 && (
          <p className="py-10 text-center font-body text-sm text-ink-soft">
            No neighborhoods match these filters. Try loosening one.
          </p>
        )}
        <div className="flex flex-col gap-2.5">
          {list.map((item, i) => (
            <ResultCard
              key={item.neighborhood.slug}
              rank={i + 1}
              neighborhood={item.neighborhood}
              score={item.score}
              selected={selectedSlug === item.neighborhood.slug}
              onSelect={() => onSelect(item.neighborhood.slug)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultCard({
  rank,
  neighborhood,
  score,
  selected,
  onSelect,
}: {
  rank: number;
  neighborhood: Neighborhood;
  score: number | null;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      layout
      onClick={onSelect}
      className={`tap-shrink flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
        selected
          ? "border-ink bg-taxi shadow-[2px_2px_0_0_var(--color-ink)]"
          : "border-ink/15 bg-paper hover:border-ink/50"
      }`}
    >
      <span className="font-mono text-xs font-bold text-ink-soft">
        {String(rank).padStart(2, "0")}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block truncate font-display text-lg font-bold uppercase tracking-tight">
          {neighborhood.name}
        </span>
        <span className="block font-mono text-[10px] uppercase tracking-wide text-ink-soft">
          {neighborhood.borough}
        </span>
      </span>
      {score !== null && (
        <span className="shrink-0 font-display text-xl font-extrabold text-taxi-deep">
          {score}%
        </span>
      )}
    </motion.button>
  );
}
