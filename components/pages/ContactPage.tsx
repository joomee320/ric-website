/**
 * Contact page (/contact). Static details from lib/site.ts (D10).
 * Presentational only. No contact form and no subscribe form.
 */

import { ContactDetails } from '@/components/contact/ContactDetails';

export function ContactPage({
  email,
  social,
}: {
  email: string;
  social: readonly { label: string; href: string }[];
}) {
  return (
    <main>
      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-medium tracking-[0.16em] text-olive uppercase">Contact</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink md:text-5xl">Still have Questions?</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Write to the directors, or find the program on Instagram.
          </p>
          <ContactDetails email={email} social={social} />
        </div>
      </section>
    </main>
  );
}
