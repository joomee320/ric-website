/**
 * Simple hand-drawn map of Cambodia, drawn as an SVG (replaces a map photo).
 * City pins are not drawn here: StopsSection overlays them as HTML, placed as
 * percentages of this drawing (lib/site.ts → ITINERARY_ASSETS.mapPins).
 * The viewBox is 640x480, so a pin for drawing point (x, y) sits at
 * left (x + 20) / 640, top (y + 10) / 480.
 * The outline is an original, simplified drawing (not traced from a map service),
 * so there is nothing to license or credit. It is not meant for navigation.
 * Presentational only: no props, no data, no client code.
 */

// Rough border, clockwise from the west. Plain x,y points in the 640x480 (viewBox -20 -10) drawing.
const OUTLINE =
  'M34,150 L40,130 L56,125 L95,65 L150,55 L200,50 L270,50 L320,55 L400,85 L450,55 ' +
  'L500,45 L555,20 L560,50 L540,100 L530,150 L550,190 L560,250 L520,260 L490,285 ' +
  'L440,295 L400,315 L390,325 L370,350 L340,390 L300,395 L290,440 L245,448 L230,435 ' +
  'L185,425 L150,425 L130,395 L100,355 L90,325 L60,320 L35,270 L55,225 L45,190 Z';

export function CambodiaMap() {
  return (
    <svg
      viewBox="-20 -10 640 480"
      role="img"
      aria-labelledby="cambodia-map-title cambodia-map-desc"
      className="absolute inset-0 h-full w-full"
      >
      <title id="cambodia-map-title">Map of Cambodia</title>
      <desc id="cambodia-map-desc">
        Simple outline of Cambodia with Thailand to the west, Laos to the north and Vietnam to the east.
      </desc>

      <path d={OUTLINE} fill="var(--color-olive-soft)" stroke="var(--color-olive)" strokeWidth="3" strokeLinejoin="round" />

      <g fill="var(--color-muted)" fontSize="14" letterSpacing="1">
        <text x="-10" y="30">THAILAND</text>
        <text x="330" y="25">LAOS</text>
        <text x="545" y="340">VIETNAM</text>
        <text x="-10" y="440">GULF OF THAILAND</text>
      </g>
    </svg>
  );
}
