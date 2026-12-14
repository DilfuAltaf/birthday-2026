import { cn } from '../../lib/cn'
import './find-letter.css'

/*
 * Pixel-art moonlit garden for Find the Secret Letter.
 *
 * Same 240x160 `slice` space as the other scenes. A stone path runs down
 * the centre toward the bench, lanterns and pines frame the edges, and
 * the lower third carries fence, bushes and flowers. The moon sits
 * top-right where the wide crop can see it; portrait crops lose it, but
 * the lanterns and stars carry the night there instead. The upper sky is
 * left quiet so the HUD and floating feedback stay readable.
 */

const gardenSvgProps = {
  viewBox: '0 0 240 160',
  preserveAspectRatio: 'xMidYMid slice',
  // `absolute` matters: the sky gradient sibling is positioned, so a static
  // SVG would paint underneath it and the whole garden would vanish.
  className: 'absolute inset-0 h-full w-full',
  shapeRendering: 'crispEdges',
  'aria-hidden': true,
  focusable: 'false',
} as const

type Star = {
  x: number
  y: number
  size: number
  tone: string
  twinkle?: { duration: number; delay: number }
}

const stars: Star[] = [
  { x: 10, y: 18, size: 1, tone: 'fill-warm-white', twinkle: { duration: 7.2, delay: 0.4 } },
  { x: 24, y: 42, size: 1, tone: 'fill-soft-pink' },
  { x: 38, y: 12, size: 1, tone: 'fill-cream', twinkle: { duration: 8.4, delay: 2.1 } },
  { x: 56, y: 28, size: 1, tone: 'fill-warm-white' },
  { x: 74, y: 48, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 6.6, delay: 1.3 } },
  { x: 92, y: 14, size: 1, tone: 'fill-cream' },
  { x: 108, y: 34, size: 1, tone: 'fill-warm-white', twinkle: { duration: 9, delay: 2.8 } },
  { x: 124, y: 56, size: 1, tone: 'fill-soft-pink' },
  { x: 140, y: 18, size: 1, tone: 'fill-warm-white' },
  { x: 158, y: 40, size: 1, tone: 'fill-cream', twinkle: { duration: 7.8, delay: 0.9 } },
  { x: 176, y: 62, size: 1, tone: 'fill-soft-pink' },
  { x: 196, y: 44, size: 1, tone: 'fill-warm-white', twinkle: { duration: 8.1, delay: 1.8 } },
  { x: 228, y: 66, size: 1, tone: 'fill-cream' },
  { x: 16, y: 74, size: 1, tone: 'fill-cream' },
  { x: 220, y: 84, size: 1, tone: 'fill-soft-pink' },
]

const moonRows = [6, 12, 16, 18, 18, 18, 18, 18, 16, 12, 6]

function Moon() {
  return (
    <g>
      <circle cx={205} cy={20} r={22} fill="url(#find-moon-halo)" className="find-glow" />
      <g className="find-glow">
        {moonRows.map((width, row) => (
          <rect
            key={`edge-${row}`}
            x={205 - width / 2}
            y={11 + row}
            width={width}
            height={1}
            className="fill-soft-pink"
          />
        ))}
        {moonRows.slice(2, -2).map((width, row) => (
          <rect
            key={`face-${row}`}
            x={205 - (width - 4) / 2}
            y={13 + row}
            width={width - 4}
            height={1}
            className="fill-warm-white"
          />
        ))}
        <rect x={201} y={15} width={2} height={1} className="fill-dusty-pink" opacity={0.45} />
        <rect x={207} y={18} width={3} height={1} className="fill-dusty-pink" opacity={0.35} />
      </g>
    </g>
  )
}

