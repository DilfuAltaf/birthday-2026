import { useCallback, useMemo, useState } from 'react'
import {
  GARDEN_OBJECTS,
  HIDE_SPOTS,
  HINTS,
  INITIAL_FEEDBACK,
} from './objects'
import { playFoundChime, playObjectClick, playPaperOpen, playPop } from '../../lib/sfx'
import type { GardenObjectId, HideSpotId } from './objects'

export type FindLetterPhase = 'intro' | 'exploring' | 'letter-found' | 'letter-opened'

export type Feedback = {
  /** Increments on every inspection so repeat clicks re-animate. */
  sequence: number
  text: string
  kind: 'hint' | 'empty' | 'found'
}

const HINT_AFTER_CHECKS = 3

function pickHidingSpot(): HideSpotId {
  return HIDE_SPOTS[Math.floor(Math.random() * HIDE_SPOTS.length)]
}

/**
 * All Find the Secret Letter game logic, presentation-free.
 *
 * The hiding spot is chosen exactly once per mount (one playthrough) and
 * never changes mid-game. Inspecting objects is never punished: wrong
 * spots answer with flavour, the checked count only drives a gentle hint.
 */
export function useFindLetterGame() {
  const [phase, setPhase] = useState<FindLetterPhase>('intro')
  const [hidingSpot] = useState<HideSpotId>(pickHidingSpot)
  const [inspectedIds, setInspectedIds] = useState<ReadonlySet<GardenObjectId>>(
    () => new Set<GardenObjectId>(),
  )
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  const inspectedCount = inspectedIds.size

  const hint = useMemo(() => {
    if (phase !== 'exploring') return null
    if (inspectedCount < HINT_AFTER_CHECKS) return null
    return HINTS[hidingSpot]
  }, [phase, inspectedCount, hidingSpot])

  const startExploring = useCallback(() => {
    if (phase !== 'intro') return
    playPop(0.9)
    setFeedback({ sequence: 0, text: INITIAL_FEEDBACK, kind: 'hint' })
    setPhase('exploring')
  }, [phase])

  const inspectObject = useCallback(
    (id: GardenObjectId) => {
      if (phase !== 'exploring') return

      const definition = GARDEN_OBJECTS.find((object) => object.id === id)
      if (!definition) return

      playObjectClick(id)

      setInspectedIds((current) => {
        const next = new Set(current)
        next.add(id)
        return next
      })

      if (id === hidingSpot) {
        playFoundChime()
        setFeedback({
          sequence: Date.now(),
          text: definition.foundFeedback ?? 'You found the little envelope!',
          kind: 'found',
        })
        setPhase('letter-found')
        return
      }

      setFeedback({
        sequence: Date.now(),
        text: definition.emptyFeedback,
        kind: 'empty',
      })
    },
    [phase, hidingSpot],
  )

  const openEnvelope = useCallback(() => {
    playPaperOpen()
    setPhase((current) => (current === 'letter-found' ? 'letter-opened' : current))
  }, [])

  return {
    phase,
    hidingSpot,
    inspectedIds,
    inspectedCount,
    feedback,
    hint,
    startExploring,
    inspectObject,
    openEnvelope,
  }
}
