import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`font-display font-extrabold tracking-tight leading-none select-none ${className}`}
    >
      <span className="text-ink">WHERE</span>{" "}
      <span className="relative inline-block">
        <span className="text-ink">NYC</span>
        <span className="absolute left-0 -bottom-0.5 h-[3px] w-full bg-taxi -z-10 translate-y-1" />
      </span>
    </Link>
  );
}
