/**
 * "Moments from past trips" photo grid (docs/decisions.md D17).
 * Presentational only. Photos and captions arrive as props from
 * lib/site.ts → ITINERARY_ASSETS.gallery. No lightbox: that would need browser code (D13).
 */

import Image from 'next/image';

export type GalleryPhoto = { src: string; alt: string; caption: string };

export function GallerySection({ photos }: { photos: readonly GalleryPhoto[] }) {
  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <li key={photo.src}>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-band">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
