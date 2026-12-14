import { cn } from '../../lib/cn'

/*
 * Self-contained pixel-art environment.
 *
 * All four layers share a 240x160 viewBox and `slice` scaling, so they stay
 * registered at every viewport. Shapes use crisp edges and whole-pixel steps.
 * The central band (roughly x 83-157) is composed to survive a portrait crop.
 *
 * Replace these layers with dedicated artwork later without touching the scene
 * layout: each export is a full-bleed, transparent SVG layer.
 */

const sceneSvgProps = {
  viewBox: '0 0 240 160',
  preserveAspectRatio: 'xMidYMid slice',
  className: 'h-full w-full',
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
  { x: 5, y: 18, size: 1, tone: 'fill-warm-white', twinkle: { duration: 6.8, delay: 0.2 } },
  { x: 12, y: 47, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 7.6, delay: 1.4 } },
  { x: 21, y: 28, size: 1, tone: 'fill-cream' },
  { x: 29, y: 9, size: 2, tone: 'fill-warm-white', twinkle: { duration: 8.2, delay: 2.2 } },
  { x: 36, y: 61, size: 1, tone: 'fill-soft-pink' },
  { x: 44, y: 19, size: 1, tone: 'fill-cream', twinkle: { duration: 6.2, delay: 0.8 } },
  { x: 51, y: 39, size: 1, tone: 'fill-warm-white' },
  { x: 58, y: 8, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 9, delay: 3 } },
  { x: 64, y: 53, size: 1, tone: 'fill-cream' },
  { x: 71, y: 30, size: 1, tone: 'fill-warm-white' },
  { x: 78, y: 67, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 7.2, delay: 1.9 } },
  { x: 84, y: 16, size: 2, tone: 'fill-cream' },
  { x: 91, y: 44, size: 1, tone: 'fill-warm-white', twinkle: { duration: 8.6, delay: 0.3 } },
  { x: 99, y: 25, size: 1, tone: 'fill-soft-pink' },
  { x: 106, y: 57, size: 1, tone: 'fill-cream' },
  { x: 113, y: 11, size: 1, tone: 'fill-warm-white', twinkle: { duration: 6.5, delay: 2.7 } },
  { x: 120, y: 36, size: 1, tone: 'fill-soft-pink' },
  { x: 127, y: 20, size: 1, tone: 'fill-cream' },
  { x: 134, y: 63, size: 1, tone: 'fill-warm-white' },
  { x: 160, y: 14, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 7.8, delay: 1.1 } },
  { x: 167, y: 42, size: 1, tone: 'fill-cream' },
  { x: 174, y: 22, size: 1, tone: 'fill-warm-white' },
  { x: 181, y: 55, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 8.9, delay: 2.4 } },
  { x: 188, y: 12, size: 2, tone: 'fill-cream' },
  { x: 196, y: 33, size: 1, tone: 'fill-warm-white', twinkle: { duration: 6.9, delay: 0.6 } },
  { x: 203, y: 64, size: 1, tone: 'fill-soft-pink' },
  { x: 210, y: 18, size: 1, tone: 'fill-cream' },
  { x: 217, y: 47, size: 1, tone: 'fill-warm-white', twinkle: { duration: 7.5, delay: 3.1 } },
  { x: 224, y: 29, size: 1, tone: 'fill-soft-pink' },
  { x: 232, y: 58, size: 1, tone: 'fill-cream' },
  { x: 18, y: 80, size: 1, tone: 'fill-soft-pink' },
  { x: 55, y: 74, size: 1, tone: 'fill-warm-white', twinkle: { duration: 9.4, delay: 1.7 } },
  { x: 97, y: 76, size: 1, tone: 'fill-cream' },
  { x: 143, y: 74, size: 1, tone: 'fill-soft-pink' },
  { x: 178, y: 80, size: 1, tone: 'fill-warm-white' },
  { x: 208, y: 76, size: 1, tone: 'fill-soft-pink', twinkle: { duration: 8.1, delay: 0.9 } },
]

