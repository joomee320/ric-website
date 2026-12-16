/**
 * "Ready to apply?" band (Figma: hifi Itinerary → bottom band).
 * Fixed design copy, not Doc fields. Both buttons point to /apply, where the
 * program info and the application form are (docs/decisions.md D9).
 */

import { ButtonLink } from '@/components/ui/ButtonLink';

export function ApplyBand() {
  return (
    <section className="bg-band">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-20">
        <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Ready to apply?</h2>
        <p className="mt-3 text-muted">Open to Cambodian Americans ages 21–26.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/apply" variant="soft">
            View program info
          </ButtonLink>
          <ButtonLink href="/apply" variant="solid">
            Start application
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
