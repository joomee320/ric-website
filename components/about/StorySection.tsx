/**
 * About story (Figma: hifi About Us → Our story).
 * Presentational only. Data: about_us.story_text.
 * The "About us" label and "Our story" heading are fixed text.
 * The photograph is a placeholder until a file is added under public/.
 */

import { RichText } from '@/components/ui/RichText';

export function StorySection({ markdown }: { markdown: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        <div className="aspect-square rounded-lg bg-stone-200" aria-hidden="true" />
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-olive uppercase">About us</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink md:text-5xl">Our story</h1>
          <div className="mt-6 text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-4">
            <RichText markdown={markdown} />
          </div>
        </div>
      </div>
    </section>
  );
}