const sparkles = [
  { x: 63, y: 44, tone: 'fill-cream', duration: 7, delay: 1.2 },
  { x: 108, y: 32, tone: 'fill-soft-pink', duration: 9.5, delay: 2.6 },
  { x: 194, y: 40, tone: 'fill-warm-white', duration: 8.2, delay: 0.5 },
  { x: 31, y: 55, tone: 'fill-soft-pink', duration: 10, delay: 3.4 },
]

const moonRows = [4, 8, 12, 14, 16, 18, 18, 18, 18, 18, 18, 18, 18, 16, 14, 12, 8, 4]

function Moon() {
  return (
    <g>
      <circle
        cx={147}
        cy={28}
        r={30}
        fill="url(#opening-moon-halo)"
        className="opening-glow"
      />
      <g className="opening-glow-soft">
        {moonRows.map((width, row) => (
          <rect
            key={`moon-edge-${row}`}
            x={147 - width / 2}
            y={19 + row}
            width={width}
            height={1}
            className="fill-soft-pink"
          />
        ))}
        {moonRows.slice(2, -2).map((width, row) => (
          <rect
            key={`moon-face-${row}`}
            x={147 - (width - 4) / 2}
            y={21 + row}
            width={width - 4}
            height={1}
            className="fill-warm-white"
          />
        ))}
        <rect x={143} y={26} width={2} height={2} className="fill-dusty-pink" opacity={0.5} />
        <rect x={150} y={30} width={3} height={1} className="fill-dusty-pink" opacity={0.45} />
        <rect x={146} y={33} width={2} height={1} className="fill-dusty-pink" opacity={0.4} />
      </g>
    </g>
  )
}

function Cypress({
  x,
  baseY,
  scale = 1,
  className = 'fill-dark-burgundy',
}: {
  x: number
  baseY: number
  scale?: number
  className?: string
}) {
  return (
    <g transform={`translate(${x} ${baseY}) scale(${scale})`} className={className}>
      <rect x={-3} y={-4} width={6} height={4} />
      <rect x={-2} y={-10} width={5} height={6} />
      <rect x={-2} y={-16} width={4} height={6} />
      <rect x={-1} y={-22} width={3} height={6} />
      <rect x={-1} y={-30} width={2} height={8} />
      <rect x={0} y={-34} width={1} height={4} />
    </g>
  )
}

function Pine({
  x,
  baseY,
  scale = 1,
  className = 'fill-dark-burgundy',
}: {
  x: number
  baseY: number
  scale?: number
  className?: string
}) {
  return (
    <g transform={`translate(${x} ${baseY}) scale(${scale})`} className={className}>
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
      <rect x={x} y={y - 5} width={1} height={5} className="opening-ink-fill" />
      <rect x={x - 1} y={y - 7} width={3} height={2} className={tone} />
      <rect x={x} y={y - 8} width={1} height={1} className="fill-cream" />
    </g>
  )
}

export function SkyLayer() {
  return (
    <svg {...sceneSvgProps}>
      <defs>
        <radialGradient id="opening-moon-halo">
          <stop offset="0%" stopColor="#E9B7C5" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#B86F83" stopOpacity="0.12" />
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
          className={cn(star.tone, star.twinkle && 'opening-twinkle')}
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

      {sparkles.map((sparkle) => (
        <g
          key={`${sparkle.x}-${sparkle.y}`}
          className="opening-twinkle"
          style={{
            animationDuration: `${sparkle.duration}s`,
            animationDelay: `-${sparkle.delay}s`,
          }}
        >
          <rect x={sparkle.x} y={sparkle.y - 2} width={1} height={5} className={sparkle.tone} />
          <rect x={sparkle.x - 2} y={sparkle.y} width={5} height={1} className={sparkle.tone} />
        </g>
      ))}

      <Moon />

      <g className="opening-cloud" opacity={0.35}>
        <rect x={22} y={52} width={28} height={1} className="fill-soft-pink" />
        <rect x={30} y={54} width={18} height={1} className="fill-cream" opacity={0.6} />
        <rect x={46} y={57} width={9} height={1} className="fill-soft-pink" opacity={0.7} />
      </g>
      <g className="opening-cloud" opacity={0.22} style={{ animationDelay: '-18s' }}>
        <rect x={96} y={46} width={22} height={1} className="fill-soft-pink" />
        <rect x={88} y={48} width={13} height={1} className="fill-cream" opacity={0.5} />
      </g>
    </svg>
  )
}

