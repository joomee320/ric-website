/**
 * Program Info block (Figma: hifi Program Info). Shown at the top of /apply (D9).
 * Presentational only.
 * Data: program_info.eligibility and program_info.important_dates.
 * Headings match the current public site: "Apply to Join Us", "Eligibility",
 * "Important Dates", and "Interested?".
 */

import { RichText } from '@/components/ui/RichText';
import { ButtonLink, type CtaItem } from '@/components/ui/ButtonLink';
import type { SiteContent } from '@/lib/cms/schema';

export function ProgramInfo({
  content,
  links,
  support,
}: {
  content: SiteContent['program_info'];
  links: readonly CtaItem[];
  support: { email: string; donateUrl: string };
}) {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h1 className="max-w-3xl font-serif text-4xl tracking-tight text-ink md:text-5xl">Apply to Join Us</h1>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-lg border border-line bg-white p-6 md:p-8">
              <h2 className="font-serif text-2xl text-ink">Eligibility</h2>
              <div className="mt-4 text-base leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
                <RichText markdown={content.eligibility} />
              </div>
            </article>
            <article className="rounded-lg border border-line bg-white p-6 md:p-8">
              <h2 className="font-serif text-2xl text-ink">Important Dates</h2>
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
          <h2 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Interested?</h2>
          <p className="mt-3 text-muted">
            Want to get involved or support Rooted in Cambodia?{' '}
            <a href={`mailto:${support.email}`} className="underline">
              Contact us
            </a>{' '}
            and please consider making a{' '}
            <a href={support.donateUrl} className="underline">
              donation
            </a>{' '}
            today.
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
