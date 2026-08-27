import { Container, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/reveal";
import { Monogram } from "@/components/ui/monogram";
import { testimonials } from "@/content/site-content";

/**
 * One quote set as a pull-quote and given the room a pull-quote needs; the
 * other two ruled beneath it like footnotes. Three matching cards would say
 * all three carry the same weight, and they do not.
 */
export function Voices() {
  const [featured, ...others] = testimonials;

  return (
    <Section ground="surface" railLabel="In their words" fathom={39}>
      <Container>
        {featured ? (
          <figure className="grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-20">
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
                <blockquote className="u-display mt-4 max-w-[20ch] text-[clamp(1.85rem,4.2vw,3.1rem)] leading-[1.1] text-fg">
                  {featured.quote}
                </blockquote>
              </Reveal>
            </div>

            <Reveal mode="up" delay={180} className="lg:self-end">
              <figcaption className="border-t border-rule-strong pt-6">
                <span className="flex items-center gap-4">
                  <Monogram initials={featured.initials} className="text-fg-muted" size={54} />
                  <span>
                    <span className="block font-display text-[1rem] text-fg">
                      {featured.name}
                    </span>
                    <span className="u-mono mt-1 block text-[0.75rem] text-fg-faint">
                      {featured.role}
                    </span>
                    <span className="u-mono block text-[0.75rem] text-fg-faint">
                      {featured.company}
                    </span>
                  </span>
                </span>

                <span className="mt-7 flex items-baseline gap-3 border-t border-rule pt-5">
                  <span className="u-metric text-[2.1rem] text-fg">+47%</span>
                  <span className="max-w-[20ch] text-[0.82rem] leading-snug text-fg-faint">
                    qualified pipeline in the two quarters after rollout
                  </span>
                </span>
              </figcaption>
            </Reveal>
          </figure>
        ) : null}

        <div className="mt-16 grid gap-10 border-t border-rule-strong pt-10 sm:grid-cols-2 sm:gap-16">
          {others.map((item, index) => (
            <Reveal key={item.name} mode="up" delay={index * 110}>
              <figure>
                <blockquote className="text-[1.02rem] leading-relaxed text-fg-muted">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5">
                  <Monogram initials={item.initials} className="text-fg-faint" size={40} />
                  <span>
                    <span className="block text-[0.92rem] text-fg">{item.name}</span>
                    <span className="u-mono mt-0.5 block text-[0.72rem] text-fg-faint">
                      {item.role}, {item.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
