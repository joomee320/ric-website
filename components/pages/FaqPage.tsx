/**
 * FAQ page (/faq).
 * Presentational only. Questions and answers arrive as props from faq_list.
 *
 * Sections, top to bottom:
 *   question list
 *   CtaRow        "Be part of the next cohort"
 */

import type { SiteContent } from '@/lib/cms/schema';
import { FaqList } from '@/components/faq/FaqList';
import { CtaRow } from '@/components/home/CtaRow';
import type { CtaItem } from '@/components/ui/ButtonLink';

export function FaqPage({
  items,
  ctaItems,
}: {
  items: SiteContent['faq_list'];
  ctaItems: readonly CtaItem[];
}) {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Frequently Asked Questions</h1>
          <FaqList items={items} />
        </div>
      </section>
      <CtaRow items={ctaItems} />
    </main>
  );
}
