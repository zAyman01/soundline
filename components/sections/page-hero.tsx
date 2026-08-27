import type { ReactNode } from "react";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines } from "@/components/motion/reveal";

/**
 * Opening block for the inner pages. Same measure and rhythm every time, so the
 * secondary pages read as part of the same publication rather than as offcuts.
 */
export function PageHero({
  eyebrow,
  lines,
  lede,
  aside,
  railLabel,
  children,
}: {
  eyebrow: string;
  lines: string[];
  lede: string;
  /** Optional right-hand column: facts, a stat, a panel. */
  aside?: ReactNode;
  railLabel: string;
  children?: ReactNode;
}) {
  return (
    <Section
      ground="deep"
      railLabel={railLabel}
      fathom={0}
      bare
      className="overflow-hidden pt-[120px] pb-16 sm:pt-[140px] lg:pt-[170px] lg:pb-24"
    >
      <div aria-hidden="true" className="u-grid absolute inset-0 opacity-40" />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div>
            <Reveal mode="fade">
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>

            <RevealLines
              as="h1"
              lines={lines}
              className="u-display mt-6 text-display-l text-fg"
            />

            <Reveal mode="up" delay={260}>
              <p className="mt-11 max-w-[52ch] text-lede leading-[1.65] text-fg-muted">
                {lede}
              </p>
            </Reveal>

            {children ? (
              <Reveal mode="up" delay={340}>
                <div className="mt-10">{children}</div>
              </Reveal>
            ) : null}
          </div>

          {aside ? (
            <Reveal mode="up" delay={200} className="lg:self-end">
              {aside}
            </Reveal>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
