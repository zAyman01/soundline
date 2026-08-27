"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { useRevealOnce } from "@/components/motion/use-reveal";
import { driftPairs } from "@/content/site-content";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

/**
 * Problem to solution, staged against a plumb line. Everything on the left is
 * drifting - off-angle, hatched, half-lit. Everything on the right has been
 * brought true. The line down the middle is what did it.
 */

export function Drift() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });

  // The plumb line draws itself as the section is read.
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section
      ground="murk"
      railLabel="The drift"
      fathom={9}
      className="overflow-hidden"
      as="section"
    >
      <div ref={sectionRef as React.RefObject<HTMLDivElement>}>
        <Container>
          <div className="max-w-[62ch]">
            <Reveal mode="fade">
              <Eyebrow>Where pipeline goes wrong</Eyebrow>
            </Reveal>
            <RevealLines
              lines={["Four things drift", "in every funnel."]}
              className="u-display mt-6 text-display-l text-fg"
            />
            <Reveal mode="up" delay={200}>
              <p className="mt-10 max-w-[52ch] text-lede leading-[1.62] text-fg-muted">
                None of them are a volume problem. Every one of them is a measurement problem,
                and they compound in the same order at almost every company we work with.
              </p>
            </Reveal>
          </div>

          <div className="relative mt-14 sm:mt-20">
            {/* The plumb line */}
            <motion.span
              aria-hidden="true"
              style={reduced ? undefined : { scaleY: lineScale }}
              className={cn(
                "absolute top-0 bottom-0 left-[7px] w-px origin-top bg-sand/45",
                "lg:left-1/2 lg:-translate-x-1/2",
              )}
            />

            <ul className="space-y-10 sm:space-y-14">
              {driftPairs.map((pair, index) => (
                <DriftRow key={pair.problem} pair={pair} index={index} />
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </Section>
  );
}

function DriftRow({ pair, index }: { pair: (typeof driftPairs)[number]; index: number }) {
  const ref = useRevealOnce<HTMLLIElement>();
  const tilt = [-2.4, 1.8, -1.4, 2.2][index] ?? -1.8;

  return (
    <li
      ref={ref}
      className="relative grid gap-5 pl-8 lg:grid-cols-2 lg:gap-16 lg:pl-0"
      style={{ ["--tilt-start" as string]: `${tilt}deg` }}
    >
      {/* Node on the plumb line */}
      <span
        aria-hidden="true"
        className={cn(
          "drift-node absolute top-7 left-[3px] block h-[9px] w-[9px] rotate-45 border border-sand",
          "lg:left-1/2 lg:-translate-x-1/2",
        )}
      />

      {/* Problem - drifting */}
      <div className="drift-before u-hatch relative rounded-[10px] border border-dashed border-rule-strong p-5 sm:p-6 lg:text-right">
        <p className="u-label mb-3 text-beacon">Before</p>
        <p className="font-display text-display-s leading-[1.14] text-fg">{pair.problem}</p>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-fg-muted lg:ml-auto lg:max-w-[38ch]">
          {pair.problemDetail}
        </p>
      </div>

      {/* Solution - brought true */}
      <div className="drift-after relative overflow-hidden rounded-[10px] border border-rule bg-[#08202f] p-5 sm:p-6">
        <span aria-hidden="true" className="u-contour absolute inset-0" />
        <div className="relative">
          <p className="u-label mb-3 text-kelp">After</p>
          <p className="font-display text-display-s leading-[1.14] text-fg">{pair.solution}</p>
          <p className="mt-3 max-w-[40ch] text-[0.92rem] leading-relaxed text-fg-muted">
            {pair.solutionDetail}
          </p>
        </div>
      </div>
    </li>
  );
}
