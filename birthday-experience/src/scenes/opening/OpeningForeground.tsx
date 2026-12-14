import { motion } from 'framer-motion'
import { ArrowRight, Volume2, VolumeX } from 'lucide-react'
import { PixelButton } from '../../components/ui'
import { fadeUp, staggerChildren } from '../../lib/motion'
import { OpeningTitle } from './OpeningTitle'

export type OpeningForegroundProps = {
  onEnter: () => void
  leaving: boolean
  soundAvailable: boolean
  soundOn: boolean
  onToggleSound: () => void
}

/**
 * The cinematic foreground: masthead, title block, CTA and footer caption.
 * Content sits low and left on desktop, centred on mobile, over the scrim.
 */
export function OpeningForeground({
  onEnter,
  leaving,
  soundAvailable,
  soundOn,
  onToggleSound,
}: OpeningForegroundProps) {
  return (
    <div className="relative z-20 flex min-h-dvh flex-col">
      <header className="container-page flex items-center justify-between gap-4 pt-5 sm:pt-8">
        <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
          chapter one · the gate
        </p>

        {soundAvailable ? (
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
            className="inline-flex items-center gap-2 border border-border/70 px-2.5 py-1.5 font-pixel text-pixel-2xs text-text-muted uppercase transition-colors duration-150 hover:border-primary/60 hover:text-secondary focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            {soundOn ? (
              <Volume2 aria-hidden="true" className="size-3" />
            ) : (
              <VolumeX aria-hidden="true" className="size-3" />
            )}
            {soundOn ? 'sound on' : 'sound off'}
          </button>
        ) : (
          <span className="font-pixel text-pixel-2xs text-text-subtle/70 uppercase">
            nightfall
          </span>
        )}
      </header>

      <div className="flex flex-1 items-end">
        <div className="container-page pb-8 sm:pb-12 lg:pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerChildren(0.12, 0.55)}
            className="max-w-2xl text-center sm:text-left"
          >
            <motion.p
              variants={fadeUp}
              className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase"
            >
              a little world, waiting
            </motion.p>

            <motion.div variants={fadeUp} className="mt-4 sm:mt-5">
              <OpeningTitle />
            </motion.div>

            <motion.p
              id="opening-subtitle"
              variants={fadeUp}
              className="type-lede mx-auto mt-4 max-w-md text-text-muted sm:mx-0 sm:mt-5"
            >
              A little journey, made with you in mind.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-col items-center gap-4 sm:mt-8 sm:flex-row"
            >
              <PixelButton
                size="lg"
                onClick={onEnter}
                disabled={leaving}
                aria-describedby="opening-subtitle"
                className="w-full sm:w-auto"
              >
                {leaving ? 'Opening the gate…' : 'Enter This Little World'}
                <ArrowRight aria-hidden="true" className="size-4" />
              </PixelButton>
              <p className="type-caption max-w-[15rem] text-text-subtle">
                No hurry. The night is patient.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <footer className="container-page flex items-center justify-between gap-3 pb-5 sm:pb-7">
        <p className="type-caption text-text-subtle/80">
          Best with the lights low.
        </p>
        <p className="font-pixel text-pixel-2xs text-text-subtle/60 uppercase">
          made for one person
        </p>
      </footer>
    </div>
  )
}
