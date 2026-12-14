import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import {
  PixelBadge,
  PixelButton,
  PixelDivider,
  PixelPanel,
} from '../components/ui'
import { fadeUp, staggerChildren } from '../lib/motion'
import { cn } from '../lib/cn'

/*
 * TEMPORARY design-system reference screen.
 *
 * Purpose: review colour, type, components and atmosphere in one place before
 * the Opening scene exists. This file is replaced by the scene router later.
 */

const coreColors = [
  {
    name: 'Deep Burgundy',
    hex: '#321725',
    className: 'bg-deep-burgundy',
    role: 'Surface · panels, dialog frames',
  },
  {
    name: 'Dark Burgundy',
    hex: '#24101F',
    className: 'bg-dark-burgundy',
    role: 'Deep wells · text on light',
  },
  {
    name: 'Dusty Pink',
    hex: '#B86F83',
    className: 'bg-dusty-pink',
    role: 'Primary · actions, focus',
  },
  {
    name: 'Soft Pink',
    hex: '#E9B7C5',
    className: 'bg-soft-pink',
    role: 'Secondary · hover, highlights',
  },
  {
    name: 'Cream',
    hex: '#F3E5D5',
    className: 'bg-cream',
    role: 'Accent · paper, letters',
  },
  {
    name: 'Warm White',
    hex: '#FFF8F2',
    className: 'bg-warm-white',
    role: 'Text · primary copy',
  },
  {
    name: 'Dark Purple',
    hex: '#211A35',
    className: 'bg-dark-purple',
    role: 'Background · the night',
  },
]

const semanticTokens = [
  { token: 'background', value: '#211A35', className: 'bg-background' },
  { token: 'surface', value: '#321725', className: 'bg-surface' },
  { token: 'surface-raised', value: '#3B1E2C', className: 'bg-surface-raised' },
  { token: 'primary', value: '#B86F83', className: 'bg-primary' },
  { token: 'secondary', value: '#E9B7C5', className: 'bg-secondary' },
  { token: 'accent', value: '#F3E5D5', className: 'bg-accent' },
  { token: 'text', value: '#FFF8F2', className: 'bg-text' },
  { token: 'text-muted', value: '#CBB9BC', className: 'bg-text-muted' },
  {
    token: 'border',
    value: 'soft pink / 20%',
    className: 'border-2 border-border-strong',
  },
  {
    token: 'interactive',
    value: 'warm white / 6%',
    className: 'bg-interactive border border-border',
  },
]

const pixelScale = [
  'text-pixel-2xs',
  'text-pixel-xs',
  'text-pixel-sm',
  'text-pixel-base',
  'text-pixel-lg',
] as const

