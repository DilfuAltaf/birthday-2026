import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE_CINEMATIC } from '../../lib/motion'
import { PixelDecoration } from '../birthday/PixelDecorations'
import './intro.css'

export type LoadingScreenProps = {
  /** Called once when the loading beat finishes. */
  onDone: () => void
}

const STARS = [
  { left: '12%', top: '18%', delay: '0s' },
  { left: '24%', top: '64%', delay: '-1.2s' },
  { left: '78%', top: '22%', delay: '-0.6s' },
  { left: '86%', top: '58%', delay: '-1.8s' },
  { left: '64%', top: '78%', delay: '-2.3s' },
  { left: '38%', top: '12%', delay: '-0.9s' },
] as const

/**
 * Opening loading beat: the little world assembling itself before the
 * welcome invitation. Fixed, deterministic duration (no asset racing)
 * so the sequence can never stall or double-fire.
 */
export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion()
  const reduced = prefersReducedMotion === true
  const doneRef = useRef(false)

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        if (doneRef.current) return
        doneRef.current = true
        onDone()
      },
      reduced ? 350 : 1750,
    )
    return () => window.clearTimeout(timer)
  }, [onDone, reduced])

  return (
    <motion.main
      className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
      aria-busy="true"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgb(184_111_131/0.22),transparent_60%)]"
      />
      {STARS.map((star, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="intro-star absolute size-1 bg-cream"
          style={{ left: star.left, top: star.top, animationDelay: star.delay }}
        />
      ))}
      <PixelDecoration
        kind="star"
        className="animate-float absolute top-[16%] left-[16%] h-5 w-5 text-soft-pink/70"
      />
      <PixelDecoration
        kind="heart"
        className="animate-float absolute right-[18%] bottom-[20%] h-4 w-5 text-primary/70"
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <PixelDecoration kind="heart" className="h-5 w-5 text-primary" />
        <h1 className="type-display-sm mt-6 text-cream">
          A Little World, <em className="text-secondary italic">Just for You.</em>
        </h1>
        <p className="font-pixel mt-6 text-pixel-2xs text-soft-pink/80 uppercase">
          Loading a little world…
        </p>
        <div
          aria-hidden="true"
          className="mt-4 h-3.5 w-56 border-2 border-border-strong bg-dark-burgundy shadow-pixel-sm"
        >
          <div
            className="intro-loading-bar-fill h-full bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_10px,var(--color-primary-active)_10px_12px)]"
            style={{ animationDuration: `${reduced ? 0.35 : 1.7}s` }}
          />
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        Loading a little world…
      </p>
    </motion.main>
  )
}
