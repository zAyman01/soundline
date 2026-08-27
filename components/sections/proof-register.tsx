import { Container, Section } from "@/components/ui/primitives";
import { Reveal, Stagger } from "@/components/motion/reveal";
import { clientLogos, LogoLockup } from "@/content/logos";

/**
 * The customer list, drawn as a survey register rather than a logo carousel:
 * who was sounded, in what market, and how deep their book of accounts runs.
 */

/** Fixed per-customer depth spread so the bars mean something. */
const SPREAD = [72, 58, 81, 46, 63, 77, 52, 69];

export function ProofRegister() {
  return (
    <Section ground="deep" railLabel="Register" fathom={3} className="py-14 sm:py-16">
      <Container>
        <Reveal mode="fade">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-4">
            <p className="u-label text-fg-faint">Sounding register &mdash; 68 revenue teams</p>
            <p className="u-mono text-[0.7rem] text-fg-faint">
              1,204,880 accounts scored this quarter
            </p>
          </div>
        </Reveal>

        <Stagger step={55} className="grid sm:grid-cols-2 sm:gap-x-10 lg:gap-x-16">
          {clientLogos.map((logo, index) => (
            <Reveal key={logo.name} mode="up">
              <div className="flex items-center gap-4 border-b border-rule py-3.5">
                <LogoLockup logo={logo} className="min-w-0 shrink text-fg-muted" />

                <span className="u-label ml-auto hidden shrink-0 text-[0.55rem] text-fg-faint lg:block">
                  {logo.industry}
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-3 w-14 shrink-0 items-end gap-px sm:w-16"
                >
                  {Array.from({ length: 8 }, (_, bar) => {
                    const active = bar < Math.round(((SPREAD[index] ?? 50) / 100) * 8);
                    return (
                      <span
                        key={bar}
                        className={active ? "flex-1 bg-sand/70" : "flex-1 bg-rule-strong"}
                        style={{ height: `${34 + bar * 9}%` }}
                      />
                    );
                  })}
                </span>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
