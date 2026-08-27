"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { snapSpring } from "@/lib/motion";
import { useFinePointer } from "@/components/motion/use-pointer";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

/**
 * Pulls its child a few pixels toward the cursor when the cursor is close.
 * Reserved for the single most important action on a page - a page where every
 * button behaves this way has no most important action.
 */
export function Magnetic({
  children,
  radius = 90,
  strength = 0.28,
  className,
}: {
  children: ReactNode;
  radius?: number;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionSafe();
  const fine = useFinePointer();
  const active = fine && !reduced;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, snapSpring);
  const y = useSpring(rawY, snapSpring);

  useEffect(() => {
    const element = ref.current;
    if (!element || !active) return;

    let queued = false;
    let pointerX = 0;
    let pointerY = 0;

    const apply = () => {
      queued = false;
      const bounds = element.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const dx = pointerX - centerX;
      const dy = pointerY - centerY;

      if (Math.hypot(dx, dy) > radius + bounds.width / 2) {
        rawX.set(0);
        rawY.set(0);
        return;
      }

      rawX.set(dx * strength);
      rawY.set(dy * strength);
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [active, radius, rawX, rawY, strength]);

  if (!active) return <span className={className}>{children}</span>;

  return (
    <motion.span ref={ref} style={{ x, y }} className={className}>
      {children}
    </motion.span>
  );
}
