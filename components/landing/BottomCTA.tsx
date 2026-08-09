"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="relative overflow-hidden px-5 py-24 text-center sm:px-8 sm:py-32">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl"
      >
        New York is too expensive
        <br />
        to live in the{" "}
        <span className="relative inline-block">
          wrong
          <svg
            className="absolute -bottom-1 left-0 w-full text-taxi"
            viewBox="0 0 200 12"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M2 8 C 50 2, 150 12, 198 4"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </span>{" "}
        neighborhood.
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-10"
      >
        <Link
          href="/quiz"
          className="tap-shrink group inline-flex items-center gap-2 rounded-full border border-ink bg-ink px-8 py-4 font-body text-base font-bold text-paper shadow-[3px_3px_0_0_var(--color-taxi)] transition-transform hover:-translate-y-0.5"
        >
          Find mine
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
}
