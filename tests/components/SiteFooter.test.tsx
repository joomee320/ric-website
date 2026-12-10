import { expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SiteFooter } from '../../components/layout/SiteFooter';

test('D10: footer centers Instagram and email as icon links', () => {
  const out = renderToStaticMarkup(
    <SiteFooter
      email="rootedincambodia@gmail.com"
      social={[{ label: 'Instagram', href: 'https://www.instagram.com/rootedincambodia/' }]}
    />,
  );
  expect(out).toContain('aria-label="Instagram"');
  expect(out).toContain('href="https://www.instagram.com/rootedincambodia/"');
  expect(out).toContain('aria-label="Email"');
  expect(out).toContain('href="mailto:rootedincambodia@gmail.com"');
  expect(out).toContain('justify-center');
});
