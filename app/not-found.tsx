import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section
      ground="deep"
      bare
      className="flex min-h-[78vh] items-center overflow-hidden pt-[140px] pb-24"
    >
      <div aria-hidden="true" className="u-grid absolute inset-0 opacity-40" />

      <Container className="relative">
        <Eyebrow>No reading</Eyebrow>
        <h1 className="u-display mt-6 max-w-[14ch] text-display-l text-fg">
          Nothing at this depth.
        </h1>
        <p className="mt-10 max-w-[46ch] text-lede leading-[1.65] text-fg-muted">
          The page you asked for is not here. The sounding line came back empty, which at least
          means we measured.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg" withArrow>
            Back to the surface
          </ButtonLink>
          <ButtonLink href="/solutions" size="lg" variant="ghost">
            See the platform
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
