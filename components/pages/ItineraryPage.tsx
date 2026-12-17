/**
 * Itinerary page (/itinerary), docs/decisions.md D15.
 * Presentational only. Doc content and the fixed images arrive as props.
 *
 * Sections, top to bottom (Figma: hifi Itinerary):
 *   intro               "Sample itinerary", itinerary.intro, itinerary.intro_note
 *   StopsSection        map and one card per stop
 *   ActivitiesSection   "What you'll do", one card per activity
 *   GallerySection      "Moments from past trips", photos with captions (D17)
 *   ApplyBand           "Ready to apply?"
 */

import type { SiteContent } from '@/lib/cms/schema';
import { ActivitiesSection } from '@/components/itinerary/ActivitiesSection';
import { ApplyBand } from '@/components/itinerary/ApplyBand';
import { GallerySection, type GalleryPhoto } from '@/components/itinerary/GallerySection';
import { StopsSection } from '@/components/itinerary/StopsSection';
import { RichText } from '@/components/ui/RichText';

type Assets = {
  map: { src: string; alt: string };
  mapPins: readonly { x: number; y: number }[];
  gallery: readonly GalleryPhoto[];
  activities: readonly { src: string; alt: string }[];
};

export function ItineraryPage() {
  return <StubNotice title="Itinerary" />;
export function ItineraryPage({ content, assets }: { content: SiteContent['itinerary']; assets: Assets }) {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs uppercase tracking-widest text-olive">Itinerary</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink md:text-5xl">Sample itinerary</h1>
          <div className="mt-4 max-w-2xl text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
            <RichText markdown={content.intro} />
          </div>
          <p className="mt-2 max-w-2xl text-base italic text-muted">{content.intro_note}</p>
          <StopsSection stops={content.stops} pins={assets.mapPins} />
          <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">What you&rsquo;ll do</h2>
          <ActivitiesSection activities={content.activities} assets={assets.activities} />
          <h2 className="mt-16 font-serif text-3xl tracking-tight text-ink">Moments from past trips</h2>
          <GallerySection photos={assets.gallery} />
        </div>
      </section>
      <ApplyBand />
    </main>
  );
}