export function HorizonLayer() {
  return (
    <svg {...sceneSvgProps}>
      <path
        d="M0 110 H10 V107 H18 V104 H26 V101 H34 V98 H42 V101 H50 V97 H58 V103 H68 V100 H76 V105 H86 V102 H96 V106 H108 V103 H118 V107 H130 V104 H140 V100 H150 V103 H160 V107 H172 V104 H182 V100 H192 V104 H202 V101 H212 V105 H222 V102 H232 V106 H240 V110 V160 H0 Z"
        className="fill-dark-burgundy"
        opacity={0.6}
      />
      <path
        d="M0 116 H20 V113 H40 V115 H58 V112 H80 V115 H100 V113 H120 V116 H140 V113 H160 V115 H180 V112 H200 V115 H220 V113 H240 V160 H0 Z"
        className="fill-deep-burgundy"
        opacity={0.7}
      />

      <Cypress x={8} baseY={112} scale={0.8} className="fill-dark-burgundy opacity-90" />
      <Cypress x={82} baseY={112} scale={0.95} className="fill-dark-burgundy opacity-80" />
      <Cypress x={172} baseY={112} scale={0.9} className="fill-dark-burgundy opacity-85" />
      <Cypress x={231} baseY={112} scale={0.75} className="fill-dark-burgundy opacity-90" />

      {/* Distant town, left */}
      <g className="fill-dark-burgundy">
        <rect x={26} y={96} width={12} height={16} />
        <rect x={26} y={94} width={3} height={2} />
        <rect x={31} y={94} width={3} height={2} />
        <rect x={36} y={94} width={2} height={2} />
        <rect x={44} y={88} width={6} height={24} />
        <rect x={45} y={86} width={4} height={2} />
        <rect x={46} y={84} width={2} height={2} />
        <path d="M54 110 V103 H56 V100 H58 V103 H60 V110 Z" />
        <rect x={62} y={104} width={9} height={8} />
        <path d="M61 104 L66 99 L71 104 Z" />
      </g>
      <g className="fill-raised-burgundy" opacity={0.4}>
        <rect x={26} y={94} width={12} height={1} />
        <rect x={44} y={88} width={6} height={1} />
        <rect x={62} y={104} width={9} height={1} />
      </g>
      <g className="fill-cream">
        <rect x={30} y={100} width={1} height={2} className="opening-window" />
        <rect x={35} y={98} width={1} height={2} className="opening-window" opacity={0.75} />
        <rect x={46} y={92} width={1} height={2} className="opening-window" opacity={0.65} />
        <rect x={57} y={105} width={1} height={2} className="opening-window" opacity={0.7} />
        <rect x={65} y={106} width={1} height={2} className="opening-window" opacity={0.55} />
      </g>

      {/* Distant town, right */}
      <g className="fill-dark-burgundy">
        <rect x={182} y={100} width={10} height={12} />
        <path d="M181 100 L187 95 L193 100 Z" />
        <rect x={196} y={92} width={7} height={20} />
        <rect x={197} y={90} width={5} height={2} />
        <rect x={198} y={88} width={3} height={2} />
        <rect x={206} y={102} width={13} height={10} />
        <rect x={212} y={98} width={2} height={4} />
      </g>
      <g className="fill-raised-burgundy" opacity={0.35}>
        <rect x={182} y={100} width={10} height={1} />
        <rect x={196} y={92} width={7} height={1} />
        <rect x={206} y={102} width={13} height={1} />
      </g>
      <g className="fill-cream">
        <rect x={185} y={104} width={1} height={2} className="opening-window" opacity={0.6} />
        <rect x={199} y={97} width={1} height={2} className="opening-window" opacity={0.8} />
        <rect x={210} y={105} width={1} height={2} className="opening-window" opacity={0.55} />
      </g>

      <g className="opening-mist" opacity={0.55}>
        <rect x={14} y={107} width={38} height={1} className="fill-soft-pink" opacity={0.14} />
        <rect x={60} y={109} width={48} height={1} className="fill-soft-pink" opacity={0.1} />
        <rect x={120} y={106} width={30} height={1} className="fill-cream" opacity={0.08} />
        <rect x={170} y={109} width={44} height={1} className="fill-soft-pink" opacity={0.12} />
      </g>
    </svg>
  )
}

