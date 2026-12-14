import { cn } from '../../lib/cn'

/*
 * Pixel heart sprite, drawn on an 11x9 grid so it stays crisp at any size.
 * Cream pixels on the upper-left lobe are the highlight; the bottom rows
 * take the shade tone. Tones come from the design tokens only.
 * (Relocated from the retired Catch the Hearts scene — the quiz diary
 * background still uses these drifting hearts as decoration.)
 */

const HEART_GRID = [
  '..XX...XX..',
  '.XXXX.XXXX.',
  'XXXXXXXXXXX',
  'XXXXXXXXXXX',
  '.XXXXXXXXX.',
  '..XXXXXXX..',
  '...XXXXX...',
  '....XXX....',
  '.....X.....',
] as const

const HIGHLIGHT_CELLS = new Set(['1,1', '1,2', '2,2', '3,1'])

export type PixelHeartTone = 'soft' | 'dusty' | 'cream'

const TONE_CLASSES: Record<PixelHeartTone, { main: string; shade: string }> = {
  soft: { main: 'fill-soft-pink', shade: 'fill-dusty-pink' },
  dusty: { main: 'fill-dusty-pink', shade: 'fill-primary-active' },
  cream: { main: 'fill-cream', shade: 'fill-soft-pink' },
}

export function PixelHeart({
  tone = 'soft',
  className,
}: {
  tone?: PixelHeartTone
  className?: string
}) {
  const toneClasses = TONE_CLASSES[tone]

  return (
    <svg
      viewBox="0 0 11 9"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      className={cn('image-pixelated', className)}
      style={{ filter: 'drop-shadow(2px 2px 0 rgb(20 10 23 / 0.85))' }}
    >
      {HEART_GRID.flatMap((row, y) =>
        [...row].flatMap((cell, x) => {
          if (cell !== 'X') return []
          const key = `${x}-${y}`
          const cellClass = HIGHLIGHT_CELLS.has(`${y},${x}`)
            ? 'fill-cream'
            : y >= 6
              ? toneClasses.shade
              : toneClasses.main
          return [
            <rect key={key} x={x} y={y} width={1} height={1} className={cellClass} />,
          ]
        }),
      )}
    </svg>
  )
}
