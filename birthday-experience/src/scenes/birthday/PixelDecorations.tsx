import { cn } from '../../lib/cn'
import type { PixelDecorKind } from './birthdayData'

/**
 * Tiny pixel-art ornaments for the spaces between memory cards.
 * Each glyph is drawn from a `#`/`.` string grid with crisp edges,
 * so they scale like pixel art and inherit colour via `currentColor`.
 */

function PixelGrid({
  rows,
  className,
}: {
  rows: readonly string[]
  className?: string
}) {
  const width = Math.max(...rows.map((row) => row.length))
  return (
    <svg
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {rows.flatMap((row, y) =>
        [...row].flatMap((cell, x) =>
          cell === '#'
            ? [
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width={1}
                  height={1}
                  fill="currentColor"
                />,
              ]
            : [],
        ),
      )}
    </svg>
  )
}

const HEART_ROWS = ['##...##', '#######', '#######', '.#####.', '..###..', '...#...'] as const

const STAR_ROWS = ['...#...', '...#...', '#.###.#', '.#####.', '#.###.#', '...#...', '...#...'] as const

const BUTTERFLY_ROWS = [
  '##...##',
  '###.###',
  '.#####.',
  '..###..',
  '.#####.',
  '###.###',
  '##...##',
] as const

const FLOWER_ROWS = [
  '.#.#.',
  '#####',
  '.#.#.',
  '..#..',
  '#.#..',
  '.#...',
  '##...',
] as const

export type PixelDecorationProps = {
  kind: PixelDecorKind
  className?: string
}

/** One small ornament. Colour comes from the surrounding text colour. */
export function PixelDecoration({ kind, className }: PixelDecorationProps) {
  if (kind === 'steps') {
    return (
      <svg
        viewBox="0 0 12 7"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <g fill="currentColor">
          <rect x={0} y={5} width={3} height={2} />
          <rect x={3} y={4} width={3} height={3} />
          <rect x={6} y={3} width={3} height={4} />
          <rect x={9} y={2} width={3} height={5} />
          <rect x={0} y={0} width={2} height={1} opacity={0.6} />
          <rect x={10} y={0} width={2} height={1} opacity={0.6} />
        </g>
      </svg>
    )
  }

  if (kind === 'tiles') {
    return (
      <svg
        viewBox="0 0 13 5"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <g fill="currentColor">
          <rect x={0} y={1} width={3} height={3} />
          <rect x={5} y={0} width={3} height={3} opacity={0.55} />
          <rect x={10} y={1} width={3} height={3} />
          <rect x={2} y={3} width={2} height={2} opacity={0.75} />
          <rect x={8} y={3} width={2} height={2} opacity={0.75} />
        </g>
      </svg>
    )
  }

  const rows =
    kind === 'heart'
      ? HEART_ROWS
      : kind === 'star'
        ? STAR_ROWS
        : kind === 'butterfly'
          ? BUTTERFLY_ROWS
          : FLOWER_ROWS

  return <PixelGrid rows={rows} className={className} />
}

const toneByKind: Record<PixelDecorKind, string> = {
  heart: 'text-dusty-pink',
  flower: 'text-soft-pink',
  star: 'text-cream',
  butterfly: 'text-secondary',
  steps: 'text-dusty-pink/70',
  tiles: 'text-soft-pink/70',
}

const sizeByKind: Record<PixelDecorKind, string> = {
  heart: 'h-3.5 w-4',
  flower: 'h-4 w-3.5',
  star: 'h-4 w-4',
  butterfly: 'h-3.5 w-4',
  steps: 'h-3 w-6',
  tiles: 'h-2.5 w-6',
}

/**
 * A single separator ornament sitting in a card gap. Alignment
 * rotates by `index` so ornaments drift naturally instead of lining
 * up in a rigid centred column.
 */
export function PixelSeparator({
  kind,
  index,
}: {
  kind: PixelDecorKind
  index: number
}) {
  const alignment =
    index % 3 === 0 ? 'justify-start pl-2' : index % 3 === 1 ? 'justify-center' : 'justify-end pr-2'

  return (
    <div aria-hidden="true" className={cn('flex', alignment)}>
      <PixelDecoration
        kind={kind}
        className={cn(sizeByKind[kind], toneByKind[kind], 'opacity-70')}
      />
    </div>
  )
}
