/**
 * FAQ page (/faq).
 * Presentational only. Questions and answers arrive as props from faq_list.
 */

import type { SiteContent } from '@/lib/cms/schema';
import { FaqList } from '@/components/faq/FaqList';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function FaqPage({ items }: { items: SiteContent['faq_list'] }) {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Frequently Asked Questions</h1>
        <FaqList items={items} />
        <div className="mt-10">
          <ButtonLink href="/apply" variant="solid">
            Apply Today
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
