/**
 * Birthday memories — centralized, editable asset data.
 *
 * No real photographs or videos are bundled yet, and none are
 * invented: every entry below starts life as a clearly labelled
 * placeholder frame. To make an entry real, drop the file into
 * `public/images/memories/` (or `public/videos/memories/` for a
 * clip) and point the entry at it, e.g.:
 *
 *   {
 *     id: 'wall-01',
 *     imageSrc: '/images/memories/wall-01.webp',
 *     imageAlt: 'A real caption written by you',
 *     aspect: 'portrait',
 *     tone: 'rose',
 *     decor: 'heart',
 *   }
 *
 * Wall entries may carry `videoSrc` (+ optional `posterSrc` /
 * `imageSrc` fallback) instead of `imageSrc`; the wall renders a
 * muted, looping, autoplaying clip and falls back to the poster or
 * placeholder frame if playback fails.
 *
 * `WALL_COLUMNS` holds the four independently arranged background
 * columns (3+2+2+2 entries, 9 total). `WALL_COLUMN_MOTION` gives every column
 * a different loop duration (speed) and negative animation delay
 * (starting offset), so the wall never moves in lockstep.
 */

export type MemoryAspect = 'portrait' | 'tall' | 'square' | 'wide'

export type PixelDecorKind = 'heart' | 'flower' | 'star' | 'butterfly' | 'steps' | 'tiles'

export type PlaceholderTone = 'rose' | 'plum' | 'cream' | 'pink'

export type WallMemory = {
  id: string
  /** Photo path under `public/images/memories/`, or undefined for a placeholder frame. */
  imageSrc?: string
  /** Short looping clip under `public/videos/memories/`. Takes precedence over `imageSrc`. */
  videoSrc?: string
  /** Poster/fallback still shown if the clip cannot play. */
  posterSrc?: string
  imageAlt: string
  aspect: MemoryAspect
  /** Palette used while the entry is still a placeholder frame. */
  tone: PlaceholderTone
  /** Pixel-art decoration rendered in the gap after this card, when set. */
  decor?: PixelDecorKind
}

export type GalleryMemory = {
  id: string
  /** Photo path under `public/images/memories/`, or undefined for a placeholder frame. */
  imageSrc?: string
  imageAlt: string
  title: string
  /** Optional caption. Empty string renders no caption line. */
  caption: string
  aspect: MemoryAspect
  tone: PlaceholderTone
}

/** Four background columns, each independently arranged (3+2+2+2 entries, 9 total). */
export const WALL_COLUMNS: readonly (readonly WallMemory[])[] = [
  [
    { id: 'wall-01', imageSrc: '/images/memories/852584434_1103227159080502_6839043017315524431_n.jpg', imageAlt: 'Memory photo 1', aspect: 'portrait', tone: 'rose', decor: 'heart' },
    { id: 'wall-02', imageSrc: '/images/memories/ssstik.io_1797039614249.webp', imageAlt: 'Memory photo 2', aspect: 'tall', tone: 'cream', decor: 'flower' },
    { id: 'wall-03', imageSrc: '/images/memories/ssstik.io_1797231633704.webp', imageAlt: 'Memory photo 3', aspect: 'square', tone: 'plum', decor: 'steps' },
  ],
  [
    { id: 'wall-04', imageSrc: '/images/memories/ssstik.io_1797231636181.webp', imageAlt: 'Memory photo 4', aspect: 'square', tone: 'pink', decor: 'star' },
    { id: 'wall-05', imageSrc: '/images/memories/ssstik.io_1797231641875.webp', imageAlt: 'Memory photo 5', aspect: 'portrait', tone: 'cream', decor: 'butterfly' },
  ],
  [
    { id: 'wall-06', imageSrc: '/images/memories/ssstik.io_1797231684326.webp', imageAlt: 'Memory photo 6', aspect: 'tall', tone: 'plum', decor: 'butterfly' },
    { id: 'wall-07', imageSrc: '/images/memories/ssstik.io_1797231695184.webp', imageAlt: 'Memory photo 7', aspect: 'wide', tone: 'cream', decor: 'steps' },
  ],
  [
    { id: 'wall-08', imageSrc: '/images/memories/ssstik.io_1797231822165.webp', imageAlt: 'Memory photo 8', aspect: 'portrait', tone: 'cream', decor: 'flower' },
    { id: 'wall-09', imageSrc: '/images/memories/ssstik.io_1797231826046.webp', imageAlt: 'Memory photo 9', aspect: 'square', tone: 'plum', decor: 'star' },
  ],
]

/**
 * Per-column loop behaviour. Durations differ (speed) and delays are
 * negative (each column starts part-way through its loop), so the
 * four columns are never in sync and there is no visible reset.
 * Durations scale with each copy's height (column 1 carries 3
 * entries, the rest 2), so the scroll speed stays roughly the
 * same in every column.
 */
export const WALL_COLUMN_MOTION: readonly {
  durationSeconds: number
  delaySeconds: number
}[] = [
  { durationSeconds: 24, delaySeconds: 0 },
  { durationSeconds: 13, delaySeconds: -5 },
  { durationSeconds: 18, delaySeconds: -10 },
  { durationSeconds: 15, delaySeconds: -3 },
]

/** The 12 larger, separately curated photos for the main gallery. */
export const GALLERY_MEMORIES: readonly GalleryMemory[] = [
  {
    id: 'gallery-01',
    imageAlt: 'Gallery memory placeholder 1',
    title: 'Memory 01',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'portrait',
    tone: 'rose',
  },
  {
    id: 'gallery-02',
    imageAlt: 'Gallery memory placeholder 2',
    title: 'Memory 02',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'wide',
    tone: 'plum',
  },
  {
    id: 'gallery-03',
    imageAlt: 'Gallery memory placeholder 3',
    title: 'Memory 03',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'square',
    tone: 'cream',
  },
  {
    id: 'gallery-04',
    imageAlt: 'Gallery memory placeholder 4',
    title: 'Memory 04',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'square',
    tone: 'pink',
  },
  {
    id: 'gallery-05',
    imageAlt: 'Gallery memory placeholder 5',
    title: 'Memory 05',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'tall',
    tone: 'rose',
  },
  {
    id: 'gallery-06',
    imageAlt: 'Gallery memory placeholder 6',
    title: 'Memory 06',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'portrait',
    tone: 'cream',
  },
  {
    id: 'gallery-07',
    imageAlt: 'Gallery memory placeholder 7',
    title: 'Memory 07',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'wide',
    tone: 'pink',
  },
  {
    id: 'gallery-08',
    imageAlt: 'Gallery memory placeholder 8',
    title: 'Memory 08',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'portrait',
    tone: 'plum',
  },
  {
    id: 'gallery-09',
    imageAlt: 'Gallery memory placeholder 9',
    title: 'Memory 09',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'square',
    tone: 'rose',
  },
  {
    id: 'gallery-10',
    imageAlt: 'Gallery memory placeholder 10',
    title: 'Memory 10',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'tall',
    tone: 'cream',
  },
  {
    id: 'gallery-11',
    imageAlt: 'Gallery memory placeholder 11',
    title: 'Memory 11',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'portrait',
    tone: 'pink',
  },
  {
    id: 'gallery-12',
    imageAlt: 'Gallery memory placeholder 12',
    title: 'Memory 12',
    caption: 'Your photo and a few words about it go here.',
    aspect: 'wide',
    tone: 'plum',
  },
]
