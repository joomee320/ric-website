/**
 * Apply page (/apply). Program Info from the Doc, then the embedded Google Form.
 * Presentational only. The form URL arrives as a prop from lib/site.ts.
 *
 * The custom form at /apply/form (docs/decisions.md D19) is built but NOT linked:
 * Google's bot check rejects its server-side submissions (see D19, "Status").
 * To switch to it later, set APPLY_LINKS href to '/apply/form' and remove the
 * "application" section below (and the `form` prop).
 */

import type { SiteContent } from '@/lib/cms/schema';
import { ProgramInfo } from '@/components/apply/ProgramInfo';
import { EmbedFrame } from '@/components/ui/EmbedFrame';
import type { CtaItem } from '@/components/ui/ButtonLink';

const APPLY_LINKS: readonly CtaItem[] = [{ href: '#application', label: 'Apply Today', variant: 'solid' }];

export function ApplyPage({
  content,
  form,
  support,
}: {
  content: SiteContent['program_info'];
  form: { embedUrl: string; pageUrl: string };
  support: { email: string; donateUrl: string };
}) {
  return (
    <main>
      <ProgramInfo content={content} links={APPLY_LINKS} support={support} />
      <section id="application" className="bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-serif text-3xl tracking-tight text-ink">Apply Today</h2>
          {form.pageUrl ? (
            <div className="mt-6">
              <EmbedFrame title="Apply Today" embedUrl={form.embedUrl} pageUrl={form.pageUrl} />
            </div>
          ) : (
            <p className="mt-4 text-muted">The application form link has not been added yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}
