/**
 * JS-side palette mirror.
 *
 * Canvas / Three.js / particles cannot read Tailwind classes, so they use these
 * values directly. Source of truth is src/styles/theme.css — update both
 * together.
 */

/** The seven core hues from the design brief. */
export const palette = {
  deepBurgundy: '#321725',
  darkBurgundy: '#24101F',
  dustyPink: '#B86F83',
  softPink: '#E9B7C5',
  cream: '#F3E5D5',
  warmWhite: '#FFF8F2',
  darkPurple: '#211A35',
} as const

/** Role-based tokens, resolved to hex/rgb for canvas and inline styles. */
export const semanticColors = {
  background: palette.darkPurple,
  backgroundDeep: palette.darkBurgundy,
  surface: palette.deepBurgundy,
  surfaceRaised: '#3B1E2C',
  surfaceSunken: palette.darkBurgundy,
  primary: palette.dustyPink,
  primaryHover: palette.softPink,
  primaryActive: '#A35F73',
  secondary: palette.softPink,
  accent: palette.cream,
  text: palette.warmWhite,
  textMuted: '#CBB9BC',
  textSubtle: '#A38F95',
  border: 'rgb(233 183 197 / 0.2)',
  borderStrong: 'rgb(233 183 197 / 0.42)',
  interactive: 'rgb(255 248 242 / 0.06)',
  interactiveHover: 'rgb(255 248 242 / 0.1)',
  focus: palette.softPink,
} as const

export type PaletteKey = keyof typeof palette
export type SemanticColorKey = keyof typeof semanticColors
