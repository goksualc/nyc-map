const NAMES = [
  "WEST VILLAGE",
  "ASTORIA",
  "RIDGEWOOD",
  "GREENPOINT",
  "BUSHWICK",
  "EAST VILLAGE",
  "BED-STUY",
  "WILLIAMSBURG",
  "PARK SLOPE",
  "LOWER EAST SIDE",
];

export default function Marquee() {
  const line = NAMES.join(" ✦ ") + " ✦ ";

  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-4">
      <div className="flex w-max animate-marquee">
        <span className="whitespace-nowrap px-4 font-display text-2xl font-bold uppercase tracking-tight text-paper sm:text-3xl">
          {line}
        </span>
        <span
          className="whitespace-nowrap px-4 font-display text-2xl font-bold uppercase tracking-tight text-paper sm:text-3xl"
          aria-hidden="true"
        >
          {line}
        </span>
      </div>
    </div>
  );
}