function Pine({
  x,
  baseY,
  scale = 1,
}: {
  x: number
  baseY: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${baseY}) scale(${scale})`} className="fill-dark-burgundy">
      <rect x={-1} y={-8} width={2} height={8} />
      <rect x={-3} y={-10} width={6} height={3} />
      <rect x={-6} y={-15} width={12} height={3} />
      <rect x={-9} y={-20} width={18} height={3} />
      <rect x={-12} y={-26} width={24} height={3} />
      <rect x={-9} y={-30} width={18} height={3} />
      <rect x={-6} y={-35} width={12} height={3} />
      <rect x={-3} y={-40} width={6} height={3} />
      <rect x={-1} y={-44} width={2} height={4} />
    </g>
  )
}

function Flower({
  x,
  y,
  tone,
}: {
  x: number
  y: number
  tone: 'fill-soft-pink' | 'fill-dusty-pink' | 'fill-cream'
}) {
  return (
    <g>
      <rect x={x} y={y - 5} width={1} height={5} className="fill-raised-burgundy" />
      <rect x={x - 1} y={y - 7} width={3} height={2} className={tone} />
      <rect x={x} y={y - 8} width={1} height={1} className="fill-cream" />
    </g>
  )
}

function LanternPost({ x }: { x: number }) {
  return (
    <g>
      <circle
        cx={x + 0.5}
        cy={109}
        r={10}
        fill="url(#find-lamp-glow)"
        className="find-glow"
      />
      <rect x={x} y={104} width={1} height={34} className="fill-dark-burgundy" />
      <rect x={x - 2} y={106} width={5} height={1} className="fill-dark-burgundy" />
      <rect x={x - 1} y={108} width={3} height={4} className="fill-soft-pink" />
      <rect x={x} y={109} width={1} height={2} className="fill-cream" />
      <rect x={x - 1} y={112} width={3} height={1} className="fill-dark-burgundy" />
    </g>
  )
}

export function FindLetterBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <div className="find-sky absolute inset-0" />

      <svg {...gardenSvgProps}>
        <defs>
          <radialGradient id="find-moon-halo">
            <stop offset="0%" stopColor="#E9B7C5" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#B86F83" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#B86F83" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="find-lamp-glow">
            <stop offset="0%" stopColor="#F3E5D5" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#B86F83" stopOpacity="0" />
          </radialGradient>
        </defs>

        {stars.map((star) => (
          <rect
            key={`${star.x}-${star.y}`}
            x={star.x}
            y={star.y}
            width={star.size}
            height={star.size}
            className={cn(star.tone, star.twinkle && 'find-twinkle')}
            style={
              star.twinkle
                ? {
                    animationDuration: `${star.twinkle.duration}s`,
                    animationDelay: `-${star.twinkle.delay}s`,
                  }
                : undefined
            }
          />
        ))}

        <Moon />

        <g className="find-mist" opacity={0.3}>
          <rect x={36} y={66} width={28} height={1} className="fill-soft-pink" opacity={0.14} />
          <rect x={146} y={72} width={32} height={1} className="fill-cream" opacity={0.09} />
        </g>

        {/* Distant hills — stepped tones so each layer reads against the last */}
        <path
          d="M0 112 H14 V108 H28 V105 H44 V108 H60 V104 H76 V107 H94 V105 H112 V108 H130 V104 H148 V107 H166 V105 H184 V108 H200 V106 H216 V109 H232 V107 H240 V112 V160 H0 Z"
          className="fill-deep-burgundy"
          opacity={0.8}
        />
        <path
          d="M0 120 H22 V117 H44 V119 H66 V116 H88 V118 H112 V117 H134 V119 H158 V116 H180 V118 H204 V117 H226 V119 H240 V160 H0 Z"
          className="fill-raised-burgundy"
          opacity={0.85}
        />

        {/* Fence across the mid-ground, gap at the path */}
        <g className="fill-dark-burgundy">
          <rect x={0} y={124} width={104} height={1} />
          <rect x={136} y={124} width={104} height={1} />
          <rect x={0} y={131} width={104} height={1} />
          <rect x={136} y={131} width={104} height={1} />
          {[6, 26, 46, 66, 86, 142, 162, 182, 202, 222].map((x) => (
            <rect key={x} x={x} y={121} width={2} height={14} />
          ))}
        </g>

        {/* Ground */}
        <path
          d="M0 136 V133 H20 V135 H42 V132 H64 V134 H88 V132 H112 V135 H136 V133 H160 V135 H184 V132 H206 V134 H228 V133 H240 V136 V160 H0 Z"
          className="fill-dark-burgundy"
        />
        <path
          d="M0 148 V145 H24 V147 H48 V144 H74 V147 H100 V145 H126 V147 H152 V144 H178 V147 H204 V145 H240 V160 H0 Z"
          className="find-ink-fill"
          opacity={0.85}
        />

        {/* Central stepping-stone path, widening toward the viewer */}
        <g className="fill-soft-pink">
          <rect x={118} y={120} width={5} height={2} opacity={0.3} />
          <rect x={116} y={127} width={8} height={2} opacity={0.34} />
          <rect x={114} y={134} width={12} height={2} opacity={0.38} />
          <rect x={112} y={142} width={16} height={3} opacity={0.34} />
          <rect x={109} y={151} width={22} height={3} opacity={0.28} />
        </g>
        <g className="fill-dusty-pink" opacity={0.6}>
          <rect x={120} y={135} width={1} height={1} />
          <rect x={122} y={143} width={1} height={1} />
          <rect x={118} y={152} width={1} height={1} />
        </g>

        <Pine x={16} baseY={134} scale={1.15} />
        <Pine x={224} baseY={135} scale={1.3} />

        <LanternPost x={52} />
        <LanternPost x={186} />

        {/* Background bushes framing the path */}
        <g className="fill-dark-burgundy">
          <path d="M64 134 V128 H70 V125 H78 V127 H84 V130 H90 V134 Z" />
          <path d="M150 134 V128 H156 V125 H164 V127 H170 V130 H176 V134 Z" />
        </g>
        <g className="fill-soft-pink" opacity={0.75}>
          <rect x={72} y={128} width={1} height={1} />
          <rect x={82} y={130} width={1} height={1} />
          <rect x={160} y={129} width={1} height={1} />
          <rect x={169} y={131} width={1} height={1} />
        </g>

        {/* Grass tufts and flowers */}
        <g className="fill-raised-burgundy">
          {[30, 54, 78, 98, 142, 166, 190, 214].map((x, index) => (
            <rect key={x} x={x} y={138 + (index % 3)} width={1} height={4 + (index % 3)} />
          ))}
        </g>
        <Flower x={38} y={142} tone="fill-soft-pink" />
        <Flower x={66} y={146} tone="fill-cream" />
        <Flower x={104} y={144} tone="fill-dusty-pink" />
        <Flower x={138} y={145} tone="fill-cream" />
        <Flower x={176} y={143} tone="fill-soft-pink" />
        <Flower x={204} y={147} tone="fill-dusty-pink" />

        {/* Near-camera grass edge */}
        <path
          d="M0 156 H10 V154 H18 V156 H28 V153 H38 V155 H52 V154 H64 V156 H78 V153 H90 V155 H104 V154 H118 V156 H132 V153 H144 V155 H158 V154 H170 V156 H184 V153 H196 V155 H210 V154 H222 V156 H232 V154 H240 V160 H0 Z"
          className="find-ink-fill"
        />
      </svg>
    </div>
  )
}