function Section({
  index,
  title,
  description,
  children,
}: {
  index: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="section border-t border-border">
      <header className="mb-7 flex flex-col gap-2 sm:mb-9">
        <div className="flex items-center gap-3">
          <span className="type-pixel text-primary/80">{index}</span>
          <h2 className="font-pixel text-pixel-sm text-text uppercase">
            {title}
          </h2>
        </div>
        {description ? (
          <p className="type-body-lg max-w-2xl text-text-muted">
            {description}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  )
}

function ColorCard({ color }: { color: (typeof coreColors)[number] }) {
  return (
    <figure className="overflow-hidden border border-border bg-surface">
      <div className={cn('h-20 border-b border-border', color.className)} />
      <figcaption className="stack-xs p-4">
        <p className="font-pixel text-pixel-2xs text-text uppercase">
          {color.name}
        </p>
        <p className="type-caption text-text-muted">{color.hex}</p>
        <p className="type-caption text-text-subtle">{color.role}</p>
      </figcaption>
    </figure>
  )
}

function MotionCard({ step, title }: { step: string; title: string }) {
  return (
    <motion.li
      variants={fadeUp}
      className="border-2 border-border bg-surface p-4"
    >
      <span className="font-pixel text-pixel-2xs text-primary/80">{step}</span>
      <p className="type-body-lg mt-2 leading-snug text-text">{title}</p>
    </motion.li>
  )
}

export function DesignSystemPreview() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-background">
      {/* Atmosphere layers — all aria-hidden decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,111,131,0.26),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(50,23,37,0.7),transparent_58%)]" />
        <div className="scanlines absolute inset-0" />
        <div className="film-grain absolute inset-0" />
        <span className="animate-float absolute top-[14%] left-[9%] size-1 bg-soft-pink" />
        <span className="animate-flicker absolute top-[22%] right-[14%] size-1 bg-cream" />
        <span className="animate-drift absolute top-[46%] left-[86%] size-1 bg-dusty-pink" />
        <span className="animate-float absolute top-[68%] left-[16%] size-1 bg-warm-white/70" />
      </div>

      <div className="container-page relative">
        {/* Masthead */}
        <header className="flex items-center justify-between gap-4 py-6">
          <PixelBadge tone="cream">design system · v0.2</PixelBadge>
          <span className="font-pixel text-pixel-2xs text-text-subtle uppercase">
            preview build
          </span>
        </header>

        {/* Hero */}
        <div className="pb-14 sm:pb-20">
          <p className="type-pixel text-primary">
            a little world, just for you
          </p>
          <h1 className="type-display-lg mt-6 text-text">
            A Little World,
            <br />
            <em className="text-primary italic">Just for You.</em>
          </h1>
          <p className="type-lede mt-6 max-w-xl text-text-muted">
            An interactive pixel-cinematic birthday experience. Explore a
            hand-lit pixel world, play small games, answer a few secret
            questions, and find what is waiting at the end.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PixelButton size="lg">
              Enter the world
              <ArrowRight aria-hidden="true" className="size-4" />
            </PixelButton>
            <PixelButton variant="ghost" size="lg">
              Read the letter
            </PixelButton>
          </div>
          <p className="type-caption mt-5 text-text-subtle">
            Self-hosted fonts · reduced-motion aware · mobile-first
          </p>
        </div>

        <Section
          index="01"
          title="Core palette"
          description="Seven hues, used verbatim. Dark purple holds the night, deep burgundy builds the surfaces, dusty and soft pink carry warmth, cream and warm white carry the light."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {coreColors.map((color) => (
              <ColorCard key={color.name} color={color} />
            ))}
          </div>
        </Section>

        <Section
          index="02"
          title="Semantic tokens"
          description="Components consume roles, not raw hues. Changing a role here re-skins the whole experience without touching a scene."
        >
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {semanticTokens.map((item) => (
              <div
                key={item.token}
                className="flex items-center gap-3 border border-border bg-surface p-3"
              >
                <span
                  aria-hidden="true"
                  className={cn('size-8 shrink-0', item.className)}
                />
                <div className="min-w-0">
                  <p className="type-caption font-semibold text-text">
                    {item.token}
                  </p>
                  <p className="type-caption truncate text-text-subtle">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          index="03"
          title="Typography"
          description="Cormorant Garamond for emotion, Inter for reading, Press Start 2P for the machine talking back to you. The pixel face never carries a paragraph."
        >
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="stack-md border border-border bg-surface p-5 sm:p-6">
              <span className="type-overline text-text-subtle">
                Cormorant Garamond · display-md
              </span>
              <p className="type-display-md text-text">
                Some worlds are{' '}
                <em className="text-primary italic">built</em> in a single
                evening.
              </p>
              <p className="type-body-lg text-text-muted">
                This is Inter at 17–19px with 1.7 leading. Long-form paragraphs
                should feel like a letter read by candlelight — warm, unhurried,
                and never like a landing page.
              </p>
              <p className="type-display-sm text-secondary italic">
                “I kept a small light on, in case you came back.”
              </p>
              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <PixelBadge tone="rose">Inter · body</PixelBadge>
                <PixelBadge tone="cream">Cormorant · display</PixelBadge>
                <PixelBadge tone="burgundy">Press Start 2P · UI</PixelBadge>
              </div>
            </div>

            <div className="stack-md border border-border bg-surface p-5 sm:p-6">
              <span className="type-overline text-text-subtle">
                Press Start 2P · game UI scale
              </span>
              <dl className="stack-md">
                {pixelScale.map((token, i) => (
                  <div key={token}>
                    <dt className="type-caption text-text-subtle">{token}</dt>
                    <dd
                      className={cn(
                        'mt-1.5 font-pixel text-text uppercase',
                        token,
                      )}
                    >
                      {['hearts 03', 'level 01', 'a secret letter', 'surprise', 'the end'][i]}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="type-body-sm text-text-muted">
                Pixel type is reserved for labels, HUD values and short game
                lines. Anything longer switches to Inter.
              </p>
            </div>
          </div>
        </Section>

        <Section
          index="04"
          title="Components"
          description="Buttons press into the frame. Panels carry corner studs, a hard offset shadow and no glass. Cream panels are paper; raised burgundy panels are for moments that need gravity."
        >
          <div className="stack-lg">
            <div className="stack-md">
              <div className="flex flex-wrap items-center gap-3">
                <PixelButton>
                  Primary
                  <Heart aria-hidden="true" className="size-3.5" />
                </PixelButton>
                <PixelButton variant="secondary">Secondary</PixelButton>
                <PixelButton variant="ghost">Ghost</PixelButton>
                <PixelButton disabled>Disabled</PixelButton>
              </div>
              <div className="flex flex-wrap items-end gap-3">
                <PixelButton size="sm">Small</PixelButton>
                <PixelButton size="md">Medium</PixelButton>
                <PixelButton size="lg">
                  Large
                  <Sparkles aria-hidden="true" className="size-4" />
                </PixelButton>
              </div>
            </div>

            <PixelDivider label="component sheet" />

            <div className="grid gap-5 md:grid-cols-2">
              <PixelPanel title="System" eyebrow="HUD">
                <p className="type-body-lg text-text-muted">
                  The world is still asleep. Somewhere in it, a letter is
                  waiting for someone who knows where to look.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <PixelBadge tone="rose">
                    <Heart aria-hidden="true" className="size-2.5" />
                    hearts 03
                  </PixelBadge>
                  <PixelBadge tone="cream">autosave on</PixelBadge>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <PixelButton size="sm">
                    Begin
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </PixelButton>
                  <PixelButton variant="ghost" size="sm">
                    Later
                  </PixelButton>
                </div>
              </PixelPanel>

              <PixelPanel tone="cream" title="A note, folded twice">
                <p className="type-lede text-dark-burgundy">
                  If you found this, you already know the way back. The world
                  is small, but I built all of it for you.
                </p>
                <p className="type-body-lg mt-4 text-right text-dark-burgundy/80 italic">
                  — always, me
                </p>
              </PixelPanel>

              <PixelPanel tone="burgundy" title="Plot twist" padding="sm">
                <p className="type-body-lg text-text/85">
                  Raised burgundy panels are for moments that need gravity: the
                  reveal, the last line, the thing left unsaid.
                </p>
              </PixelPanel>

              <PixelPanel padding="sm" studs={false}>
                <div className="stack-md">
                  <PixelDivider />
                  <p className="type-body-lg text-text-muted">
                    Unfilled panels are used inside scenes, where a full dialog
                    frame would compete with the pixel art.
                  </p>
                  <PixelDivider label="no studs" />
                </div>
              </PixelPanel>
            </div>
          </div>
        </Section>

        <Section
          index="05"
          title="Layout & spacing"
          description="One page container, one narrow column, one prose measure. Sections and stacks keep vertical rhythm identical across scenes."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { name: 'container-page', value: '72rem · fluid gutter' },
              { name: 'container-narrow', value: '42rem · centered' },
              { name: 'container-prose', value: '65ch · reading measure' },
            ].map((item) => (
              <div
                key={item.name}
                className="stack-xs border border-border bg-surface p-4"
              >
                <p className="type-caption font-semibold text-text">
                  .{item.name}
                </p>
                <p className="type-caption text-text-subtle">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {['.section', '.section-tight', '.stack-sm', '.stack-md', '.stack-lg'].map(
              (item) => (
                <span
                  key={item}
                  className="border border-border px-3 py-1.5 font-pixel text-pixel-2xs text-text-muted"
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </Section>

        <Section
          index="06"
          title="Motion"
          description="Three speeds. UI answers in 220ms, content arrives in 400ms, scenes hand off over 900ms with the cinematic ease. CSS ambient animation is opt-in only."
        >
          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={staggerChildren(0.09)}
            className="grid gap-3 sm:grid-cols-3"
          >
            <MotionCard step="220ms · ease-soft" title="Press, hover, badge pop" />
            <MotionCard
              step="400ms · ease-cinematic"
              title="Dialog and card reveal"
            />
            <MotionCard step="900ms · ease-cinematic" title="Scene transition" />
          </motion.ul>
        </Section>

        <footer className="border-t border-border py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="type-pixel text-text-subtle">
                end of reference sheet
              </p>
              <p className="type-body mt-3 max-w-xl text-text-muted">
                This screen is temporary. It will be replaced by the Opening
                scene, which becomes the visual quality benchmark for every
                scene after it.
              </p>
            </div>
            <PixelBadge tone="burgundy">next · opening scene</PixelBadge>
          </div>
        </footer>
      </div>

      <div
        aria-hidden="true"
        className="vignette pointer-events-none fixed inset-0"
      />
    </main>
  )
}
