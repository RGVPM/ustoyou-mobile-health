/**
 * Shared Framer Motion variants for the marketing site.
 *
 * Every variant is paired with `whileInView` + `viewport={{ once: true }}`
 * (see components/AnimatedSection.tsx) so entrances fire once on scroll.
 * Motion is suppressed for users with `prefers-reduced-motion` via globals.css
 * (animation/transition durations collapse to ~0), and Framer Motion also
 * respects the OS setting for its own transforms.
 */
import type { Variants, Transition } from "framer-motion";

const EASE_OUT: Transition["ease"] = [0.22, 1, 0.36, 1];

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

/**
 * Parent container that staggers its direct children. Pair with a child that
 * itself uses `fadeInUp` / `scaleIn`; the child's own transition still applies.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

/** Per-word hero reveal — child of a staggerContainer. */
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "0.5em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const VARIANTS = {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  staggerContainer,
  wordReveal,
} as const;

export type VariantName = keyof typeof VARIANTS;

/**
 * Shared config for animated number counters. Consumed by the useCounter hook
 * (components/Counter.tsx): `duration` seconds, easing matched to the variants.
 */
export const counterProps = {
  duration: 1.6,
  ease: EASE_OUT,
  /** Re-run the count only the first time the element scrolls into view. */
  viewport: { once: true, margin: "-80px" },
} as const;

/** Shared viewport config for scroll-triggered entrances. */
export const inViewport = { once: true, margin: "-100px" } as const;
