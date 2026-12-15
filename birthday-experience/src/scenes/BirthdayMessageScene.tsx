import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Flower2 } from 'lucide-react'
import { PixelBadge, PixelButton } from '../components/ui'
import { EASE_CINEMATIC } from '../lib/motion'
import { playBirthdayPop, startBirthdayCalm, stopBirthdayCalm } from '../lib/sfx'
import { BirthdayGreetingCard } from './birthday/BirthdayGreetingCard'
import { MemoriesWall } from './birthday/MemoriesWall'

export type BirthdayMessageSceneProps = {
  /** Enter the final "One Last Thing" bouquet experience. */
  onOneLastThing: () => void
}

/**
 * Milestone 05 — the birthday reveal the quiz hands off to.
 *
 * A full-screen Pixelated Endless Memories Wall (four independently
 * scrolling columns, CSS loops only) carries the centered greeting
 * card; the closing actions follow directly below it — on to the
 * bouquet, replay the diary, or back to the gate. No personal facts
 * are invented — real photos, clips and captions belong in
 * `birthday/birthdayData.ts`.
 */
export function BirthdayMessageScene({ onOneLastThing }: BirthdayMessageSceneProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  // Arrival: party-popper burst, then the calm music-box tune loops
  // behind the greeting until she leaves this scene.
  useEffect(() => {
    playBirthdayPop()
    const timer = window.setTimeout(startBirthdayCalm, 900)
    return () => {
      window.clearTimeout(timer)
      stopBirthdayCalm()
    }
  }, [])

  return (
    <motion.main
      className="relative isolate min-h-dvh overflow-x-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
    >
      {/* Full-screen endless memories wall + greeting card. */}
      <section aria-label="Birthday message" className="relative min-h-dvh overflow-hidden">
        <MemoriesWall />

        <div className="relative z-20 flex min-h-dvh flex-col">
          <header className="container-page flex items-center justify-between gap-4 pt-6 sm:pt-8">
            <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
              the other side of the garden
            </p>
            <PixelBadge tone="cream">birthday</PixelBadge>
          </header>

          <div className="flex flex-1 items-center justify-center px-[var(--spacing-gutter)] py-12 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
              className="flex w-full justify-center"
            >
              <BirthdayGreetingCard ref={headingRef} />
            </motion.div>
          </div>

          <div
            aria-hidden="true"
            className="flex flex-col items-center gap-1 pb-6 text-soft-pink/70 sm:pb-8"
          >
            <span className="font-pixel text-pixel-2xs uppercase">one last thing below</span>
            <ChevronDown className="size-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Closing actions — straight on to the bouquet below the greeting. */}
      <section className="relative bg-gradient-to-b from-background-deep via-background to-dark-burgundy">
        <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0" />
        <div className="container-page relative py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-64px' }}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row"
          >
            <PixelButton size="sm" onClick={onOneLastThing} className="min-h-11 w-full sm:w-auto">
              <Flower2 aria-hidden="true" className="size-3.5 shrink-0" />
              One last thing
            </PixelButton>
          </motion.div>
        </div>

        <footer className="container-page relative pb-6 sm:pb-8">
          <p className="type-caption text-text-subtle">The night is still here.</p>
        </footer>
      </section>
    </motion.main>
  )
}
