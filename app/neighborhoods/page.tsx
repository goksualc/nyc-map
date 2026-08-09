import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NEIGHBORHOODS } from "@/lib/neighborhoods";
import type { Borough } from "@/lib/types";

export const metadata: Metadata = {
  title: "Neighborhoods — Where NYC",
  description: "Browse all 25 NYC neighborhoods in the Where NYC guide.",
};

const BOROUGHS: Borough[] = ["Manhattan", "Brooklyn", "Queens"];

export default function NeighborhoodsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            The full list
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
            25 neighborhoods
          </h1>
          <p className="mt-3 max-w-lg font-body text-sm text-ink-soft">
            Every neighborhood in the Where NYC guide, in one place. Click any
            of them to open it on the map.
          </p>

          {BOROUGHS.map((borough) => (
            <div key={borough} className="mt-14">
              <h2 className="mb-5 border-b-2 border-ink pb-2 font-display text-2xl font-extrabold uppercase tracking-tight">
                {borough}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {NEIGHBORHOODS.filter((n) => n.borough === borough).map((n) => (
                  <Link
                    key={n.slug}
                    href={`/map?n=${n.slug}`}
                    className="group flex flex-col rounded-2xl border border-ink/15 bg-paper p-5 transition-colors hover:border-ink"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                        {n.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>
                    <p className="mb-3 font-body text-sm italic text-ink-soft">
                      &ldquo;{n.oneLiner}&rdquo;
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {n.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-ink/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-ink-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
