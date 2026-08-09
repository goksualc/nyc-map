"use client";

import { motion } from "framer-motion";

export default function StickerLabel({
  children,
  className = "",
  rotate = -4,
  delay = 0,
  tone = "paper",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  delay?: number;
  tone?: "paper" | "taxi" | "ink";
}) {
  const toneClasses =
    tone === "taxi"
      ? "bg-taxi border-ink text-ink"
      : tone === "ink"
      ? "bg-ink border-ink text-paper"
      : "bg-paper border-ink text-ink";

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8, rotate: rotate * 2 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 14 }}
      whileHover={{ rotate: 0, scale: 1.05 }}
      className={`pointer-events-auto absolute select-none whitespace-nowrap rounded-full border font-mono text-[10px] font-bold uppercase tracking-wide shadow-[2px_2px_0_0_var(--color-ink)] sm:text-[11px] ${toneClasses} px-3 py-1.5 ${className}`}
    >
      {children}
    </motion.span>
  );
}
