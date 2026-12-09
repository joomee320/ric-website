/**
 * Home page (/). Composes the Home sections from the hifi frame (D14).
 * Presentational only: Doc content and the call-to-action buttons arrive as props.
 *
 * Sections, top to bottom (Figma: hifi Home):
 *   Hero            photograph, hero_title, hero_subtitle, Apply / Donate
 *   MissionSection  mission_headline, mission_statement
 *   CtaRow          "Be part of the next cohort", Donate / Apply
 * The header and footer come from the root layout, not this page.
 */

import type { SiteContent } from '@/lib/cms/schema';
import type { CtaItem } from '@/components/ui/ButtonLink';
import { CtaRow } from '@/components/home/CtaRow';
import { Hero } from '@/components/home/Hero';
import { MissionSection } from '@/components/home/MissionSection';

export function HomePage({
  content,
  ctaItems,
  heroImage,
}: {
  content: SiteContent['home_page'];
  ctaItems: readonly CtaItem[];
  heroImage?: { src: string; alt: string };
}) {
  return (
    <main>
      <Hero title={content.hero_title} subtitle={content.hero_subtitle} ctaItems={ctaItems} image={heroImage} />
      <MissionSection headline={content.mission_headline} markdown={content.mission_statement} />
      <CtaRow items={ctaItems} />
    </main>
  );
}
