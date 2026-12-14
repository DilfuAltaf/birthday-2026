import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { PixelBadge, PixelButton, PixelPanel } from '../../components/ui'
import { transitions } from '../../lib/motion'

export type FindLetterIntroProps = {
  onStart: () => void
}

/**
 * Introduction overlay for Find the Secret Letter. The garden and its
 * objects are already visible behind the panel as scenery; starting
 * hands the interaction over to them. Heading takes focus on mount,
 * matching the other intro panels in the experience.
 */
export function FindLetterIntro({ onStart }: FindLetterIntroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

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
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={transitions.enter}
        className="my-auto w-full max-w-md"
      >
        <PixelPanel tone="burgundy">
          <p className="font-pixel text-pixel-2xs text-secondary/80 uppercase">
            the night garden
          </p>

          <h2
            ref={headingRef}
            tabIndex={-1}
            className="type-display-sm mt-3 text-text focus-visible:outline-none"
          >
            Find the Secret <em className="text-secondary italic">Letter</em>
          </h2>

          <p className="type-lede mt-4 text-text">
            Someone left a little letter somewhere in this garden. I wonder
            if you can find it.
          </p>

          <p className="type-body mt-3 text-text-muted">
            Peek behind the bench, the mailbox, the flower pot — take your
            time. There is no hurry and nothing to get wrong.
          </p>

          <div className="mt-5">
            <PixelBadge tone="cream" className="whitespace-nowrap">
              <Mail aria-hidden="true" className="size-2.5 shrink-0" />
              one letter hidden
            </PixelBadge>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PixelButton
              size="sm"
              onClick={onStart}
              className="min-h-13 w-full sm:w-auto"
              style={{ fontSize: 'clamp(6.5px, 1.8vw, 8px)' }}
            >
              Explore the Garden
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </PixelButton>
          </div>
        </PixelPanel>
      </motion.div>
    </motion.div>
  )
}
