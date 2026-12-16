/**
 * Thank-you screen after a submitted application (Figma: hifi Apply → thank you).
 * Presentational only. The copy of the answers is sent by Google, so the text
 * tells people to check spam and where to ask if it does not arrive (D19).
 */

import { ButtonLink } from '@/components/ui/ButtonLink';

export function ApplicationThankYou({ email }: { email: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center md:py-32">
        <span className="flex size-16 items-center justify-center rounded-full bg-band text-olive" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink md:text-5xl" tabIndex={-1} id="application-done">
          Thank you for your submission!
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          We’ve emailed you a copy of your application. Our team will review it and reach out with next steps.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          The copy is sent by Google Forms and can take a few minutes. If you don’t see it, check your spam or
          promotions folder, or email us at{' '}
          <a href={`mailto:${email}`} className="underline">
            {email}
          </a>
          .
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
