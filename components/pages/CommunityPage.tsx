/**
 * Community page (/community), docs/decisions.md D16. Replaces the photo archive.
 * Presentational only. Everything arrives as props (from lib/site.ts, not the Doc).
 *
 * Sections, top to bottom (Figma: hifi Community):
 *   intro             "Our community" and one paragraph
 *   CohortsSection    "Meet our cohorts": one grid per year
 *   PartnersSection   "Our partners"
 *   CtaRow            "Be part of the next cohort"
 */

import { CohortsSection, type Cohort } from '@/components/community/CohortsSection';
import { PartnersSection, type Partner } from '@/components/community/PartnersSection';
import { CtaRow } from '@/components/home/CtaRow';
import type { CtaItem } from '@/components/ui/ButtonLink';

export function CommunityPage({
  intro,
  cohorts,
  partners,
  ctaItems,
}: {
  intro: string;
  cohorts: readonly Cohort[];
  partners: readonly Partner[];
  ctaItems: readonly CtaItem[];
}) {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs uppercase tracking-widest text-olive">Community</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink md:text-5xl">Our community</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{intro}</p>
        </div>
      </section>
      <CohortsSection cohorts={cohorts} />
      <PartnersSection partners={partners} />
      <CtaRow items={ctaItems} />
    </main>
  );
}
