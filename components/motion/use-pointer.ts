"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring, useTransform } from "motion/react";
import { snapSpring } from "@/lib/motion";

/** True only on devices with a real pointer. Every hover-led effect gates on it. */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return fine;
}

type TiltOptions = {
  /** Maximum rotation on each axis, in degrees. Kept small on purpose. */
  max?: number;
  disabled?: boolean;
};

/**
 * Subtle parallax tilt that follows the cursor. Reads pointer position from the
 * pointermove event only (no getBoundingClientRect per frame after mount) and
 * hands the value straight to a spring, so React never re-renders while moving.
 */
export function usePointerTilt({ max = 6, disabled = false }: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), snapSpring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), snapSpring);

  const active = fine && !disabled;

  useEffect(() => {
    const element = ref.current;
    if (!element || !active) return;

    let queued = false;
    let lastX = 0;
    let lastY = 0;

    // The single layout read happens inside the rAF callback, so there is at
    // most one measurement per frame and only while the pointer is moving.
    const apply = () => {
      queued = false;
      const bounds = element.getBoundingClientRect();
      if (bounds.width === 0 || bounds.height === 0) return;
      px.set((lastX - bounds.left) / bounds.width - 0.5);
      py.set((lastY - bounds.top) / bounds.height - 0.5);
    };

    const onMove = (event: PointerEvent) => {
      lastX = event.clientX;
      lastY = event.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(apply);
    };

    const onLeave = () => {
      px.set(0);
      py.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    element.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
    };
  }, [active, px, py]);

  return { ref, rotateX, rotateY, active };
}
