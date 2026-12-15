import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PixelButton, PixelHeart } from '../../components/ui'
import { EASE_CINEMATIC } from '../../lib/motion'
import { playPop } from '../../lib/sfx'
import { PixelDecoration } from '../birthday/PixelDecorations'
import '../intro/intro.css'

export type WelcomeSceneProps = {
  /** Continue into the existing Opening Scene. */
  onYes: () => void
}

const NO_MESSAGES = [
  'Are you sure?',
  'Wait, why not? :(',
  'Hehe, try again!',
  'You know you want to!',
] as const

const STARS = Array.from({ length: 26 }, (_, i) => {
  const seed = (i * 69621 + 1237) >>> 0
  return {
    left: `${(seed % 97) + 1}%`,
    top: `${((seed >> 7) % 82) + 4}%`,
    delay: `${-((i * 37) % 28) / 10}s`,
    pink: i % 3 === 0,
  }
})

const HEART_BURST = [
  { left: '46%', top: '58%', tone: 'soft' as const, delay: '0s' },
  { left: '52%', top: '54%', tone: 'dusty' as const, delay: '0.12s' },
  { left: '49%', top: '62%', tone: 'cream' as const, delay: '0.24s' },
]

type Point = { x: number; y: number }

/**
 * Dilfu introduces himself first (a short animated hello overlay —
 * "I'm the developer of this little world"), then the welcome
 * invitation is revealed: "Hey, beautiful!" with a YES! that proceeds
 * into the Opening Scene, and a playful NO that hops to a new random
 * spot only when it is clicked (mouse, touch, or keyboard) — every
 * click moves it, indefinitely, cycling through gentle reaction
 * lines. Hovering, approaching, or focusing the button never moves
 * it, and it always stays clickable.
 */
