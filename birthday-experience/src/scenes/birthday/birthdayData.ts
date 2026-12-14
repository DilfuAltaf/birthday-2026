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
 * columns (8 entries each). `WALL_COLUMN_MOTION` gives every column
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

/** Four background columns, each independently arranged (32 entries). */
export const WALL_COLUMNS: readonly (readonly WallMemory[])[] = [
  [
    { id: 'wall-01', imageAlt: 'Memory placeholder 1', aspect: 'portrait', tone: 'rose', decor: 'heart' },
    { id: 'wall-02', imageAlt: 'Memory placeholder 2', aspect: 'square', tone: 'plum' },
    { id: 'wall-03', imageAlt: 'Memory placeholder 3', aspect: 'tall', tone: 'cream', decor: 'flower' },
    { id: 'wall-04', imageAlt: 'Memory placeholder 4', aspect: 'portrait', tone: 'pink' },
    { id: 'wall-05', imageAlt: 'Memory placeholder 5', aspect: 'wide', tone: 'rose', decor: 'star' },
    { id: 'wall-06', imageAlt: 'Memory placeholder 6', aspect: 'square', tone: 'cream' },
    { id: 'wall-07', imageAlt: 'Memory placeholder 7', aspect: 'portrait', tone: 'plum', decor: 'butterfly' },
    { id: 'wall-08', imageAlt: 'Memory placeholder 8', aspect: 'tall', tone: 'pink', decor: 'steps' },
  ],
  [
    { id: 'wall-09', imageAlt: 'Memory placeholder 9', aspect: 'square', tone: 'pink', decor: 'star' },
    { id: 'wall-10', imageAlt: 'Memory placeholder 10', aspect: 'portrait', tone: 'cream' },
    { id: 'wall-11', imageAlt: 'Memory placeholder 11', aspect: 'wide', tone: 'plum', decor: 'tiles' },
    { id: 'wall-12', imageAlt: 'Memory placeholder 12', aspect: 'tall', tone: 'rose' },
    { id: 'wall-13', imageAlt: 'Memory placeholder 13', aspect: 'square', tone: 'cream', decor: 'heart' },
    { id: 'wall-14', imageAlt: 'Memory placeholder 14', aspect: 'portrait', tone: 'rose' },
    { id: 'wall-15', imageAlt: 'Memory placeholder 15', aspect: 'square', tone: 'plum', decor: 'flower' },
    { id: 'wall-16', imageAlt: 'Memory placeholder 16', aspect: 'portrait', tone: 'pink', decor: 'star' },
  ],
  [
    { id: 'wall-17', imageAlt: 'Memory placeholder 17', aspect: 'tall', tone: 'plum', decor: 'butterfly' },
    { id: 'wall-18', imageAlt: 'Memory placeholder 18', aspect: 'portrait', tone: 'rose' },
    { id: 'wall-19', imageAlt: 'Memory placeholder 19', aspect: 'square', tone: 'pink', decor: 'steps' },
    { id: 'wall-20', imageAlt: 'Memory placeholder 20', aspect: 'wide', tone: 'cream' },
    { id: 'wall-21', imageAlt: 'Memory placeholder 21', aspect: 'portrait', tone: 'plum', decor: 'heart' },
    { id: 'wall-22', imageAlt: 'Memory placeholder 22', aspect: 'square', tone: 'rose' },
    { id: 'wall-23', imageAlt: 'Memory placeholder 23', aspect: 'tall', tone: 'cream', decor: 'tiles' },
    { id: 'wall-24', imageAlt: 'Memory placeholder 24', aspect: 'portrait', tone: 'pink' },
  ],
  [
    { id: 'wall-25', imageAlt: 'Memory placeholder 25', aspect: 'portrait', tone: 'cream', decor: 'flower' },
    { id: 'wall-26', imageAlt: 'Memory placeholder 26', aspect: 'wide', tone: 'rose' },
    { id: 'wall-27', imageAlt: 'Memory placeholder 27', aspect: 'square', tone: 'plum', decor: 'star' },
    { id: 'wall-28', imageAlt: 'Memory placeholder 28', aspect: 'portrait', tone: 'pink' },
    { id: 'wall-29', imageAlt: 'Memory placeholder 29', aspect: 'tall', tone: 'rose', decor: 'heart' },
    { id: 'wall-30', imageAlt: 'Memory placeholder 30', aspect: 'square', tone: 'cream' },
    { id: 'wall-31', imageAlt: 'Memory placeholder 31', aspect: 'wide', tone: 'plum', decor: 'butterfly' },
    { id: 'wall-32', imageAlt: 'Memory placeholder 32', aspect: 'portrait', tone: 'rose', decor: 'tiles' },
  ],
]

/**
 * Per-column loop behaviour. Durations differ (speed) and delays are
 * negative (each column starts part-way through its loop), so the
 * four columns are never in sync and there is no visible reset.
 */
export const WALL_COLUMN_MOTION: readonly {
  durationSeconds: number
  delaySeconds: number
}[] = [
  { durationSeconds: 64, delaySeconds: 0 },
  { durationSeconds: 52, delaySeconds: -19 },
  { durationSeconds: 72, delaySeconds: -38 },
  { durationSeconds: 58, delaySeconds: -9 },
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
