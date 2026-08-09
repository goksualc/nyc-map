"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import StickerLabel from "../StickerLabel";
import SubwayLine from "../SubwayLine";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
      {/* faint borough labels */}
      <div className="pointer-events-none absolute inset-0 hidden select-none font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink/20 sm:block">
        <span className="absolute left-[6%] top-[8%] rotate-[-6deg]">Manhattan ↑</span>
        <span className="absolute right-[8%] top-[16%] rotate-[4deg]">Queens →</span>
        <span className="absolute bottom-[10%] left-[10%] rotate-[3deg]">Brooklyn ↓</span>
      </div>

      {/* stickers */}
      <StickerLabel className="left-[3%] top-[6%] hidden sm:block" rotate={-8} delay={0.3}>
        rent: unfortunately NYC
      </StickerLabel>
      <StickerLabel
        className="right-[4%] top-[10%] hidden sm:block"
        rotate={6}
        delay={0.45}
        tone="taxi"
      >
        good bagels ✓
      </StickerLabel>
      <StickerLabel
        className="left-[8%] bottom-[10%] hidden md:block"
        rotate={5}
        delay={0.6}
      >
        30 min to Manhattan
      </StickerLabel>
      <StickerLabel
        className="right-[6%] bottom-[18%] hidden md:block"
        rotate={-5}
        delay={0.75}
        tone="ink"
      >
        main character approved
      </StickerLabel>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink-soft"
        >
          <MapPin className="h-3 w-3" />
          25 neighborhoods · 0 signup required
        </motion.div>

        <h1 className="font-display text-[15vw] font-extrabold uppercase leading-[0.88] tracking-tight text-ink sm:text-[9.5vw] lg:text-[6.5rem]">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="block"
          >
            Where in NYC
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="block"
          >
            do you{" "}
            <span className="relative inline-block">
              actually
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
            </span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="block"
          >
            belong?
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mx-auto mt-8 max-w-xl font-body text-base text-ink-soft sm:text-lg"
        >
          New York has hundreds of neighborhoods. We&apos;ll help you find the
          one that actually fits your life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/quiz"
            className="tap-shrink group inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink bg-taxi px-7 py-3.5 font-body text-base font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Find my neighborhood
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/map"
            className="tap-shrink inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/30 bg-transparent px-7 py-3.5 font-body text-base font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/5 sm:w-auto"
          >
            Explore the map
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mt-5 font-mono text-xs text-ink-soft"
        >
          2 minutes. Mildly judgmental. Surprisingly accurate.
        </motion.p>
      </div>

      <SubwayLine className="mx-auto mt-14 h-6 w-full max-w-4xl opacity-40" />
    </section>
  );
}
