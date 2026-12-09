/**
 * Photo archive page (/photo-archive).
 * Presentational only. Photographs are files in public/ (D9, D12), passed in as props.
 *
 * Sections, top to bottom:
 *   PhotoGrid   trip photographs grouped by year
 *   CtaRow      "Be part of the next cohort"
 */

import { PhotoGrid, type PhotoGroup } from '@/components/photo-archive/PhotoGrid';
import { CtaRow } from '@/components/home/CtaRow';
import type { CtaItem } from '@/components/ui/ButtonLink';

export function PhotoArchivePage({
  groups,
  ctaItems,
}: {
  groups: readonly PhotoGroup[];
  ctaItems: readonly CtaItem[];
}) {
  return (
    <main>
      <PhotoGrid groups={groups} />
      <CtaRow items={ctaItems} />
    </main>
  );
}
