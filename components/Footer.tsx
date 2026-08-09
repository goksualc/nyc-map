import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <Logo className="text-lg" />
        <p className="max-w-sm font-body text-xs text-ink-soft">
          Mock data, real opinions. Built for people trying to figure out
          where in this city they actually belong.
        </p>
        <div className="flex gap-5 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          <Link href="/map" className="hover:text-ink">
            Map
          </Link>
          <Link href="/quiz" className="hover:text-ink">
            Quiz
          </Link>
          <span>where.nyc</span>
        </div>
      </div>
    </footer>
  );
}
