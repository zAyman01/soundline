import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { Reveal, RevealLines, Stagger } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { headlineMetrics } from "@/content/site-content";

/**
 * Surfacing. The ground turns to chart paper here and the numbers carry the
 * section on their own - one figure set very large, the rest ruled beneath it.
 */
export function Metrics() {
  const [lead, ...rest] = headlineMetrics;

  return (
    <Section ground="surface" railLabel="What changes" fathom={32}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <Reveal mode="fade">
              <Eyebrow>Measured across every customer</Eyebrow>
            </Reveal>
            <RevealLines
              lines={["The numbers", "hold up."]}
              className="u-display mt-6 text-display-l text-fg"
            />
            <Reveal mode="up" delay={180}>
              <p className="mt-10 max-w-[42ch] text-lede leading-[1.62] text-fg-muted">
                Every figure below is a median across live accounts, not a best case. We publish
                the cohort next to the number so you can tell what it actually describes.
              </p>
            </Reveal>

            {lead ? (
              <Reveal mode="up" delay={260}>
                <div className="mt-12 border-t border-rule-strong pt-8">
                  <p className="u-metric text-[clamp(4.5rem,11vw,8.5rem)] text-fg">
                    <CountUp
                      to={lead.value}
                      decimals={lead.decimals ?? 0}
                      prefix={lead.prefix ?? ""}
                      suffix={lead.suffix ?? ""}
                    />
                  </p>
                  <p className="mt-4 font-display text-[1.1rem] text-fg">{lead.label}</p>
                  <p className="mt-1.5 max-w-[34ch] text-[0.88rem] leading-snug text-fg-faint">
                    {lead.note}
                  </p>
                </div>
              </Reveal>
            ) : null}
          </div>

          <Stagger step={90} className="flex flex-col justify-end gap-8 lg:gap-10">
            {rest.map((metric, index) => (
              <Reveal key={metric.label} mode="up">
                <div
                  className="border-t border-rule pt-6"
                  style={{ marginLeft: `${index * 8}%` }}
                >
                  <p className="u-metric text-[clamp(2.75rem,6vw,4.25rem)] text-fg">
                    <CountUp
                      to={metric.value}
                      decimals={metric.decimals ?? 0}
                      prefix={metric.prefix ?? ""}
                      suffix={metric.suffix ?? ""}
                    />
                  </p>
                  <p className="mt-3 font-display text-[1rem] text-fg">{metric.label}</p>
                  <p className="mt-1.5 max-w-[36ch] text-[0.85rem] leading-snug text-fg-faint">
                    {metric.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
