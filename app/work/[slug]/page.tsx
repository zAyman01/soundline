import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines, Stagger } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { CountUp } from "@/components/motion/count-up";
import { Monogram } from "@/components/ui/monogram";
import { ArrowLink } from "@/components/ui/button";
import { caseStudies, caseStudyBySlug } from "@/content/case-studies";
import { clientLogos, LogoLockup } from "@/content/logos";
import { cn } from "@/lib/cn";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudies.filter((study) => study.published).map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) return {};

  return {
    title: `${study.client} case study`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: `${study.client} - Soundline case study`, description: study.summary },
  };
}

/** Splits "+47%" into a countable number and the characters around it. */
function parseResult(value: string) {
  const match = /^([^\d-]*)(-?[\d.]+)(.*)$/.exec(value);
  if (!match) return null;
  const [, prefix = "", digits = "0", suffix = ""] = match;
  return {
    prefix,
    suffix,
    to: Number(digits),
    decimals: digits.includes(".") ? 1 : 0,
  };
}

const CHAPTER_GROUNDS = ["murk", "mid", "murk", "surface"] as const;

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);

  if (!study || !study.published) notFound();

  const logo = clientLogos.find((item) => item.name === study.client);

  return (
    <>
      {/* ---- Opening ---------------------------------------------------- */}
      <Section
        ground="deep"
        railLabel={study.client}
        fathom={0}
        bare
        className="overflow-hidden pt-[120px] pb-16 sm:pt-[140px] lg:pt-[170px] lg:pb-20"
      >
        <div aria-hidden="true" className="u-grid absolute inset-0 opacity-40" />

        <Container className="relative">
          <Reveal mode="fade">
            <ArrowLink href="/work">All customer work</ArrowLink>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
            <div>
              {logo ? (
                <Reveal mode="up">
                  <LogoLockup logo={logo} className="text-fg" />
                </Reveal>
              ) : null}

              <RevealLines
                as="h1"
                lines={study.headlineLines}
                className="u-display mt-7 text-display-l text-fg"
              />

              <Reveal mode="up" delay={260}>
                <p className="mt-11 max-w-[54ch] text-lede leading-[1.65] text-fg-muted">
                  {study.summary}
                </p>
              </Reveal>
            </div>

            <Reveal mode="up" delay={200} className="lg:self-end">
              <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-rule pt-6">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="u-label text-[0.55rem] text-fg-faint">{fact.label}</dt>
                    <dd className="u-mono mt-2 text-[0.95rem] text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---- Results, stated up front ------------------------------------ */}
      <Section ground="shallow" railLabel="Results" fathom={6} className="py-14 sm:py-16">
        <Container>
          <Stagger step={100} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {study.results.map((result) => {
              const parsed = parseResult(result.value);
              return (
                <Reveal key={result.label} mode="up">
                  <div className="border-t border-rule-strong pt-5">
                    <p className="u-metric text-[clamp(2.1rem,4vw,2.9rem)] text-fg">
                      {parsed ? (
                        <CountUp
                          to={parsed.to}
                          decimals={parsed.decimals}
                          prefix={parsed.prefix}
                          suffix={parsed.suffix}
                        />
                      ) : (
                        result.value
                      )}
                    </p>
                    <p className="mt-3 font-display text-[0.98rem] text-fg">{result.label}</p>
                    <p className="mt-1.5 text-[0.82rem] leading-snug text-fg-muted">
                      {result.note}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      {/* ---- Chapters ----------------------------------------------------- */}
      {study.chapters.map((chapter, index) => (
        <Section
          key={chapter.title}
          ground={CHAPTER_GROUNDS[index] ?? "murk"}
          railLabel={chapter.eyebrow}
          fathom={chapter.fathom}
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
              <div>
                <Reveal mode="fade">
                  <Eyebrow>{chapter.eyebrow}</Eyebrow>
                </Reveal>

                <Reveal mode="up" delay={70}>
                  <h2 className="u-display mt-6 max-w-[20ch] text-display-l text-fg">
                    {chapter.title}
                  </h2>
                </Reveal>

                <div className="mt-9 max-w-[62ch] space-y-6">
                  {chapter.body.map((paragraph, paragraphIndex) => (
                    <Reveal
                      key={paragraph.slice(0, 24)}
                      mode="up"
                      delay={120 + paragraphIndex * 70}
                    >
                      <p
                        className={cn(
                          "leading-[1.72] text-fg-muted",
                          paragraphIndex === 0 ? "text-lede text-fg" : "text-[0.98rem]",
                        )}
                      >
                        {paragraph}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>

              {chapter.aside ? (
                <Reveal mode="up" delay={200} className="lg:pt-16">
                  <dl className="border-t border-rule-strong pt-6">
                    {chapter.aside.map((item) => (
                      <div key={item.label} className="border-b border-rule py-4">
                        <dt className="u-label text-[0.55rem] text-fg-faint">{item.label}</dt>
                        <dd className="u-mono mt-2 text-[0.88rem] text-fg">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              ) : null}
            </div>
          </Container>
        </Section>
      ))}

      {/* ---- Quote --------------------------------------------------------- */}
      {study.quote ? (
        <Section ground="shoal" railLabel="In their words" fathom={40}>
          <Container>
            <figure className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
              <div>
                <Reveal mode="fade">
                  <span
                    aria-hidden="true"
                    className="u-display block text-[3.5rem] leading-[0.55] text-sand"
                  >
                    &ldquo;
                  </span>
                </Reveal>
                <Reveal mode="up" delay={80}>
                  <blockquote className="u-display mt-4 max-w-[22ch] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.12] text-fg">
                    {study.quote.text}
                  </blockquote>
                </Reveal>
              </div>

              <Reveal mode="up" delay={180} className="lg:self-end">
                <figcaption className="flex items-center gap-4 border-t border-rule-strong pt-6">
                  <Monogram
                    initials={study.quote.initials}
                    className="text-fg-muted"
                    size={54}
                  />
                  <span>
                    <span className="block font-display text-[1rem] text-fg">
                      {study.quote.name}
                    </span>
                    <span className="u-mono mt-1 block text-[0.75rem] text-fg-faint">
                      {study.quote.role}
                    </span>
                  </span>
                </figcaption>
              </Reveal>
            </figure>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        lines={["Find the forty", "that are real."]}
        body="Northmark started with a read-only connection and one question about their own data. Thirty minutes will tell you whether the same answer is waiting in yours."
        secondary={{ label: "See the platform", href: "/solutions" }}
        railLabel="Book a demo"
        fathom={48}
      />
    </>
  );
}
