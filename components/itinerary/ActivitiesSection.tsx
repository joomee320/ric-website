/**
 * "What you'll do" cards (Figma: hifi Itinerary → activity cards and
 * "Learn More side panels").
 * Presentational only. Data: itinerary.activities (title, description, past_examples).
 * past_examples is read by parseExamples (D15). The card lists the item names;
 * Learn More opens a side panel with the photo, the description and every item
 * with its description and sub-items.
 * The panel is a native HTML popover (popover + popovertarget attributes): the
 * browser opens it, closes it on X, a click outside or Escape, and puts it above
 * the page. No client JavaScript is needed (D13).
 * Photos are fixed in code and match activities by position.
 */

import { useId } from 'react';
import Image from 'next/image';
import { RichText } from '@/components/ui/RichText';
import type { SiteContent } from '@/lib/cms/schema';
import { parseExamples } from './parseExamples';

type ActivityAsset = { src: string; alt: string };

const FOCUS_CLASS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive';

function ActivityCard({
  activity,
  asset,
}: {
  activity: SiteContent['itinerary']['activities'][number];
  asset?: ActivityAsset;
}) {
  const panelId = useId();
  const examples = parseExamples(activity.past_examples);
  const expandable = examples.some((example) => example.description || example.subItems.length > 0);

  return (
    <article className="flex flex-col rounded-lg border border-line bg-band p-5">
      {asset ? (
        <div className="relative aspect-[3/2] overflow-hidden rounded-md">
          <Image src={asset.src} alt={asset.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
        </div>
      ) : null}
      <h3 className="mt-4 text-base font-semibold text-ink">{activity.title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
        <RichText markdown={activity.description} />
      </div>
      <p className="mt-4 text-sm text-muted">Past visits have included:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm font-medium text-muted">
        {examples.map((example) => (
          <li key={example.name}>{example.name}</li>
        ))}
      </ul>

      {expandable ? (
        <>
          <div className="mt-auto pt-5 text-right">
            <button
              type="button"
              popoverTarget={panelId}
              className={`cursor-pointer text-sm font-medium text-ink underline ${FOCUS_CLASS}`}
            >
              Learn More
            </button>
          </div>
          <aside
            id={panelId}
            popover="auto"
            aria-label={activity.title}
            className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md overflow-y-auto border-0 bg-white p-0 text-ink shadow-xl backdrop:bg-black/40"
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-muted">What you&rsquo;ll do</p>
                <button
                  type="button"
                  popoverTarget={panelId}
                  popoverTargetAction="hide"
                  aria-label="Close"
                  className={`flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-lg leading-none ${FOCUS_CLASS}`}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              {asset ? (
                <div className="relative mt-4 aspect-[3/2] overflow-hidden rounded-md">
                  <Image src={asset.src} alt={asset.alt} fill className="object-cover" sizes="28rem" />
                </div>
              ) : null}
              <h3 className="mt-5 font-serif text-2xl text-ink">{activity.title}</h3>
              <div className="mt-3 text-sm leading-relaxed text-muted [&_a]:underline [&_p+p]:mt-3">
                <RichText markdown={activity.description} />
              </div>
              <p className="mt-5 text-sm text-muted">Past visits have included:</p>
              <ul className="mt-2 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted">
                {examples.map((example) => (
                  <li key={example.name}>
                    <span className="font-semibold">{example.name}</span>
                    {example.description ? <>: {example.description}</> : null}
                    {example.subItems.length > 0 ? (
                      <ul className="mt-1 list-[circle] space-y-0.5 pl-5">
                        {example.subItems.map((subItem) => (
                          <li key={subItem}>{subItem}</li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </>
      ) : null}
    </article>
  );
}

export function ActivitiesSection({
  activities,
  assets,
}: {
  activities: SiteContent['itinerary']['activities'];
  assets: readonly ActivityAsset[];
}) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {activities.map((activity, index) => (
        <ActivityCard key={activity.title} activity={activity} asset={assets[index]} />
      ))}
    </div>
  );
}
