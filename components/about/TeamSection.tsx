/**
 * About team (Figma: hifi About Us → Program directors).
 * Presentational only. Data: about_us.team (name, role, bio).
 * Photos are not Doc fields. Each card shows a placeholder until a file exists.
 */

import { RichText } from '@/components/ui/RichText';
import type { SiteContent } from '@/lib/cms/schema';

export function TeamSection({ team }: { team: SiteContent['about_us']['team'] }) {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-medium tracking-[0.16em] text-olive uppercase">The team</p>
        <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink">Our Program Directors</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {team.map((person) => (
            <li key={person.name} className="overflow-hidden rounded-lg border border-line bg-white">
              <div className="aspect-[4/3] bg-stone-200" aria-hidden="true" />
              <div className="px-6 py-5">
                <h3 className="font-serif text-2xl text-ink">{person.name}</h3>
                <p className="mt-1 text-sm text-muted">{person.role}</p>
                <div className="mt-4 text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-4">
                  <RichText markdown={person.bio} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
