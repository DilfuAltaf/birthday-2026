import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../lib/cn'

export type PixelBadgeTone = 'rose' | 'cream' | 'burgundy'

export type PixelBadgeProps = ComponentPropsWithRef<'span'> & {
  tone?: PixelBadgeTone
}

const toneClasses: Record<PixelBadgeTone, string> = {
  rose: 'border-primary/45 bg-primary/15 text-secondary',
  cream: 'border-accent/40 bg-accent/10 text-accent',
  burgundy: 'border-primary/30 bg-surface-raised text-secondary',
}

/** Compact HUD label: level, hearts left, "new", timestamps. */
export function PixelBadge({
  tone = 'rose',
  className,
  children,
  ...props
}: PixelBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-2 py-1 font-pixel text-pixel-2xs leading-none uppercase',
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
