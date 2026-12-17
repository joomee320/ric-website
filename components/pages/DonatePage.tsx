/**
 * Donate page, step 1 (/donate), docs/decisions.md D18.
 * Presentational only. Everything arrives as props from lib/site.ts → DONATE.
 *
 * Sections (Figma: hifi Donate):
 *   heading + CampaignSummary   photo, raised total and progress, "Where your donation goes"
 *   DonationForm                "Make a donation": frequency, amount, Continue to payment
 */

import { CampaignSummary } from '@/components/donate/CampaignSummary';
import { DonationForm } from '@/components/donate/DonationForm';

export function DonatePage({
  campaign,
  amounts,
  defaultAmount,
  nextHref,
}: {
  campaign: { image: { src: string; alt: string }; raised: number; goal: number; whereItGoes: string };
  amounts: readonly number[];
  defaultAmount: number;
  nextHref: string;
}) {
  return (
    <main>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[3fr_2fr] lg:gap-14">
        <div>
          <h1 className="font-serif text-4xl tracking-tight text-ink md:text-5xl">Help support us</h1>
          <div className="mt-8">
            <CampaignSummary {...campaign} />
          </div>
        </div>
        <div className="lg:pt-2">
          <DonationForm action={nextHref} amounts={amounts} defaultAmount={defaultAmount} />
        </div>
      </div>
    </main>
  );
}
