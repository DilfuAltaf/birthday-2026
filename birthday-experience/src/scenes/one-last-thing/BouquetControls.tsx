import { RotateCcw } from 'lucide-react'
import { PixelBadge, PixelButton } from '../../components/ui'

/**
 * HTML overlay for the 3D view: the drag hint and the reset-view
 * button. The hint never intercepts drags; only the button takes
 * pointer events. Keyboard users can Tab to the button (or focus
 * the canvas region and use arrow keys — see BouquetCanvas).
 */
export function BouquetControls({ onReset }: { onReset?: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex flex-wrap items-center justify-center gap-3 px-4 sm:bottom-5">
      <PixelBadge tone="cream">Drag to explore</PixelBadge>
      {onReset ? (
        <PixelButton
          variant="secondary"
          size="sm"
          onClick={onReset}
          className="pointer-events-auto min-h-11"
        >
          <RotateCcw aria-hidden="true" className="size-3.5 shrink-0" />
          Reset view
        </PixelButton>
      ) : null}
    </div>
  )
}
