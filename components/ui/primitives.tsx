import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/* -------------------------------------------------------------------------- */
/* Container                                                                   */
/* -------------------------------------------------------------------------- */

export function Container({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        wide ? "max-w-[1560px]" : "max-w-[1280px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Section                                                                     */
/* -------------------------------------------------------------------------- */

export type Ground = "murk" | "deep" | "mid" | "shallow" | "surface" | "shoal";

const groundClass: Record<Ground, string> = {
  murk: "ground-murk",
  deep: "ground-deep",
  mid: "ground-mid",
  shallow: "ground-shallow",
  surface: "ground-surface",
  shoal: "ground-shoal",
};

type SectionProps = {
  children: ReactNode;
  ground?: Ground;
  id?: string;
  /** Shown on the sounding rail while this section is in view. */
  railLabel?: string;
  /** Depth in fathoms. Encodes real position in the story, not decoration. */
  fathom?: number;
  className?: string;
  /** Removes the standard vertical rhythm so the section can set its own. */
  bare?: boolean;
  as?: ElementType;
  style?: CSSProperties;
};

export function Section({
  children,
  ground = "deep",
  id,
  railLabel,
  fathom,
  className,
  bare = false,
  as: Tag = "section",
  style,
}: SectionProps) {
  return (
    <Tag
      id={id}
      data-rail-label={railLabel}
      data-fathom={fathom}
      className={cn(
        groundClass[ground],
        "relative bg-ground text-fg",
        !bare && "py-[clamp(4.5rem,8.5vw,8rem)]",
        className,
      )}
      style={style}
    >
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* Eyebrow - mono label with a chart tick                                      */
/* -------------------------------------------------------------------------- */

export function Eyebrow({
  children,
  className,
  tone = "sand",
}: {
  children: ReactNode;
  className?: string;
  tone?: "sand" | "muted";
}) {
  return (
    <p
      className={cn(
        "u-label flex items-center gap-2.5",
        tone === "sand" ? "text-sand" : "text-fg-faint",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "block h-px w-6 shrink-0",
          tone === "sand" ? "bg-sand" : "bg-rule-strong",
        )}
      />
      {children}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* Rule                                                                        */
/* -------------------------------------------------------------------------- */

export function Rule({ className }: { className?: string }) {
  return <hr className={cn("h-px w-full border-0 bg-rule", className)} />;
}

/* -------------------------------------------------------------------------- */
/* Panel - the base chart surface every card is built from                     */
/* -------------------------------------------------------------------------- */

export function Panel({
  children,
  className,
  interactive = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cn(
        "relative rounded-[14px] border border-rule bg-panel",
        interactive &&
          "transition-[transform,border-color,box-shadow] duration-[var(--dur-base)] " +
            "ease-[var(--ease-out-depth)] hover:-translate-y-1 hover:border-rule-strong " +
            "hover:shadow-[var(--shadow-lift)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Badge                                                                       */
/* -------------------------------------------------------------------------- */

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "sand" | "kelp" | "beacon";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "border-rule-strong text-fg-muted",
    sand: "border-sand/45 text-sand",
    kelp: "border-kelp/50 text-kelp",
    beacon: "border-beacon/50 text-beacon",
  };

  return (
    <span
      className={cn(
        "u-label inline-flex items-center rounded-[2px] border px-2 py-1 text-[0.625rem]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* DepthMark - the recurring "how far down are we" annotation                   */
/* -------------------------------------------------------------------------- */

export function DepthMark({
  fathom,
  label,
  className,
}: {
  fathom: number;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-3", className)}>
      <span className="u-mono text-[0.688rem] tracking-[0.16em] text-sand">
        {String(fathom).padStart(2, "0")} FM
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-rule" />
      <span className="u-label text-fg-faint">{label}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SectionHeading - shared heading block, keeps rhythm consistent              */
/* -------------------------------------------------------------------------- */

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("max-w-[54ch] text-lede leading-[1.62] text-fg-muted", className)}>
      {children}
    </p>
  );
}
