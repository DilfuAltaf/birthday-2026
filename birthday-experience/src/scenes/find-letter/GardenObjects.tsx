import { cn } from '../../lib/cn'
import { GARDEN_OBJECTS } from './objects'
import type { GardenObjectId, HideSpotId } from './objects'
import { InteractiveGardenObject } from './InteractiveGardenObject'
import { HiddenEnvelope } from './HiddenEnvelope'

export type GardenObjectsProps = {
  inspectedIds: ReadonlySet<GardenObjectId>
  interactive: boolean
  /** Set once the hiding spot has been inspected; renders the envelope. */
  foundSpot: HideSpotId | null
  onInspect: (id: GardenObjectId) => void
  onOpenEnvelope: () => void
}

/**
 * The inspectable garden: seven objects placed over the background.
 * When the envelope is revealed the objects retire to scenery
 * (pointer-events off, hidden from assistive tech) and the envelope
 * button takes over the interaction.
 */
export function GardenObjects({
  inspectedIds,
  interactive,
  foundSpot,
  onInspect,
  onOpenEnvelope,
}: GardenObjectsProps) {
  const envelopeRevealed = foundSpot !== null

  return (
    <div
      aria-hidden={envelopeRevealed}
      className={cn('absolute inset-0', envelopeRevealed && 'pointer-events-none')}
    >
      {GARDEN_OBJECTS.map((definition, index) => (
        <InteractiveGardenObject
          key={definition.id}
          definition={definition}
          inspected={inspectedIds.has(definition.id)}
          interactive={interactive && !envelopeRevealed}
          entranceDelay={index * 0.07}
          onInspect={onInspect}
        />
      ))}

      {foundSpot ? (
        <HiddenEnvelope spot={foundSpot} onOpen={onOpenEnvelope} />
      ) : null}
    </div>
  )
}
