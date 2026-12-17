import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ItineraryPage } from '../../components/pages/ItineraryPage';

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

const content = {
  intro: 'A **10-day** journey.',
  intro_note: 'Schedules vary.',
  stops: [
    { city: 'Siem Reap', days: 'Days 1 - 4', description: 'Temples.' },
    { city: 'Phnom Penh', days: 'Days 5 - 10', description: 'The capital.' },
    { city: 'Kampot', days: 'Day 11', description: 'No pin for this one.' },
  ],
  activities: [
    { title: 'Possible NGO visits', description: 'Meet leaders.', past_examples: 'Harpswell Foundation - Leadership support.\nTiny Toones\nLandmarks\n+ Royal Palace\n+ National Museum' },
  ],
};
const assets = {
  mapPins: [
    { x: 40, y: 40 },
    { x: 60, y: 60 },
  ],
  gallery: [
    { src: '/photos/itinerary/2026-tuk-tuk.jpg', alt: 'Participants riding in a tuk tuk', caption: 'Tuk tuk' },
    { src: '/photos/itinerary/2025-food-in-market.jpg', alt: 'A meal together at a market', caption: 'Market meal' },
  ],
  activities: [{ src: '/photos/itinerary/activity-ngo-visits.jpg', alt: 'NGO' }],
};

test('Itinerary page: shows the intro, every stop and the activity names (D15)', () => {
  const out = renderToStaticMarkup(<ItineraryPage content={content} assets={assets} />);
  expect(out).toContain('Sample itinerary');
  expect(out).toContain('<strong>10-day</strong>');
  expect(out).toContain('Schedules vary.');
  expect(out).toContain('Stop 1');
  expect(out).toContain('Days 5 - 10');
  expect(out).toContain('Stop 3');
  expect(out).toContain('Possible NGO visits');
  expect(out).toContain('<li>Harpswell Foundation</li>');
  expect(out).toContain('<li>Tiny Toones</li>');
  expect(out).toContain('Ready to apply?');
});

test('Itinerary page: draws a Cambodia map and pins the first two stops on it (D15)', () => {
  const out = renderToStaticMarkup(<ItineraryPage content={content} assets={assets} />);
  expect(out).toContain('Map of Cambodia');
  expect(out).toContain('left:40%');
  expect(out).toContain('left:60%');
  expect(out.match(/rounded bg-white px-2 py-0\.5/g)).toHaveLength(2);
});

test('Itinerary page: Learn More opens a side panel with the descriptions and sub-items (D15)', () => {
  // HTML attribute names are case-insensitive, so compare in lower case.
  const out = renderToStaticMarkup(<ItineraryPage content={content} assets={assets} />).toLowerCase();
  expect(out).toContain('learn more');
  expect(out).toContain('popover="auto"');
  expect(out).toContain('popovertarget=');
  expect(out).toContain('popovertargetaction="hide"');
  expect(out).toContain('aria-label="close"');
  expect(out).toContain('what you’ll do');
  expect(out).toContain('leadership support.');
  expect(out).toContain('<li>royal palace</li>');
  expect(out).toContain('<li>national museum</li>');
  expect(out).not.toContain('type="checkbox"');
});

test('Itinerary page: a card with no descriptions or sub-items has no Learn More button', () => {
  const plain = {
    ...content,
    activities: [{ title: 'Possible NGO visits', description: 'Meet leaders.', past_examples: 'One\nTwo' }],
  };
  const out = renderToStaticMarkup(<ItineraryPage content={plain} assets={assets} />);
  expect(out).not.toContain('Learn More');
  expect(out).not.toContain('popover=');
});

test('D17: the itinerary page shows past-trip photos with their captions', () => {
  const out = renderToStaticMarkup(<ItineraryPage content={content} assets={assets} />);
  expect(out).toContain('Moments from past trips');
  expect(out).toContain('Tuk tuk');
  expect(out).toContain('Market meal');
  expect(out).toContain('2026-tuk-tuk.jpg');
  expect(out).toContain('alt="Participants riding in a tuk tuk"');
});
