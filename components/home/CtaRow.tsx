/**
 * Home call-to-action band (Figma: hifi Home → "Be part of the next cohort").
 * The heading and the age line are fixed design copy, not Doc fields.
 * Buttons come from CTA_ITEMS via props.
 */

import { ButtonLink, type CtaItem } from '@/components/ui/ButtonLink';

export function CtaRow({ items }: { items: readonly CtaItem[] }) {
  return (
    <section className="bg-band">
      <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-20">
        <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Be part of the next cohort</h2>
        <p className="mt-3 text-muted">Open to Cambodian Americans ages 21–26.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {items.map((item) => (
            <ButtonLink key={item.href} href={item.href} variant={item.variant}>
              {item.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  );
}
