/**
 * Static fallback illustration used when WebGL is unavailable or
 * the 3D canvas fails to initialise — same bouquet silhouette and
 * palette as the 3D scene, drawn as flat layered SVG shapes.
 */

const ROSES: readonly { x: number; y: number; r: number; outer: string; inner: string }[] = [
  { x: 200, y: 118, r: 44, outer: '#A63A55', inner: '#86294A' },
  { x: 128, y: 140, r: 36, outer: '#C98AA0', inner: '#B86F83' },
  { x: 272, y: 140, r: 36, outer: '#EEC3D2', inner: '#E2A8BF' },
  { x: 158, y: 178, r: 34, outer: '#B86F83', inner: '#A35F73' },
  { x: 242, y: 178, r: 34, outer: '#A63A55', inner: '#86294A' },
  { x: 200, y: 196, r: 32, outer: '#F6E8D4', inner: '#EEDDC0' },
  { x: 104, y: 188, r: 28, outer: '#EEC3D2', inner: '#E2A8BF' },
  { x: 296, y: 188, r: 28, outer: '#C98AA0', inner: '#B86F83' },
]

function Rose({ x, y, r, outer, inner }: (typeof ROSES)[number]) {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2
    return {
      cx: x + Math.cos(angle) * r * 0.52,
      cy: y + Math.sin(angle) * r * 0.52,
    }
  })
  return (
    <g>
      {petals.map((petal, i) => (
        <circle key={i} cx={petal.cx} cy={petal.cy} r={r * 0.48} fill={outer} />
      ))}
      <circle cx={x} cy={y} r={r * 0.62} fill={inner} />
      <circle cx={x} cy={y} r={r * 0.34} fill={outer} />
      <circle cx={x} cy={y} r={r * 0.16} fill={inner} />
    </g>
  )
}

export function BouquetFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" role="img" aria-label="Illustration of a rose bouquet">
      <svg viewBox="0 0 400 380" className="h-full max-h-[520px] w-auto" shapeRendering="auto">
        {/* Back fan: layered paper points rising behind the roses —
            burgundy outer, dusty middle, cream peeking between. */}
        <path d="M78 214 L106 108 L140 182 L172 84 L206 176 L244 88 L276 178 L306 116 L322 214 Z" fill="#6E344E" />
        <path d="M98 216 L124 128 L156 190 L188 104 L220 186 L254 108 L284 190 L302 216 Z" fill="#C9899E" />
        <path d="M132 202 L160 132 L190 188 L224 126 L254 184 L272 202 Z" fill="#F3E5D5" />

        {ROSES.map((rose, i) => (
          <Rose key={i} {...rose} />
        ))}

        {/* Front wrap: overlapping sheets with diagonal flap edges,
            gathering to uneven paper points at the bottom. */}
        <path d="M92 222 L200 202 L308 222 L244 338 L228 322 L200 348 L172 322 L156 338 Z" fill="#63304A" />
        <path d="M112 230 L196 210 L204 296 L168 336 L128 288 Z" fill="#C9899E" />
        <path d="M198 212 L288 230 L262 300 L216 330 L202 282 Z" fill="#BE7F97" />
        <path d="M238 224 L282 234 L256 288 L224 272 Z" fill="#F3E5D5" />

        {/* Ribbon band + bow with two forked tails. */}
        <rect x="170" y="316" width="60" height="15" fill="#A35F73" transform="rotate(-3 200 324)" />
        <path d="M192 332 L178 366 L190 358 L198 370 L208 336 Z" fill="#C9899E" />
        <path d="M208 334 L224 372 L214 362 L204 374 L198 338 Z" fill="#B86F83" />
        <ellipse cx="168" cy="322" rx="27" ry="12" fill="#C9899E" transform="rotate(-28 168 322)" />
        <ellipse cx="234" cy="328" rx="25" ry="11" fill="#C98AA0" transform="rotate(18 234 328)" />
        <circle cx="200" cy="325" r="10" fill="#A35F73" />
      </svg>
    </div>
  )
}
