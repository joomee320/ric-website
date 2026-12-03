/**
 * Home mission section (Figma: hifi Home → mission block).
 * Presentational only.
 * Data: home_page.mission_headline and home_page.mission_statement.
 * The heading is home_page.mission_headline. On the current site that heading is "Mission".
 */

import { RichText } from '@/components/ui/RichText';

export function MissionSection({ headline, markdown }: { headline: string; markdown: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-start md:gap-16 md:px-8 md:py-24">
        <div>
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">{headline}</h2>
        </div>
        <div className="text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-4">
          <RichText markdown={markdown} />
        </div>
      </div>
    </section>
  );
}
