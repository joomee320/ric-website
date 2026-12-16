/**
 * "Meet our cohorts" (Figma: hifi Community → cohorts).
 * Presentational only. Cohorts, names and states arrive as props from
 * lib/site.ts → COMMUNITY (D16).
 */

import Image from 'next/image';

export type Cohort = {
  year: string;
  participants: readonly { name: string; hometown: string; src: string; alt: string }[];
};

export function CohortsSection({ cohorts }: { cohorts: readonly Cohort[] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <p className="text-xs uppercase tracking-widest text-olive">Past participants</p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">Meet our cohorts</h2>
        {cohorts.map((cohort) => (
          <div key={cohort.year} className="mt-10">
            <h3 className="text-lg font-semibold text-ink">Cohort {cohort.year}</h3>
            <p className="text-sm text-muted">
              {cohort.participants.length} {cohort.participants.length === 1 ? 'participant' : 'participants'}
            </p>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cohort.participants.map((person) => (
                <li key={person.src} className="overflow-hidden rounded-lg border border-line bg-white">
                  <div className="relative aspect-square bg-band">
                    <Image
                      src={person.src}
                      alt={person.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-ink">{person.name}</p>
                    <p className="text-sm text-muted">{person.hometown}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
