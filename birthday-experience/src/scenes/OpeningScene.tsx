import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE_CINEMATIC } from '../lib/motion'
import { playPop } from '../lib/sfx'
import { OpeningBackground } from './opening/OpeningBackground'
import { OpeningEffects } from './opening/OpeningEffects'
import { OpeningForeground } from './opening/OpeningForeground'
import './opening/opening.css'

export type OpeningSceneProps = {
  onEnter: () => void
  /**
   * Optional ambient loop. Nothing is bundled yet, so the sound control stays
   * hidden. If a track is supplied it is created lazily and only played from
   * the visitor's explicit click — never on mount.
   */
  ambientAudioSrc?: string
}

export function OpeningScene({ onEnter, ambientAudioSrc }: OpeningSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      audioRef.current?.pause()
    }
  }, [])

  const handleToggleSound = () => {
    if (!ambientAudioSrc) return

    let audio = audioRef.current
    if (!audio) {
      audio = new Audio(ambientAudioSrc)
      audio.loop = true
      audio.volume = 0.32
      audioRef.current = audio
    }

    if (soundOn) {
      audio.pause()
      setSoundOn(false)
      return
    }

    void audio
      .play()
      .then(() => setSoundOn(true))
      .catch(() => setSoundOn(false))
  }

  const handleEnter = () => {
    if (leaving) return
    playPop(0.85)
    setLeaving(true)
    timerRef.current = window.setTimeout(
      onEnter,
      prefersReducedMotion ? 260 : 1250,
    )
  }

  return (
    <motion.main
      className="relative isolate min-h-dvh overflow-x-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
    >
      <OpeningBackground />
      <OpeningEffects />

      <OpeningForeground
        onEnter={handleEnter}
        leaving={leaving}
        soundAvailable={Boolean(ambientAudioSrc)}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
      />

      <p role="status" aria-live="polite" className="sr-only">
        {leaving ? 'Entering the little world.' : ''}
      </p>

      <AnimatePresence>
        {leaving ? (
          <motion.div
            key="opening-transition"
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
          >
            <div className="absolute inset-0 bg-background/95" />
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(233,183,197,0.32),transparent_55%)]"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: [0, 0.9, 0.15], scale: [0.7, 1.15, 1.3] }}
              transition={{ duration: 1.25, ease: EASE_CINEMATIC }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="font-pixel text-pixel-xs text-soft-pink/70 uppercase"
              >
                entering the little world…
              </motion.p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.main>
  )
}
