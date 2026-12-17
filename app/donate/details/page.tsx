import { Suspense } from 'react';
import { DonateDetailsPage } from '@/components/pages/DonateDetailsPage';
import { parseDonation } from '@/lib/donate';
import { DONATE } from '@/lib/site';

const PAYMENT_METHODS = ['Credit or debit card', 'PayPal', 'Venmo', 'Bank transfer'];

// searchParams are read per request, so they sit behind a Suspense boundary (Cache Components).
export default function Page(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={null}>
      <Details searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Details({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const donation = parseDonation(await searchParams, DONATE.amounts, DONATE.defaultAmount);
  return <DonateDetailsPage donation={donation} paymentMethods={PAYMENT_METHODS} nextHref="/donate/thank-you" />;
}
