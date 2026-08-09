"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getNeighborhoodBySlug } from "@/lib/neighborhoods";

const TEASERS = [
  { slug: "greenpoint", score: 91, sticker: "main character approved" },
  { slug: "astoria", score: 86, sticker: "good for people who own tote bags" },
  { slug: "ridgewood", score: 82, sticker: "rent: unfortunately still NYC" },
];

export default function TeaserResults() {
  return (
    <section className="border-b border-ink/10 bg-paper-dim px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl"
          >
            Someone&apos;s results
            <br />
            looked like this
          </motion.h2>
          <p className="max-w-xs font-body text-sm text-ink-soft">
            Everyone gets a different answer. Here&apos;s what one person got
            for &quot;creative, food-obsessed, hates a long subway ride.&quot;
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {TEASERS.map(({ slug, score, sticker }, i) => {
            const n = getNeighborhoodBySlug(slug);
            if (!n) return null;
            return (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col rounded-2xl border border-ink bg-paper p-6 shadow-[4px_4px_0_0_var(--color-ink)] transition-shadow"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                      {n.borough}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                      {n.name}
                    </h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-display text-3xl font-extrabold text-taxi-deep">
                      {score}%
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-ink-soft">
                      match
                    </span>
                  </div>
                </div>

                <p className="mb-4 font-body text-sm italic leading-relaxed text-ink">
                  &ldquo;{n.oneLiner}&rdquo;
                </p>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {n.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mb-5 inline-block w-fit rotate-[-2deg] rounded-full border border-ink bg-taxi px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
                  {sticker}
                </span>

                <Link
                  href="/map"
                  className="mt-auto inline-flex items-center gap-1 font-body text-sm font-semibold text-ink underline decoration-taxi decoration-2 underline-offset-4"
                >
                  See on the map
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
