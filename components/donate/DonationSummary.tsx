/**
 * Right column of the second Donate step (Figma: hifi Donate → summary).
 * Presentational only. Amount and frequency come from the URL (lib/donate.ts).
 * Name and Email show a dash: they would need browser code to update as the
 * donor types, and this is a prototype (D18). The button submits the form that
 * wraps the page and goes to /donate/thank-you; nothing is charged.
 */

import { formatUsd, FREQUENCY_LABEL, type Donation } from '@/lib/donate';

export function DonationSummary({ donation }: { donation: Donation }) {
  const amount = formatUsd(donation.amount);

  return (
    <div>
      <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
        <h2 className="text-xl font-semibold text-ink">Summary</h2>
        <dl className="mt-4 space-y-3 text-base text-muted">
          <div className="flex justify-between gap-4">
            <dt>Name</dt>
            <dd>—</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Frequency</dt>
            <dd className="text-ink">{FREQUENCY_LABEL[donation.frequency]}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Email</dt>
            <dd>—</dd>
          </div>
        </dl>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
          <p className="text-sm font-semibold text-ink">Donation</p>
          <p className="font-serif text-3xl text-ink">{amount}</p>
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 min-h-11 w-full cursor-pointer rounded-md bg-olive px-4 text-sm font-medium text-white hover:bg-olive/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
      >
        Donate {amount}
      </button>
      <p className="mt-4 text-sm text-muted">Payments are processed securely by Givebutter.</p>
    </div>
  );
}
