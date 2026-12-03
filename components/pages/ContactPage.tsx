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
    <main className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Still have Questions?</h1>
        <ContactDetails email={email} social={social} />
      </div>
    </main>
  );
}
