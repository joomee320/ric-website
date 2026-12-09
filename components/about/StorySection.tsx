/**
 * About story (Figma: hifi About Us → Our story).
 * Presentational only. Data: about_us.story_text.
 * The "Our Story" heading is fixed text.
 * The photograph is a file in public/ (D12), passed in as a prop.
 */

import Image from 'next/image';
import { RichText } from '@/components/ui/RichText';

export function StorySection({
  markdown,
  image,
}: {
  markdown: string;
  image?: { src: string; alt: string };
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        {image ? (
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              className="object-cover"
              sizes="(min-width: 768px) 40vw, 100vw"
            />
          </div>
        ) : (
          <div className="aspect-square rounded-lg bg-stone-200" aria-hidden="true" />
        )}
        <div>
          <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Our Story</h1>
          <div className="mt-6 text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-4">
            <RichText markdown={markdown} />
          </div>
        </div>
      </div>
    </section>
  );
}
