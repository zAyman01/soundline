"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "./use-reveal";

export type RevealMode =
  "up" | "down" | "left" | "right" | "scale" | "fade" | "wipe" | "curtain";

type RevealProps = {
  children: ReactNode;
  /** Direction the element travels from. Defaults to the house standard. */
  mode?: RevealMode;
  /** Milliseconds. Use Stagger instead of hand-tuning long sequences. */
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};

export function Reveal({
  children,
  mode = "up",
  delay = 0,
  as: Tag = "div",
  className,
  style,
}: RevealProps) {
  const ref = useRevealOnce<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-reveal={mode}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

type StaggerProps = {
  children: ReactNode;
  /** Gap between each child, in ms. */
  step?: number;
  /** Offset applied to the whole group. */
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Adds an incremental delay to each direct child. Children are expected to be
 * Reveal elements (or anything that accepts a `delay` prop).
 */
export function Stagger({
  children,
  step = 78,
  delay = 0,
  as: Tag = "div",
  className,
}: StaggerProps) {
  let index = 0;

  return (
    <Tag className={className}>
      {Children.map(children, (child) => {
        if (!isValidElement<{ delay?: number }>(child)) return child;
        const childDelay = delay + index * step;
        index += 1;
        return cloneElement(child, { delay: childDelay });
      })}
    </Tag>
  );
}

type RevealLinesProps = {
  /** Each string becomes one masked line. Line breaks are a design decision. */
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
};

/**
 * Masked line-by-line reveal for display headings. Lines are authored by hand
 * rather than measured, because where a headline breaks is a typographic call.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
}: RevealLinesProps) {
  const ref = useRevealOnce<HTMLElement>();

  return (
    <Tag ref={ref} className={cn("reveal-lines", className)}>
      {lines.map((line, i) => (
        <span
          key={line}
          className={cn("reveal-line", lineClassName)}
          style={{ ["--line-index" as string]: i }}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
