import { useState } from 'react'
import { ImagePlus } from 'lucide-react'
import { cn } from '../../lib/cn'
import { aspectClass, placeholderToneClass } from './memoryStyles'
import { PixelDecoration } from './PixelDecorations'
import type { WallMemory } from './birthdayData'

/**
 * One framed card in the endless wall. Real photos stay sharp —
 * pixelation is never applied to media, only to frames/decor.
 * Entries without media render a labelled placeholder frame; video
 * entries fall back to their poster (or the placeholder) on error.
 */
export function MemoryCard({ memory }: { memory: WallMemory }) {
  const [videoFailed, setVideoFailed] = useState(false)
  const fallbackSrc = memory.posterSrc ?? memory.imageSrc

  return (
    <figure className="overflow-hidden rounded-[3px] border-2 border-cream/25 bg-deep-burgundy shadow-[4px_4px_0_0_rgb(20_10_23/0.55)]">
      {memory.videoSrc && !videoFailed ? (
        <video
          className={cn(aspectClass[memory.aspect], 'w-full object-cover')}
          src={memory.videoSrc}
          poster={fallbackSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
        />
      ) : fallbackSrc ? (
        <img
          src={fallbackSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={cn(aspectClass[memory.aspect], 'w-full object-cover')}
        />
      ) : (
        <div
          className={cn(
            aspectClass[memory.aspect],
            'relative flex w-full flex-col items-center justify-center gap-2 bg-gradient-to-br px-3 text-center',
            placeholderToneClass[memory.tone],
          )}
        >
          <ImagePlus aria-hidden="true" className="size-5 text-cream/70" />
          <span className="font-pixel text-pixel-2xs text-cream/75 uppercase">
            memory placeholder
          </span>
          <PixelDecoration kind="heart" className="absolute right-2 bottom-2 h-2.5 w-3 text-cream/50" />
        </div>
      )}
    </figure>
  )
}
