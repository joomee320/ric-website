/**
 * Photo archive grid (docs/decisions.md D9, D12).
 * Presentational only. Photographs and captions arrive as props from lib/site.ts.
 * No lightbox: that would need browser code, which D13 does not allow here.
 */

import Image from 'next/image';

export type PhotoGroup = {
  year: string;
  photos: readonly { src: string; alt: string; caption: string }[];
};

export function PhotoGrid({ groups }: { groups: readonly PhotoGroup[] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Photo archive</h1>
        {groups.map((group) => (
          <div key={group.year} className="mt-12">
            <h2 className="font-serif text-3xl tracking-tight text-ink">{group.year}</h2>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {group.photos.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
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
          </div>
        ))}
      </div>
    </section>
  );
}
