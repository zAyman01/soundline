"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * The sounding rail. A fixed depth scale down the left edge of the page: the
 * reader's scroll position expressed as fathoms, plus the name of the section
 * currently in the band. It is the scroll progress indicator and the signature
 * element at the same time.
 *
 * Sections opt in with data-rail-label and data-fathom (see <Section>).
 */

const TICKS = 24;
const MAX_FATHOM = 48;

export function SoundingRail() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });

  const markerTop = useTransform(
    progress,
    (value) => `${Math.min(Math.max(value, 0), 1) * 100}%`,
  );
  const fathom = useTransform(progress, (value) =>
    String(Math.round(Math.min(Math.max(value, 0), 1) * MAX_FATHOM)).padStart(2, "0"),
  );

  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-rail-label]"));
    if (sections.length === 0) return;

    // A thin band across the middle of the viewport. Whatever is in the band is
    // the section the reader is actually looking at.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const next = entry.target.getAttribute("data-rail-label");
          if (next) setLabel(next);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop rail */}
      <aside
        aria-hidden="true"
        className={cn(
          "fixed top-0 bottom-0 left-0 z-90 hidden w-[var(--rail-w)] min-[1180px]:flex",
          "flex-col items-center justify-center border-r border-[rgb(201_221_221_/_0.1)]",
          "bg-[rgb(4_18_30_/_0.55)] backdrop-blur-sm",
        )}
      >
        <div className="flex items-baseline gap-1">
          <motion.span className="u-mono text-[1rem] leading-none text-sand">
            {fathom}
          </motion.span>
          <span className="u-label text-[0.5rem] text-shoal-200/35">FM</span>
        </div>

        <div className="relative my-7 h-[46vh] w-9">
          {/* Fixed depth scale */}
          <div className="absolute inset-y-0 left-0 flex flex-col justify-between">
            {Array.from({ length: TICKS + 1 }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "block h-px bg-shoal-200",
                  index % 6 === 0 ? "w-3.5 opacity-30" : "w-1.5 opacity-15",
                )}
              />
            ))}
          </div>

          {/* The sounding line */}
          <span className="absolute inset-y-0 left-[1.15rem] w-px bg-[rgb(201_221_221_/_0.16)]" />

          {/* Travelling marker */}
          <motion.span
            style={{ top: markerTop }}
            className="absolute left-[1.15rem] -translate-x-1/2 -translate-y-1/2"
          >
            <span className="block h-[7px] w-[7px] rotate-45 bg-sand" />
          </motion.span>
        </div>

        <p
          className="u-label max-h-[22vh] overflow-hidden text-[0.55rem] text-shoal-200/40"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          {label}
        </p>
      </aside>

      {/* Tablet and phone: the rail collapses to a hairline at the top */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-100 h-[2px] min-[1180px]:hidden"
      >
        <motion.span
          style={{ scaleX: progress }}
          className="block h-full w-full origin-left bg-sand"
        />
      </div>
    </>
  );
}
