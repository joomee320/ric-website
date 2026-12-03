import { expect, test } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContactPage } from '../../components/pages/ContactPage';

test('D10: ContactPage shows the email and social links and no form', () => {
  const out = renderToStaticMarkup(
    <ContactPage
      email="rootedincambodia@gmail.com"
      social={[{ label: 'Instagram', href: 'https://www.instagram.com/rootedincambodia/' }]}
    />,
  );
  expect(out).toContain('Still have Questions?');
  expect(out).toContain('href="mailto:rootedincambodia@gmail.com"');
  expect(out).toContain('href="https://www.instagram.com/rootedincambodia/"');
  expect(out).not.toContain('<form');
  expect(out).not.toContain('Subscribe');
});
