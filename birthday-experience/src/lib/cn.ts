import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Merge conditional class names and resolve conflicting Tailwind utilities.
 * Later classes win, which makes component variants predictable:
 *   cn('px-4 shadow-pixel', 'px-2 shadow-none') -> 'px-2 shadow-none'
 *
 * The project's custom font-size tokens (text-pixel-*, text-display-*,
 * text-body-*, text-lede, text-caption from theme.css) must be registered
 * as a font-size group — otherwise tailwind-merge misclassifies them as
 * text colors and silently drops them when a text color class follows,
 * leaving elements at the inherited body font size.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'caption',
            'body-sm',
            'body',
            'body-lg',
            'lede',
            'display-sm',
            'display-md',
            'display-lg',
            'pixel-2xs',
            'pixel-xs',
            'pixel-sm',
            'pixel-base',
            'pixel-lg',
            'pixel-xl',
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
