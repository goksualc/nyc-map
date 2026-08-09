"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LOADING_LINES } from "@/lib/quiz-questions";

export default function LoadingScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [lineIndex, setLineIndex] = useState(0);
  const lines = LOADING_LINES;

  useEffect(() => {
    const totalMs = 3600;
    const interval = setInterval(() => {
      setLineIndex((i) => (i + 1) % lines.length);
    }, 720);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      onComplete();
    }, totalMs);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink px-6 text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
        className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-taxi"
      >
        <span className="font-display text-2xl font-extrabold text-taxi">
          NY
        </span>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.p
          key={lineIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="max-w-md font-display text-2xl font-bold uppercase tracking-tight text-paper sm:text-3xl"
        >
          {lines[lineIndex]}
        </motion.p>
      </AnimatePresence>

      <div className="mt-10 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
            className="h-2 w-2 rounded-full bg-taxi"
          />
        ))}
      </div>
    </div>
  );
}
