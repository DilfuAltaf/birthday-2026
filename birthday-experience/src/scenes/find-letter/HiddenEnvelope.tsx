import { motion, useReducedMotion } from 'framer-motion'
import { EASE_POP } from '../../lib/motion'
import type { HideSpotId } from './objects'
import { ENVELOPE_POSITIONS } from './objects'

export type HiddenEnvelopeProps = {
  /** Hiding spot the envelope was revealed from — decides where it sits. */
  spot: HideSpotId
  onOpen: () => void
}

/**
 * The revealed envelope: a cream pixel envelope with a dusty-pink seal,
 * gently bobbing with a soft discovery glow so it reads as "the thing"
 * without shouting. It is a real button — Enter/Space opens it too.
 */
export function HiddenEnvelope({ spot, onOpen }: HiddenEnvelopeProps) {
  const prefersReducedMotion = useReducedMotion()
  const position = ENVELOPE_POSITIONS[spot]

  return (
    <motion.div
      className="pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: position.left, top: position.top }}
      initial={{ opacity: 0, scale: 0.5, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_POP }}
    >
      <motion.button
        id="hidden-envelope"
        type="button"
        aria-label="Open the little letter you found"
        onClick={onOpen}
        whileHover={{ scale: 1.08, rotate: -2 }}
        whileTap={{ scale: 0.92 }}
        animate={prefersReducedMotion ? { y: 0 } : { y: [0, -6, 0] }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
        }
        className="group relative flex size-[4.5rem] touch-manipulation items-center justify-center focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:size-20"
      >
        <span
          aria-hidden="true"
          className="absolute size-20 bg-[radial-gradient(circle,rgb(243_229_213/0.45),transparent_70%)] opacity-80 transition-opacity duration-200 group-hover:opacity-100 sm:size-24"
        />
        <svg
          viewBox="0 0 28 20"
          aria-hidden="true"
          focusable="false"
          shapeRendering="crispEdges"
          className="image-pixelated relative h-10 w-14 transition-transform duration-150 group-hover:scale-110 group-focus-visible:scale-110 sm:h-12 sm:w-16"
          style={{ filter: 'drop-shadow(3px 3px 0 rgb(20 10 23 / 0.85))' }}
        >
          <rect x={2} y={3} width={24} height={14} className="fill-cream" />
          <rect x={2} y={3} width={24} height={1} className="fill-dark-burgundy" opacity={0.35} />
          <path d="M2 3 H26 L14 12 Z" className="fill-soft-pink" />
          <rect x={12} y={10} width={4} height={4} className="fill-dusty-pink" />
          <rect x={13} y={11} width={2} height={2} className="fill-cream" />
          <rect x={2} y={16} width={24} height={1} className="fill-dark-burgundy" opacity={0.35} />
        </svg>
      </motion.button>
    </motion.div>
  )
}
