/**
 * About page (/about). Composes the hifi About Us frame (D14).
 * Presentational only: Doc content and the call-to-action buttons arrive as props.
 *
 * Sections, top to bottom:
 *   StorySection  photograph, "Our Story", about_us.story_text
 *   TeamSection   program director cards from about_us.team
 *   CtaRow        "Be part of the next cohort"
 */

import type { SiteContent } from '@/lib/cms/schema';
import { StorySection } from '@/components/about/StorySection';
import { TeamSection } from '@/components/about/TeamSection';
import { CtaRow } from '@/components/home/CtaRow';
import type { CtaItem } from '@/components/ui/ButtonLink';

export function AboutPage({
  content,
  ctaItems,
  storyImage,
  teamPhotos,
}: {
  content: SiteContent['about_us'];
  ctaItems: readonly CtaItem[];
  storyImage?: { src: string; alt: string };
  teamPhotos?: Readonly<Record<string, { src: string; alt: string }>>;
}) {
  return (
    <main>
      <StorySection markdown={content.story_text} image={storyImage} />
      <TeamSection team={content.team} photos={teamPhotos} />
      <CtaRow items={ctaItems} />
    </main>
  );
}
