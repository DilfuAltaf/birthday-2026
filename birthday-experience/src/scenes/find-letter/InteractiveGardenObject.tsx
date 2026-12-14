import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '../../lib/cn'
import { EASE_CINEMATIC, EASE_SOFT } from '../../lib/motion'
import type { GardenObjectDefinition, GardenObjectId } from './objects'

/*
 * Pixel sprites for the seven garden objects, drawn on a 28x22 grid in
 * design-token fills only. Each sprite is decoration inside a real
 * <button>; the button carries the accessible name and the tap target.
 */

function GardenObjectArt({ id, className }: { id: GardenObjectId; className?: string }) {
  return (
    <svg
      viewBox="0 0 28 22"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      className={cn('image-pixelated', className)}
      style={{ filter: 'drop-shadow(2px 2px 0 rgb(20 10 23 / 0.7))' }}
    >
      {id === 'flower-pot' && (
        <g>
          <rect x={9} y={8} width={1} height={4} className="fill-raised-burgundy" />
          <rect x={14} y={6} width={1} height={6} className="fill-raised-burgundy" />
          <rect x={19} y={9} width={1} height={3} className="fill-raised-burgundy" />
          <rect x={7} y={9} width={3} height={1} className="fill-deep-burgundy" />
          <rect x={16} y={10} width={3} height={1} className="fill-deep-burgundy" />
          <rect x={7} y={5} width={5} height={3} className="fill-soft-pink" />
          <rect x={9} y={6} width={1} height={1} className="fill-cream" />
          <rect x={12} y={3} width={5} height={3} className="fill-cream" />
          <rect x={14} y={4} width={1} height={1} className="fill-dusty-pink" />
          <rect x={17} y={7} width={5} height={3} className="fill-dusty-pink" />
          <rect x={8} y={12} width={12} height={1} className="fill-dark-burgundy" />
          <rect x={6} y={13} width={16} height={3} className="fill-soft-pink" />
          <rect x={8} y={16} width={12} height={5} className="fill-dusty-pink" />
          <rect x={8} y={19} width={12} height={2} className="fill-primary-active" />
          <rect x={10} y={17} width={2} height={2} className="fill-soft-pink" opacity={0.7} />
        </g>
      )}

      {id === 'lantern' && (
        <g>
          <rect x={5} y={7} width={2} height={13} className="fill-dark-burgundy" />
          <rect x={2} y={20} width={8} height={2} className="fill-dark-burgundy" />
          <rect x={5} y={6} width={15} height={1} className="fill-dark-burgundy" />
          <rect x={17} y={7} width={1} height={2} className="fill-dark-burgundy" />
          <rect x={13} y={9} width={9} height={1} className="fill-dark-burgundy" />
          <rect x={14} y={10} width={7} height={7} className="fill-soft-pink" />
          <rect x={14} y={10} width={1} height={7} className="fill-dusty-pink" opacity={0.6} />
          <rect x={20} y={10} width={1} height={7} className="fill-dusty-pink" opacity={0.6} />
          <rect x={16} y={12} width={3} height={3} className="fill-cream" />
          <rect x={13} y={17} width={9} height={1} className="fill-dark-burgundy" />
        </g>
      )}

      {id === 'bench' && (
        <g>
          <rect x={5} y={5} width={2} height={11} className="fill-dark-burgundy" />
          <rect x={21} y={5} width={2} height={11} className="fill-dark-burgundy" />
          <rect x={3} y={5} width={22} height={2} className="fill-raised-burgundy" />
          <rect x={3} y={5} width={22} height={1} className="fill-soft-pink" opacity={0.55} />
          <rect x={3} y={9} width={22} height={2} className="fill-deep-burgundy" />
          <rect x={13} y={7} width={2} height={8} className="fill-dark-burgundy" />
          <rect x={2} y={15} width={24} height={2} className="fill-deep-burgundy" />
          <rect x={2} y={15} width={24} height={1} className="fill-cream" opacity={0.35} />
          <rect x={5} y={17} width={2} height={4} className="fill-dark-burgundy" />
          <rect x={21} y={17} width={2} height={4} className="fill-dark-burgundy" />
        </g>
      )}

      {id === 'bush' && (
        <g>
          <rect x={3} y={13} width={22} height={7} className="fill-dark-burgundy" />
          <rect x={6} y={9} width={16} height={5} className="fill-deep-burgundy" />
          <rect x={10} y={6} width={9} height={3} className="fill-raised-burgundy" />
          <rect x={10} y={6} width={9} height={1} className="fill-soft-pink" opacity={0.55} />
          <rect x={7} y={10} width={5} height={1} className="fill-soft-pink" opacity={0.5} />
          <rect x={8} y={12} width={2} height={2} className="fill-soft-pink" />
          <rect x={17} y={8} width={2} height={2} className="fill-dusty-pink" />
          <rect x={20} y={14} width={2} height={2} className="fill-soft-pink" />
          <rect x={12} y={16} width={2} height={2} className="fill-cream" />
        </g>
      )}

      {id === 'mailbox' && (
        <g>
          <rect x={13} y={15} width={2} height={5} className="fill-dark-burgundy" />
          <rect x={10} y={20} width={8} height={2} className="fill-dark-burgundy" />
          <rect x={6} y={7} width={16} height={8} className="fill-raised-burgundy" />
          <rect x={4} y={5} width={20} height={2} className="fill-deep-burgundy" />
          <rect x={6} y={4} width={16} height={1} className="fill-soft-pink" opacity={0.5} />
          <rect x={9} y={9} width={10} height={5} className="fill-soft-pink" />
          <rect x={11} y={10} width={6} height={3} className="fill-dusty-pink" opacity={0.55} />
          <rect x={12} y={11} width={4} height={1} className="fill-cream" />
          <rect x={22} y={5} width={1} height={6} className="fill-dark-burgundy" />
          <rect x={22} y={3} width={5} height={3} className="fill-dusty-pink" />
        </g>
      )}

      {id === 'sign' && (
        <g>
          <rect x={13} y={11} width={2} height={10} className="fill-dark-burgundy" />
          <rect x={3} y={4} width={20} height={8} className="fill-deep-burgundy" />
          <rect x={23} y={6} width={2} height={4} className="fill-deep-burgundy" />
          <rect x={25} y={7} width={1} height={2} className="fill-deep-burgundy" />
          <rect x={3} y={4} width={20} height={1} className="fill-cream" opacity={0.4} />
          <rect x={6} y={6} width={9} height={1} className="fill-cream" opacity={0.85} />
          <rect x={6} y={8} width={14} height={1} className="fill-soft-pink" opacity={0.8} />
          <rect x={6} y={10} width={6} height={1} className="fill-cream" opacity={0.5} />
          <rect x={4} y={5} width={1} height={1} className="fill-cream" />
          <rect x={21} y={5} width={1} height={1} className="fill-cream" />
        </g>
      )}

      {id === 'stone' && (
        <g>
          <rect x={4} y={19} width={20} height={2} className="fill-dark-burgundy" opacity={0.6} />
          <rect x={24} y={13} width={1} height={2} className="fill-raised-burgundy" />
          <rect x={23} y={11} width={3} height={2} className="fill-soft-pink" />
          <rect x={6} y={14} width={16} height={5} className="fill-raised-burgundy" />
          <rect x={9} y={10} width={11} height={4} className="fill-deep-burgundy" />
          <rect x={9} y={10} width={11} height={1} className="fill-cream" opacity={0.5} />
          <rect x={10} y={11} width={6} height={1} className="fill-soft-pink" opacity={0.65} />
          <rect x={17} y={14} width={5} height={4} className="fill-dark-burgundy" opacity={0.8} />
          <rect x={4} y={15} width={1} height={4} className="fill-raised-burgundy" />
        </g>
      )}
    </svg>
  )
}

