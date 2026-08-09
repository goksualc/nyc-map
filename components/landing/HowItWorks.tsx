"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Tell us how you live",
    copy: "Budget, commute, nightlife, quietness, food, parks and everything you actually care about.",
  },
  {
    n: "02",
    title: "We match your NYC",
    copy: "We compare your preferences against neighborhoods across the city.",
  },
  {
    n: "03",
    title: "Meet your neighborhood",
    copy: "Get your matches, explore them on the map and see why they fit you.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-b border-ink/10 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl"
        >
          How it works
        </motion.h2>

        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="border-t-2 border-ink pt-5"
            >
              <span className="font-mono text-sm font-bold text-taxi-deep">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-ink-soft">
                {step.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
