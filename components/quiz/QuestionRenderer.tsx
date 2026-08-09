"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Check } from "lucide-react";
import type { QuizQuestion } from "@/lib/quiz-questions";
import { HUB_OPTIONS } from "@/lib/quiz-questions";
import type { QuizAnswers } from "@/lib/types";

interface Props {
  question: QuizQuestion;
  answers: QuizAnswers;
  setAnswers: React.Dispatch<React.SetStateAction<QuizAnswers>>;
}

const VIBE_LABELS = [
  { at: 0, label: "quiet residential" },
  { at: 100, label: "chaotic main character" },
];

export default function QuestionRenderer({ question, answers, setAnswers }: Props) {
  switch (question.type) {
    case "single":
      return (
        <SingleSelect
          question={question}
          value={answers[question.key as "budget" | "commuteTolerance"] as string | null}
          onChange={(v) =>
            setAnswers((a) => ({ ...a, [question.key]: v }))
          }
        />
      );
    case "hub-select":
      return (
        <HubSelect
          value={answers.hub}
          onChange={(v) => setAnswers((a) => ({ ...a, hub: v }))}
        />
      );
    case "cards":
      return (
        <CardSelect
          question={question}
          value={answers.saturdayNight}
          onChange={(v) =>
            setAnswers((a) => ({ ...a, saturdayNight: v as QuizAnswers["saturdayNight"] }))
          }
        />
      );
    case "single-card":
      return (
        <StackedCardSelect
          question={question}
          value={answers.apartmentTradeoff}
          onChange={(v) =>
            setAnswers((a) => ({
              ...a,
              apartmentTradeoff: v as QuizAnswers["apartmentTradeoff"],
            }))
          }
        />
      );
    case "multi": {
      const key = question.key as "priorities" | "personality";
      const value = answers[key] as string[];
      return (
        <MultiSelect
          question={question}
          value={value}
          onChange={(v) => setAnswers((a) => ({ ...a, [key]: v }))}
        />
      );
    }
    case "slider":
      return (
        <VibeSlider
          value={answers.vibeEnergy}
          onChange={(v) => setAnswers((a) => ({ ...a, vibeEnergy: v }))}
        />
      );
    default:
      return null;
  }
}

function SingleSelect({
  question,
  value,
  onChange,
}: {
  question: QuizQuestion;
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {question.options?.map((opt, i) => {
        const active = value === opt.value;
        return (
          <motion.button
            key={opt.value}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onChange(opt.value)}
            className={`tap-shrink group flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-colors sm:px-6 sm:py-5 ${
              active
                ? "border-ink bg-taxi shadow-[3px_3px_0_0_var(--color-ink)]"
                : "border-ink/20 bg-paper hover:border-ink/60"
            }`}
          >
            <span>
              <span className="block font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
                {opt.label}
              </span>
              {opt.sub && (
                <span className="mt-0.5 block font-body text-xs text-ink-soft">
                  {opt.sub}
                </span>
              )}
            </span>
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                active ? "border-ink bg-ink text-taxi" : "border-ink/30"
              }`}
            >
              {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function HubSelect({
  value,
  onChange,
}: {
  value: QuizAnswers["hub"];
  onChange: (v: QuizAnswers["hub"]) => void;
}) {
  const [query, setQuery] = useState("");
  const filtered = HUB_OPTIONS.filter((h) =>
    h.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-4 py-3">
        <Search className="h-4 w-4 text-ink-soft" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search or just pick one..."
          className="w-full bg-transparent font-body text-sm outline-none placeholder:text-ink-soft/60"
        />
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {filtered.map((hub, i) => {
          const active = value === hub.value;
          return (
            <motion.button
              key={hub.value}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => onChange(hub.value)}
              className={`tap-shrink rounded-xl border px-4 py-3.5 text-left font-body text-sm font-semibold transition-colors ${
                active
                  ? "border-ink bg-taxi shadow-[2px_2px_0_0_var(--color-ink)]"
                  : "border-ink/20 hover:border-ink/60"
              }`}
            >
              {hub.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function CardSelect({
  question,
  value,
  onChange,
}: {
  question: QuizQuestion;
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {question.options?.map((opt, i) => {
        const active = value === opt.value;
        return (
          <motion.button
            key={opt.value}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onChange(opt.value)}
            className={`tap-shrink flex aspect-square flex-col items-center justify-center rounded-2xl border p-3 text-center transition-colors sm:aspect-[4/3] ${
              active
                ? "border-ink bg-ink text-paper shadow-[3px_3px_0_0_var(--color-taxi)]"
                : "border-ink/20 hover:border-ink/60"
            }`}
          >
            <span className="font-display text-lg font-bold uppercase leading-tight tracking-tight sm:text-xl">
              {opt.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function StackedCardSelect({
  question,
  value,
  onChange,
}: {
  question: QuizQuestion;
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {question.options?.map((opt, i) => {
        const active = value === opt.value;
        return (
          <motion.button
            key={opt.value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => onChange(opt.value)}
            className={`tap-shrink rounded-2xl border px-6 py-6 text-center transition-colors ${
              active
                ? "border-ink bg-taxi shadow-[3px_3px_0_0_var(--color-ink)]"
                : "border-ink/20 hover:border-ink/60"
            }`}
          >
            <span className="font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
              {opt.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function MultiSelect({
  question,
  value,
  onChange,
}: {
  question: QuizQuestion;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const max = question.maxSelect ?? 99;

  function toggle(v: string) {
    if (value.includes(v)) {
      onChange(value.filter((x) => x !== v));
    } else {
      if (value.length >= max) return;
      onChange([...value, v]);
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2 sm:mb-6">
        {question.options?.map((opt, i) => {
          const active = value.includes(opt.value);
          const disabled = !active && value.length >= max;
          return (
            <motion.button
              key={opt.value}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              disabled={disabled}
              onClick={() => toggle(opt.value)}
              className={`tap-shrink rounded-full border px-4 py-2.5 font-body text-sm font-semibold transition-colors sm:px-5 sm:py-3 sm:text-base ${
                active
                  ? "border-ink bg-taxi shadow-[2px_2px_0_0_var(--color-ink)]"
                  : disabled
                  ? "border-ink/10 text-ink-soft/50"
                  : "border-ink/25 hover:border-ink/60"
              }`}
            >
              {opt.label}
            </motion.button>
          );
        })}
      </div>
      <p className="font-mono text-xs text-ink-soft">
        {value.length} / {max} selected
      </p>
    </div>
  );
}

function VibeSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="pt-6">
      <div className="mb-8 flex justify-center">
        <motion.span
          key={Math.round(value / 20)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-full border border-ink bg-taxi px-5 py-2 font-display text-lg font-bold uppercase tracking-tight"
        >
          {value < 30
            ? "quiet residential"
            : value < 55
            ? "easygoing"
            : value < 80
            ? "lively"
            : "chaotic main character"}
        </motion.span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="vibe-slider w-full"
        style={{
          background: `linear-gradient(to right, var(--color-ink) 0%, var(--color-ink) ${value}%, rgba(22,19,15,0.15) ${value}%, rgba(22,19,15,0.15) 100%)`,
        }}
      />
      <div className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-wide text-ink-soft">
        {VIBE_LABELS.map((v) => (
          <span key={v.at}>{v.label}</span>
        ))}
      </div>
    </div>
  );
}
