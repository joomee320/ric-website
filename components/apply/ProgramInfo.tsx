/**
 * Program Info block (Figma: hifi Program Info). Shown at the top of /apply (D9).
 * Presentational only.
 * Data: program_info.eligibility and program_info.important_dates.
 * The headings and the "Ready to apply?" band are fixed text.
 */

import { RichText } from '@/components/ui/RichText';
import { ButtonLink, type CtaItem } from '@/components/ui/ButtonLink';
import type { SiteContent } from '@/lib/cms/schema';

export function ProgramInfo({
  content,
  links,
}: {
  content: SiteContent['program_info'];
  links: readonly CtaItem[];
}) {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-medium tracking-[0.16em] text-olive uppercase">Program info</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-ink md:text-5xl">
            Is this program for you?
          </h1>
          <p className="mt-4 max-w-2xl text-muted">
            Who can apply, the dates to know, and how to start your application.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-lg border border-line bg-white p-6 md:p-8">
              <h2 className="font-serif text-2xl text-ink">Eligibility</h2>
              <div className="mt-4 text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
                <RichText markdown={content.eligibility} />
              </div>
            </article>
            <article className="rounded-lg border border-line bg-white p-6 md:p-8">
              <h2 className="font-serif text-2xl text-ink">Important dates</h2>
              <dl className="mt-4">
                {content.important_dates.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-3 last:border-b-0"
                  >
                    <dt className="text-ink">{item.label}</dt>
                    <dd className="text-right text-muted">{item.date}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </section>
      <section className="bg-band">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-20">
          <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Ready to apply?</h2>
          <p className="mt-3 text-muted">
            The application takes three short steps: contact, eligibility, and a few questions.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {links.map((item) => (
              <ButtonLink key={item.href} href={item.href} variant={item.variant}>
                {item.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
