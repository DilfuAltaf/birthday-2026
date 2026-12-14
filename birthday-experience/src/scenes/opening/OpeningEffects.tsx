import { cn } from '../../lib/cn'

const motes = [
  { left: '9%', top: '62%', size: 2, tone: 'bg-soft-pink/50', delay: 1, duration: 17 },
  { left: '18%', top: '48%', size: 1, tone: 'bg-cream/60', delay: 5, duration: 21 },
  { left: '29%', top: '74%', size: 2, tone: 'bg-dusty-pink/50', delay: 9, duration: 19 },
  { left: '42%', top: '55%', size: 1, tone: 'bg-warm-white/50', delay: 3, duration: 23 },
  { left: '67%', top: '68%', size: 2, tone: 'bg-soft-pink/40', delay: 7, duration: 18 },
  { left: '78%', top: '51%', size: 1, tone: 'bg-cream/50', delay: 11, duration: 22 },
  { left: '91%', top: '66%', size: 2, tone: 'bg-dusty-pink/40', delay: 4, duration: 20 },
]

const fireflies = [
  { left: '35%', top: '63%', delay: 0, duration: 10 },
  { left: '61%', top: '57%', delay: 2.5, duration: 12 },
  { left: '73%', top: '72%', delay: 5, duration: 9 },
  { left: '24%', top: '70%', delay: 7.5, duration: 13 },
]

/**
 * Foreground atmosphere: warm scrim for text contrast, dust motes, fireflies,
 * and the shared CRT/vignette chrome. Pure decoration, never interactive.
 */
export function OpeningEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="opening-scrim absolute inset-0" />

      {motes.map((mote) => (
        <span
          key={`${mote.left}-${mote.top}`}
          className={cn('opening-mote absolute', mote.tone)}
          style={{
            left: mote.left,
            top: mote.top,
            width: mote.size,
            height: mote.size,
            animationDelay: `-${mote.delay}s`,
            animationDuration: `${mote.duration}s`,
          }}
        />
      ))}

      {fireflies.map((firefly) => (
        <span
          key={`${firefly.left}-${firefly.top}`}
          className="opening-firefly absolute size-[3px] bg-cream shadow-[0_0_12px_2px_rgba(233,183,197,0.35)]"
          style={{
            left: firefly.left,
            top: firefly.top,
            animationDelay: `-${firefly.delay}s`,
            animationDuration: `${firefly.duration}s`,
          }}
        />
      ))}

      <div className="scanlines absolute inset-0 opacity-20" />
      <div className="film-grain absolute inset-0" />
      <div className="vignette absolute inset-0" />
    </div>
  )
}