export function GardenLayer() {
  return (
    <svg {...sceneSvgProps}>
      <defs>
        <radialGradient id="opening-window-glow">
          <stop offset="0%" stopColor="#F3E5D5" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#E9B7C5" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#E9B7C5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="opening-lamp-glow">
          <stop offset="0%" stopColor="#F3E5D5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#B86F83" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="opening-ground-glow">
          <stop offset="0%" stopColor="#F3E5D5" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F3E5D5" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path
        d="M0 114 V111 H18 V113 H36 V110 H58 V112 H76 V110 H96 V113 H116 V111 H140 V113 H160 V110 H180 V112 H200 V110 H220 V113 H240 V160 H0 Z"
        className="fill-dark-burgundy"
      />
      <path
        d="M0 132 V128 H20 V130 H42 V127 H64 V130 H86 V128 H112 V131 H138 V128 H164 V130 H190 V127 H214 V130 H240 V160 H0 Z"
        className="fill-deep-burgundy"
        opacity={0.6}
      />
      <g className="fill-raised-burgundy" opacity={0.16}>
        <rect x={22} y={122} width={8} height={1} />
        <rect x={48} y={126} width={5} height={1} />
        <rect x={70} y={120} width={9} height={1} />
        <rect x={154} y={124} width={7} height={1} />
        <rect x={180} y={119} width={10} height={1} />
        <rect x={210} y={125} width={6} height={1} />
      </g>

      {/* Hedges framing the cottage */}
      <path
        d="M58 126 V121 H64 V118 H70 V120 H76 V117 H82 V119 H88 V116 H94 V118 H100 V121 H104 V126 Z"
        className="fill-dark-burgundy"
      />
      <path
        d="M142 126 V121 H148 V118 H154 V120 H160 V117 H166 V119 H172 V118 H178 V121 H182 V126 Z"
        className="fill-dark-burgundy"
      />
      <g className="fill-raised-burgundy" opacity={0.45}>
        <rect x={70} y={118} width={6} height={1} />
        <rect x={82} y={119} width={4} height={1} />
        <rect x={94} y={118} width={5} height={1} />
        <rect x={154} y={118} width={5} height={1} />
        <rect x={166} y={119} width={5} height={1} />
        <rect x={176} y={118} width={3} height={1} />
      </g>

      <Pine x={86} baseY={142} scale={1.25} />
      <Pine x={164} baseY={143} scale={1.1} />
      <Cypress x={176} baseY={136} scale={1} className="fill-dark-burgundy opacity-90" />

      {/* Warm light spill behind the cottage windows */}
      <circle cx={116} cy={96} r={14} fill="url(#opening-window-glow)" className="opening-glow" />
      <circle
        cx={129}
        cy={96}
        r={9}
        fill="url(#opening-window-glow)"
        className="opening-glow"
        style={{ animationDelay: '-3s' }}
      />

      {/* Cottage */}
      <ellipse cx={123} cy={117} rx={23} ry={4} className="opening-ink-fill" opacity={0.35} />
      <rect x={132} y={66} width={5} height={14} className="fill-dark-burgundy" />
      <rect x={131} y={65} width={7} height={2} className="fill-raised-burgundy" />
      <rect x={107} y={88} width={32} height={28} className="fill-deep-burgundy" />
      <rect x={107} y={88} width={32} height={2} className="fill-dark-burgundy" />
      <rect x={107} y={90} width={1} height={26} className="fill-raised-burgundy" opacity={0.4} />
      <rect x={138} y={90} width={1} height={26} className="fill-raised-burgundy" opacity={0.3} />

      <g className="fill-dark-burgundy">
        <rect x={120} y={74} width={6} height={2} />
        <rect x={117} y={76} width={12} height={2} />
        <rect x={113} y={78} width={20} height={2} />
        <rect x={109} y={80} width={28} height={2} />
        <rect x={105} y={82} width={36} height={2} />
        <rect x={102} y={84} width={42} height={4} />
      </g>
      <g className="fill-raised-burgundy" opacity={0.55}>
        <rect x={121} y={74} width={4} height={1} />
        <rect x={106} y={82} width={34} height={1} />
      </g>

      <g className="opening-smoke">
        <rect x={133} y={62} width={2} height={2} className="fill-soft-pink" opacity={0.45} />
        <rect x={135} y={58} width={3} height={2} className="fill-soft-pink" opacity={0.35} />
        <rect x={132} y={54} width={4} height={2} className="fill-soft-pink" opacity={0.25} />
      </g>

      {/* Windows and door */}
      <rect x={111} y={92} width={8} height={9} className="fill-cream" />
      <rect x={114} y={92} width={1} height={9} className="fill-dark-burgundy" opacity={0.8} />
      <rect x={111} y={96} width={8} height={1} className="fill-dark-burgundy" opacity={0.8} />
      <rect x={126} y={93} width={5} height={6} className="fill-cream" />
      <rect x={128} y={93} width={1} height={6} className="fill-dark-burgundy" opacity={0.8} />
      <rect x={126} y={95} width={5} height={1} className="fill-dark-burgundy" opacity={0.8} />
      <rect x={110} y={101} width={10} height={2} className="fill-dark-burgundy" />
      <rect x={112} y={101} width={1} height={1} className="fill-soft-pink" />
      <rect x={115} y={101} width={1} height={1} className="fill-dusty-pink" />
      <rect x={118} y={101} width={1} height={1} className="fill-soft-pink" />

      <rect x={121} y={103} width={5} height={13} className="fill-dark-burgundy" />
      <rect x={121} y={103} width={5} height={1} className="fill-primary/50" />
      <rect x={125} y={109} width={1} height={1} className="fill-cream" />
      <rect x={119} y={115} width={9} height={2} className="fill-raised-burgundy" />

      <rect x={127} y={99} width={1} height={1} className="fill-dark-burgundy" />
      <rect x={127} y={100} width={3} height={4} className="fill-soft-pink" />
      <rect x={128} y={101} width={1} height={2} className="fill-cream" />
      <circle cx={128.5} cy={102} r={7} fill="url(#opening-lamp-glow)" className="opening-glow" />

      <rect x={136} y={93} width={1} height={7} className="fill-primary/40" />
      <rect x={135} y={95} width={1} height={1} className="fill-primary/30" />
      <rect x={135} y={99} width={1} height={1} className="fill-primary/30" />

      <g className="fill-dark-burgundy">
        <path d="M101 116 V112 H104 V110 H108 V112 H111 V116 Z" />
        <path d="M135 116 V112 H139 V110 H143 V112 H146 V116 Z" />
      </g>
      <g className="fill-soft-pink">
        <rect x={105} y={111} width={1} height={1} opacity={0.7} />
        <rect x={109} y={113} width={1} height={1} opacity={0.55} />
        <rect x={140} y={111} width={1} height={1} opacity={0.65} />
        <rect x={144} y={113} width={1} height={1} opacity={0.5} />
      </g>

      {/* Path */}
      <g className="fill-soft-pink">
        <rect x={121} y={118} width={5} height={2} opacity={0.28} />
        <rect x={119} y={123} width={8} height={2} opacity={0.32} />
        <rect x={117} y={129} width={11} height={2} opacity={0.34} />
        <rect x={115} y={136} width={14} height={3} opacity={0.3} />
        <rect x={112} y={144} width={18} height={3} opacity={0.26} />
        <rect x={108} y={152} width={24} height={4} opacity={0.22} />
      </g>
      <g className="fill-dusty-pink" opacity={0.5}>
        <rect x={123} y={120} width={1} height={1} />
        <rect x={122} y={126} width={1} height={1} />
        <rect x={121} y={133} width={1} height={1} />
        <rect x={124} y={141} width={1} height={1} />
        <rect x={120} y={149} width={1} height={1} />
      </g>

      {/* Lantern posts */}
      <g>
        <rect x={102} y={112} width={1} height={30} className="fill-dark-burgundy" />
        <rect x={99} y={112} width={7} height={1} className="fill-dark-burgundy" />
        <rect x={101} y={115} width={3} height={4} className="fill-soft-pink" />
        <rect x={102} y={116} width={1} height={2} className="fill-cream" />
        <circle cx={102.5} cy={117} r={9} fill="url(#opening-lamp-glow)" className="opening-glow" />
        <ellipse
          cx={102}
          cy={144}
          rx={13}
          ry={4}
          fill="url(#opening-ground-glow)"
          className="opening-glow"
          style={{ animationDelay: '-4s' }}
        />

        <rect x={146} y={112} width={1} height={30} className="fill-dark-burgundy" />
        <rect x={143} y={112} width={7} height={1} className="fill-dark-burgundy" />
        <rect x={145} y={115} width={3} height={4} className="fill-soft-pink" />
        <rect x={146} y={116} width={1} height={2} className="fill-cream" />
        <circle
          cx={146.5}
          cy={117}
          r={9}
          fill="url(#opening-lamp-glow)"
          className="opening-glow"
          style={{ animationDelay: '-2s' }}
        />
        <ellipse
          cx={146}
          cy={145}
          rx={13}
          ry={4}
          fill="url(#opening-ground-glow)"
          className="opening-glow"
          style={{ animationDelay: '-6s' }}
        />
      </g>

      <Flower x={74} y={138} tone="fill-soft-pink" />
      <Flower x={79} y={143} tone="fill-dusty-pink" />
      <Flower x={90} y={139} tone="fill-cream" />
      <Flower x={152} y={140} tone="fill-soft-pink" />
      <Flower x={158} y={146} tone="fill-cream" />
      <Flower x={168} y={141} tone="fill-dusty-pink" />
    </svg>
  )
}

