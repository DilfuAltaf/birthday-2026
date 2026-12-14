/**
 * Find the Secret Letter — garden object data.
 *
 * Seven inspectable objects are placed over the garden background with
 * percentage coordinates, so the same arrangement works on a narrow
 * portrait phone and a wide desktop. The envelope hides behind exactly
 * one object per playthrough (chosen once when the scene mounts — see
 * useFindLetterGame); every other object answers with gentle flavour.
 */

export type GardenObjectId =
  | 'flower-pot'
  | 'lantern'
  | 'bench'
  | 'bush'
  | 'mailbox'
  | 'sign'
  | 'stone'

/** Objects that can plausibly conceal an envelope. */
export type HideSpotId = 'flower-pot' | 'bench' | 'mailbox'

export const HIDE_SPOTS: HideSpotId[] = ['flower-pot', 'bench', 'mailbox']

export type GardenObjectDefinition = {
  id: GardenObjectId
  /** Short name used in accessible labels, e.g. "the wooden bench". */
  name: string
  left: string
  top: string
  /** Wider tap/visual treatment for the centrepiece bench. */
  featured?: boolean
  /** Contextual reply when this object does not hold the letter. */
  emptyFeedback: string
  /** Reply when the envelope is revealed from this object. Candidates only. */
  foundFeedback?: string
}

/**
 * Objects sit in the portrait-safe centre band of the play field.
 * Left/right percentages keep a 72px tap target on screen at 360px wide:
 * the innermost centre is 13% (~47px), so half a target (36px) plus drift
 * never clips.
 */
export const GARDEN_OBJECTS: GardenObjectDefinition[] = [
  {
    id: 'sign',
    name: 'the garden sign',
    left: '14%',
    top: '30%',
    emptyFeedback:
      'The sign reads: “the garden keeps its secrets well.” Cheeky — but no letter here.',
  },
  {
    id: 'lantern',
    name: 'the lantern',
    left: '31%',
    top: '44%',
    emptyFeedback:
      'Warm lamplight and a couple of sleepy moths. Nothing tucked inside.',
  },
  {
    id: 'bench',
    name: 'the wooden bench',
    left: '50%',
    top: '52%',
    featured: true,
    emptyFeedback:
      'A quiet seat for moonlight. Nothing here but cool night air.',
    foundFeedback:
      'Tucked just beneath the bench — a little cream envelope!',
  },
  {
    id: 'mailbox',
    name: 'the little mailbox',
    left: '69%',
    top: '40%',
    emptyFeedback:
      'Empty, except for one dried petal caught in the corner.',
    foundFeedback:
      'Slipped inside the mailbox — a little cream envelope!',
  },
  {
    id: 'flower-pot',
    name: 'the flower pot',
    left: '19%',
    top: '70%',
    emptyFeedback:
      'Just soil, rain and blooms. Pretty — but no letter hiding here.',
    foundFeedback:
      'Something cream is tucked behind the flower pot — a little envelope!',
  },
  {
    id: 'bush',
    name: 'the bush',
    left: '83%',
    top: '62%',
    emptyFeedback:
      'The leaves rustle… only a sleepy bird, settling in for the night.',
  },
  {
    id: 'stone',
    name: 'the stepping stone',
    left: '62%',
    top: '76%',
    emptyFeedback:
      'A smooth moonlit stone. Best left where it is — something might be sleeping underneath.',
  },
]

/** Where the revealed envelope appears, per hiding spot. */
export const ENVELOPE_POSITIONS: Record<HideSpotId, { left: string; top: string }> = {
  'flower-pot': { left: '30%', top: '80%' },
  bench: { left: '61%', top: '63%' },
  mailbox: { left: '79%', top: '52%' },
}

/** Gentle regional nudge shown after a few empty-handed checks. */
export const HINTS: Record<HideSpotId, string> = {
  'flower-pot':
    'Hint: something cream-coloured is tucked away on the left side of the garden…',
  bench: 'Hint: look low, right in the middle of the garden…',
  mailbox: 'Hint: try the right-hand side of the garden…',
}

export const INITIAL_FEEDBACK =
  'Tap an object in the garden to take a peek.'
