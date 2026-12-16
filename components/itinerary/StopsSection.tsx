/**
 * Itinerary stops (Figma: hifi Itinerary → map and stop cards).
 * Presentational only. Data: itinerary.stops (city, days, description).
 * The map image and pin positions are fixed in code (lib/site.ts → ITINERARY_ASSETS);
 * pins match stops by position, so a stop without a pin is still listed as a card.
 */

import Image from 'next/image';
import { RichText } from '@/components/ui/RichText';
import type { SiteContent } from '@/lib/cms/schema';

type Pin = { x: number; y: number };

export function StopsSection({
  stops,
  map,
  pins,
}: {
  stops: SiteContent['itinerary']['stops'];
  map: { src: string; alt: string };
  pins: readonly Pin[];
}) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-[3fr_2fr]">
      <div className="relative min-h-72 overflow-hidden rounded-lg bg-band md:min-h-96">
        <Image src={map.src} alt={map.alt} fill className="object-contain" sizes="(min-width: 768px) 60vw, 100vw" />
        {stops.map((stop, index) => {
          const pin = pins[index];
          if (!pin) return null;
          return (
            <div
              key={stop.city}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2"
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-olive text-xs font-medium text-white">
                {index + 1}
              </span>
              <span className="rounded bg-white px-2 py-0.5 text-xs font-medium text-ink shadow-sm">{stop.city}</span>
            </div>
          );
        })}
      </div>
      <ol className="flex flex-col gap-4">
        {stops.map((stop, index) => (
          <li key={stop.city} className="rounded-lg border border-line bg-white p-5">
            <p className="text-xs uppercase tracking-widest text-muted">Stop {index + 1}</p>
            <h3 className="mt-2 font-serif text-2xl text-ink">{stop.city}</h3>
            <p className="mt-1 text-sm font-medium text-ink">{stop.days}</p>
            <div className="mt-3 text-sm leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
              <RichText markdown={stop.description} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
