/**
 * The main title. Cormorant Garamond carries the romance; the pixel face is
 * never used here. Mobile steps down one display size so the cottage stays
 * visible above the title block.
 */
export function OpeningTitle() {
  return (
    <h1
      id="opening-title"
      className="type-display-md text-text sm:text-display-lg"
    >
      <span className="block">A Little World,</span>
      <span className="mt-1 block italic text-primary">Just for You.</span>
    </h1>
  )
}
