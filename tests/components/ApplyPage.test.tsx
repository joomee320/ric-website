import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ApplyPage } from '../../components/pages/ApplyPage';
import { ApplyFormPage } from '../../components/pages/ApplyFormPage';
import { ApplicationThankYou } from '../../components/apply/ApplicationThankYou';
import { APPLICATION } from '../../lib/site';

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

test('Content model: ApplyPage shows eligibility, dates and support links', () => {
  const out = renderToStaticMarkup(<ApplyPage content={content} support={support} />);
  expect(out).toContain('Apply to Join Us');
  expect(out).toContain('Be between 21 and 26.');
  expect(out).toContain('Application deadline');
  expect(out).toContain('March 1, 2027');
  expect(out).toContain('Interested?');
  expect(out).toContain('href="mailto:rootedincambodia@gmail.com"');
  expect(out).toContain('href="https://givebutter.com/RootedinCambodia"');
});

test('D19: the Apply Today button goes to /apply/form and the Google Form is no longer embedded', () => {
  const out = renderToStaticMarkup(<ApplyPage content={content} support={support} />);
  expect(out).toContain('href="/apply/form"');
  expect(out).not.toContain('<iframe');
});

const formProps = {
  action: async () => ({ status: 'idle' as const }),
  fields: APPLICATION.fields,
  eligibility: APPLICATION.eligibility,
  support: { email: 'rootedincambodia@gmail.com', formUrl: 'https://forms.example/apply' },
};

test('D19: the form page shows a back link, the stepper and step 1; later steps are hidden', () => {
  const out = renderToStaticMarkup(<ApplyFormPage {...formProps} />);
  expect(out).toContain('← Back to site');
  expect(out).toContain('href="/apply"');
  expect(out).toContain('Application steps');
  expect(out).toContain('Tell us how to reach you.');
  // Steps 2 and 3 are in the form (so their answers are submitted) but hidden.
  expect(out.match(/<div hidden=""/g)).toHaveLength(2);
  expect(out).toContain('Date of birth');
  expect(out).toContain('Why now');
});

test('D19: every Google Form field has a named input, and the eligibility checks are present', () => {
  const out = renderToStaticMarkup(<ApplyFormPage {...formProps} />);
  for (const f of APPLICATION.fields) expect(out, f.key).toContain(`name="${f.key}"`);
  for (const c of APPLICATION.eligibility) expect(out, c.key).toContain(`name="${c.key}"`);
});

test('D19: the page never exposes Google entry ids and has the honeypot', () => {
  const out = renderToStaticMarkup(<ApplyFormPage {...formProps} />);
  expect(out).not.toMatch(/entry\.\d+/);
  expect(out).not.toContain('formResponse');
  expect(out).toContain('name="website"');
});

test('D19: the email field carries the spam-folder caveat', () => {
  const out = renderToStaticMarkup(<ApplyFormPage {...formProps} />);
  expect(out).toContain('check your spam or promotions folder');
});

test('D19: the thank-you screen says a copy was emailed, with the caveat and a contact address', () => {
  const out = renderToStaticMarkup(<ApplicationThankYou email="rootedincambodia@gmail.com" />);
  expect(out).toContain('Thank you for your submission!');
  expect(out).toContain('emailed you a copy');
  expect(out).toContain('spam or');
  expect(out).toContain('href="mailto:rootedincambodia@gmail.com"');
  expect(out).toContain('href="/"');
});
