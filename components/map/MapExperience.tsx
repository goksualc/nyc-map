"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";
import Logo from "@/components/Logo";
import { NEIGHBORHOODS } from "@/lib/neighborhoods";
import { computeAllMatches } from "@/lib/matching";
import { useQuizAnswers } from "@/lib/storage";
import ResultsPanel from "./ResultsPanel";
import NeighborhoodDetail from "./NeighborhoodDetail";
import CompareModal from "./CompareModal";
import ShareCard from "./ShareCard";
import { applyFilters, DEFAULT_FILTERS, type MapFilters } from "./FilterBar";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-paper-dim">
      <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">
        Loading map…
      </span>
    </div>
  ),
});

export default function MapExperience() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("n");

  const answers = useQuizAnswers();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() =>
    initialSlug && NEIGHBORHOODS.some((n) => n.slug === initialSlug)
      ? initialSlug
      : null
  );
  const [filters, setFilters] = useState<MapFilters>(DEFAULT_FILTERS);
  const [compareOpen, setCompareOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const matches = useMemo(
    () => (answers ? computeAllMatches(answers) : null),
    [answers]
  );

  const selected = selectedSlug
    ? NEIGHBORHOODS.find((n) => n.slug === selectedSlug) ?? null
    : null;

  const selectedMatch = selected
    ? matches?.find((m) => m.neighborhood.slug === selected.slug) ?? null
    : null;

  const filteredOutSlugs = useMemo(() => {
    const passing = new Set(
      applyFilters(
        NEIGHBORHOODS.map((n) => ({ neighborhood: n })),
        filters
      ).map((x) => x.neighborhood.slug)
    );
    return new Set(
      NEIGHBORHOODS.filter((n) => !passing.has(n.slug)).map((n) => n.slug)
    );
  }, [filters]);

  function handleSelect(slug: string) {
    setSelectedSlug(slug);
    setMobileExpanded(true);
  }

  function handleBack() {
    setSelectedSlug(null);
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-paper md:flex-row">
      {/* top bar (mobile only, thin) */}
      <div className="z-30 flex items-center justify-between border-b border-ink/10 bg-paper px-4 py-3 md:hidden">
        <Logo className="text-lg" />
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-widest text-ink-soft"
        >
          Exit
        </Link>
      </div>

      {/* desktop left panel */}
      <aside className="relative z-20 hidden w-full shrink-0 border-r border-ink/10 bg-paper md:flex md:w-[35%] md:min-w-[380px] md:max-w-[460px] md:flex-col">
        <div className="border-b border-ink/10 px-7 py-4">
          <Logo className="text-xl" />
        </div>
        <div className="min-h-0 flex-1">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key="detail"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <NeighborhoodDetail
                  neighborhood={selected}
                  match={selectedMatch}
                  onBack={handleBack}
                  onCompare={() => setCompareOpen(true)}
                  onShare={() => setShareOpen(true)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <ResultsPanel
                  matches={matches}
                  allNeighborhoods={NEIGHBORHOODS}
                  selectedSlug={selectedSlug}
                  onSelect={handleSelect}
                  filters={filters}
                  setFilters={setFilters}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>

      {/* map */}
      <div className="relative min-h-0 flex-1">
        <MapView
          neighborhoods={NEIGHBORHOODS}
          matches={matches}
          selectedSlug={selectedSlug}
          initialFocusSlug={selectedSlug}
          onSelect={handleSelect}
          filteredOutSlugs={filteredOutSlugs}
        />
      </div>

      {/* mobile bottom sheet */}
      <motion.div
        animate={{ height: mobileExpanded ? "82vh" : "40vh" }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        className="fixed inset-x-0 bottom-0 z-30 flex flex-col rounded-t-3xl border-t border-ink bg-paper shadow-[0_-4px_0_0_rgba(0,0,0,0.05)] md:hidden"
      >
        <motion.button
          onClick={() => setMobileExpanded((v) => !v)}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.15}
          onDragEnd={(_e, info) => {
            if (info.offset.y < -40) setMobileExpanded(true);
            else if (info.offset.y > 40) setMobileExpanded(false);
          }}
          className="flex shrink-0 cursor-grab flex-col items-center gap-1 py-2.5 active:cursor-grabbing"
          aria-label="Toggle results panel"
        >
          <span className="h-1 w-10 rounded-full bg-ink/20" />
          {mobileExpanded ? (
            <ChevronDown className="h-3.5 w-3.5 text-ink-soft" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5 text-ink-soft" />
          )}
        </motion.button>
        <div className="min-h-0 flex-1">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key="detail-m"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <NeighborhoodDetail
                  neighborhood={selected}
                  match={selectedMatch}
                  onBack={handleBack}
                  onCompare={() => setCompareOpen(true)}
                  onShare={() => setShareOpen(true)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="list-m"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <ResultsPanel
                  matches={matches}
                  allNeighborhoods={NEIGHBORHOODS}
                  selectedSlug={selectedSlug}
                  onSelect={handleSelect}
                  filters={filters}
                  setFilters={setFilters}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {selected && (
        <CompareModal
          open={compareOpen}
          onClose={() => setCompareOpen(false)}
          allNeighborhoods={NEIGHBORHOODS}
          initialSlugA={selected.slug}
          matches={matches}
        />
      )}

      {selected && (
        <ShareCard
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          neighborhood={selected}
          match={selectedMatch}
        />
      )}
    </div>
  );
}
