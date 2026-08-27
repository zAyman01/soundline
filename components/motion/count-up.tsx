"use client";

import { useCallback, useRef, useState } from "react";
import { useInViewOnce } from "./use-reveal";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

type CountUpProps = {
  to: number;
  /** Digits after the decimal point. */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts a metric up on first view. Under reduced motion it simply renders the
 * final value - the number is the content, the count is the flourish.
 */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 1400,
  className,
}: CountUpProps) {
  const reduced = useReducedMotionSafe();
  const [value, setValue] = useState(reduced ? to : 0);
  const frame = useRef<number | null>(null);

  const start = useCallback(() => {
    if (reduced) {
      setValue(to);
      return;
    }

    const began = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - began) / durationMs, 1);
      setValue(to * easeOut(progress));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
  }, [durationMs, reduced, to]);

  const ref = useInViewOnce<HTMLSpanElement>(start);

  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
