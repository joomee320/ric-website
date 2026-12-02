/**
 * Home mission section (Figma: hifi Home → mission block).
 * Presentational only.
 * Data: home_page.mission_headline and home_page.mission_statement.
 * The "Our mission" label is fixed text, not from the Doc (docs/content-model.md).
 */

import { RichText } from '@/components/ui/RichText';

export function MissionSection({ headline, markdown }: { headline: string; markdown: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-start md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-olive uppercase">Our mission</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">{headline}</h2>
        </div>
        <div className="text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-4">
          <RichText markdown={markdown} />
        </div>
      </div>
    </section>
  );
}
