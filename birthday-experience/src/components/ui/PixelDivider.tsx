import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../lib/cn'

export type PixelDividerProps = ComponentPropsWithRef<'div'> & {
  /** Optional centered label, e.g. "SCENE 01". */
  label?: string
}

/**
 * One-pixel rule broken by square ornaments. Purely decorative chrome:
 * it is hidden from assistive tech unless it carries a label.
 */
export function PixelDivider({
  label,
  className,
  ...props
}: PixelDividerProps) {
  return (
    <div
      role={label ? 'separator' : undefined}
      aria-hidden={label ? undefined : true}
      className={cn('flex items-center gap-3 text-primary/60', className)}
      {...props}
    >
      <span className="h-px flex-1 bg-current" />
      <span aria-hidden="true" className="size-1.5 bg-current" />
      {label ? (
        <span className="font-pixel text-pixel-2xs leading-none uppercase">
          {label}
        </span>
      ) : null}
      <span aria-hidden="true" className="size-1.5 bg-current" />
      <span className="h-px flex-1 bg-current" />
    </div>
  )
}
