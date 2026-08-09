"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { QUIZ_QUESTIONS } from "@/lib/quiz-questions";
import { EMPTY_QUIZ_ANSWERS, type QuizAnswers } from "@/lib/types";
import { saveQuizAnswers } from "@/lib/storage";
import QuestionRenderer from "./QuestionRenderer";
import LoadingScreen from "./LoadingScreen";

function isValid(question: (typeof QUIZ_QUESTIONS)[number], answers: QuizAnswers): boolean {
  switch (question.type) {
    case "single":
      return answers[question.key as "budget" | "commuteTolerance"] !== null;
    case "hub-select":
      return answers.hub !== null;
    case "cards":
      return answers.saturdayNight !== null;
    case "single-card":
      return answers.apartmentTradeoff !== null;
    case "multi": {
      const key = question.key as "priorities" | "personality";
      return (answers[key] as string[]).length > 0;
    }
    case "slider":
      return true;
    default:
      return true;
  }
}

export default function QuizFlow() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>(EMPTY_QUIZ_ANSWERS);
  const [loading, setLoading] = useState(false);

  const question = QUIZ_QUESTIONS[index];
  const isLast = index === QUIZ_QUESTIONS.length - 1;
  const valid = isValid(question, answers);

  function goNext() {
    if (!valid) return;
    if (isLast) {
      saveQuizAnswers(answers);
      setLoading(true);
      return;
    }
    setDirection(1);
    setIndex((i) => i + 1);
  }

  function goBack() {
    if (index === 0) {
      router.push("/");
      return;
    }
    setDirection(-1);
    setIndex((i) => i - 1);
  }

  if (loading) {
    return <LoadingScreen onComplete={() => router.push("/map")} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-paper">
      {/* header */}
      <div className="flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
        <button
          onClick={goBack}
          aria-label="Back"
          className="tap-shrink flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 hover:border-ink/60"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-1 items-center justify-center gap-1.5 px-4">
          {QUIZ_QUESTIONS.map((q, i) => (
            <span
              key={q.id}
              className={`h-1.5 flex-1 max-w-10 rounded-full transition-colors ${
                i <= index ? "bg-ink" : "bg-ink/12"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-ink-soft">
            {index + 1} / {QUIZ_QUESTIONS.length}
          </span>
          <button
            onClick={() => router.push("/")}
            aria-label="Exit quiz"
            className="tap-shrink flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 hover:border-ink/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* question */}
      <div className="flex flex-1 items-center overflow-y-auto px-5 pb-8 sm:px-10">
        <div className="mx-auto w-full max-w-xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={question.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              <h2 className="mb-2 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
                {question.title}
              </h2>
              {question.microcopy && (
                <p className="mb-7 font-body text-sm text-ink-soft">
                  {question.microcopy}
                </p>
              )}
              {!question.microcopy && <div className="mb-7" />}

              <QuestionRenderer
                question={question}
                answers={answers}
                setAnswers={setAnswers}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* footer */}
      <div className="border-t border-ink/10 px-5 py-5 sm:px-10 sm:py-6">
        <div className="mx-auto flex max-w-xl justify-end">
          <button
            onClick={goNext}
            disabled={!valid}
            className={`tap-shrink inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 font-body text-base font-bold transition-all ${
              valid
                ? "bg-taxi text-ink shadow-[3px_3px_0_0_var(--color-ink)] hover:-translate-y-0.5"
                : "cursor-not-allowed border-ink/15 bg-ink/5 text-ink-soft"
            }`}
          >
            {isLast ? "See my matches" : "Continue"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
