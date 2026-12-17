/**
 * Donate page, step 2 (/donate/details), docs/decisions.md D18.
 * Presentational only. The chosen donation comes from the URL (lib/donate.ts),
 * read by the route and passed in as props.
 *
 * One form wraps both columns, so the Donate button submits to the thank-you page:
 *   DonorDetails     "Your information" and "Payment method"
 *   DonationSummary  "Summary" and the Donate button
 */

import { DonationSummary } from '@/components/donate/DonationSummary';
import { DonorDetails } from '@/components/donate/DonorDetails';
import type { Donation } from '@/lib/donate';

export function DonateDetailsPage({
  donation,
  paymentMethods,
  nextHref,
}: {
  donation: Donation;
  paymentMethods: readonly string[];
  nextHref: string;
}) {
  return (
    <main>
      <form action={nextHref} method="get" className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[3fr_2fr] lg:gap-14">
        <DonorDetails paymentMethods={paymentMethods} />
        <DonationSummary donation={donation} />
      </form>
    </main>
  );
}
