/**
 * "Our partners" (Figma: hifi Community → partner organizations).
 * Presentational only. Partners arrive as props from lib/site.ts → COMMUNITY
 * (D16).
 */

import Image from 'next/image';

export type Partner = { name: string; location: string; bio: string; src: string; alt: string };

export function PartnersSection({ partners }: { partners: readonly Partner[] }) {
  return (
    <section className="bg-band">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs uppercase tracking-widest text-olive">Partner organizations</p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">Our partners</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {partners.map((partner) => (
            <li key={partner.src} className="overflow-hidden rounded-lg border border-line bg-white">
              <div className="relative aspect-[16/9] bg-band">
                <Image src={partner.src} alt={partner.alt} fill className="object-cover" sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <div className="p-5">
                <p className="font-semibold text-ink">{partner.name}</p>
                <p className="text-sm text-muted">{partner.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{partner.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
