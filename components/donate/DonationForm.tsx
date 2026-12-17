/**
 * "Make a donation" card, first Donate step (Figma: hifi Donate → form).
 * Presentational. It is a plain GET form: the choices travel in the URL to
 * /donate/details (D18). The frequency buttons are hidden radio inputs styled
 * with CSS (D13); the amount buttons and "Other amount" are in AmountPicker,
 * which needs browser code so each can switch the other off.
 * Nothing is charged or stored.
 */

import { AmountPicker } from './AmountPicker';
import { CHOICE_BASE, CHOICE_ON } from './choiceStyles';

export function DonationForm({
  action,
  amounts,
  defaultAmount,
}: {
  action: string;
  amounts: readonly number[];
  defaultAmount: number;
}) {
  return (
    <form action={action} method="get" className="rounded-2xl border border-line bg-white p-6 md:p-8">
      <h2 className="text-xl font-semibold text-ink">Make a donation</h2>

      <fieldset className="mt-6">
        <legend className="sr-only">Frequency</legend>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-band p-1">
          {(
            [
              ['one-time', 'One time'],
              ['monthly', 'Monthly'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="relative">
              <input type="radio" name="frequency" value={value} defaultChecked={value === 'one-time'} className="peer sr-only" />
              <span className={`${CHOICE_BASE} border-transparent bg-transparent text-ink ${CHOICE_ON}`}>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <AmountPicker amounts={amounts} defaultAmount={defaultAmount} />

      <button
        type="submit"
        className="mt-6 min-h-11 w-full cursor-pointer rounded-md bg-olive px-4 text-sm font-medium text-white hover:bg-olive/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
      >
        Continue to payment
      </button>
      <p className="mt-4 text-sm text-muted">Secure, tax-deductible donation powered by Givebutter.</p>
    </form>
  );
}
