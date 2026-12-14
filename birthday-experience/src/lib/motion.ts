import type { Transition, Variants } from 'framer-motion'

/**
 * Shared motion language.
 *
 * Rule of thumb:
 * - UI feedback  -> fast, soft ease (150–250ms)
 * - Scene change -> slow, cinematic ease (600–900ms)
 * - Playful pop  -> overshoot ease, used sparingly for rewards
 *
 * Always consume these through Framer Motion so <MotionConfig reducedMotion="user">
 * (mounted in main.tsx) can strip transform/opacity animation for users who ask
 * for reduced motion.
 */

export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const
export const EASE_SOFT = [0.4, 0, 0.2, 1] as const
export const EASE_POP = [0.34, 1.56, 0.64, 1] as const

export const durations = {
  instant: 0.12,
  fast: 0.22,
  base: 0.4,
  slow: 0.7,
  scene: 0.9,
} as const

export const transitions = {
  /** Button, icon and hover feedback. */
  ui: { duration: durations.fast, ease: EASE_SOFT },
  /** Content entering inside an already-mounted scene. */
  enter: { duration: durations.base, ease: EASE_CINEMATIC },
  /** Full scene hand-off. */
  scene: { duration: durations.scene, ease: EASE_CINEMATIC },
  /** Reward / plot-twist moment. */
  pop: { duration: durations.slow, ease: EASE_POP },
} satisfies Record<string, Transition>

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.enter },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: transitions.enter },
}

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitions.enter },
}

/** Mount/unmount variants for a whole scene, used with AnimatePresence. */
export const sceneVariants: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: transitions.scene },
  exit: {
    opacity: 0,
    y: -16,
    transition: { duration: 0.35, ease: EASE_SOFT },
  },
}

/** Parent variants that reveal children one after another. */
export function staggerChildren(
  stagger = 0.08,
  delayChildren = 0,
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  }
}
