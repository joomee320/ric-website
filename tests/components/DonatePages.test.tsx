import { expect, test, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { DonatePage } from '../../components/pages/DonatePage';
import { DonateDetailsPage } from '../../components/pages/DonateDetailsPage';
import { DonateThankYouPage } from '../../components/pages/DonateThankYouPage';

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

test('D18: step 1 shows the campaign, the amounts and a form that goes to the details step', () => {
  const out = renderToStaticMarkup(
    <DonatePage
      campaign={{
        image: { src: '/photos/donate.jpg', alt: 'Participants' },
        raised: 23495,
        goal: 100000,
        whereItGoes: 'Your gift covers lodging.',
      }}
      amounts={[1000, 500, 250, 100, 50, 25]}
      defaultAmount={50}
      nextHref="/donate/details"
    />,
  );
  expect(out).toContain('Help support us');
  expect(out).toContain('$23,495 raised');
  expect(out).toContain('23% of $100,000 goal');
  expect(out).toContain('aria-valuenow="23"');
  expect(out).toContain('Where your donation goes');
  expect(out).toContain('action="/donate/details"');
  expect(out).toContain('method="get"');
  expect(out).toContain('$1,000');
  expect(out).toContain('name="amount" checked="" value="50"');
  expect(out).toContain('Monthly');
  expect(out).not.toContain('fund');
  expect(out).toContain('placeholder="Other amount (USD)"');
  expect(out).toContain('pattern="[0-9]+(\\.[0-9]{1,2})?"');
  expect(out).toContain('Continue to payment');
});

test('D18: step 2 shows the chosen amount in the summary and the Donate button, and sends no personal fields', () => {
  const out = renderToStaticMarkup(
    <DonateDetailsPage
      donation={{ amount: 250, frequency: 'monthly' }}
      paymentMethods={['Credit or debit card', 'PayPal', 'Venmo', 'Bank transfer']}
      nextHref="/donate/thank-you"
    />,
  );
  expect(out).toContain('Your information');
  expect(out).toContain('Payment method');
  expect(out).toContain('Apple Pay');
  expect(out).toContain('Google Pay');
  expect(out).toContain('Venmo');
  // The chosen method fills its circle; the row does not get a green border.
  expect(out).toContain('group-has-[:checked]:bg-olive');
  expect(out).not.toContain('peer-checked:border-olive');
  expect(out).toContain('Monthly');
  expect(out).toContain('$250');
  expect(out).toContain('Donate $250');
  expect(out).toContain('action="/donate/thank-you"');
  // Name, email and card details must never reach the URL: those inputs have no name.
  const personal = out.match(/<input type="(?:text|email)"[^>]*>/g) ?? [];
  expect(personal).toHaveLength(3);
  for (const input of personal) expect(input).not.toContain(' name=');
});

test('D18: step 3 thanks the donor in English and Khmer and links home', () => {
  const out = renderToStaticMarkup(<DonateThankYouPage />);
  expect(out).toContain('Thank you for your generous donation!');
  expect(out).toContain('សូមអរគុណ');
  expect(out).toContain('href="/"');
  expect(out).toContain('Back to home');
});
