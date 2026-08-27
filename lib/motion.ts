/**
 * Single source of truth for motion. Every animated component reads from here
 * so the whole site shares one motion language.
 */

export const duration = {
  fast: 0.16,
  base: 0.38,
  slow: 0.72,
  ambient: 1.2,
} as const;

/** Deep-water easing: fast departure, long settle. Matches --ease-out-depth. */
export const easeOutDepth = [0.16, 1, 0.3, 1] as const;
export const easeInOutDepth = [0.65, 0, 0.35, 1] as const;

/** Spring used for anything that tracks the pointer or scroll position. */
export const trackSpring = {
  stiffness: 120,
  damping: 24,
  mass: 0.6,
} as const;

/** Tighter spring for small UI affordances (magnetic buttons, tilt). */
export const snapSpring = {
  stiffness: 260,
  damping: 26,
  mass: 0.4,
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
} as const;

export const staggerParent = (stagger = 0.07, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});
