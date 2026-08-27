"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { pipelineStages } from "@/content/solutions";
import { StagePlate } from "@/components/product/stage-plate";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";

/**
 * Ninety seconds in the life of one account, told sideways. The section pins on
 * desktop and the track moves with the scroll; on touch it is a snap carousel,
 * because hijacking a phone's scroll to fake a pin is a worse experience than
 * simply letting people swipe.
 */
export function Passage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const [distance, setDistance] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const activeIndex = useTransform(scrollYProgress, (value) =>
    Math.min(pipelineStages.length - 1, Math.floor(value * pipelineStages.length + 0.15)),
  );

  const [active, setActive] = useState(0);
  useEffect(() => activeIndex.on("change", (value) => setActive(value)), [activeIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const overflow = track.scrollWidth - track.clientWidth;
      setDistance(Math.max(0, overflow));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <Section ground="shallow" railLabel="One account, end to end" fathom={26} bare>
      <div className="pt-[clamp(4.5rem,8.5vw,8rem)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-[52ch]">
              <Reveal mode="fade">
                <Eyebrow>How it works</Eyebrow>
              </Reveal>
              <RevealLines
                lines={["One account,", "ninety seconds."]}
                className="u-display mt-6 text-display-l text-fg"
              />
            </div>
            <Reveal mode="up" delay={140}>
              <p className="max-w-[38ch] text-[0.95rem] leading-relaxed text-fg-muted">
                This is the whole loop. It runs continuously on every account in your CRM, not
                on a nightly batch.
              </p>
            </Reveal>
          </div>
        </Container>
      </div>

      {/* ---- Desktop: pinned horizontal passage --------------------------- */}
      <div
        ref={sectionRef}
        className="relative mt-14 hidden lg:block"
        style={{ height: reduced ? "auto" : "255vh" }}
      >
        <div
          className={cn("top-0 flex h-screen flex-col justify-center", !reduced && "sticky")}
        >
          <div ref={trackRef} className="overflow-hidden px-12">
            <motion.ol style={reduced ? undefined : { x }} className="flex w-max gap-6">
              {pipelineStages.map((stage, index) => (
                <li key={stage.step} className="w-[min(30rem,62vw)] shrink-0">
                  <StageCard stage={stage} index={index} active={index === active} />
                </li>
              ))}
            </motion.ol>
          </div>

          <Container className="mt-10">
            <ol className="flex items-center gap-6">
              {pipelineStages.map((stage, index) => (
                <li key={stage.step} className="flex flex-1 flex-col gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-[2px] w-full origin-left bg-sand transition-transform",
                      "duration-[var(--dur-slow)] ease-[var(--ease-out-depth)]",
                      index <= active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  <span
                    className={cn(
                      "u-label transition-colors duration-[var(--dur-base)]",
                      index <= active ? "text-fg" : "text-fg-faint",
                    )}
                  >
                    {stage.step}
                  </span>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </div>

      {/* ---- Touch: snap carousel ---------------------------------------- */}
      <div className="mt-10 lg:hidden">
        <ol
          className={cn(
            "flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
        >
          {pipelineStages.map((stage, index) => (
            <li key={stage.step} className="w-[min(22rem,84vw)] shrink-0 snap-start">
              <StageCard stage={stage} index={index} active />
            </li>
          ))}
        </ol>
        <Container>
          <p className="u-label text-fg-faint">Swipe to follow the account</p>
        </Container>
      </div>

      <div className="h-[clamp(3rem,5vw,5rem)]" />
    </Section>
  );
}

function StageCard({
  stage,
  index,
  active,
}: {
  stage: (typeof pipelineStages)[number];
  index: number;
  active: boolean;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[14px] border p-6 transition-[border-color,opacity]",
        "duration-[var(--dur-slow)] ease-[var(--ease-out-depth)] sm:p-7",
        active ? "border-sand/40 opacity-100" : "border-rule opacity-70",
      )}
      style={{ backgroundColor: "#0d3f58" }}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="u-label text-sand">{stage.step}</span>
        <span className="u-mono text-[0.65rem] text-fg-faint">
          {String(stage.fathom).padStart(2, "0")} FM
        </span>
      </div>

      <StagePlate index={index} active={active} className="mt-6" />

      <h3 className="u-display mt-7 text-[1.32rem] leading-tight text-fg">{stage.title}</h3>
      <p className="mt-3 text-[0.92rem] leading-relaxed text-fg-muted">{stage.body}</p>
      <p className="u-mono mt-6 border-t border-rule pt-4 text-[0.68rem] text-fg-faint">
        {stage.detail}
      </p>
    </article>
  );
}
