import type { ComponentPropsWithRef } from 'react'
import { cn } from '../../lib/cn'

export type PixelButtonVariant = 'primary' | 'secondary' | 'ghost'
export type PixelButtonSize = 'sm' | 'md' | 'lg'

export type PixelButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: PixelButtonVariant
  size?: PixelButtonSize
  fullWidth?: boolean
}

const sizeClasses: Record<PixelButtonSize, string> = {
  sm: 'min-h-9 px-3 py-2 text-pixel-2xs shadow-pixel-sm active:translate-x-[2px] active:translate-y-[2px]',
  md: 'min-h-11 px-4 py-3 text-pixel-xs shadow-pixel active:translate-x-[4px] active:translate-y-[4px]',
  lg: 'min-h-13 px-6 py-4 text-pixel-sm shadow-pixel active:translate-x-[4px] active:translate-y-[4px]',
}

const variantClasses: Record<PixelButtonVariant, string> = {
  primary:
    'border-primary bg-primary text-dark-burgundy hover:border-secondary hover:bg-secondary active:bg-primary-active',
  secondary:
    'border-primary/40 bg-surface text-text hover:border-primary/70 hover:bg-surface-raised',
  ghost:
    'border-transparent bg-transparent text-secondary shadow-none hover:bg-interactive hover:text-text active:translate-x-0 active:translate-y-0',
}

/**
 * The single button primitive for the whole experience.
 * Sharp corners, hard offset shadow, 4px press travel — arcade hardware feel.
 */
export function PixelButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  type = 'button',
  ...props
}: PixelButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'relative inline-flex select-none items-center justify-center gap-2 border-2 font-pixel uppercase whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-soft',
        'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
        'disabled:pointer-events-none disabled:translate-x-0 disabled:translate-y-0 disabled:opacity-45 disabled:shadow-none',
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  )
}
