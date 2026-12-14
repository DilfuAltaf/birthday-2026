import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { PixelBadge } from '../../components/ui'
import { EASE_POP } from '../../lib/motion'
import { GARDEN_OBJECTS } from './objects'

export type FindLetterHUDProps = {
  inspectedCount: number
  letterFound: boolean
}

/**
 * Subtle progress tracking: a single badge counting peeked-at spots.
 * The count pops on each new inspection; it is informational only —
 * there is no score and no penalty for checking everything.
 */
export function FindLetterHUD({ inspectedCount, letterFound }: FindLetterHUDProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <PixelBadge
        tone={letterFound ? 'cream' : 'rose'}
        className="w-full justify-center whitespace-nowrap sm:w-auto"
      >
        <Search aria-hidden="true" className="size-3 shrink-0" />
        {letterFound ? (
          <span className="whitespace-nowrap">letter found</span>
        ) : (
          <span className="whitespace-nowrap">
            <motion.span
              key={inspectedCount}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, ease: EASE_POP }}
              className="inline-block"
            >
              {inspectedCount}
            </motion.span>
            {` / ${GARDEN_OBJECTS.length} spots checked`}
          </span>
        )}
      </PixelBadge>
    </div>
  )
}
