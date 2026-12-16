import { describe, expect, test } from 'vitest';
import { formatUsd, parseDonation } from '../../lib/donate';

const AMOUNTS = [1000, 500, 250, 100, 50, 25];

describe('D18: parseDonation', () => {
  test('a preset amount and monthly frequency are read from the URL', () => {
    expect(parseDonation({ amount: '250', frequency: 'monthly' }, AMOUNTS, 50)).toEqual({
      amount: 250,
      frequency: 'monthly',
    });
  });

  test('missing values fall back to the default amount, one time', () => {
    expect(parseDonation({}, AMOUNTS, 50)).toEqual({ amount: 50, frequency: 'one-time' });
  });

  test('a valid other amount wins over the preset buttons', () => {
    expect(parseDonation({ amount: '50', other: '12.5' }, AMOUNTS, 50).amount).toBe(12.5);
  });

  test.each(['-5', '0', 'abc', '1e9', '5,000', '1.234', '2000000', '<script>'])(
    'an invalid other amount (%s) is ignored',
    (other) => {
      expect(parseDonation({ amount: '100', other }, AMOUNTS, 50).amount).toBe(100);
    },
  );

  test('an amount that is not one of the buttons is ignored', () => {
    expect(parseDonation({ amount: '7' }, AMOUNTS, 50).amount).toBe(50);
  });

  test('unknown frequencies become one time, and a repeated parameter uses the first value', () => {
    expect(parseDonation({ frequency: 'yearly' }, AMOUNTS, 50).frequency).toBe('one-time');
    expect(parseDonation({ amount: ['25', '500'] }, AMOUNTS, 50).amount).toBe(25);
  });

});

test('D18: formatUsd shows whole dollars, thousands separators and cents only when needed', () => {
  expect(formatUsd(50)).toBe('$50');
  expect(formatUsd(1000)).toBe('$1,000');
  expect(formatUsd(12.5)).toBe('$12.50');
});
