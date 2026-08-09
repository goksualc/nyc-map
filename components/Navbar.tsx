"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { href: "/map", label: "Explore Map" },
  { href: "/neighborhoods", label: "Neighborhoods" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo className="text-xl sm:text-2xl" />

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[13px] font-medium uppercase tracking-wide text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/quiz"
            className="tap-shrink group inline-flex items-center gap-1.5 rounded-full border border-ink bg-ink px-4 py-2 font-body text-[13px] font-semibold text-paper transition-colors hover:bg-taxi hover:text-ink"
          >
            Find My Neighborhood
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="tap-shrink flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-paper px-5 pb-6 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/5 py-3 font-body text-sm font-medium uppercase tracking-wide text-ink-soft"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quiz"
              onClick={() => setOpen(false)}
              className="tap-shrink mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-ink bg-ink px-4 py-3 font-body text-sm font-semibold text-paper"
            >
              Find My Neighborhood
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
