import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * The mark is a sounding line: a hairline dropped from the surface, a weight at
 * the end, and the contours it passes through on the way down.
 */
export function LogoMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 22 26"
      aria-hidden="true"
      style={style}
      className={cn("h-6 w-auto", className)}
    >
      <path d="M2 4.5h18M4.5 9.5h13M7 14.5h8" stroke="currentColor" strokeOpacity="0.32" />
      <path d="M11 1.5v18" stroke="currentColor" strokeWidth="1.3" />
      <path d="M11 25 7.4 19.2h7.2z" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2.5 text-fg transition-colors",
        "duration-[var(--dur-fast)] hover:text-sand",
        className,
      )}
      aria-label="Soundline, home"
    >
      <LogoMark className="h-6 text-sand" />
      <span
        className="font-display text-[1.02rem] leading-none"
        style={{ fontVariationSettings: "'wdth' 122, 'wght' 600", letterSpacing: "0.075em" }}
      >
        SOUNDLINE
      </span>
    </Link>
  );
}
