import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { ArrowLink } from "@/components/ui/button";
import { CopyValue } from "@/components/ui/copy-value";
import { LogoMark } from "./logo";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="ground-murk relative overflow-hidden bg-ground text-fg">
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <LogoMark className="h-7 text-sand" />
            <p className="mt-5 max-w-[30ch] text-[0.92rem] leading-relaxed text-fg-muted">
              Depth-of-intent scoring for B2B revenue teams. Built in San Francisco.
            </p>
            <div className="mt-6">
              <ArrowLink href="/demo">Book a demo</ArrowLink>
            </div>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="u-label mb-4 text-fg-faint">{group.title}</p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.92rem] text-fg-muted transition-colors duration-[var(--dur-fast)] hover:text-sand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="u-label mb-4 text-fg-faint">Contact</p>
            <ul className="space-y-2.5 text-[0.92rem] text-fg-muted">
              <li>
                <CopyValue
                  value={site.email}
                  label={site.email}
                  className="u-mono text-[0.85rem]"
                />
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  className="u-mono text-[0.85rem] transition-colors duration-[var(--dur-fast)] hover:text-sand"
                >
                  {site.phone}
                </a>
              </li>
              <li className="pt-1 leading-relaxed">
                {site.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </li>
            </ul>

            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {site.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    rel="noreferrer"
                    className="u-label text-fg-faint transition-colors duration-[var(--dur-fast)] hover:text-sand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="u-mono text-[0.7rem] text-fg-faint">
            &copy; {new Date().getFullYear()} Soundline, Inc. All rights reserved.
          </p>
          <p className="u-label text-[0.55rem] text-fg-faint">
            Fictional company · portfolio demonstration
          </p>
        </div>
      </Container>

      {/* Wordmark bleeding off the bottom edge - the sign-off, not decoration */}
      <div aria-hidden="true" className="relative px-5 pb-3 sm:px-8 lg:px-12">
        {/*
          Drawn as SVG text with an explicit textLength so the wordmark spans
          the footer exactly at every viewport. A font-size in vw would either
          clip at one width or float short at another.
        */}
        <svg
          viewBox="0 0 1200 176"
          className="h-auto w-full"
          preserveAspectRatio="xMidYMax meet"
        >
          <text
            x="600"
            y="176"
            textAnchor="middle"
            textLength="1200"
            lengthAdjust="spacing"
            fill="currentColor"
            fillOpacity="0.075"
            fontSize="200"
            fontFamily="var(--font-display), sans-serif"
            style={{ fontVariationSettings: "'wdth' 124, 'wght' 600" }}
          >
            SOUNDLINE
          </text>
        </svg>
      </div>
    </footer>
  );
}
