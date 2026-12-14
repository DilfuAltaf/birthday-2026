import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { PixelBadge, PixelButton } from '../components/ui'
import { cn } from '../lib/cn'
import { EASE_CINEMATIC } from '../lib/motion'
import { PixelDecoration } from './birthday/PixelDecorations'
import { BouquetCanvas } from './one-last-thing/BouquetCanvas'
import { BouquetControls } from './one-last-thing/BouquetControls'
import { FinalMessage } from './one-last-thing/FinalMessage'
import './one-last-thing/oneLastThing.css'

export type OneLastThingSceneProps = {
  /** Continue to the epilogue — "A Letter Back to Me". */
  onLetterBack: () => void
}

const PARTICLES = [
  { left: '8%', top: '18%', size: 3, duration: 5.4, delay: 0.6, tone: 'bg-soft-pink' },
  { left: '16%', top: '62%', size: 2, duration: 7.2, delay: 2.1, tone: 'bg-cream' },
  { left: '27%', top: '30%', size: 2, duration: 6.1, delay: 1.3, tone: 'bg-dusty-pink' },
  { left: '74%', top: '14%', size: 3, duration: 6.8, delay: 2.8, tone: 'bg-cream' },
  { left: '86%', top: '44%', size: 2, duration: 5.7, delay: 0.9, tone: 'bg-soft-pink' },
  { left: '93%', top: '72%', size: 3, duration: 7.5, delay: 3.2, tone: 'bg-dusty-pink' },
  { left: '45%', top: '9%', size: 2, duration: 6.4, delay: 1.8, tone: 'bg-cream' },
  { left: '58%', top: '85%', size: 2, duration: 5.9, delay: 2.4, tone: 'bg-soft-pink' },
] as const

/**
 * Milestone 06 — "One Last Thing", the final gift after the
 * birthday gallery: a short cinematic intro ("But wait..." ->
 * "There's one last thing."), then a fully interactive 3D rose
 * bouquet beside the closing message. Reduced-motion visitors
 * skip straight to the revealed bouquet and message.
 */
export function OneLastThingScene({ onLetterBack }: OneLastThingSceneProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const resetRef = useRef<(() => void) | null>(null)
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  // 0: "But wait..." · 1: "There's one last thing." · 2: bouquet + message
  const [phase, setPhase] = useState(reducedMotion ? 2 : 0)

  useEffect(() => {
    if (reducedMotion) return
    const t1 = window.setTimeout(() => setPhase(1), 1500)
    const t2 = window.setTimeout(() => setPhase(2), 3200)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [reducedMotion])

  useEffect(() => {
    if (phase !== 2) return
    const t = window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 700)
    return () => window.clearTimeout(t)
  }, [phase])

  const revealed = phase === 2

  return (
    <motion.main
      className="one-last-thing-bg relative isolate flex min-h-dvh flex-col overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
    >
      {/* Cinematic layers behind the 3D view. */}
      <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 opacity-25" />
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0" />
      {PARTICLES.map((particle, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={cn('o-l-t-particle pointer-events-none absolute', particle.tone)}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}s`,
            animationDelay: `-${particle.delay}s`,
          }}
        />
      ))}
      <div aria-hidden="true" className="vignette pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <header className="container-page flex items-center justify-between gap-4 pt-6 sm:pt-8">
          <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
            one last thing · just for you
          </p>
          <PixelBadge tone="cream">for marusya</PixelBadge>
        </header>

        <div className="container-wide mx-auto grid w-full flex-1 items-center gap-2 px-[var(--spacing-gutter)] pb-4 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-6">
          <section aria-label="Final message" className="py-6 lg:py-0">
            <FinalMessage ref={headingRef} revealed={revealed} />
          </section>

          <motion.section
            aria-label="Interactive 3D rose bouquet"
            initial={false}
            animate={
              revealed
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 36, scale: 0.97 }
            }
            transition={{ duration: 1.1, ease: EASE_CINEMATIC }}
            className="relative h-[54dvh] min-h-[380px] lg:h-[76dvh]"
          >
            <div aria-hidden="true" className="bouquet-glow pointer-events-none absolute inset-0" />
            <BouquetCanvas
              onRegisterReset={(handler) => {
                resetRef.current = handler
              }}
            />
            <BouquetControls onReset={() => resetRef.current?.()} />
          </motion.section>
        </div>

        <footer className="container-page flex flex-col items-center justify-between gap-3 pb-6 sm:pb-8 sm:flex-row">
          <p className="type-caption text-text-subtle">Made with every little moment in mind.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PixelButton size="sm" onClick={onLetterBack} className="min-h-11">
              <Mail aria-hidden="true" className="size-3.5 shrink-0" />
              A Letter Back to Me
            </PixelButton>
          </div>
        </footer>
      </div>

      {/* Entrance intro lines. */}
      <AnimatePresence>
        {!revealed ? (
          <motion.div
            key={`intro-${phase}`}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          >
            <PixelDecoration kind="heart" className="h-4 w-5 text-dusty-pink" />
            <p className="type-display-md text-cream" style={{ fontSize: 'clamp(1.8rem, 5vw, 2.75rem)' }}>
              {phase === 0 ? (
                <>But <em className="text-secondary italic">wait...</em></>
              ) : (
                <>There&rsquo;s <em className="text-secondary italic">one last thing.</em></>
              )}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.main>
  )
}
