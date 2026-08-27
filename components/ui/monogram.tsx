import { cn } from "@/lib/cn";

/**
 * Portrait stand-in: initials inside their own contour ring. The ring geometry
 * derives from the initials, so every person gets a different chart without a
 * single photograph being invented.
 */
export function Monogram({
  initials,
  className,
  size = 56,
}: {
  initials: string;
  className?: string;
  size?: number;
}) {
  const seed = initials.split("").reduce((total, char) => total + char.charCodeAt(0), 0);

  const rings = [30, 23.5, 17].map((radius, index) => ({
    radius,
    offsetX: ((seed * (index + 3)) % 7) - 3,
    offsetY: ((seed * (index + 5)) % 5) - 2,
  }));

  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 72 72" className="h-full w-full" aria-hidden="true">
        <circle cx="36" cy="36" r="35" fill="none" stroke="currentColor" strokeOpacity="0.22" />
        {rings.map((ring, index) => (
          <circle
            key={ring.radius}
            cx={36 + ring.offsetX}
            cy={36 + ring.offsetY}
            r={ring.radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.18 - index * 0.04}
          />
        ))}
        <text
          x="36"
          y="36"
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontSize="21"
          fontFamily="var(--font-display), sans-serif"
          letterSpacing="0.06em"
          style={{ fontVariationSettings: "'wdth' 112, 'wght' 600" }}
        >
          {initials}
        </text>
      </svg>
    </span>
  );
}
