import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines, Stagger } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ArrowLink } from "@/components/ui/button";
import { solutions } from "@/content/solutions";
import { solutionPanels } from "@/components/product/panels";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Signal capture, depth scoring, routing and revenue reporting - the four capabilities behind a Soundline depth reading, explained in detail.",
  alternates: { canonical: "/solutions" },
};

/** Each solution alternates ground so the page steps down as it is read. */
const GROUNDS = ["deep", "murk", "mid", "murk"] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        railLabel="Solutions"
        eyebrow="The platform"
        lines={["Four capabilities.", "One number that", "means something."]}
        lede="Soundline is not a scoring widget bolted onto your CRM. It is the loop between the signals your buyers actually leave and the rep who should be calling them - end to end, running continuously."
        aside={
          <nav aria-label="On this page" className="border-t border-rule pt-6">
            <p className="u-label mb-4 text-fg-faint">On this page</p>
            <ol className="space-y-3">
              {solutions.map((solution, index) => (
                <li key={solution.id} className="flex items-baseline gap-4">
                  <span className="u-mono text-[0.68rem] text-sand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowLink href={`#${solution.id}`}>{solution.name}</ArrowLink>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      {solutions.map((solution, index) => {
        const Panel = solutionPanels[solution.id];
        const flipped = index % 2 === 1;

        return (
          <Section
            key={solution.id}
            id={solution.id}
            ground={GROUNDS[index] ?? "deep"}
            railLabel={solution.name}
            fathom={8 + index * 11}
            className="scroll-mt-24"
          >
            <Container>
              <div
                className={cn(
                  "grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20",
                  flipped && "lg:[&>*:first-child]:order-2",
                )}
              >
                <div>
                  <Reveal mode="fade">
                    <Eyebrow>{solution.name}</Eyebrow>
                  </Reveal>

                  <Reveal mode="up" delay={70}>
                    <h2 className="u-display mt-6 max-w-[18ch] text-display-l text-fg">
                      {solution.headline}
                    </h2>
                  </Reveal>

                  <Reveal mode="up" delay={140}>
                    <p className="mt-10 max-w-[50ch] text-lede leading-[1.62] text-fg-muted">
                      {solution.what}
                    </p>
                  </Reveal>

                  <Reveal mode="up" delay={200}>
                    <div className="mt-8 max-w-[50ch] border-l-2 border-beacon/45 pl-5">
                      <p className="u-label mb-2 text-[0.55rem] text-beacon">Why it matters</p>
                      <p className="text-[0.95rem] leading-relaxed text-fg-muted">
                        {solution.why}
                      </p>
                    </div>
                  </Reveal>

                  <Reveal mode="up" delay={260}>
                    <p className="mt-9 flex items-baseline gap-4 border-t border-rule pt-6">
                      <span className="u-metric text-[2.4rem] text-sand">
                        {solution.outcome}
                      </span>
                      <span className="max-w-[26ch] text-[0.88rem] leading-snug text-fg-faint">
                        {solution.outcomeLabel}
                      </span>
                    </p>
                  </Reveal>
                </div>

                {Panel ? (
                  <Reveal mode="scale" delay={160}>
                    <Panel />
                  </Reveal>
                ) : null}
              </div>

              <Stagger
                step={90}
                className="mt-14 grid gap-px border-t border-rule pt-10 sm:grid-cols-3 sm:gap-8"
              >
                {solution.capabilities.map((capability) => (
                  <Reveal key={capability.title} mode="up">
                    <div className="border-t border-rule pt-5 sm:border-t-0 sm:pt-0">
                      <h3 className="font-display text-[1.05rem] text-fg">
                        {capability.title}
                      </h3>
                      <p className="mt-3 text-[0.9rem] leading-relaxed text-fg-muted">
                        {capability.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </Stagger>
            </Container>
          </Section>
        );
      })}

      <Section ground="surface" railLabel="Getting started" fathom={42}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
            <div>
              <Reveal mode="fade">
                <Eyebrow>Getting started</Eyebrow>
              </Reveal>
              <RevealLines
                lines={["Nine days from", "kickoff to the first", "scored account."]}
                className="u-display mt-6 text-display-l text-fg"
              />
            </div>

            <Stagger step={90} className="space-y-8">
              {[
                {
                  day: "Day 1",
                  title: "Connectors authorised",
                  body: "Salesforce or HubSpot, your product analytics, your marketing tool. Read-only until you say otherwise.",
                },
                {
                  day: "Day 2",
                  title: "History backfilled",
                  body: "Eighteen months of events land overnight, and identity resolution collapses duplicates into real accounts.",
                },
                {
                  day: "Day 6",
                  title: "Model fitted to your outcomes",
                  body: "We train against your closed-won and closed-lost history and review the retained features with you.",
                },
                {
                  day: "Day 9",
                  title: "First scored account",
                  body: "Readings appear in your CRM alongside their reasons. Routing goes live once you are happy with the threshold.",
                },
              ].map((step) => (
                <Reveal key={step.day} mode="up">
                  <div className="flex gap-6 border-t border-rule pt-5">
                    <span className="u-mono w-14 shrink-0 text-[0.72rem] text-sand">
                      {step.day}
                    </span>
                    <span>
                      <span className="block font-display text-[1.05rem] text-fg">
                        {step.title}
                      </span>
                      <span className="mt-2 block max-w-[48ch] text-[0.9rem] leading-relaxed text-fg-muted">
                        {step.body}
                      </span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      <CtaBand
        lines={["See it run on", "your own accounts."]}
        body="We will connect a read-only sample of your CRM and return depth readings on real accounts before you commit to anything."
        secondary={{ label: "Read the Northmark story", href: "/work/northmark-logistics" }}
        footnotes={["Read-only access", "No implementation fee", "Nine-day median rollout"]}
      />
    </>
  );
}