export function ForegroundLayer() {
  return (
    <svg {...sceneSvgProps}>
      <Pine x={14} baseY={158} scale={1.65} className="opening-ink-fill" />
      <Pine x={226} baseY={158} scale={1.5} className="opening-ink-fill" />

      <path
        d="M0 150 H8 V148 H15 V150 H22 V147 H30 V149 H38 V146 H46 V149 H54 V147 H62 V150 H72 V148 H80 V151 H90 V148 H100 V150 H110 V147 H120 V149 H130 V147 H140 V150 H150 V148 H160 V151 H170 V148 H180 V150 H190 V147 H200 V149 H208 V146 H216 V149 H224 V147 H232 V150 H240 V160 H0 Z"
        className="opening-ink-fill"
      />

      <g className="opening-ink-fill">
        {[4, 9, 13, 26, 34, 42, 58, 66, 74, 84, 188, 196, 205, 214, 222, 230].map((x, index) => (
          <rect key={x} x={x} y={142 + (index % 3)} width={1} height={4 + (index % 4)} />
        ))}
      </g>

      <Flower x={16} y={150} tone="fill-soft-pink" />
      <Flower x={22} y={147} tone="fill-dusty-pink" />
      <Flower x={28} y={152} tone="fill-cream" />
      <Flower x={44} y={149} tone="fill-soft-pink" />
      <Flower x={57} y={151} tone="fill-cream" />
      <Flower x={68} y={148} tone="fill-dusty-pink" />
      <Flower x={88} y={150} tone="fill-soft-pink" />
      <Flower x={112} y={153} tone="fill-cream" />
      <Flower x={132} y={152} tone="fill-dusty-pink" />
      <Flower x={152} y={149} tone="fill-cream" />
      <Flower x={172} y={151} tone="fill-soft-pink" />
      <Flower x={188} y={148} tone="fill-dusty-pink" />
      <Flower x={202} y={151} tone="fill-soft-pink" />
      <Flower x={218} y={148} tone="fill-cream" />
    </svg>
  )
}
