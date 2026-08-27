"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { solutions } from "@/content/solutions";
import { solutionPanels } from "@/components/product/panels";

/**
 * The product, read one capability at a time. On desktop the console pins and
 * swaps as the reader moves down the list; on mobile each capability carries
 * its own panel, because a sticky column on a phone is just a stuck column.
 */
export function Showcase() {
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const nodes = blocks.current.filter((node): node is HTMLDivElement => node !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.getAttribute("data-index"));
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <Section ground="mid" railLabel="The platform" fathom={18} id="platform">
      <Container>
        <div className="max-w-[64ch]">
          <Reveal mode="fade">
            <Eyebrow>What Soundline does</Eyebrow>
          </Reveal>
          <RevealLines
            lines={["Four capabilities,", "one reading."]}
            className="u-display mt-6 text-display-l text-fg"
          />
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* ---- Capability list ------------------------------------------ */}
          <div>
            {solutions.map((solution, index) => {
              const isActive = index === active;
              const Panel = solutionPanels[solution.id];

              return (
                <div
                  key={solution.id}
                  data-index={index}
                  ref={(node) => {
                    blocks.current[index] = node;
                  }}
                  className={cn(
                    "border-t border-rule py-9 first:border-t-0 first:pt-0",
                    "lg:min-h-[54vh] lg:py-14 lg:first:pt-0",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "h-5 w-5 shrink-0 transition-colors duration-[var(--dur-base)]",
                        isActive ? "text-sand" : "text-fg-faint",
                      )}
                    >
                      {solution.icon}
                    </span>
                    <span
                      className={cn(
                        "u-label transition-colors duration-[var(--dur-base)]",
                        isActive ? "text-sand" : "text-fg-faint",
                      )}
                    >
                      {solution.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-2 h-px flex-1 origin-left bg-sand transition-transform",
                        "duration-[var(--dur-slow)] ease-[var(--ease-out-depth)]",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </div>

                  <Reveal mode="up" className="mt-5">
                    <h3 className="u-display text-display-m text-fg">{solution.headline}</h3>
                  </Reveal>

                  <Reveal mode="up" delay={90} className="mt-5">
                    <p className="max-w-[50ch] text-[0.98rem] leading-relaxed text-fg-muted">
                      {solution.what}
                    </p>
                  </Reveal>

                  <Reveal mode="up" delay={150} className="mt-6">
                    <div className="max-w-[50ch] border-l-2 border-beacon/45 pl-4">
                      <p className="u-label mb-1.5 text-[0.55rem] text-beacon">
                        Why it matters
                      </p>
                      <p className="text-[0.92rem] leading-relaxed text-fg-faint">
                        {solution.why}
                      </p>
                    </div>
                  </Reveal>

                  <Reveal mode="up" delay={210} className="mt-6">
                    <p className="flex items-baseline gap-3">
                      <span className="u-metric text-[1.9rem] text-sand">
                        {solution.outcome}
                      </span>
                      <span className="max-w-[24ch] text-[0.82rem] leading-snug text-fg-faint">
                        {solution.outcomeLabel}
                      </span>
                    </p>
                  </Reveal>

                  {/* Phone and tablet get the panel inline */}
                  {Panel ? <Panel className="mt-8 lg:hidden" /> : null}
                </div>
              );
            })}
          </div>

          {/* ---- Pinned console ------------------------------------------- */}
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-11rem)]">
              <div className="grid">
                {solutions.map((solution, index) => {
                  const Panel = solutionPanels[solution.id];
                  if (!Panel) return null;
                  const isActive = index === active;

                  return (
                    <div
                      key={solution.id}
                      aria-hidden={!isActive}
                      className={cn(
                        "col-start-1 row-start-1 transition-[opacity,transform]",
                        "duration-[var(--dur-slow)] ease-[var(--ease-out-depth)]",
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-3 opacity-0",
                      )}
                    >
                      <Panel />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
