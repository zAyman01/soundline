import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { featuredCaseStudy } from "@/content/case-studies";
import { clientLogos, LogoLockup } from "@/content/logos";

const northmark = clientLogos[0]!;

export function CaseTeaser() {
  return (
    <Section ground="shoal" railLabel="Customer story" fathom={36}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <Reveal mode="fade">
              <Eyebrow>Customer story</Eyebrow>
            </Reveal>

            <Reveal mode="up" delay={80}>
              <LogoLockup logo={northmark} className="mt-7 text-fg" />
            </Reveal>

            <Reveal mode="up" delay={140}>
              <h2 className="u-display mt-6 max-w-[21ch] text-display-m text-fg">
                {featuredCaseStudy.headline}
              </h2>
            </Reveal>

            <Reveal mode="up" delay={200}>
              <p className="mt-8 max-w-[50ch] text-[0.98rem] leading-relaxed text-fg-muted">
                {featuredCaseStudy.summary}
              </p>
            </Reveal>

            <Reveal mode="up" delay={260}>
              <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-rule pt-6">
                {featuredCaseStudy.facts.slice(0, 3).map((fact) => (
                  <div key={fact.label}>
                    <dt className="u-label text-[0.55rem] text-fg-faint">{fact.label}</dt>
                    <dd className="u-mono mt-1.5 text-[0.92rem] text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal mode="up" delay={320}>
              <div className="mt-9">
                <ButtonLink href={`/work/${featuredCaseStudy.slug}`} withArrow size="lg">
                  Read the full case study
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* Results, drawn as a ruled results plate rather than four cards */}
          <Reveal mode="scale" delay={160}>
            <Link
              href={`/work/${featuredCaseStudy.slug}`}
              className="group block rounded-[14px] border border-rule-strong bg-panel p-6 transition-colors duration-[var(--dur-base)] hover:border-sand/50 sm:p-8"
            >
              <p className="u-label text-fg-faint">Results after two quarters</p>

              <Stagger step={90} className="mt-6 grid grid-cols-2 gap-x-8 gap-y-8">
                {featuredCaseStudy.results.map((result) => (
                  <Reveal key={result.label} mode="up">
                    <div className="border-t border-rule pt-4">
                      <p className="u-metric text-[clamp(2rem,4.4vw,3rem)] text-fg transition-colors duration-[var(--dur-base)] group-hover:text-sand-deep">
                        {result.value}
                      </p>
                      <p className="mt-2.5 font-display text-[0.95rem] text-fg">
                        {result.label}
                      </p>
                      <p className="mt-1.5 text-[0.8rem] leading-snug text-fg-faint">
                        {result.note}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </Stagger>
            </Link>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
