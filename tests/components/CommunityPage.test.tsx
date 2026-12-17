import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { CommunityPage } from '../../components/pages/CommunityPage';
import { COMMUNITY } from '../../lib/site';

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

const ctaItems = [{ href: '/apply', label: 'Apply Now', variant: 'solid' }] as const;

test('D16: Community page shows each cohort with its participant count, and the partners', () => {
  const out = renderToStaticMarkup(
    <CommunityPage
      intro="Meet the community."
      cohorts={[
        {
          year: '2026',
          participants: [
            { name: 'Ana', hometown: 'Lowell, MA', src: '/photos/a.jpg', alt: 'Ana' },
            { name: 'Bo', hometown: 'Long Beach, CA', src: '/photos/b.jpg', alt: 'Bo' },
          ],
        },
        {
          year: '2025',
          participants: [{ name: 'Cy', hometown: 'Seattle, WA', src: '/photos/c.jpg', alt: 'Cy' }],
        },
      ]}
      partners={[
        { name: 'Harpswell', location: 'Phnom Penh, Cambodia', bio: 'Leadership centers for women.', src: '/photos/p.jpg', alt: 'Harpswell' },
      ]}
      ctaItems={ctaItems}
    />,
  );
  expect(out).toContain('Our community');
  expect(out).toContain('Meet the community.');
  expect(out).toContain('Cohort 2026');
  expect(out).toContain('2 participants');
  expect(out).toContain('Cohort 2025');
  expect(out).toContain('1 participant<');
  expect(out).toContain('Lowell, MA');
  expect(out).not.toContain('quote');
  expect(out).toContain('data-src="/photos/a.jpg"');
  expect(out).toContain('Our partners');
  expect(out).toContain('Phnom Penh, Cambodia');
  expect(out).toContain('Leadership centers for women.');
  expect(out).toContain('Be part of the next cohort');
});

test('D16: the real data lists 6 participants for 2026, 4 for 2025 and 2 partners', () => {
  expect(COMMUNITY.cohorts.map((cohort) => [cohort.year, cohort.participants.length])).toEqual([
    ['2026', 6],
    ['2025', 4],
  ]);
  expect(COMMUNITY.partners).toHaveLength(2);
});

test('D16: each participant photo matches the name and state on its card', () => {
  const people = COMMUNITY.cohorts.flatMap((cohort) =>
    cohort.participants.map((person) => [cohort.year, person.src.split('/').pop(), person.name, person.hometown]),
  );
  expect(people).toEqual([
    ['2026', '2026-brandon.jpg', 'Brandon (Kosal)', 'Maryland'],
    ['2026', '2026-cameron.jpg', 'Cameron', 'Texas'],
    ['2026', '2026-christine.jpg', 'Christine', 'Massachusetts'],
    ['2026', '2026-keang.jpg', 'Keang', 'California'],
    ['2026', '2026-leeda.jpg', 'Leeda', 'California'],
    ['2026', '2026-sara.jpg', 'Sara', 'Minnesota'],
    ['2025', '2025-kaia.jpg', 'Kaia', 'California'],
    ['2025', '2025-kosal.jpg', 'Kosal', 'Massachusetts'],
    ['2025', '2025-sandra.jpg', 'Sandra', 'Massachusetts'],
    ['2025', '2025-vesna.jpg', 'Vesna', 'California'],
  ]);
});
