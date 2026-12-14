import { useId, type ComponentPropsWithRef } from 'react'
import { cn } from '../../lib/cn'

export type PixelPanelTone = 'default' | 'burgundy' | 'cream'
export type PixelPanelPadding = 'none' | 'sm' | 'md'

export type PixelPanelProps = ComponentPropsWithRef<'div'> & {
  tone?: PixelPanelTone
  /** Optional game-dialog header. Also becomes the panel's accessible name. */
  title?: string
  /** Small meta label pinned to the right of the header. */
  eyebrow?: string
  padding?: PixelPanelPadding
  /** Hardware corner studs. Disable for nested/compact panels. */
  studs?: boolean
}

const toneStyles = {
  default: {
    panel: 'border-border bg-surface text-text',
    header: 'border-border',
    marker: 'bg-primary',
    eyebrow: 'text-text-muted',
    studs: '[--stud-color:rgb(233_183_197_/_0.35)]',
  },
  burgundy: {
    panel: 'border-primary/35 bg-surface-raised text-text',
    header: 'border-primary/20',
    marker: 'bg-secondary',
    eyebrow: 'text-secondary/70',
    studs: '[--stud-color:rgb(233_183_197_/_0.45)]',
  },
  cream: {
    panel: 'border-dark-burgundy/40 bg-accent text-dark-burgundy',
    header: 'border-dark-burgundy/15',
    marker: 'bg-primary',
    eyebrow: 'text-dark-burgundy/70',
    studs: '[--stud-color:rgb(36_16_31_/_0.3)]',
  },
} as const

const paddingClasses: Record<PixelPanelPadding, string> = {
  none: '',
  sm: 'px-3 py-3 sm:px-4 sm:py-4',
  md: 'px-4 py-4 sm:px-6 sm:py-6',
}

/**
 * Game-style panel/dialog frame. Used for letters, quiz cards and HUD boxes.
 * `tone="cream"` inverts to paper-like styling for in-world letters.
 */
export function PixelPanel({
  tone = 'default',
  title,
  eyebrow,
  padding = 'md',
  studs = true,
  className,
  children,
  ...props
}: PixelPanelProps) {
  const titleId = useId()

  return (
    <div
      role={title ? 'group' : undefined}
      aria-labelledby={title ? titleId : undefined}
      className={cn(
        'relative border-2 shadow-panel',
        toneStyles[tone].panel,
        className,
      )}
      {...props}
    >
      {studs ? (
        <span
          aria-hidden="true"
          className={cn(
            'pixel-studs pointer-events-none absolute inset-0',
            toneStyles[tone].studs,
          )}
        />
      ) : null}

      {title ? (
        <div
          className={cn(
            'relative flex items-center gap-3 border-b px-4 py-3',
            toneStyles[tone].header,
          )}
        >
          <span
            aria-hidden="true"
            className={cn('size-2 shrink-0', toneStyles[tone].marker)}
          />
          <h2
            id={titleId}
            className="font-pixel text-pixel-2xs leading-none uppercase"
          >
            {title}
          </h2>
          {eyebrow ? (
            <span
              className={cn(
                'ml-auto font-pixel text-pixel-2xs leading-none uppercase',
                toneStyles[tone].eyebrow,
              )}
            >
              {eyebrow}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className={cn('relative', paddingClasses[padding])}>
        {children}
      </div>
    </div>
  )
}
