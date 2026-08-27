"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Copies a value and confirms in place. The label swaps rather than firing a
 * toast, so the feedback lands where the reader is already looking.
 */
export function CopyValue({
  value,
  label,
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard denied - the value is selectable in the label either way.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group inline-flex items-center gap-2 text-left transition-colors",
        "duration-[var(--dur-fast)] hover:text-sand",
        className,
      )}
    >
      <span>{label ?? value}</span>
      <span
        aria-hidden="true"
        className="u-label shrink-0 text-[0.55rem] text-fg-faint transition-colors group-hover:text-sand"
      >
        {copied ? "Copied" : "Copy"}
      </span>
      <span className="sr-only" role="status">
        {copied ? `${value} copied to clipboard` : ""}
      </span>
    </button>
  );
}
