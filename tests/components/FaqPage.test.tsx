import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { FaqPage } from '../../components/pages/FaqPage';

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

test('Content model: FaqPage shows each question and its answer', () => {
  const out = renderToStaticMarkup(
    <FaqPage
      items={[
        { question: 'Do I need a visa?', answer: 'Yes. Apply through the [embassy](https://example.org/visa).' },
        { question: 'When is the program?', answer: 'June 11 to June 20, 2026.' },
      ]}
      ctaItems={[
        { href: '/donate', label: 'Donate', variant: 'soft' },
        { href: '/apply', label: 'Apply Now', variant: 'solid' },
      ]}
    />,
  );
  expect(out).toContain('Frequently Asked Questions');
  expect(out).toContain('Do I need a visa?');
  expect(out).toContain('href="https://example.org/visa"');
  expect(out).toContain('When is the program?');
  expect(out).toContain('Be part of the next cohort');
  expect(out).toContain('href="/donate"');
  expect(out).toContain('Donate');
  expect(out).toContain('href="/apply"');
  expect(out).toContain('Apply Now');
  expect(out).not.toContain('Apply Today');
});
