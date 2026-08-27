import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines, Stagger } from "@/components/motion/reveal";
import { DemoForm } from "@/components/forms/demo-form";
import { CopyValue } from "@/components/ui/copy-value";
import { Monogram } from "@/components/ui/monogram";
import { demoExpectations, faqs, testimonials } from "@/content/site-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a demo",
  description:
    "Thirty minutes, no deck, and depth readings on a sample of your own accounts. A solutions engineer replies within one business day.",
  alternates: { canonical: "/demo" },
};

const shortQuote = testimonials[2]!;

export default function DemoPage() {
  return (
    <>
      <Section
        ground="deep"
        railLabel="Book a demo"
        fathom={0}
        bare
        className="overflow-hidden pt-[116px] pb-16 sm:pt-[136px] lg:pt-[160px] lg:pb-24"
      >
        <div aria-hidden="true" className="u-grid absolute inset-0 opacity-40" />

        <Container className="relative">
          <div className="max-w-[46ch]">
            <Reveal mode="fade">
              <Eyebrow>Book a demo</Eyebrow>
            </Reveal>
            <RevealLines
              as="h1"
              lines={["Bring us your", "own accounts."]}
              className="u-display mt-6 text-display-l text-fg"
            />
            <Reveal mode="up" delay={260}>
              <p className="mt-11 text-lede leading-[1.65] text-fg-muted">
                Thirty minutes with a solutions engineer, and you leave with depth readings on
                real accounts from your own funnel. Price comes up afterwards, if at all.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 xl:gap-24">
            {/* ---- The form ------------------------------------------------ */}
            <Reveal mode="up" delay={120}>
              <div className="rounded-[14px] border border-rule bg-panel p-6 sm:p-8 lg:p-9">
                <DemoForm />
              </div>
            </Reveal>

            {/* ---- Reassurance --------------------------------------------- */}
            <div className="lg:pt-2">
              <Reveal mode="up" delay={200}>
                <div>
                  <p className="u-label text-fg-faint">What to expect</p>
                  <dl className="mt-5">
                    {demoExpectations.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-baseline justify-between gap-6 border-b border-rule py-3.5"
                      >
                        <dt className="text-[0.9rem] text-fg-muted">{item.label}</dt>
                        <dd className="u-mono text-right text-[0.82rem] text-fg">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal mode="up" delay={280}>
                <figure className="mt-10 border-l-2 border-sand/45 pl-5">
                  <blockquote className="text-[0.98rem] leading-relaxed text-fg">
                    &ldquo;{shortQuote.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <Monogram
                      initials={shortQuote.initials}
                      className="text-fg-faint"
                      size={36}
                    />
                    <span className="u-mono text-[0.72rem] leading-snug text-fg-faint">
                      {shortQuote.name}
                      <br />
                      {shortQuote.role}, {shortQuote.company}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal mode="up" delay={340}>
                <div className="mt-10 border-t border-rule pt-6">
                  <p className="u-label text-fg-faint">Rather just email?</p>
                  <ul className="mt-4 space-y-3">
                    <li>
                      <CopyValue
                        value={site.email}
                        label={site.email}
                        className="u-mono text-[0.92rem] text-fg"
                      />
                    </li>
                    <li>
                      <a
                        href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                        className="u-mono text-[0.92rem] text-fg transition-colors duration-[var(--dur-fast)] hover:text-sand"
                      >
                        {site.phone}
                      </a>
                    </li>
                    <li className="u-mono pt-1 text-[0.82rem] leading-relaxed text-fg-faint">
                      {site.address.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- FAQ --------------------------------------------------------- */}
      <Section ground="surface" railLabel="Questions" fathom={30}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Reveal mode="fade">
                <Eyebrow>Before you ask</Eyebrow>
              </Reveal>
              <RevealLines
                lines={["The six questions", "we always get."]}
                className="u-display mt-6 text-display-l text-fg"
              />
              <Reveal mode="up" delay={180}>
                <p className="mt-8 max-w-[38ch] text-[0.95rem] leading-relaxed text-fg-muted">
                  If yours is not here, put it in the form and we will answer it in the reply
                  rather than saving it for the call.
                </p>
              </Reveal>
            </div>

            <Stagger step={70} className="lg:pt-2">
              {faqs.map((faq) => (
                <Reveal key={faq.question} mode="up">
                  <details className="faq group border-t border-rule last:border-b">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5">
                      <span className="font-display text-[1.05rem] leading-snug text-fg">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 grid h-4 w-4 shrink-0 place-items-center"
                      >
                        <span className="block h-px w-full bg-fg-faint" />
                        <span className="faq-tick -mt-px block h-px w-full origin-center rotate-90 bg-fg-faint transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-depth)]" />
                      </span>
                    </summary>
                    <p className="max-w-[54ch] pb-6 text-[0.94rem] leading-relaxed text-fg-muted">
                      {faq.answer}
                    </p>
                  </details>
                </Reveal>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>
    </>
  );
}
