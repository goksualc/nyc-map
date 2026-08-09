import { useSyncExternalStore } from "react";
import type { QuizAnswers } from "./types";

const ANSWERS_KEY = "wherenyc_answers";

export function saveQuizAnswers(answers: QuizAnswers) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    // ignore storage errors (private mode, quota, etc.)
  }
}

export function loadQuizAnswers(): QuizAnswers | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ANSWERS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as QuizAnswers;
  } catch {
    return null;
  }
}

export function clearQuizAnswers() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ANSWERS_KEY);
  } catch {
    // ignore
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getServerSnapshot() {
  return null;
}

/** Reads quiz answers from localStorage, kept in sync via useSyncExternalStore
 * so there's no SSR/client hydration mismatch and no effect-driven setState. */
export function useQuizAnswers(): QuizAnswers | null {
  const raw = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(ANSWERS_KEY),
    getServerSnapshot
  );
  if (!raw) return null;
  try {
    return JSON.parse(raw) as QuizAnswers;
  } catch {
    return null;
  }
}