export { GardenObjectArt }

export type InteractiveGardenObjectProps = {
  definition: GardenObjectDefinition
  inspected: boolean
  interactive: boolean
  entranceDelay?: number
  onInspect: (id: GardenObjectId) => void
}

/**
 * One inspectable garden object: a real button larger than its sprite, so
 * the tap target stays generous on mobile while the art stays small and
 * blends into the scene. Inspected objects keep a tiny cream check so a
 * visitor can see at a glance where they have already peeked.
 */
export function InteractiveGardenObject({
  definition,
  inspected,
  interactive,
  entranceDelay = 0,
  onInspect,
}: InteractiveGardenObjectProps) {
  const { id, name, left, top, featured } = definition

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left, top }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: entranceDelay, ease: EASE_CINEMATIC }}
      >
        <motion.button
          id={`garden-object-${id}`}
          type="button"
          disabled={!interactive}
          aria-label={
            inspected
              ? `Inspect ${name} again (already checked)`
              : `Inspect ${name}`
          }
          onClick={() => onInspect(id)}
          whileHover={interactive ? { scale: 1.07, y: -3, rotate: -1 } : undefined}
          whileTap={interactive ? { scale: 0.93 } : undefined}
          transition={{ duration: 0.18, ease: EASE_SOFT }}
          className={cn(
            'group relative flex touch-manipulation items-center justify-center focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
            featured ? 'size-24 sm:size-28' : 'size-[4.5rem] sm:size-20',
          )}
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1/2 h-2 w-2/3 -translate-x-1/2 rounded-full bg-dark-burgundy/60 blur-[2px]"
          />
          <span
            aria-hidden="true"
            className={cn(
              'absolute size-16 bg-[radial-gradient(circle,rgb(233_183_197/0.3),transparent_70%)] transition-opacity duration-200',
              id === 'lantern'
                ? 'opacity-70'
                : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100',
            )}
          />
          <GardenObjectArt
            id={id}
            className={cn(
              'relative h-full w-full p-1.5 transition-[transform,opacity] duration-200 group-hover:scale-[1.04]',
              inspected && 'opacity-80',
            )}
          />
          {inspected ? (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center border border-dark-burgundy/30 bg-cream text-dark-burgundy shadow-pixel-sm"
            >
              <Check aria-hidden="true" className="size-3" strokeWidth={3.5} />
            </span>
          ) : null}
        </motion.button>
      </motion.div>
    </div>
  )
}
