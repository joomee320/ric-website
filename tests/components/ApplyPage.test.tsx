import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ApplyPage } from '../../components/pages/ApplyPage';

vi.mock('next/link', () => ({
  default: ({ href, children, className }: { href: string; children: string; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

const content = {
  eligibility: 'Be between 21 and 26.',
  important_dates: [{ label: 'Application deadline', date: 'March 1, 2027' }],
};

const support = { email: 'rootedincambodia@gmail.com', donateUrl: 'https://givebutter.com/RootedinCambodia' };

test('Content model: ApplyPage shows eligibility, dates, and a note when the form URL is empty', () => {
  const out = renderToStaticMarkup(
    <ApplyPage content={content} form={{ embedUrl: '', pageUrl: '' }} support={support} />,
  );
  expect(out).toContain('Apply to Join Us');
  expect(out).toContain('Be between 21 and 26.');
  expect(out).toContain('Application deadline');
  expect(out).toContain('March 1, 2027');
  expect(out).toContain('Interested?');
  expect(out).toContain('href="mailto:rootedincambodia@gmail.com"');
  expect(out).toContain('href="https://givebutter.com/RootedinCambodia"');
  expect(out).toContain('The application form link has not been added yet.');
  expect(out).toContain('href="#application"');
});

test('Apply page: Google Form embed shows the iframe, and a page URL alone stays a link', () => {
  const embedded = renderToStaticMarkup(
    <ApplyPage
      content={content}
      form={{ embedUrl: 'https://docs.google.com/forms/d/e/example/viewform?embedded=true', pageUrl: 'https://forms.example/apply' }}
      support={support}
    />,
  );
  expect(embedded).toContain('src="https://docs.google.com/forms/d/e/example/viewform?embedded=true"');
  expect(embedded).toContain('title="Apply Today"');
  expect(embedded).not.toContain('has not been added yet');
});

test('ApplyPage shows the form link when a page URL is set', () => {
  const out = renderToStaticMarkup(
    <ApplyPage
      content={content}
      form={{ embedUrl: '', pageUrl: 'https://forms.example/apply' }}
      support={support}
    />,
  );
  expect(out).toContain('href="https://forms.example/apply"');
  expect(out).not.toContain('has not been added yet');
});
