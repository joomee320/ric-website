/**
 * Reads the donation choices that the first Donate step puts in the URL
 * (docs/decisions.md D18). Pure functions, no secrets, no network.
 * The Donate flow is a prototype: nothing here takes a payment.
 */

export type Frequency = 'one-time' | 'monthly';

export type Donation = {
  amount: number;
  frequency: Frequency;
};

type Params = Record<string, string | string[] | undefined>;

const MAX_AMOUNT = 1_000_000;

const first = (value: string | string[] | undefined): string => (Array.isArray(value) ? (value[0] ?? '') : (value ?? ''));

/**
 * @param params       the page's searchParams
 * @param presetAmounts the amounts offered as buttons
 * @param fallback     used when the URL has no valid amount
 *
 * A valid "other" amount wins over the buttons. Anything invalid is ignored,
 * so a hand-edited URL can never show a negative or non-numeric amount.
 */
export function parseDonation(params: Params, presetAmounts: readonly number[], fallback: number): Donation {
  const other = first(params.other).trim();
  const preset = Number(first(params.amount));

  let amount = fallback;
  if (/^\d+(\.\d{1,2})?$/.test(other) && Number(other) > 0 && Number(other) <= MAX_AMOUNT) {
    amount = Number(other);
  } else if (presetAmounts.includes(preset)) {
    amount = preset;
  }

  return {
    amount,
    frequency: first(params.frequency) === 'monthly' ? 'monthly' : 'one-time',
  };
}

/** 50 → "$50", 12.5 → "$12.50", 1000 → "$1,000". */
export function formatUsd(amount: number): string {
  const hasCents = !Number.isInteger(amount);
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export const FREQUENCY_LABEL: Record<Frequency, string> = {
  'one-time': 'One time',
  monthly: 'Monthly',
};
