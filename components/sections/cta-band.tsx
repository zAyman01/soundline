import { Container, Section } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal, RevealLines } from "@/components/motion/reveal";

/** Quantized descent from chart paper back into deep water. */
const DESCENT = ["#dfe8e5", "#9fb8bd", "#5d8b9c", "#2c6382", "#134262", "#0a2740"];

export function CtaBand({
  lines,
  body,
  primary = { label: "Book a demo", href: "/demo" },
  secondary,
  /** Set when the section above already ends on chart paper. */
  descend = true,
  railLabel = "Book a demo",
  fathom = 46,
  footnotes,
}: {
  lines: string[];
  body: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  descend?: boolean;
  railLabel?: string;
  fathom?: number;
  /** Short reassurances printed under the buttons. */
  footnotes?: string[];
}) {
  return (
    <Section
      ground="deep"
      railLabel={railLabel}
      fathom={fathom}
      bare
      className="overflow-hidden"
    >
      {descend ? (
        <div aria-hidden="true" className="flex w-full flex-col">
          {DESCENT.map((color, index) => (
            <span
              key={color}
              className="block w-full"
              style={{ backgroundColor: color, height: `${6 + index * 3}px` }}
            />
          ))}
        </div>
      ) : null}

      <div className="relative py-[clamp(4.5rem,9vw,8.5rem)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span
            className="absolute top-0 bottom-0 w-[38%] bg-[linear-gradient(90deg,transparent,rgb(217_164_65_/_0.07),transparent)]"
            style={{ animation: "sweep-x 9s var(--ease-in-out-depth) infinite" }}
          />
        </span>

        <Container className="relative">
          <RevealLines
            as="h2"
            lines={lines}
            className="u-display max-w-[16ch] text-[clamp(2rem,4.8vw,3.9rem)] text-fg"
          />

          <Reveal mode="up" delay={240}>
            <p className="mt-10 max-w-[48ch] text-lede leading-[1.6] text-fg-muted">{body}</p>
          </Reveal>

          <Reveal mode="up" delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <ButtonLink href={primary.href} size="lg" withArrow>
                  {primary.label}
                </ButtonLink>
              </Magnetic>
              {secondary ? (
                <ButtonLink href={secondary.href} size="lg" variant="ghost">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          </Reveal>

          {footnotes ? (
            <Reveal mode="fade" delay={400}>
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-rule pt-6">
                {footnotes.map((item) => (
                  <li key={item} className="u-label flex items-center gap-2 text-fg-faint">
                    <span aria-hidden="true" className="block h-1 w-1 rotate-45 bg-sand" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </Container>
      </div>
    </Section>
  );
}
