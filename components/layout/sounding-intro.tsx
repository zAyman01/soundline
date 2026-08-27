"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { LogoMark } from "./logo";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

const SESSION_KEY = "soundline:intro-seen";
const LIFETIME = 900;

/**
 * A short sounding before the page settles: the line drops, the reading lands,
 * the overlay clears. Runs once per session, never under reduced motion, and
 * never blocks the content underneath - it is already rendered and interactive.
 */
export function SoundingIntro() {
  const reduced = useReducedMotionSafe();
  const [phase, setPhase] = useState<"idle" | "running" | "clearing" | "done">("idle");

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Private mode: show it, just do not remember.
    }

    setPhase("running");
    const clear = setTimeout(() => setPhase("clearing"), LIFETIME - 280);
    const done = setTimeout(() => setPhase("done"), LIFETIME + 220);

    return () => {
      clearTimeout(clear);
      clearTimeout(done);
    };
  }, [reduced]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-200 flex items-center justify-center bg-[#04121e]",
        "transition-[opacity,clip-path] duration-[420ms] ease-[var(--ease-out-depth)]",
        phase === "clearing" ? "opacity-0" : "opacity-100",
      )}
      style={{
        clipPath: phase === "clearing" ? "inset(0 0 100% 0)" : "inset(0 0 0 0)",
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <LogoMark
          className="h-9 text-sand"
          style={{ animation: "intro-drop 640ms var(--ease-out-depth) both" }}
        />
        <span
          className="u-label text-[0.55rem] text-shoal-200/40"
          style={{ animation: "intro-fade 520ms var(--ease-out-depth) 220ms both" }}
        >
          Sounding
        </span>
      </div>
    </div>
  );
}
