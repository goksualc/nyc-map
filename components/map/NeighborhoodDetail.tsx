"use client";

import { ArrowLeft, Scale, Share2, TriangleAlert } from "lucide-react";
import type { Neighborhood, NeighborhoodMatch } from "@/lib/types";

interface Props {
  neighborhood: Neighborhood;
  match: NeighborhoodMatch | null;
  onBack: () => void;
  onCompare: () => void;
  onShare: () => void;
}

function rentSigns(rent: number): string {
  if (rent < 2000) return "$";
  if (rent < 2600) return "$$";
  if (rent < 3200) return "$$$";
  if (rent < 3800) return "$$$$";
  return "$$$$$";
}

const METRICS: { key: keyof Neighborhood; label: string }[] = [
  { key: "nightlife", label: "Nightlife" },
  { key: "food", label: "Food" },
  { key: "cafes", label: "Cafés" },
  { key: "quiet", label: "Quiet" },
  { key: "transit", label: "Transit" },
  { key: "greenSpace", label: "Green space" },
  { key: "dating", label: "Dating" },
  { key: "walkability", label: "Walkability" },
];

export default function NeighborhoodDetail({
  neighborhood: n,
  match,
  onBack,
  onCompare,
  onShare,
}: Props) {
  const statement = match?.reasons[0]
    ? `${match.reasons[0]}.`
    : n.description;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4 sm:px-7">
        <button
          onClick={onBack}
          className="tap-shrink flex items-center gap-1.5 font-body text-sm font-semibold text-ink-soft hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to results
        </button>
        <button
          onClick={onShare}
          aria-label="Share result"
          className="tap-shrink flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 hover:border-ink"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-10 pt-6 sm:px-7">
        {/* header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              {n.borough}
            </p>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight sm:text-5xl">
              {n.name}
            </h1>
          </div>
          {match && (
            <div className="flex shrink-0 flex-col items-center rounded-2xl border border-ink bg-taxi px-3.5 py-2.5 shadow-[3px_3px_0_0_var(--color-ink)]">
              <span className="font-display text-3xl font-extrabold leading-none">
                {match.score}%
              </span>
              <span className="mt-0.5 font-mono text-[9px] uppercase tracking-widest">
                your match
              </span>
            </div>
          )}
        </div>

        <p className="mb-1.5 font-body text-lg font-medium leading-snug text-ink">
          {statement}
        </p>
        <p className="mb-6 font-body text-sm italic text-ink-soft">
          &ldquo;{n.oneLiner}&rdquo;
        </p>

        <div className="mb-6 flex flex-wrap gap-1.5">
          {n.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-8 flex gap-2">
          <button
            onClick={onCompare}
            className="tap-shrink inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink px-4 py-2.5 font-body text-sm font-bold hover:bg-ink hover:text-paper"
          >
            <Scale className="h-3.5 w-3.5" />
            Compare neighborhoods
          </button>
        </div>

        {/* metrics */}
        <Section title="The vibe, quantified">
          <div className="mb-4 flex items-center justify-between rounded-xl border border-ink/15 px-4 py-3">
            <span className="font-mono text-xs font-bold uppercase tracking-wide text-ink-soft">
              Rent
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight">
              {rentSigns(n.medianRent)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3.5">
            {METRICS.map((m) => (
              <MetricBar
                key={m.key}
                label={m.label}
                value={n[m.key] as number}
              />
            ))}
          </div>
        </Section>

        {/* why you match */}
        {match && (
          <Section title="Why you two would work">
            <ul className="flex flex-col gap-2.5">
              {match.reasons.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-ink bg-taxi font-mono text-[9px] font-bold">
                    ✓
                  </span>
                  <span className="font-body text-sm leading-relaxed text-ink">
                    {r}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* tradeoff */}
        <Section title="Okay, but…">
          <div className="flex items-start gap-2.5 rounded-xl border border-tomato/40 bg-tomato/5 px-4 py-3.5">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-tomato" />
            <p className="font-body text-sm leading-relaxed text-ink">
              {n.tradeoffs}
            </p>
          </div>
        </Section>

        {/* day in the life */}
        <Section title={`A very ${n.name} Saturday`}>
          <div className="flex flex-col">
            {n.dayInLife.map((moment, i) => (
              <div key={moment.time} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="h-2 w-2 shrink-0 rounded-full border border-ink bg-taxi" />
                  {i < n.dayInLife.length - 1 && (
                    <span className="w-px flex-1 bg-ink/15" />
                  )}
                </div>
                <div className="pb-5">
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                    {moment.time}
                  </span>
                  <span className="block font-body text-sm text-ink">
                    {moment.activity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* who lives here */}
        <Section title="Who lives here?">
          <div className="flex flex-wrap gap-2">
            {n.whoLivesHere.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink bg-paper-dim px-3 py-1.5 font-body text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 font-display text-lg font-extrabold uppercase tracking-tight">
        {title}
      </h2>
      {children}
    </div>
  );
}

function MetricBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="font-body text-xs font-medium text-ink-soft">
          {label}
        </span>
        <span className="font-mono text-[10px] text-ink-soft">{value}/10</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-ink"
          style={{ width: `${value * 10}%` }}
        />
      </div>
    </div>
  );
}
