/**
 * FAQ list (current public site → Frequently Asked Questions).
 * Presentational only. Data: faq_list (question, answer).
 * Each question is a disclosure so the answer stays in the page HTML.
 */

import { RichText } from '@/components/ui/RichText';
import type { SiteContent } from '@/lib/cms/schema';

export function FaqList({ items }: { items: SiteContent['faq_list'] }) {
  return (
    <div className="mt-10 border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-line">
          <summary className="cursor-pointer list-none py-4 font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive [&::-webkit-details-marker]:hidden">
            <span className="flex items-start justify-between gap-6">
              {item.question}
              <span className="text-olive group-open:hidden" aria-hidden="true">
                +
              </span>
              <span className="hidden text-olive group-open:inline" aria-hidden="true">
                –
              </span>
            </span>
          </summary>
          <div className="pb-5 text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
            <RichText markdown={item.answer} />
          </div>
        </details>
      ))}
    </div>
  );
}
