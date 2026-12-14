import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export type LetterZoomTransitionProps = {
  /** Reduced-motion visitors get a shorter hold and quicker fade. */
  reduced: boolean
  /** Called once the paper overlay has faded away and unmounted. */
  onDone: () => void
}

/**
 * Full-viewport sheet of letter paper that bridges the hand-off from
 * the opened letter to the quiz. It mounts (App-level, so it survives
 * the scene change) at the moment the zoomed letter fills the frame,
 * holds while the quiz scene swaps in underneath, then dissolves to
 * reveal the diary page — no dark gap, no white flash.
 */
export function LetterZoomTransition({ reduced, onDone }: LetterZoomTransitionProps) {
  const [fading, setFading] = useState(false)
  const doneRef = useRef(false)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), reduced ? 350 : 950)
    const doneTimer = window.setTimeout(
      () => {
        if (doneRef.current) return
        doneRef.current = true
        onDoneRef.current()
      },
      reduced ? 850 : 1850,
    )
    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(doneTimer)
    }
  }, [reduced])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{
        backgroundColor: '#f3e5d5',
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgb(255 248 242 / 0.55), transparent 62%), repeating-linear-gradient(0deg, rgb(184 111 131 / 0.05) 0 2px, transparent 2px 26px)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{
        duration: fading ? (reduced ? 0.45 : 0.85) : reduced ? 0.18 : 0.3,
        ease: 'easeInOut',
      }}
    />
  )
}
