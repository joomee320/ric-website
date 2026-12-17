/**
 * Left column of the first Donate step (Figma: hifi Donate → campaign).
 * Presentational only. Photo, raised total, goal and the "where it goes" text
 * arrive as props from lib/site.ts → DONATE (placeholder values, D18).
 */

import Image from 'next/image';
import { formatUsd } from '@/lib/donate';

export function CampaignSummary({
  image,
  raised,
  goal,
  whereItGoes,
}: {
  image: { src: string; alt: string };
  raised: number;
  goal: number;
  whereItGoes: string;
}) {
  const percent = Math.min(100, Math.round((raised / goal) * 100));

  return (
    <div>
      <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-band">
        <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <p className="text-xl font-semibold text-ink">{formatUsd(raised)} raised</p>
        <p className="text-sm text-muted">
          {percent}% of {formatUsd(goal)} goal
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Fundraising progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="mt-2 h-2 overflow-hidden rounded-full bg-band"
      >
        <div className="h-full rounded-full bg-olive" style={{ width: `${percent}%` }} />
      </div>
      <h2 className="mt-8 text-lg font-semibold text-ink">Where your donation goes</h2>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{whereItGoes}</p>
    </div>
  );
}
