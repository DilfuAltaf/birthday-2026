import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, MailOpen } from 'lucide-react'
import { PixelButton, PixelPanel } from '../../components/ui'
import { EASE_CINEMATIC, transitions } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** Closing narration as the letter hands over to the quiz. */
const LETTER_OUTRO_NARRATION =
  'And finally, the little secret was no longer a secret.'

export type LetterRevealProps = {
  onContinue: () => void
}

type OpeningStep = 'sealed' | 'opening' | 'open'

/**
 * The letter-opening moment: a cream envelope with a dusty-pink seal,
 * a flap that folds back, paper that rises, then the words themselves.
 * Continue then pushes the camera into the letter until its paper
 * fills the viewport, handing over to the quiz as the letter's
 * contents. With reduced motion the whole sequence resolves
 * immediately to the opened letter — same content, no choreography.
 */
export function LetterReveal({ onContinue }: LetterRevealProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [step, setStep] = useState<OpeningStep>(() =>
    prefersReducedMotion ? 'open' : 'sealed',
  )

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    const openingTimer = window.setTimeout(() => setStep('opening'), 550)
    const openTimer = window.setTimeout(() => setStep('open'), 1350)
    return () => {
      window.clearTimeout(openingTimer)
      window.clearTimeout(openTimer)
    }
  }, [prefersReducedMotion])

  // Reduced motion resolves straight to the opened letter (the state
  // initializer already starts there when the preference is known early).
  const isOpen = step === 'open' || prefersReducedMotion === true
  const flapLifted = step !== 'sealed'

  // Letter-to-quiz cinematic: instead of navigating away at once, the
  // camera pushes into the opened letter until its cream paper fills
  // the viewport; the quiz then takes over as the letter's contents.
  // Reduced-motion visitors get a short, gentle fade instead of a zoom.
  const [zooming, setZooming] = useState(false)
  const continueRef = useRef(false)
  const zoomTimerRef = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (zoomTimerRef.current !== null) window.clearTimeout(zoomTimerRef.current)
    },
    [],
  )

  const handleContinue = () => {
    if (continueRef.current) return
    continueRef.current = true
    setZooming(true)
    zoomTimerRef.current = window.setTimeout(
      () => onContinue(),
      prefersReducedMotion ? 300 : 1600,
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transitions.enter}
      className="absolute inset-0 z-10 flex flex-col items-center overflow-y-auto px-[var(--spacing-gutter)] py-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={
          zooming
            ? {
                opacity: 1,
                scale: prefersReducedMotion ? 1.12 : 3.4,
                y: prefersReducedMotion ? 0 : -30,
              }
            : { opacity: 1, y: 0, scale: 1 }
        }
        exit={
          zooming
            ? { opacity: 0, scale: prefersReducedMotion ? 1.12 : 3.4 }
            : { opacity: 0, y: -10, scale: 0.98 }
        }
        transition={
          zooming
            ? {
                duration: prefersReducedMotion ? 0.3 : 1.5,
                ease: EASE_CINEMATIC,
              }
            : transitions.enter
        }
        className="my-auto w-full max-w-md"
      >
        <PixelPanel tone="cream">
          <p className="flex items-center gap-2 font-pixel text-pixel-2xs text-dark-burgundy/60 uppercase">
            <MailOpen aria-hidden="true" className="size-3.5" />
            for you
          </p>

          <h2
            ref={headingRef}
            tabIndex={-1}
            className="type-display-sm mt-3 text-center text-dark-burgundy focus:outline-none"
          >
            A letter, <em className="text-primary italic">found.</em>
          </h2>

          {/* Envelope opening animation */}
          <div
            aria-hidden="true"
            className="relative mx-auto mt-4 h-44 w-64"
            style={{ perspective: 600 }}
          >
            {/* Paper rises out of the envelope as the flap lifts */}
            <motion.div
              className="absolute bottom-14 left-[calc(50%-5rem)] h-28 w-40 border-2 border-dark-burgundy/25 bg-warm-white shadow-pixel-sm"
              initial={false}
              animate={{
                y: isOpen ? -6 : 14,
                opacity: step === 'sealed' ? 0 : 1,
              }}
              transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            >
              <span className="absolute inset-x-4 top-4 space-y-1.5">
                <span className="block h-1.5 bg-primary/40" />
                <span className="block h-1.5 w-4/5 bg-dark-burgundy/20" />
                <span className="block h-1.5 w-3/5 bg-dark-burgundy/20" />
              </span>
            </motion.div>

            {/* Envelope body with folded-pocket stitching */}
            <div className="absolute bottom-3 left-[calc(50%-6.5rem)] h-24 w-52 border-2 border-dark-burgundy/35 bg-cream shadow-pixel">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M3 3 L50 54 L97 3"
                  fill="none"
                  className="stroke-dusty-pink"
                  strokeWidth={2}
                  opacity={0.55}
                />
                <path
                  d="M3 97 L34 54 M97 97 L66 54"
                  fill="none"
                  className="stroke-soft-pink"
                  strokeWidth={2}
                  opacity={0.8}
                />
              </svg>
            </div>

            {/* Flap folds back */}
            <motion.div
              className={cn(
                'absolute bottom-[5.75rem] left-[calc(50%-6.5rem)] h-14 w-52 bg-soft-pink/85 [clip-path:polygon(0_0,100%_0,50%_100%)]',
              )}
              style={{ transformOrigin: 'top center', transformPerspective: 600 }}
              initial={false}
              animate={{
                rotateX: flapLifted && !prefersReducedMotion ? 180 : 0,
                opacity: isOpen ? 0 : 1,
              }}
              transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            />

            {/* Dusty-pink seal pops away as it opens */}
            <motion.span
              className="absolute bottom-[5.25rem] left-[calc(50%-0.5rem)] size-4 rotate-45 border border-dark-burgundy/40 bg-primary"
              initial={false}
              animate={{ scale: flapLifted ? 0 : 1, opacity: flapLifted ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <AnimatePresence>
            {isOpen ? (
              <motion.div
                key="letter-text"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
              >
                <p className="type-body-lg mt-1 text-center font-display text-dark-burgundy/85 italic">
                  My dearest Marusya,
                </p>

                <p className="type-body-lg mt-3 text-center text-dark-burgundy/90">
                  <span className="font-display text-[1.4rem] leading-snug italic">
                    Some things are better discovered slowly.
                  </span>{' '}
                  Maybe the next little secret is waiting just around the
                  corner.
                </p>

                <p className="type-body-sm mt-4 text-center font-display text-lg text-dark-burgundy/70 italic">
                  {LETTER_OUTRO_NARRATION}
                </p>

                <div className="mt-6 flex justify-center">
                  <PixelButton
                    size="lg"
                    onClick={handleContinue}
                    disabled={zooming}
                    className="w-full sm:w-auto"
                  >
                    Continue
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </PixelButton>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </PixelPanel>
      </motion.div>

      {zooming ? (
        <p role="status" aria-live="polite" className="sr-only">
          Opening the letter…
        </p>
      ) : null}
    </motion.div>
  )
}
