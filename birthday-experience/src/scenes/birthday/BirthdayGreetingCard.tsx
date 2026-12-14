import { forwardRef } from 'react'
import { PixelDecoration } from './PixelDecorations'

/**
 * The centered birthday message, floating above the memories wall.
 * Dark burgundy translucent card with dusty-pink/cream accents and
 * a few quiet pixel ornaments in the corners — never over the text.
 */
export const BirthdayGreetingCard = forwardRef<HTMLHeadingElement>(function BirthdayGreetingCard(
  _props,
  ref,
) {
  return (
    <div className="pixel-inset-line relative w-full max-w-2xl border-2 border-dusty-pink/35 bg-deep-burgundy/75 shadow-panel backdrop-blur-sm">
      <span aria-hidden="true" className="pixel-studs pointer-events-none absolute inset-0 [--stud-color:rgb(233_183_197/0.45)]" />

      <PixelDecoration
        kind="heart"
        className="absolute -top-2.5 -left-2.5 h-4 w-5 text-dusty-pink"
      />
      <PixelDecoration
        kind="star"
        className="absolute -top-2.5 -right-2.5 h-4 w-4 text-cream/80"
      />
      <PixelDecoration
        kind="flower"
        className="absolute -bottom-3 -left-2.5 h-5 w-4 text-soft-pink/80"
      />
      <PixelDecoration
        kind="heart"
        className="absolute -right-2.5 -bottom-3 h-4 w-5 text-soft-pink"
      />

      <div className="relative px-5 py-8 text-center sm:px-10 sm:py-10">
        <p className="font-pixel text-pixel-2xs tracking-wide text-soft-pink/75 uppercase sm:text-pixel-xs">
          A little message, just for you
        </p>

        <h1
          ref={ref}
          tabIndex={-1}
          className="type-display-md mt-4 text-cream focus:outline-none"
          style={{ fontSize: 'clamp(2rem, 6vw, 3.25rem)' }}
        >
          Happy Birthday, <em className="text-secondary italic">Marusya.</em>
        </h1>

        <p className="type-lede mt-3 text-soft-pink">
          Today, this little world is yours.
        </p>

        <div className="type-body mx-auto mt-6 max-w-xl space-y-4 text-left text-warm-white/90 sm:text-center">
          <p>
            I don&rsquo;t think a little website could ever hold everything I wanted
            to say, but I wanted to make something special for you anyway.
          </p>
          <p>
            Thank you for all the little moments, the unexpected laughs, the random
            conversations, and the memories that somehow became worth keeping.
          </p>
          <p>
            I hope this new chapter brings you beautiful surprises, exciting
            adventures, and countless reasons to smile. I hope you get to see more
            of the world, discover wonderful things, and find happiness in the
            smallest moments.
          </p>
          <p>
            And if there&rsquo;s one thing I want you to remember today, it&rsquo;s
            this:
          </p>
        </div>

        <p className="mt-7 flex items-start justify-center gap-3">
          <PixelDecoration kind="heart" className="mt-2 h-3.5 w-4 shrink-0 text-dusty-pink" />
          <span className="type-display-sm text-glow-soft text-secondary" style={{ fontSize: 'clamp(1.5rem, 4.5vw, 2.25rem)' }}>
            I&rsquo;m really glad our paths crossed, Marusya.
          </span>
          <PixelDecoration kind="heart" className="mt-2 h-3.5 w-4 shrink-0 text-dusty-pink" />
        </p>

        <p className="type-body mx-auto mt-7 max-w-xl text-left text-warm-white/85 sm:text-center">
          This little world was made just for you. Take your time, explore every
          corner, and enjoy your special day. You deserve all the happiness coming
          your way.
        </p>
      </div>
    </div>
  )
})
