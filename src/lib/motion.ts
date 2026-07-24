import type { Variants } from "framer-motion";

/**
 * MAVARI motion foundation.
 *
 * Values are fixed by blueprints/design-system/13_ANIMATION_SYSTEM.md and the
 * exported `site.css` motion layer. Motion is quiet and subordinate to
 * typography: `easeOut` for entrances/reveals, `easeStandard` for stateful
 * movement. Editorial reveals use the longer 1–1.2s timings; component state
 * changes use the 160–520ms foundation durations.
 *
 * Exported as `motionTokens` (not `motion`) to avoid colliding with the
 * `motion` component import from framer-motion in consuming section islands.
 */

/** Cubic-bezier easing curves (blueprint 13 §4). */
export const EASE_STANDARD: [number, number, number, number] = [0.4, 0, 0.2, 1];
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const motionTokens = {
  easeStandard: EASE_STANDARD,
  easeOut: EASE_OUT,
  durationFast: 0.16,
  durationBase: 0.28,
  durationSlow: 0.52,
} as const;

/**
 * Framer Motion analogue of the export's "element top enters 90% viewport"
 * threshold, fired once (blueprint 13 §7).
 */
export const viewportOnce = {
  once: true,
  amount: 0.1,
  margin: "0px 0px -10% 0px",
} as const;

/** Standard reveal — opacity 0→1, translateY 30px→0 over 1s (blueprint 13 §5.2). */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: EASE_OUT },
  },
};

/**
 * Line reveal — inner line rises from 116%→0 with a 110ms per-line stagger
 * (blueprint 13 §5.3). Wrap each visual line in an `overflow: hidden` element
 * and pass its index as the `custom` prop; expose one accessible heading node.
 */
export const lineReveal: Variants = {
  hidden: { y: "116%" },
  visible: (index = 0) => ({
    y: "0%",
    transition: { duration: 1.05, ease: EASE_OUT, delay: index * 0.11 },
  }),
};

/** Image clip reveal — inset(0 0 101% 0)→inset(0) over 1.2s (blueprint 13 §5.4). */
export const imageReveal: Variants = {
  hidden: { clipPath: "inset(0 0 101% 0)" },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 1.2, ease: EASE_OUT },
  },
};
