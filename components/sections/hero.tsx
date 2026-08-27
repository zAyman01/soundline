"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Container, Section } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { usePointerTilt } from "@/components/motion/use-pointer";
import { HeroConsole } from "@/components/product/console";
import { heroProof } from "@/content/site-content";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { ref: tiltRef, rotateX, rotateY, active } = usePointerTilt({ max: 5 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // The console recedes into the water as the reader descends.
  const consoleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const consoleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const consoleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <Section
      ground="deep"
      bare
      railLabel="Surface"
      fathom={0}
      className="flex items-center overflow-hidden pt-[116px] pb-20 sm:pt-[132px] lg:min-h-[90vh] lg:pt-[150px] lg:pb-28"
    >
      <div ref={sectionRef} className="absolute inset-0" aria-hidden="true">
        <div className="u-grid absolute inset-0 opacity-40" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          {/* ---------------------------------------------------------------- */}
          <div>
            <Reveal mode="fade">
              <p className="u-label flex items-center gap-2.5 text-sand">
                <span
                  aria-hidden="true"
                  className="block h-1.5 w-1.5 rounded-full bg-sand"
                  style={{ animation: "blink-soft 2.6s ease-in-out infinite" }}
                />
                Depth-of-intent scoring
              </p>
            </Reveal>

            <RevealLines
              as="h1"
              lines={["Stop selling", "to the surface."]}
              className="u-display mt-6 text-display-xl text-fg"
            />

            <Reveal mode="up" delay={280}>
              <p className="mt-11 max-w-[44ch] text-lede leading-[1.65] text-fg-muted">
                Soundline reads every buying signal across product, web, and CRM, then tells
                your team which accounts actually have depth &mdash; and which are just noise.
              </p>
            </Reveal>

            <Reveal mode="up" delay={380}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="/demo" size="lg" withArrow className="w-full sm:w-auto">
                  Book a demo
                </ButtonLink>
                <ButtonLink
                  href="/solutions#scoring"
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto"
                >
                  See how scoring works
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal mode="up" delay={470}>
              <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-rule pt-6">
                {heroProof.map((item) => (
                  <div key={item.label} className="min-w-0">
                    <dt className="sr-only">{item.label}</dt>
                    <dd>
                      <span className="u-metric block text-[1.5rem] text-fg">{item.value}</span>
                      <span className="mt-1.5 block max-w-[18ch] text-[0.78rem] leading-snug text-fg-faint">
                        {item.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* ---------------------------------------------------------------- */}
          <Reveal mode="scale" delay={180} className="lg:-mr-6 xl:-mr-14">
            <motion.div
              style={
                reduced
                  ? undefined
                  : { y: consoleY, scale: consoleScale, opacity: consoleOpacity }
              }
            >
              <div ref={tiltRef} style={{ perspective: 1400 }}>
                <motion.div
                  style={
                    active ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined
                  }
                >
                  <HeroConsole />
                </motion.div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
