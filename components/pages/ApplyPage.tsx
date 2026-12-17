/**
 * Apply page (/apply). Program Info from the Doc, with an Apply Today button to the
 * application form at /apply/form (docs/decisions.md D9, D19).
 * Presentational only.
 */

import type { SiteContent } from '@/lib/cms/schema';
import { ProgramInfo } from '@/components/apply/ProgramInfo';
import type { CtaItem } from '@/components/ui/ButtonLink';

const APPLY_LINKS: readonly CtaItem[] = [{ href: '/apply/form', label: 'Apply Today', variant: 'solid' }];

export function ApplyPage({
  content,
  support,
}: {
  content: SiteContent['program_info'];
  support: { email: string; donateUrl: string };
}) {
  return (
    <main>
      <ProgramInfo content={content} links={APPLY_LINKS} support={support} />
    </main>
  );
}
