"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { trackSpring } from "@/lib/motion";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

type ParallaxProps = {
  children: ReactNode;
  /**
   * Total travel in pixels across the element's full pass through the viewport.
   * Negative moves against the scroll (recedes), positive moves with it.
   */
  distance?: number;
  className?: string;
};

/**
 * Scroll-linked translation. Uses motion's rAF-backed scroll tracking, never a
 * scroll event listener, and animates transform only.
 */
export function Parallax({ children, distance = -60, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const raw = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  const y = useSpring(raw, trackSpring);

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
