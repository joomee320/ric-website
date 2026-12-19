import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SiteHeader } from '../components/layout/SiteHeader';
import { NavLinks } from '../components/layout/NavLinks';
import { HomePage } from '../components/pages/HomePage';
import { AboutPage } from '../components/pages/AboutPage';
import { FaqPage } from '../components/pages/FaqPage';
import { CTA_ITEMS, NAV_ITEMS, PHOTOS } from '../lib/site';

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    className,
    ...rest
  }: {
    href: string;
    children: string;
    className?: string;
    'aria-current'?: string;
  }) => (
    <a href={href} className={className} aria-current={rest['aria-current']}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <span data-src={src}>{alt}</span>,
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/faq',
}));

const ctaItems = CTA_ITEMS;

test('F1: the header links to every navigation page and to Donate and Apply Now', () => {
  const out = renderToStaticMarkup(
    <SiteHeader navItems={NAV_ITEMS} ctaItems={ctaItems} logo={PHOTOS.logo} />,
  );
  for (const item of NAV_ITEMS) {
    expect(out).toContain(`href="${item.href}"`);
    expect(out).toContain(item.label);
  }
  expect(out).toContain('href="/donate"');
  expect(out).toContain('Donate');
  expect(out).toContain('href="/apply"');
  expect(out).toContain('Apply Now');
});

test('F1: the current navigation item is marked as the current page', () => {
  const out = renderToStaticMarkup(<NavLinks items={NAV_ITEMS} ctaItems={ctaItems} />);
  expect(out).toContain('href="/faq"');
  expect(out).toContain('aria-current="page"');
  expect(out).toMatch(/href="\/faq"[^>]*aria-current="page"|aria-current="page"[^>]*href="\/faq"/);
});

test('F15: each FAQ question is a disclosure whose answer stays in the page', () => {
  const out = renderToStaticMarkup(
    <FaqPage
      items={[{ question: 'When is the program?', answer: 'The dates are listed on the Apply page.' }]}
      ctaItems={ctaItems}
    />,
  );
  expect(out).toContain('<details');
  expect(out).toContain('<summary');
  expect(out).toContain('When is the program?');
  expect(out).toContain('The dates are listed on the Apply page.');
});

test('I3: Home, About, and FAQ end with Donate and Apply Now', () => {
  const home = renderToStaticMarkup(
    <HomePage
      content={{
        hero_title: 'Rooted in Cambodia',
        hero_subtitle: 'Cultural immersion for Cambodian Americans',
        mission_headline: 'Reconnecting young Cambodian Americans with their roots.',
        mission_statement: 'We heal.',
      }}
      ctaItems={ctaItems}
    />,
  );
  const about = renderToStaticMarkup(
    <AboutPage
      content={{
        story_text: 'Our story.',
        team: [{ name: 'Sophy Yem', role: 'Director', bio: 'Bio.' }],
      }}
      ctaItems={ctaItems}
    />,
  );
  const faq = renderToStaticMarkup(
    <FaqPage items={[{ question: 'When?', answer: 'Soon.' }]} ctaItems={ctaItems} />,
  );

  for (const out of [home, about, faq]) {
    expect(out).toContain('href="/donate"');
    expect(out).toContain('Donate');
    expect(out).toContain('href="/apply"');
    expect(out).toContain('Apply Now');
  }
});
