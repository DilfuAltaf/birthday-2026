import { PixelHeart, type PixelHeartTone } from '../../components/ui/PixelHeart'

/*
 * Diary-page atmosphere for the Secret Feelings Quiz: a deep burgundy
 * to dark-purple wash with a few pixel hearts drifting at the edges.
 * Quiet on purpose — the cream diary panel carries the scene.
 */

const FLOATING_HEARTS: { tone: PixelHeartTone; className: string; delay: string }[] = [
  { tone: 'soft', className: 'top-[16%] left-[8%] h-6 w-7 opacity-70', delay: '0s' },
  { tone: 'dusty', className: 'top-[24%] right-[10%] h-5 w-6 opacity-60', delay: '-2s' },
  { tone: 'cream', className: 'top-[58%] left-[5%] h-4 w-5 opacity-50', delay: '-4s' },
  { tone: 'soft', className: 'top-[68%] right-[7%] h-6 w-7 opacity-60', delay: '-1s' },
  { tone: 'dusty', className: 'top-[82%] left-[14%] h-4 w-5 opacity-45', delay: '-3s' },
  { tone: 'cream', className: 'top-[86%] right-[16%] h-5 w-6 opacity-50', delay: '-5s' },
]

export function DiaryBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_38%,rgb(233_183_197/0.12),transparent_70%),linear-gradient(180deg,#171125_0%,var(--color-dark-purple)_45%,var(--color-deep-burgundy)_100%)]" />

      {/* Tiny star/sparkle dots */}
      <span className="absolute top-[12%] left-[22%] size-1 bg-cream opacity-60" />
      <span className="absolute top-[20%] left-[64%] size-1 bg-soft-pink opacity-50" />
      <span className="absolute top-[10%] right-[24%] size-1 bg-warm-white opacity-60" />
      <span className="absolute top-[42%] left-[30%] size-1 bg-soft-pink opacity-40" />
      <span className="absolute top-[36%] right-[32%] size-1 bg-cream opacity-45" />
      <span className="absolute top-[74%] left-[40%] size-1 bg-warm-white opacity-40" />
      <span className="absolute top-[80%] right-[42%] size-1 bg-soft-pink opacity-40" />

      {FLOATING_HEARTS.map((heart, index) => (
        <span
          key={index}
          className="animate-float absolute"
          style={{ animationDelay: heart.delay }}
        >
          <PixelHeart tone={heart.tone} className={heart.className} />
        </span>
      ))}
    </div>
  )
}
