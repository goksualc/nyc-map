import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Where NYC",
  description: "What Where NYC is, and how the matching actually works.",
};

const WEIGHTS = [
  { label: "Budget compatibility", value: "25%" },
  { label: "Commute compatibility", value: "20%" },
  { label: "Lifestyle preferences", value: "25%" },
  { label: "Vibe / quietness", value: "15%" },
  { label: "Apartment space", value: "5%" },
  { label: "Social / nightlife", value: "10%" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            About
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
            What is this, exactly?
          </h1>

          <div className="mt-8 flex flex-col gap-5 font-body text-base leading-relaxed text-ink">
            <p>
              NYC has 200+ neighborhoods, and approximately 200+ opinions
              about each one. Where NYC is a small, opinionated tool that
              takes what you actually care about — budget, commute, nightlife,
              quiet, food, parks — and matches it against 25 real
              neighborhoods across Manhattan, Brooklyn, and Queens.
            </p>
            <p>
              It&apos;s not a real estate site. We don&apos;t have listings,
              we don&apos;t have a database, and nobody is trying to sell you
              an apartment. It&apos;s a quiz, a map, and some strong opinions
              about which neighborhoods actually deliver on their reputation.
            </p>
          </div>

          <h2 className="mb-4 mt-12 font-display text-2xl font-extrabold uppercase tracking-tight">
            How the matching works
          </h2>
          <p className="mb-6 font-body text-sm text-ink-soft">
            Every neighborhood is scored against your quiz answers using a
            weighted formula. Nothing random — same answers, same result,
            every time.
          </p>
          <div className="overflow-hidden rounded-xl border border-ink/15">
            {WEIGHTS.map((w, i) => (
              <div
                key={w.label}
                className={`flex items-center justify-between px-4 py-3 ${
                  i % 2 === 0 ? "bg-paper" : "bg-paper-dim/50"
                }`}
              >
                <span className="font-body text-sm font-medium">
                  {w.label}
                </span>
                <span className="font-mono text-sm font-bold text-taxi-deep">
                  {w.value}
                </span>
              </div>
            ))}
          </div>

          <h2 className="mb-4 mt-12 font-display text-2xl font-extrabold uppercase tracking-tight">
            The fine print
          </h2>
          <p className="font-body text-sm leading-relaxed text-ink-soft">
            This is a demo built with mock data — rents, commute times, and
            scores are realistic estimates, not live listings. No accounts,
            no tracking, no backend. Your quiz answers live in your
            browser&apos;s local storage and nowhere else. Take it, get your
            neighborhood, screenshot it, argue with your roommate about it.
          </p>

          <Link
            href="/quiz"
            className="tap-shrink mt-10 inline-flex items-center gap-2 rounded-full border border-ink bg-taxi px-6 py-3 font-body text-sm font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
          >
            Take the quiz
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
