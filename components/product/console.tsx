import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DepthChart } from "./depth-chart";

/* -------------------------------------------------------------------------- */
/* Console chrome - shared by every product mock on the site                    */
/* -------------------------------------------------------------------------- */

export function ConsoleFrame({
  view,
  status = "Live",
  children,
  className,
}: {
  view: string;
  status?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] border border-[rgb(201_221_221_/_0.16)]",
        "bg-[#061a29] shadow-[var(--shadow-panel)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-[rgb(201_221_221_/_0.12)] px-4 py-2.5">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 text-sand">
          <path d="M8 1v9" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8 15 5.4 10.6h5.2z" fill="currentColor" />
        </svg>
        <span className="u-label text-[0.625rem] text-shoal-200/70">Soundline</span>
        <span aria-hidden="true" className="h-3 w-px bg-[rgb(201_221_221_/_0.2)]" />
        <span className="u-label min-w-0 truncate text-[0.625rem] text-shoal-200/45">
          {view}
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="block h-1.5 w-1.5 rounded-full bg-kelp"
            style={{ animation: "blink-soft 2.4s ease-in-out infinite" }}
          />
          <span className="u-label text-[0.625rem] text-shoal-200/45">{status}</span>
        </span>
      </div>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Score reasons - the thing that makes the number believable                   */
/* -------------------------------------------------------------------------- */

const REASONS = [
  { weight: 18, label: "Internal forward", detail: "2 contacts, 4 days ago" },
  { weight: 12, label: "Pricing viewed 3x", detail: "Within 7 days" },
  { weight: 9, label: "Renewal window opens", detail: "Incumbent contract, Q3" },
  { weight: -6, label: "No exec contact yet", detail: "Director level only" },
];

/** Layout is left to the caller: a column in a narrow panel, a grid in a wide one. */
export function ScoreReasons({ className = "space-y-2.5" }: { className?: string }) {
  return (
    <ul className={className}>
      {REASONS.map((reason) => {
        const positive = reason.weight > 0;
        return (
          <li key={reason.label} className="flex items-center gap-3">
            <span
              className={cn(
                "u-mono w-9 shrink-0 text-right text-[0.7rem]",
                positive ? "text-kelp" : "text-beacon",
              )}
            >
              {positive ? "+" : ""}
              {reason.weight}
            </span>
            <span
              aria-hidden="true"
              className={cn("h-4 w-px shrink-0", positive ? "bg-kelp/45" : "bg-beacon/45")}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.8rem] leading-tight text-shoal-100">
                {reason.label}
              </span>
              <span className="u-mono block truncate text-[0.65rem] text-shoal-200/40">
                {reason.detail}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero console                                                                 */
/* -------------------------------------------------------------------------- */

const FOOTER_STATS = [
  { value: "4,182", label: "Sounded today" },
  { value: "311", label: "Past threshold" },
  { value: "00:47", label: "To assignment" },
];

export function HeroConsole({ className }: { className?: string }) {
  return (
    <ConsoleFrame view="Account soundings" className={className}>
      {/* The account under the instrument */}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
        <div className="min-w-0">
          <p className="u-label text-[0.6rem] text-sand">Sounding now</p>
          <p className="mt-2 font-display text-[1.15rem] leading-tight text-shoal-100">
            Northmark Logistics
          </p>
          <p className="u-mono mt-1.5 text-[0.65rem] text-shoal-200/40">
            Freight and 3PL · 1,900 staff
          </p>
        </div>

        <div className="flex items-end gap-5">
          <p className="flex items-baseline gap-2">
            <span className="u-metric text-[2.7rem] leading-none text-sand">84</span>
            <span className="u-label text-[0.58rem] text-shoal-200/45">Depth</span>
          </p>
          <p className="u-mono flex items-center gap-1.5 pb-1 text-[0.62rem] whitespace-nowrap text-kelp">
            <span aria-hidden="true" className="block h-1 w-1 rotate-45 bg-kelp" />
            Past threshold
          </p>
        </div>
      </div>

      {/* The chart carries the panel, so it gets the full width */}
      <div className="border-y border-[rgb(201_221_221_/_0.12)] px-3 py-3 sm:px-4">
        <DepthChart />
      </div>

      {/* What moved the reading */}
      <div className="px-4 py-4 sm:px-5">
        <p className="u-label mb-3 text-[0.55rem] text-shoal-200/40">What moved it</p>
        <ScoreReasons className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2" />
      </div>

      <div className="flex items-center gap-2 border-t border-[rgb(201_221_221_/_0.12)] px-4 py-3 sm:px-5">
        <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-kelp">
          <path
            d="m3 8.4 3.2 3.2L13 4.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="u-mono text-[0.65rem] text-shoal-100">
          Routed to Midwest · A. Vance
        </span>
      </div>

      <div className="grid grid-cols-3 border-t border-[rgb(201_221_221_/_0.12)]">
        {FOOTER_STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={cn(
              "px-3 py-3 sm:px-4",
              index > 0 && "border-l border-[rgb(201_221_221_/_0.12)]",
            )}
          >
            <p className="u-mono text-[0.95rem] leading-none text-shoal-100">{stat.value}</p>
            <p className="u-label mt-1.5 text-[0.55rem] text-shoal-200/40">{stat.label}</p>
          </div>
        ))}
      </div>
    </ConsoleFrame>
  );
}
