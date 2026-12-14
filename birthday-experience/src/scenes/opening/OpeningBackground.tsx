import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { cn } from '../../lib/cn'
import { EASE_CINEMATIC } from '../../lib/motion'
import {
  ForegroundLayer,
  GardenLayer,
  HorizonLayer,
  SkyLayer,
} from './OpeningArtwork'

/**
 * Four registered SVG layers at increasing parallax depth.
 * Pointer parallax is mouse-only, spring-smoothed, and disabled for
 * prefers-reduced-motion. The layers also compose for portrait crops.
 */
export function OpeningBackground({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 42, damping: 22, mass: 0.9 })
  const smoothY = useSpring(pointerY, { stiffness: 42, damping: 22, mass: 0.9 })

  useEffect(() => {
    if (prefersReducedMotion) return

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [pointerX, pointerY, prefersReducedMotion])

  const skyX = useTransform(smoothX, [-1, 1], [2, -2])
  const skyY = useTransform(smoothY, [-1, 1], [1.5, -1.5])
  const horizonX = useTransform(smoothX, [-1, 1], [5, -5])
  const horizonY = useTransform(smoothY, [-1, 1], [3.5, -3.5])
  const gardenX = useTransform(smoothX, [-1, 1], [9, -9])
  const gardenY = useTransform(smoothY, [-1, 1], [5.5, -5.5])
  const foregroundX = useTransform(smoothX, [-1, 1], [13, -13])
  const foregroundY = useTransform(smoothY, [-1, 1], [8, -8])

  return (
    <div
      aria-hidden="true"
      className={cn(
        'opening-scene pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      <div className="opening-sky absolute inset-0" />

      <motion.div
        className="absolute -inset-4"
        style={{ x: skyX, y: skyY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: EASE_CINEMATIC }}
      >
        <SkyLayer />
      </motion.div>

      <motion.div
        className="absolute -inset-4"
        style={{ x: horizonX, y: horizonY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.15, ease: EASE_CINEMATIC }}
      >
        <HorizonLayer />
      </motion.div>

      <motion.div
        className="absolute -inset-4"
        style={{ x: gardenX, y: gardenY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.3, ease: EASE_CINEMATIC }}
      >
        <GardenLayer />
      </motion.div>

      <motion.div
        className="absolute -inset-4"
        style={{ x: foregroundX, y: foregroundY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.45, ease: EASE_CINEMATIC }}
      >
        <ForegroundLayer />
      </motion.div>
    </div>
  )
}
