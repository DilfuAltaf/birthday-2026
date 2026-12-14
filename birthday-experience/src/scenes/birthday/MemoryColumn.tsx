import { cn } from '../../lib/cn'
import { MemoryCard } from './MemoryCard'
import { PixelSeparator } from './PixelDecorations'
import type { WallMemory } from './birthdayData'

export type MemoryColumnProps = {
  memories: readonly WallMemory[]
  /** Loop length for this column — larger means slower. */
  durationSeconds: number
  /** Negative delay so the column starts part-way through its loop. */
  delaySeconds: number
}

const offsetClass = ['self-start w-[92%]', 'self-center w-full', 'self-end w-[88%]'] as const

/**
 * One independently scrolling wall column. The same ordered list is
 * rendered twice inside the track; the CSS animation translates the
 * track by exactly one copy height (-50% -> 0, moving downward), so
 * the loop resets onto an identical frame with no jump or gap.
 * Both copies are decorative background, hidden from assistive tech
 * by the wall container.
 */
export function MemoryColumn({ memories, durationSeconds, delaySeconds }: MemoryColumnProps) {
  return (
    <div className="mem-wall-column h-full overflow-hidden">
      <div
        className="mem-wall-track will-change-transform"
        style={{
          animationDuration: `${durationSeconds}s`,
          animationDelay: `${delaySeconds}s`,
        }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="mem-wall-copy" aria-hidden={copy === 1}>
            {memories.map((memory, index) => (
              <div key={memory.id} className={cn(offsetClass[index % offsetClass.length])}>
                <MemoryCard memory={memory} />
                {memory.decor ? (
                  <div className="pt-3">
                    <PixelSeparator kind={memory.decor} index={index} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
