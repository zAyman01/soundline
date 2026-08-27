"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/cn";
import { primaryNav, site } from "@/lib/site";
import { solutions } from "@/content/solutions";
import { featuredCaseStudy } from "@/content/case-studies";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const [condensed, setCondensed] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const megaId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, "change", (value) => {
    setCondensed(value > 28);
  });

  // Route change closes everything.
  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMegaOpen(false);
      setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);

  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-100 lg:left-[var(--rail-w)]",
          "transition-[background-color,border-color,backdrop-filter] duration-[var(--dur-base)]",
          "ease-[var(--ease-out-depth)]",
          condensed || megaOpen
            ? "border-b border-[rgb(201_221_221_/_0.12)] bg-[rgb(4_18_30_/_0.82)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1280px] items-center gap-6 px-5 sm:px-8 lg:px-12",
            "transition-[height] duration-[var(--dur-base)] ease-[var(--ease-out-depth)]",
            condensed ? "h-[62px]" : "h-[84px]",
          )}
        >
          <Logo className="text-shoal-100" />

          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            <div className="relative" onPointerEnter={openMega} onPointerLeave={scheduleClose}>
              <Link
                href="/solutions"
                aria-expanded={megaOpen}
                aria-controls={megaId}
                onFocus={openMega}
                className={cn(
                  "u-label flex items-center gap-1.5 px-3 py-2 text-[0.66rem]",
                  "transition-colors duration-[var(--dur-fast)]",
                  isActive("/solutions")
                    ? "text-sand"
                    : "text-shoal-200/70 hover:text-shoal-100",
                )}
              >
                Solutions
                <svg
                  viewBox="0 0 10 6"
                  aria-hidden="true"
                  className={cn(
                    "h-[5px] w-[9px] transition-transform duration-[var(--dur-fast)]",
                    megaOpen && "rotate-180",
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="m1 1 4 4 4-4" />
                </svg>
              </Link>
            </div>

            {primaryNav
              .filter((link) => link.href !== "/solutions")
              .map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "u-label px-3 py-2 text-[0.66rem] transition-colors duration-[var(--dur-fast)]",
                    isActive(link.href)
                      ? "text-sand"
                      : "text-shoal-200/70 hover:text-shoal-100",
                  )}
                >
                  {link.label}
                </Link>
              ))}

            <ButtonLink href="/demo" size="sm" className="ml-3">
              Book a demo
            </ButtonLink>
          </nav>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-label="Open menu"
            className={cn(
              "ml-auto flex h-10 w-10 items-center justify-center rounded-[6px] lg:hidden",
              "border border-[rgb(201_221_221_/_0.18)] text-shoal-100",
              "transition-colors duration-[var(--dur-fast)] hover:border-sand hover:text-sand",
            )}
          >
            <svg
              viewBox="0 0 20 14"
              aria-hidden="true"
              className="h-3.5 w-5"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M0 1h20M0 7h14M0 13h20" />
            </svg>
          </button>
        </div>

        <MegaMenu
          id={megaId}
          open={megaOpen}
          onPointerEnter={openMega}
          onPointerLeave={scheduleClose}
        />
      </header>

      {/*
        The drawer lives outside <header> on purpose: the header's backdrop
        filter would otherwise become the containing block for its fixed
        positioning and squash the drawer into the header's own 62px box.
      */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        pathname={pathname}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Mega menu                                                                    */
/* -------------------------------------------------------------------------- */

function MegaMenu({
  id,
  open,
  onPointerEnter,
  onPointerLeave,
}: {
  id: string;
  open: boolean;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}) {
  return (
    <div
      id={id}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={cn(
        "absolute top-full right-0 left-0 hidden origin-top border-b border-[rgb(201_221_221_/_0.12)] lg:block",
        "bg-[rgb(4_18_30_/_0.96)] backdrop-blur-xl",
        "transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out-depth)]",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
      aria-hidden={!open}
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-12 py-9 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="u-label mb-5 text-[0.6rem] text-shoal-200/40">The platform</p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {solutions.map((solution) => (
              <li key={solution.id}>
                <Link
                  href={`/solutions#${solution.id}`}
                  tabIndex={open ? undefined : -1}
                  className={cn(
                    "group flex gap-3.5 rounded-[6px] p-3 transition-colors duration-[var(--dur-fast)]",
                    "hover:bg-[rgb(201_221_221_/_0.05)]",
                  )}
                >
                  <span className="mt-0.5 h-5 w-5 shrink-0 text-sand">{solution.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[0.9rem] text-shoal-100 transition-colors group-hover:text-sand">
                      {solution.name}
                    </span>
                    <span className="mt-1 block text-[0.78rem] leading-snug text-shoal-200/45">
                      {solution.summary}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href={`/work/${featuredCaseStudy.slug}`}
          tabIndex={open ? undefined : -1}
          className={cn(
            "group relative flex flex-col justify-between overflow-hidden rounded-[10px]",
            "border border-[rgb(201_221_221_/_0.14)] bg-[#071b2c] p-6",
            "transition-colors duration-[var(--dur-fast)] hover:border-sand/40",
          )}
        >
          <span className="u-contour absolute inset-0" aria-hidden="true" />
          <span className="relative">
            <span className="u-label text-[0.6rem] text-sand">Customer story</span>
            <span className="mt-3 block font-display text-[1.15rem] leading-tight text-shoal-100">
              {featuredCaseStudy.client}
            </span>
            <span className="mt-2 block text-[0.82rem] leading-snug text-shoal-200/50">
              {featuredCaseStudy.headline}
            </span>
          </span>
          <span className="relative mt-6 flex gap-6">
            {featuredCaseStudy.results.slice(0, 2).map((result) => (
              <span key={result.label}>
                <span className="u-metric block text-[1.5rem] text-sand">{result.value}</span>
                <span className="u-label mt-1 block text-[0.55rem] text-shoal-200/40">
                  {result.label}
                </span>
              </span>
            ))}
          </span>
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile drawer                                                                */
/* -------------------------------------------------------------------------- */

function MobileDrawer({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  // "Book a demo" is deliberately absent: it is the pinned action at the foot
  // of the drawer, and listing it twice would make the list read as five equal
  // choices rather than four pages and one thing to do.
  const links = [{ label: "Home", href: "/" }, ...primaryNav];

  return (
    <div
      className={cn(
        "fixed inset-0 z-100 lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-[rgb(4_18_30_/_0.6)] backdrop-blur-sm",
          "transition-opacity duration-[var(--dur-base)]",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        className={cn(
          "ground-murk absolute inset-y-0 right-0 flex w-[min(88vw,26rem)] flex-col",
          "border-l border-rule bg-ground",
          "transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out-depth)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-[84px] shrink-0 items-center justify-between px-6">
          <span className="u-label text-fg-faint">Menu</span>
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? undefined : -1}
            aria-label="Close menu"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-[6px] border border-rule-strong",
              "text-fg transition-colors duration-[var(--dur-fast)] hover:border-sand hover:text-sand",
            )}
          >
            <svg
              viewBox="0 0 14 14"
              aria-hidden="true"
              className="h-3.5 w-3.5"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="m1 1 12 12M13 1 1 13" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-4">
          <ul>
            {links.map((link, index) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href} className="border-b border-rule">
                  <Link
                    href={link.href}
                    tabIndex={open ? undefined : -1}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center gap-4 py-5 font-display text-[1.6rem] leading-none",
                      "transition-[opacity,transform,color] duration-[var(--dur-slow)]",
                      "ease-[var(--ease-out-depth)]",
                      active ? "text-sand" : "text-fg hover:text-sand",
                      open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                    )}
                    style={{
                      transitionDelay: open ? `${90 + index * 55}ms` : "0ms",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-px w-7 shrink-0 origin-left bg-sand",
                        "transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-depth)]",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-rule p-6">
          <ButtonLink
            href="/demo"
            size="lg"
            className="w-full"
            withArrow
            tabIndex={open ? undefined : -1}
            onClick={onClose}
          >
            Book a demo
          </ButtonLink>
          <p className="u-mono mt-4 text-[0.7rem] text-fg-faint">
            Reply within one business day, or email{" "}
            <a
              href={`mailto:${site.email}`}
              tabIndex={open ? undefined : -1}
              className="text-fg-muted underline underline-offset-4 transition-colors hover:text-sand"
            >
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
