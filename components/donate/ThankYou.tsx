/**
 * Third Donate step (Figma: hifi Donate → thank you). Presentational only.
 * The thank-you text is fixed design copy. PROTOTYPE (D18): no donation was made,
 * so the receipt sentence is part of the design only.
 */

import { ButtonLink } from '@/components/ui/ButtonLink';

export function ThankYou() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center md:py-32">
        <span className="flex size-16 items-center justify-center rounded-full bg-band text-olive" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink md:text-5xl">Thank you for your generous donation!</h1>
        <p lang="km" className="mt-3 text-3xl text-ink">
          សូមអរគុណ
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          A receipt has been sent to your email. Your gift helps cover lodging, airfare, and wellness activities for
          participants.
        </p>
        <div className="mt-8">
          <ButtonLink href="/" variant="solid">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
