# Soundline

A marketing and lead-generation site for a fictional B2B product: **Soundline**, depth-of-intent
scoring for revenue teams. Built as a portfolio piece, so the brand, the copy and the product
interface are all invented — the code is not.

**[Live site](https://soundline-mahmoud-aymans-projects-9209fea3.vercel.app)**

```bash
npm install
npm run dev        # http://localhost:3000
npm run verify     # lint + typecheck + production build
```

---

## Screens

| | |
|---|---|
| ![Home hero](screenshots/01-home-hero.png) | ![Problem to solution](screenshots/02-home-drift.png) |
| Hero — the depth chart plots every account against the qualification threshold | The drift — off-plumb problems are brought true against the line |
| ![Platform](screenshots/03-home-platform.png) | ![Passage](screenshots/04-home-passage.png) |
| Pinned capability showcase; the console swaps as the list is read | One account end to end, scrubbed sideways |
| ![Metrics](screenshots/05-home-metrics.png) | ![Voices](screenshots/06-home-voices.png) |
| Surfacing onto chart paper for the proof | Pull quote set as a pull quote |
| ![Case study](screenshots/09-case-study.png) | ![Case chapter](screenshots/10-case-chapter.png) |
| Case study opening | Chapter with its data aside |
| ![Demo](screenshots/12-demo.png) | ![Mobile](screenshots/13-mobile-home.png) |
| Two-step lead form | Mobile — laid out again, not shrunk |

More in [`screenshots/`](screenshots).

---

## The idea behind the design

A *sounding line* is the weighted rope sailors drop over the side to measure water depth. Soundline
measures how deep an account's buying intent actually goes. Every visual decision on the site comes
out of that one metaphor rather than being applied on top of it.

**Colour moves in quantized bands, never gradients.** Nautical charts step through discrete depth
zones, so the site does too: section backgrounds, the hero chart strata, and the transition into the
closing CTA are all hard colour stops. This is a constraint, not a style — it makes the smooth
purple-blob look structurally impossible.

**Type is set the way a chart is titled.** Display is Archivo held at a wide optical width
(`wdth` 118–124), body is Inter Tight, and every label, metric and annotation is IBM Plex Mono with
tabular figures. All three are self-hosted through `next/font`.

**The signature element is the sounding rail.** A fixed depth scale down the left edge of every page
reads out the reader's scroll position in fathoms and names the section currently in view. It is the
scroll-progress indicator and the brand's one memorable gesture in the same object. Below 1180px it
collapses to a hairline at the top of the viewport.

**The scroll narrative is the background.** The homepage descends the depth ramp — deep water, then
the murk where the problems live, then steps back up through the product and surfaces onto chart
paper for the proof, before returning to deep water for the close. Section grounds carry the story;
they are not decoration.

---

## Structure

```
app/
  page.tsx                    Home — nine sections, one continuous descent
  solutions/                  Four capabilities in depth, alternating grounds
  work/                       Case-study index
  work/[slug]/                Full case study: problem, approach, build, result
  about/                      Story, principles, team, milestones
  demo/                       Two-step lead form, expectations, FAQ
  api/demo/                   Validates and logs a demo request
  icon.tsx  opengraph-image.tsx  sitemap.ts  robots.ts

components/
  layout/     Nav (mega menu, drawer), Footer, SoundingRail, SoundingIntro
  motion/     Reveal, RevealLines, Stagger, Parallax, CountUp, pointer hooks
  product/    DepthChart, ConsoleFrame, four capability panels, StagePlate
  sections/   One file per page section
  forms/      DemoForm, field primitives, SuccessTicket
  ui/         Button, Panel, Eyebrow, Badge, Monogram, Magnetic, CopyValue

content/      All copy, as typed data
lib/          Design tokens for motion, zod schemas, site config
```

Copy lives in `content/` rather than in JSX so the words can be edited without reading a component
tree, and so the same case-study record feeds the homepage teaser, the index and the full page.

---

## Design system

Tokens are declared in `app/globals.css`.

| | |
|---|---|
| **Depth ramp** | `--color-sound-950` → `--color-chart`, nine steps from deep water to chart paper |
| **Accents** | `--color-sand` (primary action), `--color-kelp` (positive), `--color-beacon` (hazard only) |
| **Radius** | `2px` / `6px` / `14px` — instrument-small, never zero and never a pill |
| **Motion** | `--dur-fast 160ms`, `--dur-base 380ms`, `--dur-slow 720ms`, `--ease-out-depth` |
| **Type roles** | `.u-display`, `.u-display-wide`, `.u-mono`, `.u-label`, `.u-metric` |
| **Textures** | `.u-contour`, `.u-grid`, `.u-hatch`, `.u-noise` — all quantized |

### Ground contexts

A section declares its depth with `<Section ground="murk">`, which sets `--ground`, `--fg`,
`--fg-muted`, `--rule` and `--panel` for everything inside it. Children write `bg-ground`,
`text-fg-muted`, `border-rule` and resolve against whichever depth they are in.

These utilities are hand-declared with `@utility` rather than registered as `@theme` colours on
purpose. Tailwind registers theme colours with `@property`, which resolves them once at `:root` — a
theme token aliased to `--ground` would freeze at the root value and every section would render the
same colour. Declaring them by hand keeps the lookup lazy, which is the whole point.

---

## Motion

One motion language, centralised in `lib/motion.ts` and `components/motion/`.

- **Reveals are CSS.** A single shared `IntersectionObserver` adds `is-revealed`; the transition
  itself lives in `[data-reveal]` rules. Elements unobserve themselves once they fire.
- **Scroll-linked motion uses `useScroll`,** never a scroll event listener.
- **Only `transform`, `opacity` and `clip-path` animate.** `will-change` is applied while animating
  and removed after.
- **Pointer effects are rAF-throttled,** take one layout read per frame, and are disabled entirely
  on `(pointer: coarse)`.
- **`prefers-reduced-motion` is a single switch** in `globals.css`, plus `useReducedMotionSafe()`
  for the JavaScript-driven paths. That hook returns `false` until after mount so a reader with the
  preference set does not get a hydration mismatch.

The horizontal passage section pins and scrubs on desktop, and becomes a native scroll-snap carousel
on touch — faking a pin on a phone is worse than letting people swipe.

---

## Accessibility

Semantic landmarks, exactly one `h1` per page, no skipped heading levels, a skip link, visible
focus rings on every interactive element (and they do not fade in), labelled form fields with
`aria-describedby` errors, `aria-hidden` on decorative layers, and a `<noscript>` fallback that
reveals all animated content when JavaScript does not run.

Verified in-browser: zero horizontal overflow across nine viewport widths on every route, clean
console under both motion preferences, and a keyboard pass through the nav, mega menu, drawer and
both form steps.

---

## Assets

The site ships no images. Customer logotypes are hand-drawn inline SVG, team portraits are initials
inside generated contour rings, the product interface is real markup rather than a screenshot, and
the favicon and share card are generated at build time by `next/og`. The only files in
`screenshots/` are captures of the built site for this README — nothing there is served.

---

## Notes

The demo form posts to `/api/demo`, which validates with the same zod schema the client uses and
logs the result. Swapping the log for a CRM write is the only change needed to make it real.

All companies, people, quotes and figures on this site are invented.

Deployed on Vercel from `main`; every push to this repository ships to production.
