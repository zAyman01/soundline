import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { caseStudies, featuredCaseStudy } from "@/content/case-studies";
import { clientLogos, LogoLockup } from "@/content/logos";

export const metadata: Metadata = {
  title: "Customer work",
  description:
    "How revenue teams at Northmark Logistics, Verity Health and Cadence Robotics changed what their pipeline was worth.",
  alternates: { canonical: "/work" },
};

const logoFor = (client: string) => clientLogos.find((logo) => logo.name === client);

export default function WorkPage() {
  const others = caseStudies.filter((study) => study.slug !== featuredCaseStudy.slug);

  return (
    <>
      <PageHero
        railLabel="Customer work"
        eyebrow="Customer work"
        lines={["What changed,", "and by how much."]}
        lede="Three teams, three different problems, one measurement. Every number below came out of the customer's own reporting, and every one of them is happy to say so on a call."
        aside={
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-rule pt-6">
            {[
              { label: "Median rollout", value: "9 days" },
              { label: "Median pipeline lift", value: "+47%" },
              { label: "Customers", value: "68" },
              { label: "Reference calls", value: "Always available" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="u-label text-[0.55rem] text-fg-faint">{item.label}</dt>
                <dd className="u-mono mt-2 text-[0.95rem] text-fg">{item.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Featured study */}
      <Section ground="murk" railLabel={featuredCaseStudy.client} fathom={12}>
        <Container>
          <Reveal mode="fade">
            <Eyebrow>Featured</Eyebrow>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              {logoFor(featuredCaseStudy.client) ? (
                <Reveal mode="up">
                  <LogoLockup logo={logoFor(featuredCaseStudy.client)!} className="text-fg" />
                </Reveal>
              ) : null}

              <Reveal mode="up" delay={80}>
                <h2 className="u-display mt-6 max-w-[22ch] text-display-m text-fg">
                  {featuredCaseStudy.headline}
                </h2>
              </Reveal>

              <Reveal mode="up" delay={150}>
                <p className="mt-10 max-w-[52ch] text-lede leading-[1.62] text-fg-muted">
                  {featuredCaseStudy.summary}
                </p>
              </Reveal>

              <Reveal mode="up" delay={220}>
                <div className="mt-10">
                  <ButtonLink href={`/work/${featuredCaseStudy.slug}`} size="lg" withArrow>
                    Read the full case study
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <Stagger step={90} className="grid grid-cols-2 gap-x-8 gap-y-9 self-center">
              {featuredCaseStudy.results.map((result) => (
                <Reveal key={result.label} mode="up">
                  <div className="border-t border-rule-strong pt-5">
                    <p className="u-metric text-[clamp(2.1rem,4.4vw,3.1rem)] text-sand">
                      {result.value}
                    </p>
                    <p className="mt-3 font-display text-[0.98rem] text-fg">{result.label}</p>
                    <p className="mt-1.5 text-[0.82rem] leading-snug text-fg-faint">
                      {result.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      {/* Other studies */}
      <Section ground="surface" railLabel="More work" fathom={30}>
        <Container>
          <Reveal mode="fade">
            <Eyebrow>More work</Eyebrow>
          </Reveal>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8 lg:gap-14">
            {others.map((study, index) => {
              const logo = logoFor(study.client);
              return (
                <Reveal key={study.slug} mode="up" delay={index * 110}>
                  <article className="group flex h-full flex-col border-t border-rule-strong pt-6">
                    <div className="flex items-center justify-between gap-4">
                      {logo ? <LogoLockup logo={logo} className="text-fg" /> : null}
                      <span className="u-label text-[0.55rem] text-fg-faint">
                        {study.sector}
                      </span>
                    </div>

                    <h3 className="u-display mt-6 max-w-[22ch] text-display-m text-fg">
                      {study.headline}
                    </h3>

                    <p className="mt-5 max-w-[46ch] text-[0.95rem] leading-relaxed text-fg-muted">
                      {study.summary}
                    </p>

                    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                      {study.results.map((result) => (
                        <div key={result.label}>
                          <dt className="sr-only">{result.label}</dt>
                          <dd>
                            <span className="u-metric block text-[1.8rem] text-fg">
                              {result.value}
                            </span>
                            <span className="mt-1.5 block max-w-[18ch] text-[0.8rem] leading-snug text-fg-faint">
                              {result.label}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <p className="u-label mt-auto pt-8 text-fg-faint">
                      Full write-up in progress &mdash;{" "}
                      <Link
                        href="/demo"
                        className="text-fg underline decoration-rule-strong underline-offset-4 transition-colors hover:text-sand hover:decoration-sand"
                      >
                        ask for a reference call
                      </Link>
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand
        lines={["Your numbers,", "measured the", "same way."]}
        body="Every study here started with a read-only connection and a sample of real accounts. Yours can start the same way this week."
        secondary={{ label: "See the platform", href: "/solutions" }}
      />
    </>
  );
}
