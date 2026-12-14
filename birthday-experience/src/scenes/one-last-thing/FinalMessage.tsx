import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { EASE_CINEMATIC } from '../../lib/motion'
import { PixelDecoration } from '../birthday/PixelDecorations'

/**
 * The closing copy, kept beside (never over) the bouquet: eyebrow,
 * heading, emotional message in Cormorant, supporting + closing
 * lines in Inter. Revealed only after the entrance sequence.
 */
export const FinalMessage = forwardRef<HTMLHeadingElement, { revealed: boolean }>(
  function FinalMessage({ revealed }, ref) {
  return (
    <motion.div
      initial={false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
      className="relative text-center lg:text-left"
    >
      <p className="flex items-center justify-center gap-2 font-pixel text-pixel-2xs text-soft-pink/75 uppercase lg:justify-start">
        <PixelDecoration kind="heart" className="h-3 w-4 text-dusty-pink" />
        A little something for you
      </p>

      <h1
        ref={ref}
        tabIndex={-1}
        className="type-display-md mt-4 text-cream focus:outline-none"
        style={{ fontSize: 'clamp(2.4rem, 6vw, 3.75rem)' }}
      >
        One Last <em className="text-secondary italic">Thing.</em>
      </h1>

      <p
        className="type-display-sm mt-5 text-soft-pink"
        style={{ fontSize: 'clamp(1.45rem, 3.2vw, 2rem)' }}
      >
        Some flowers are meant to be given, even from miles away.
      </p>

      <p className="type-body mx-auto mt-4 max-w-md text-warm-white/85 lg:mx-0">
        I wish I could hand these to you in person, but until then, here&rsquo;s a
        little bouquet made just for you.
      </p>

      <p className="type-body mt-6 flex items-start justify-center gap-2.5 text-warm-white/90 lg:justify-start">
        <Heart aria-hidden="true" className="mt-1 size-4 shrink-0 text-dusty-pink" />
        <span>
          Happy Birthday, Marusya. I hope these flowers make your day a little
          brighter.
        </span>
      </p>
    </motion.div>
  )
})
