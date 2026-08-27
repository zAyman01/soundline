import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines, Stagger } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Monogram } from "@/components/ui/monogram";
import {
  companyMilestones,
  headlineMetrics,
  principles,
  teamMembers,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Soundline was founded by revenue operators who had rebuilt the same broken lead model four times. This is what we believe about measuring intent, and who is building it.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        railLabel="About"
        eyebrow="Why we built this"
        lines={["We rebuilt the same", "broken lead model", "four times."]}
        lede="Then we stopped patching it. Soundline exists because scoring a buyer on points assigned in a workshop is not measurement - it is a guess with a number printed on it, and everyone on the sales floor knows."
        aside={
          <div className="border-t border-rule pt-6">
            <p className="u-label mb-5 text-fg-faint">Company</p>
            <dl className="space-y-3.5">
              {companyMilestones.map((milestone) => (
                <div key={milestone.year} className="flex gap-5 border-b border-rule pb-3.5">
                  <dt className="u-mono w-11 shrink-0 text-[0.72rem] text-sand">
                    {milestone.year}
                  </dt>
                  <dd className="text-[0.88rem] leading-snug text-fg-muted">
                    {milestone.event}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      {/* ---- The story ---------------------------------------------------- */}
      <Section ground="murk" railLabel="The story" fathom={10}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <div>
              <Reveal mode="fade">
                <Eyebrow>The story</Eyebrow>
              </Reveal>
              <RevealLines
                lines={["Measurement,", "not persuasion."]}
                className="u-display mt-6 text-display-l text-fg"
              />
            </div>

            <div className="max-w-[60ch] space-y-6">
              {[
                "Dana and Tomas met running revenue operations at competing logistics platforms. Both had inherited a lead model built in a workshop, both had watched their sales floors quietly stop trusting it, and both had rebuilt it from scratch more than once - each time using the same borrowed template that had failed the last team.",
                "The pattern was always identical. Marketing was measured on volume, sales was measured on outcomes, and the number that was supposed to connect them had never been fitted to a single closed deal. Nobody was lying. Nobody had measured anything either.",
                "So we built the instrument first. Soundline reads the signals your buyers actually leave, weighs them against deals your company has actually won, and returns one number with its reasons attached. If a rep disagrees with a reading, they can see exactly what produced it - and if they are right, that argument makes the next model better.",
                "That is the whole company. We are not trying to generate more leads. We are trying to make the measurement honest enough that a sales team will act on it.",
              ].map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} mode="up" delay={index * 80}>
                  <p
                    className={
                      index === 0
                        ? "text-lede leading-[1.7] text-fg"
                        : "text-[0.98rem] leading-[1.72] text-fg-muted"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ---- Principles ---------------------------------------------------- */}
      <Section ground="mid" railLabel="Principles" fathom={20}>
        <Container>
          <Reveal mode="fade">
            <Eyebrow>What we hold to</Eyebrow>
          </Reveal>

          <Stagger step={100} className="mt-10 grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {principles.map((principle) => (
              <Reveal key={principle.title} mode="up">
                <div className="border-t border-rule-strong pt-6">
                  <h2 className="u-display text-display-m text-fg">{principle.title}</h2>
                  <p className="mt-4 max-w-[46ch] text-[0.95rem] leading-relaxed text-fg-muted">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ---- Metrics ------------------------------------------------------- */}
      <Section ground="shallow" railLabel="Where we are" fathom={30} className="py-14 sm:py-16">
        <Container>
          <Stagger step={90} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {headlineMetrics.map((metric) => (
              <Reveal key={metric.label} mode="up">
                <div className="border-t border-rule-strong pt-5">
                  <p className="u-metric text-[clamp(2rem,3.6vw,2.7rem)] text-fg">
                    <CountUp
                      to={metric.value}
                      decimals={metric.decimals ?? 0}
                      prefix={metric.prefix ?? ""}
                      suffix={metric.suffix ?? ""}
                    />
                  </p>
                  <p className="mt-3 font-display text-[0.95rem] text-fg">{metric.label}</p>
                  <p className="mt-1.5 text-[0.8rem] leading-snug text-fg-muted">
                    {metric.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ---- Team ---------------------------------------------------------- */}
      <Section ground="surface" railLabel="The team" fathom={38}>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal mode="fade">
                <Eyebrow>The team</Eyebrow>
              </Reveal>
              <RevealLines
                lines={["Eighteen people.", "Six of them here."]}
                className="u-display mt-6 text-display-l text-fg"
              />
            </div>
            <Reveal mode="up" delay={140}>
              <p className="max-w-[34ch] text-[0.92rem] leading-relaxed text-fg-muted">
                Operators first. Between them they have run revenue for eleven companies and
                connected a few hundred CRMs that did not want to be connected.
              </p>
            </Reveal>
          </div>

          <Stagger
            step={80}
            className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {teamMembers.map((member) => (
              <Reveal key={member.name} mode="up">
                <article className="flex gap-4 border-t border-rule pt-5">
                  <Monogram initials={member.initials} className="text-fg-faint" size={48} />
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] text-fg">{member.name}</h3>
                    <p className="u-mono mt-1 text-[0.7rem] text-sand-deep">{member.role}</p>
                    <p className="mt-3 text-[0.86rem] leading-relaxed text-fg-muted">
                      {member.note}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CtaBand
        lines={["Bring us a", "measurement problem."]}
        body="If your lead score has stopped being argued about because everyone gave up on it, that is the conversation we like having. Thirty minutes, no deck."
        secondary={{ label: "Read the Northmark story", href: "/work/northmark-logistics" }}
        railLabel="Book a demo"
        fathom={46}
      />
    </>
  );
}
