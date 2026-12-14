import type { MemoryAspect, PlaceholderTone } from './birthdayData'

/** Aspect-ratio utility per memory shape (portrait/square dominant). */
export const aspectClass: Record<MemoryAspect, string> = {
  portrait: 'aspect-[3/4]',
  tall: 'aspect-[2/3]',
  square: 'aspect-square',
  wide: 'aspect-[4/3]',
}

/** Placeholder-frame gradients, all drawn from the core palette. */
export const placeholderToneClass: Record<PlaceholderTone, string> = {
  rose: 'from-deep-burgundy via-[#4a2438] to-dusty-pink/70',
  plum: 'from-dark-burgundy via-[#33203d] to-dusty-pink/50',
  cream: 'from-[#4a2438] via-dusty-pink/60 to-soft-pink/70',
  pink: 'from-deep-burgundy via-dusty-pink/55 to-soft-pink/60',
}
