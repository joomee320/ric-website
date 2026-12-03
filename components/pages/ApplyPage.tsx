/**
 * Apply page (/apply). Program Info from the Doc, then the application form (D9).
 * Presentational only. The form URL arrives as a prop from lib/site.ts.
 * EmbedFrame stays a link fallback until the Google Form URL is set.
 */

import type { SiteContent } from '@/lib/cms/schema';
import { ProgramInfo } from '@/components/apply/ProgramInfo';
import { EmbedFrame } from '@/components/ui/EmbedFrame';
import type { CtaItem } from '@/components/ui/ButtonLink';

const APPLY_LINKS: readonly CtaItem[] = [
  { href: '/itinerary', label: 'View itinerary', variant: 'soft' },
  { href: '#application', label: 'Start application', variant: 'solid' },
];

export function ApplyPage({
  content,
  form,
}: {
  content: SiteContent['program_info'];
  form: { embedUrl: string; pageUrl: string };
}) {
  return (
    <main>
      <ProgramInfo content={content} links={APPLY_LINKS} />
      <section id="application" className="bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-serif text-3xl tracking-tight text-ink">Application</h2>
          {form.pageUrl ? (
            <div className="mt-6">
              <EmbedFrame title="Open the application form" embedUrl={form.embedUrl} pageUrl={form.pageUrl} />
            </div>
          ) : (
            <p className="mt-4 text-muted">The application form link has not been added yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}