export function WelcomeScene({ onYes }: WelcomeSceneProps) {
  const prefersReducedMotion = useReducedMotion()
  const reduced = prefersReducedMotion === true

  const containerRef = useRef<HTMLElement>(null)
  const yesRef = useRef<HTMLSpanElement>(null)
  const noRef = useRef<HTMLSpanElement>(null)
  const acceptedRef = useRef(false)

  const [noPos, setNoPos] = useState<Point | null>(null)
  const [dodgeCount, setDodgeCount] = useState(0)
  const [message, setMessage] = useState<string | null>(null)
  const [accepted, setAccepted] = useState(false)
  const [introVisible, setIntroVisible] = useState(true)

  // Dilfu introduces himself first; the invitation underneath is
  // revealed when the overlay fades (a tap/click dismisses it early,
  // and reduced-motion visitors only get a brief hold).
  useEffect(() => {
    if (!introVisible) return
    const timer = window.setTimeout(
      () => setIntroVisible(false),
      reduced ? 900 : 3400,
    )
    return () => window.clearTimeout(timer)
  }, [introVisible, reduced])

  const introDelay = (seconds: number) => (reduced ? seconds * 0.25 : seconds)

  // Park the NO button beside YES (measured from the YES button so
  // the starting spot is exact), then let it roam absolutely.
  useEffect(() => {
    const container = containerRef.current
    const yesSlot = yesRef.current
    const noButton = noRef.current
    if (!container || !yesSlot || !noButton || noPos) return
    const frame = window.requestAnimationFrame(() => {
      const containerRect = container.getBoundingClientRect()
      const yesRect = yesSlot.getBoundingClientRect()
      const noWidth = noButton.offsetWidth || 110
      const gap = 18
      const x =
        yesRect.right - containerRect.left + gap + noWidth / 2
      const y = yesRect.top - containerRect.top + yesRect.height / 2
      setNoPos({
        x: Math.min(x, containerRect.width - noWidth / 2 - 14),
        y,
      })
    })
    return () => window.cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The one and only movement trigger: a click on NO (see handleNoClick).
  // No limit and no cooldown — every click hops to a fresh spot.
  const dodge = () => {
    const container = containerRef.current
    const noButton = noRef.current
    const yesButton = yesRef.current
    if (!container || !noButton || !yesButton || acceptedRef.current) return

    const containerRect = container.getBoundingClientRect()
    const yesRect = yesButton.getBoundingClientRect()
    const width = noButton.offsetWidth || 120
    const height = noButton.offsetHeight || 48
    const margin = 14

    // Keep clear of the YES button (with breathing room) and of the
    // centred heading block, so the message stays readable.
    const yesZone = {
      left: yesRect.left - containerRect.left - 26,
      right: yesRect.right - containerRect.left + 26,
      top: yesRect.top - containerRect.top - 26,
      bottom: yesRect.bottom - containerRect.top + 26,
    }
    const headingZone = {
      left: containerRect.width * 0.18,
      right: containerRect.width * 0.82,
      top: containerRect.height * 0.16,
      bottom: containerRect.height * 0.52,
    }
    const current = noPos ?? {
      x: containerRect.width / 2 + 90,
      y: containerRect.height / 2,
    }

    let best: Point | null = null
    let bestScore = -1
    for (let attempt = 0; attempt < 48; attempt++) {
      const x = margin + width / 2 + Math.random() * Math.max(1, containerRect.width - (margin + width / 2) * 2)
      const y = margin + height / 2 + Math.random() * Math.max(1, containerRect.height - (margin + height / 2) * 2)
      const rect = { left: x - width / 2, right: x + width / 2, top: y - height / 2, bottom: y + height / 2 }
      const hitsYes =
        rect.left < yesZone.right && rect.right > yesZone.left && rect.top < yesZone.bottom && rect.bottom > yesZone.top
      const hitsHeading =
        rect.left < headingZone.right &&
        rect.right > headingZone.left &&
        rect.top < headingZone.bottom &&
        rect.bottom > headingZone.top
      if (hitsYes || hitsHeading) continue
      const travel = Math.hypot(x - current.x, y - current.y)
      if (travel > bestScore) {
        bestScore = travel
        best = { x, y }
      }
      if (travel > 260) {
        best = { x, y }
        break
      }
    }

    if (best) setNoPos(best)
    const next = dodgeCount + 1
    setDodgeCount(next)
    setMessage(NO_MESSAGES[Math.min(next - 1, NO_MESSAGES.length - 1)])
  }

  const handleNoClick = () => {
    if (acceptedRef.current) return
    playPop(1.35)
    dodge()
  }

  const handleYes = () => {
    if (acceptedRef.current) return
    playPop(1)
    acceptedRef.current = true
    setAccepted(true)
    setMessage(null)
    window.setTimeout(onYes, reduced ? 220 : 950)
  }

  return (
    <motion.main
      ref={containerRef}
      className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-background select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
    >
      {/* Romantic night atmosphere. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgb(184_111_131/0.26),transparent_62%),linear-gradient(180deg,var(--color-dark-purple)_0%,var(--color-deep-burgundy)_70%,var(--color-dark-burgundy)_100%)]"
      />
      {STARS.map((star, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="intro-star absolute size-1"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            backgroundColor: star.pink ? 'var(--color-soft-pink)' : 'var(--color-cream)',
          }}
        />
      ))}
      <PixelDecoration kind="star" className="animate-float absolute top-[14%] left-[12%] h-5 w-5 text-soft-pink/60" />
      <PixelDecoration kind="heart" className="animate-float absolute top-[22%] right-[14%] h-4 w-5 text-primary/60" />
      <PixelDecoration kind="flower" className="animate-float absolute bottom-[26%] left-[8%] h-5 w-4 text-secondary/50" />

      {/* Garden silhouette along the bottom. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full sm:h-52"
        shapeRendering="crispEdges"
      >
        <g fill="#160b20">
          <rect x={0} y={150} width={1440} height={70} />
          <circle cx={90} cy={150} r={58} />
          <circle cx={280} cy={162} r={72} />
          <circle cx={720} cy={156} r={64} />
          <circle cx={1160} cy={162} r={72} />
          <circle cx={1360} cy={150} r={58} />
        </g>
        <g fill="#24101f">
          <rect x={452} y={118} width={14} height={58} />
          <rect x={972} y={118} width={14} height={58} />
          <rect x={420} y={130} width={600} height={10} />
        </g>
        <g>
          {[150, 330, 620, 900, 1090, 1300].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={158} r={11} fill={i % 2 ? '#c9899e' : '#e9b7c5'} />
              <circle cx={x - 4} cy={154} r={5} fill="#f3e5d5" opacity={0.8} />
            </g>
          ))}
        </g>
      </svg>

      {/* The invitation. */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-16 pb-40 text-center sm:pb-44">
        <PixelDecoration kind="heart" className="h-5 w-5 text-primary" />
        <h1 className="type-display-md mt-6 text-cream">
          Hey, <em className="text-secondary italic">beautiful!</em>
        </h1>
        <p className="type-lede mt-4 font-display text-soft-pink italic">
          Would you like to play a game with me?
        </p>

        <div className="relative mt-10 flex h-16 w-full max-w-xl items-start justify-center gap-4 pt-2">
          <span ref={yesRef} className="relative inline-flex">
            <PixelButton
              size="lg"
              onClick={handleYes}
              disabled={accepted}
              className={accepted ? 'scale-110' : undefined}
            >
              Yes!
            </PixelButton>
            {accepted
              ? HEART_BURST.map((heart, i) => (
                  <span
                    key={i}
                    aria-hidden="true"
                    className="intro-heart-pop pointer-events-none absolute"
                    style={{ left: heart.left, top: heart.top, animationDelay: heart.delay }}
                  >
                    <PixelHeart tone={heart.tone} className="h-6 w-7" />
                  </span>
                ))
              : null}
          </span>

          {/* Placeholder keeps the in-flow layout stable until measured. */}
          <span aria-hidden="true" className="w-[7.5rem] shrink-0" />
        </div>

        <div aria-live="polite" className="mt-2 flex h-8 items-start justify-center">
          {message ? (
            <p className="type-body font-display text-lg text-cream italic [text-shadow:0_1px_10px_rgb(20_10_23/0.9)]">
              {message}
            </p>
          ) : null}
        </div>
      </div>

      {/* The evasive NO button, roaming the viewport once measured. */}
      <span
        ref={noRef}
        className="welcome-no-btn absolute z-20 inline-flex"
        style={
          noPos
            ? {
                left: noPos.x,
                top: noPos.y,
                transform: 'translate(-50%, -50%)',
              }
            : { left: '62%', top: '62%', visibility: 'hidden' }
        }
      >
        <PixelButton
          variant="secondary"
          size="lg"
          onClick={handleNoClick}
          aria-label="No"
          className="touch-manipulation"
        >
          No
        </PixelButton>
      </span>

      {/* Dilfu introduces himself before the invitation is revealed. */}
      <AnimatePresence>
        {introVisible ? (
          <motion.div
            key="dilfu-intro"
            role="button"
            tabIndex={0}
            aria-label="Continue"
            className="absolute inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-dark-burgundy/72 px-6 text-center backdrop-blur-[2px] focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            onClick={() => {
              playPop(0.9)
              setIntroVisible(false)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                playPop(0.9)
                setIntroVisible(false)
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: introDelay(0.15), duration: 0.5, ease: 'easeOut' }}
            >
              <PixelDecoration kind="heart" className="h-6 w-7 text-primary" />
            </motion.div>
            <motion.p
              className="font-pixel mt-6 text-pixel-2xs text-soft-pink/80 uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: introDelay(0.3), duration: 0.5, ease: 'easeOut' }}
            >
              A hello from
            </motion.p>
            <motion.p
              className="type-display-sm mt-3 text-cream"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: introDelay(0.55), duration: 0.55, ease: 'easeOut' }}
            >
              Hello, I&rsquo;m Dilfu.
            </motion.p>
            <motion.p
              className="type-body mt-3 max-w-md text-text-muted"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: introDelay(1.05), duration: 0.55, ease: 'easeOut' }}
            >
              I&rsquo;m the developer of this little world.
            </motion.p>
            <motion.p
              className="font-pixel mt-10 text-pixel-2xs text-text-subtle/70 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: introDelay(1.6), duration: 0.5 }}
            >
              Tap to continue
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <p role="status" aria-live="polite" className="sr-only">
        {accepted ? 'Yes! Opening the little world.' : (message ?? '')}
      </p>
    </motion.main>
  )
}
