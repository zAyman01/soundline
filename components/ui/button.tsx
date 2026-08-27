import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "ghost" | "quiet";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-[6px] " +
  "font-mono uppercase tracking-[0.13em] whitespace-nowrap " +
  "transition-[background-color,color,border-color,transform] duration-[var(--dur-fast)] " +
  "ease-[var(--ease-out-depth)] active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-sand text-sound-950 shadow-[inset_0_-2px_0_0_rgb(4_18_30_/_0.16)] hover:bg-sand-bright",
  ghost: "border border-rule-strong text-fg hover:border-sand hover:text-sand bg-transparent",
  quiet: "text-fg-muted hover:text-fg bg-transparent",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[0.66rem]",
  md: "h-11 px-5 text-[0.7rem]",
  lg: "h-[3.25rem] px-6 text-[0.75rem]",
};

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
  /** Renders the house arrow that slides on hover. */
  withArrow?: boolean;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Pick<SharedProps, "variant" | "size" | "className">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 10"
      aria-hidden="true"
      className={cn(
        "h-[0.6em] w-auto shrink-0 transition-transform duration-[var(--dur-base)]",
        "ease-[var(--ease-out-depth)] group-hover:translate-x-1",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M0 5h14M10 1l4 4-4 4" />
    </svg>
  );
}

type ButtonLinkProps = SharedProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  withArrow = false,
  ...rest
}: ButtonLinkProps) {
  const external = href.startsWith("http") || href.startsWith("mailto:");

  const content = (
    <>
      {children}
      {withArrow ? <Arrow /> : null}
    </>
  );

  if (external) {
    return (
      <a href={href} className={buttonClasses({ variant, size, className })} rel="noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClasses({ variant, size, className })} {...rest}>
      {content}
    </Link>
  );
}

type ButtonProps = SharedProps & ComponentPropsWithoutRef<"button">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  withArrow = false,
  ...rest
}: ButtonProps) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
      {withArrow ? <Arrow /> : null}
    </button>
  );
}

/**
 * Text link with a rule that wipes in from the left. Used for tertiary actions
 * where a button would be too loud.
 */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase",
        "tracking-[0.14em] text-fg transition-colors duration-[var(--dur-fast)] hover:text-sand",
        className,
      )}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className={cn(
            "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-sand",
            "transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-depth)]",
            "group-hover:scale-x-100",
          )}
        />
      </span>
      <Arrow />
    </Link>
  );
}
