"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Shuffle } from "lucide-react";
import type { Neighborhood, NeighborhoodMatch } from "@/lib/types";
import { useEscapeClose } from "@/lib/useEscapeClose";

interface Props {
  open: boolean;
  onClose: () => void;
  neighborhood: Neighborhood;
  match: NeighborhoodMatch | null;
}

export default function ShareCard({ open, onClose, neighborhood: n, match }: Props) {
  const [lineIndex, setLineIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEscapeClose(open, onClose);

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(n.shareLines[lineIndex]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable — silently ignore
    }
  }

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
            className="no-scrollbar flex max-h-[92vh] w-full max-w-sm flex-col items-center overflow-y-auto"
          >
            <div className="mb-4 flex w-full items-center justify-between">
              <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-ink">
                Share your match
              </h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="tap-shrink flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 bg-paper hover:border-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* the card */}
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border-2 border-ink bg-taxi p-7 shadow-[6px_6px_0_0_var(--color-ink)]">
              <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply paper-texture" />

              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                  <span>where.nyc</span>
                  <span>{new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                </div>

                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <p className="font-display text-lg font-bold uppercase tracking-tight text-ink/80">
                    Apparently I&apos;m a
                  </p>
                  <h1 className="mt-1 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-ink">
                    {n.name}
                  </h1>
                  <p className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink">
                    person.
                  </p>

                  {match && (
                    <div className="mt-6 rounded-full border-2 border-ink bg-ink px-5 py-2">
                      <span className="font-display text-xl font-extrabold text-taxi">
                        {match.score}% match
                      </span>
                    </div>
                  )}

                  <p className="mt-6 max-w-[220px] font-body text-sm italic leading-snug text-ink">
                    &ldquo;{n.oneLiner}&rdquo;
                  </p>
                </div>

                <div className="flex justify-center gap-1.5">
                  {n.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink px-2 py-1 font-mono text-[9px] font-bold uppercase tracking-wide text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* caption controls */}
            <div className="mt-5 w-full rounded-xl border border-ink/20 bg-paper-dim px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <p className="font-body text-sm text-ink">
                  {n.shareLines[lineIndex]}
                </p>
                <button
                  onClick={() =>
                    setLineIndex((i) => (i + 1) % n.shareLines.length)
                  }
                  aria-label="Shuffle caption"
                  className="tap-shrink flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/20 hover:border-ink"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              onClick={copyCaption}
              className="tap-shrink mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink bg-ink px-5 py-3 font-body text-sm font-bold text-paper hover:bg-ink/90"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Copy caption
                </>
              )}
            </button>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-wide text-ink-soft">
              screenshot the card above to post it
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
