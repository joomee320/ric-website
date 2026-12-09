import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { PhotoArchivePage } from '../../components/pages/PhotoArchivePage';

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <span data-src={src}>{alt}</span>,
}));

test('D9: Photo archive shows trip photos from code, grouped by year', () => {
  const out = renderToStaticMarkup(
    <PhotoArchivePage
      groups={[
        {
          year: '2026',
          photos: [
            {
              src: '/photos/itinerary/2026-royal-palace.jpg',
              alt: 'The cohort at the Royal Palace',
              caption: 'Royal Palace',
            },
          ],
        },
        {
          year: '2025',
          photos: [
            {
              src: '/photos/itinerary/2025-mehda.jpg',
              alt: 'A drumming session with Mehda',
              caption: 'Mehda',
            },
          ],
        },
      ]}
      ctaItems={[{ href: '/apply', label: 'Apply Now', variant: 'solid' }]}
    />,
  );
  expect(out).toContain('Photo archive');
  expect(out).toContain('2026');
  expect(out).toContain('2025');
  expect(out).toContain('Royal Palace');
  expect(out).toContain('Mehda');
  expect(out).toContain('data-src="/photos/itinerary/2026-royal-palace.jpg"');
  expect(out).toContain('The cohort at the Royal Palace');
  expect(out).toContain('href="/apply"');
  expect(out).toContain('Be part of the next cohort');
});
