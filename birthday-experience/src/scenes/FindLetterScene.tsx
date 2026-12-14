import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, Sparkles } from 'lucide-react'
import { PixelBadge, PixelPanel } from '../components/ui'
import { EASE_CINEMATIC } from '../lib/motion'
import { FindLetterBackground } from './find-letter/FindLetterBackground'
import { FindLetterHUD } from './find-letter/FindLetterHUD'
import { FindLetterIntro } from './find-letter/FindLetterIntro'
import { GardenObjects } from './find-letter/GardenObjects'
import { LetterReveal } from './find-letter/LetterReveal'
import { useFindLetterGame } from './find-letter/useFindLetterGame'
import { GARDEN_OBJECTS } from './find-letter/objects'

export type FindLetterSceneProps = {
  /** Continue from the opened letter, straight to the Secret Feelings Quiz. */
  onContinue: () => void
}

/**
 * Find the Secret Letter.
 *
 * Somewhere in this garden, a little secret was left deliberately
 * for her.
 *
 * Flow: introduction (garden objects idle as scenery behind the panel)
 * -> exploring (inspect seven objects; wrong spots answer with flavour,
 * the right one reveals the envelope) -> letter found (tap the envelope)
 * -> letter opened (cinematic reveal, then Continue). There is no way
 * past the search: the letter must be found to move on, and nothing is
 * timed or punished while looking.
 */
export function FindLetterScene({ onContinue }: FindLetterSceneProps) {
  const {
    phase,
    hidingSpot,
    inspectedIds,
    inspectedCount,
    feedback,
    hint,
    startExploring,
    inspectObject,
    openEnvelope,
  } = useFindLetterGame()

  const isIntro = phase === 'intro'
  const isExploring = phase === 'exploring'
  const letterFound = phase === 'letter-found' || phase === 'letter-opened'
  const foundSpot = phase === 'letter-found' ? hidingSpot : null

  // Keyboard flow: focus lands on the first object when exploring starts,
  // and on the envelope the moment it is revealed.
  useEffect(() => {
    if (phase === 'exploring') {
      document
        .getElementById(`garden-object-${GARDEN_OBJECTS[0].id}`)
        ?.focus({ preventScroll: true })
    }
    if (phase === 'letter-found') {
      document
        .getElementById('hidden-envelope')
        ?.focus({ preventScroll: true })
    }
  }, [phase])

  const showFeedback = isExploring || phase === 'letter-found'

  return (
    <motion.main
      className="relative isolate min-h-dvh overflow-x-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
    >
      <h1 className="sr-only">Find the Secret Letter</h1>

      <FindLetterBackground />

      {/* Light atmosphere only — the garden must stay visible behind play. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgb(33_26_53/0.5),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(to_top,rgb(33_26_53/0.45),transparent)]" />
        <span
          className="find-firefly-dot absolute size-[3px] bg-cream shadow-[0_0_12px_2px_rgba(233,183,197,0.35)]"
          style={{ left: '18%', top: '60%', animationDuration: '11s', animationDelay: '-3s' }}
        />
        <span
          className="find-firefly-dot absolute size-[3px] bg-soft-pink shadow-[0_0_12px_2px_rgba(233,183,197,0.35)]"
          style={{ left: '80%', top: '52%', animationDuration: '13s', animationDelay: '-7s' }}
        />
        <span
          className="find-firefly-dot absolute size-[3px] bg-cream shadow-[0_0_12px_2px_rgba(233,183,197,0.3)]"
          style={{ left: '64%', top: '74%', animationDuration: '10s', animationDelay: '-5s' }}
        />
        <div className="scanlines absolute inset-0 opacity-20" />
        <div className="film-grain absolute inset-0" />
        <div className="vignette absolute inset-0" />
      </div>

      <div className="relative z-20 flex min-h-dvh flex-col">
        <header className="container-page flex items-center justify-between gap-4 pt-5 sm:pt-8">
          <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
            the secret letter
          </p>

          {phase === 'letter-opened' ? (
            <PixelBadge tone="cream" className="shrink-0 whitespace-nowrap">
              opened
            </PixelBadge>
          ) : null}
        </header>

        {!isIntro ? (
          <div className="container-page mt-4 flex flex-col items-center gap-2 sm:mt-5">
            <FindLetterHUD inspectedCount={inspectedCount} letterFound={letterFound} />
            {hint ? (
              <p className="type-caption max-w-md text-center text-secondary/90 italic">
                {hint}
              </p>
            ) : null}
          </div>
        ) : null}

        <section aria-label="Garden with a hidden letter" className="relative flex-1">
          <GardenObjects
            inspectedIds={inspectedIds}
            interactive={isExploring}
            foundSpot={foundSpot}
            onInspect={inspectObject}
            onOpenEnvelope={openEnvelope}
          />

          <AnimatePresence mode="wait">
            {isIntro ? (
              <FindLetterIntro key="find-letter-intro" onStart={startExploring} />
            ) : phase === 'letter-opened' ? (
              <LetterReveal key="find-letter-reveal" onContinue={onContinue} />
            ) : null}
          </AnimatePresence>
        </section>

        {showFeedback ? (
          <div className="container-page flex justify-center pb-2">
            <PixelPanel padding="sm" studs={false} className="w-full max-w-xl shadow-pixel">
              <AnimatePresence mode="wait">
                <motion.p
                  key={feedback ? feedback.sequence : 'initial'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-start justify-center gap-2 text-center type-body-sm text-text"
                >
                  {feedback?.kind === 'found' ? (
                    <Sparkles
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-secondary"
                    />
                  ) : (
                    <Eye
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                  )}
                  <span>{feedback?.text ?? ''}</span>
                </motion.p>
              </AnimatePresence>
            </PixelPanel>
          </div>
        ) : null}

        <footer className="container-page flex items-center justify-between gap-3 pb-5 sm:pb-7">
          <p className="type-caption text-text-subtle/80">the garden at night</p>
          <p className="font-pixel text-pixel-2xs text-text-subtle/60 uppercase">
            for you
          </p>
        </footer>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {feedback?.text ?? ''}
      </p>
    </motion.main>
  )
}
