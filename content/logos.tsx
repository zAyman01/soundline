import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Customer logotypes, drawn rather than sourced. Each mark is geometric and
 * derives from the customer's own business, and the wordmark settings vary per
 * brand - a real logo wall is never one typographic system.
 */

export type ClientLogo = {
  name: string;
  mark: ReactNode;
  /** Per-brand wordmark treatment. */
  wordmark: CSSProperties;
  industry: string;
};

const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const clientLogos: ClientLogo[] = [
  {
    name: "Northmark Logistics",
    industry: "Freight and 3PL",
    wordmark: { fontVariationSettings: "'wdth' 108, 'wght' 700", letterSpacing: "-0.012em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path {...s} d="M12 2.6 5.8 21.4 12 16.4l6.2 5z" />
        <path {...s} d="M12 2.6v13.8" opacity="0.45" />
      </svg>
    ),
  },
  {
    name: "Verity Health",
    industry: "Clinical software",
    wordmark: { fontVariationSettings: "'wdth' 100, 'wght' 500", letterSpacing: "0.06em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <circle {...s} cx="12" cy="12" r="9.2" />
        <path {...s} d="m7.4 11.6 3.3 3.6 6-7" />
      </svg>
    ),
  },
  {
    name: "Cadence Robotics",
    industry: "Warehouse automation",
    wordmark: { fontVariationSettings: "'wdth' 118, 'wght' 600", letterSpacing: "-0.02em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path {...s} d="M4 18V13M9.3 18V9M14.7 18v-6.5M20 18V4" />
      </svg>
    ),
  },
  {
    name: "Harbor & Finch",
    industry: "Wealth advisory",
    wordmark: { fontVariationSettings: "'wdth' 96, 'wght' 500", letterSpacing: "0.1em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path {...s} d="M3.4 9.6a8.6 8.6 0 0 0 17.2 0" />
        <path {...s} d="M12 3.4v14.2M8.4 6.6h7.2" />
      </svg>
    ),
  },
  {
    name: "Tessellate",
    industry: "Design systems",
    wordmark: { fontVariationSettings: "'wdth' 112, 'wght' 600", letterSpacing: "0.01em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path {...s} d="M12 2.8 18.4 6.6v7.6L12 18l-6.4-3.8V6.6z" />
        <path {...s} d="M12 10.4 18.4 6.6M12 10.4 5.6 6.6M12 10.4V18" opacity="0.4" />
      </svg>
    ),
  },
  {
    name: "Orbit Freight",
    industry: "Cross-border shipping",
    wordmark: { fontVariationSettings: "'wdth' 124, 'wght' 500", letterSpacing: "0.08em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <circle {...s} cx="12" cy="12" r="4.2" />
        <ellipse {...s} cx="12" cy="12" rx="10" ry="4.6" transform="rotate(-26 12 12)" />
      </svg>
    ),
  },
  {
    name: "Pallas Systems",
    industry: "Industrial IoT",
    wordmark: { fontVariationSettings: "'wdth' 104, 'wght' 700", letterSpacing: "0.02em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path {...s} d="M12 2.8 20 6.4v6.2c0 4-3.4 7-8 8.6-4.6-1.6-8-4.6-8-8.6V6.4z" />
        <path {...s} d="M12 2.8v18.4" opacity="0.4" />
      </svg>
    ),
  },
  {
    name: "Lumen Grid",
    industry: "Energy analytics",
    wordmark: { fontVariationSettings: "'wdth' 116, 'wght' 600", letterSpacing: "0.04em" },
    mark: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <rect {...s} x="3.4" y="3.4" width="7.2" height="7.2" rx="1" />
        <rect {...s} x="13.4" y="3.4" width="7.2" height="7.2" rx="1" opacity="0.4" />
        <rect {...s} x="3.4" y="13.4" width="7.2" height="7.2" rx="1" opacity="0.4" />
        <rect x="13.4" y="13.4" width="7.2" height="7.2" rx="1" fill="currentColor" />
      </svg>
    ),
  },
];

export function LogoLockup({ logo, className }: { logo: ClientLogo; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="shrink-0 opacity-90">{logo.mark}</span>
      <span
        className="font-display text-[0.95rem] leading-none whitespace-nowrap"
        style={logo.wordmark}
      >
        {logo.name}
      </span>
    </span>
  );
}
