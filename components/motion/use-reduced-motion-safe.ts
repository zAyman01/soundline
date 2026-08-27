"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Motion's useReducedMotion reads matchMedia synchronously, so a component that
 * branches on it during render produces different markup on the server (always
 * false) and on a client with the preference set - a hydration mismatch that
 * only ever hits the readers who asked for less motion.
 *
 * This returns false until after mount, so the first client render always
 * matches the server, then re-renders with the real preference. CSS-only
 * animations do not need this at all: the prefers-reduced-motion block in
 * globals.css already neutralises them before the first paint.
 */
export function useReducedMotionSafe(): boolean {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return mounted ? Boolean(reduced) : false;
}
