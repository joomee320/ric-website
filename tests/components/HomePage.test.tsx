import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomePage } from '../../components/pages/HomePage';

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

const content = {
  hero_title: 'Rooted in Cambodia',
  hero_subtitle: 'Cultural immersion for Cambodian Americans',
  mission_headline: 'Reconnecting young Cambodian Americans with their roots.',
  mission_statement: 'We **heal**.\n\nWe learn.',
};

const ctaItems = [
  { href: '/donate', label: 'Donate', variant: 'soft' as const },
  { href: '/apply', label: 'Apply Now', variant: 'solid' as const },
];

test('Content model: HomePage shows the home_page fields and the call-to-action band', () => {
  const out = renderToStaticMarkup(<HomePage content={content} ctaItems={ctaItems} />);
  expect(out).toContain('Rooted in Cambodia');
  expect(out).toContain('Cultural immersion for Cambodian Americans');
  expect(out).toContain('Our mission');
  expect(out).toContain('Reconnecting young Cambodian Americans with their roots.');
  expect(out).toContain('<p>We <strong>heal</strong>.</p>');
  expect(out).toContain('<p>We learn.</p>');
  expect(out).toContain('Be part of the next cohort');
  expect(out).toContain('href="/donate"');
  expect(out).toContain('href="/apply"');
});
