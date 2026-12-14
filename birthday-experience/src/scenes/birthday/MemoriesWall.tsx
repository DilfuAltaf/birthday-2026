import { cn } from '../../lib/cn'
import { WALL_COLUMNS, WALL_COLUMN_MOTION } from './birthdayData'
import { MemoryColumn } from './MemoryColumn'
import './birthday.css'

const PARTICLES = [
  { left: '6%', top: '12%', size: 3, duration: 5.2, delay: 0.4, tone: 'bg-soft-pink' },
  { left: '14%', top: '38%', size: 2, duration: 7.1, delay: 1.8, tone: 'bg-cream' },
  { left: '23%', top: '66%', size: 3, duration: 6.3, delay: 2.6, tone: 'bg-dusty-pink' },
  { left: '31%', top: '22%', size: 2, duration: 5.8, delay: 0.9, tone: 'bg-cream' },
  { left: '44%', top: '9%', size: 2, duration: 7.6, delay: 3.1, tone: 'bg-soft-pink' },
  { left: '52%', top: '48%', size: 3, duration: 6.9, delay: 1.2, tone: 'bg-cream' },
  { left: '61%', top: '30%', size: 2, duration: 5.4, delay: 2.2, tone: 'bg-dusty-pink' },
  { left: '69%', top: '74%', size: 3, duration: 7.3, delay: 0.6, tone: 'bg-soft-pink' },
  { left: '77%', top: '16%', size: 2, duration: 6.1, delay: 2.9, tone: 'bg-cream' },
  { left: '85%', top: '55%', size: 3, duration: 5.6, delay: 1.5, tone: 'bg-dusty-pink' },
  { left: '92%', top: '28%', size: 2, duration: 7.9, delay: 3.4, tone: 'bg-soft-pink' },
  { left: '38%', top: '84%', size: 2, duration: 6.6, delay: 2.4, tone: 'bg-cream' },
] as const

/**
 * Pixelated Endless Memories Wall — the full-screen background
 * behind the birthday greeting. Four vertical columns (fewer on
 * smaller viewports) scroll downward in seamless CSS loops, each
 * at its own speed and offset. Purely decorative: hidden from
 * assistive technology, with the same memories reachable as real
 * content in the gallery below.
 */
export function MemoriesWall() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-background-deep">
      <div className="memories-wall px-2 pt-2 sm:px-4 sm:pt-4">
        {WALL_COLUMNS.map((column, index) => (
          <MemoryColumn
            key={column[0].id}
            memories={column}
            durationSeconds={WALL_COLUMN_MOTION[index].durationSeconds}
            delaySeconds={WALL_COLUMN_MOTION[index].delaySeconds}
          />
        ))}
      </div>

      {/* Cinematic treatment: burgundy wash, centre glow, particles, vignette. */}
      <div className="pointer-events-none absolute inset-0 bg-dark-burgundy/58" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(233_183_197/0.10)_0%,transparent_55%)]" />
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          className={cn('mem-particle pointer-events-none absolute', particle.tone)}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}s`,
            animationDelay: `-${particle.delay}s`,
          }}
        />
      ))}
      <div className="vignette pointer-events-none absolute inset-0" />
    </div>
  )
}
