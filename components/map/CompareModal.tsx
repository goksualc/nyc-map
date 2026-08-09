"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Neighborhood, NeighborhoodMatch } from "@/lib/types";
import { useEscapeClose } from "@/lib/useEscapeClose";

interface Props {
  open: boolean;
  onClose: () => void;
  allNeighborhoods: Neighborhood[];
  initialSlugA: string;
  matches: NeighborhoodMatch[] | null;
}

const ROWS: { key: keyof Neighborhood; label: string; suffix?: string }[] = [
  { key: "medianRent", label: "Rent", suffix: "/mo" },
  { key: "commuteToMidtown", label: "Commute", suffix: " min" },
  { key: "food", label: "Food", suffix: "/10" },
  { key: "nightlife", label: "Nightlife", suffix: "/10" },
  { key: "quiet", label: "Quiet", suffix: "/10" },
  { key: "apartmentSpace", label: "Apartment space", suffix: "/10" },
  { key: "greenSpace", label: "Parks", suffix: "/10" },
  { key: "transit", label: "Transit", suffix: "/10" },
];

export default function CompareModal({
  open,
  onClose,
  allNeighborhoods,
  initialSlugA,
  matches,
}: Props) {
  const otherDefault =
    allNeighborhoods.find((n) => n.slug !== initialSlugA)?.slug ?? "";
  const [slugA, setSlugA] = useState(initialSlugA);
  const [slugB, setSlugB] = useState(otherDefault);

  useEscapeClose(open, onClose);

  const a = allNeighborhoods.find((n) => n.slug === slugA);
  const b = allNeighborhoods.find((n) => n.slug === slugB);

  const scoreA = matches?.find((m) => m.neighborhood.slug === slugA)?.score ?? null;
  const scoreB = matches?.find((m) => m.neighborhood.slug === slugB)?.score ?? null;

  const winner =
    scoreA !== null && scoreB !== null
      ? scoreA >= scoreB
        ? { n: a, score: scoreA }
        : { n: b, score: scoreB }
      : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="no-scrollbar max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ink bg-paper p-6 shadow-[6px_6px_0_0_var(--color-ink)] sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                Compare neighborhoods
              </h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="tap-shrink flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 hover:border-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-6 grid grid-cols-2 gap-4">
              <NeighborhoodSelect
                value={slugA}
                onChange={setSlugA}
                options={allNeighborhoods}
                exclude={slugB}
              />
              <NeighborhoodSelect
                value={slugB}
                onChange={setSlugB}
                options={allNeighborhoods}
                exclude={slugA}
              />
            </div>

            {a && b && (
              <div className="overflow-hidden rounded-xl border border-ink/15">
                <div className="grid grid-cols-3 border-b border-ink/15 bg-paper-dim">
                  <div className="px-3 py-2.5" />
                  <div className="px-3 py-2.5 text-center font-display text-base font-bold uppercase tracking-tight">
                    {a.name}
                  </div>
                  <div className="px-3 py-2.5 text-center font-display text-base font-bold uppercase tracking-tight">
                    {b.name}
                  </div>
                </div>
                {ROWS.map((row, i) => {
                  const va = a[row.key] as number;
                  const vb = b[row.key] as number;
                  return (
                    <div
                      key={row.key}
                      className={`grid grid-cols-3 items-center ${
                        i % 2 === 0 ? "bg-paper" : "bg-paper-dim/50"
                      }`}
                    >
                      <div className="px-3 py-2.5 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                        {row.label}
                      </div>
                      <div
                        className={`px-3 py-2.5 text-center font-body text-sm font-semibold ${
                          va > vb ? "text-taxi-deep" : ""
                        }`}
                      >
                        {row.key === "medianRent" ? `$${va.toLocaleString()}` : va}
                        {row.suffix && row.key !== "medianRent" ? row.suffix : ""}
                      </div>
                      <div
                        className={`px-3 py-2.5 text-center font-body text-sm font-semibold ${
                          vb > va ? "text-taxi-deep" : ""
                        }`}
                      >
                        {row.key === "medianRent" ? `$${vb.toLocaleString()}` : vb}
                        {row.suffix && row.key !== "medianRent" ? row.suffix : ""}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {winner?.n && (
              <div className="mt-6 rounded-2xl border border-ink bg-taxi p-5 shadow-[3px_3px_0_0_var(--color-ink)]">
                <p className="font-mono text-[10px] uppercase tracking-widest">
                  Best for you
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight">
                  {winner.n.name} · {winner.score}%
                </p>
                <p className="mt-1.5 font-body text-sm text-ink">
                  {winner.n.oneLiner}
                </p>
              </div>
            )}

            {!matches && (
              <p className="mt-6 text-center font-body text-xs text-ink-soft">
                Take the quiz to see which one actually fits you better.
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NeighborhoodSelect({
  value,
  onChange,
  options,
  exclude,
}: {
  value: string;
  onChange: (v: string) => void;
  options: Neighborhood[];
  exclude: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-ink/25 bg-paper px-3 py-3 font-body text-sm font-semibold outline-none focus:border-ink"
    >
      {options
        .filter((n) => n.slug !== exclude)
        .map((n) => (
          <option key={n.slug} value={n.slug}>
            {n.name}
          </option>
        ))}
    </select>
  );
}
