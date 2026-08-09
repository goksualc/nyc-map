export default function SubwayLine({
  className = "",
  color = "var(--color-ink)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 60"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 30 L120 30 L160 10 L220 50 L280 30 L500 30 L540 45 L600 15 L680 30 L800 30"
        stroke={color}
        strokeWidth="3"
        strokeDasharray="1 14"
        strokeLinecap="round"
      />
    </svg>
  );
}
