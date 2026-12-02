/**
 * Home hero (Figma: hifi Home → hero).
 * Presentational only. Data: home_page.hero_title and home_page.hero_subtitle.
 *
 * The photograph is not in the repo yet. The block uses a placeholder wash
 * until a file is added under public/ and shown with next/image (D12).
 * Apply Now is shown before Donate, matching the hero frame.
 */

import { ButtonLink, type CtaItem } from '@/components/ui/ButtonLink';

export function Hero({
  title,
  subtitle,
  ctaItems,
}: {
  title: string;
  subtitle: string;
  ctaItems: readonly CtaItem[];
}) {
  const ordered = [...ctaItems].sort((a, b) => Number(a.variant !== 'solid') - Number(b.variant !== 'solid'));

  return (
    <section className="relative flex min-h-[28rem] items-end bg-gradient-to-b from-stone-400 to-stone-600 text-white md:min-h-[36rem]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-24 md:px-8 md:pb-16">
        <h1 className="font-serif text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-white/90">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {ordered.map((item) => (
            <ButtonLink key={item.href} href={item.href} variant={item.variant}>
              {item.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  );
}
